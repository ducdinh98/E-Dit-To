"""Build a gapless CFR base MP4 (16:9 4K or 9:16 vertical) from edl.json using parallel GPU NVENC workers."""
import argparse
import json
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image, ImageDraw, ImageOps

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from parse_premiere_xml import load_or_parse_aroll_cuts, probe_source_info, render_cut_audio, slice_aroll_range  # noqa: E402


def _resolve_size(args, cfg, aroll_cuts, aroll):
    if args.width and args.height:
        return int(args.width), int(args.height)
    aroll_meta = probe_source_info(aroll) if (aroll and os.path.exists(aroll)) else None
    if args.vertical:
        if cfg.get("width") and cfg.get("height") and int(cfg["height"]) > int(cfg["width"]):
            return int(cfg["width"]), int(cfg["height"])
        if aroll_cuts and int(aroll_cuts["sequence"].get("height", 0) or 0) > int(aroll_cuts["sequence"].get("width", 0) or 0):
            return int(aroll_cuts["sequence"]["width"]), int(aroll_cuts["sequence"]["height"])
        if aroll_meta and aroll_meta.get("display_height", 0) > aroll_meta.get("display_width", 0):
            return aroll_meta["display_width"], aroll_meta["display_height"]
        return 2160, 3840
    if cfg.get("width") and cfg.get("height"):
        return int(cfg["width"]), int(cfg["height"])
    if str(cfg.get("orientation", "")).strip() == "9:16":
        if aroll_cuts and int(aroll_cuts["sequence"].get("height", 0) or 0) > int(aroll_cuts["sequence"].get("width", 0) or 0):
            return int(aroll_cuts["sequence"]["width"]), int(aroll_cuts["sequence"]["height"])
        if aroll_meta and aroll_meta.get("display_height", 0) > aroll_meta.get("display_width", 0):
            return aroll_meta["display_width"], aroll_meta["display_height"]
        return 2160, 3840
    if aroll_cuts:
        sw, sh = int(aroll_cuts["sequence"].get("width", 0) or 0), int(aroll_cuts["sequence"].get("height", 0) or 0)
        if sw > 0 and sh > 0:
            return sw, sh
    if aroll_meta and aroll_meta.get("display_height", 0) > aroll_meta.get("display_width", 0):
        return aroll_meta["display_width"], aroll_meta["display_height"]
    return 3840, 2160


def _fit_vf(w, h, fit="cover", is_vertical=False):
    if fit == "contain":
        max_w = int(w * 0.94) if is_vertical else w
        max_h = int(h * 0.70) if is_vertical else h
        y_expr = "(oh-ih)*0.42" if is_vertical else "(oh-ih)/2"
        return f"scale={max_w}:{max_h}:force_original_aspect_ratio=decrease,pad={w}:{h}:(ow-iw)/2:{y_expr}:color=#0B0B0B"
    return f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}:flags=lanczos"


def make_card_frame(src_path, out_path, w=3840, h=2160):
    is_vertical = h > w
    bg = Image.new("RGB", (w, h), (22, 6, 9))
    draw = ImageDraw.Draw(bg)
    step = max(64, round(min(w, h) * 128 / 2160))
    for x in range(0, w, step):
        draw.line([(x, 0), (x, h)], fill=(52, 14, 18), width=4)
    for y in range(0, h, step):
        draw.line([(0, y), (w, y)], fill=(52, 14, 18), width=4)
    sq = ImageOps.exif_transpose(Image.open(src_path)).convert("RGB")
    size = int(w * 0.82) if is_vertical else int(min(w, h) * 1800 / 2160)
    sq = ImageOps.fit(sq, (size, size), Image.Resampling.LANCZOS)
    rad = max(24, round(size * 48 / 1800))
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=rad, fill=255)
    px = (w - size) // 2 if is_vertical else round(w * 240 / 3840)
    py = int(h * 0.16) if is_vertical else (h - size) // 2
    sh_off = max(12, round(size * 24 / 1800))
    bd_off = max(6, round(size * 10 / 1800))
    draw.rounded_rectangle([px + sh_off, py + sh_off, px + size + sh_off, py + size + sh_off], radius=rad + 4, fill=(232, 90, 31))
    draw.rounded_rectangle([px - bd_off, py - bd_off, px + size + bd_off, py + size + bd_off], radius=rad + 4, fill=(15, 15, 15))
    bg.paste(sq, (px, py), mask)
    bg.save(out_path)
    return out_path


def make_dotgrid_slides(slide_cfg, prep_dir, w=3840, h=2160):
    is_vertical = h > w
    spacing = int(slide_cfg.get("dot_spacing", 56 if not is_vertical else max(28, round(w / 68))))
    radius = int(slide_cfg.get("dot_radius", 2 if not is_vertical else max(1, round(spacing / 28))))
    base_bg = Image.new("RGB", (w, h), (11, 11, 11))
    d = ImageDraw.Draw(base_bg)
    for y in range(spacing // 2, h, spacing):
        for x in range(spacing // 2, w, spacing):
            d.ellipse([x - radius, y - radius, x + radius, y + radius], fill=(56, 56, 56))
    out_items = []
    for idx, item in enumerate(slide_cfg.get("items", [])):
        out = os.path.join(prep_dir, f"cam_slide_{idx:02d}.png")
        im = ImageOps.exif_transpose(Image.open(item["path"])).convert("RGB")
        box_w, box_h = (int(w * 0.88), int(h * 0.62)) if is_vertical else (int(w * 0.90), int(h * 0.94))
        im.thumbnail((box_w, box_h), Image.Resampling.LANCZOS)
        canvas = base_bg.copy()
        pw, ph = im.size
        mask = Image.new("L", (pw, ph), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=24, fill=255)
        px = (w - pw) // 2
        py = min(max(int(h * 0.11), int(h * 0.44 - ph / 2)), max(0, h - ph - int(h * 0.18))) if is_vertical else (h - ph) // 2
        canvas.paste(im, (px, py), mask)
        canvas.save(out)
        out_items.append((out, float(item["duration"])))
    return out_items


def encode_segment(cmd_in, vf, frames, fps_expr, gop_fps, out_path, use_nvenc=True):
    base = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"] + cmd_in + [
        "-vf", vf,
        "-frames:v", str(frames),
        "-pix_fmt", "yuv420p",
        "-r", str(fps_expr),
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-an",
    ]
    if use_nvenc:
        r = subprocess.run(base + ["-c:v", "h264_nvenc", "-preset", "p4", "-cq", "15", "-g", str(gop_fps), "-bf", "0", out_path])
        if r.returncode == 0:
            return
    subprocess.run(base + ["-c:v", "libx264", "-preset", "fast", "-crf", "15", "-g", str(gop_fps), "-bf", "0", "-threads", "0", out_path], check=True)


def build_aroll_vf(scale_pct, center_x, center_y, punch_kind, fps_expr, w=3840, h=2160):
    """Build target-size FFmpeg filtergraph composing Premiere Basic Motion with EDL punch-in."""
    if abs(scale_pct - 100.0) < 1e-3 and abs(center_x) < 1e-5 and abs(center_y) < 1e-5:
        if punch_kind == "punch25":
            core = f"crop=iw/1.25:ih/1.25:(iw-iw/1.25)*0.5:(ih-ih/1.25)*0.48,scale={w}:{h}:flags=lanczos"
        elif punch_kind == "punch20":
            core = f"crop=iw/1.20:ih/1.20:(iw-iw/1.20)*0.5:(ih-ih/1.20)*0.48,scale={w}:{h}:flags=lanczos"
        else:
            core = f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}:flags=lanczos"
        return f"tpad=stop_mode=clone:stop_duration=0.2,{core},fps={fps_expr},setsar=1"

    punch_mult = 1.25 if punch_kind == "punch25" else (1.20 if punch_kind == "punch20" else 1.0)
    eff_scale = scale_pct * punch_mult
    if eff_scale > 100.01:
        z = eff_scale / 100.0
        base_cy = 0.48 if punch_kind in ("punch20", "punch25") else 0.5
        ox = max(0.0, min(1.0, 0.5 - center_x))
        oy = max(0.0, min(1.0, base_cy - center_y))
        core = f"crop=iw/{z:.6f}:ih/{z:.6f}:(iw-iw/{z:.6f})*{ox:.6f}:(ih-ih/{z:.6f})*{oy:.6f},scale={w}:{h}:flags=lanczos"
    elif eff_scale < 99.9:
        sw = max(2, (round(w * eff_scale / 100.0) // 2) * 2)
        sh = max(2, (round(h * eff_scale / 100.0) // 2) * 2)
        core = f"scale={sw}:{sh}:flags=lanczos,pad={w}:{h}:(ow-iw)/2:(oh-ih)/2:black"
    else:
        core = f"scale={w}:{h}:force_original_aspect_ratio=increase,crop={w}:{h}:flags=lanczos"
    return f"tpad=stop_mode=clone:stop_duration=0.2,{core},fps={fps_expr},setsar=1"


def main():
    ap = argparse.ArgumentParser(description="Build CFR base MP4 (16:9 or 9:16) from edl.json using parallel GPU NVENC")
    ap.add_argument("--config", required=True, help="Path to edl.json")
    ap.add_argument("--out", required=True, help="Output base MP4 path")
    ap.add_argument("--cache-dir", default=None, help="Temp work directory under D:\\cache")
    ap.add_argument("--lut", default=None, help="Override Sony S-Log3 .cube LUT path")
    ap.add_argument("--width", type=int, default=None, help="Explicit output width")
    ap.add_argument("--height", type=int, default=None, help="Explicit output height")
    ap.add_argument("--vertical", action="store_true", help="Target 9:16 vertical base MP4 (defaults to A-roll dims or 2160x3840)")
    ap.add_argument("--workers", type=int, default=3, help="Parallel NVENC encode workers (default 3)")
    args = ap.parse_args()

    with open(args.config, encoding="utf-8") as f:
        cfg = json.load(f)

    aroll_cuts = load_or_parse_aroll_cuts(cfg)
    proj_name = cfg.get("project_name", "video-proj")
    fps = int(cfg.get("fps", aroll_cuts["sequence"]["timebase"] if aroll_cuts else 30))
    ntsc = bool(cfg.get("ntsc", aroll_cuts["sequence"]["ntsc"] if aroll_cuts else False))
    exact_fps = (fps * 1000.0 / 1001.0) if ntsc else float(fps)
    fps_expr = f"{fps * 1000}/1001" if ntsc else str(fps)

    aroll = cfg.get("aroll")
    if not aroll and not aroll_cuts:
        raise ValueError("edl.json must specify either 'aroll' (Mode A) or 'aroll_cuts' / 'aroll_xml' (Mode B)")

    seq_w, seq_h = _resolve_size(args, cfg, aroll_cuts, aroll)
    is_vertical = seq_h > seq_w

    lut_path = (args.lut or cfg.get("lut") or os.path.join(os.path.dirname(SCRIPT_DIR), "resources", "sony_slog3_to_rec709_v2.cube")).replace("\\", "/")
    lut_ff = lut_path.replace(":", "\\:")

    cache_dir = args.cache_dir or os.path.join(r"D:\cache", proj_name, "render_4k")
    clips_dir = os.path.join(cache_dir, "edl_clips_4k")
    prep_dir = os.path.join(cache_dir, "edl_prep_4k")
    os.makedirs(clips_dir, exist_ok=True)
    os.makedirs(prep_dir, exist_ok=True)
    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)

    edl = cfg["edl"]
    if aroll_cuts:
        seq_frames = int(aroll_cuts["sequence"]["duration_frames"])
        if "duration_sec" in cfg:
            cfg_frames = round(float(cfg["duration_sec"]) * exact_fps)
            total_frames = seq_frames if abs(cfg_frames - seq_frames) <= 1 else cfg_frames
        else:
            total_frames = seq_frames
    else:
        total_frames = round(float(cfg.get("duration_sec", edl[-1]["end"])) * exact_fps)

    cam_slides_cfg = cfg.get("camera_slides", {})
    cam_slides = make_dotgrid_slides(cam_slides_cfg, prep_dir, seq_w, seq_h) if cam_slides_cfg.get("items") else []
    trans_frames = int(cam_slides_cfg.get("transition_frames", 4))

    tasks, seg_files, sum_frames = [], [], 0
    for idx, item in enumerate(edl):
        s, e = float(item["start"]), float(item["end"])
        sf = round(s * exact_fps)
        ef = total_frames if idx == len(edl) - 1 else round(e * exact_fps)
        nf = ef - sf
        assert nf > 0, f"Invalid frame count at EDL index {idx}: {nf}"

        kind = item["kind"]
        src = item.get("src")
        use_cuts = (
            aroll_cuts is not None
            and kind in ("aroll", "punch20", "punch25")
            and (not src or src == "@aroll_cuts")
        )
        if use_cuts:
            pieces = slice_aroll_range(aroll_cuts["video_clips"], sf, ef, exact_fps)
            for sub_idx, piece in enumerate(pieces):
                pf = piece["frames"]
                assert pf > 0, f"Invalid sub-piece frame count at EDL {idx}.{sub_idx}: {pf}"
                sum_frames += pf
                out_seg = os.path.join(clips_dir, f"seg_{idx:02d}_{sub_idx:02d}.mp4")
                seg_files.append(out_seg)
                tasks.append((f"{idx:02d}.{sub_idx:02d}", {"kind": kind, "_piece": piece}, pf, out_seg))
        else:
            sum_frames += nf
            out_seg = os.path.join(clips_dir, f"seg_{idx:02d}.mp4")
            seg_files.append(out_seg)
            tasks.append((f"{idx:02d}", item, nf, out_seg))

    assert sum_frames == total_frames, f"Frame mismatch: {sum_frames} != {total_frames}"

    def process_one(t):
        tag, item, nf, out_seg = t
        kind = item["kind"]
        piece = item.get("_piece")
        if piece is not None:
            if piece.get("gap"):
                encode_segment(
                    ["-f", "lavfi", "-i", f"color=c=black:s={seq_w}x{seq_h}:r={fps_expr}"],
                    "format=yuv420p",
                    nf,
                    fps_expr,
                    fps,
                    out_seg,
                )
            else:
                vf = build_aroll_vf(
                    float(piece.get("scale", 100.0)),
                    float(piece.get("center_x", 0.0)),
                    float(piece.get("center_y", 0.0)),
                    kind,
                    fps_expr,
                    seq_w,
                    seq_h,
                )
                encode_segment(
                    ["-ss", f"{float(piece['src_in_sec']):.6f}", "-i", piece["src"]],
                    vf,
                    nf,
                    fps_expr,
                    fps,
                    out_seg,
                )
            return tag, kind, nf

        src = item.get("src") or (aroll if kind in ("aroll", "punch20", "punch25") else None)
        ss = float(item.get("ss", 0.0))
        fit_mode = item.get("fit", "cover")
        cover_vf = _fit_vf(seq_w, seq_h, fit="cover", is_vertical=is_vertical)
        broll_vf = _fit_vf(seq_w, seq_h, fit=fit_mode, is_vertical=is_vertical)

        if kind in ("aroll", "camvid"):
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"{broll_vf},fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "punch25":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"{cover_vf},crop=iw/1.25:ih/1.25:(iw-iw/1.25)*0.5:(ih-ih/1.25)*0.48,scale={seq_w}:{seq_h}:flags=lanczos,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "punch20":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"{cover_vf},crop=iw/1.20:ih/1.20:(iw-iw/1.20)*0.5:(ih-ih/1.20)*0.48,scale={seq_w}:{seq_h}:flags=lanczos,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "broll":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"{broll_vf},lut3d=file='{lut_ff}',fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "tvc":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"{broll_vf},fps={fps_expr},tpad=stop_mode=clone:stop_duration=0.4,setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "ext":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"{broll_vf},fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "card_img":
            card_png = make_card_frame(src, os.path.join(prep_dir, f"card_{tag}.png"), seq_w, seq_h)
            encode_segment(["-loop", "1", "-t", f"{nf / exact_fps + 0.2:.3f}", "-i", card_png], f"scale={seq_w}:{seq_h},fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "zoomimg":
            zw = max(2, (round(seq_w * 1.1) // 2) * 2)
            zh = max(2, (round(seq_h * 1.1) // 2) * 2)
            pre_z = _fit_vf(zw, zh, fit=fit_mode, is_vertical=is_vertical)
            zp = f"{pre_z},zoompan=z='1+0.035*on/{nf}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={nf}:s={seq_w}x{seq_h}:fps={fps_expr},setsar=1"
            encode_segment(["-i", src], zp, nf, fps_expr, fps, out_seg)
        elif kind == "cam_slides":
            d_sec = trans_frames / exact_fps
            raw_frames = [round(dur * exact_fps) for _, dur in cam_slides]
            raw_frames[-1] += nf + (len(cam_slides) - 1) * trans_frames - sum(raw_frames)
            inputs = []
            for p, rf in zip([p for p, _ in cam_slides], raw_frames):
                inputs += ["-loop", "1", "-t", f"{rf / exact_fps:.6f}", "-i", p]
            fc_parts = [f"[{k}:v]fps={fps_expr},setsar=1,format=yuv420p[v{k}]" for k in range(len(cam_slides))]
            cur_lbl, cur_end = "v0", raw_frames[0]
            for k in range(1, len(cam_slides)):
                off_f = cur_end - trans_frames
                out_lbl = f"x{k}" if k < len(cam_slides) - 1 else "vout"
                fc_parts.append(f"[{cur_lbl}][v{k}]xfade=transition=slideleft:duration={d_sec:.6f}:offset={off_f / exact_fps:.6f}[{out_lbl}]")
                cur_lbl, cur_end = out_lbl, off_f + raw_frames[k]
            cmd_base = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"] + inputs + [
                "-filter_complex", ";".join(fc_parts), "-map", "[vout]",
                "-frames:v", str(nf), "-pix_fmt", "yuv420p", "-r", str(fps_expr),
                "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
            ]
            r = subprocess.run(cmd_base + ["-c:v", "h264_nvenc", "-preset", "p4", "-cq", "15", "-g", str(fps), "-bf", "0", out_seg])
            if r.returncode != 0:
                subprocess.run(cmd_base + ["-c:v", "libx264", "-preset", "fast", "-crf", "15", "-g", str(fps), "-bf", "0", "-threads", "0", out_seg], check=True)
        return tag, kind, nf

    print(f"Encoding {len(tasks)} 4K segments with {args.workers} GPU NVENC workers (fps={exact_fps:.3f})...", flush=True)
    with ThreadPoolExecutor(max_workers=args.workers) as ex:
        for i, fut in enumerate(as_completed([ex.submit(process_one, t) for t in tasks]), 1):
            tag, kind, nf = fut.result()
            print(f"[{i:02d}/{len(tasks)}] seg_{tag} {kind:10s} ({nf}f)", flush=True)

    list_txt = os.path.join(cache_dir, "concat_list_4k.txt")
    with open(list_txt, "w", encoding="utf-8") as f:
        for p in seg_files:
            f.write(f"file '{p.replace(chr(92), '/')}'\n")

    audio_override = cfg.get("audio_override")
    if audio_override:
        audio_master = audio_override
        print("Using user audio_override ->", audio_master, flush=True)
    elif aroll_cuts:
        audio_master = os.path.join(cache_dir, "aroll_master_audio.wav")
        print("Rendering sample-accurate cut A-roll WAV ->", audio_master, flush=True)
        render_cut_audio(aroll_cuts, audio_master, sample_rate=48000, workers=max(1, args.workers))
    else:
        audio_master = aroll

    print("Concatenating 4K base + A-roll audio ->", args.out, flush=True)
    subprocess.run([
        "ffmpeg", "-y", "-hide_banner", "-loglevel", "warning",
        "-f", "concat", "-safe", "0", "-i", list_txt,
        "-i", audio_master,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "copy", "-c:a", "aac", "-b:a", "256k", "-ar", "48000", "-ac", "2",
        "-shortest", "-movflags", "+faststart", args.out,
    ], check=True)
    print("DONE:", args.out, os.path.getsize(args.out))


if __name__ == "__main__":
    main()

"""Build a gapless 4K (3840x2160) CFR base MP4 from edl.json using parallel GPU NVENC workers."""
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

from parse_premiere_xml import load_or_parse_aroll_cuts, slice_aroll_range, render_cut_audio  # noqa: E402


def make_card_frame(src_path, out_path):
    w, h = 3840, 2160
    bg = Image.new("RGB", (w, h), (22, 6, 9))
    draw = ImageDraw.Draw(bg)
    for x in range(0, w, 128):
        draw.line([(x, 0), (x, h)], fill=(52, 14, 18), width=4)
    for y in range(0, h, 128):
        draw.line([(0, y), (w, y)], fill=(52, 14, 18), width=4)
    sq = Image.open(src_path).convert("RGB")
    size = 1800
    sq = sq.resize((size, size), Image.Resampling.LANCZOS)
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle([0, 0, size - 1, size - 1], radius=48, fill=255)
    px, py = 240, 180
    draw.rounded_rectangle([px + 24, py + 24, px + size + 24, py + size + 24], radius=52, fill=(232, 90, 31))
    draw.rounded_rectangle([px - 10, py - 10, px + size + 10, py + size + 10], radius=52, fill=(15, 15, 15))
    bg.paste(sq, (px, py), mask)
    bg.save(out_path)
    return out_path


def make_dotgrid_slides(slide_cfg, prep_dir):
    w, h = 3840, 2160
    spacing = int(slide_cfg.get("dot_spacing", 56))
    radius = int(slide_cfg.get("dot_radius", 2))
    base_bg = Image.new("RGB", (w, h), (11, 11, 11))
    d = ImageDraw.Draw(base_bg)
    for y in range(spacing // 2, h, spacing):
        for x in range(spacing // 2, w, spacing):
            d.ellipse([x - radius, y - radius, x + radius, y + radius], fill=(56, 56, 56))
    out_items = []
    for idx, item in enumerate(slide_cfg.get("items", [])):
        out = os.path.join(prep_dir, f"cam_slide_4k_{idx:02d}.png")
        im = ImageOps.exif_transpose(Image.open(item["path"])).convert("RGB")
        im.thumbnail((int(w * 0.90), int(h * 0.94)), Image.Resampling.LANCZOS)
        canvas = base_bg.copy()
        pw, ph = im.size
        mask = Image.new("L", (pw, ph), 0)
        ImageDraw.Draw(mask).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=24, fill=255)
        canvas.paste(im, ((w - pw) // 2, (h - ph) // 2), mask)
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


def build_aroll_vf(scale_pct, center_x, center_y, punch_kind, fps_expr):
    """Build 4K FFmpeg filtergraph composing Premiere Basic Motion with EDL punch-in."""
    if abs(scale_pct - 100.0) < 1e-3 and abs(center_x) < 1e-5 and abs(center_y) < 1e-5:
        if punch_kind == "punch25":
            core = "crop=iw/1.25:ih/1.25:(iw-iw/1.25)*0.5:(ih-ih/1.25)*0.48,scale=3840:2160:flags=lanczos"
        elif punch_kind == "punch20":
            core = "crop=iw/1.20:ih/1.20:(iw-iw/1.20)*0.5:(ih-ih/1.20)*0.48,scale=3840:2160:flags=lanczos"
        else:
            core = "scale=3840:2160:flags=lanczos"
        return f"tpad=stop_mode=clone:stop_duration=0.2,{core},fps={fps_expr},setsar=1"

    punch_mult = 1.25 if punch_kind == "punch25" else (1.20 if punch_kind == "punch20" else 1.0)
    eff_scale = scale_pct * punch_mult
    if eff_scale > 100.01:
        z = eff_scale / 100.0
        base_cy = 0.48 if punch_kind in ("punch20", "punch25") else 0.5
        ox = max(0.0, min(1.0, 0.5 - center_x))
        oy = max(0.0, min(1.0, base_cy - center_y))
        core = f"crop=iw/{z:.6f}:ih/{z:.6f}:(iw-iw/{z:.6f})*{ox:.6f}:(ih-ih/{z:.6f})*{oy:.6f},scale=3840:2160:flags=lanczos"
    elif eff_scale < 99.9:
        sw = max(2, (round(3840 * eff_scale / 100.0) // 2) * 2)
        sh = max(2, (round(2160 * eff_scale / 100.0) // 2) * 2)
        core = f"scale={sw}:{sh}:flags=lanczos,pad=3840:2160:(ow-iw)/2:(oh-ih)/2:black"
    else:
        core = "scale=3840:2160:flags=lanczos"
    return f"tpad=stop_mode=clone:stop_duration=0.2,{core},fps={fps_expr},setsar=1"


def main():
    ap = argparse.ArgumentParser(description="Build 4K CFR base MP4 from edl.json using parallel GPU NVENC")
    ap.add_argument("--config", required=True, help="Path to edl.json")
    ap.add_argument("--out", required=True, help="Output 4K MP4 path")
    ap.add_argument("--cache-dir", default=None, help="Temp work directory under D:\\cache")
    ap.add_argument("--lut", default=None, help="Override Sony S-Log3 .cube LUT path")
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
    cam_slides = make_dotgrid_slides(cam_slides_cfg, prep_dir) if cam_slides_cfg.get("items") else []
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
                    ["-f", "lavfi", "-i", f"color=c=black:s=3840x2160:r={fps_expr}"],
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

        if kind in ("aroll", "camvid"):
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"scale=3840:2160:flags=lanczos,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "punch25":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"crop=iw/1.25:ih/1.25:(iw-iw/1.25)*0.5:(ih-ih/1.25)*0.48,scale=3840:2160:flags=lanczos,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "punch20":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"crop=iw/1.20:ih/1.20:(iw-iw/1.20)*0.5:(ih-ih/1.20)*0.48,scale=3840:2160:flags=lanczos,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "broll":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"scale=3840:2160:flags=lanczos,lut3d=file='{lut_ff}',fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "tvc":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"scale=3840:2160:flags=lanczos,fps={fps_expr},tpad=stop_mode=clone:stop_duration=0.4,setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "ext":
            encode_segment(["-ss", f"{ss:.4f}", "-i", src], f"scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "card_img":
            card_png = make_card_frame(src, os.path.join(prep_dir, f"card_{tag}.png"))
            encode_segment(["-loop", "1", "-t", f"{nf / exact_fps + 0.2:.3f}", "-i", card_png], f"scale=3840:2160,fps={fps_expr},setsar=1", nf, fps_expr, fps, out_seg)
        elif kind == "zoomimg":
            zp = f"scale=4224:2376:force_original_aspect_ratio=increase,crop=4224:2376,zoompan=z='1+0.035*on/{nf}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={nf}:s=3840x2160:fps={fps_expr},setsar=1"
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

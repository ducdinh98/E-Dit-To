"""Generate standards-compliant Adobe Premiere Pro FCP7 XML (xmeml v4) + optional media prep & validation."""
import argparse
import glob
import json
import math
import os
import re
import shutil
import subprocess
import sys
import urllib.parse
import xml.etree.ElementTree as ET
from collections import defaultdict
from xml.dom import minidom
from PIL import Image, ImageDraw, ImageOps

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
if SCRIPT_DIR not in sys.path:
    sys.path.insert(0, SCRIPT_DIR)

from parse_premiere_xml import _extract_rotation, load_or_parse_aroll_cuts, slice_aroll_range, url_to_local_path  # noqa: E402


def path_to_url(win_path):
    norm = os.path.abspath(win_path).replace("\\", "/")
    drive, rest = norm[0], norm[2:]
    return f"file://localhost/{drive}%3a{urllib.parse.quote(rest, safe='/')}"


def _exact_fps(tb, ntsc):
    return (tb * 1000.0 / 1001.0) if ntsc else float(tb)


def _calc_fit_scale(src_w, src_h, seq_w, seq_h, fit_mode="cover", contain_scale=1.0):
    """Compute Premiere Basic Motion Scale (%) to cover or contain display dims on target canvas."""
    if not src_w or not src_h or not seq_w or not seq_h:
        return 100.0
    if src_w == seq_w and src_h == seq_h and abs(contain_scale - 1.0) < 1e-4:
        return 100.0
    rw = seq_w / float(src_w)
    rh = seq_h / float(src_h)
    ratio = min(rw, rh) * float(contain_scale) if fit_mode == "contain" else max(rw, rh)
    return round(ratio * 100.0, 4)


def _resolve_sequence_size(args, cfg, aroll_cuts, aroll_meta):
    """Resolve sequence (width, height) from CLI flags, EDL config, or A-roll dimensions."""
    if args.width and args.height:
        return int(args.width), int(args.height)
    if args.vertical:
        if cfg.get("width") and cfg.get("height") and int(cfg["height"]) > int(cfg["width"]):
            return int(cfg["width"]), int(cfg["height"])
        if aroll_cuts is not None:
            sw, sh = int(aroll_cuts["sequence"].get("width", 0) or 0), int(aroll_cuts["sequence"].get("height", 0) or 0)
            if sh > sw > 0:
                return sw, sh
        if aroll_meta is not None:
            dw, dh = int(aroll_meta.get("display_width", 0) or 0), int(aroll_meta.get("display_height", 0) or 0)
            if dh > dw > 0:
                return dw, dh
        return 2160, 3840
    if cfg.get("width") and cfg.get("height"):
        return int(cfg["width"]), int(cfg["height"])
    if str(cfg.get("orientation", "")).strip() == "9:16":
        if aroll_cuts is not None:
            sw, sh = int(aroll_cuts["sequence"].get("width", 0) or 0), int(aroll_cuts["sequence"].get("height", 0) or 0)
            if sh > sw > 0:
                return sw, sh
        if aroll_meta is not None:
            dw, dh = int(aroll_meta.get("display_width", 0) or 0), int(aroll_meta.get("display_height", 0) or 0)
            if dh > dw > 0:
                return dw, dh
        return 2160, 3840
    if aroll_cuts is not None:
        sw, sh = int(aroll_cuts["sequence"].get("width", 0) or 0), int(aroll_cuts["sequence"].get("height", 0) or 0)
        if sw > 0 and sh > 0:
            return sw, sh
    if aroll_meta is not None:
        dw, dh = int(aroll_meta.get("display_width", 0) or 0), int(aroll_meta.get("display_height", 0) or 0)
        if dh > dw > 0:
            return dw, dh
    return 3840, 2160


def probe_media(fp, fps, seq_ntsc=False):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", fp], capture_output=True, text=True, encoding="utf-8", check=True)
    d = json.loads(r.stdout)
    v = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), None)
    a = next((s for s in d.get("streams", []) if s.get("codec_type") == "audio"), None)
    dur_s = float(d.get("format", {}).get("duration", 0) or 0)
    is_still = fp.lower().endswith((".png", ".jpg", ".jpeg"))
    if is_still:
        with Image.open(fp) as im:
            im_t = ImageOps.exif_transpose(im)
            sw, sh = im_t.size
        return {
            "path": fp, "name": os.path.basename(fp), "is_still": True,
            "width": sw, "height": sh, "rotation_deg": 0, "display_width": sw, "display_height": sh,
            "timebase": fps, "ntsc": False, "exact_fps": float(fps),
            "duration": 18000, "has_video": True, "has_audio": False,
            "channels": 0, "sample_rate": 48000,
        }
    if v:
        rf = v.get("r_frame_rate", f"{fps}/1")
        num, den = (int(x) for x in rf.split("/"))
        ntsc = (den == 1001)
        if ntsc:
            tb = max(1, round(num / 1000))
        else:
            tb = max(1, round(num / max(1, den)))
        exact = _exact_fps(tb, ntsc)
        nf = int(v["nb_frames"]) if v.get("nb_frames") and str(v["nb_frames"]).isdigit() else round(dur_s * exact)
    else:
        tb, ntsc = fps, seq_ntsc
        exact = _exact_fps(tb, ntsc)
        nf = round(dur_s * exact)
    raw_w = int(v["width"]) if v else 0
    raw_h = int(v["height"]) if v else 0
    rot_deg = _extract_rotation(v)
    disp_w, disp_h = (raw_h, raw_w) if rot_deg in (90, 270) else (raw_w, raw_h)
    return {
        "path": fp, "name": os.path.basename(fp), "is_still": False,
        "width": raw_w, "height": raw_h, "rotation_deg": rot_deg,
        "display_width": disp_w, "display_height": disp_h,
        "timebase": tb, "ntsc": ntsc, "exact_fps": exact, "duration": nf,
        "has_video": v is not None, "has_audio": a is not None,
        "channels": int(a["channels"]) if a and a.get("channels") else 0,
        "sample_rate": int(a["sample_rate"]) if a and a.get("sample_rate") else 48000,
    }


def sub(parent, tag, text=None, attrib=None):
    el = ET.SubElement(parent, tag, attrib or {})
    if text is not None:
        el.text = str(text)
    return el


def add_rate(parent, tb=30, ntsc=False):
    r = sub(parent, "rate")
    sub(r, "timebase", tb)
    sub(r, "ntsc", "TRUE" if ntsc else "FALSE")


class FileRegistry:
    def __init__(self, fps, seq_ntsc=False):
        self.fps = fps
        self.seq_ntsc = seq_ntsc
        self.meta, self.ids, self.defined, self.counter = {}, {}, set(), 0

    def register(self, fp):
        ap = os.path.abspath(fp)
        if ap not in self.ids:
            self.counter += 1
            self.ids[ap] = f"file-{self.counter}"
            self.meta[ap] = probe_media(ap, self.fps, seq_ntsc=self.seq_ntsc)
        return self.ids[ap], self.meta[ap]

    def append_file_node(self, parent, fp):
        ap = os.path.abspath(fp)
        fid, info = self.register(ap)
        if fid in self.defined:
            sub(parent, "file", attrib={"id": fid})
            return fid, info
        self.defined.add(fid)
        f = sub(parent, "file", attrib={"id": fid})
        sub(f, "name", info["name"])
        sub(f, "pathurl", path_to_url(ap))
        add_rate(f, info["timebase"], info["ntsc"])
        sub(f, "duration", info["duration"])
        tc = sub(f, "timecode")
        add_rate(tc, info["timebase"], info["ntsc"])
        sub(tc, "string", "00:00:00:00")
        sub(tc, "frame", 0)
        sub(tc, "displayformat", "NDF")
        med = sub(f, "media")
        if info["has_video"]:
            vid = sub(med, "video")
            sc = sub(vid, "samplecharacteristics")
            add_rate(sc, info["timebase"], info["ntsc"])
            sub(sc, "width", info.get("display_width", info["width"]))
            sub(sc, "height", info.get("display_height", info["height"]))
            sub(sc, "anamorphic", "FALSE")
            sub(sc, "pixelaspectratio", "square")
            sub(sc, "fielddominance", "none")
            if info["is_still"]:
                sub(vid, "still", "TRUE")
        if info["has_audio"]:
            aud = sub(med, "audio")
            sc = sub(aud, "samplecharacteristics")
            sub(sc, "depth", 16)
            sub(sc, "samplerate", info["sample_rate"])
            sub(aud, "channelcount", info["channels"])
        return fid, info


def add_basic_motion(clip_el, scale_val=100.0, center_x=0.0, center_y=0.0, keyframes=None):
    eff = sub(sub(clip_el, "filter"), "effect")
    sub(eff, "name", "Basic Motion"); sub(eff, "effectid", "basic")
    sub(eff, "effectcategory", "Motion"); sub(eff, "effecttype", "motion"); sub(eff, "mediatype", "video")
    ps = sub(eff, "parameter")
    sub(ps, "parameterid", "scale"); sub(ps, "name", "Scale"); sub(ps, "valuemin", 0); sub(ps, "valuemax", 1000)
    if keyframes:
        sub(ps, "value", keyframes[0][1])
        for when, val in keyframes:
            kf = sub(ps, "keyframe"); sub(kf, "when", when); sub(kf, "value", val)
    else:
        sub(ps, "value", scale_val)
    pc = sub(eff, "parameter")
    sub(pc, "parameterid", "center"); sub(pc, "name", "Center")
    v = sub(pc, "value"); sub(v, "horiz", center_x); sub(v, "vert", center_y)


def add_audio_levels(clip_el, level=1.0):
    eff = sub(sub(clip_el, "filter"), "effect")
    sub(eff, "name", "Audio Levels"); sub(eff, "effectid", "audiolevels")
    sub(eff, "effectcategory", "Audio Levels"); sub(eff, "effecttype", "audiolevels"); sub(eff, "mediatype", "audio")
    p = sub(eff, "parameter")
    sub(p, "parameterid", "level"); sub(p, "name", "Level")
    sub(p, "valuemin", 0); sub(p, "valuemax", 3.98107); sub(p, "value", level)


def encode_cfr4k(src, out_fp, vf, fps_expr, gop_fps, ss=0.0, dur=None, extra_pad=False):
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    if ss > 0:
        cmd += ["-ss", f"{ss:.4f}"]
    if dur is not None:
        cmd += ["-t", f"{dur:.4f}"]
    cmd += ["-i", src, "-vf", vf + (",tpad=stop_mode=clone:stop_duration=0.4" if extra_pad else ""),
            "-pix_fmt", "yuv420p", "-r", str(fps_expr), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
            "-c:v", "h264_nvenc", "-preset", "p4", "-cq", "16", "-g", str(gop_fps), "-bf", "0", "-an", out_fp]
    r = subprocess.run(cmd)
    if r.returncode != 0:
        fallback = [x if x != "h264_nvenc" else "libx264" for x in cmd[:-1]]
        fallback = [x for x in fallback if x not in ("-preset", "p4", "-cq", "16")]
        fallback[-1:-1] = ["-preset", "fast", "-crf", "16", "-threads", "0"]
        subprocess.run(fallback + [out_fp], check=True)


def _el_exact_fps(el, default_fps=30.0):
    if el is None:
        return default_fps
    r = el.find("rate")
    if r is None:
        return default_fps
    tb_txt = r.findtext("timebase")
    ntsc_txt = r.findtext("ntsc")
    if not tb_txt or not tb_txt.strip().isdigit():
        return default_fps
    tb = int(tb_txt.strip())
    ntsc = (ntsc_txt or "").strip().upper() == "TRUE"
    return _exact_fps(tb, ntsc)


def validate_xml(xml_path):
    tree = ET.parse(xml_path)
    root = tree.getroot()
    seq = root.find("sequence")
    seq_dur = int(seq.find("duration").text)
    seq_exact_fps = _el_exact_fps(seq, 30.0)
    file_defs, file_refs = {}, []
    for f in root.iter("file"):
        fid = f.attrib.get("id")
        pu = f.find("pathurl")
        if pu is not None:
            assert fid not in file_defs, f"Duplicate <file id='{fid}'>"
            local = url_to_local_path(pu.text)
            assert os.path.exists(local) and os.path.getsize(local) > 0, f"Missing file: {local}"
            file_defs[fid] = (local, int(f.find("duration").text), _el_exact_fps(f, seq_exact_fps))
        else:
            file_refs.append(fid)
    assert not [r for r in file_refs if r not in file_defs], "Unresolved file refs"

    def check_bounds(label, c, prev_end):
        st, en, inf, ouf = int(c.find("start").text), int(c.find("end").text), int(c.find("in").text), int(c.find("out").text)
        fid = c.find("file").attrib["id"]
        _, file_dur, file_fps = file_defs[fid]
        clip_fps = _el_exact_fps(c, seq_exact_fps)
        assert 0 <= st < en <= seq_dur and st >= prev_end and (en - st) == (ouf - inf), f"Bad {label} clip timing: st={st}, en={en}, in={inf}, out={ouf}, prev={prev_end}, seq={seq_dur}"
        if abs(file_fps - clip_fps) < 1e-3:
            assert ouf <= file_dur, f"Bad {label} clip out={ouf} > file_dur={file_dur} ({fid})"
        else:
            mapped_out = ouf * (file_fps / clip_fps)
            assert mapped_out <= file_dur + 2.0, f"Bad {label} clip mapped_out={mapped_out:.2f} > file_dur={file_dur} ({fid})"
        return en

    v_counts = []
    for tidx, tr in enumerate(seq.findall("./media/video/track"), 1):
        prev_end = 0
        clips = tr.findall("clipitem")
        for c in clips:
            prev_end = check_bounds(f"V{tidx}", c, prev_end)
        v_counts.append(f"V{tidx}={len(clips)}")

    a_counts = []
    for aidx, tr in enumerate(seq.findall("./media/audio/track"), 1):
        prev_end = 0
        clips = tr.findall("clipitem")
        for c in clips:
            prev_end = check_bounds(f"A{aidx}", c, prev_end)
        a_counts.append(f"A{aidx}={len(clips)}")

    print(f"XML VALIDATION PASSED: {len(file_defs)} media refs, 0 duplicates, 0 overlaps | Video[{', '.join(v_counts)}] Audio[{', '.join(a_counts)}].")


def main():
    ap = argparse.ArgumentParser(description="Generate & validate Adobe Premiere Pro FCP7 XML from HyperFrames + edl.json")
    ap.add_argument("--project", required=True, help="HyperFrames project directory")
    ap.add_argument("--config", required=True, help="Path to edl.json")
    ap.add_argument("--out-dir", required=True, help="Output Premiere-Project directory")
    ap.add_argument("--lut", default=None, help="Path to .cube LUT to bundle in LUT/")
    ap.add_argument("--sfx-gain", type=float, default=0.35, help="Linear gain for SFX clips (default 0.35)")
    ap.add_argument("--seq-name", default=None, help="Sequence title inside Premiere")
    ap.add_argument("--width", type=int, default=None, help="Explicit sequence width (e.g. 2160 or 1080 for 9:16)")
    ap.add_argument("--height", type=int, default=None, help="Explicit sequence height (e.g. 3840 or 1920 for 9:16)")
    ap.add_argument("--vertical", action="store_true", help="Target 9:16 vertical timeline (defaults to A-roll vertical dims or 2160x3840)")
    ap.add_argument("--prep-media", action="store_true", help="Copy LUT/SFX & prepare CFR clips/slides inside Media/")
    ap.add_argument("--validate", action="store_true", help="Run automated XML & file integrity checks")
    args = ap.parse_args()

    with open(args.config, encoding="utf-8") as f:
        cfg = json.load(f)

    aroll_cuts = load_or_parse_aroll_cuts(cfg)
    fps = int(cfg.get("fps", aroll_cuts["sequence"]["timebase"] if aroll_cuts else 30))
    seq_ntsc = bool(cfg.get("ntsc", aroll_cuts["sequence"]["ntsc"] if aroll_cuts else False))
    seq_exact_fps = _exact_fps(fps, seq_ntsc)
    fps_expr = f"{fps * 1000}/1001" if seq_ntsc else str(fps)

    aroll = cfg.get("aroll")
    aroll_meta = None
    if aroll_cuts is not None:
        total_frames = int(aroll_cuts["sequence"]["duration_frames"])
    else:
        if not aroll:
            raise ValueError("edl.json must specify either 'aroll' (Mode A) or 'aroll_cuts' / 'aroll_xml' (Mode B)")
        aroll_meta = probe_media(aroll, fps, seq_ntsc=seq_ntsc)
        total_frames = aroll_meta["duration"]

    seq_w, seq_h = _resolve_sequence_size(args, cfg, aroll_cuts, aroll_meta)
    is_vertical = seq_h > seq_w

    out_dir = os.path.abspath(args.out_dir)
    lut_out = os.path.join(out_dir, "LUT")
    media_dir = os.path.join(out_dir, "Media")
    aux_dir = os.path.join(media_dir, "Aux-4K30")
    slides_dir = os.path.join(media_dir, "Camera-Slides")
    alpha_dir = os.path.join(media_dir, "Motion-4K-Alpha")
    sfx_dir = os.path.join(media_dir, "SFX")
    for d in [out_dir, lut_out, aux_dir, slides_dir, alpha_dir, sfx_dir]:
        os.makedirs(d, exist_ok=True)

    lut_src = args.lut or cfg.get("lut") or os.path.join(os.path.dirname(SCRIPT_DIR), "resources", "sony_slog3_to_rec709_v2.cube")
    if args.prep_media and os.path.exists(lut_src):
        shutil.copy2(lut_src, os.path.join(lut_out, os.path.basename(lut_src)))
    if args.prep_media:
        for p in sorted(glob.glob(os.path.join(args.project, "assets", "sfx-s*.wav"))):
            shutil.copy2(p, os.path.join(sfx_dir, os.path.basename(p)))

    edl = cfg["edl"]
    resolved_src = {}
    if args.prep_media:
        seen = set()
        for idx, item in enumerate(edl):
            kind, src = item["kind"], item.get("src")
            if not src or src == "@aroll_cuts" or kind in ("aroll", "punch25", "punch20", "broll"):
                continue
            fit_mode = item.get("fit", "cover")
            key = (kind, src, fit_mode)
            if key in seen:
                continue
            seen.add(key)
            base = os.path.splitext(os.path.basename(src))[0]
            suffix = "_contain" if fit_mode == "contain" else ""
            if kind in ("tvc", "ext", "camvid"):
                dst = os.path.join(aux_dir, f"{base}{suffix}_4k30.mp4")
                if fit_mode == "contain":
                    max_w = int(seq_w * 0.94) if is_vertical else seq_w
                    max_h = int(seq_h * 0.70) if is_vertical else seq_h
                    y_expr = "(oh-ih)*0.42" if is_vertical else "(oh-ih)/2"
                    vf = f"scale={max_w}:{max_h}:force_original_aspect_ratio=decrease,pad={seq_w}:{seq_h}:(ow-iw)/2:{y_expr}:color=#0B0B0B,fps={fps_expr},setsar=1"
                else:
                    vf = f"scale={seq_w}:{seq_h}:force_original_aspect_ratio=increase,crop={seq_w}:{seq_h},fps={fps_expr},setsar=1"
                encode_cfr4k(src, dst, vf, fps_expr, fps, extra_pad=(kind == "tvc"))
                resolved_src[key] = dst
            elif kind in ("zoomimg", "card_img"):
                dst = os.path.join(aux_dir, f"{base}{suffix}_4k.png")
                im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
                if fit_mode == "contain":
                    im_fit = im.copy()
                    max_w = int(seq_w * 0.94) if is_vertical else seq_w
                    max_h = int(seq_h * 0.70) if is_vertical else seq_h
                    im_fit.thumbnail((max_w, max_h), Image.Resampling.LANCZOS)
                    can = Image.new("RGB", (seq_w, seq_h), (11, 11, 11))
                    pw, ph = im_fit.size
                    py = int((seq_h - ph) * (0.42 if is_vertical else 0.5))
                    can.paste(im_fit, ((seq_w - pw) // 2, py))
                    can.save(dst, "PNG")
                else:
                    ImageOps.fit(im, (seq_w, seq_h), Image.Resampling.LANCZOS).save(dst, "PNG")
                resolved_src[key] = dst

    slide_cfg = cfg.get("camera_slides", {})
    slide_items = slide_cfg.get("items", [])
    slide_paths = []
    if slide_items:
        w, h = seq_w, seq_h
        base_bg = Image.new("RGB", (w, h), (11, 11, 11))
        d = ImageDraw.Draw(base_bg)
        dot_step = 56 if not is_vertical else max(28, round(w / 68))
        dot_r = 2 if not is_vertical else max(1, round(dot_step / 28))
        for y in range(dot_step // 2, h, dot_step):
            for x in range(dot_step // 2, w, dot_step):
                d.ellipse([x - dot_r, y - dot_r, x + dot_r, y + dot_r], fill=(56, 56, 56))
        for k, it in enumerate(slide_items):
            dst = os.path.join(slides_dir, f"cam_slide_{k:02d}.png")
            if args.prep_media or not os.path.exists(dst):
                im = ImageOps.exif_transpose(Image.open(it["path"])).convert("RGB")
                box_w, box_h = (int(w * 0.88), int(h * 0.62)) if is_vertical else (int(w * 0.90), int(h * 0.94))
                im.thumbnail((box_w, box_h), Image.Resampling.LANCZOS)
                can = base_bg.copy()
                pw, ph = im.size
                msk = Image.new("L", (pw, ph), 0)
                ImageDraw.Draw(msk).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=24, fill=255)
                px = (w - pw) // 2
                py = min(max(int(h * 0.11), int(h * 0.44 - ph / 2)), max(0, h - ph - int(h * 0.18))) if is_vertical else (h - ph) // 2
                can.paste(im, (px, py), msk)
                can.save(dst, "PNG")
            slide_paths.append((dst, float(it["duration"])))

    with open(os.path.join(args.project, "index.html"), encoding="utf-8") as f:
        idx_html = f.read()
    scenes = []
    for m in re.finditer(r'<div\b[^>]*data-composition-src="compositions/(scene-\d+\.html)"[^>]*>', idx_html):
        tag = m.group(0)
        sid = re.search(r'\bdata-composition-id="([^"]+)"', tag).group(1)
        st = float(re.search(r'\bdata-start="([^"]+)"', tag).group(1))
        lm = re.search(r'data-label="([^"]+)"', tag)
        scenes.append((sid, st, lm.group(1) if lm else sid))

    reg = FileRegistry(fps, seq_ntsc=seq_ntsc)
    xmeml = ET.Element("xmeml", {"version": "4"})
    seq = sub(xmeml, "sequence", attrib={"id": f"seq-{cfg.get('project_name', 'main')}"})
    default_seq_name = f"Tech Review 9:16 ({seq_w}x{seq_h}) {fps}fps (Creative Mode)" if is_vertical else "Tech Review 4K 30fps (Creative Mode)"
    sub(seq, "name", args.seq_name or cfg.get("sequence_name", default_seq_name))
    sub(seq, "duration", total_frames)
    add_rate(seq, fps, seq_ntsc)
    tc = sub(seq, "timecode"); add_rate(tc, fps, seq_ntsc); sub(tc, "string", "00:00:00:00"); sub(tc, "frame", 0); sub(tc, "displayformat", "NDF")

    med = sub(seq, "media"); vid = sub(med, "video")
    vsc = sub(sub(vid, "format"), "samplecharacteristics")
    add_rate(vsc, fps, seq_ntsc); sub(vsc, "width", seq_w); sub(vsc, "height", seq_h); sub(vsc, "anamorphic", "FALSE"); sub(vsc, "pixelaspectratio", "square"); sub(vsc, "fielddominance", "none")

    def add_vclip(tr, cid, name, fp, sf, ef, inf, ouf, **mot):
        ci = sub(tr, "clipitem", attrib={"id": cid})
        sub(ci, "name", name); sub(ci, "enabled", "TRUE"); add_rate(ci, fps, seq_ntsc)
        sub(ci, "start", sf); sub(ci, "end", ef); sub(ci, "in", inf); sub(ci, "out", ouf); sub(ci, "alphatype", "straight")
        reg.append_file_node(ci, fp)
        if mot:
            add_basic_motion(ci, **mot)

    # V1: A-Roll (preserving all XML cut boundaries when Mode B is active) split around Punch-in 125/120
    tr_v1 = sub(vid, "track"); sub(tr_v1, "enabled", "TRUE"); sub(tr_v1, "locked", "FALSE")
    punches = sorted([(round(float(it["start"]) * seq_exact_fps), round(float(it["end"]) * seq_exact_fps), it["kind"]) for it in edl if it["kind"] in ("punch25", "punch20")])
    v1_blocks, cur = [], 0
    for ps, pe, pk in punches:
        ps = max(cur, min(total_frames, ps))
        pe = max(ps, min(total_frames, pe))
        if cur < ps:
            v1_blocks.append((cur, ps, "normal"))
        if ps < pe:
            v1_blocks.append((ps, pe, pk))
        cur = pe
    if cur < total_frames:
        v1_blocks.append((cur, total_frames, "normal"))

    if aroll_cuts is not None:
        v1_i = 0
        for sf, ef, pk in v1_blocks:
            pieces = slice_aroll_range(aroll_cuts["video_clips"], sf, ef, seq_exact_fps)
            for piece in pieces:
                if piece.get("gap"):
                    continue
                _, info = reg.register(piece["src"])
                inf = round(float(piece["src_in_sec"]) * seq_exact_fps)
                max_out_seq = int(math.floor(info["duration"] * (seq_exact_fps / info["exact_fps"]) + 0.5))
                nf = min(piece["frames"], max(0, max_out_seq - inf))
                if nf <= 0:
                    print(f"WARNING: Skipping V1 piece '{piece['name']}' (nf={nf})", file=sys.stderr)
                    continue
                punch_mult, punch_dy = (1.25, -0.004) if pk == "punch25" else ((1.20, -0.003) if pk == "punch20" else (1.0, 0.0))
                eff_scale = round(float(piece.get("scale", 100.0)) * punch_mult, 4)
                eff_cx = round(float(piece.get("center_x", 0.0)), 6)
                eff_cy = round(float(piece.get("center_y", 0.0)) + punch_dy, 6)
                kw = {}
                if abs(eff_scale - 100.0) > 1e-3 or abs(eff_cx) > 1e-5 or abs(eff_cy) > 1e-5:
                    kw = {"scale_val": eff_scale, "center_x": eff_cx, "center_y": eff_cy}
                v1_i += 1
                add_vclip(tr_v1, f"v1-{v1_i}", f"{piece['name']} ({pk})", piece["src"], piece["start_frame"], piece["start_frame"] + nf, inf, inf + nf, **kw)
    else:
        _, a_info = reg.register(aroll)
        base_scale = _calc_fit_scale(a_info.get("display_width", a_info["width"]), a_info.get("display_height", a_info["height"]), seq_w, seq_h, fit_mode="cover")
        for i, (sf, ef, pk) in enumerate(v1_blocks, 1):
            mult, cy = (1.25, -0.004) if pk == "punch25" else ((1.20, -0.003) if pk == "punch20" else (1.0, 0.0))
            eff_scale = round(base_scale * mult, 4)
            kw = {}
            if abs(eff_scale - 100.0) > 1e-3 or abs(cy) > 1e-5:
                kw = {"scale_val": eff_scale, "center_y": cy}
            add_vclip(tr_v1, f"v1-{i}", f"A-Roll ({pk})", aroll, sf, ef, sf, ef, **kw)

    # V2: Raw Sony S-Log3 B-Roll
    tr_v2 = sub(vid, "track"); sub(tr_v2, "enabled", "TRUE"); sub(tr_v2, "locked", "FALSE")
    for idx, it in enumerate([x for x in edl if x["kind"] == "broll"], 1):
        sf, ef = round(float(it["start"]) * seq_exact_fps), round(float(it["end"]) * seq_exact_fps)
        inf = round(float(it.get("ss", 0.0)) * seq_exact_fps)
        _, info = reg.register(it["src"])
        max_out_seq = int(math.floor(info["duration"] * (seq_exact_fps / info["exact_fps"]) + 0.5))
        nf = min(ef - sf, max(0, max_out_seq - inf))
        if nf > 0:
            fit_mode = it.get("fit", "cover")
            contain_scale = float(it.get("contain_scale", 0.94 if is_vertical else 1.0))
            scale_val = float(it["scale"]) if "scale" in it else _calc_fit_scale(
                info.get("display_width", info["width"]),
                info.get("display_height", info["height"]),
                seq_w, seq_h, fit_mode=fit_mode, contain_scale=contain_scale,
            )
            cx = float(it.get("center_x", 0.0))
            cy = float(it.get("center_y", -0.04 if (is_vertical and fit_mode == "contain" and "center_y" not in it) else 0.0))
            mot = {}
            if abs(scale_val - 100.0) > 1e-3 or abs(cx) > 1e-5 or abs(cy) > 1e-5:
                mot = {"scale_val": scale_val, "center_x": cx, "center_y": cy}
            add_vclip(tr_v2, f"v2-{idx}", f"B-Roll S-Log3 {os.path.basename(it['src'])}", it["src"], sf, sf + nf, inf, inf + nf, **mot)

    # V3: Auxiliary media + Camera slides
    tr_v3 = sub(vid, "track"); sub(tr_v3, "enabled", "TRUE"); sub(tr_v3, "locked", "FALSE")
    v3_i = 0
    for idx, it in enumerate(edl):
        kind = it["kind"]
        if kind in ("aroll", "punch25", "punch20", "broll"):
            continue
        sf = round(float(it["start"]) * seq_exact_fps)
        ef = total_frames if idx == len(edl) - 1 else round(float(it["end"]) * seq_exact_fps)
        nf = ef - sf
        if kind == "cam_slides" and slide_paths:
            tf = int(slide_cfg.get("transition_frames", 4))
            sf_list = [round(d * seq_exact_fps) for _, d in slide_paths]
            sf_list[-1] += nf - sum(sf_list)
            cf = sf
            for k, sl_len in enumerate(sf_list):
                v3_i += 1
                add_vclip(tr_v3, f"v3-s{k+1}", f"Camera Slide {k+1:02d}", slide_paths[k][0], cf, cf + sl_len, 30, 30 + sl_len)
                cf += sl_len
                if k < len(sf_list) - 1:
                    ti = sub(tr_v3, "transitionitem"); sub(ti, "start", cf - tf // 2); sub(ti, "end", cf + tf // 2); sub(ti, "alignment", "center"); add_rate(ti, fps, seq_ntsc)
                    eff = sub(ti, "effect"); sub(eff, "name", "Slide"); sub(eff, "effectid", "Slide"); sub(eff, "effectcategory", "Slide"); sub(eff, "effecttype", "transition"); sub(eff, "mediatype", "video"); sub(eff, "startratio", 0); sub(eff, "endratio", 1); sub(eff, "reverse", "FALSE")
        else:
            fit_mode = it.get("fit", "cover")
            src_fp = resolved_src.get((kind, it.get("src"), fit_mode), it.get("src"))
            inf = round(float(it.get("ss", 0.0)) * seq_exact_fps) if kind in ("tvc", "ext", "camvid") else 0
            v3_i += 1
            _, s_info = reg.register(src_fp)
            base_s = float(it["scale"]) if "scale" in it else _calc_fit_scale(
                s_info.get("display_width", s_info["width"]),
                s_info.get("display_height", s_info["height"]),
                seq_w, seq_h, fit_mode=fit_mode,
                contain_scale=float(it.get("contain_scale", 0.94 if is_vertical else 1.0)),
            )
            if kind == "zoomimg":
                mot = {"keyframes": [(0, base_s), (nf, round(base_s * 1.035, 4))]}
            elif abs(base_s - 100.0) > 1e-3:
                mot = {"scale_val": base_s}
            else:
                mot = {}
            add_vclip(tr_v3, f"v3-{v3_i}", os.path.basename(src_fp), src_fp, sf, ef, inf, inf + nf, **mot)

    # V4: 4K ProRes 4444 Alpha .mov clips
    tr_v4 = sub(vid, "track"); sub(tr_v4, "enabled", "TRUE"); sub(tr_v4, "locked", "FALSE")
    for sid, st, lbl in scenes:
        sf = round(st * seq_exact_fps)
        mov_fp = os.path.join(alpha_dir, f"{sid}.mov")
        _, info = reg.register(mov_fp)
        ef = min(total_frames, sf + info["duration"])
        if ef > sf:
            add_vclip(tr_v4, f"v4-{sid}", lbl, mov_fp, sf, ef, 0, ef - sf)

    # Audio Tracks (Voice A1..Ak + SFX Ak+1)
    aud = sub(med, "audio"); sub(aud, "numOutputChannels", 2)
    asc = sub(sub(aud, "format"), "samplecharacteristics"); sub(asc, "depth", 16); sub(asc, "samplerate", 48000)
    outs = sub(aud, "outputs")
    for ch in (1, 2):
        gr = sub(outs, "group"); sub(gr, "index", ch); sub(gr, "numchannels", 1); sub(gr, "downmix", 0); sub(sub(gr, "channel"), "index", ch)

    def make_pair():
        return [sub(aud, "track", {"currentExplodedTrackIndex": str(c), "totalExplodedTrackCount": "2", "premiereTrackType": "Stereo"}) for c in (0, 1)]

    audio_override = cfg.get("audio_override")
    grouped_audio = defaultdict(list)
    if aroll_cuts is not None and not audio_override:
        for ac in aroll_cuts.get("audio_clips", []):
            grouped_audio[int(ac.get("logical_track", 1))].append(ac)
        sorted_atracks = sorted(grouped_audio.keys()) or [1]
    else:
        sorted_atracks = [1]

    pairs = [make_pair() for _ in range(len(sorted_atracks) + 1)]
    sfx_pair = pairs[-1]
    for pair in pairs:
        for ch, tr in enumerate(pair, 1):
            sub(tr, "enabled", "TRUE"); sub(tr, "locked", "FALSE"); sub(tr, "outputchannelindex", ch)

    def add_aud_clip(pair, bid, name, fp, sf, ef, level, inf=0, clip_index=1, source_channels=None):
        _, info = reg.register(fp)
        max_out_seq = round(info["duration"] * (seq_exact_fps / info["exact_fps"])) if info.get("exact_fps") else info["duration"]
        nf = min(ef - sf, max(0, max_out_seq - inf))
        if nf <= 0:
            return
        src_chs = info["channels"] or 1
        if source_channels and len(source_channels) >= 2 and src_chs >= 2:
            ch_map = [source_channels[0], source_channels[1]]
        elif src_chs == 1:
            ch_map = [1, 1]
        elif source_channels and len(source_channels) == 1:
            ch1 = min(src_chs, max(1, int(source_channels[0])))
            ch_map = [ch1, ch1]
        else:
            ch_map = [1, min(2, src_chs)]

        cids = [f"{bid}-L", f"{bid}-R"]
        for ch_idx, (tr, cid) in enumerate(zip(pair, cids)):
            ci = sub(tr, "clipitem", attrib={"id": cid}); sub(ci, "name", name); sub(ci, "enabled", "TRUE"); add_rate(ci, fps, seq_ntsc)
            sub(ci, "start", sf); sub(ci, "end", sf + nf); sub(ci, "in", inf); sub(ci, "out", inf + nf)
            reg.append_file_node(ci, fp)
            st_el = sub(ci, "sourcetrack"); sub(st_el, "mediatype", "audio"); sub(st_el, "trackindex", ch_map[ch_idx])
            add_audio_levels(ci, level=level)
            for l_i, l_id in enumerate(cids, 1):
                lk = sub(ci, "link"); sub(lk, "linkclipref", l_id); sub(lk, "mediatype", "audio"); sub(lk, "trackindex", l_i); sub(lk, "clipindex", clip_index); sub(lk, "groupindex", 1)

    if audio_override:
        add_aud_clip(pairs[0], "a1-override", f"Voice {os.path.basename(audio_override)}", audio_override, 0, total_frames, 1.0, inf=0, clip_index=1)
    elif aroll_cuts is not None:
        for t_idx, lt in enumerate(sorted_atracks, 1):
            clips = sorted(grouped_audio[lt], key=lambda c: (c["start_frame"], c["end_frame"]))
            for ci_idx, ac in enumerate(clips, 1):
                inf = round(float(ac["src_in_sec"]) * seq_exact_fps)
                add_aud_clip(
                    pairs[t_idx - 1],
                    f"a{t_idx}-cut-{ci_idx}",
                    ac["name"],
                    ac["src"],
                    ac["start_frame"],
                    ac["end_frame"],
                    float(ac.get("level", 1.0)),
                    inf=inf,
                    clip_index=ci_idx,
                    source_channels=ac.get("source_channels"),
                )
    else:
        add_aud_clip(pairs[0], "a1-aroll", f"Voice {os.path.basename(aroll)}", aroll, 0, total_frames, 1.0, inf=0, clip_index=1)

    for i, (sid, st, lbl) in enumerate(scenes, 1):
        wav_fp = os.path.join(sfx_dir, f"sfx-s{i:02d}.wav")
        if os.path.exists(wav_fp):
            sf = round(st * seq_exact_fps)
            add_aud_clip(sfx_pair, f"a2-sfx-{i:02d}", f"SFX {sid}", wav_fp, sf, total_frames, args.sfx_gain, inf=0, clip_index=i)

    xml_path = os.path.join(out_dir, f"{cfg.get('project_name', 'project')}-Premiere.xml")
    rough = ET.tostring(xmeml, encoding="utf-8")
    lines = minidom.parseString(rough).toprettyxml(indent="  ", encoding="utf-8").decode("utf-8").splitlines()
    with open(xml_path, "w", encoding="utf-8") as f:
        f.write("\n".join([lines[0], "<!DOCTYPE xmeml>"] + lines[1:]) + "\n")

    cut_note = " (giữ nguyên toàn bộ điểm cắt A-Roll XML gốc)" if aroll_cuts is not None else ""
    with open(os.path.join(out_dir, "HUONG-DAN-MO-PREMIERE.txt"), "w", encoding="utf-8") as f:
        orient_lbl = f"9:16 ({seq_w}x{seq_h})" if is_vertical else f"16:9 ({seq_w}x{seq_h})"
        f.write(
            f"1. Mo Adobe Premiere Pro -> New Project -> File -> Import -> {os.path.basename(xml_path)} [{orient_lbl}]\n"
            f"2. Track V2 chua B-Roll S-Log3 -> ap Master Lumetri Input LUT: LUT\\{os.path.basename(lut_src)}\n"
            f"3. Track V1 A-Roll{cut_note}, V3 Tu lieu, V4 Motion Alpha (.mov), A1.. Voice{cut_note}, track Audio cuoi SFX (-9.1dB).\n"
        )

    print("Generated XML:", xml_path)
    if args.validate:
        validate_xml(xml_path)


if __name__ == "__main__":
    main()

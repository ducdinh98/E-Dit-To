"""Export any HyperFrames HTML composition project into an editable Adobe Premiere Pro FCP7 XML bundle."""
import argparse
import html as html_lib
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
from PIL import Image, ImageOps

SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
SCENE_RENDERER = os.path.join(SCRIPT_DIR, "render_hf_scenes_premiere.mjs")


def path_to_url(win_path):
    norm = os.path.abspath(win_path).replace("\\", "/")
    drive, rest = norm[0], norm[2:]
    return f"file://localhost/{drive}%3a{urllib.parse.quote(rest, safe='/')}"


def url_to_local_path(pu):
    if not pu:
        return ""
    u = urllib.parse.urlparse(pu)
    p = urllib.parse.unquote(u.path)
    if re.match(r"^/[A-Za-z]:", p):
        p = p[1:]
    return os.path.normpath(p)


def _exact_fps(tb, ntsc):
    return (tb * 1000.0 / 1001.0) if ntsc else float(tb)


def _round_frame(val):
    """Round half-up instead of Python banker's rounding so half-frame scene boundaries never overlap."""
    return int(math.floor(float(val) + 0.5))


def _sanitize_seq_name(name):
    """Replace raw '&' in sequence names so Adobe Premiere's FCP7 importer never emits broken XML into %TEMP%/*.prproj."""
    clean = re.sub(r"\s*&\s*", " - ", str(name or "").strip())
    return re.sub(r"\s{2,}", " ", clean)


def _parse_fps_spec(raw_fps):
    s = str(raw_fps or "30").strip()
    if "/" in s:
        num_s, den_s = s.split("/", 1)
        num, den = int(num_s), int(den_s)
        ntsc = (den == 1001)
        tb = max(1, round(num / 1000)) if ntsc else max(1, round(num / max(1, den)))
        return tb, ntsc
    f = float(s)
    if abs(f - 29.97) < 0.015:
        return 30, True
    if abs(f - 59.94) < 0.015:
        return 60, True
    if abs(f - 23.976) < 0.015:
        return 24, True
    return max(1, round(f)), False


def _extract_rotation(v_stream):
    if not v_stream:
        return 0
    tags = v_stream.get("tags") or {}
    if "rotate" in tags:
        try:
            return int(round(float(tags["rotate"]))) % 360
        except (TypeError, ValueError):
            pass
    for sd in v_stream.get("side_data_list") or []:
        if "rotation" in sd:
            try:
                return int(round(float(sd["rotation"]))) % 360
            except (TypeError, ValueError):
                pass
    return 0


def _calc_fit_scale(src_w, src_h, seq_w, seq_h, fit_mode="cover"):
    if not src_w or not src_h or not seq_w or not seq_h:
        return 100.0
    if src_w == seq_w and src_h == seq_h:
        return 100.0
    rw = seq_w / float(src_w)
    rh = seq_h / float(src_h)
    ratio = min(rw, rh) if fit_mode == "contain" else max(rw, rh)
    return round(ratio * 100.0, 4)


def probe_media(fp, seq_fps=30, seq_ntsc=False):
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", fp],
        capture_output=True, text=True, encoding="utf-8", check=True,
    )
    d = json.loads(r.stdout)
    v = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), None)
    a = next((s for s in d.get("streams", []) if s.get("codec_type") == "audio"), None)
    dur_s = float(d.get("format", {}).get("duration", 0) or 0)
    if v and not dur_s and v.get("duration"):
        dur_s = float(v["duration"])
    if a and not dur_s and a.get("duration"):
        dur_s = float(a["duration"])

    is_still = fp.lower().endswith((".png", ".jpg", ".jpeg", ".webp"))
    if is_still:
        with Image.open(fp) as im:
            sw, sh = ImageOps.exif_transpose(im).size
        return {
            "path": fp, "name": os.path.basename(fp), "is_still": True,
            "width": sw, "height": sh, "rotation_deg": 0, "display_width": sw, "display_height": sh,
            "timebase": seq_fps, "ntsc": False, "exact_fps": float(seq_fps),
            "duration_sec": 600.0, "duration": 600 * seq_fps,
            "has_video": True, "has_audio": False, "channels": 0, "sample_rate": 48000,
        }

    if v:
        rf = v.get("r_frame_rate") or v.get("avg_frame_rate") or f"{seq_fps}/1"
        num, den = (int(x) for x in rf.split("/"))
        ntsc = (den == 1001)
        tb = max(1, round(num / 1000)) if ntsc else max(1, round(num / max(1, den)))
        exact = _exact_fps(tb, ntsc)
        nf = int(v["nb_frames"]) if v.get("nb_frames") and str(v["nb_frames"]).isdigit() else _round_frame(dur_s * exact)
    else:
        tb, ntsc = seq_fps, seq_ntsc
        exact = _exact_fps(tb, ntsc)
        nf = max(1, _round_frame(dur_s * exact))

    raw_w = int(v["width"]) if v and v.get("width") else 0
    raw_h = int(v["height"]) if v and v.get("height") else 0
    rot_deg = _extract_rotation(v)
    disp_w, disp_h = (raw_h, raw_w) if rot_deg in (90, 270) else (raw_w, raw_h)
    return {
        "path": fp, "name": os.path.basename(fp), "is_still": False,
        "width": raw_w, "height": raw_h, "rotation_deg": rot_deg,
        "display_width": disp_w, "display_height": disp_h,
        "timebase": tb, "ntsc": ntsc, "exact_fps": exact,
        "duration_sec": dur_s, "duration": nf,
        "has_video": v is not None, "has_audio": a is not None,
        "channels": int(a["channels"]) if a and a.get("channels") else 0,
        "sample_rate": int(a["sample_rate"]) if a and a.get("sample_rate") else 48000,
        "pix_fmt": v.get("pix_fmt", "") if v else "",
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
            self.meta[ap] = probe_media(ap, seq_fps=self.fps, seq_ntsc=self.seq_ntsc)
        return self.ids[ap], self.meta[ap]

    def append_file_node(self, parent, fp):
        ap = os.path.abspath(fp)
        if "&" in ap:
            raise ValueError(f"Media path contains '&' which breaks Premiere XML -> temp .prproj import: {ap}")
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
            sub(aud, "channelcount", info["channels"] or 2)
        return fid, info


def add_basic_motion(clip_el, scale_val=100.0, center_x=0.0, center_y=0.0):
    eff = sub(sub(clip_el, "filter"), "effect")
    sub(eff, "name", "Basic Motion"); sub(eff, "effectid", "basic")
    sub(eff, "effectcategory", "Motion"); sub(eff, "effecttype", "motion"); sub(eff, "mediatype", "video")
    ps = sub(eff, "parameter")
    sub(ps, "parameterid", "scale"); sub(ps, "name", "Scale"); sub(ps, "valuemin", 0); sub(ps, "valuemax", 1000)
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


def _get_attr(tag, attr):
    m = re.search(rf'\b{re.escape(attr)}\s*=\s*(?:"([^"]*)"|\'([^\']*)\')', tag, re.I)
    if not m:
        return None
    raw = m.group(1) if m.group(1) is not None else m.group(2)
    return html_lib.unescape(raw)


def _parse_volume(raw_val):
    if raw_val is None or str(raw_val).strip() == "":
        return 1.0
    v = float(str(raw_val).strip())
    if v < 0:
        return round(min(3.98107, 10.0 ** (v / 20.0)), 5)
    return round(min(3.98107, v), 5)


def parse_top_media_tags(proj_dir):
    with open(os.path.join(proj_dir, "index.html"), encoding="utf-8") as f:
        html_txt = f.read()
    clean_html = re.sub(r"<template\b[^>]*>[\s\S]*?</template>", "", html_txt, flags=re.I)

    main_m = re.search(r'<div\b[^>]*data-composition-id="main"[^>]*>', clean_html, re.I) or re.search(
        r'<div\b[^>]*id="(?:main|root)"[^>]*>', clean_html, re.I
    )
    main_tag = main_m.group(0) if main_m else ""
    hf_cfg = {}
    hf_json = os.path.join(proj_dir, "hyperframes.json")
    if os.path.exists(hf_json):
        try:
            with open(hf_json, encoding="utf-8") as f:
                hf_cfg = json.load(f)
        except Exception:
            pass

    root_dur = float(_get_attr(main_tag, "data-duration") or hf_cfg.get("duration") or 0.0)
    root_fps = _get_attr(main_tag, "data-fps") or hf_cfg.get("fps") or "30"
    title_m = re.search(r"<title>([\s\S]*?)</title>", clean_html, re.I)
    seq_title = html_lib.unescape(title_m.group(1).strip()) if title_m else os.path.basename(os.path.abspath(proj_dir))

    videos = []
    for idx, m in enumerate(re.finditer(r"<video\b[^>]*>", clean_html, re.I), 1):
        tag = m.group(0)
        src_rel = _get_attr(tag, "src")
        if not src_rel:
            continue
        src_abs = os.path.normpath(os.path.join(proj_dir, urllib.parse.unquote(src_rel)))
        if not os.path.exists(src_abs):
            raise FileNotFoundError(f"Missing top-level <video> source: {src_abs}")
        vid_id = _get_attr(tag, "id") or f"vid-{idx}"
        start = float(_get_attr(tag, "data-start") or 0.0)
        dur = float(_get_attr(tag, "data-duration") or 0.0)
        media_start = float(_get_attr(tag, "data-media-start") or 0.0)
        track = int(_get_attr(tag, "data-track-index") or _get_attr(tag, "data-track") or 0)
        is_muted = re.search(r"\bmuted\b", tag, re.I) is not None
        has_aud_attr = _get_attr(tag, "data-has-audio")
        want_audio = (not is_muted) and (str(has_aud_attr).lower() != "false" if has_aud_attr is not None else True)
        vol = _parse_volume(_get_attr(tag, "data-volume"))
        label = _get_attr(tag, "data-label") or _get_attr(tag, "data-Common-Name") or vid_id
        videos.append({
            "id": vid_id, "src": src_abs, "start": start, "duration": dur,
            "media_start": media_start, "track": track, "want_audio": want_audio,
            "volume": vol, "label": label,
        })

    audios = []
    for idx, m in enumerate(re.finditer(r"<audio\b[^>]*>", clean_html, re.I), 1):
        tag = m.group(0)
        src_rel = _get_attr(tag, "src")
        if not src_rel:
            continue
        src_abs = os.path.normpath(os.path.join(proj_dir, urllib.parse.unquote(src_rel)))
        if not os.path.exists(src_abs):
            raise FileNotFoundError(f"Missing top-level <audio> source: {src_abs}")
        aud_id = _get_attr(tag, "id") or f"aud-{idx}"
        start = float(_get_attr(tag, "data-start") or 0.0)
        dur = float(_get_attr(tag, "data-duration") or 0.0)
        media_start = float(_get_attr(tag, "data-media-start") or 0.0)
        track = int(_get_attr(tag, "data-track-index") or _get_attr(tag, "data-track") or 1)
        vol = _parse_volume(_get_attr(tag, "data-volume"))
        label = _get_attr(tag, "data-label") or _get_attr(tag, "data-Common-Name") or aud_id
        is_sfx = ("sfx" in src_rel.lower()) or ("sfx" in aud_id.lower()) or ("sfx" in label.lower())
        audios.append({
            "id": aud_id, "src": src_abs, "src_rel": src_rel, "start": start,
            "duration": dur, "media_start": media_start, "track": track,
            "volume": vol, "label": label, "is_sfx": is_sfx,
        })

    return root_dur, root_fps, seq_title, videos, audios


def pack_tracks(items):
    """Greedily pack (sf, ef, payload) items onto the minimum number of non-overlapping lanes."""
    lanes = []
    lane_ends = []
    for item in sorted(items, key=lambda x: (x["sf"], x["ef"])):
        placed = False
        for i, end_f in enumerate(lane_ends):
            if item["sf"] >= end_f:
                lanes[i].append(item)
                lane_ends[i] = item["ef"]
                placed = True
                break
        if not placed:
            lanes.append([item])
            lane_ends.append(item["ef"])
    return lanes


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


def validate_xml(xml_path, scenes_dir=None):
    tree = ET.parse(xml_path)
    root = tree.getroot()
    seq = root.find("sequence")
    assert "&" not in (seq.findtext("name") or ""), "Sequence <name> must not contain '&' (Premiere XML bug)"
    seq_dur = int(seq.find("duration").text)
    seq_exact_fps = _el_exact_fps(seq, 30.0)
    file_defs, file_refs = {}, []
    for f in root.iter("file"):
        fid = f.attrib.get("id")
        pu = f.find("pathurl")
        if pu is not None:
            assert fid not in file_defs, f"Duplicate <file id='{fid}'>"
            local = url_to_local_path(pu.text)
            assert "&" not in local, f"Path contains '&' / '%26' which breaks Premiere XML import: {local}"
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
        assert 0 <= st < en <= seq_dur and st >= prev_end and (en - st) == (ouf - inf), (
            f"Bad {label} clip timing: st={st}, en={en}, in={inf}, out={ouf}, prev={prev_end}, seq={seq_dur}"
        )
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

    alpha_checked = 0
    if scenes_dir and os.path.isdir(scenes_dir):
        for fn in sorted(os.listdir(scenes_dir)):
            if fn.lower().endswith(".mov"):
                fp = os.path.join(scenes_dir, fn)
                pr = subprocess.run(
                    ["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=pix_fmt", "-of", "json", fp],
                    capture_output=True, text=True, encoding="utf-8", check=True,
                )
                pf = json.loads(pr.stdout)["streams"][0]["pix_fmt"]
                assert pf in ("yuva444p10le", "yuva444p12le"), f"Alpha missing in {fp}: {pf}"
                alpha_checked += 1

    print(
        f"XML VALIDATION PASSED: {len(file_defs)} media refs, 0 duplicates, 0 overlaps, "
        f"{alpha_checked} alpha .mov verified | Video[{', '.join(v_counts)}] Audio[{', '.join(a_counts)}]."
    )


def _unique_copy(src, dst_dir, cache_map):
    ap = os.path.abspath(src)
    if ap in cache_map:
        return cache_map[ap]
    base = os.path.basename(ap)
    dst = os.path.join(dst_dir, base)
    stem, ext = os.path.splitext(base)
    n = 1
    while os.path.exists(dst) and os.path.abspath(dst) != ap:
        n += 1
        dst = os.path.join(dst_dir, f"{stem}_{n}{ext}")
    if os.path.abspath(dst) != ap:
        shutil.copy2(ap, dst)
    cache_map[ap] = dst
    return dst


def main():
    ap = argparse.ArgumentParser(description="Export HyperFrames composition into an editable Adobe Premiere Pro XML bundle")
    ap.add_argument("--project", required=True, help="HyperFrames project directory")
    ap.add_argument("--out-dir", required=True, help="Output <project>-Premiere-Project directory")
    ap.add_argument("--seq-name", default=None, help="Sequence title inside Premiere")
    ap.add_argument("--fps", default="auto", help="Override sequence FPS (auto|30|60|30000/1001)")
    ap.add_argument("--scale", default="auto", help="Render scale multiplier (auto|1|2)")
    ap.add_argument("--all-prores", action="store_true", help="Force ProRes 4444 Alpha .mov for all HTML scenes")
    ap.add_argument("--force-alpha", default="", help="Comma-separated scene IDs forced to ProRes Alpha .mov")
    ap.add_argument("--force-opaque", default="", help="Comma-separated scene IDs forced to H.264 CFR .mp4")
    ap.add_argument("--cap-workers", type=int, default=6, help="Puppeteer capture workers (default 6)")
    ap.add_argument("--enc-workers", type=int, default=3, help="FFmpeg encode workers (default 3)")
    ap.add_argument("--hf-parallel", type=int, default=3, help="Concurrent HyperFrames heavy scene renders (default 3)")
    ap.add_argument("--hf-workers", type=int, default=4, help="Workers per HyperFrames render (default 4)")
    ap.add_argument("--bundle-video", action="store_true", help="Copy top-level <video> files into Media/Video/ instead of linking in place")
    ap.add_argument("--skip-render", action="store_true", help="Reuse existing Media/Scenes/_scenes_manifest.json without re-rendering scenes")
    ap.add_argument("--resume-existing", action="store_true", help="Verify and reuse already rendered scene files in Media/Scenes/")
    ap.add_argument("--validate", action="store_true", help="Run automated XML & ProRes Alpha integrity checks")
    args = ap.parse_args()

    proj_dir = os.path.abspath(args.project)
    out_dir = os.path.abspath(args.out_dir)
    if "&" in out_dir:
        raise ValueError(
            f"--out-dir contains '&' which corrupts Adobe Premiere's temp .prproj import: {out_dir}. "
            "Point --out-dir through an '&'-free path or NTFS Junction."
        )
    proj_name = os.path.basename(proj_dir)
    media_dir = os.path.join(out_dir, "Media")
    scenes_dir = os.path.join(media_dir, "Scenes")
    audio_dir = os.path.join(media_dir, "Audio")
    sfx_dir = os.path.join(media_dir, "SFX")
    video_dir = os.path.join(media_dir, "Video")
    for d in [out_dir, scenes_dir, audio_dir, sfx_dir] + ([video_dir] if args.bundle_video else []):
        os.makedirs(d, exist_ok=True)

    manifest_path = os.path.join(scenes_dir, "_scenes_manifest.json")
    if not (args.skip_render and os.path.exists(manifest_path)):
        cmd = [
            "node", SCENE_RENDERER,
            "--project", proj_dir,
            "--out-dir", scenes_dir,
            "--cache-dir", os.path.join(r"D:\cache", proj_name, "premiere_scenes"),
            "--fps", args.fps,
            "--scale", args.scale,
            "--cap-workers", str(args.cap_workers),
            "--enc-workers", str(args.enc_workers),
            "--hf-parallel", str(args.hf_parallel),
            "--hf-workers", str(args.hf_workers),
            "--manifest", manifest_path,
        ]
        if args.all_prores:
            cmd.append("--all-prores")
        if args.force_alpha:
            cmd += ["--force-alpha", args.force_alpha]
        if args.force_opaque:
            cmd += ["--force-opaque", args.force_opaque]
        if args.resume_existing:
            cmd.append("--resume-existing")
        subprocess.run(cmd, check=True)

    with open(manifest_path, encoding="utf-8") as f:
        manifest = json.load(f)

    seq_info = manifest["sequence"]
    seq_w, seq_h = int(seq_info["width"]), int(seq_info["height"])
    fps = int(seq_info["fps"])
    seq_ntsc = bool(seq_info["ntsc"])
    seq_exact_fps = float(seq_info["exact_fps"])

    root_dur, _, seq_title, top_videos, top_audios = parse_top_media_tags(proj_dir)
    reg = FileRegistry(fps, seq_ntsc=seq_ntsc)

    # Prepare Audio/SFX copies (deduplicated) & optionally bundle top-level Video
    copied_files = {}
    for a in top_audios:
        dst_folder = sfx_dir if a["is_sfx"] else audio_dir
        a["resolved_src"] = _unique_copy(a["src"], dst_folder, copied_files)
    for v in top_videos:
        v["resolved_src"] = _unique_copy(v["src"], video_dir, copied_files) if args.bundle_video else v["src"]

    # Build Video track groups:
    # 1) Base <video> clips grouped by track
    # 2) Scene clips grouped by track
    video_groups = []
    if top_videos:
        by_vtrack = defaultdict(list)
        for idx, v in enumerate(top_videos, 1):
            _, info = reg.register(v["resolved_src"])
            dur_s = v["duration"] if v["duration"] > 0 else info["duration_sec"]
            sf = max(0, _round_frame(v["start"] * seq_exact_fps))
            inf = max(0, _round_frame(v["media_start"] * seq_exact_fps))
            max_out_seq = int(math.floor(info["duration"] * (seq_exact_fps / info["exact_fps"]) + 0.5))
            nf = min(max(1, _round_frame(dur_s * seq_exact_fps)), max(0, max_out_seq - inf))
            if nf <= 0:
                continue
            sc_val = _calc_fit_scale(info.get("display_width", info["width"]), info.get("display_height", info["height"]), seq_w, seq_h, "cover")
            mot = {"scale_val": sc_val} if abs(sc_val - 100.0) > 1e-3 else {}
            by_vtrack[v["track"]].append({
                "cid": f"vid-{idx}", "name": v["label"], "src": v["resolved_src"],
                "sf": sf, "ef": sf + nf, "inf": inf, "ouf": inf + nf, "mot": mot, "kind": "Base Video",
            })
        for tr_k in sorted(by_vtrack.keys()):
            for lane in pack_tracks(by_vtrack[tr_k]):
                video_groups.append((f"Base Video (T{tr_k})", lane))

    by_strack = defaultdict(list)
    for idx, sc in enumerate(manifest.get("scenes", []), 1):
        out_fp = sc.get("output_path")
        if not out_fp or not os.path.exists(out_fp):
            continue
        _, info = reg.register(out_fp)
        sf = max(0, _round_frame(float(sc["start"]) * seq_exact_fps))
        max_out_seq = int(math.floor(info["duration"] * (seq_exact_fps / info["exact_fps"]) + 0.5))
        nf = min(max(1, _round_frame(float(sc["duration"]) * seq_exact_fps)), max_out_seq)
        if nf <= 0:
            continue
        sc_val = _calc_fit_scale(info.get("display_width", info["width"]), info.get("display_height", info["height"]), seq_w, seq_h, "cover")
        mot = {"scale_val": sc_val} if abs(sc_val - 100.0) > 1e-3 else {}
        is_alpha = 1 if sc.get("mode") == "alpha" else 0
        by_strack[(is_alpha, int(sc.get("track", 1)))].append({
            "cid": f"sc-{idx}-{sc['id']}", "name": f"{sc.get('label', sc['id'])} [{'Alpha' if sc['mode']=='alpha' else 'H264'}]",
            "src": out_fp, "sf": sf, "ef": sf + nf, "inf": 0, "ouf": nf, "mot": mot,
            "kind": f"Motion {'Alpha' if sc['mode']=='alpha' else 'CFR'}",
        })
    for is_alpha, tr_k in sorted(by_strack.keys()):
        items = sorted(by_strack[(is_alpha, tr_k)], key=lambda x: (x["sf"], x["ef"]))
        if is_alpha == 0:
            prev_ef = 0
            for it in items:
                overlap = prev_ef - it["sf"]
                if 0 < overlap <= 2 and it["ef"] - prev_ef >= 1:
                    it["sf"] = prev_ef
                    it["ouf"] = it["ef"] - it["sf"]
                prev_ef = max(prev_ef, it["ef"])
        grp_lbl = f"HyperFrames {'Alpha ' if is_alpha else ''}Scenes (T{tr_k})"
        for lane in pack_tracks(items):
            video_groups.append((grp_lbl, lane))

    # Build Audio track groups (separated cleanly: video embedded audio / voice / BGM / SFX)
    audio_groups = []
    vid_aud_by_track = defaultdict(list)
    for idx, v in enumerate(top_videos, 1):
        if not v["want_audio"]:
            continue
        _, info = reg.register(v["resolved_src"])
        if not info["has_audio"]:
            continue
        dur_s = v["duration"] if v["duration"] > 0 else info["duration_sec"]
        sf = max(0, _round_frame(v["start"] * seq_exact_fps))
        inf = max(0, _round_frame(v["media_start"] * seq_exact_fps))
        max_out_seq = int(math.floor(info["duration"] * (seq_exact_fps / info["exact_fps"])))
        nf = min(max(1, _round_frame(dur_s * seq_exact_fps)), max(0, max_out_seq - inf))
        if nf > 0:
            vid_aud_by_track[v["track"]].append({
                "bid": f"va-{idx}", "name": f"Audio {v['label']}", "src": v["resolved_src"],
                "sf": sf, "ef": sf + nf, "inf": inf, "ouf": inf + nf, "level": v["volume"],
            })
    for tr_k in sorted(vid_aud_by_track.keys()):
        for lane in pack_tracks(vid_aud_by_track[tr_k]):
            audio_groups.append((f"Source Audio (T{tr_k})", lane))

    aud_by_track = defaultdict(list)
    for idx, a in enumerate(top_audios, 1):
        _, info = reg.register(a["resolved_src"])
        if not info["has_audio"]:
            continue
        dur_s = a["duration"] if a["duration"] > 0 else info["duration_sec"]
        sf = max(0, _round_frame(a["start"] * seq_exact_fps))
        inf = max(0, _round_frame(a["media_start"] * seq_exact_fps))
        max_out_seq = int(math.floor(info["duration"] * (seq_exact_fps / info["exact_fps"])))
        nf = min(max(1, _round_frame(dur_s * seq_exact_fps)), max(0, max_out_seq - inf))
        if nf > 0:
            aud_by_track[(1 if a["is_sfx"] else 0, a["track"])].append({
                "bid": f"au-{idx}-{a['id']}", "name": a["label"], "src": a["resolved_src"],
                "sf": sf, "ef": sf + nf, "inf": inf, "ouf": inf + nf, "level": a["volume"],
            })
    for key in sorted(aud_by_track.keys()):
        tag = "SFX" if key[0] == 1 else f"Audio/Voice (T{key[1]})"
        for lane in pack_tracks(aud_by_track[key]):
            audio_groups.append((tag, lane))

    # Ensure at least 1 video track and 1 stereo audio pair exist in valid XML
    if not video_groups:
        video_groups = [("Empty Video", [])]
    if not audio_groups:
        audio_groups = [("Empty Audio", [])]

    max_clip_frames = 0
    for _, lane in video_groups + audio_groups:
        for it in lane:
            if it["ef"] > max_clip_frames:
                max_clip_frames = it["ef"]
    total_frames = max(_round_frame(root_dur * seq_exact_fps) if root_dur > 0 else 0, max_clip_frames, 1)

    seq_name_clean = _sanitize_seq_name(args.seq_name or seq_title)

    # Assemble xmeml v4 XML
    xmeml = ET.Element("xmeml", {"version": "4"})
    seq = sub(xmeml, "sequence", attrib={"id": f"seq-{proj_name}"})
    sub(seq, "name", seq_name_clean)
    sub(seq, "duration", total_frames)
    add_rate(seq, fps, seq_ntsc)
    tc = sub(seq, "timecode"); add_rate(tc, fps, seq_ntsc); sub(tc, "string", "00:00:00:00"); sub(tc, "frame", 0); sub(tc, "displayformat", "NDF")

    med = sub(seq, "media")
    vid = sub(med, "video")
    vsc = sub(sub(vid, "format"), "samplecharacteristics")
    add_rate(vsc, fps, seq_ntsc); sub(vsc, "width", seq_w); sub(vsc, "height", seq_h)
    sub(vsc, "anamorphic", "FALSE"); sub(vsc, "pixelaspectratio", "square"); sub(vsc, "fielddominance", "none")

    track_summary_v = []
    for v_idx, (grp_name, lane) in enumerate(video_groups, 1):
        tr = sub(vid, "track"); sub(tr, "enabled", "TRUE"); sub(tr, "locked", "FALSE")
        for it in lane:
            ci = sub(tr, "clipitem", attrib={"id": it["cid"]})
            sub(ci, "name", it["name"]); sub(ci, "enabled", "TRUE"); add_rate(ci, fps, seq_ntsc)
            sub(ci, "start", it["sf"]); sub(ci, "end", it["ef"]); sub(ci, "in", it["inf"]); sub(ci, "out", it["ouf"])
            sub(ci, "alphatype", "straight")
            reg.append_file_node(ci, it["src"])
            if it.get("mot"):
                add_basic_motion(ci, **it["mot"])
        track_summary_v.append(f"  - Track V{v_idx}: {grp_name} ({len(lane)} clip)")

    aud = sub(med, "audio"); sub(aud, "numOutputChannels", 2)
    asc = sub(sub(aud, "format"), "samplecharacteristics"); sub(asc, "depth", 16); sub(asc, "samplerate", 48000)
    outs = sub(aud, "outputs")
    for ch in (1, 2):
        gr = sub(outs, "group"); sub(gr, "index", ch); sub(gr, "numchannels", 1); sub(gr, "downmix", 0); sub(sub(gr, "channel"), "index", ch)

    track_summary_a = []
    for a_idx, (grp_name, lane) in enumerate(audio_groups, 1):
        pair = [sub(aud, "track", {"currentExplodedTrackIndex": str(c), "totalExplodedTrackCount": "2", "premiereTrackType": "Stereo"}) for c in (0, 1)]
        for ch, tr in enumerate(pair, 1):
            sub(tr, "enabled", "TRUE"); sub(tr, "locked", "FALSE"); sub(tr, "outputchannelindex", ch)
        for ci_idx, it in enumerate(lane, 1):
            _, info = reg.register(it["src"])
            src_chs = info["channels"] or 1
            ch_map = [1, 1] if src_chs == 1 else [1, 2]
            cids = [f"{it['bid']}-L", f"{it['bid']}-R"]
            for ch_idx, (tr, cid) in enumerate(zip(pair, cids)):
                ci = sub(tr, "clipitem", attrib={"id": cid}); sub(ci, "name", it["name"]); sub(ci, "enabled", "TRUE"); add_rate(ci, fps, seq_ntsc)
                sub(ci, "start", it["sf"]); sub(ci, "end", it["ef"]); sub(ci, "in", it["inf"]); sub(ci, "out", it["ouf"])
                reg.append_file_node(ci, it["src"])
                st_el = sub(ci, "sourcetrack"); sub(st_el, "mediatype", "audio"); sub(st_el, "trackindex", ch_map[ch_idx])
                add_audio_levels(ci, level=it["level"])
                for l_i, l_id in enumerate(cids, 1):
                    lk = sub(ci, "link"); sub(lk, "linkclipref", l_id); sub(lk, "mediatype", "audio"); sub(lk, "trackindex", l_i); sub(lk, "clipindex", ci_idx); sub(lk, "groupindex", 1)
        track_summary_a.append(f"  - Track A{a_idx}: {grp_name} ({len(lane)} clip)")

    xml_path = os.path.join(out_dir, f"{proj_name}-Premiere.xml")
    rough = ET.tostring(xmeml, encoding="utf-8")
    lines = minidom.parseString(rough).toprettyxml(indent="  ", encoding="utf-8").decode("utf-8").splitlines()
    with open(xml_path, "w", encoding="utf-8") as f:
        f.write("\n".join([lines[0], "<!DOCTYPE xmeml>"] + lines[1:]) + "\n")

    n_alpha = sum(1 for s in manifest.get("scenes", []) if s.get("mode") == "alpha")
    n_h264 = sum(1 for s in manifest.get("scenes", []) if s.get("mode") == "opaque")
    guide_path = os.path.join(out_dir, "HUONG-DAN-MO-PREMIERE.txt")
    with open(guide_path, "w", encoding="utf-8") as f:
        f.write(
            f"PROJECT ADOBE PREMIERE PRO — {proj_name}\n"
            f"Thong so Sequence: {seq_w}x{seq_h} @ {seq_info['fps_expr']} fps | {total_frames} frames ({total_frames / seq_exact_fps:.2f}s)\n"
            f"Media/Scenes: {n_alpha} clip ProRes 4444 Alpha (.mov) + {n_h264} clip H.264 CFR CQ14 (.mp4)\n\n"
            f"1. Mo Adobe Premiere Pro -> File -> New Project -> File -> Import -> {os.path.basename(xml_path)}\n"
            f"2. Double-click vao Sequence '{seq_name_clean}' de xem & chinh sua tung track:\n"
            + "\n".join(track_summary_v + track_summary_a)
            + "\n3. Khi duyet xong tren Premiere: nhan Ctrl+M (File -> Export -> Media -> H.264 / Match Source) de tu xuat video MP4.\n"
        )

    print("Generated Premiere XML:", xml_path)
    print("Generated Guide:", guide_path)
    if args.validate:
        validate_xml(xml_path, scenes_dir=scenes_dir)


if __name__ == "__main__":
    main()

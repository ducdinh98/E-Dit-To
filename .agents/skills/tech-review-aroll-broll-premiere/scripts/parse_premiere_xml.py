"""Parse Adobe Premiere Pro FCP7 XML (xmeml v4/v5) into normalized A-roll cut JSON, sample-accurate WAV voice, and contact sheet."""
import argparse
import array
import json
import math
import os
import re
import subprocess
import sys
import urllib.parse
import wave
import xml.etree.ElementTree as ET
from concurrent.futures import ThreadPoolExecutor, as_completed
from PIL import Image, ImageDraw


def _find_by_basename(root_dir, target_name):
    target_lower = target_name.lower()
    for dirpath, _, filenames in os.walk(root_dir):
        for fn in filenames:
            if fn.lower() == target_lower:
                return os.path.normpath(os.path.join(dirpath, fn))
    return None


def url_to_local_path(pathurl, media_root=None):
    """Decode Premiere/FCP7 pathurl (file://localhost/..., file:///..., UNC) into a normalized Windows path."""
    if not pathurl:
        return ""
    raw = pathurl.strip()
    if raw.lower().startswith("file://localhost"):
        rest = raw[len("file://localhost"):]
    elif raw.lower().startswith("file://"):
        rest = raw[len("file://"):]
    else:
        rest = raw

    decoded = urllib.parse.unquote(rest)
    # Handle UNC paths like //server/share/... (leaving \\server\share\...)
    if decoded.startswith("//") and not re.match(r"^/[A-Za-z]:", decoded):
        local = os.path.normpath(decoded.replace("/", "\\"))
    else:
        # Strip leading '/' before Windows drive letter: /F:/... -> F:/...
        decoded = re.sub(r"^/+([A-Za-z]:)", r"\1", decoded)
        local = os.path.normpath(decoded.replace("/", "\\"))

    if media_root and not os.path.exists(local) and os.path.isdir(media_root):
        found = _find_by_basename(media_root, os.path.basename(local))
        if found:
            return found
    return local


def _extract_rotation(v_stream):
    """Extract normalized display rotation degrees (0/90/180/270) from ffprobe stream."""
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


def probe_source_info(fp):
    """Run ffprobe once per unique file and return normalized media metadata."""
    r = subprocess.run(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", fp],
        capture_output=True,
        text=True,
        encoding="utf-8",
        check=True,
    )
    d = json.loads(r.stdout)
    v = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), None)
    a = next((s for s in d.get("streams", []) if s.get("codec_type") == "audio"), None)
    dur_s = float(d.get("format", {}).get("duration", 0) or 0)
    if v and not dur_s and v.get("duration"):
        dur_s = float(v["duration"])
    if a and not dur_s and a.get("duration"):
        dur_s = float(a["duration"])

    v_fps = None
    if v:
        rf = v.get("r_frame_rate") or v.get("avg_frame_rate") or "0/1"
        if "/" in rf:
            num_s, den_s = rf.split("/", 1)
            num, den = int(num_s), int(den_s)
            v_fps = (num / den) if den else None
        else:
            v_fps = float(rf)

    raw_w = int(v["width"]) if v and v.get("width") else 0
    raw_h = int(v["height"]) if v and v.get("height") else 0
    rot_deg = _extract_rotation(v)
    if rot_deg in (90, 270):
        disp_w, disp_h = raw_h, raw_w
    else:
        disp_w, disp_h = raw_w, raw_h

    return {
        "path": os.path.abspath(fp),
        "duration_sec": dur_s,
        "width": raw_w,
        "height": raw_h,
        "rotation_deg": rot_deg,
        "display_width": disp_w,
        "display_height": disp_h,
        "video_fps": v_fps,
        "has_video": v is not None,
        "has_audio": a is not None,
        "channels": int(a["channels"]) if a and a.get("channels") else 0,
        "sample_rate": int(a["sample_rate"]) if a and a.get("sample_rate") else 48000,
    }


def _read_rate(el, default_tb=30, default_ntsc=False):
    if el is None:
        return default_tb, default_ntsc
    r = el.find("rate")
    if r is None:
        return default_tb, default_ntsc
    tb_txt = r.findtext("timebase")
    ntsc_txt = r.findtext("ntsc")
    tb = int(tb_txt) if tb_txt and tb_txt.strip().lstrip("-").isdigit() else default_tb
    ntsc = (ntsc_txt.strip().upper() == "TRUE") if ntsc_txt is not None else default_ntsc
    return tb, ntsc


def _exact_fps(tb, ntsc):
    return (tb * 1000.0 / 1001.0) if ntsc else float(tb)


def _is_disabled(el):
    txt = el.findtext("enabled")
    return txt is not None and txt.strip().upper() == "FALSE"


def _extract_basic_motion(clip_el):
    scale = 100.0
    cx = 0.0
    cy = 0.0
    rotation = 0.0
    for filt in clip_el.findall("filter"):
        if _is_disabled(filt):
            continue
        eff = filt.find("effect")
        if eff is None or _is_disabled(eff):
            continue
        eid = (eff.findtext("effectid") or "").strip().lower()
        ename = (eff.findtext("name") or "").strip().lower()
        if "timeremap" in eid or "time remap" in ename or eid == "speed":
            print(
                f"WARNING: Clip '{clip_el.findtext('name', '')}' has a '{eff.findtext('name', eid)}' filter; speed changes are not time-remapped in XML parser.",
                file=sys.stderr,
            )
            continue
        if eid == "basic" or ename == "basic motion":
            for p in eff.findall("parameter"):
                pid = (p.findtext("parameterid") or p.findtext("name") or "").strip().lower()
                if pid == "scale":
                    val = p.findtext("value")
                    if val is not None:
                        try:
                            scale = float(val)
                        except ValueError:
                            pass
                elif pid == "center":
                    v = p.find("value")
                    if v is not None:
                        try:
                            if v.findtext("horiz") is not None:
                                cx = float(v.findtext("horiz"))
                            if v.findtext("vert") is not None:
                                cy = float(v.findtext("vert"))
                        except ValueError:
                            pass
                elif pid == "rotation":
                    val = p.findtext("value")
                    if val is not None:
                        try:
                            rotation = float(val)
                        except ValueError:
                            pass
    return scale, cx, cy, rotation


def _extract_audio_level(clip_el):
    level = 1.0
    for filt in clip_el.findall("filter"):
        if _is_disabled(filt):
            continue
        eff = filt.find("effect")
        if eff is None or _is_disabled(eff):
            continue
        eid = (eff.findtext("effectid") or "").strip().lower()
        ename = (eff.findtext("name") or "").strip().lower()
        if eid == "audiolevels" or ename == "audio levels":
            for p in eff.findall("parameter"):
                pid = (p.findtext("parameterid") or p.findtext("name") or "").strip().lower()
                if pid == "level":
                    val = p.findtext("value")
                    if val is not None:
                        try:
                            level = float(val)
                        except ValueError:
                            pass
    return level


def _make_subclip_piece(base_clip, ov_s, ov_e, seq_exact_fps):
    nf = ov_e - ov_s
    clip_fps = base_clip["clip_exact_fps"]
    ratio = clip_fps / seq_exact_fps
    if abs(ratio - 1.0) < 1e-6:
        delta = ov_s - base_clip["start_frame"]
        sub_in = base_clip["in_frame"] + delta
        sub_out = sub_in + nf
    else:
        sub_in = round(base_clip["in_frame"] + (ov_s - base_clip["start_frame"]) * ratio)
        sub_out = round(base_clip["in_frame"] + (ov_e - base_clip["start_frame"]) * ratio)

    piece = dict(base_clip)
    piece["start_frame"] = ov_s
    piece["end_frame"] = ov_e
    piece["frames"] = nf
    piece["start_sec"] = round(ov_s / seq_exact_fps, 6)
    piece["end_sec"] = round(ov_e / seq_exact_fps, 6)
    piece["in_frame"] = sub_in
    piece["out_frame"] = sub_out
    piece["src_in_sec"] = round(sub_in / clip_fps, 6)
    piece["src_out_sec"] = round(sub_out / clip_fps, 6)
    return piece


def _flatten_video_tracks(tracks_clips, seq_exact_fps):
    """Flatten sorted track clip lists so higher tracks cleanly override lower tracks."""
    merged = []
    for tr_clips in tracks_clips:
        for hi in tr_clips:
            hs, he = hi["start_frame"], hi["end_frame"]
            next_merged = []
            for lo in merged:
                ls, le = lo["start_frame"], lo["end_frame"]
                if le <= hs or ls >= he:
                    next_merged.append(lo)
                else:
                    if ls < hs:
                        next_merged.append(_make_subclip_piece(lo, ls, hs, seq_exact_fps))
                    if le > he:
                        next_merged.append(_make_subclip_piece(lo, he, le, seq_exact_fps))
            hi_copy = dict(hi)
            hi_copy["frames"] = he - hs
            next_merged.append(hi_copy)
            next_merged.sort(key=lambda c: (c["start_frame"], c["end_frame"]))
            merged = next_merged
    for c in merged:
        c.pop("frames", None)
    return merged


def _build_file_map(root, media_root=None):
    file_map = {}
    for f_el in root.iter("file"):
        fid = f_el.attrib.get("id")
        if not fid:
            continue
        entry = file_map.setdefault(
            fid,
            {
                "id": fid,
                "name": None,
                "pathurl": None,
                "local_path": None,
                "timebase": None,
                "ntsc": None,
                "duration": None,
            },
        )
        name = f_el.findtext("name")
        if name and not entry["name"]:
            entry["name"] = name.strip()
        pu = f_el.findtext("pathurl")
        if pu and not entry["pathurl"]:
            entry["pathurl"] = pu.strip()
            entry["local_path"] = url_to_local_path(entry["pathurl"], media_root=media_root)
        rate_el = f_el.find("rate")
        if rate_el is not None and entry["timebase"] is None:
            tb, ntsc = _read_rate(f_el, 30, False)
            entry["timebase"] = tb
            entry["ntsc"] = ntsc
        dur_txt = f_el.findtext("duration")
        if dur_txt and dur_txt.strip().isdigit() and entry["duration"] is None:
            entry["duration"] = int(dur_txt.strip())
    return file_map


def _select_sequence(root, sequence_name=None):
    seqs = list(root.iter("sequence"))
    if not seqs:
        raise ValueError("No <sequence> element found in XML")
    if sequence_name:
        target = sequence_name.strip().lower()
        exact = [s for s in seqs if (s.findtext("name") or "").strip().lower() == target]
        if exact:
            return exact[0]
        sub_m = [s for s in seqs if target in (s.findtext("name") or "").strip().lower()]
        if sub_m:
            return sub_m[0]
        avail = [(s.findtext("name") or "(unnamed)") for s in seqs]
        raise ValueError(f"Sequence '{sequence_name}' not found. Available: {avail}")

    if len(seqs) > 1:
        names = [f"{s.findtext('name', '(unnamed)')} (dur={s.findtext('duration', '?')})" for s in seqs]
        print(f"Multiple sequences found: {names}. Selecting longest sequence.", file=sys.stderr)

    def seq_key(s):
        d = s.findtext("duration") or "0"
        return int(d) if d.strip().isdigit() else 0

    return max(seqs, key=seq_key)


def _resolve_clip_bounds(track_children, idx, ci):
    st_txt = ci.findtext("start")
    en_txt = ci.findtext("end")
    in_txt = ci.findtext("in")
    out_txt = ci.findtext("out")
    if None in (st_txt, en_txt, in_txt, out_txt):
        return None
    st, en, inf, ouf = int(st_txt), int(en_txt), int(in_txt), int(out_txt)
    if st == -1 and idx > 0 and track_children[idx - 1].tag == "transitionitem":
        t_st = track_children[idx - 1].findtext("start")
        if t_st is not None:
            st = int(t_st)
    if en == -1 and idx + 1 < len(track_children) and track_children[idx + 1].tag == "transitionitem":
        t_en = track_children[idx + 1].findtext("end")
        if t_en is not None:
            en = int(t_en)
    if st < 0 or en <= st:
        return None
    return st, en, inf, ouf


def parse_premiere_xml(
    xml_path,
    sequence_name=None,
    video_track="all",
    audio_track="all",
    media_root=None,
    allow_missing=False,
):
    """Parse FCP7 XML (xmeml) exported from Adobe Premiere Pro into structured cut metadata."""
    abs_xml = os.path.abspath(xml_path)
    tree = ET.parse(abs_xml)
    root = tree.getroot()
    if root.tag.lower() != "xmeml":
        raise ValueError(f"Expected <xmeml> root tag, got <{root.tag}>")

    file_map = _build_file_map(root, media_root=media_root)
    seq = _select_sequence(root, sequence_name=sequence_name)

    seq_name = (seq.findtext("name") or os.path.splitext(os.path.basename(abs_xml))[0]).strip()
    seq_tb, seq_ntsc = _read_rate(seq, 30, False)
    seq_exact_fps = _exact_fps(seq_tb, seq_ntsc)

    v_sc = seq.find("./media/video/format/samplecharacteristics")
    width = int(v_sc.findtext("width")) if v_sc is not None and v_sc.findtext("width") else 3840
    height = int(v_sc.findtext("height")) if v_sc is not None and v_sc.findtext("height") else 2160

    dur_txt = seq.findtext("duration")
    dur_frames = int(dur_txt) if dur_txt and dur_txt.strip().isdigit() else 0

    # Parse Video Tracks
    v_filter = None if str(video_track).lower() == "all" else int(video_track)
    per_track_video = []
    max_clip_end = 0
    referenced_files = set()

    for tidx, tr in enumerate(seq.findall("./media/video/track"), 1):
        if _is_disabled(tr):
            continue
        if v_filter is not None and tidx != v_filter:
            continue
        tr_children = list(tr)
        tr_clips = []
        for idx, child in enumerate(tr_children):
            if child.tag != "clipitem" or _is_disabled(child):
                continue
            f_el = child.find("file")
            if f_el is None:
                print(
                    f"WARNING: Skipping non-file V{tidx} item '{child.findtext('name', '(unnamed)')}'",
                    file=sys.stderr,
                )
                continue
            fid = f_el.attrib.get("id")
            finfo = file_map.get(fid, {})
            src = finfo.get("local_path") or ""
            bounds = _resolve_clip_bounds(tr_children, idx, child)
            if bounds is None:
                print(
                    f"WARNING: Skipping V{tidx} clipitem '{child.findtext('name', '')}' with unresolved bounds.",
                    file=sys.stderr,
                )
                continue
            st, en, inf, ouf = bounds
            clip_tb, clip_ntsc = _read_rate(child, finfo.get("timebase") or seq_tb, finfo.get("ntsc") if finfo.get("ntsc") is not None else seq_ntsc)
            clip_fps = _exact_fps(clip_tb, clip_ntsc)
            scale, cx, cy, rot = _extract_basic_motion(child)

            max_clip_end = max(max_clip_end, en)
            if src:
                referenced_files.add(src)
            tr_clips.append(
                {
                    "track_index": tidx,
                    "name": (child.findtext("name") or finfo.get("name") or os.path.basename(src)).strip(),
                    "src": src,
                    "start_frame": st,
                    "end_frame": en,
                    "start_sec": round(st / seq_exact_fps, 6),
                    "end_sec": round(en / seq_exact_fps, 6),
                    "in_frame": inf,
                    "out_frame": ouf,
                    "src_in_sec": round(inf / clip_fps, 6),
                    "src_out_sec": round(ouf / clip_fps, 6),
                    "clip_timebase": clip_tb,
                    "clip_ntsc": clip_ntsc,
                    "clip_exact_fps": clip_fps,
                    "scale": scale,
                    "center_x": cx,
                    "center_y": cy,
                    "rotation": rot,
                }
            )
        tr_clips.sort(key=lambda c: (c["start_frame"], c["end_frame"]))
        if tr_clips:
            per_track_video.append(tr_clips)

    video_clips = _flatten_video_tracks(per_track_video, seq_exact_fps)

    # Parse Audio Tracks with Exploded Stereo Deduplication
    a_filter = None if str(audio_track).lower() == "all" else int(audio_track)
    logical_audio_map = {}  # (logical_track, file_id, st, en, inf, ouf) -> clip dict
    prev_sig_by_id = {}  # raw clipitem id -> (logical_idx, sig)
    logical_idx = 0
    prev_was_exploded_0 = False

    for tr in seq.findall("./media/audio/track"):
        if _is_disabled(tr):
            prev_was_exploded_0 = False
            continue
        track_type = (tr.attrib.get("premiereTrackType") or "").strip()
        exploded_idx_txt = tr.attrib.get("currentExplodedTrackIndex")
        is_exploded_cont = (
            track_type.lower() == "stereo"
            and exploded_idx_txt is not None
            and exploded_idx_txt.isdigit()
            and int(exploded_idx_txt) > 0
            and prev_was_exploded_0
        )
        if not is_exploded_cont:
            logical_idx += 1
        cur_logical = logical_idx
        prev_was_exploded_0 = (
            track_type.lower() == "stereo"
            and exploded_idx_txt is not None
            and exploded_idx_txt == "0"
        )

        tr_children = list(tr)
        for idx, child in enumerate(tr_children):
            if child.tag != "clipitem" or _is_disabled(child):
                continue
            f_el = child.find("file")
            if f_el is None:
                continue
            fid = f_el.attrib.get("id")
            finfo = file_map.get(fid, {})
            src = finfo.get("local_path") or ""
            bounds = _resolve_clip_bounds(tr_children, idx, child)
            if bounds is None:
                continue
            st, en, inf, ouf = bounds
            max_clip_end = max(max_clip_end, en)
            if src:
                referenced_files.add(src)

            src_tr_el = child.find("./sourcetrack/trackindex")
            src_ch = int(src_tr_el.text) if src_tr_el is not None and src_tr_el.text.strip().isdigit() else 1

            # Check if this clip links to an immediately prior logical track with identical bounds (unattributed stereo pair)
            linked_stereo_target = None
            for lk in child.findall("link"):
                lref = lk.findtext("linkclipref")
                mtype = (lk.findtext("mediatype") or "").strip().lower()
                if lref and (not mtype or mtype == "audio") and lref in prev_sig_by_id:
                    prev_lidx, prev_key = prev_sig_by_id[lref]
                    if prev_lidx == cur_logical - 1 and prev_key[1:] == (fid, st, en, inf, ouf):
                        linked_stereo_target = prev_key
                        break

            if linked_stereo_target and linked_stereo_target in logical_audio_map:
                existing = logical_audio_map[linked_stereo_target]
                existing["channel_mode"] = "stereo"
                chs = sorted(set(existing["source_channels"] + [src_ch]))
                existing["source_channels"] = chs if len(chs) >= 2 else [1, 2]
                continue

            sig_key = (cur_logical, fid, st, en, inf, ouf)
            if sig_key in logical_audio_map:
                existing = logical_audio_map[sig_key]
                existing["channel_mode"] = "stereo"
                chs = sorted(set(existing["source_channels"] + [src_ch]))
                existing["source_channels"] = chs if len(chs) >= 2 else [1, 2]
                continue

            clip_tb, clip_ntsc = _read_rate(child, finfo.get("timebase") or seq_tb, finfo.get("ntsc") if finfo.get("ntsc") is not None else seq_ntsc)
            clip_fps = _exact_fps(clip_tb, clip_ntsc)
            level = _extract_audio_level(child)
            is_stereo_track = track_type.lower() == "stereo"
            entry = {
                "logical_track": cur_logical,
                "name": (child.findtext("name") or finfo.get("name") or os.path.basename(src)).strip(),
                "src": src,
                "start_frame": st,
                "end_frame": en,
                "start_sec": round(st / seq_exact_fps, 6),
                "end_sec": round(en / seq_exact_fps, 6),
                "in_frame": inf,
                "out_frame": ouf,
                "src_in_sec": round(inf / clip_fps, 6),
                "src_out_sec": round(ouf / clip_fps, 6),
                "clip_timebase": clip_tb,
                "clip_ntsc": clip_ntsc,
                "clip_exact_fps": clip_fps,
                "level": level,
                "channel_mode": "stereo" if is_stereo_track else "mono",
                "source_channels": [1, 2] if is_stereo_track else [src_ch],
            }
            logical_audio_map[sig_key] = entry
            cid = child.attrib.get("id")
            if cid:
                prev_sig_by_id[cid] = (cur_logical, sig_key)

    audio_clips = [
        c
        for c in logical_audio_map.values()
        if a_filter is None or c["logical_track"] == a_filter
    ]
    audio_clips.sort(key=lambda c: (c["logical_track"], c["start_frame"], c["end_frame"]))

    if dur_frames <= 0:
        dur_frames = max_clip_end

    # Compute gaps across [0, dur_frames)
    gaps = []
    cur_f = 0
    for vc in video_clips:
        if vc["start_frame"] > cur_f:
            gaps.append(
                {
                    "start_frame": cur_f,
                    "end_frame": vc["start_frame"],
                    "start_sec": round(cur_f / seq_exact_fps, 6),
                    "end_sec": round(vc["start_frame"] / seq_exact_fps, 6),
                }
            )
        cur_f = max(cur_f, vc["end_frame"])
    if cur_f < dur_frames:
        gaps.append(
            {
                "start_frame": cur_f,
                "end_frame": dur_frames,
                "start_sec": round(cur_f / seq_exact_fps, 6),
                "end_sec": round(dur_frames / seq_exact_fps, 6),
            }
        )

    # Validate files exist and probe unique media files
    missing = [p for p in sorted(referenced_files) if not (os.path.exists(p) and os.path.getsize(p) > 0)]
    if missing and not allow_missing:
        raise FileNotFoundError(
            "Missing or empty media file(s) referenced in Premiere XML:\n  - " + "\n  - ".join(missing)
        )

    media_files = {}
    for p in sorted(referenced_files):
        if os.path.exists(p) and os.path.getsize(p) > 0:
            media_files[p] = probe_source_info(p)
        else:
            media_files[p] = {"path": p, "missing": True}

    return {
        "xml_path": abs_xml,
        "sequence": {
            "name": seq_name,
            "width": width,
            "height": height,
            "timebase": seq_tb,
            "ntsc": seq_ntsc,
            "exact_fps": seq_exact_fps,
            "duration_frames": dur_frames,
            "duration_sec": round(dur_frames / seq_exact_fps, 6),
        },
        "media_files": media_files,
        "video_clips": video_clips,
        "audio_clips": audio_clips,
        "gaps": gaps,
    }


def load_or_parse_aroll_cuts(cfg):
    """Resolve Mode B aroll_cuts data from edl.json cfg dict, or return None for Mode A."""
    ac = cfg.get("aroll_cuts")
    if isinstance(ac, dict):
        return ac
    if isinstance(ac, str) and ac.strip():
        with open(ac, encoding="utf-8") as f:
            return json.load(f)
    axml = cfg.get("aroll_xml")
    if isinstance(axml, str) and axml.strip():
        return parse_premiere_xml(
            axml,
            sequence_name=cfg.get("sequence_name_in_xml"),
            media_root=cfg.get("media_root"),
        )
    return None


def slice_aroll_range(video_clips, start_frame, end_frame, seq_exact_fps):
    """Slice timeline interval [start_frame, end_frame) against ordered non-overlapping video_clips."""
    pieces = []
    cur = start_frame
    for c in video_clips:
        if c["end_frame"] <= cur:
            continue
        if c["start_frame"] >= end_frame:
            break
        if cur < c["start_frame"]:
            g_end = min(end_frame, c["start_frame"])
            pieces.append(
                {
                    "gap": True,
                    "start_frame": cur,
                    "end_frame": g_end,
                    "frames": g_end - cur,
                }
            )
            cur = g_end
            if cur >= end_frame:
                break
        ov_s = max(cur, c["start_frame"])
        ov_e = min(end_frame, c["end_frame"])
        if ov_e > ov_s:
            piece = _make_subclip_piece(c, ov_s, ov_e, seq_exact_fps)
            piece["gap"] = False
            pieces.append(piece)
            cur = ov_e
            if cur >= end_frame:
                break
    if cur < end_frame:
        pieces.append(
            {
                "gap": True,
                "start_frame": cur,
                "end_frame": end_frame,
                "frames": end_frame - cur,
            }
        )
    return pieces


def render_cut_audio(cuts_data, out_wav, sample_rate=48000, workers=4):
    """Assemble sample-accurate 48kHz 16-bit stereo WAV from audio_clips with zero cumulative drift."""
    seq = cuts_data["sequence"]
    exact_fps = float(seq["exact_fps"])
    dur_frames = int(seq["duration_frames"])
    total_samples = round(dur_frames * sample_rate / exact_fps)
    media_files = cuts_data.get("media_files", {})
    audio_clips = cuts_data.get("audio_clips", [])

    accum = array.array("i", [0]) * (total_samples * 2)

    def decode_clip(c):
        s0 = round(c["start_frame"] * sample_rate / exact_fps)
        s1 = min(total_samples, round(c["end_frame"] * sample_rate / exact_fps))
        n = max(0, s1 - s0)
        if n <= 0:
            return s0, 0, b""
        fast_ss = max(0.0, float(c["src_in_sec"]) - 1.0)
        rem_ss = max(0.0, float(c["src_in_sec"]) - fast_ss)
        dur_req = (n / sample_rate) + 0.15

        src = c["src"]
        m_info = media_files.get(src, {})
        src_channels = int(m_info.get("channels") or 2)
        ch_list = c.get("source_channels") or [1, 2]
        if c.get("channel_mode") == "mono" and src_channels >= 2:
            ch0 = max(0, min(src_channels - 1, int(ch_list[0]) - 1))
            af_parts = [f"pan=stereo|c0=c{ch0}|c1=c{ch0}"]
        else:
            af_parts = [f"aformat=sample_rates={sample_rate}:channel_layouts=stereo"]

        lvl = float(c.get("level", 1.0))
        if abs(lvl - 1.0) > 1e-4:
            af_parts.append(f"volume={lvl:.6f}")

        cmd = [
            "ffmpeg", "-y", "-hide_banner", "-v", "error",
            "-ss", f"{fast_ss:.6f}", "-i", src,
            "-ss", f"{rem_ss:.6f}", "-t", f"{dur_req:.6f}",
            "-vn", "-af", ",".join(af_parts),
            "-ar", str(sample_rate), "-ac", "2", "-f", "s16le", "pipe:1",
        ]
        res = subprocess.run(cmd, capture_output=True, check=True)
        need_bytes = n * 4
        pcm = res.stdout[:need_bytes]
        if len(pcm) < need_bytes:
            pcm = pcm + b"\x00" * (need_bytes - len(pcm))
        return s0, n, pcm

    with ThreadPoolExecutor(max_workers=max(1, workers)) as ex:
        futs = [ex.submit(decode_clip, c) for c in audio_clips]
        for fut in as_completed(futs):
            s0, n, pcm = fut.result()
            if n <= 0:
                continue
            samples = array.array("h")
            samples.frombytes(pcm)
            base_idx = s0 * 2
            for k, val in enumerate(samples):
                accum[base_idx + k] += val

    out_pcm = array.array("h", (max(-32767, min(32767, v)) for v in accum))
    os.makedirs(os.path.dirname(os.path.abspath(out_wav)), exist_ok=True)
    with wave.open(out_wav, "wb") as wf:
        wf.setnchannels(2)
        wf.setsampwidth(2)
        wf.setframerate(sample_rate)
        wf.writeframes(out_pcm.tobytes())
    return out_wav


def _fmt_tc(sec):
    m = int(sec // 60)
    s = sec - m * 60
    return f"{m:02d}:{s:04.1f}"


def build_contact_sheet(cuts_data, out_jpg, interval_sec=5.0, cols=None, thumb_w=None, thumb_h=None):
    """Build a labeled contact sheet grid sampled across the cut A-roll timeline."""
    seq = cuts_data["sequence"]
    is_vertical = int(seq.get("height", 0) or 0) > int(seq.get("width", 0) or 0)
    if cols is None:
        cols = 6 if is_vertical else 4
    if thumb_w is None:
        thumb_w = 270 if is_vertical else 480
    if thumb_h is None:
        thumb_h = 480 if is_vertical else 270
    dur_sec = float(seq["duration_sec"])
    exact_fps = float(seq["exact_fps"])
    v_clips = cuts_data["video_clips"]

    timestamps = []
    t = 0.0
    step = max(0.5, float(interval_sec))
    while t < dur_sec - 1e-3:
        timestamps.append(t)
        t += step
    if not timestamps:
        timestamps = [0.0]

    def grab_thumb(item):
        idx, ts = item
        tf = round(ts * exact_fps)
        match = None
        cut_no = 0
        for ci, c in enumerate(v_clips, 1):
            if c["start_frame"] <= tf < c["end_frame"]:
                match = c
                cut_no = ci
                break
        if match is None:
            im = Image.new("RGB", (thumb_w, thumb_h), (18, 18, 18))
            lbl = f"{_fmt_tc(ts)} | GAP"
            return idx, im, lbl

        src_t = match["src_in_sec"] + max(0.0, ts - match["start_sec"])
        cmd = [
            "ffmpeg", "-y", "-hide_banner", "-v", "error",
            "-ss", f"{src_t:.4f}", "-i", match["src"],
            "-frames:v", "1", "-vf", f"scale={thumb_w}:{thumb_h}:force_original_aspect_ratio=decrease,pad={thumb_w}:{thumb_h}:(ow-iw)/2:(oh-ih)/2:black",
            "-f", "image2pipe", "-vcodec", "mjpeg", "pipe:1",
        ]
        res = subprocess.run(cmd, capture_output=True)
        if res.returncode == 0 and res.stdout:
            from io import BytesIO
            im = Image.open(BytesIO(res.stdout)).convert("RGB")
        else:
            im = Image.new("RGB", (thumb_w, thumb_h), (35, 15, 15))
        lbl = f"{_fmt_tc(ts)} | cut #{cut_no} ({match['name'][:22]})"
        return idx, im, lbl

    thumbs = [None] * len(timestamps)
    with ThreadPoolExecutor(max_workers=4) as ex:
        for idx, im, lbl in ex.map(grab_thumb, enumerate(timestamps)):
            thumbs[idx] = (im, lbl)

    rows = math.ceil(len(thumbs) / cols)
    pad = 8
    sheet = Image.new("RGB", (cols * thumb_w + (cols + 1) * pad, rows * thumb_h + (rows + 1) * pad), (15, 15, 15))
    draw = ImageDraw.Draw(sheet)
    for i, (im, lbl) in enumerate(thumbs):
        r, c = divmod(i, cols)
        x = pad + c * (thumb_w + pad)
        y = pad + r * (thumb_h + pad)
        sheet.paste(im, (x, y))
        draw.rectangle([x, y, x + thumb_w - 1, y + 24], fill=(0, 0, 0))
        draw.text((x + 8, y + 6), lbl, fill=(245, 197, 24))

    os.makedirs(os.path.dirname(os.path.abspath(out_jpg)), exist_ok=True)
    sheet.save(out_jpg, "JPEG", quality=90)
    return out_jpg


def main():
    ap = argparse.ArgumentParser(description="Parse Premiere Pro FCP7 XML (xmeml) into normalized A-roll cuts JSON")
    ap.add_argument("--xml", required=True, help="Path to exported Premiere FCP7 XML (.xml)")
    ap.add_argument("--out-json", required=True, help="Output path for aroll_cuts.json")
    ap.add_argument("--sequence", default=None, help="Target sequence name if XML contains multiple")
    ap.add_argument("--video-track", default="all", help="1-based video track index or 'all'")
    ap.add_argument("--audio-track", default="all", help="1-based logical audio track index or 'all'")
    ap.add_argument("--media-root", default=None, help="Fallback root directory to relocate missing media by basename")
    ap.add_argument("--allow-missing-files", action="store_true", help="Do not fail if referenced media files are missing")
    ap.add_argument("--extract-audio", default=None, help="Optional output 48kHz stereo WAV voice master path")
    ap.add_argument("--contact-sheet", default=None, help="Optional output contact sheet JPG path")
    ap.add_argument("--contact-interval", type=float, default=5.0, help="Contact sheet sampling interval in seconds (default 5.0)")
    args = ap.parse_args()

    cuts = parse_premiere_xml(
        args.xml,
        sequence_name=args.sequence,
        video_track=args.video_track,
        audio_track=args.audio_track,
        media_root=args.media_root,
        allow_missing=args.allow_missing_files,
    )

    os.makedirs(os.path.dirname(os.path.abspath(args.out_json)), exist_ok=True)
    with open(args.out_json, "w", encoding="utf-8") as f:
        json.dump(cuts, f, ensure_ascii=False, indent=2)

    seq = cuts["sequence"]
    print(
        f"PARSED XML: '{seq['name']}' | {seq['width']}x{seq['height']} | "
        f"fps={seq['exact_fps']:.3f} (tb={seq['timebase']}, ntsc={seq['ntsc']}) | "
        f"{seq['duration_frames']}f ({seq['duration_sec']:.2f}s) | "
        f"video_clips={len(cuts['video_clips'])}, audio_clips={len(cuts['audio_clips'])}, "
        f"gaps={len(cuts['gaps'])}, sources={len(cuts['media_files'])}"
    )

    if args.extract_audio:
        wav_out = render_cut_audio(cuts, args.extract_audio)
        print("EXTRACTED VOICE WAV:", wav_out)
    if args.contact_sheet:
        jpg_out = build_contact_sheet(cuts, args.contact_sheet, interval_sec=args.contact_interval)
        print("BUILT CONTACT SHEET:", jpg_out)


if __name__ == "__main__":
    main()

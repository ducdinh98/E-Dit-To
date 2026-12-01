"""Generate standards-compliant Adobe Premiere Pro FCP7 XML (xmeml v4) + optional media prep & validation."""
import argparse
import glob
import json
import os
import re
import shutil
import subprocess
import urllib.parse
import xml.etree.ElementTree as ET
from xml.dom import minidom
from PIL import Image, ImageDraw, ImageOps


def path_to_url(win_path):
    norm = os.path.abspath(win_path).replace("\\", "/")
    drive, rest = norm[0], norm[2:]
    return f"file://localhost/{drive}%3a{urllib.parse.quote(rest, safe='/')}"


def probe_media(fp, fps):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", fp], capture_output=True, text=True, check=True)
    d = json.loads(r.stdout)
    v = next((s for s in d.get("streams", []) if s.get("codec_type") == "video"), None)
    a = next((s for s in d.get("streams", []) if s.get("codec_type") == "audio"), None)
    dur_s = float(d.get("format", {}).get("duration", 0) or 0)
    is_still = fp.lower().endswith((".png", ".jpg", ".jpeg"))
    if is_still:
        return {"path": fp, "name": os.path.basename(fp), "is_still": True, "width": int(v["width"]), "height": int(v["height"]), "timebase": fps, "ntsc": False, "duration": 18000, "has_video": True, "has_audio": False, "channels": 0, "sample_rate": 48000}
    if v:
        rf = v.get("r_frame_rate", f"{fps}/1")
        num, den = (int(x) for x in rf.split("/"))
        ntsc = (den == 1001)
        tb = fps if num in (fps, fps * 1000) else num
        nf = int(v["nb_frames"]) if v.get("nb_frames") and str(v["nb_frames"]).isdigit() else round(dur_s * fps)
    else:
        tb, ntsc, nf = fps, False, round(dur_s * fps)
    return {
        "path": fp, "name": os.path.basename(fp), "is_still": False,
        "width": int(v["width"]) if v else 0, "height": int(v["height"]) if v else 0,
        "timebase": tb, "ntsc": ntsc, "duration": nf,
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
    def __init__(self, fps):
        self.fps = fps
        self.meta, self.ids, self.defined, self.counter = {}, {}, set(), 0

    def register(self, fp):
        ap = os.path.abspath(fp)
        if ap not in self.ids:
            self.counter += 1
            self.ids[ap] = f"file-{self.counter}"
            self.meta[ap] = probe_media(ap, self.fps)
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
            sub(sc, "width", info["width"])
            sub(sc, "height", info["height"])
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


def encode_cfr4k(src, out_fp, vf, fps, ss=0.0, dur=None, extra_pad=False):
    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    if ss > 0:
        cmd += ["-ss", f"{ss:.4f}"]
    if dur is not None:
        cmd += ["-t", f"{dur:.4f}"]
    cmd += ["-i", src, "-vf", vf + (",tpad=stop_mode=clone:stop_duration=0.4" if extra_pad else ""),
            "-pix_fmt", "yuv420p", "-r", str(fps), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
            "-c:v", "h264_nvenc", "-preset", "p4", "-cq", "16", "-g", str(fps), "-bf", "0", "-an", out_fp]
    subprocess.run(cmd, check=True)


def validate_xml(xml_path):
    tree = ET.parse(xml_path)
    root = tree.getroot()
    seq = root.find("sequence")
    seq_dur = int(seq.find("duration").text)
    file_defs, file_refs = {}, []
    for f in root.iter("file"):
        fid = f.attrib.get("id")
        pu = f.find("pathurl")
        if pu is not None:
            assert fid not in file_defs, f"Duplicate <file id='{fid}'>"
            local = urllib.parse.unquote(pu.text[len("file://localhost/"):]).replace("/", "\\")
            assert os.path.exists(local) and os.path.getsize(local) > 0, f"Missing file: {local}"
            file_defs[fid] = (local, int(f.find("duration").text))
        else:
            file_refs.append(fid)
    assert not [r for r in file_refs if r not in file_defs], "Unresolved file refs"
    for tidx, tr in enumerate(seq.findall("./media/video/track"), 1):
        prev_end = -1
        for c in tr.findall("clipitem"):
            st, en, inf, ouf = int(c.find("start").text), int(c.find("end").text), int(c.find("in").text), int(c.find("out").text)
            fid = c.find("file").attrib["id"]
            assert 0 <= st < en <= seq_dur and st >= prev_end and (en - st) == (ouf - inf) and ouf <= file_defs[fid][1], f"Bad V{tidx} clip"
            prev_end = en
    for aidx, tr in enumerate(seq.findall("./media/audio/track"), 1):
        prev_end = -1
        for c in tr.findall("clipitem"):
            st, en, inf, ouf = int(c.find("start").text), int(c.find("end").text), int(c.find("in").text), int(c.find("out").text)
            assert 0 <= st < en <= seq_dur and st >= prev_end and (en - st) == (ouf - inf), f"Bad A{aidx} clip"
            prev_end = en
    print(f"XML VALIDATION PASSED: {len(file_defs)} media refs, 0 duplicates, 0 overlaps.")


def main():
    ap = argparse.ArgumentParser(description="Generate & validate Adobe Premiere Pro FCP7 XML from HyperFrames + edl.json")
    ap.add_argument("--project", required=True, help="HyperFrames project directory")
    ap.add_argument("--config", required=True, help="Path to edl.json")
    ap.add_argument("--out-dir", required=True, help="Output Premiere-Project directory")
    ap.add_argument("--lut", default=None, help="Path to .cube LUT to bundle in LUT/")
    ap.add_argument("--sfx-gain", type=float, default=0.35, help="Linear gain for SFX clips (default 0.35)")
    ap.add_argument("--seq-name", default=None, help="Sequence title inside Premiere")
    ap.add_argument("--prep-media", action="store_true", help="Copy LUT/SFX & prepare CFR 4K30 clips/slides inside Media/")
    ap.add_argument("--validate", action="store_true", help="Run automated XML & file integrity checks")
    args = ap.parse_args()

    with open(args.config, encoding="utf-8") as f:
        cfg = json.load(f)

    fps = int(cfg.get("fps", 30))
    aroll = cfg["aroll"]
    aroll_meta = probe_media(aroll, fps)
    total_frames = aroll_meta["duration"]
    out_dir = os.path.abspath(args.out_dir)
    lut_out = os.path.join(out_dir, "LUT")
    media_dir = os.path.join(out_dir, "Media")
    aux_dir = os.path.join(media_dir, "Aux-4K30")
    slides_dir = os.path.join(media_dir, "Camera-Slides")
    alpha_dir = os.path.join(media_dir, "Motion-4K-Alpha")
    sfx_dir = os.path.join(media_dir, "SFX")
    for d in [out_dir, lut_out, aux_dir, slides_dir, alpha_dir, sfx_dir]:
        os.makedirs(d, exist_ok=True)

    lut_src = args.lut or cfg.get("lut") or os.path.join(os.path.dirname(os.path.dirname(__file__)), "resources", "sony_slog3_to_rec709_v2.cube")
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
            if not src or kind in ("aroll", "punch25", "punch20", "broll"):
                continue
            key = (kind, src)
            if key in seen:
                continue
            seen.add(key)
            base = os.path.splitext(os.path.basename(src))[0]
            if kind in ("tvc", "ext", "camvid"):
                dst = os.path.join(aux_dir, f"{base}_4k30.mp4")
                encode_cfr4k(src, dst, f"scale=3840:2160:force_original_aspect_ratio=increase,crop=3840:2160,fps={fps},setsar=1", fps, extra_pad=(kind == "tvc"))
                resolved_src[key] = dst
            elif kind in ("zoomimg", "card_img"):
                dst = os.path.join(aux_dir, f"{base}_4k.png")
                im = Image.open(src).convert("RGB")
                ImageOps.fit(im, (3840, 2160), Image.Resampling.LANCZOS).save(dst, "PNG")
                resolved_src[key] = dst

    slide_cfg = cfg.get("camera_slides", {})
    slide_items = slide_cfg.get("items", [])
    slide_paths = []
    if slide_items:
        w, h = 3840, 2160
        base_bg = Image.new("RGB", (w, h), (11, 11, 11))
        d = ImageDraw.Draw(base_bg)
        for y in range(28, h, 56):
            for x in range(28, w, 56):
                d.ellipse([x - 2, y - 2, x + 2, y + 2], fill=(56, 56, 56))
        for k, it in enumerate(slide_items):
            dst = os.path.join(slides_dir, f"cam_slide_{k:02d}.png")
            if args.prep_media or not os.path.exists(dst):
                im = ImageOps.exif_transpose(Image.open(it["path"])).convert("RGB")
                im.thumbnail((int(w * 0.90), int(h * 0.94)), Image.Resampling.LANCZOS)
                can = base_bg.copy()
                pw, ph = im.size
                msk = Image.new("L", (pw, ph), 0)
                ImageDraw.Draw(msk).rounded_rectangle([0, 0, pw - 1, ph - 1], radius=24, fill=255)
                can.paste(im, ((w - pw) // 2, (h - ph) // 2), msk)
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

    reg = FileRegistry(fps)
    xmeml = ET.Element("xmeml", {"version": "4"})
    seq = sub(xmeml, "sequence", attrib={"id": f"seq-{cfg.get('project_name', 'main')}"})
    sub(seq, "name", args.seq_name or cfg.get("sequence_name", "Tech Review 4K 30fps (Creative Mode)"))
    sub(seq, "duration", total_frames)
    add_rate(seq, fps, False)
    tc = sub(seq, "timecode"); add_rate(tc, fps, False); sub(tc, "string", "00:00:00:00"); sub(tc, "frame", 0); sub(tc, "displayformat", "NDF")

    med = sub(seq, "media"); vid = sub(med, "video")
    vsc = sub(sub(vid, "format"), "samplecharacteristics")
    add_rate(vsc, fps, False); sub(vsc, "width", 3840); sub(vsc, "height", 2160); sub(vsc, "anamorphic", "FALSE"); sub(vsc, "pixelaspectratio", "square"); sub(vsc, "fielddominance", "none")

    def add_vclip(tr, cid, name, fp, sf, ef, inf, ouf, **mot):
        ci = sub(tr, "clipitem", attrib={"id": cid})
        sub(ci, "name", name); sub(ci, "enabled", "TRUE"); add_rate(ci, fps, False)
        sub(ci, "start", sf); sub(ci, "end", ef); sub(ci, "in", inf); sub(ci, "out", ouf); sub(ci, "alphatype", "straight")
        reg.append_file_node(ci, fp)
        if mot:
            add_basic_motion(ci, **mot)

    # V1: Continuous A-Roll split around Punch-in 125/120
    tr_v1 = sub(vid, "track"); sub(tr_v1, "enabled", "TRUE"); sub(tr_v1, "locked", "FALSE")
    punches = [(round(float(it["start"]) * fps), round(float(it["end"]) * fps), it["kind"]) for it in edl if it["kind"] in ("punch25", "punch20")]
    v1_blocks, cur = [], 0
    for ps, pe, pk in punches:
        if cur < ps:
            v1_blocks.append((cur, ps, "normal"))
        v1_blocks.append((ps, pe, pk))
        cur = pe
    if cur < total_frames:
        v1_blocks.append((cur, total_frames, "normal"))
    for i, (sf, ef, pk) in enumerate(v1_blocks, 1):
        kw = {"scale_val": 125.0, "center_y": -0.004} if pk == "punch25" else ({"scale_val": 120.0, "center_y": -0.003} if pk == "punch20" else {})
        add_vclip(tr_v1, f"v1-{i}", f"A-Roll ({pk})", aroll, sf, ef, sf, ef, **kw)

    # V2: Raw Sony S-Log3 B-Roll
    tr_v2 = sub(vid, "track"); sub(tr_v2, "enabled", "TRUE"); sub(tr_v2, "locked", "FALSE")
    for idx, it in enumerate([x for x in edl if x["kind"] == "broll"], 1):
        sf, ef = round(float(it["start"]) * fps), round(float(it["end"]) * fps)
        inf = round(float(it.get("ss", 0.0)) * fps)
        add_vclip(tr_v2, f"v2-{idx}", f"B-Roll S-Log3 {os.path.basename(it['src'])}", it["src"], sf, ef, inf, inf + (ef - sf))

    # V3: Auxiliary media + Camera slides
    tr_v3 = sub(vid, "track"); sub(tr_v3, "enabled", "TRUE"); sub(tr_v3, "locked", "FALSE")
    v3_i = 0
    for idx, it in enumerate(edl):
        kind = it["kind"]
        if kind in ("aroll", "punch25", "punch20", "broll"):
            continue
        sf = round(float(it["start"]) * fps)
        ef = total_frames if idx == len(edl) - 1 else round(float(it["end"]) * fps)
        nf = ef - sf
        if kind == "cam_slides" and slide_paths:
            tf = int(slide_cfg.get("transition_frames", 4))
            sf_list = [round(d * fps) for _, d in slide_paths]
            sf_list[-1] += nf - sum(sf_list)
            cf = sf
            for k, sl_len in enumerate(sf_list):
                v3_i += 1
                add_vclip(tr_v3, f"v3-s{k+1}", f"Camera Slide {k+1:02d}", slide_paths[k][0], cf, cf + sl_len, 30, 30 + sl_len)
                cf += sl_len
                if k < len(sf_list) - 1:
                    ti = sub(tr_v3, "transitionitem"); sub(ti, "start", cf - tf // 2); sub(ti, "end", cf + tf // 2); sub(ti, "alignment", "center"); add_rate(ti, fps, False)
                    eff = sub(ti, "effect"); sub(eff, "name", "Slide"); sub(eff, "effectid", "Slide"); sub(eff, "effectcategory", "Slide"); sub(eff, "effecttype", "transition"); sub(eff, "mediatype", "video"); sub(eff, "startratio", 0); sub(eff, "endratio", 1); sub(eff, "reverse", "FALSE")
        else:
            src_fp = resolved_src.get((kind, it.get("src")), it.get("src"))
            inf = round(float(it.get("ss", 0.0)) * fps) if kind in ("tvc", "ext", "camvid") else 0
            v3_i += 1
            mot = {"keyframes": [(0, 100.0), (nf, 103.5)]} if kind == "zoomimg" else {}
            add_vclip(tr_v3, f"v3-{v3_i}", os.path.basename(src_fp), src_fp, sf, ef, inf, inf + nf, **mot)

    # V4: 4K ProRes 4444 Alpha .mov clips
    tr_v4 = sub(vid, "track"); sub(tr_v4, "enabled", "TRUE"); sub(tr_v4, "locked", "FALSE")
    for sid, st, lbl in scenes:
        sf = round(st * fps)
        mov_fp = os.path.join(alpha_dir, f"{sid}.mov")
        _, info = reg.register(mov_fp)
        ef = min(total_frames, sf + info["duration"])
        add_vclip(tr_v4, f"v4-{sid}", lbl, mov_fp, sf, ef, 0, ef - sf)

    # Audio A1 (Voice) & A2 (SFX)
    aud = sub(med, "audio"); sub(aud, "numOutputChannels", 2)
    asc = sub(sub(aud, "format"), "samplecharacteristics"); sub(asc, "depth", 16); sub(asc, "samplerate", 48000)
    outs = sub(aud, "outputs")
    for ch in (1, 2):
        gr = sub(outs, "group"); sub(gr, "index", ch); sub(gr, "numchannels", 1); sub(gr, "downmix", 0); sub(sub(gr, "channel"), "index", ch)

    def make_pair():
        return [sub(aud, "track", {"currentExplodedTrackIndex": str(c), "totalExplodedTrackCount": "2", "premiereTrackType": "Stereo"}) for c in (0, 1)]

    pairs = [make_pair(), make_pair()]
    for pair in pairs:
        for ch, tr in enumerate(pair, 1):
            sub(tr, "enabled", "TRUE"); sub(tr, "locked", "FALSE"); sub(tr, "outputchannelindex", ch)

    def add_aud_clip(pair, bid, name, fp, sf, ef, level):
        _, info = reg.register(fp)
        nf = min(ef - sf, info["duration"])
        cids = [f"{bid}-L", f"{bid}-R"]
        for ch, (tr, cid) in enumerate(zip(pair, cids), 1):
            ci = sub(tr, "clipitem", attrib={"id": cid}); sub(ci, "name", name); sub(ci, "enabled", "TRUE"); add_rate(ci, fps, False)
            sub(ci, "start", sf); sub(ci, "end", sf + nf); sub(ci, "in", 0); sub(ci, "out", nf)
            reg.append_file_node(ci, fp)
            st_el = sub(ci, "sourcetrack"); sub(st_el, "mediatype", "audio"); sub(st_el, "trackindex", ch)
            add_audio_levels(ci, level=level)
            for l_i, l_id in enumerate(cids, 1):
                lk = sub(ci, "link"); sub(lk, "linkclipref", l_id); sub(lk, "mediatype", "audio"); sub(lk, "trackindex", l_i); sub(lk, "clipindex", 1); sub(lk, "groupindex", 1)

    add_aud_clip(pairs[0], "a1-aroll", f"Voice {os.path.basename(aroll)}", aroll, 0, total_frames, 1.0)
    for i, (sid, st, lbl) in enumerate(scenes, 1):
        wav_fp = os.path.join(sfx_dir, f"sfx-s{i:02d}.wav")
        if os.path.exists(wav_fp):
            sf = round(st * fps)
            add_aud_clip(pairs[1], f"a2-sfx-{i:02d}", f"SFX {sid}", wav_fp, sf, total_frames, args.sfx_gain)

    xml_path = os.path.join(out_dir, f"{cfg.get('project_name', 'project')}-Premiere.xml")
    rough = ET.tostring(xmeml, encoding="utf-8")
    lines = minidom.parseString(rough).toprettyxml(indent="  ", encoding="utf-8").decode("utf-8").splitlines()
    with open(xml_path, "w", encoding="utf-8") as f:
        f.write("\n".join([lines[0], "<!DOCTYPE xmeml>"] + lines[1:]) + "\n")

    with open(os.path.join(out_dir, "HUONG-DAN-MO-PREMIERE.txt"), "w", encoding="utf-8") as f:
        f.write(f"1. Mo Adobe Premiere Pro -> New Project -> File -> Import -> {os.path.basename(xml_path)}\n2. Track V2 chua B-Roll S-Log3 -> ap Master Lumetri Input LUT: LUT\\{os.path.basename(lut_src)}\n3. Track V1 A-Roll, V3 Tu lieu, V4 Motion 4K Alpha (.mov), A1 Voice, A2 SFX (-9.1dB).\n")

    print("Generated XML:", xml_path)
    if args.validate:
        validate_xml(xml_path)


if __name__ == "__main__":
    main()

"""Align Whisper word timestamps with user script (.docx/.txt/.md) and build 1-line Karaoke caption chunks."""
import argparse
import difflib
import json
import os
import re
import unicodedata
import zipfile
import xml.etree.ElementTree as ET


DEFAULT_COLORS = {
    "#FACC15": {"thấu", "kính", "tia", "sáng", "ois", "quang", "học", "gimbal", "nhiệt", "nóng", "mặt", "trời"},
    "#FF5A3C": {"rung", "lắc", "chóng", "văng", "lung", "tung", "nam", "châm", "đẩy", "kéo", "lạch", "cạch", "hoảng", "lỏng", "ốc", "sai", "lỗi"},
    "#38BDF8": {"cảm", "biến", "ảnh", "cuộn", "dây", "đồng", "từ", "trường", "con", "quay", "hồi", "chuyển", "chip", "xử", "lý", "góc", "nghiêng", "1mm", "sensor-shift", "nước", "lạnh"},
    "#4ADE80": {"đứng", "yên", "chính", "xác", "ổn", "định", "mượt", "nhanh", "tự", "do", "siêu", "mảnh", "lơ", "lửng", "đối", "lưu"},
}

COMPOUND_NEXT = {
    ("cảm", "biến"), ("thấu", "kính"), ("hồi", "chuyển"), ("con", "quay"),
    ("siêu", "mảnh"), ("lung", "tung"), ("vĩnh", "cửu"), ("giá", "đỡ"),
    ("khung", "đỡ"), ("nam", "châm"), ("dây", "đồng"), ("từ", "trường"),
    ("chính", "xác"), ("ổn", "định"), ("xử", "lý"), ("lạch", "cạch"),
    ("tự", "do"), ("trạng", "thái"), ("quang", "học"), ("chống", "rung"),
    ("tia", "sáng"), ("kim", "loại"), ("lơ", "lửng"), ("điện", "thoại"),
    ("mỏng", "dính"), ("bước", "chân"), ("chóng", "mặt"), ("gắn", "gimbal"),
    ("cực", "kỳ"), ("cụm", "camera"), ("chiếu", "thẳng"), ("ngược", "lại"),
    ("hàng", "trăm"), ("mỗi", "giây"), ("cao", "cấp"), ("dịch", "chuyển"),
    ("thời", "gian"), ("gian", "thực"), ("góc", "nghiêng"), ("tốc", "độ"),
    ("quay", "video"), ("đứng", "yên"), ("gắn", "chết"), ("lỏng", "ốc"),
    ("gần", "tai"), ("đừng", "hoảng"), ("lập", "tức"), ("ra", "lệnh"),
    ("sang", "trái"), ("sang", "phải"), ("lên", "xuống"), ("đúng", "1mm"),
    ("nước", "nóng"), ("nước", "lạnh"), ("đối", "lưu"), ("tự", "nhiên"),
    ("bồn", "bảo"), ("bảo", "ôn"), ("gioăng", "cao"), ("cao", "su"),
}


def fold_key(tok):
    s = unicodedata.normalize("NFD", tok.lower()).replace("đ", "d").replace("Đ", "d")
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    return re.sub(r"[^a-z0-9]", "", s)


def read_script_text(path):
    ext = os.path.splitext(path)[1].lower()
    if ext == ".docx":
        ns = {"w": "http://schemas.openxmlformats.org/wordprocessingml/2006/main"}
        with zipfile.ZipFile(path) as zf:
            xml_bytes = zf.read("word/document.xml")
        root = ET.fromstring(xml_bytes)
        paras = []
        for p in root.findall(".//w:p", ns):
            runs = [t.text or "" for t in p.findall(".//w:t", ns)]
            line = "".join(runs).strip()
            if line:
                paras.append(line)
        text = "\n".join(paras)
    else:
        with open(path, "r", encoding="utf-8-sig") as f:
            text = f.read().lstrip("\ufeff")

    # Clean stage cues [SFX], [CẢNH 1], markdown bullets/headings
    lines = []
    for raw in text.splitlines():
        s = re.sub(r"\[[^\]]+\]", " ", raw)
        s = re.sub(r"^\s*(?:#+|\*|-|\d+[.)])\s+", "", s).strip()
        if s:
            lines.append(s)
    return " ".join(lines)


def align_script_words(w_items, script_text):
    s_tokens = [t for t in re.split(r"\s+", script_text.strip()) if t]
    w_keys = [fold_key(x["w"]) for x in w_items]
    s_keys = [fold_key(t) for t in s_tokens]

    sm = difflib.SequenceMatcher(None, w_keys, s_keys, autojunk=False)
    replaced = 0
    unaligned = []
    aligned = [dict(x) for x in w_items]

    for tag, i1, i2, j1, j2 in sm.get_opcodes():
        if tag == "equal":
            # Restore exact script spelling/diacritics/punctuation on equal folded matches
            for k in range(i2 - i1):
                if aligned[i1 + k]["w"] != s_tokens[j1 + k]:
                    print(f"  [DIACRITIC] {aligned[i1+k]['w']} -> {s_tokens[j1+k]} @ {aligned[i1+k]['t']:.2f}s")
                    aligned[i1 + k]["w"] = s_tokens[j1 + k]
                    replaced += 1
        elif tag == "replace":
            lw, ls = i2 - i1, j2 - j1
            if lw == ls and lw <= 4:
                for k in range(lw):
                    ratio = difflib.SequenceMatcher(None, w_keys[i1 + k], s_keys[j1 + k]).ratio()
                    if ratio >= 0.35 or lw <= 2:
                        print(f"  [FIX]       {aligned[i1+k]['w']} -> {s_tokens[j1+k]} @ {aligned[i1+k]['t']:.2f}s (sim={ratio:.2f})")
                        aligned[i1 + k]["w"] = s_tokens[j1 + k]
                        replaced += 1
                    else:
                        unaligned.append((aligned[i1 + k]["t"], aligned[i1 + k]["w"], s_tokens[j1 + k]))
            elif lw <= 3 and ls <= 3:
                w_span = " ".join(x["w"] for x in aligned[i1:i2])
                s_span = " ".join(s_tokens[j1:j2])
                unaligned.append((aligned[i1]["t"], w_span, s_span))
            else:
                w_span = " ".join(x["w"] for x in aligned[i1:i2])
                s_span = " ".join(s_tokens[j1:j2])
                unaligned.append((aligned[i1]["t"], w_span, s_span))

    print(f"[ALIGN] Restored/fixed {replaced} words from script.")
    if unaligned:
        print(f"[REVIEW] {len(unaligned)} multi-word/ad-lib spans kept as Whisper output for manual check:")
        for t, w_s, s_s in unaligned[:15]:
            print(f"  @ {t:6.2f}s | Whisper='{w_s}' vs Script='{s_s}'")
    return aligned


def build_color_lookup(keywords_json_path):
    table = {c: set(words) for c, words in DEFAULT_COLORS.items()}
    if keywords_json_path and os.path.exists(keywords_json_path):
        custom = json.load(open(keywords_json_path, "r", encoding="utf-8"))
        for hex_col, words in custom.items():
            table.setdefault(hex_col, set()).update(w.lower() for w in words)
    lookup = {}
    for hex_col, words in table.items():
        for w in words:
            lookup[w.lower()] = hex_col
    return lookup


def main():
    ap = argparse.ArgumentParser(description="Build 1-line Vietnamese Karaoke chunks from Whisper JSON (+ optional script).")
    ap.add_argument("--words-json", required=True, help="Whisper word_timestamps JSON")
    ap.add_argument("--out-js", required=True, help="Output JS path setting window.<GLOBAL_VAR>")
    ap.add_argument("--script", default="", help="Optional .docx / .txt / .md script for automatic typo correction")
    ap.add_argument("--global-var", default="DIORAMA_CAPTION_CHUNKS", help="Window JS property name")
    ap.add_argument("--max-words", type=int, default=4, help="Max words per 1-line chunk (default: 4)")
    ap.add_argument("--max-chars", type=int, default=22, help="Max chars per 1-line chunk (default: 22)")
    ap.add_argument("--keywords-json", default="", help="Optional custom JSON { '#HEX': ['word1', ...] }")
    args = ap.parse_args()

    data = json.load(open(args.words_json, "r", encoding="utf-8"))
    duration = float(data.get("duration") or 0)
    color_lookup = build_color_lookup(args.keywords_json)

    raw_words = []
    for si, seg in enumerate(data.get("segments", [])):
        seg_words = seg.get("words") or []
        for wi, w in enumerate(seg_words):
            txt = w["word"].strip()
            if not txt:
                continue
            s = float(w["start"])
            e = float(w["end"])
            # Clamp Whisper leading pause on segment-initial word
            if wi == 0 and (e - s) > 0.36:
                s = max(s, e - 0.24)
            raw_words.append({"t": round(s, 3), "end": round(e, 3), "w": txt, "si": si})

    if args.script:
        script_txt = read_script_text(args.script)
        raw_words = align_script_words(raw_words, script_txt)

    for wd in raw_words:
        wd["low"] = wd["w"].lower().rstrip(".,?!:;\"'")
        wd["color"] = color_lookup.get(wd["low"])

    chunks = []
    cur = []
    for idx, wd in enumerate(raw_words):
        cur.append(wd)
        text_len = sum(len(x["w"]) for x in cur) + len(cur) - 1
        next_wd = raw_words[idx + 1] if idx + 1 < len(raw_words) else None
        next2_wd = raw_words[idx + 2] if idx + 2 < len(raw_words) else None
        force_break = False

        if next_wd is None:
            force_break = True
        else:
            gap = next_wd["t"] - wd["end"]
            next_len = text_len + 1 + len(next_wd["w"])
            keep_together = (wd["low"], next_wd["low"]) in COMPOUND_NEXT and next2_wd is not None
            next_is_compound_head = next2_wd is not None and (next_wd["low"], next2_wd["low"]) in COMPOUND_NEXT

            if wd["w"].endswith((".", ",", "?", "!", ";")) or next_wd["si"] != wd["si"] or gap > 0.30:
                force_break = True
            elif len(cur) >= args.max_words or next_len > args.max_chars:
                force_break = True
            elif next_is_compound_head and (text_len + 1 + len(next_wd["w"]) + 1 + len(next2_wd["w"]) > args.max_chars or len(cur) >= args.max_words - 1):
                force_break = True
            elif len(cur) >= args.max_words - 1 and not keep_together and next_len > args.max_chars - 5:
                force_break = True

        if force_break:
            c_start = max(0.0, round(cur[0]["t"] - 0.06, 3))
            c_end = round(cur[-1]["end"] + 0.14, 3)
            if next_wd is not None:
                next_start_est = max(0.0, round(next_wd["t"] - 0.06, 3))
                c_end = min(c_end, round(next_start_est - 0.01, 3))
            c_end = max(c_end, round(c_start + 0.25, 3))
            if chunks and c_start < chunks[-1]["end"] + 0.01:
                c_start = round(chunks[-1]["end"] + 0.01, 3)
            items = []
            for x in cur:
                obj = {"t": round(max(c_start, x["t"]), 3), "w": x["w"]}
                if x["color"]:
                    obj["color"] = x["color"]
                items.append(obj)
            max_end = round(duration - 0.05, 3) if duration > 0 else c_end
            chunks.append({"start": c_start, "end": min(max_end, c_end), "words": items})
            cur = []

    os.makedirs(os.path.dirname(os.path.abspath(args.out_js)), exist_ok=True)
    with open(args.out_js, "w", encoding="utf-8") as f:
        f.write(f"window.{args.global_var} = " + json.dumps(chunks, ensure_ascii=False, indent=2) + ";\n")

    print(f"[OK] Wrote {len(chunks)} 1-line caption chunks to {args.out_js} (window.{args.global_var})")


if __name__ == "__main__":
    main()

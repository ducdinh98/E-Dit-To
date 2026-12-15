"""Normalize voiceover using 2-pass FFmpeg loudnorm (48kHz stereo PCM WAV) with zero timing drift."""
import argparse
import json
import os
import re
import subprocess
import sys


def _probe(path):
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "stream=codec_name,sample_rate,channels:format=duration", "-of", "json", path],
        capture_output=True, text=True, check=True
    )
    return json.loads(res.stdout)


def main():
    ap = argparse.ArgumentParser(description="Two-pass FFmpeg loudnorm preserving exact original timing.")
    ap.add_argument("--in", dest="src", required=True, help="Input audio file")
    ap.add_argument("--out", dest="dst", required=True, help="Output 48kHz stereo WAV file")
    ap.add_argument("--target-i", type=float, default=-15.5, help="Target Integrated Loudness LUFS (default: -15.5)")
    ap.add_argument("--target-tp", type=float, default=-1.5, help="Target True Peak dBTP (default: -1.5)")
    ap.add_argument("--target-lra", type=float, default=7.0, help="Target Loudness Range LU (default: 7.0)")
    args = ap.parse_args()

    src = os.path.abspath(args.src)
    dst = os.path.abspath(args.dst)
    os.makedirs(os.path.dirname(dst), exist_ok=True)

    in_info = _probe(src)
    in_dur = float(in_info["format"]["duration"])

    af1 = f"loudnorm=I={args.target_i}:TP={args.target_tp}:LRA={args.target_lra}:print_format=json"
    p1 = subprocess.run(
        ["ffmpeg", "-hide_banner", "-y", "-i", src, "-af", af1, "-f", "null", "NUL" if os.name == "nt" else "/dev/null"],
        capture_output=True, text=True, encoding="utf-8", errors="replace"
    )
    if p1.returncode != 0:
        print(p1.stderr, file=sys.stderr)
        sys.exit(p1.returncode)

    m = re.search(r"\{[^{}]*\"input_i\"[^{}]*\}", p1.stderr, re.S)
    if not m:
        print("Failed to parse loudnorm pass-1 JSON from FFmpeg output.", file=sys.stderr)
        sys.exit(1)
    stats = json.loads(m.group(0))

    af2 = (
        f"loudnorm=I={args.target_i}:TP={args.target_tp}:LRA={args.target_lra}:linear=true:"
        f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
        f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
        f"offset={stats['target_offset']}"
    )
    p2 = subprocess.run(
        ["ffmpeg", "-hide_banner", "-y", "-i", src, "-af", af2, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", dst],
        capture_output=True, text=True, encoding="utf-8", errors="replace"
    )
    if p2.returncode != 0:
        print(p2.stderr, file=sys.stderr)
        sys.exit(p2.returncode)

    out_info = _probe(dst)
    out_dur = float(out_info["format"]["duration"])
    print(f"[OK] Normalized {in_dur:.3f}s -> {out_dur:.3f}s ({stats['input_i']} -> {stats['output_i']} LUFS) | {dst}")


if __name__ == "__main__":
    main()

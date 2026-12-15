"""Transcribe an audio/video file to word-level timestamps JSON using faster-whisper on CUDA (D:\\cache)."""
import argparse
import json
import os
import subprocess
import sys


def _register_cuda_dlls():
    os.environ.setdefault("XDG_CACHE_HOME", r"D:\cache")
    os.environ.setdefault("HF_HOME", r"D:\cache\huggingface")
    os.environ.setdefault("HF_HUB_CACHE", r"D:\cache\huggingface\hub")

    site_pkg = os.path.join(sys.prefix, "Lib", "site-packages")
    candidates = [
        os.path.join(site_pkg, "nvidia", "cublas", "bin"),
        os.path.join(site_pkg, "nvidia", "cudnn", "bin"),
        os.path.join(site_pkg, "ctranslate2"),
        r"D:\cache\venv_whisper\Lib\site-packages\nvidia\cublas\bin",
        r"D:\cache\venv_whisper\Lib\site-packages\nvidia\cudnn\bin",
        r"D:\cache\venv_whisper\Lib\site-packages\ctranslate2",
    ]
    added = []
    for p in candidates:
        if os.path.isdir(p) and p not in added:
            added.append(p)
            if hasattr(os, "add_dll_directory"):
                os.add_dll_directory(p)
    if added:
        os.environ["PATH"] = os.pathsep.join(added) + os.pathsep + os.environ.get("PATH", "")


def _probe_duration(path):
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=noprint_wrappers=1:nokey=1", path],
        capture_output=True, text=True, check=True
    )
    return round(float(res.stdout.strip()), 3)


def main():
    ap = argparse.ArgumentParser(description="Transcribe voiceover to word-level timestamps JSON (D:\\cache Whisper).")
    ap.add_argument("--audio", required=True, help="Input audio/video path")
    ap.add_argument("--out", required=True, help="Output JSON path (e.g. D:\\cache\\proj\\voice_words.json)")
    ap.add_argument("--language", default="vi", help="ISO language code (default: vi)")
    ap.add_argument("--model", default="large-v3", help="Whisper model size (default: large-v3)")
    args = ap.parse_args()

    _register_cuda_dlls()
    from faster_whisper import WhisperModel  # type: ignore

    audio_path = os.path.abspath(args.audio)
    out_path = os.path.abspath(args.out)
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    duration = _probe_duration(audio_path)

    try:
        model = WhisperModel(args.model, device="cuda", compute_type="float16", download_root=r"D:\cache\whisper")
        device_used = "cuda/float16"
    except Exception as exc:
        print(f"[WARN] CUDA init failed ({exc}), falling back to CPU int8...")
        model = WhisperModel(args.model, device="cpu", compute_type="int8", download_root=r"D:\cache\whisper")
        device_used = "cpu/int8"

    segments_iter, info = model.transcribe(
        audio_path,
        language=args.language,
        word_timestamps=True,
        vad_filter=False,
        condition_on_previous_text=False,
    )

    segments = []
    word_count = 0
    for seg in segments_iter:
        words = []
        for w in (seg.words or []):
            words.append({
                "start": round(float(w.start), 3),
                "end": round(float(w.end), 3),
                "word": w.word.strip(),
            })
        word_count += len(words)
        segments.append({
            "start": round(float(seg.start), 3),
            "end": round(float(seg.end), 3),
            "text": seg.text.strip(),
            "words": words,
        })

    payload = {
        "duration": duration,
        "language": getattr(info, "language", args.language),
        "device": device_used,
        "segments": segments,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=2)

    print(f"[OK] Transcribed {len(segments)} segments, {word_count} words ({duration:.3f}s, {device_used}) -> {out_path}")


if __name__ == "__main__":
    main()

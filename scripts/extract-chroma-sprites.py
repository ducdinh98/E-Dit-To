import os
import glob
import cv2
import numpy as np
from PIL import Image, ImageDraw

RAW_DIR = r"f:\App nha lam\motion-video-demo\videos\demo-dark-story-9x16\assets\sprites_raw"
OUT_DIR = r"f:\App nha lam\motion-video-demo\videos\demo-dark-story-9x16\assets\sprites"
PLATE_DIR = r"f:\App nha lam\motion-video-demo\videos\demo-dark-story-9x16\assets\plates"
QA_PATH = r"D:\cache\video_inspect_81b1\sprites_qa.png"

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(QA_PATH), exist_ok=True)

def chroma_despill_extract(src_path: str, dst_path: str):
    bgr = cv2.imread(src_path, cv2.IMREAD_COLOR)
    if bgr is None:
        raise FileNotFoundError(f"Cannot read {src_path}")

    hsv = cv2.cvtColor(bgr, cv2.COLOR_BGR2HSV).astype(np.float32)
    b, g, r = cv2.split(bgr.astype(np.float32))

    # Green excess metric: positive only when green strictly exceeds both red and blue
    max_rb = np.maximum(r, b)
    green_excess = g - max_rb

    # Hue in OpenCV is [0..180]; pure greens sit roughly in [36..88]
    h = hsv[:, :, 0]
    s = hsv[:, :, 1]
    is_green_hue = (h >= 34) & (h <= 92) & (s >= 40)

    # Smooth alpha ramp on green-hued pixels
    raw_alpha = np.where(
        is_green_hue,
        1.0 - np.clip((green_excess - 14.0) / 38.0, 0.0, 1.0),
        1.0,
    )

    # Suppress tiny noise specks far from main body
    mask_bin = (raw_alpha > 0.15).astype(np.uint8)
    num_labels, labels, stats, _ = cv2.connectedComponentsWithStats(mask_bin, connectivity=8)
    if num_labels > 1:
        # Keep components with area >= 0.4% of total image area
        min_area = int(bgr.shape[0] * bgr.shape[1] * 0.002)
        keep = np.zeros_like(raw_alpha, dtype=np.float32)
        for lbl in range(1, num_labels):
            if stats[lbl, cv2.CC_STAT_AREA] >= min_area:
                keep[labels == lbl] = 1.0
        # Feather mask boundary slightly so alpha edge stays smooth
        keep_blur = cv2.GaussianBlur(keep, (3, 3), 0.7)
        raw_alpha = np.minimum(raw_alpha, np.clip(keep_blur * 1.4, 0.0, 1.0))

    # 100% Green-spill suppression on semi-transparent / green-excess boundary pixels
    spill_mask = (green_excess > 0) & is_green_hue
    g_despilled = np.where(spill_mask, np.minimum(g, max_rb * 0.98 + 2.0), g)

    # Darken faint semi-transparent outer fringe slightly toward dark #12100E so it never halos
    edge_band = (raw_alpha > 0.02) & (raw_alpha < 0.85) & spill_mask
    r_out = np.where(edge_band, r * (0.4 + 0.6 * raw_alpha), r)
    g_out = np.where(edge_band, g_despilled * (0.4 + 0.6 * raw_alpha), g_despilled)
    b_out = np.where(edge_band, b * (0.4 + 0.6 * raw_alpha), b)

    rgba = np.stack([
        np.clip(r_out, 0, 255).astype(np.uint8),
        np.clip(g_out, 0, 255).astype(np.uint8),
        np.clip(b_out, 0, 255).astype(np.uint8),
        np.clip(raw_alpha * 255.0, 0, 255).astype(np.uint8),
    ], axis=-1)

    # Auto-crop to visible pixels with 16px margin
    ys, xs = np.where(rgba[:, :, 3] > 10)
    if len(ys) > 0 and len(xs) > 0:
        pad = 16
        y0 = max(0, int(ys.min()) - pad)
        y1 = min(rgba.shape[0], int(ys.max()) + pad + 1)
        x0 = max(0, int(xs.min()) - pad)
        x1 = min(rgba.shape[1], int(xs.max()) + pad + 1)
        rgba = rgba[y0:y1, x0:x1]

    Image.fromarray(rgba, mode="RGBA").save(dst_path)
    return rgba.shape

def main():
    raw_files = sorted(glob.glob(os.path.join(RAW_DIR, "*.png")))
    if not raw_files:
        raise RuntimeError(f"No raw sprites found in {RAW_DIR}")

    extracted = []
    for rp in raw_files:
        name = os.path.basename(rp)
        dp = os.path.join(OUT_DIR, name)
        shape = chroma_despill_extract(rp, dp)
        print(f"Extracted {name} -> {shape[1]}x{shape[0]}")
        extracted.append((name, dp))

    # Build QA sheet: row 1 = 4 plates, row 2 = up to 6 sprites composited on #12100E
    plate_files = sorted(glob.glob(os.path.join(PLATE_DIR, "*.png")))
    sheet_w, sheet_h = 1800, 960
    sheet = Image.new("RGB", (sheet_w, sheet_h), (18, 16, 14))
    draw = ImageDraw.Draw(sheet)

    for idx, pf in enumerate(plate_files[:4]):
        im = Image.open(pf).convert("RGB")
        im.thumbnail((280, 480))
        x = 30 + idx * 430
        sheet.paste(im, (x, 20))
        draw.text((x, 505), os.path.basename(pf), fill=(229, 169, 60))

    for idx, (name, sp) in enumerate(extracted[:6]):
        im = Image.open(sp).convert("RGBA")
        im.thumbnail((250, 250))
        x = 30 + idx * 290
        y = 560
        bg = Image.new("RGBA", (260, 260), (27, 23, 19, 255))
        bg.paste(im, ((260 - im.width) // 2, (260 - im.height) // 2), im)
        sheet.paste(bg.convert("RGB"), (x, y))
        draw.text((x, y + 268), name, fill=(245, 240, 230))

    sheet.save(QA_PATH)
    print(f"QA sheet written: {QA_PATH}")

    # Also build distinct rat_ghost.png from rat_happy.png (eliminates duplicate img src lint warning)
    happy_p = os.path.join(OUT_DIR, "rat_happy.png")
    if os.path.exists(happy_p):
        gh = Image.open(happy_p).convert("RGBA")
        arr = np.array(gh, dtype=np.float32)
        lum = 0.299 * arr[:, :, 0] + 0.587 * arr[:, :, 1] + 0.114 * arr[:, :, 2]
        arr[:, :, 0] = np.clip(lum * 0.85, 0, 255)
        arr[:, :, 1] = np.clip(lum * 0.82, 0, 255)
        arr[:, :, 2] = np.clip(lum * 0.76, 0, 255)
        arr[:, :, 3] = arr[:, :, 3] * 0.30
        Image.fromarray(arr.astype(np.uint8), mode="RGBA").save(os.path.join(OUT_DIR, "rat_ghost.png"))
        print("Created distinct rat_ghost.png")

if __name__ == "__main__":
    main()

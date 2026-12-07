import os
import glob
import cv2
import numpy as np

RAW_DIR = os.path.abspath("videos/demo-dark-story-9x16/assets/cm_illos_raw")
OUT_DIR = os.path.abspath("videos/demo-dark-story-9x16/assets/cm_illos")
QA_PATH = r"D:\cache\video_inspect_81b1\cm_illos_qa.png"

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(os.path.dirname(QA_PATH), exist_ok=True)


def extract_clean_rgba(img_bgr: np.ndarray, pad: int = 18) -> np.ndarray:
    h, w = img_bgr.shape[:2]
    b, g, r = cv2.split(img_bgr)
    max_rgb = np.maximum(np.maximum(r, g), b)
    min_rgb = np.minimum(np.minimum(r, g), b)

    # Dark ink outline barrier; close <5px hairline gaps so flood-fill cannot leak inside
    ink_mask = (max_rgb < 105).astype(np.uint8) * 255
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    closed_ink = cv2.morphologyEx(ink_mask, cv2.MORPH_CLOSE, kernel)

    # Exterior white candidate pixels
    white_cand = ((r > 230) & (g > 230) & (b > 230) & (closed_ink == 0)).astype(np.uint8)

    # Connected components of white pixels; any component touching outer image border is background
    num_labels, labels = cv2.connectedComponents(white_cand, connectivity=8)
    border_labels = set()
    border_labels.update(np.unique(labels[0, :]))
    border_labels.update(np.unique(labels[h - 1, :]))
    border_labels.update(np.unique(labels[:, 0]))
    border_labels.update(np.unique(labels[:, w - 1]))
    border_labels.discard(0)

    bg_mask = np.isin(labels, list(border_labels))

    # Also catch large enclosed neutral pure-white gaps (e.g. under office desk / inside curled tail loop)
    # without touching warm-cream foreground fills (rice grain, coffee mug, pages) or tiny eye shines.
    neutral_white = ((r > 240) & (g > 240) & (b > 240) & ((max_rgb.astype(np.int16) - min_rgb.astype(np.int16)) < 10) & (closed_ink == 0)).astype(np.uint8)
    nw_num, nw_labels, nw_stats, _ = cv2.connectedComponentsWithStats(neutral_white, connectivity=8)
    for lbl in range(1, nw_num):
        area = nw_stats[lbl, cv2.CC_STAT_AREA]
        if area > 450:
            bg_mask |= (nw_labels == lbl)

    # Build initial crisp alpha: 0 for exterior background, 255 for foreground
    alpha = np.where(bg_mask, 0, 255).astype(np.float32)

    # Soften only 1-2px along exterior edge where RGB ramps from #0F0F0F ink to white background
    dilated_bg = cv2.dilate(bg_mask.astype(np.uint8), np.ones((5, 5), np.uint8), iterations=1) > 0
    edge_band = dilated_bg & (~bg_mask) & (min_rgb > 95)
    edge_alpha = np.clip((250.0 - min_rgb.astype(np.float32)) / 155.0, 0.0, 1.0) * 255.0
    alpha = np.where(edge_band, edge_alpha, alpha)

    # Pull semi-transparent edge pixels toward #0F0F0F ink so zero white halo shows on cream/green
    bgr_out = img_bgr.astype(np.float32).copy()
    edge_soft = (alpha > 0) & (alpha < 245) & dilated_bg
    ink_target = np.array([15.0, 15.0, 15.0], dtype=np.float32)
    blend = np.clip(alpha / 245.0, 0.0, 1.0)[..., None]
    bgr_out[edge_soft] = bgr_out[edge_soft] * blend[edge_soft] + ink_target * (1.0 - blend[edge_soft])

    rgba = np.dstack([
        np.clip(bgr_out, 0, 255).astype(np.uint8),
        np.clip(alpha, 0, 255).astype(np.uint8),
    ])

    # Trim transparent margins with uniform padding
    ys, xs = np.where(rgba[:, :, 3] > 10)
    if len(xs) == 0 or len(ys) == 0:
        return rgba
    x0 = max(0, int(xs.min()) - pad)
    y0 = max(0, int(ys.min()) - pad)
    x1 = min(w, int(xs.max()) + pad + 1)
    y1 = min(h, int(ys.max()) + pad + 1)
    cropped = rgba[y0:y1, x0:x1]
    return cropped


def make_ghost(rgba: np.ndarray) -> np.ndarray:
    ghost = rgba.copy()
    # Tint into muted Neo-Brutalist sepia/orange-ink silhouette
    a = ghost[:, :, 3].astype(np.float32) * 0.36
    ghost[:, :, 0] = 28   # B
    ghost[:, :, 1] = 86   # G
    ghost[:, :, 2] = 220  # R (#DC561C warm muted orange-ink)
    ghost[:, :, 3] = np.clip(a, 0, 255).astype(np.uint8)
    return ghost


def main():
    files = sorted(glob.glob(os.path.join(RAW_DIR, "*.png")) + glob.glob(os.path.join(RAW_DIR, "*.jpg")))
    if not files:
        raise RuntimeError(f"No raw files found in {RAW_DIR}")

    extracted = []
    for fp in files:
        name = os.path.splitext(os.path.basename(fp))[0]
        img = cv2.imread(fp, cv2.IMREAD_COLOR)
        if img is None:
            raise RuntimeError(f"Failed to read {fp}")
        rgba = extract_clean_rgba(img, pad=18)
        out_fp = os.path.join(OUT_DIR, f"{name}.png")
        cv2.imwrite(out_fp, rgba)
        extracted.append((name, rgba))
        print(f"Saved {out_fp}: {rgba.shape[1]}x{rgba.shape[0]}")

        if name == "cm_rat_happy":
            ghost = make_ghost(rgba)
            ghost_fp = os.path.join(OUT_DIR, "cm_rat_ghost.png")
            cv2.imwrite(ghost_fp, ghost)
            extracted.append(("cm_rat_ghost", ghost))
            print(f"Saved {ghost_fp}: {ghost.shape[1]}x{ghost.shape[0]}")

    # Build QA sheet compositing over both #EFE9D9 cream (top) & #136636 green (bottom)
    cell = 340
    cols = 5
    rows = 2
    sheet = np.zeros((rows * cell, cols * cell, 3), dtype=np.uint8)
    cream_bgr = np.array([217, 233, 239], dtype=np.uint8)  # #EFE9D9
    green_bgr = np.array([54, 102, 19], dtype=np.uint8)    # #136636

    for idx, (name, rgba) in enumerate(extracted[: cols * rows]):
        r_idx = idx // cols
        c_idx = idx % cols
        y_top = r_idx * cell
        x_left = c_idx * cell
        bg_tile = np.zeros((cell, cell, 3), dtype=np.uint8)
        bg_tile[: cell // 2, :] = cream_bgr
        bg_tile[cell // 2 :, :] = green_bgr

        ih, iw = rgba.shape[:2]
        scale = min((cell - 50) / iw, (cell - 60) / ih)
        nw, nh = max(1, int(iw * scale)), max(1, int(ih * scale))
        resized = cv2.resize(rgba, (nw, nh), interpolation=cv2.INTER_AREA)
        ox = (cell - nw) // 2
        oy = (cell - nh) // 2 + 12

        a = resized[:, :, 3:4].astype(np.float32) / 255.0
        roi = bg_tile[oy : oy + nh, ox : ox + nw].astype(np.float32)
        fg = resized[:, :, :3].astype(np.float32)
        bg_tile[oy : oy + nh, ox : ox + nw] = np.clip(fg * a + roi * (1.0 - a), 0, 255).astype(np.uint8)

        cv2.putText(bg_tile, name, (12, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.62, (15, 15, 15), 2, cv2.LINE_AA)
        cv2.rectangle(bg_tile, (0, 0), (cell - 1, cell - 1), (15, 15, 15), 2)
        sheet[y_top : y_top + cell, x_left : x_left + cell] = bg_tile

    cv2.imwrite(QA_PATH, sheet)
    print(f"QA sheet saved: {QA_PATH}")


if __name__ == "__main__":
    main()

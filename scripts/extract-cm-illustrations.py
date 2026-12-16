import argparse
import glob
import math
import os
import cv2
import numpy as np

DEFAULT_RAW_DIR = os.path.abspath("videos/demo-dark-story-9x16/assets/cm_illos_raw")
DEFAULT_OUT_DIR = os.path.abspath("videos/demo-dark-story-9x16/assets/cm_illos")
DEFAULT_QA_PATH = r"D:\cache\video_inspect_81b1\cm_illos_qa.png"


def extract_clean_rgba(img_bgr: np.ndarray, hollow: bool = False, pad: int = 16) -> np.ndarray:
    """Extract clean transparent RGBA cutout on pure #FFFFFF background with #0F0F0F edge anti-fringe.

    hollow=True enables enclosed neutral-white pocket removal (for iron cages, bar gates, frames)
    while hollow=False preserves opaque white specular highlights & interior card fills on solid props.
    """
    h, w = img_bgr.shape[:2]
    b, g, r = cv2.split(img_bgr)
    max_rgb = np.maximum(np.maximum(r, g), b)
    min_rgb = np.minimum(np.minimum(r, g), b)

    # Dark ink outline barrier; close <5px hairline gaps so exterior flood-fill cannot leak inside
    ink_mask = (max_rgb < 105).astype(np.uint8) * 255
    kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
    closed_ink = cv2.morphologyEx(ink_mask, cv2.MORPH_CLOSE, kernel)

    white_cand = ((r > 224) & (g > 224) & (b > 224) & (closed_ink == 0)).astype(np.uint8)
    num_labels, labels = cv2.connectedComponents(white_cand, connectivity=8)
    border_labels = set()
    border_labels.update(np.unique(labels[0, :]))
    border_labels.update(np.unique(labels[h - 1, :]))
    border_labels.update(np.unique(labels[:, 0]))
    border_labels.update(np.unique(labels[:, w - 1]))
    border_labels.discard(0)

    bg_mask = np.isin(labels, list(border_labels))

    if hollow:
        neutral_white = (
            (r > 235)
            & (g > 235)
            & (b > 235)
            & ((max_rgb.astype(np.int16) - min_rgb.astype(np.int16)) < 12)
            & (closed_ink == 0)
        ).astype(np.uint8)
        nw_num, nw_labels, nw_stats, _ = cv2.connectedComponentsWithStats(neutral_white, connectivity=8)
        for lbl in range(1, nw_num):
            if nw_stats[lbl, cv2.CC_STAT_AREA] > 55:
                bg_mask |= nw_labels == lbl

    alpha = np.where(bg_mask, 0, 255).astype(np.float32)

    dilated_bg = cv2.dilate(bg_mask.astype(np.uint8), np.ones((7, 7), np.uint8), iterations=1) > 0
    edge_band = dilated_bg & (~bg_mask) & (min_rgb > 90)
    edge_alpha = np.clip((242.0 - min_rgb.astype(np.float32)) / 152.0, 0.0, 1.0) * 255.0
    alpha = np.where(edge_band, edge_alpha, alpha)

    bgr_out = img_bgr.astype(np.float32).copy()
    edge_soft = (alpha > 0) & (alpha < 248) & dilated_bg
    ink_target = np.array([15.0, 15.0, 15.0], dtype=np.float32)
    blend = np.clip(alpha / 248.0, 0.0, 1.0)[..., None]
    bgr_out[edge_soft] = bgr_out[edge_soft] * blend[edge_soft] + ink_target * (1.0 - blend[edge_soft])

    rgba = np.dstack([
        np.clip(bgr_out, 0, 255).astype(np.uint8),
        np.clip(alpha, 0, 255).astype(np.uint8),
    ])

    ys, xs = np.where(rgba[:, :, 3] > 10)
    if len(xs) == 0 or len(ys) == 0:
        return rgba
    x0 = max(0, int(xs.min()) - pad)
    y0 = max(0, int(ys.min()) - pad)
    x1 = min(w, int(xs.max()) + pad + 1)
    y1 = min(h, int(ys.max()) + pad + 1)
    return rgba[y0:y1, x0:x1]


def split_connected_islands(rgba: np.ndarray, min_area: int = 2000, pad: int = 12):
    """Split multi-island transparent cutout into individual tightly cropped RGBA sprites."""
    h, w = rgba.shape[:2]
    fg = (rgba[:, :, 3] > 20).astype(np.uint8)
    # Dilate slightly so tiny close ink anti-aliasing lines remain attached to their piece
    dil = cv2.dilate(fg, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5)), iterations=1)
    num_lbl, labels, stats, _ = cv2.connectedComponentsWithStats(dil, connectivity=8)
    islands = []
    for lbl in range(1, num_lbl):
        area = int(stats[lbl, cv2.CC_STAT_AREA])
        if area < min_area:
            continue
        ix0, iy0, iw, ih = int(stats[lbl, 0]), int(stats[lbl, 1]), int(stats[lbl, 2]), int(stats[lbl, 3])
        x0 = max(0, ix0 - pad)
        y0 = max(0, iy0 - pad)
        x1 = min(w, ix0 + iw + pad)
        y1 = min(h, iy0 + ih + pad)
        sub_mask = (labels[y0:y1, x0:x1] == lbl)
        piece = rgba[y0:y1, x0:x1].copy()
        piece[~sub_mask, 3] = 0
        # Tight re-trim to non-zero alpha
        pys, pxs = np.where(piece[:, :, 3] > 10)
        if len(pxs) > 0:
            piece = piece[max(0, int(pys.min()) - 8) : min(piece.shape[0], int(pys.max()) + 9),
                          max(0, int(pxs.min()) - 8) : min(piece.shape[1], int(pxs.max()) + 9)]
        islands.append((x0, y0, piece))
    # Sort top-to-bottom, left-to-right for deterministic indexing
    islands.sort(key=lambda item: (item[1] // 120, item[0]))
    return [p for _, _, p in islands]


def make_ghost(rgba: np.ndarray) -> np.ndarray:
    ghost = rgba.copy()
    a = ghost[:, :, 3].astype(np.float32) * 0.36
    ghost[:, :, 0] = 28
    ghost[:, :, 1] = 86
    ghost[:, :, 2] = 220
    ghost[:, :, 3] = np.clip(a, 0, 255).astype(np.uint8)
    return ghost


def write_qa_sheet(items, out_path: str, bg_bgr):
    if not items or not out_path:
        return
    os.makedirs(os.path.dirname(os.path.abspath(out_path)), exist_ok=True)
    cell = 340
    cols = 6 if len(items) > 15 else 5
    rows = max(1, math.ceil(len(items) / cols))
    sheet = np.full((rows * cell, cols * cell, 3), bg_bgr, dtype=np.uint8)
    txt_col = (15, 15, 15) if bg_bgr[2] > 180 else (239, 233, 217)

    for idx, (name, rgba) in enumerate(items):
        r_idx, c_idx = idx // cols, idx % cols
        y0, x0 = r_idx * cell, c_idx * cell
        cv2.rectangle(sheet, (x0 + 4, y0 + 4), (x0 + cell - 4, y0 + cell - 4), (15, 15, 15), 2)
        ih, iw = rgba.shape[:2]
        scale = min((cell - 56) / max(iw, 1), (cell - 62) / max(ih, 1))
        nw, nh = max(1, int(iw * scale)), max(1, int(ih * scale))
        resized = cv2.resize(rgba, (nw, nh), interpolation=cv2.INTER_AREA)
        px = x0 + (cell - nw) // 2
        py = y0 + (cell - nh - 26) // 2
        a = resized[:, :, 3:4].astype(np.float32) / 255.0
        roi = sheet[py : py + nh, px : px + nw].astype(np.float32)
        sheet[py : py + nh, px : px + nw] = np.clip(
            resized[:, :, :3].astype(np.float32) * a + roi * (1.0 - a), 0, 255
        ).astype(np.uint8)
        cv2.putText(sheet, f"{name} ({iw}x{ih})", (x0 + 10, y0 + cell - 14), cv2.FONT_HERSHEY_SIMPLEX, 0.44, txt_col, 1, cv2.LINE_AA)

    cv2.imwrite(out_path, sheet)
    print(f"QA sheet saved: {out_path}")


def main():
    ap = argparse.ArgumentParser(description="Extract Neo-Brutalist 2.5D Cel-Shaded RGBA cutouts")
    ap.add_argument("--raw-dir", default=DEFAULT_RAW_DIR)
    ap.add_argument("--out-dir", default=DEFAULT_OUT_DIR)
    ap.add_argument("--qa-cream", default="")
    ap.add_argument("--qa-green", default="")
    ap.add_argument("--qa-dual", default=DEFAULT_QA_PATH)
    ap.add_argument("--hollow", default="", help="Comma-separated basenames with hollow interior openings")
    ap.add_argument("--split-islands", default="", help="Comma-separated basenames whose islands should split to _01.._N")
    ap.add_argument("--pad", type=int, default=16)
    args = ap.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    hollow_set = {x.strip() for x in args.hollow.split(",") if x.strip()}
    split_set = {x.strip() for x in args.split_islands.split(",") if x.strip()}

    files = sorted(glob.glob(os.path.join(args.raw_dir, "*.png")) + glob.glob(os.path.join(args.raw_dir, "*.jpg")))
    if not files:
        raise RuntimeError(f"No raw files found in {args.raw_dir}")

    extracted = []
    for fp in files:
        name = os.path.splitext(os.path.basename(fp))[0]
        img = cv2.imread(fp, cv2.IMREAD_COLOR)
        if img is None:
            raise RuntimeError(f"Failed to read {fp}")
        rgba = extract_clean_rgba(img, hollow=(name in hollow_set), pad=args.pad)
        out_fp = os.path.join(args.out_dir, f"{name}.png")
        cv2.imwrite(out_fp, rgba)
        extracted.append((name, rgba))
        pct_trans = round(float(np.mean(rgba[:, :, 3] < 10) * 100.0), 1)
        print(f"Saved {name}.png: {rgba.shape[1]}x{rgba.shape[0]} (hollow={name in hollow_set}, transparent={pct_trans}%)")

        if name in split_set:
            pieces = split_connected_islands(rgba)
            for idx, p in enumerate(pieces, 1):
                p_name = f"{name}_{idx:02d}"
                cv2.imwrite(os.path.join(args.out_dir, f"{p_name}.png"), p)
                extracted.append((p_name, p))
                print(f"  -> Split island {p_name}.png: {p.shape[1]}x{p.shape[0]}")

        if name == "cm_rat_happy":
            ghost = make_ghost(rgba)
            cv2.imwrite(os.path.join(args.out_dir, "cm_rat_ghost.png"), ghost)
            extracted.append(("cm_rat_ghost", ghost))

    if args.qa_cream:
        write_qa_sheet(extracted, args.qa_cream, (217, 233, 239))
    if args.qa_green:
        write_qa_sheet(extracted, args.qa_green, (54, 102, 19))

    if not args.qa_cream and not args.qa_green and args.qa_dual:
        os.makedirs(os.path.dirname(os.path.abspath(args.qa_dual)), exist_ok=True)
        cell = 340
        cols = 5
        rows = max(1, math.ceil(len(extracted) / cols))
        sheet = np.zeros((rows * cell, cols * cell, 3), dtype=np.uint8)
        cream_bgr = np.array([217, 233, 239], dtype=np.uint8)
        green_bgr = np.array([54, 102, 19], dtype=np.uint8)
        for idx, (name, rgba) in enumerate(extracted):
            r_idx, c_idx = idx // cols, idx % cols
            y_top, x_left = r_idx * cell, c_idx * cell
            bg_tile = np.zeros((cell, cell, 3), dtype=np.uint8)
            bg_tile[: cell // 2, :] = cream_bgr
            bg_tile[cell // 2 :, :] = green_bgr
            ih, iw = rgba.shape[:2]
            scale = min((cell - 50) / max(iw, 1), (cell - 60) / max(ih, 1))
            nw, nh = max(1, int(iw * scale)), max(1, int(ih * scale))
            resized = cv2.resize(rgba, (nw, nh), interpolation=cv2.INTER_AREA)
            ox = (cell - nw) // 2
            oy = (cell - nh) // 2 + 12
            a = resized[:, :, 3:4].astype(np.float32) / 255.0
            roi = bg_tile[oy : oy + nh, ox : ox + nw].astype(np.float32)
            bg_tile[oy : oy + nh, ox : ox + nw] = np.clip(resized[:, :, :3].astype(np.float32) * a + roi * (1.0 - a), 0, 255).astype(np.uint8)
            cv2.putText(bg_tile, name, (12, 26), cv2.FONT_HERSHEY_SIMPLEX, 0.56, (15, 15, 15), 2, cv2.LINE_AA)
            cv2.rectangle(bg_tile, (0, 0), (cell - 1, cell - 1), (15, 15, 15), 2)
            sheet[y_top : y_top + cell, x_left : x_left + cell] = bg_tile
        cv2.imwrite(args.qa_dual, sheet)
        print(f"QA sheet saved: {args.qa_dual}")


if __name__ == "__main__":
    main()

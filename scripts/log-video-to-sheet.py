"""Append newly completed video versions to the multi-platform tracking Google Sheet."""

from __future__ import annotations

import argparse
from datetime import date
import json
from pathlib import Path
import shutil
import subprocess
import sys

SPREADSHEET_ID = "1JHrRQxAT316RQl-kIdFiH6oh6uuFpVaNErhviC8-LdI"
SHEET_NAME = "Danh sách Video"
SHEET_ID = 0
MAX_TEMPLATE_ROW = 200
TEMP_BATCH_JSON = Path(r"D:\cache\log_video_to_sheet_batch.json")

FORMAT_MAP: dict[str, list[str]] = {
    "16:9": ["Ngang (16:9)"],
    "Ngang (16:9)": ["Ngang (16:9)"],
    "9:16": ["Dọc (9:16)"],
    "Dọc (9:16)": ["Dọc (9:16)"],
    "both": ["Ngang (16:9)", "Dọc (9:16)"],
}


def date_serial(iso_date: str) -> int:
    """Convert YYYY-MM-DD string to Google Sheets serial date number."""
    parsed = date.fromisoformat(iso_date)
    return (parsed - date(1899, 12, 30)).days


def find_gsheets_bin() -> str:
    """Resolve gsheets CLI binary path on PATH."""
    binary = shutil.which("gsheets")
    if not binary:
        raise FileNotFoundError("Không tìm thấy CLI 'gsheets' trong PATH.")
    return binary


def run_gsheets(args: list[str]) -> str:
    """Execute gsheets CLI cleanly with UTF-8 decoding and shell=False."""
    cmd = [find_gsheets_bin(), *args]
    proc = subprocess.run(
        cmd,
        shell=False,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        check=False,
    )
    if proc.returncode != 0:
        err = (proc.stderr or proc.stdout or "").strip()
        raise RuntimeError(f"gsheets lỗi (exit {proc.returncode}): {err}")
    return proc.stdout


def load_existing_rows(spreadsheet_id: str) -> tuple[set[tuple[str, str]], int]:
    """Read C2:D200 and return existing (lower_title, format) pairs plus next empty 1-based row."""
    range_ref = f"'{SHEET_NAME}'!C2:D{MAX_TEMPLATE_ROW}"
    raw_out = run_gsheets(["readonly", "read", spreadsheet_id, range_ref, "--json"]).strip()
    rows: list[list[object]] = json.loads(raw_out) if raw_out else []
    if not isinstance(rows, list):
        raise ValueError(f"Định dạng JSON không hợp lệ từ gsheets read: {type(rows).__name__}")

    existing: set[tuple[str, str]] = set()
    next_row: int | None = None
    for idx, row in enumerate(rows):
        if not isinstance(row, list):
            continue
        title = str(row[0]).strip() if len(row) > 0 and row[0] is not None else ""
        fmt = str(row[1]).strip() if len(row) > 1 and row[1] is not None else ""
        if title:
            existing.add((title.lower(), fmt))
        elif next_row is None:
            next_row = 2 + idx

    if next_row is None:
        next_row = 2 + len(rows)
    return existing, next_row


def build_batch_requests(
    next_row: int,
    serial: int,
    title: str,
    formats: list[str],
    note: str,
) -> list[dict[str, object]]:
    """Build Sheets BatchUpdate requests writing only B:D (& K if set) without altering formulas/checkboxes."""
    requests: list[dict[str, object]] = []
    clean_note = note.strip()

    for offset, fmt_label in enumerate(formats):
        row_idx = (next_row - 1) + offset
        requests.append({
            "updateCells": {
                "start": {"sheetId": SHEET_ID, "rowIndex": row_idx, "columnIndex": 1},
                "rows": [{
                    "values": [
                        {"userEnteredValue": {"numberValue": serial}},
                        {"userEnteredValue": {"stringValue": title}},
                        {"userEnteredValue": {"stringValue": fmt_label}},
                    ]
                }],
                "fields": "userEnteredValue",
            }
        })
        if clean_note:
            requests.append({
                "updateCells": {
                    "start": {"sheetId": SHEET_ID, "rowIndex": row_idx, "columnIndex": 10},
                    "rows": [{
                        "values": [{"userEnteredValue": {"stringValue": clean_note}}]
                    }],
                    "fields": "userEnteredValue",
                }
            })

    requests.append({
        "autoResizeDimensions": {
            "dimensions": {
                "sheetId": SHEET_ID,
                "dimension": "ROWS",
                "startIndex": next_row - 1,
                "endIndex": (next_row - 1) + len(formats),
            }
        }
    })
    return requests


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Ghi tự động video mới hoàn thành vào Google Sheet quản lý đăng đa nền tảng."
    )
    parser.add_argument("--title", required=True, help="Tên video / dự án")
    parser.add_argument(
        "--format",
        required=True,
        choices=list(FORMAT_MAP.keys()),
        help="Định dạng video: 16:9, 9:16, both, 'Ngang (16:9)' hoặc 'Dọc (9:16)'",
    )
    parser.add_argument(
        "--date",
        default=date.today().isoformat(),
        help="Ngày hoàn thành (YYYY-MM-DD, mặc định hôm nay)",
    )
    parser.add_argument("--note", default="", help="Thư mục dự án hoặc ghi chú (cột K)")
    parser.add_argument(
        "--spreadsheet-id",
        default=SPREADSHEET_ID,
        help=f"Google Spreadsheet ID (mặc định {SPREADSHEET_ID})",
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Kiểm tra dòng dự kiến ghi mà không sửa Google Sheet",
    )
    return parser.parse_args()


def main() -> int:
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if hasattr(sys.stderr, "reconfigure"):
        sys.stderr.reconfigure(encoding="utf-8", errors="replace")

    args = parse_args()
    title = args.title.strip()
    if not title:
        print("Lỗi: --title không được để trống.", file=sys.stderr)
        return 1

    try:
        serial = date_serial(args.date)
    except ValueError:
        print(f"Lỗi: --date '{args.date}' phải có định dạng YYYY-MM-DD.", file=sys.stderr)
        return 1

    requested_formats = FORMAT_MAP[args.format]
    existing, next_row = load_existing_rows(args.spreadsheet_id)

    to_add: list[str] = []
    for fmt_label in requested_formats:
        if (title.lower(), fmt_label) in existing:
            print(f'[SKIP] Đã tồn tại: "{title}" [{fmt_label}]')
        else:
            to_add.append(fmt_label)

    if not to_add:
        return 0

    end_row = next_row + len(to_add) - 1
    if end_row > MAX_TEMPLATE_ROW:
        print(
            f"Lỗi: Bảng hiện có dòng mẫu tới hàng {MAX_TEMPLATE_ROW}, không đủ chỗ cho hàng {end_row}. "
            "Hãy mở rộng thêm dòng mẫu & công thức trên tab 'Tổng quan' trước khi ghi tiếp.",
            file=sys.stderr,
        )
        return 1

    note_preview = args.note.strip() or "(trống)"
    if args.dry_run:
        print(f"[DRY-RUN] Spreadsheet: {args.spreadsheet_id} (tab '{SHEET_NAME}')")
        for offset, fmt_label in enumerate(to_add):
            target_row = next_row + offset
            print(
                f"Row {target_row}: {args.date} (serial {serial}) | {title} | {fmt_label} | {note_preview}"
            )
        return 0

    payload = {"requests": build_batch_requests(next_row, serial, title, to_add, args.note)}
    TEMP_BATCH_JSON.parent.mkdir(parents=True, exist_ok=True)
    try:
        TEMP_BATCH_JSON.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
        run_gsheets(["mutate", "raw-batch", args.spreadsheet_id, "-f", str(TEMP_BATCH_JSON)])
    finally:
        if TEMP_BATCH_JSON.exists():
            TEMP_BATCH_JSON.unlink()

    for offset, fmt_label in enumerate(to_add):
        target_row = next_row + offset
        print(f"[OK] Đã ghi Row {target_row}: {args.date} | {title} | {fmt_label} | {note_preview}")
    print(f"Link: https://docs.google.com/spreadsheets/d/{args.spreadsheet_id}/edit")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

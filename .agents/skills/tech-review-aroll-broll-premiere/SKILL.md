---
name: tech-review-aroll-broll-premiere
description: >-
  End-to-end tech review video editing pipeline combining Đức Biết Tech A-roll + B-roll rhythm,
  Sony S-Log3 to Rec.709 color grading, HyperFrames Creative Mode motion graphics, 4K 30fps
  GPU hardware rendering, and Adobe Premiere Pro FCP7 XML + ProRes 4444 Alpha export.
  Use when the user provides A-roll + B-roll folders (or asks to edit a tech product review
  video, grade Sony S-Log3 B-roll, render 4K 30fps fast on GPU, or export an editable Premiere Pro
  project).
---

# Tech Review A-Roll + B-Roll + Creative Mode → 4K & Premiere Pro

Quy trình tự động hoá dựng video review công nghệ **4K 30fps** theo nhịp edit thực chiến (học từ `9BIyTozK6IU`) kết hợp **Creative Mode** (`HTML + Inline SVG + GSAP`), tuân thủ **3 cổng duyệt bắt buộc** (Brief → Storyboard → Studio Preview) và **Global Cache Policy (`D:\cache`)**.

## Tham chiếu & Tài nguyên đi kèm

- Phong cách edit & tỷ lệ nhịp cắt: [editing-style-guide.md](./references/editing-style-guide.md)
- Cấu trúc JSON cho EDL đa năng: [edl-schema.example.json](./references/edl-schema.example.json)
- LUT Sony A7IV S-Log3 → Rec.709 sẵn dùng: [sony_slog3_to_rec709_v2.cube](./resources/sony_slog3_to_rec709_v2.cube)
- Script tự động hoá:
  - Dựng base 4K song song 3 GPU NVENC: [build_base_4k.py](./scripts/build_base_4k.py)
  - Render 4K Final (8 Chrome GPU + CPU overlay + NVENC): [render_4k_ultra.mjs](./scripts/render_4k_ultra.mjs)
  - Xuất 20 clip Motion 4K ProRes 4444 Alpha: [export_premiere_alpha.mjs](./scripts/export_premiere_alpha.mjs)
  - Tạo XML Premiere 4 track video + 2 track audio stereo + kiểm tra tự động: [build_premiere_xml.py](./scripts/build_premiere_xml.py)

---

## Quy trình 5 giai đoạn

### Giai đoạn 1 — Kiểm kê tài nguyên, Bóc băng & Duyệt Brief (CỔNG DUYỆT 1)
1. **Không bao giờ dùng `read_file` trực tiếp lên `.mp4` lớn.** Kiểm tra thông số toàn bộ A-Roll, B-Roll, tư liệu bổ sung bằng `ffprobe` và trích xuất contact sheet vào `D:\cache\<project>\`.
2. Bóc băng word/phrase timestamps từ A-Roll bằng Whisper (`D:\cache\whisper`) để bám nhịp từng câu nói.
3. Kiểm tra không gian màu B-Roll (`color_transfer` / `bt709` vs raw Sony `S-Log3`). Nếu là S-Log3, áp thử LUT [sony_slog3_to_rec709_v2.cube](./resources/sony_slog3_to_rec709_v2.cube) xuất 1 ảnh so sánh Before/After kiểm tra bằng mắt trước khi dùng.
4. Nếu thiếu B-Roll minh hoạ (màu sắc, phụ kiện trong hộp...), tải clip YouTube HD/4K về `D:\cache\<project>\ext\` bằng `yt-dlp` và lấy chính xác `SOURCE IN–OUT`.
5. Lập bảng kế hoạch phân cảnh (`VOICE IN–OUT`, A-Roll / Punch-in 120–125% / B-Roll / Full Motion / Pass-through) thành `edl.json` + `BRIEF.md`. **DỪNG LẠI** trình bày cho người dùng duyệt trước khi dựng Storyboard.

### Giai đoạn 2 — Dựng & Duyệt Storyboard trực quan (CỔNG DUYỆT 2)
1. Sao chép bộ font offline (`Be Vietnam Pro` 500–900 + `JetBrains Mono` 700–800) vào `assets/fonts/` của project và đảm bảo CSS:
   - `fonts-root.css` & `fonts-subcomp.css` dùng đường dẫn tương đối `url('./...')` (vì tệp CSS nằm ngay trong `assets/fonts/`).
   - Đặt `font-display: block;` (tránh nháy fallback font khi render/preview).
   - **Phải hoàn thiện đúng file `fonts-subcomp.css` TRƯỚC khi chụp ảnh Storyboard** để không bao giờ bị lỗi fallback `Times New Roman` trên dấu tiếng Việt (`Ệ`, `Ơ`, `Đ`, `Ấ`...).
2. Dựng `boards/storyboard.html` (đặt `font-weight: 500` cho `body`) + `STORYBOARD.md`, chụp đủ các trang ra `boards/stills/*.jpg` bằng Chrome headless (cắt vừa mép dưới khung trắng) và đọc lại bằng `read_file`. **DỪNG LẠI** chờ người dùng duyệt Storyboard.

### Giai đoạn 3 — Code HyperFrames, Kiểm tra 100% Pixel & Mở Studio Preview (CỔNG DUYỆT 3)
1. Tạo `index.html` + `compositions/scene-01..NN.html` (đặt `data-composition-id="scene-XX"` khớp tên file):
   - Giữ `100%` giọng A-Roll gốc; B-Roll giữ câm tiếng; cắt khoảng lặng đầu SFX và gán `data-volume="0.35"`.
   - Khai báo đầy đủ `data-composition-variables` nhãn tiếng Việt trên `index.html`.
   - **Phân tầng 2 loại cảnh (`Tầng 1 sạch` vs `Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG`):** Tầng 1 (B-Roll / Báo chí / Ảnh màn hình) ưu tiên to sạch `65%–82%`, báo chí/tweet chữ ngang bắt buộc `object-fit: contain` (cấm cắt chữ mép & cấm đè sticker/video/layer lên mặt chữ, footer đặt tách dưới ảnh) kèm **quét vệt tô vàng dạ quang (`#F5C518` chuẩn / `#F2B705` Noel, `mix-blend-mode: multiply`, `clipPath` trái→phải theo voice)** vào đúng tiêu đề hoặc đoạn nội dung liên quan (đo chuẩn toạ độ bằng `read_file` và kiểm chứng trên snapshot), B-roll tối đa `1–2` pill gọn; Tầng 2 (`Full 100% Motion`) bung **Rigged SVG** cơ học + **chủ động sinh bản vẽ minh hoạ PNG tách nền (`image-generator` + `remove-background --device cuda` → `assets/illustrations/*.png`)** gắn **Living Idle + Camera 2.5D nhẹ + SVG động chồng lớp tương tác** (đèn LED, đồng xu/tia lửa bay, tia quét) + tuỳ chọn *Blueprint X-Ray Inset* / *Collage chỉ đỏ* (mặc định `creative-mode` thường; chỉ bật `creative-mode-noel` khi người dùng yêu cầu riêng Noel).
   - **Font trong sub-composition, Không Unicode Emoji & Tâm xoay `svgOrigin`:** Nhúng `@font-face` (`Be Vietnam Pro` 600–900 + `JetBrains Mono`) ngay bên trong `<template><style>` của từng sub-composition (và `index.html`); **cấm dùng mọi Unicode emoji** (`🎄`, `✓`, `⚡`, cờ quốc gia) — luôn vẽ bằng Inline `<svg>`; văn bản tiếng Việt phải ở chuẩn Unicode `NFC`. Các phần tử SVG tự xoay vẽ trực tiếp quanh tâm gốc `(cx, cy)` (tách `translate` ra `<g>` ngoài) và truyền `svgOrigin: "cx cy"` để chống `rotation_pivot_drift`; không `filter: blur(...)` trên layer chính; gắn `data-layout-allow-overflow` / `data-hf-media-start-basis="local"` khi cần.
   - Khởi tạo trạng thái ẩn ban đầu bằng `gsap.set(...)` bên ngoài timeline (tránh `gsap_timeline_set_initial_hide`).
2. Chạy nghiệm thu kỹ thuật (đều hướng biến môi trường cache sang `D:\cache`):
   - `npx --yes hyperframes@0.8.181 check "<projDir>"` → **0 errors, 0 warnings, WCAG AA 100%**.
   - `node token-lite/scripts/sync-text.mjs "<projDir>" --variables`.
   - Chụp `hyperframes snapshot` các cảnh chữ tiêu biểu, crop ở **tỷ lệ 100% pixel gốc** bằng Pillow và soi bằng `read_file` để chắc chắn 0 lỗi dấu tiếng Việt.
3. Chạy Studio Preview ở chế độ gắn chặt tiến trình:
   `npx --yes hyperframes@0.8.181 preview "<projDir>" --foreground --port=4310 --no-open --no-proxy`
   và kiểm tra `Invoke-WebRequest http://localhost:4310/` trả về `200 OK`. **DỪNG LẠI** chờ người dùng xác nhận xuất video.

### Giai đoạn 4 — Xuất Video 4K 30fps Final (Khi người dùng chốt xuất)
1. Tắt `hyperframes preview` đang chạy để giải phóng 100% GPU/RAM, chạy `sync-text.mjs "<projDir>"` nếu người dùng có sửa chữ trên Studio.
2. Chạy [build_base_4k.py](./scripts/build_base_4k.py) dựng video nền `source_4k.mp4` (`3840×2160 @ 30fps`) bằng 3 luồng GPU `h264_nvenc`.
3. Chạy [render_4k_ultra.mjs](./scripts/render_4k_ultra.mjs) để 8 luồng Chrome GPU (`deviceScaleFactor: 2`) chụp toàn bộ frame motion 4K qua local HTTP font server (`document.fonts.check` assert), rồi ghép bằng pipeline hybrid (`-reinit_filter 0 -hwaccel cuda -thread_queue_size 64` + CPU `overlay=0:0:eof_action=pass` + `h264_nvenc`) ra **DUY NHẤT 1 file MP4 cuối cùng** ngay trong thư mục đầu vào (không giữ bản sao ở `renders/`).
4. Kiểm chứng file thành phẩm bằng `ffprobe`, `volumedetect`, trích xuất contact sheet & **crop 100% pixel gốc 4K** đọc lại qua `read_file`, sau đó dọn file cache nặng trong `D:\cache`.

### Giai đoạn 5 — Xuất Bộ Project Adobe Premiere Pro (Khi người dùng yêu cầu)
Mặc định dùng **Phương án 1** (liên kết trực tiếp A-Roll & B-Roll S-Log3 gốc + đính kèm `.cube` LUT để nhẹ ổ và giữ nguyên chất lượng chỉnh màu gốc):
1. Chạy [export_premiere_alpha.mjs](./scripts/export_premiere_alpha.mjs) xuất toàn bộ cảnh motion HTML thành clip **4K ProRes 4444 Alpha `.mov`** (`yuva444p10le`/`yuva444p12le`) có kênh trong suốt thực.
2. Chạy [build_premiere_xml.py](./scripts/build_premiere_xml.py) với cờ `--prep-media --validate` để:
   - Chép LUT + SFX + chuẩn hoá clip phụ (TVC, YouTube, Video/Ảnh camera kèm viền dot-grid) sang chuẩn 4K30 CFR đặt vào `Media/`.
   - Sinh file `Poco-*.xml` (`xmeml version="4"`) phân tách 4 track Video (`V1` A-Roll+Punch-in, `V2` Sony S-Log3 B-Roll, `V3` Tư liệu + Transition Slide 4 frame, `V4` Motion 4K Alpha) và 2 track Audio Stereo (`A1` Voice 0dB, `A2` SFX -9.1dB) + `HUONG-DAN-MO-PREMIERE.txt`.
   - Tự động kiểm tra XML (parse, đủ 100% file tồn tại, 0 trùng `<file id>`, 0 đè clip, khớp từng frame) và test alpha thực tế trên nền caro.

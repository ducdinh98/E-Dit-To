---
name: tech-review-aroll-broll-premiere
description: >-
  End-to-end tech review video editing pipeline combining Đức Biết Tech A-roll + B-roll rhythm,
  Sony S-Log3 to Rec.709 color grading, HyperFrames Creative Mode motion graphics, and
  Adobe Premiere Pro FCP7 XML + 4K ProRes 4444 Alpha export (default deliverable is the editable
  Premiere Pro project bundle only; does NOT render a 4K MP4 unless explicitly requested).
  Supports BOTH single A-roll MP4 input AND pre-cut Adobe Premiere Pro Final Cut Pro XML (.xml)
  A-roll input (preserving 100% original cut points on V1/A1) plus optional processed .wav master audio.
  Use when the user provides A-roll + B-roll folders (or pre-cut Premiere XML + B-roll folders) or
  asks to edit a tech product review video, grade Sony S-Log3 B-roll, or export an editable Premiere Pro project.
---

# Tech Review A-Roll + B-Roll + Creative Mode → Project Adobe Premiere Pro

Quy trình tự động hoá biên tập review công nghệ **30fps** (hỗ trợ cả bản ngang **`16:9` 4K `3840×2160` — Mẫu 6** và bản dọc **`9:16` `2160×3840` / `1080×1920` TikTok/Reels/Shorts — Mẫu 6B**) theo nhịp edit thực chiến (học từ `9BIyTozK6IU`) kết hợp **Creative Mode** (`HTML + Inline SVG + GSAP`), tuân thủ **2 cổng duyệt bắt buộc** (`Brief/EDL → Storyboard`) và **Global Cache Policy (`D:\cache`)**. **Đầu ra duy nhất mặc định là bộ Project Adobe Premiere Pro (FCP7 XML + ProRes 4444 Alpha + LUT `.cube`) — KHÔNG bắt buộc Studio Preview và KHÔNG xuất video MP4 mặc định.**

> **BẮT BUỘC:** Đọc kỹ `LESSONS_LEARNED.md` (đặc biệt Mục 8, Mục 9 & Mục 11 về font tiếng Việt, CUDA `-reinit_filter 0`, Hybrid pipeline tránh OOM, `data-composition-id`, phân tầng Video/Báo chí + tô vàng highlight dạ quang, `Hybrid 2.5D + Rigged SVG`, `svgOrigin`, phân biệt `HLG vs S-Log3` và lọc bỏ Talking Head kênh khác khi lấy B-Roll YouTube) và `FRAME.md` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) trước khi bắt đầu Giai đoạn 1.

## Tham chiếu & Tài nguyên đi kèm

- Phong cách edit & tỷ lệ nhịp cắt: [editing-style-guide.md](./references/editing-style-guide.md)
- Cấu trúc JSON cho EDL đa năng (`16:9`): [edl-schema.example.json](./references/edl-schema.example.json) | Premiere XML `16:9`: [edl-schema-premiere-xml.example.json](./references/edl-schema-premiere-xml.example.json) | Premiere XML `9:16` (Mẫu 6B): [edl-schema-premiere-xml-9x16.example.json](./references/edl-schema-premiere-xml-9x16.example.json)
- LUT Sony A7IV S-Log3 → Rec.709 sẵn dùng: [sony_slog3_to_rec709_v2.cube](./resources/sony_slog3_to_rec709_v2.cube)
- Script tự động hoá:
  - Phân tích & chuẩn hoá XML đã cắt từ Premiere Pro (`File → Export → Final Cut Pro XML`): [parse_premiere_xml.py](./scripts/parse_premiere_xml.py)
  - Xuất 20 clip Motion 4K ProRes 4444 Alpha: [export_premiere_alpha.mjs](./scripts/export_premiere_alpha.mjs)
  - Tạo XML Premiere 4 track video + track audio stereo + kiểm tra tự động: [build_premiere_xml.py](./scripts/build_premiere_xml.py)
  - Dựng base 4K song song 3 GPU NVENC *(Tuỳ chọn — KHÔNG chạy mặc định, chỉ dùng khi được yêu cầu riêng xuất MP4 4K)*: [build_base_4k.py](./scripts/build_base_4k.py)
  - Render 4K Final *(Tuỳ chọn — KHÔNG chạy mặc định, chỉ dùng khi được yêu cầu riêng xuất MP4 4K)*: [render_4k_ultra.mjs](./scripts/render_4k_ultra.mjs)

---

## Quy trình 4 giai đoạn (Chỉ Xuất Project Premiere Pro)

### Giai đoạn 1 — Kiểm kê tài nguyên, Bóc băng & Duyệt Brief (CỔNG DUYỆT 1)
Hỗ trợ **2 chế độ đầu vào A-Roll** *(luôn không bao giờ dùng `read_file` trực tiếp lên `.mp4` lớn)*:
- **Chế độ A — A-Roll 1 file nguyên bản (`a-roll.mp4`):** Dùng `ffprobe` kiểm tra thông số, trích contact sheet & tách âm bằng `ffmpeg` vào `D:\cache\<project>\`, bóc băng Whisper (`D:\cache\whisper`), lập `edl.json` theo [edl-schema.example.json](./references/edl-schema.example.json).
- **Chế độ B — A-Roll đã cắt thô bằng Adobe Premiere Pro (`File → Export → Final Cut Pro XML` ra `.xml`, có thể kèm 1 file `.wav` voice đã EQ/DeNoise sẵn nếu muốn):**
  1. Chạy `python .agents/skills/tech-review-aroll-broll-premiere/scripts/parse_premiere_xml.py --xml "<aroll-cut.xml>" --out-json "D:\cache\<project>\aroll_cuts.json" --extract-audio "D:\cache\<project>\aroll_voice.wav" --contact-sheet "D:\cache\<project>\aroll_contact.jpg"` (nếu người dùng đã đưa sẵn file `.wav` master thì có thể bỏ `--extract-audio` và điền đường dẫn `.wav` đó vào `"audio_override"` trong `edl.json`).
  2. Bóc băng Whisper từ `aroll_voice.wav` (hoặc `audio_override`) vào `D:\cache\whisper`, đọc `aroll_contact.jpg` bằng `read_file` để kiểm tra bố cục thực tế từng cú cắt.
  3. Lập `edl.json` theo [edl-schema-premiere-xml.example.json](./references/edl-schema-premiere-xml.example.json) với `"aroll_xml"`, `"aroll_cuts"`, `"ntsc"` (theo sequence), `"audio_override"` (nếu có). Với các đoạn `"aroll"` / `"punch20"` / `"punch25"` trong `edl[]`, **không cần tự chia nhỏ theo từng jump-cut** — script sẽ tự cắt khớp chính xác 100% theo mọi điểm cắt có sẵn trong XML gốc!
- Sau đó tiếp tục:
  1. Kiểm tra không gian màu B-Roll (`color_transfer` / `bt709` vs raw Sony `S-Log3`). Nếu là S-Log3, áp thử LUT [sony_slog3_to_rec709_v2.cube](./resources/sony_slog3_to_rec709_v2.cube) xuất 1 ảnh so sánh Before/After kiểm tra bằng mắt trước khi dùng.
  2. Nếu sản phẩm thiếu B-Roll nội bộ hoặc thiếu góc minh hoạ, tải đa nguồn YouTube HD/1440p/4K (tối thiểu 3 nguồn/máy: `official trailer` + `hands-on trải nghiệm` + `test camera/game/ngoài trời`) về `D:\cache\<project>\ext\` bằng `yt-dlp`, cắt đa góc ngắn (`~4.5s–6.0s`/góc) và lấy chính xác `SOURCE IN–OUT`. **Quy tắc lọc hình bắt buộc:** Các cảnh **hands-on cầm máy trải nghiệm, lifestyle, test camera/selfie có xuất hiện mặt người vẫn dùng bình thường**, nhưng **TUYỆT ĐỐI KHÔNG lấy cảnh Talking Head ngồi/đứng nói trực diện vào ống kính (vì đó là A-Roll của người ta)** — luôn trích lưới contact sheet `1s` + lưới đầu/giữa/cuối clip cắt và đọc bằng `read_file` để lọc sạch 100% đoạn Talking Head của kênh khác.
  3. Lập bảng kế hoạch phân cảnh (`VOICE IN–OUT`, A-Roll / Punch-in 120–125% / B-Roll / Full Motion từ **`60+` Nhóm Ẩn Dụ Thị Giác `#1–#60+`** — đồng thời **chủ động gợi ý thêm `2–4` ẩn dụ/mô-đun SVG tương tác mới theo chủ đề sản phẩm/review**, trộn mới + cũ, cập nhật nhóm mới tái sử dụng tốt vào `FRAME.md` & `e-dit-to-motion/SKILL.md` / Pass-through) thành `edl.json` + `BRIEF.md`. Nếu là bản dọc **`9:16` (Mẫu 6B)**, thêm `"orientation": "9:16"` theo [edl-schema-premiere-xml-9x16.example.json](./references/edl-schema-premiere-xml-9x16.example.json), nhận diện rotation A-Roll dọc (`±90°`) và đánh dấu `"fit": "cover"` (B-Roll ngang) hoặc `"fit": "contain"` (báo chí/screenshot chữ ngang) trong `edl.json`. **DỪNG LẠI** trình bày cho người dùng duyệt trước khi dựng Storyboard.

### Giai đoạn 2 — Dựng & Duyệt Storyboard trực quan (CỔNG DUYỆT 2)
1. Sao chép bộ font offline (`Be Vietnam Pro` 500–900 + `JetBrains Mono` 700–800) vào `assets/fonts/` của project và đảm bảo CSS:
   - `fonts-root.css` & `fonts-subcomp.css` dùng đường dẫn tương đối `url('./...')` (vì tệp CSS nằm ngay trong `assets/fonts/`).
   - Đặt `font-display: block;` (tránh nháy fallback font khi render/preview).
   - **Phải hoàn thiện đúng file `fonts-subcomp.css` TRƯỚC khi chụp ảnh Storyboard** để không bao giờ bị lỗi fallback `Times New Roman` trên dấu tiếng Việt (`Ệ`, `Ơ`, `Đ`, `Ấ`...).
2. Dựng `boards/storyboard.html` (đặt `font-weight: 500` cho `body`) + `STORYBOARD.md`, chụp đủ các trang ra `boards/stills/*.jpg` bằng Chrome headless (cắt vừa mép dưới khung trắng) và đọc lại bằng `read_file`. **DỪNG LẠI** chờ người dùng duyệt Storyboard.

### Giai đoạn 3 — Code HyperFrames, Kiểm tra 100% Pixel & Xuất thẳng Project Premiere Pro
1. Tạo `index.html` (với `9:16`, khai báo `data-width="1080" data-height="1920"` và giữ toàn bộ chữ/thẻ/Full Motion bên trong **TikTok Safe Zone**: `y: 160..1440px`, `x >= 120px`, nửa trên `x <= 960px`, nửa dưới `x <= 760px`, đặt thẻ overlay ở dải trên hoặc dưới-trái thay cho `rail-left/right`) + `compositions/scene-01..NN.html` (đặt `data-composition-id="scene-XX"` khớp tên file):
   - Giữ `100%` giọng A-Roll gốc; B-Roll giữ câm tiếng; cắt khoảng lặng đầu SFX và gán `data-volume="0.35"`.
   - Khai báo đầy đủ `data-composition-variables` nhãn tiếng Việt trên `index.html`.
   - **Phân tầng 2 loại cảnh (`Tầng 1 sạch` vs `Tầng 2: 2.5D Cel-Shaded Cutout Puppet Rigging (60fps) + Sân khấu 2.5D 5 Tầng + 24+ Mô-đun Tương Tác`):** Tầng 1 (B-Roll / Báo chí / Ảnh màn hình) ưu tiên to sạch `65%–82%`, báo chí/tweet chữ ngang bắt buộc `object-fit: contain` (cấm cắt chữ mép & cấm đè sticker/video/layer lên mặt chữ, footer đặt tách dưới ảnh) kèm **quét vệt tô vàng dạ quang (`#F5C518` chuẩn / `#F2B705` Noel, `clipPath` trái→phải theo voice)** vào đúng tiêu đề hoặc đoạn nội dung liên quan (đo chuẩn toạ độ bằng `read_file` và kiểm chứng trên snapshot), B-roll tối đa `1–2` pill gọn; Tầng 2 (`Full 100% Motion`) chọn từ **`60+` Nhóm Ẩn Dụ Thị Giác + `2–4` ẩn dụ/mô-đun mới theo chủ đề**, **CẤM vẽ thô hộp/tròn kiểu MS-Paint VÀ CẤM trưng bày `1` ảnh PNG tĩnh rung/lắc nguyên khối suốt `> 6–10s`**, **tối giản chữ `max 6–12` từ/cảnh (`0` bullet list, hình chiếm `70%–80%`, khoảng thở `35%–45%`)**, bung **Rigged SVG** cơ học + **sinh/tách riêng từng bộ phận chuyển động rời `2.5D Cel-Shaded` (`image-generator` nền `#FFFFFF` 0 chữ → `scripts/extract-cm-illustrations.py` truyền `--hollow` CHỈ cho khung rỗng + `--split-islands` khi tách mảnh + kiểm tra `illos_qa.png` trên `#EFE9D9` & `#136636` qua `read_file`)** để chạy chuyển động vật lý GSAP `60fps` (`x/y/scale/rotation` sub-pixel, `immediateRender: false` + `tl.set(..., {autoAlpha:0}, 0)`, `>= 31px` badge) gắn **Sân khấu 5 tầng + `8` Living Idles + `7` Camera 2.5D (`0%` CSS blur) + `24+` mô-đun SVG động chồng lớp tương tác** (đèn LED, đồng xu/tia lửa bay parabol, tia quét, kim áp kế, thấu kính `clipPath`) + tuỳ chọn `6` Style Mix-Ins (*Blueprint X-Ray Inset* / *Collage chỉ đỏ* / *Thermal Lab HUD* / *3D Matte Three.js*) — mặc định `creative-mode` thường; chỉ bật `creative-mode-noel` khi người dùng yêu cầu riêng Noel.
   - **Font trong sub-composition, Không Unicode Emoji & Tâm xoay `svgOrigin`:** Nhúng `@font-face` (`Be Vietnam Pro` 600–900 + `JetBrains Mono`) ngay bên trong `<template><style>` của từng sub-composition (và `index.html`); **cấm dùng mọi Unicode emoji** (`🎄`, `✓`, `⚡`, cờ quốc gia) — luôn vẽ bằng Inline `<svg>`; SVG `<rect>` pill dùng `rx = ry = height / 2` (cấm `rx="999"`); văn bản tiếng Việt phải ở chuẩn Unicode `NFC`. Các phần tử SVG tự xoay vẽ trực tiếp quanh tâm gốc `(cx, cy)` (tách `translate` ra `<g>` ngoài) và truyền `svgOrigin: "cx cy"` (hoặc FK `"0 0"`) để chống `rotation_pivot_drift`; không `filter: blur(...)` trên layer chính; gắn `data-layout-allow-overflow` / `data-hf-media-start-basis="local"` khi cần.
   - Khởi tạo trạng thái ẩn ban đầu bằng `gsap.set(...)` bên ngoài timeline (tránh `gsap_timeline_set_initial_hide`).
2. Chạy nghiệm thu kỹ thuật (đều hướng biến môi trường cache sang `D:\cache`):
   - `npx --yes hyperframes@0.8.181 check "<projDir>"` → **0 errors, 0 warnings, WCAG AA 100%**.
   - `node .agents/skills/motion-studio/scripts/sync-text.mjs "<projDir>" --variables`.
   - Chụp `hyperframes snapshot` các cảnh chữ tiêu biểu, crop ở **tỷ lệ 100% pixel gốc** bằng Pillow và soi bằng `read_file` để chắc chắn 0 lỗi dấu tiếng Việt.
3. Chuyển thẳng sang **Giai đoạn 4** để xuất bộ Project Adobe Premiere Pro về thư mục chứa A-Roll/XML đầu vào *(KHÔNG bắt buộc chạy `hyperframes preview` hay dừng chờ Studio Preview; chỉ mở Studio Preview nếu người dùng yêu cầu kiểm tra trước trên web)*.

### Giai đoạn 4 — Xuất Bộ Project Adobe Premiere Pro (Đầu ra duy nhất mặc định — KHÔNG xuất MP4 4K)
Mặc định dùng **Phương án 1** (liên kết trực tiếp A-Roll & B-Roll S-Log3 gốc + đính kèm `.cube` LUT để nhẹ ổ và giữ nguyên chất lượng chỉnh màu gốc):
1. Tắt `hyperframes preview` (nếu có) để giải phóng 100% GPU/RAM, chạy `node .agents/skills/motion-studio/scripts/sync-text.mjs "<projDir>" --variables`.
2. Chạy [export_premiere_alpha.mjs](./scripts/export_premiere_alpha.mjs) xuất toàn bộ cảnh motion HTML thành clip **ProRes 4444 Alpha `.mov`** (`yuva444p10le`/`yuva444p12le`) có kênh trong suốt thực (với `16:9`: xuất 4K `3840×2160` mặc định; với `9:16`: truyền `--out-width 2160` hoặc `--scale 2` cho `2160×3840`, hoặc `--scale 1` nếu sequence đích là `1080×1920`; thêm `--ntsc` nếu sequence là `29.97`).
3. Chạy [build_premiere_xml.py](./scripts/build_premiere_xml.py) với cờ `--prep-media --validate` (thêm `--vertical` hoặc `--width`/`--height` nếu cần ép `9:16`) xuất trọn bộ vào thư mục `Premiere-Project/` ngay cạnh `a-roll.mp4` hoặc `aroll-cut.xml` đầu vào để:
   - Chép LUT + SFX + chuẩn hoá clip phụ (TVC, YouTube, Video/Ảnh camera kèm viền dot-grid căn gọn Safe Zone nếu là `9:16`) sang chuẩn sequence đặt vào `Media/`.
   - Sinh file `<project>-Premiere.xml` (`xmeml version="4"`) phân tách 4 track Video (`V1` A-Roll+Punch-in **bảo toàn 100% toàn bộ ranh giới cut & file gốc từ XML đầu vào nếu dùng Chế độ B**, `V2` Sony S-Log3 B-Roll tự động scale `"cover"`/`"contain"` khi ghép lên `9:16`, `V3` Tư liệu + Transition Slide 4 frame, `V4` Motion Alpha `.mov`) và track Audio Stereo (`A1..` Voice giữ nguyên các đoạn cut gốc hoặc dùng `audio_override`, track cuối SFX -9.1dB) + `HUONG-DAN-MO-PREMIERE.txt`.
   - Tự động kiểm tra XML (parse, đủ 100% file tồn tại, 0 trùng `<file id>`, 0 đè clip, khớp từng frame) và test alpha thực tế trên nền caro qua `read_file`.
4. Dọn file cache tạm nặng trong `D:\cache`.
5. **Xuất metadata SEO YouTube `16:9` (`youtube-seo-metadata`):** CHỈ thực hiện khi video là bản ngang **YouTube `16:9` (Mẫu 6)** — dựa trên transcript timeline `edl.json` / Whisper cuối cùng, tự động chạy skill [youtube-seo-metadata](../youtube-seo-metadata/SKILL.md) để xuất tệp text thuần `<project>.youtube-seo.txt` dễ copy ngay bên trong thư mục `Premiere-Project/`. **ĐỐI VỚI BẢN DỌC `9:16` (Mẫu 6B — TikTok/Reels/Shorts), BỎ QUA hoàn toàn bước này.**
6. **Tự động ghi vào Google Sheet quản lý đăng đa nền tảng:** Chạy `python scripts/log-video-to-sheet.py --title "<Tên video>" --format <16:9|9:16|both> --note "<Thư mục dự án>"` để điền video vừa hoàn thành vào Google Sheet `1JHrRQxAT316RQl-kIdFiH6oh6uuFpVaNErhviC8-LdI` (nếu làm cả bản 16:9 & 9:16 thì truyền `--format both` hoặc gọi sau mỗi bản; script tự chống trùng).

### Tuỳ chọn riêng: Xuất thêm MP4 4K (KHÔNG chạy mặc định)
Chỉ chạy khi người dùng yêu cầu rõ xuất thêm bản MP4 4K: đóng `hyperframes preview`, chạy [build_base_4k.py](./scripts/build_base_4k.py) dựng `source_4k.mp4`, rồi chạy [render_4k_ultra.mjs](./scripts/render_4k_ultra.mjs) để ghép thành 1 file MP4 4K duy nhất vào thư mục đầu vào.

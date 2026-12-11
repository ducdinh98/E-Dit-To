---
name: motion-dark-story
description: >-
  Dựng Video Kể Chuyện Ngụ Ngôn / Tâm Lý / Phát Triển Bản Thân theo phong cách Dark-Gold
  Storytelling (9:16 dọc TikTok/Reels/Shorts hoặc 16:9) bằng HTML + Inline Rigged SVG + GSAP
  trên nền tối #12100E, ánh sáng spotlight SVG gradient, nhân vật 2D trắng viền vàng #E5A93C,
  phụ đề Serif Lora tô vàng từ khoá đồng bộ Whisper, tuân thủ TikTok Safe Zone, quy trình
  2 cổng duyệt (Brief -> Storyboard), đóng gói Smart Hybrid (H.264 CFR + ProRes 4444 Alpha)
  và xuất Project Adobe Premiere Pro về thư mục gốc.
---

# Motion Dark-Gold Storytelling (`9:16` & `16:9`) — Bản Độc Lập Đầy Đủ

> Đọc kỹ `FRAME.md` ([dark-gold-story/FRAME.md](../hyperframes-creative/frame-presets/dark-gold-story/FRAME.md)), [character-puppet-rig/SKILL.md](../character-puppet-rig/SKILL.md), [motion-design/SKILL.md](../motion-design/SKILL.md), `LESSONS_LEARNED.md` và `assets/TikTok+Safe+Zone.png` (khi dựng `9:16`) trước khi thực hiện.
> *(Đây là phong cách riêng biệt dành cho video kể chuyện nền tối điểm vàng — không làm thay đổi bảng màu mặc định `creative-mode` của các skill review/documentary khác.)*

## 1. QUY TRÌNH KIỂM TRA & DUYỆT 2 BƯỚC BẮT BUỘC (`BRIEF → STORYBOARD → ĐÓNG GÓI PREMIERE PRO`)

1. **Bước 1 — Phân tích Voice/Kịch bản & Duyệt Brief phân cảnh (CỔNG DUYỆT 1):**
   - Nếu có video/voice đầu vào (`.mp4`, `.wav`, `.mp3`): dùng `ffprobe` kiểm tra thông số, bóc băng timestamp cấp từ bằng Whisper (`D:\cache\whisper` → `words.json`); nếu có `.mp4` tham chiếu, trích xuất contact sheet vào `D:\cache` (**CẤM `read_file` trực tiếp lên `.mp4`**).
   - Nếu chỉ có kịch bản chữ: xây dựng kịch bản 4 hồi ngắn gọn giàu ẩn dụ và xác nhận phương án tạo voice (`media-use` TTS hoặc file thu âm người dùng cung cấp).
   - Thiết kế **1 trục ẩn dụ thị giác biến thiên liên hoàn** xuyên suốt (ví dụ: hũ gạo cạn dần `DAY 1 → DAY 120` + bóng ma quá khứ + thước đo + thanh `STRENGTH` → lồng kính `COMFORT ZONE` + mạng nhện → chuỗi `+1%` → cú trèo thoát & nút `+ Follow`), trình bày bảng Brief và **DỪNG LẠI** chờ người dùng duyệt trước khi tạo `BRIEF.md`.
2. **Bước 2 — Dựng & Duyệt Storyboard trực quan (CỔNG DUYỆT 2):**
   - Khởi tạo dự án (`1080×1920` cho `9:16` hoặc `1920×1080` cho `16:9`), tạo `boards/storyboard.html` và `STORYBOARD.md`, xuất kèm bộ ảnh PNG qua Chromium để người dùng xem được ngay và **DỪNG LẠI** chờ duyệt trước khi code scenes.
3. **Bước 3 — Code Scenes, `hyperframes check`, Snapshot QA & Xuất Project Adobe Premiere Pro:**
   - Code `compositions/*.html` và `index.html` (khai báo `data-composition-variables` nhãn tiếng Việt).
   - Chạy `sync-text.mjs --variables` và `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm WCAG AA/AAA).
   - Chụp `hyperframes snapshot` kiểm chứng trực quan tại các mốc cao trào & settled frames bằng `read_file` ở tỷ lệ 100% pixel (dấu tiếng Việt `Lora` / `Be Vietnam Pro`, không lệch tâm `svgOrigin`, không cắt chữ trong Safe Zone). *(KHÔNG bắt buộc mở Studio Preview & KHÔNG xuất MP4 final mặc định.)*
   - Đóng gói thẳng thành **1 bộ Project Adobe Premiere Pro** (`<ten-du-an>-Premiere-Project/`) đặt vào đúng thư mục chứa file đầu vào.

## 2. QUY CHUẨN THẨM MỸ & KỸ THUẬT DARK-GOLD STORYTELLING

- **Bảng màu chuẩn WCAG AA/AAA (`dark-gold-story`):**
  - Nền đêm `#12100E`, kiến trúc nền `#1B1713` / `#26201A`, chữ chính & nhân vật `#F5F0E6` (`15.8:1`), vàng kim nhấn `#E5A93C` (`8.9:1`), cao trào `#F2C14E`, bảng nhãn cổ điển `#EAE2CE` chữ nâu `#3B2808` viền `#C8922A`, cảnh báo `#E56B55` (`5.8:1`), nhãn phụ `#C7BEB0` (`9.6:1`).
  - Mọi khung/thẻ/nút đều **bo cong 4 góc nhẹ** (`18px–24px` card lớn, `10px–16px` plaque/counter, `999px` pill — cấm `0px`).
- **Ánh sáng SVG Gradient & Zero Blur:**
  - Chùm sáng đèn thả trần, quầng sáng nền và tia sunburst **dựng 100% bằng SVG `<linearGradient>` / `<radialGradient>` / `<polygon>`**. **CẤM `filter: blur(...)` và CSS `mix-blend-mode`** để giữ hiệu năng `--experimental-fast-capture`.
- **Hybrid Illustrated Plates + Multi-Bone Rigged SVG 2D & Vật lý Disney (`60fps`):**
  - Dựng ở **`60fps`**. **CẤM** vẽ động vật hay bối cảnh phòng phức tạp chỉ bằng `<circle>`/`<ellipse>`/`<rect>` thô sơ: sinh phông nền sạch & bộ tư thế sprite nền xanh lá (`image-generator` + `cv2` khử viền xanh spill suppression) hoặc Lottie (`window.__hfLottie`), kết hợp **Multi-Bone Kinematic Humanoid SVG Rig** (khớp vai–khuỷu–cổ tay, hông–gối–cổ chân, mắt chớp & miệng biểu cảm) và 2 lớp kính trước–sau.
  - Áp dụng **Squash & Stretch**, **Anticipation**, **Parabolic Arc**, **Sinusoidal Run Cycle**, hạt văng tương tác, và truyền rõ `svgOrigin: "cx cy"` (`rotation_pivot_drift = 0`); không đặt CSS `transform` trên phần tử GSAP.
- **Tiếng Việt `Lora` Serif Hiện Từng Từ Không Đóng Hộp, Không Emoji & TikTok Safe Zone:**
  - Nạp `@font-face` local `Lora` (`600, 700`), `Be Vietnam Pro` (`600–800`), `JetBrains Mono` (`700–800`) ngay trong `<template><style>` (`font-display: block`, `line-height: 1.32`).
  - Phụ đề `Lora` hiện **từng từ một** khớp timestamp Whisper trên vùng tối đáy hũ (ánh sáng chiaroscuro), không bọc hộp viền thô cứng, đổ bóng chữ sắc nét.
  - **CẤM Unicode emoji** (`✓`, `👑`, `✨`, `🌙`) — vẽ tất cả bằng inline `<svg>`.
  - Với bản `9:16`: giữ toàn bộ chữ, bảng `DAY`, nút CTA và phụ đề trong vùng an toàn `y: 160..1440px, x >= 120px` (tránh cột nút phải ở nửa dưới `x > 760px, y > 840px`).
- **SFX, Cache `D:\cache` & Đóng gói Project Premiere Pro (`60fps` Smart Hybrid):**
  - SFX cắt khoảng lặng dưới `-38dB` (`4ms` fade-in), âm lượng mềm `0.07–0.22`. Cache đặt tại `D:\cache`.
  - Chạy `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-file-dau-vao>\<ten-du-an>-Premiere-Project" --fps 60 --validate` để đóng gói Smart Hybrid (`H.264 CFR CQ 14 .mp4` cho cảnh nền tối + `ProRes 4444 Alpha .mov` cho track phụ đề/overlay trong suốt, tách Voice/BGM/SFX; KHÔNG xuất MP4 final mặc định, chỉ render MP4 khi người dùng yêu cầu riêng).
- **SEO YouTube `16:9` (`youtube-seo-metadata`):** Chỉ khi dựng phiên bản YouTube ngang `16:9`, tự động chạy skill [youtube-seo-metadata](../youtube-seo-metadata/SKILL.md) trên transcript timeline cuối để xuất `<ten-du-an>.youtube-seo.txt` ngay bên trong `<ten-du-an>-Premiere-Project/` *(không áp dụng cho bản dọc `9:16`)*.

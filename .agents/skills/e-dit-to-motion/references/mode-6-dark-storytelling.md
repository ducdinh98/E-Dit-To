# Mode 6: Dark-Gold Storytelling (`9:16` Shorts/Reels/TikTok & `16:9` Narrative)

> Áp dụng cho dòng video **kể chuyện ngụ ngôn, tâm lý, phát triển bản thân, tài chính cá nhân hoặc bài học ẩn dụ** bằng **Hybrid Illustrated Clean Plates + Chroma-Despilled Sprites + Multi-Bone Kinematic Rigged SVG + GSAP (`60fps`)** trên nền tối điểm vàng (**Dark-Gold Storytelling**). Đọc kỹ [dark-gold-story/FRAME.md](../../hyperframes-creative/frame-presets/dark-gold-story/FRAME.md), [character-puppet-rig/SKILL.md](../../character-puppet-rig/SKILL.md), [motion-design/SKILL.md](../../motion-design/SKILL.md) và `LESSONS_LEARNED.md` trước khi thực hiện.
> *(Lưu ý: Chế độ này dùng giao diện riêng `dark-gold-story`, hoàn toàn tách biệt và KHÔNG thay đổi bảng màu mặc định `creative-mode` `#EFE9D9` của các Mode 1–5.)*

---

## 1. Đầu vào linh hoạt (2 kịch bản đầu vào)

1. **Có sẵn file Voice / Video thu âm** (`.mp3`, `.wav`, `.mp4`):
   - Dùng `ffprobe` + Whisper (`D:\cache\whisper`) bóc băng timestamp cấp từ (`word_timestamps=True` → `words.json`) làm xương sống tuyệt đối cho nhịp chuyển động và phụ đề.
   - Nếu đầu vào là file `.mp4` tham chiếu hoặc B-roll, luôn dùng `ffmpeg` xuất contact sheet vào `D:\cache` trước khi phân tích (**CẤM `read_file` trực tiếp lên `.mp4`**).
2. **Chỉ có Kịch bản chữ / Ý tưởng chủ đề (chưa có Voice):**
   - Dựng kịch bản nhịp ngắn (`45–75s`, chia rõ 4 Hồi: Mở bài Ẩn dụ → Tích luỹ/Suy giảm → Phản chiếu Thực tại → Bứt phá `+1%` & End-Card CTA).
   - Tạo giọng đọc qua `media-use` (HeyGen/Kokoro TTS) hoặc chờ người dùng cung cấp file thu âm, sau đó bóc timestamp `words.json` và gắn nhạc nền trầm ấm + SFX mềm (`click-soft`, `whoosh-short`, `sparkle`, `chime` ở `0.07–0.22`).

---

## 2. Quy trình 3 Cổng Duyệt Bắt Buộc (KHÔNG nhảy cóc render thẳng MP4)

1. **Cổng 1 — Duyệt Brief & Trục Ẩn Dụ Liên Hoàn:**
   - Thiết kế **1 ẩn dụ thị giác xuyên suốt** (ví dụ: hũ gạo cạn dần theo `DAY 1 → DAY 120`, tảng băng tan, đồng hồ cát, lồng kính vô hình, thanh pin cạn lực) + **sự chuyển tiếp sang hình tượng con người** ở nửa sau câu chuyện.
   - Lập bảng Brief từng hồi kèm mốc giây `VOICE IN–OUT` và các từ khóa sẽ tô vàng (`#E5A93C`), **DỪNG LẠI** chờ người dùng xác nhận trước khi tạo `BRIEF.md`.
2. **Cổng 2 — Duyệt Storyboard (`boards/storyboard.html` + ảnh PNG):**
   - Khởi tạo dự án chuẩn `1080×1920` (mặc định `9:16`, hoặc `1920×1080` nếu chọn `16:9`), tạo `STORYBOARD.md` + `boards/storyboard.html` kèm bộ ảnh PNG chụp qua Chromium.
   - **DỪNG LẠI** chờ người dùng duyệt Storyboard trước khi code `compositions/`.
3. **Cổng 3 — Code Scenes, `hyperframes check`, Snapshot QA & Studio Preview:**
   - Code scene ở `60fps` bằng Hybrid Illustrated Plates + Chroma-Despilled Sprites + Multi-Bone Kinematic Rigged SVG + GSAP (`paused: true` trên `window.__timelines`), khai báo biến chỉnh nhanh `data-composition-variables` trên `index.html`.
   - Chạy `sync-text.mjs --variables` và `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo**.
   - Chụp `hyperframes snapshot` ở các trạng thái then chốt (kể cả **settled frame** và điểm xoay khớp nhân vật) để kiểm tra dấu tiếng Việt, tương phản WCAG AA/AAA, sạch `rotation_pivot_drift`.
   - Mở **HyperFrames Studio Preview** để người dùng kiểm tra, rồi **CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG** vào đúng thư mục chứa file đầu vào.

---

## 3. Quy chuẩn Thẩm mỹ & Kỹ thuật `dark-gold-story` (`60fps`)

- **Bảng màu tối sang trọng (WCAG AA/AAA):**
  - Nền chính `#12100E`, kiến trúc nền `#1B1713` / `#26201A`, chữ & nhân vật `#F5F0E6` (`15.8:1`), nhấn Vàng Kim `#E5A93C` (`8.9:1`), cao trào `#F2C14E`, bảng nhãn cổ điển `#EAE2CE` chữ nâu `#3B2808` viền `#C8922A`, cảnh báo cạn kiệt `#E56B55` (`5.8:1`), nhãn phụ `#C7BEB0` (`9.6:1`).
- **Ánh sáng & Fast-Capture (`0 blur`, `0 mix-blend-mode`):**
  - Chùm đèn spotlight thả trần và quầng sáng nền **chỉ dựng bằng SVG `<linearGradient>` / `<radialGradient>`** — tuyệt đối không dùng `filter: blur(...)` hay `mix-blend-mode`. Hũ gạo giữ sáng ở 20% đỉnh và tối sâu dần xuống 60% đáy (chiaroscuro).
- **Nhân vật, Phông Nền & Chuyển động (`60fps` — CẤM hình khối MS-Paint thô sơ):**
  - **CẤM** vẽ động vật, phòng ốc, ghế sofa hay vật thể hữu cơ phức tạp chỉ bằng `<circle>` / `<ellipse>` / `<rect>` đơn điệu.
  - Phông nền kiến trúc & các tư thế nhân vật linh vật (chuột, mèo...) sinh đồng bộ bằng `image-generator` (nền phòng sạch không chữ + sprite nền xanh lá `#00FF00` tách phông khử viền xanh `cv2` spill suppression) kết hợp **Squash & Stretch**, **Anticipation**, **Parabolic Arc** & hạt văng; nhân vật người tối giản dùng **Multi-Bone Kinematic SVG Rig** có khớp cổ/vai/khuỷu tay/hông/gối/mắt biểu cảm & chu kỳ chạy/nhảy/trèo vật lý mượt ở `60fps` (hoặc Lottie `window.__hfLottie`).
  - Mọi khớp tay, chân, đầu, đuôi, tia sáng sunburst xoay quanh tâm gốc SVG `(cx, cy)` với `svgOrigin: "cx cy"`; không đặt CSS `transform` lên phần tử GSAP; chia hũ/lồng kính làm 2 lớp trước–sau để nhân vật đứng lọt bên trong và trèo qua miệng kính thật.
- **Phụ đề Văn học (`Lora`) Hiện Từng Từ Không Đóng Hộp & TikTok Safe Zone (`1080×1920`):**
  - Nạp `@font-face` local `Lora` (`600, 700`), `Be Vietnam Pro` (`600–800`), `JetBrains Mono` (`700–800`) ngay trong `<template><style>` (`font-display: block`, `line-height: 1.32`).
  - Hiển thị phụ đề trôi nổi tự nhiên **không đóng khung hộp chữ nhật viền cứng**, xuất hiện **từng từ một (`word-by-word`)** đúng mốc timestamp `words.json`, từ khóa đắt giá đổi màu vàng `#E5A93C`, giữ đổ bóng chữ tối nhiều lớp trên vùng tối chân hũ để luôn đạt chuẩn tương phản WCAG AA/AAA.
  - Mọi chữ, bảng đếm `DAY`, `STRENGTH`, phụ đề và End-Card nằm trong vùng an toàn `y: 160..1440px, x >= 120px` (tránh cột icon phải bên dưới `y > 840px` với `x > 760px` cho các nhãn HUD quan trọng).
  - **Cấm Unicode emoji** (`✓`, `👑`, `✨`, `🌙`) — vẽ `100%` bằng inline `<svg>`.

---

## 4. Render & Lưu ý Cảnh Tối (`suspect small frame`)

- Tạm đóng Studio Preview trước khi render, xuất `60fps` qua GPU (`--fps 60 --quality delivery --sdr --gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`).
- **Lưu ý riêng cho cảnh nền tối `#12100E`:** Nếu `drawElementImage` (`--experimental-fast-capture`) báo nhầm `suspect small frame` do diện tích sáng nhỏ trên nền đen, chuyển ngay sang **`--experimental-fast-capture=false --resume`** để giữ các phân đoạn đã chụp và render chuẩn xác toàn bộ frame.
- Chỉ xuất duy nhất `1` file MP4 cuối cùng vào thư mục chứa file đầu vào (nếu là gốc ổ đĩa `F:\` bị `EPERM: mkdir`, render tạm vào `D:\cache\hf-out\` rồi `Move-Item` về và xoá tạm).
- **SEO YouTube `16:9` (chỉ khi dựng bản `16:9`):** Nếu xuất bản YouTube ngang `16:9`, tự động chạy skill [youtube-seo-metadata](../../youtube-seo-metadata/SKILL.md) trên transcript timeline cuối để xuất `<ten-video-final>.youtube-seo.json` cạnh file MP4 *(không áp dụng cho bản `9:16`)*.

---
name: motion-promo-campaign
description: >-
  Dựng Video Chương Trình Khuyến Mãi (Intro/Outro Talking Head nhẹ nhàng không che mặt + Thân Voice-Off 100% Motion dùng asset/video có sẵn kết hợp minh hoạ 28 Nhóm Ẩn Dụ SVG, tự động tải ảnh sản phẩm/điện thoại cụ thể & tách nền PNG qua CUDA, rút trích tông màu chủ đạo từ chính bộ asset chiến dịch, tối đa GPU/CPU và chỉ xuất duy nhất 1 MP4 về thư mục gốc).
---

# Motion Video: Chương Trình Khuyến Mãi (Talking Head Intro/Outro + Voice-Off 100% Motion) — Bản Độc Lập Đầy Đủ

> Đọc kỹ `FRAME.md` (`skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) và `LESSONS_LEARNED.md` trong workspace (nếu có) để áp dụng đồng bộ cùng toàn bộ quy chuẩn dưới đây. Đầu vào gồm: **(1) File video gốc** (Intro/Outro Talking Head + Thân Voice-Off), **(2) File kịch bản**, và **(3) Thư mục asset khuyến mãi** (có thể thiếu một phần).

## 1. QUY TRÌNH KIỂM TRA & DUYỆT 3 BƯỚC BẮT BUỘC (TUYỆT ĐỐI KHÔNG TỰ Ý NHẢY CÓC RENDER THẲNG VIDEO FINAL)
- **Bước 1 (Quét Asset Trích Màu, Bóc Voice & Duyệt Brief phân cảnh):**
  - Dùng `read_file` xem các banner/KV/ảnh chủ đạo trong thư mục asset khuyến mãi để **rút trích bảng màu thương hiệu của chương trình** (màu nền chính, màu chủ đạo, màu nhấn giá Sale/Voucher/Badge) làm tông màu chủ đạo thống nhất cho toàn bộ motion.
  - Dùng `ffprobe` kiểm tra tỷ lệ khung hình video gốc (`16:9` hay `9:16`), trích xuất contact sheet & bóc băng Whisper cấp word/phrase timestamp ra `D:\cache` (**CẤM dùng `read_file` trực tiếp lên `.mp4`**).
  - Đối chiếu voice thực tế với file kịch bản (lấy **VOICE THỰC TẾ** làm chuẩn — không tự ý cắt lời, đổi thứ tự, tăng tốc hay tạo giọng AI khi chưa được người dùng đồng ý; nếu voice đọc lệch kịch bản phải báo đúng mốc giây để chốt).
  - Lập bảng Brief phân cảnh chi tiết (`VOICE IN–OUT` từng đoạn): phân biệt rõ Intro/Outro Talking Head, đoạn dùng asset có sẵn, đoạn thiếu asset dựng Full Motion, và **danh sách cụ thể từng mẫu điện thoại / sản phẩm nhắc tới trong voice** cần tải ảnh thực tế về tách nền + tạo motion, rồi **DỪNG LẠI** trình bày để người dùng xác nhận trước khi tải ảnh hay tạo `BRIEF.md`.
- **Bước 2 (Tải & Tách nền Sản Phẩm, Dựng & Duyệt Storyboard trực quan — Xem được ngay):**
  - Tìm tải ảnh chính hãng độ phân giải cao đúng model/màu sắc cho các sản phẩm/điện thoại còn thiếu (lưu `assets/products/`, tuyệt đối không bịa hay dùng ảnh sai đời máy).
  - Tách nền thành PNG trong suốt bằng `npx --yes hyperframes@0.8.181 remove-background "<input>" --output "<output.png>" --device cuda` (cache tại `D:\cache`), rồi dùng `read_file` kiểm tra trực tiếp từng ảnh PNG đã tách nền xem có sạch viền, không mất chi tiết máy/camera trước khi đưa vào cảnh.
  - Dựng `boards/storyboard.html` + `STORYBOARD.md` + bộ ảnh chụp PNG/JPG qua Chromium thể hiện bố cục từng cảnh cùng tông màu khuyến mãi đã chốt, rồi **DỪNG LẠI** chờ người dùng duyệt Storyboard trước khi code scene animation.
- **Bước 3 (Code Scenes, Check, Snapshot & Studio Preview trước khi Render):**
  - Code các cảnh khớp tỷ lệ video gốc, khai báo đầy đủ `data-composition-variables` (nhãn tiếng Việt) trên `index.html`.
  - Chạy `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm WCAG AA) và `sync-text.mjs --variables` khớp 100%.
  - Chụp `hyperframes snapshot` cả trạng thái chuyển động lẫn **settled frame** các cảnh Talking Head, sản phẩm tách nền và Full Motion (kiểm tra không che mặt, không vỡ dấu tiếng Việt, sạch viền ảnh tách nền).
  - Mở **HyperFrames Studio Preview** (kèm ảnh chụp nghiệm thu), và **CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG** vào lại đúng thư mục chứa file video đầu vào sau khi người dùng xác nhận đồng ý xuất.

## 2. ĐỊNH HƯỚNG TÔNG MÀU CHỦ ĐẠO TỪ ASSET KHUYẾN MÃI
- **KHÔNG dùng mặc định cứng bộ màu của mẫu cũ** nếu chương trình khuyến mãi có bộ nhận diện riêng: lấy màu nền, màu chủ đạo và màu nhấn từ các banner/KV/ảnh trong thư mục asset ghi vào `frame.md` của dự án để toàn bộ thẻ thông tin, bảng giá sale, viền khung, badge giảm giá, vector SVG và hiệu ứng motion đồng bộ 100% tinh thần chiến dịch.
- Giữ ngôn ngữ tạo hình phẳng, sắc nét, tương phản chữ/nền đạt chuẩn WCAG AA (`>= 4.5:1` chữ nhỏ, `>= 3.0:1` chữ lớn); không dùng blur hay gradient loang lổ làm đục chữ giá khuyến mãi.

## 3. BỐ CỤC 3 PHẦN: INTRO/OUTRO TALKING HEAD & THÂN VOICE-OFF 100% MOTION
- **Phần Intro & Outro (Talking Head):** Giữ nguyên người nói làm trung tâm. Chỉ chèn các motion **tinh tế, vừa đủ, nhịp nhàng** ở vùng trống hai bên hoặc góc dưới phù hợp (pill tên chương trình, thời gian áp dụng, badge ưu đãi, thẻ sản phẩm mini tách nền bay nhẹ ở cạnh bên). **TUYỆT ĐỐI KHÔNG che mặt, mắt/miệng/tay thao tác và KHÔNG nhồi nhiều thẻ gây rối mắt.**
- **Phần Thân (Voice-Off — Chèn Motion 100% theo 3 lớp):**
  - **Lớp A (ĐÃ CÓ asset/hình/video trong thư mục):** Chọn đúng asset làm trung tâm; đóng khung hình chữ nhật bo cong nhẹ 4 góc kích thước lớn (`65%–80%` khung hình, không crop mất chủ thể) hoặc zoom/pan mượt kèm thẻ thông số, vệt highlight, nhãn giá/voucher xung quanh hoặc đè nhẹ viền khung (`data-layout-allow-overlap`).
  - **Lớp B (KHÔNG CÓ sẵn asset):** Dựng đại cảnh `100% Full Motion` (`HTML + Inline SVG + CSS + GSAP`) trên nền tông màu chủ đạo của chiến dịch, chọn cơ chế từ **28 Nhóm Ẩn Dụ Thị Giác** (phễu ưu đãi, Odometer nhảy giá sale, bảng giá gốc vs sau voucher, quy trình săn deal, thẻ quà tặng, biểu đồ tiết kiệm...) — cấm cảnh hộp chữ tĩnh.
  - **Lớp C (Nhắc tới ĐIỆN THOẠI / SẢN PHẨM CỤ THỂ):** Dùng ảnh tách nền PNG (`remove-background`), dựng cảnh motion riêng cho sản phẩm đó (hiệu ứng nổi/nghiêng nhẹ `3D-feel`, ánh sáng quét/badge cấu hình chính, thẻ gạch bỏ giá niêm yết → bật giá khuyến mãi/trả góp 0%/quà tặng đi kèm).

## 4. BO GÓC NHẸ, ĐỒNG BỘ VOICE, SAFE ZONE `9:16`, SFX & RENDER TỐI ĐA PHẦN CỨNG
- **Bo cong 4 góc nhẹ:** `16px–24px` cho khung lớn/khung media; `12px–16px` cho thẻ/badge/thanh đo; `999px` cho pill — **KHÔNG dùng `0px`**.
- **Đồng bộ voice & khung hình sạch:** Từng thẻ/sản phẩm/đường SVG chỉ xuất hiện đúng lúc hoặc ngay sau khi voice đọc tới (`t >= start_of_phrase + 0.05s`, cấm front-loading). Cấm nhãn metadata thừa (`SHOT #`, `ARCHIVE`, `ASSET 01`, `FULL MOTION`, `TALK HEAD`).
- **Safe Zone nếu đầu vào là `9:16` (`1080×1920`):** Tuân thủ TikTok/Shorts Safe Zone (`Top y >= 160px`, `Bottom y <= 1440px`, `Left x >= 120px`; nửa trên `y: 160..840` rộng `x <= 960px`; nửa dưới `y: 840..1440` rộng `x <= 760px`).
- **Tiếng Việt, GSAP & SFX:** Nạp `Be Vietnam Pro` (`500–900`, `line-height: 1.14–1.20` + `padding-top`) cho cả HTML và SVG `<text>`/`<div>`; gom hình + chữ nhãn vào cùng `<g id="...">`; không emoji cờ; 1 timeline GSAP `paused: true` trên `window.__timelines`; không `.cm-topbar`/`.cm-footer`; không CSS `transform` trên phần tử `tl.to()`. SFX cắt khoảng lặng `-38dB` (`4ms` fade-in), volume dịu `0.07–0.24` (`thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime/ping ~0.22–0.24`). Toàn bộ cache tại `D:\cache`.
- **Render tối đa phần cứng & Chỉ xuất duy nhất 1 MP4:** Đóng `hyperframes preview`, chạy `sync-text.mjs`, render thẳng `--output "<thu-muc-chua-video-goc>\<ten-video-khuyen-mai-final>.mp4" --gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"` (`--fps 60 --quality delivery` + `$env:HF_SEGMENTED_CAPTURE = "true"` + `--resume` nếu video dài; `h264_nvenc` khi re-encode B-roll; chỉ `Move-Item` từ `D:\cache\hf-out\` nếu gốc ổ đĩa bị `EPERM`). Kiểm chứng bằng `ffprobe` + contact sheet `ffmpeg`.

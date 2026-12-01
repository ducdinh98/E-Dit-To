---
name: motion-shorts-9x16
description: >-
  Dựng Motion Video dọc 9:16 (1080x1920) cho YouTube Shorts & TikTok thuần 100% Voice-Off + B-Roll theo Creative Mode bo cong nhẹ 4 góc, tuân thủ tuyệt đối tọa độ TikTok+Safe+Zone.png, 28 Nhóm Ẩn Dụ Thị Giác, quy trình 3 cổng duyệt, tối đa GPU/CPU và chỉ xuất duy nhất 1 MP4 về thư mục gốc.
---

# Motion Video Dọc `9:16` (`1080×1920`) YouTube Shorts & TikTok — Bản Độc Lập Đầy Đủ

> Đọc kỹ `FRAME.md`, `LESSONS_LEARNED.md` và ảnh quy chuẩn `"F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png"` (hoặc `assets/TikTok+Safe+Zone.png` trong repo) trước khi thực hiện.

## 1. QUY TRÌNH KIỂM TRA & DUYỆT 3 BƯỚC BẮT BUỘC (TUYỆT ĐỐI KHÔNG TỰ Ý NHẢY CÓC RENDER THẲNG VIDEO FINAL)
- **Bước 1 (Phân tích & Duyệt Brief phân cảnh):** Dùng `ffprobe` + `ffmpeg` xuất contact sheet và bóc băng lời thoại ra `D:\cache` (**CẤM dùng `read_file` trực tiếp lên `.mp4`**). Dựa trên lời thoại và hình ảnh B-roll, lập bảng Brief & Kế hoạch phân cảnh chi tiết (ghi rõ từng mốc giây, cảnh nào không có B-roll dựng Full Motion, cảnh nào có B-roll dùng Cách A tràn viền hay Cách B đóng khung hình chữ nhật, chọn cơ chế nào trong **28 Nhóm Ẩn Dụ Thị Giác**) rồi **DỪNG LẠI** trình bày cho người dùng xác nhận trước khi tạo `BRIEF.md`.
- **Bước 2 (Dựng & Duyệt Storyboard trực quan):** Sau khi duyệt Brief, khởi tạo dự án `1080×1920` và tạo Storyboard trực quan (`boards/storyboard.html` và `STORYBOARD.md`) phác thảo bố cục từng cảnh trong vùng TikTok Safe Zone, xuất kèm ảnh chụp PNG/JPG qua Chromium để xem được ngay và **DỪNG LẠI** chờ người dùng duyệt Storyboard trước khi code các file scene animation.
- **Bước 3 (Code Scenes, Kiểm tra HyperFrames Check, Snapshot & Mở Studio Preview):** Sau khi duyệt Storyboard, code các cảnh, khai báo đầy đủ `data-composition-variables` (nhãn tiếng Việt) trên `index.html`, chạy `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm WCAG AA), chạy `sync-text.mjs --variables`, chụp `hyperframes snapshot` cả trạng thái chạy & settled frame để kiểm chứng, mở **HyperFrames Studio Preview**, và **CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG** vào lại đúng thư mục chứa file video/voice đầu vào sau khi người dùng xác nhận đồng ý xuất.

## 2. QUY TẮC BẮT BUỘC VỀ TIKTOK & SHORTS SAFE ZONE (`1080×1920`)
Toàn bộ chữ (text), số liệu, nhãn, thẻ thông tin và sơ đồ motion quan trọng **BẮT BUỘC** phải nằm gọn trong vùng trắng an toàn theo sơ đồ `TikTok+Safe+Zone.png`:
- **Cạnh trên (Top Dead Zone):** Cách mép trên tối thiểu **`160px`** (chỉ đặt nội dung từ `y >= 160px`).
- **Cạnh dưới (Bottom Dead Zone):** Cách mép dưới tối thiểu **`480px`** (chỉ đặt nội dung đến `y <= 1440px`; vùng `y: 1440..1920px` để trống hoàn toàn tránh bị tên kênh, caption và thanh nhạc che khuất).
- **Cạnh trái (Left Margin):** Cách mép trái tối thiểu **`120px`** (chỉ đặt nội dung từ `x >= 120px`).
- **Cạnh phải (Right Margin & Cột nút tương tác hình chữ L ngược):**
  - Ở nửa trên (`y: 160..840px`): Cách mép phải tối thiểu **`120px`** (`x: 120..960px`, bề ngang an toàn `840px`).
  - Ở nửa dưới (`y: 840..1440px` — khu vực có cột nút Avatar/Tim/Bình luận/Share cao `1080px` tính từ đáy lên): Phải lùi vào sâu hơn, cách mép phải tối thiểu **`320px`** (`x: 120..760px`, bề ngang an toàn `640px`) để không bao giờ bị cột icon bên phải đè lên chữ hoặc biểu đồ.

## 3. BỐ CỤC XỬ LÝ CẢNH KHÔNG CÓ B-ROLL & CẢNH CÓ B-ROLL (BO CONG 4 GÓC NHẸ & KHÔNG CROP MẤT CHỦ THỂ)
- **Phân đoạn KHÔNG có B-Roll (hoặc giải thích khái niệm/dữ liệu):** Dựng đại cảnh `100% Full Motion Minh Hoạ Động` trên nền giấy kem `#EFE9D9` (cảnh kết dùng nền xanh đậm `#136636`), bố trí sơ đồ/vector chuyển động theo trục dọc hoàn toàn bên trong TikTok Safe Zone.
- **Phân đoạn CÓ B-Roll:** Giữ nguyên hình ảnh B-roll và xử lý linh hoạt theo 2 cách:
  - **Cách A (B-roll toàn màn hình `1080×1920` + Motion chèn trong Safe Zone):** Giữ B-roll tràn viền làm nền, chèn các thẻ callout, mũi tên chỉ điểm SVG, thanh đo thông số hoặc nhãn phân tích (tất cả khung thẻ đều bo cong nhẹ 4 góc) vào các khoảng trống nằm trong Safe Zone (ưu tiên vùng trên `y: 170..430px, x: 120..960px` hoặc vùng dưới-trái `y: 1020..1420px, x: 120..760px`), tuyệt đối không che khuất sản phẩm hoặc người ở trung tâm.
  - **Cách B (Đóng khung hình chữ nhật lớn bo góc nhẹ cho B-roll + Motion xung quanh/đè viền trong Safe Zone):** Đặt đoạn B-roll vào một khung cửa sổ hình chữ nhật lớn bo cong nhẹ 4 góc (`border-radius: 18px–24px`, `overflow: hidden`), viền mực đen dày `5px` (`#0F0F0F`) có bóng đổ khối cứng lệch góc màu Cam (`#E85A1F`) trên nền giấy kem `#EFE9D9`. **QUY TẮC B-ROLL LÀ NHÂN VẬT CHÍNH & CHỐNG CROP QUÁ NHIỀU:** B-roll là trung tâm nên khung B-roll phải chiếm phần lớn diện tích vùng hiển thị, không được crop quá nhiều và **TUYỆT ĐỐI KHÔNG CẮT MẤT SẢN PHẨM, BÀN TAY THAO TÁC HOẶC NGƯỜI TRONG VIDEO** (phải kiểm tra vị trí chủ thể trên contact sheet trước khi chọn tỷ lệ & `object-position`); các thẻ motion, sơ đồ vector, thanh tiến độ hoặc biểu đồ chạy đồng bộ có thể đặt ở vùng Safe Zone xung quanh hoặc **ĐÈ NHẸ LÊN VIỀN/GÓC KHUNG B-ROLL** (`data-layout-allow-overlap`, nằm trong TikTok Safe Zone) miễn là không che khuất nhân vật/sản phẩm chính.
- **Đoạn Pass-through (Intro, Outro, bảng Voucher/Giỏ hàng hoặc đoạn show ảnh/video thực tế):** Giữ nguyên 100% B-roll gốc, không chèn motion đè lên.

## 4. NGUYÊN TẮC CREATIVE-MODE BO GÓC NHẸ & KỸ THUẬT HYPERFRAMES (`1080×1920`)
- **Màu sắc, Bo góc nhẹ & 28 Nhóm Ẩn Dụ:** Nền `#EFE9D9`, viền `#0F0F0F` dày `4px–5px`, không `blur`/`gradient`, tối đa `2–3` màu nhấn (`#1F8A4C`, `#F06CA8`, `#E85A1F`, `#F5C518`), tối đa `1` bóng cứng `#E85A1F` mỗi cảnh, **Squint Test** (`3–5×`). Toàn bộ khung bo cong 4 góc nhẹ (`16px–24px` khung lớn/video; `12px–16px` thẻ/badge/thanh đo; `999px` pill — **KHÔNG dùng `0px`**). Ánh xạ ý thoại sang **28 Nhóm Ẩn Dụ Thị Giác**, không làm hộp chữ tĩnh, không lặp kiểu 2 cảnh liền kề, khớp từng giây lời thoại.
- **Khung hình sạch & GSAP:** Mỗi cảnh đúng `1` timeline GSAP `paused: true` trên `window.__timelines`. Cấm in nhãn kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`); không vẽ `.cm-topbar` / `.cm-footer`; không CSS `transform` trên phần tử có GSAP `tl.to()`; gom hình + chữ vào `<g id="...">`; dùng `Be Vietnam Pro` (`500–900`, `line-height: 1.12–1.20` + `padding-top`) cho cả HTML và SVG; không emoji cờ; đạt chuẩn WCAG AA (`#136636`, `#B83B0B`).
- **SFX & Cache:** Cắt khoảng lặng đầu dưới `-38dB` (`4ms` fade-in) ở volume dịu (`0.07–0.24` hoặc tối đa `0.38`). Toàn bộ cache tại `D:\cache`.
- **Render tối đa phần cứng & Chỉ xuất duy nhất 1 MP4:** Đóng `hyperframes preview`, chạy `sync-text.mjs`, render thẳng `--output "<thu-muc-chua-video-dau-vao>\<ten-video-final>.mp4" --gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"` (chỉ `Move-Item` từ `D:\cache\hf-out\` nếu gốc ổ đĩa gặp `EPERM`; nếu re-encode B-roll ưu tiên `h264_nvenc -preset p4 -cq 18`, fallback `libx264 -threads 0`). Kiểm chứng bằng `ffprobe` + contact sheet `ffmpeg`.

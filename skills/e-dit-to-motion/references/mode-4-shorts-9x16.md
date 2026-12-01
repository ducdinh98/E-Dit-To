# Mode 4: Video Dọc `9:16` (`1080×1920`) cho YouTube Shorts & TikTok — Thuần 100% Voice-Off + B-Roll

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc bắt buộc về **TikTok / Shorts Safe Zone** (theo ảnh `"F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png"` hoặc `assets/TikTok+Safe+Zone.png`) và bố cục dọc không crop mất người/sản phẩm.

## 1. Quy tắc bắt buộc về TikTok & Shorts Safe Zone (`1080×1920`)

Toàn bộ chữ (text), số liệu, nhãn, thẻ thông tin và sơ đồ motion quan trọng **BẮT BUỘC** phải nằm gọn trong vùng trắng an toàn:
- **Cạnh trên (Top Dead Zone):** Cách mép trên tối thiểu **`160px`** (chỉ đặt nội dung từ `y >= 160px`).
- **Cạnh dưới (Bottom Dead Zone):** Cách mép dưới tối thiểu **`480px`** (chỉ đặt nội dung đến `y <= 1440px`; vùng `y: 1440..1920px` để trống hoàn toàn tránh bị tên kênh, caption và thanh nhạc che khuất).
- **Cạnh trái (Left Margin):** Cách mép trái tối thiểu **`120px`** (chỉ đặt nội dung từ `x >= 120px`).
- **Cạnh phải (Right Margin & Cột nút tương tác hình chữ L ngược):**
  - Ở nửa trên (`y: 160..840px`): Cách mép phải tối thiểu **`120px`** (`x: 120..960px`, bề ngang an toàn `840px`).
  - Ở nửa dưới (`y: 840..1440px` — khu vực có cột nút Avatar/Tim/Bình luận/Share cao `1080px` tính từ đáy lên): Phải lùi vào sâu hơn, cách mép phải tối thiểu **`320px`** (`x: 120..760px`, bề ngang an toàn `640px`) để không bao giờ bị cột icon bên phải đè lên chữ hoặc biểu đồ.

## 2. Bố cục xử lý cảnh KHÔNG có B-Roll & cảnh CÓ B-Roll (Bo cong 4 góc nhẹ & Chống crop)

- **Những phân đoạn KHÔNG có B-Roll (hoặc cần giải thích khái niệm/dữ liệu):**
  - Dựng đại cảnh `100% Full Motion Minh Hoạ Động` trên nền giấy kem `#EFE9D9` (cảnh tổng kết cuối dùng nền xanh đậm `#136636`), bố trí sơ đồ/vector chuyển động theo trục dọc hoàn toàn bên trong TikTok Safe Zone.
- **Những phân đoạn CÓ B-Roll:** Giữ nguyên hình ảnh B-roll và xử lý linh hoạt theo 2 cách:
  - **Cách A (B-roll toàn màn hình `1080×1920` + Motion chèn trong Safe Zone):** Giữ B-roll tràn viền làm nền, chèn các thẻ callout, mũi tên chỉ điểm SVG, thanh đo thông số hoặc nhãn phân tích (tất cả khung thẻ đều bo cong nhẹ 4 góc) vào các khoảng trống nằm trong Safe Zone (ưu tiên vùng trên `y: 170..430px, x: 120..960px` hoặc vùng dưới-trái `y: 1020..1420px, x: 120..760px`), tuyệt đối không che khuất sản phẩm hoặc người ở trung tâm.
  - **Cách B (Đóng khung hình chữ nhật lớn bo góc nhẹ cho B-roll + Motion xung quanh/đè viền trong Safe Zone):** Đặt đoạn B-roll vào một khung cửa sổ hình chữ nhật lớn bo cong nhẹ 4 góc (`border-radius: 18px–24px`, `overflow: hidden`), viền mực đen dày `5px` (`#0F0F0F`) có bóng đổ khối cứng lệch góc màu Cam (`#E85A1F`) trên nền giấy kem `#EFE9D9`. **QUY TẮC B-ROLL LÀ NHÂN VẬT CHÍNH & CHỐNG CROP QUÁ NHIỀU:** B-roll là trung tâm nên khung B-roll phải chiếm phần lớn diện tích vùng hiển thị, không được crop quá nhiều và **TUYỆT ĐỐI KHÔNG CẮT MẤT SẢN PHẨM, BÀN TAY THAO TÁC HOẶC NGƯỜI TRONG VIDEO**; các thẻ motion, sơ đồ vector, thanh tiến độ hoặc biểu đồ chạy đồng bộ có thể đặt ở vùng Safe Zone xung quanh hoặc **ĐÈ NHẸ LÊN VIỀN/GÓC KHUNG B-ROLL** (gắn `data-layout-allow-overlap`, nằm trong TikTok Safe Zone) miễn là không che khuất nhân vật/sản phẩm chính.
- **Đoạn Pass-through (Intro, Outro, bảng Voucher/Giỏ hàng hoặc đoạn đang show ảnh/video kết quả thực tế):** Giữ nguyên 100% B-roll gốc, không chèn motion đè lên.

## 3. Xuất file
- Thiết lập kích thước `1080×1920` trên `hyperframes.json` và `index.html`. Kiểm tra contact sheet để xác định vị trí người/sản phẩm trước khi đóng khung.
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào bằng đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture`).

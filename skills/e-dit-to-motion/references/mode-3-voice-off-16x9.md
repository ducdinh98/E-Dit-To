# Mode 3: Video Thuần 100% Voice-Off + B-Roll (`16:9` — `1920×1080`)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc bố cục dưới đây cho dạng video **100% Voice-Off** (chỉ có giọng đọc và các đoạn B-Roll xen kẽ khoảng trống).

## Bố cục xử lý cảnh KHÔNG có B-Roll & cảnh CÓ B-Roll

- **Những phân đoạn KHÔNG có B-Roll (hoặc cần giải thích khái niệm/dữ liệu):**
  - Dựng đại cảnh **`100% Full Motion Minh Hoạ Động`** trên nền giấy kem `#EFE9D9` (cảnh kết dùng nền xanh đậm `#136636`), trong đó sơ đồ/vector chuyển động chiếm **`50%–65%` khung hình**.
- **Những phân đoạn CÓ B-Roll:** Giữ nguyên hình ảnh B-roll và xử lý linh hoạt theo 2 cách:
  - **Cách A (B-roll toàn màn hình + Motion bao quanh):** Giữ B-roll tràn viền làm nền và chèn các thẻ callout, mũi tên chỉ điểm SVG, thanh đo thông số hoặc nhãn phân tích (tất cả khung thẻ đều bo cong nhẹ 4 góc) ở các vùng trống xung quanh, tuyệt đối không che khuất chủ thể chính.
  - **Cách B (Đóng khung hình chữ nhật lớn bo góc nhẹ cho B-roll + Motion xung quanh/đè viền):** Đóng khung đoạn video B-roll vào một cửa sổ hình chữ nhật lớn bo cong nhẹ 4 góc (`border-radius: 18px–24px`, `overflow: hidden`), viền mực đen dày `5px` (`#0F0F0F`) có bóng đổ khối cứng lệch góc (`#E85A1F`) đặt ở trung tâm trên nền giấy kem `#EFE9D9`.
  - **QUY TẮC B-ROLL LÀ NHÂN VẬT CHÍNH & CHỐNG CROP QUÁ NHIỀU:** Khung B-roll phải chiếm phần lớn diện tích màn hình (**khoảng `65%–80%` khung hình**), giữ gần như trọn vẹn khung hình gốc, tuyệt đối không crop quá nhiều hay thu nhỏ B-roll làm mất nhân vật chính, bàn tay hoặc sản phẩm; các thẻ motion, nhãn thông số, mũi tên vector, thanh tiến độ hoặc biểu đồ có thể hiển thị xung quanh hoặc **ĐÈ NHẸ LÊN VIỀN/GÓC CỦA KHUNG B-ROLL** (gắn `data-layout-allow-overlap`) miễn là không che khuất chủ thể chính bên trong B-roll.

## Ánh xạ SVG & Xuất file
- Tự động ánh xạ từng ý trong lời thoại sang **28 Nhóm Ẩn Dụ Thị Giác** trong `FRAME.md` (băng tải & cổng quét, phân loại thẻ & đồng hồ kim quay, mặt cắt X-Ray / bóc tách đa lớp, tảng băng chìm 2 tầng, biểu đồ tự vẽ / lưới 100 ô / phễu lọc dòng tiền, bàn cân đối đầu, bảng điều tra nối dây đỏ, hồ sơ nhân vật, camera pan đa trạm / zoom-out toàn cảnh, cuộn dài hồ sơ phóng to, thanh gạt trước–sau, mô phỏng UI/Cursor...).
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào với đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture`).

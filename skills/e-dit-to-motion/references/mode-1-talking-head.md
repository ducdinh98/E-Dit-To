# Mode 1: A-Roll (Talking Head Ngồi Nói) + B-Roll Sản Phẩm (`16:9`)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc chuyên biệt dưới đây cho dạng video phân tích có mặt người ngồi nói (**A-Roll Talking Head**) xen kẽ **B-Roll sản phẩm**.

## Bố cục chia tỉ lệ A-Roll (Talking Head) & B-Roll

- **Đoạn A-Roll (Talking Head):** Chia tỉ lệ linh hoạt theo nhịp nội dung:
  - **Giữ nguyên cảnh người ngồi nói (Talking Head)** và chèn các thẻ/vector motion (bo cong nhẹ 4 góc) ở vùng trống 2 bên (`x: 56..460px` hoặc `x: 1420..1864px`). **Tuyệt đối không che mặt người nói, không che sản phẩm cầm trên tay và không đè nhãn mục góc dưới trái.**
  - **Thay thế hoàn toàn hình ảnh bằng đại cảnh `100% Full Motion Minh Hoạ Động`** trên nền giấy kem `#EFE9D9` (giữ nguyên 100% giọng nói gốc) khi bước vào các đoạn phân tích sâu, giải thích cơ chế, so sánh thông số, bài toán giá hoặc tổng kết; cảnh tổng kết cuối dùng nền xanh đậm `#136636`.
- **Đoạn B-Roll thực tế:**
  - **TUYỆT ĐỐI KHÔNG thay thế đè mất hình B-roll**; luôn giữ nguyên cảnh B-roll và chỉ chèn các thẻ thông số / vector minh hoạ ở vùng trống 2 bên như A-roll.
  - Nếu đóng khung hình chữ nhật bo góc nhẹ cho B-roll (**Cách B**) trên nền kem `#EFE9D9`, phải chọn khung lớn (`65%–80%` khung hình) và căn tỷ lệ chuẩn để không bị crop mất người hay sản phẩm.
- **Đoạn Pass-through (Giữ nguyên 100%, không chèn motion):**
  - Để trống hoàn toàn tại các đoạn Intro, Outro, bảng Voucher Shopee/YouTube Shopping và các đoạn đang show ảnh/video chụp thử.

## Nhịp độ & Kỹ thuật bổ sung
- Tự động chọn cơ chế phù hợp nhất trong **28 Nhóm Ẩn Dụ Thị Giác** của `FRAME.md` (băng tải/cổng quét, phân loại thẻ & đồng hồ kim quay, mặt cắt X-Ray/toà nhà/bóc tách đa lớp, biểu đồ tự vẽ & lưới 100 ô, bàn cân đối đầu/rớt giá, thanh gạt trước–sau, phễu lọc dòng tiền, mạng lưới Hub/Flowchart, mô phỏng UI/Cursor, dòng thời gian/camera pan đa trạm/zoom-out toàn cảnh, bản đồ/Radar, thử nghiệm vật lý IP69/Pin, quá tải→dọn sạch, trích dẫn báo chí/hoá đơn/tranh luận...).
- Trộn SFX đã cắt khoảng lặng đầu dưới `-38dB` ở mức dịu (mặc định tối đa `0.38`, hoặc phân cấp mềm `0.07–0.24` nếu lời thoại dày).
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào bằng đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture`).

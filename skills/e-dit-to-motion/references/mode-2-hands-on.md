# Mode 2: A-Roll (Tay Cầm Sản Phẩm Nói Liên Tục, Không Có Mặt) + B-Roll (`16:9`)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc chuyên biệt dưới đây cho dạng video quay từ trên xuống hai bàn tay cầm sản phẩm trên bàn kỹ thuật (**A-Roll Hands-On**) kết hợp **B-Roll cận cảnh**.

## Bố cục chia tỉ lệ A-Roll (Tay Cầm Sản Phẩm) & B-Roll

- **Đoạn A-Roll (Quay hai bàn tay cầm sản phẩm nói liên tục, không có mặt người):** Chia tỉ lệ linh hoạt theo mạch phân tích:
  - **Giữ nguyên cảnh hai bàn tay cầm sản phẩm ở trung tâm màn hình** và cho các thẻ/vector motion (bo cong nhẹ 4 góc) xuất hiện ở vùng trống 2 bên cánh trái/phải (`x: 56..460px` hoặc `x: 1420..1864px`). **Tuyệt đối không che bàn tay và thân máy ở giữa, không đè nhãn mục góc dưới trái.**
  - **Thay thế hoàn toàn hình ảnh A-roll bằng đại cảnh `100% Full Motion Minh Hoạ Động`** trên nền giấy kem `#EFE9D9` (giữ nguyên 100% giọng nói gốc) khi đến các đoạn phân tích luận điểm dài, cơ chế phần cứng, bài toán rớt giá, bảng đối chiếu hiệu năng với đối thủ, hoặc tổng kết Ưu/Nhược điểm; cảnh tổng kết cuối dùng nền xanh đậm `#136636`.
- **Đoạn B-Roll cận cảnh sản phẩm:**
  - **TUYỆT ĐỐI KHÔNG thay thế đè mất hình B-roll**; giữ nguyên cảnh B-roll và chỉ chèn các thẻ thông số / callout motion ở vùng trống 2 bên giống như A-roll.
  - Nếu đóng khung hình chữ nhật bo góc nhẹ cho B-roll, phải chọn khung lớn (`65%–80%` khung hình) và căn tỷ lệ chuẩn để không bị crop mất bàn tay hay sản phẩm.
- **Đoạn Pass-through (Giữ nguyên 100%, không chèn motion):**
  - Để trống hoàn toàn tại các đoạn Intro, Outro, bảng Voucher Shopee/YouTube Shopping và các đoạn đang hiển thị ảnh chụp/video quay thử từ camera.

## Gợi ý cơ chế SVG & Kỹ thuật bổ sung
- Tự động chọn cơ chế phù hợp nhất trong **28 Nhóm Ẩn Dụ Thị Giác** theo từng câu thoại: mặt cắt X-Ray & bóc tách đa lớp (`exploded-layer-stack`) pin/chip/camera, thanh gạt trước–sau/kính lúp soi (`split-wipe-loupe`), thử nghiệm vật lý tia nước IP69/sạc nhanh/góc rộng 100° (`physics-stress-test`), bàn cân đối đầu/rớt giá kèm kéo cắt voucher (`balance-scale-vs`), lưới 100 ô, phễu lọc dòng tiền, băng tải/cổng quét, phân loại thẻ & thanh đo tiến độ, biểu đồ tự vẽ, mô phỏng UI/Cursor...
- Trộn SFX đã cắt khoảng lặng đầu dưới `-38dB` ở mức dịu (mặc định tối đa `0.38`, hoặc `0.07–0.24` nếu voice dày).
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào với đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture`).

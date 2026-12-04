# Mode 2: A-Roll (Tay Cầm Sản Phẩm Nói Liên Tục, Không Có Mặt) + B-Roll (`16:9`)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc chuyên biệt dưới đây cho dạng video quay từ trên xuống hai bàn tay cầm sản phẩm trên bàn kỹ thuật (**A-Roll Hands-On**) kết hợp **B-Roll cận cảnh**.

## Bố cục chia tỉ lệ A-Roll (Tay Cầm Sản Phẩm) & B-Roll

- **Đoạn A-Roll (Quay hai bàn tay cầm sản phẩm nói liên tục, không có mặt người):** Chia tỉ lệ linh hoạt theo mạch phân tích:
  - **Giữ nguyên cảnh hai bàn tay cầm sản phẩm ở trung tâm màn hình** và cho các thẻ/vector motion (bo cong nhẹ 4 góc) xuất hiện ở vùng trống 2 bên cánh trái/phải (`x: 56..460px` hoặc `x: 1420..1864px`). **Tuyệt đối không che bàn tay và thân máy ở giữa, không đè nhãn mục góc dưới trái.**
  - **Tầng 2 — Thay thế hoàn toàn hình ảnh A-roll bằng đại cảnh `100% Full Motion Minh Hoạ Động` (`Hybrid 2.5D + Rigged SVG`)** trên nền giấy kem mặc định `#EFE9D9` *(chỉ chuyển sang bảng màu `creative-mode-noel` khi người dùng yêu cầu rõ tùy chọn Noel; cảnh tổng kết cuối dùng nền xanh đậm `#136636`)* khi đến các đoạn phân tích luận điểm dài, cơ chế phần cứng, bài toán rớt giá, bảng đối chiếu hiệu năng với đối thủ, hoặc tổng kết Ưu/Nhược điểm: tách khớp động `Rigged SVG` + *Blueprint X-Ray Inset* cho phân tích linh kiện/chip/camera, đồng thời **chủ động sinh bản vẽ minh hoạ PNG tách nền (`image-generator` + `remove-background --device cuda` → `assets/illustrations/*.png`)** và **luôn gắn Living Idle + camera 2.5D + SVG động chồng lớp tương tác** (đèn LED, tia quét, luồng hạt/đồng xu bay).
- **Tầng 1 — Đoạn B-Roll cận cảnh sản phẩm & Báo chí / Ảnh màn hình *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:**
  - **TUYỆT ĐỐI KHÔNG thay thế đè mất hình B-roll**; giữ nguyên cảnh B-roll lớn (`65%–82%` khung hình nếu đóng khung bo góc nhẹ) và chỉ chèn tối đa `1–2` thẻ thông số / pill gọn ở vùng trống 2 bên giống A-roll, tránh nhồi nhiều motion rối mắt hay crop mất bàn tay/sản phẩm.
  - Riêng với **Báo chí / Ảnh chụp màn hình / Trang web có chữ ngang:** bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè layer/sticker/video lên chữ**; thanh tóm tắt đặt tách rời bên dưới ảnh; **bắt buộc quét vệt tô vàng dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` theo voice)** lên đúng dòng tiêu đề hoặc đoạn nội dung liên quan được nhắc tới trong video.
- **Đoạn Pass-through (Giữ nguyên 100%, không chèn motion):**
  - Để trống hoàn toàn tại các đoạn Intro, Outro, bảng Voucher Shopee/YouTube Shopping và các đoạn đang hiển thị ảnh chụp/video quay thử từ camera.

## Gợi ý cơ chế SVG & Kỹ thuật bổ sung
- Tự động chọn cơ chế phù hợp nhất trong **28 Nhóm Ẩn Dụ Thị Giác** theo từng câu thoại: mặt cắt X-Ray & bóc tách đa lớp (`exploded-layer-stack`) pin/chip/camera, thanh gạt trước–sau/kính lúp soi (`split-wipe-loupe`), thử nghiệm vật lý tia nước IP69/sạc nhanh/góc rộng 100° (`physics-stress-test`), bàn cân đối đầu/rớt giá kèm kéo cắt voucher (`balance-scale-vs`), lưới 100 ô, phễu lọc dòng tiền, băng tải/cổng quét, phân loại thẻ & thanh đo tiến độ, biểu đồ tự vẽ, mô phỏng UI/Cursor...
- Trộn SFX đã cắt khoảng lặng đầu dưới `-38dB` ở mức dịu (mặc định tối đa `0.38`, hoặc `0.07–0.24` nếu voice dày).
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào với đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn).

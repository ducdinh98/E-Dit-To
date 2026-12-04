# Mode 3: Video Thuần 100% Voice-Off + B-Roll (`16:9` — `1920×1080`)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc bố cục dưới đây cho dạng video **100% Voice-Off** (chỉ có giọng đọc và các đoạn B-Roll xen kẽ khoảng trống).

## Bố cục phân tầng xử lý cảnh KHÔNG có B-Roll & cảnh CÓ B-Roll

- **Tầng 2 — Phân đoạn KHÔNG có B-Roll (`100% Full Motion` — bung toàn lực `Hybrid 2.5D + Rigged SVG`):**
  - Dựng đại cảnh **`100% Full Motion Minh Hoạ Động`** trên nền giấy kem mặc định `#EFE9D9` *(chỉ chuyển bảng màu `creative-mode-noel` khi người dùng yêu cầu rõ tùy chọn Noel; cảnh kết dùng nền xanh đậm `#136636`)*, trong đó sơ đồ/vector chuyển động chiếm **`50%–65%` khung hình**: tách khớp động **Rigged SVG** cho cảnh cơ học/đo đạc, kèm **Living Idle + Camera 2.5D nhẹ** cho minh hoạ PNG tách nền (`assets/illustrations/*.png`), và tuỳ chọn pha *Blueprint X-Ray Inset* / *Collage chỉ đỏ* / *3D Matte Three.js*.
- **Tầng 1 — Phân đoạn CÓ B-Roll & Báo chí / Tư liệu *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:** Giữ nguyên hình ảnh B-roll và xử lý linh hoạt theo 2 cách:
  - **Cách A (B-roll toàn màn hình + Motion gọn xung quanh):** Giữ B-roll tràn viền làm nền và chỉ chèn tối đa `1–2` thẻ callout/pill gọn, mũi tên chỉ điểm ở các vùng trống góc ngoài, tuyệt đối không nhồi motion rối mắt hay che khuất chủ thể chính.
  - **Cách B (Đóng khung hình chữ nhật lớn bo góc nhẹ cho B-roll):** Đóng khung đoạn video B-roll vào một cửa sổ hình chữ nhật lớn bo cong nhẹ 4 góc (`border-radius: 18px–24px`, `overflow: hidden`), viền mực đen dày `5px` (`#0F0F0F`) có bóng đổ khối cứng lệch góc (`#E85A1F`) đặt ở trung tâm trên nền giấy kem `#EFE9D9`.
  - **QUY TẮC B-ROLL / BÁO CHÍ LÀ NHÂN VẬT CHÍNH & CHỐNG CROP MẤT CHỮ:** Khung B-roll hoặc ảnh tư liệu phải chiếm **`65%–82%` khung hình**, giữ gần như trọn vẹn chủ thể, tối đa `1–2` thẻ pill gọn ở góc ngoài (tránh nhồi motion rối mắt). Riêng với **Báo chí / Trang web / Tweet chữ ngang**, bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè sticker/video lên mặt chữ**; thanh tóm tắt đặt tách rời hoàn toàn bên dưới ảnh.

## Ánh xạ SVG & Xuất file
- Tự động ánh xạ từng ý trong lời thoại sang **28 Nhóm Ẩn Dụ Thị Giác** trong `FRAME.md` (băng tải & cổng quét, phân loại thẻ & đồng hồ kim quay, mặt cắt X-Ray / bóc tách đa lớp, tảng băng chìm 2 tầng, biểu đồ tự vẽ / lưới 100 ô / phễu lọc dòng tiền, bàn cân đối đầu, bảng điều tra nối dây đỏ, hồ sơ nhân vật, camera pan đa trạm / zoom-out toàn cảnh, cuộn dài hồ sơ phóng to, thanh gạt trước–sau, mô phỏng UI/Cursor...).
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào với đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn).

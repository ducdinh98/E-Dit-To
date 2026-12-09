# Mode 1: A-Roll (Talking Head Ngồi Nói) + B-Roll Sản Phẩm (`16:9`)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc chuyên biệt dưới đây cho dạng video phân tích có mặt người ngồi nói (**A-Roll Talking Head**) xen kẽ **B-Roll sản phẩm**.

## Bố cục chia tỉ lệ A-Roll (Talking Head) & B-Roll

- **Đoạn A-Roll (Talking Head):** Chia tỉ lệ linh hoạt theo nhịp nội dung:
  - **Giữ nguyên cảnh người ngồi nói (Talking Head)** và chèn các thẻ/vector motion (bo cong nhẹ 4 góc) ở vùng trống 2 bên (`x: 56..460px` hoặc `x: 1420..1864px`). **Tuyệt đối không che mặt người nói, không che sản phẩm cầm trên tay và không đè nhãn mục góc dưới trái.**
  - **Tầng 2 — Thay thế hoàn toàn hình ảnh bằng đại cảnh `100% Full Motion Minh Hoạ Động` (`Sân khấu 2.5D 5 Tầng + 2.5D Cel-Shaded + 24+ Mô-đun Tương Tác`)** trên nền giấy kem mặc định `#EFE9D9` *(chỉ chuyển sang bảng màu `creative-mode-noel` khi người dùng yêu cầu rõ tùy chọn Noel; cảnh tổng kết cuối dùng nền xanh đậm `#136636`)* khi bước vào các đoạn phân tích sâu, giải thích cơ chế, so sánh thông số, bài toán giá hoặc tổng kết: tách khớp động (`Rigged SVG`) cho máy móc/đồng hồ/cân/biểu đồ, đồng thời **chủ động sinh bản vẽ minh hoạ 2.5D Cel-Shaded tách nền (`image-generator` nền `#FFFFFF` 0 chữ, tách nền bằng `scripts/extract-cm-illustrations.py` + kiểm tra `illos_qa.png` hoặc `remove-background --device cuda` — cấm vẽ thô MS-Paint)**, giữ **tối giản chữ `6–12` từ/cảnh** (`0` bullet list), và **luôn gắn Living Idle + camera 2.5D + `24+` mô-đun SVG động chồng lớp tương tác** (đèn LED, đồng xu/tia lửa bay, tia quét), kèm tuỳ chọn pha *Blueprint X-Ray Inset* / *Collage chỉ đỏ*.
- **Tầng 1 — Đoạn B-Roll thực tế & Báo chí / Tư liệu *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:**
  - **TUYỆT ĐỐI KHÔNG thay thế đè mất hình B-roll**; giữ nguyên cảnh B-roll lớn (`65%–82%` khung hình nếu đóng khung **Cách B** bo góc nhẹ) và chỉ chèn tối đa `1–2` thẻ thông số / pill gọn ở vùng trống 2 bên như A-roll, không nhồi nhiều motion gây rối mắt hay crop mất người/sản phẩm.
  - Riêng với **Báo chí / Ảnh chụp trang web / Tweet chữ ngang:** bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè sticker/video/layer lên mặt chữ**; thanh tóm tắt đặt tách rời bên dưới ảnh. **Bắt buộc quét vệt tô vàng dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` theo voice)** lên đúng dòng tiêu đề hoặc đoạn nội dung/con số được nhắc tới trong video (đo toạ độ chuẩn bằng `read_file` và kiểm chứng trên snapshot).
- **Đoạn Pass-through (Giữ nguyên 100%, không chèn motion):**
  - Để trống hoàn toàn tại các đoạn Intro, Outro, bảng Voucher Shopee/YouTube Shopping và các đoạn đang show ảnh/video chụp thử.

## Nhịp độ & Kỹ thuật bổ sung
- Tự động chọn cơ chế phù hợp nhất trong **`60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`, `7 Họ Chủ Đề`)** của `FRAME.md`, đồng thời ở Bước 1 **chủ động gợi ý thêm `2–4` ẩn dụ/mô-đun SVG tương tác mới bám sát chủ đề video**, kết hợp hài hoà cả mới lẫn cũ để không bao giờ lặp kiểu minh hoạ (cơ khí/ép thuỷ lực/bánh răng, khoá két sắt/bẫy/khiên chắn, bể rò rỉ/kéo co/nam châm/nến/búa đấu giá, Lab HUD/lăng kính/kính lúp/nhiệt/ống tiêm, mạng nơ-ron/rẽ nhánh/gói tin/xếp khối, bàn cờ/la bàn/hải đăng, loa viral/con rối/hũ kính 2 lớp/bục podium, băng tải, biểu đồ...).
- Trộn SFX đã cắt khoảng lặng đầu dưới `-38dB` ở mức dịu (mặc định tối đa `0.38`, hoặc phân cấp mềm `0.07–0.24` nếu lời thoại dày).
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video đầu vào bằng đầy đủ cờ tăng tốc phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn).
- **SEO YouTube `16:9`:** Sau khi xuất MP4 thành phẩm, tự động chạy skill [youtube-seo-metadata](../../youtube-seo-metadata/SKILL.md) theo transcript timeline cuối để xuất `<ten-video-final>.youtube-seo.json` ngay cạnh file MP4.

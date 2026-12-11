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

## 2. Bố cục phân tầng xử lý cảnh KHÔNG có B-Roll & cảnh CÓ B-Roll (Bo cong 4 góc nhẹ & Chống crop)

- **Tầng 2 — Phân đoạn KHÔNG có B-Roll (`100% Full Motion` — Sân khấu `2.5D 5` Tầng + `2.5D Cel-Shaded` + `24+` Mô-đun Tương Tác):**
  - Dựng đại cảnh `100% Full Motion Minh Hoạ Động` trên nền giấy kem mặc định `#EFE9D9` *(chỉ chuyển bảng màu `creative-mode-noel` khi người dùng yêu cầu rõ tùy chọn Noel; cảnh tổng kết cuối dùng nền xanh đậm `#136636`)* chọn từ **`60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`) + `2–4` ẩn dụ/mô-đun mới theo chủ đề video**, **chủ động sinh bản vẽ minh hoạ 2.5D Cel-Shaded tách nền (`image-generator` nền `#FFFFFF` 0 chữ → `extract-cm-illustrations.py` + `illos_qa.png` hoặc `remove-background --device cuda` — cấm vẽ thô MS-Paint)**, giữ **tối giản chữ `6–12` từ/cảnh** (`0` bullet list), kết hợp **Rigged SVG** + **`8` Living Idles + `24+` mô-đun SVG động chồng lớp tương tác** + **`7` Camera 2.5D** theo trục dọc hoàn toàn bên trong TikTok Safe Zone (`svgOrigin: "cx cy"`, `rx = ry = height/2` cho SVG pill).
- **Tầng 1 — Phân đoạn CÓ B-Roll & Báo chí *(Ưu tiên hiển thị to rõ, sạch tuyệt đối trong Safe Zone)*:** Giữ nguyên hình ảnh B-roll và xử lý linh hoạt theo 2 cách:
  - **Cách A (B-roll toàn màn hình `1080×1920` + Motion gọn trong Safe Zone):** Giữ B-roll tràn viền làm nền, chỉ chèn tối đa `1–2` thẻ callout/pill gọn (tất cả bo cong nhẹ 4 góc) vào khoảng trống nằm trong Safe Zone (ưu tiên vùng trên `y: 170..430px, x: 120..960px` hoặc vùng dưới-trái `y: 1020..1420px, x: 120..760px`), tránh nhồi nhiều motion rối mắt và tuyệt đối không che khuất sản phẩm/người ở trung tâm.
  - **Cách B (Đóng khung hình chữ nhật lớn bo góc nhẹ cho B-roll trong Safe Zone):** Đặt đoạn B-roll vào một khung cửa sổ hình chữ nhật lớn bo cong nhẹ 4 góc (`border-radius: 18px–24px`, `overflow: hidden`), viền mực đen dày `5px` (`#0F0F0F`) có bóng đổ khối cứng lệch góc màu Cam (`#E85A1F`) trên nền giấy kem `#EFE9D9`. **QUY TẮC B-ROLL / BÁO CHÍ LÀ NHÂN VẬT CHÍNH & CHỐNG CROP:** B-roll phải chiếm phần lớn vùng hiển thị, tối đa `1–2` thẻ gọn trong Safe Zone, **TUYỆT ĐỐI KHÔNG CẮT MẤT SẢN PHẨM, BÀN TAY THAO TÁC HOẶC NGƯỜI TRONG VIDEO**. Riêng **Báo chí / Trang web / Tweet chữ ngang** bắt buộc đặt trong cửa sổ bo góc lớn rộng `~90%–95%` chiều ngang dùng `object-fit: contain` để không cắt mất chữ hai mép và không đè sticker/layer lên chữ; đồng thời **bắt buộc quét vệt tô vàng dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` theo voice)** lên đúng dòng tiêu đề hoặc đoạn nội dung được nhắc tới trong video.
- **Đoạn Pass-through (Intro, Outro, bảng Voucher/Giỏ hàng hoặc đoạn đang show ảnh/video kết quả thực tế):** Giữ nguyên 100% B-roll gốc, không chèn motion đè lên.

## 3. Xuất Project Adobe Premiere Pro (`9:16`)
- Thiết lập kích thước `1080×1920` trên `hyperframes.json` và `index.html`. Kiểm tra contact sheet để xác định vị trí người/sản phẩm trước khi đóng khung.
- Đóng gói & xuất **1 bộ Project Adobe Premiere Pro `9:16`** (`<ten-du-an>-Premiere-Project/` — Smart Hybrid ProRes 4444 Alpha cho overlay + H.264 CFR cho Full Motion, tách riêng track Video / Motion / Voice / SFX) bằng `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-video-dau-vao>\<ten-du-an>-Premiere-Project" --validate` (KHÔNG xuất MP4 final mặc định và KHÔNG chạy `youtube-seo-metadata`).

# Mode Promo Campaign: Video Chương Trình Khuyến Mãi (Intro/Outro Talking Head + Thân Voice-Off 100% Motion & Tách Nền Sản Phẩm)

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp các quy tắc chuyên biệt dưới đây cho **video chương trình khuyến mãi** có 3 nguồn đầu vào: **(1) Video gốc (Intro/Outro Talking Head + Thân Voice-Off)**, **(2) File kịch bản**, và **(3) Thư mục asset/hình ảnh/video minh hoạ (có thể thiếu một phần)**.

## 1. Quy trình bổ sung ở Bước 1 & Bước 2
- **Bước 1 (Quét Asset Trích Màu, Bóc Voice & Liệt kê Sản phẩm cần tách nền):**
  - Dùng `read_file` xem các banner/KV/ảnh chủ đạo trong thư mục asset khuyến mãi để **rút trích bảng màu thương hiệu của chiến dịch** (màu nền chính, màu chủ đạo, màu nhấn giá Sale/Voucher/Badge).
  - Kiểm tra tỷ lệ khung hình video gốc (`16:9` hay `9:16`), trích xuất contact sheet & bóc băng Whisper cấp word/phrase timestamp ra `D:\cache` (giữ `100%` voice thực tế làm chuẩn; báo đúng mốc giây nếu voice đọc lệch kịch bản).
  - Lập bảng Brief phân cảnh chi tiết (`VOICE IN–OUT`): phân biệt rõ Intro/Outro Talking Head, đoạn dùng asset có sẵn, đoạn thiếu asset dựng Full Motion, và **danh sách cụ thể từng mẫu điện thoại / sản phẩm nhắc tới trong voice** cần tải ảnh thực tế về tách nền + tạo motion, rồi **DỪNG LẠI** trình bày để người dùng xác nhận trước khi tải ảnh hay tạo `BRIEF.md`.
- **Bước 2 (Tải & Tách nền Sản Phẩm):**
  - Tìm tải ảnh chính hãng độ phân giải cao đúng model/màu sắc cho các sản phẩm/điện thoại còn thiếu (lưu vào `assets/products/`, tuyệt đối không bịa hay dùng ảnh sai đời máy).
  - Tách nền thành PNG trong suốt bằng:
    `npx --yes hyperframes@0.8.181 remove-background "<input>" --output "<output.png>" --device cuda`
    (đặt cache model tại `D:\cache`, VD `U2NET_HOME=D:\cache\u2net`), sau đó dùng `read_file` kiểm tra trực tiếp từng ảnh PNG đã tách nền xem có sạch viền, không mất chi tiết máy/cụm camera trước khi đưa vào cảnh.
  - Dựng `boards/storyboard.html` + `STORYBOARD.md` + bộ ảnh PNG/JPG qua Chromium theo tông màu chiến dịch đã chốt, rồi **DỪNG LẠI** chờ duyệt Storyboard.

## 2. Định hướng tông màu chủ đạo từ Asset Khuyến Mãi
- **KHÔNG dùng mặc định cứng bộ màu của mẫu cũ** nếu chương trình khuyến mãi có bộ nhận diện riêng: lấy màu nền, màu chủ đạo và màu nhấn từ chính các banner/KV/ảnh trong thư mục asset ghi vào `frame.md` của dự án để toàn bộ thẻ thông tin, bảng giá sale, viền khung, badge giảm giá, vector SVG và hiệu ứng motion đồng bộ `100%` tinh thần chiến dịch. *(Riêng giao diện Giáng Sinh `creative-mode-noel` chỉ là **tuỳ chọn riêng**, CHỈ bật khi người dùng yêu cầu rõ chủ đề Noel/Giáng Sinh — tuyệt đối không tự gắn mặc định).*
- Giữ ngôn ngữ tạo hình phẳng, sắc nét, tương phản chữ/nền đạt chuẩn WCAG AA (`>= 4.5:1` chữ nhỏ, `>= 3.0:1` chữ lớn); không dùng blur hay gradient loang lổ làm đục chữ giá khuyến mãi.

## 3. Bố cục 3 phần: Intro/Outro Talking Head & Thân Voice-Off (`Tầng 1 sạch` vs `Tầng 2 Full Motion Hybrid 2.5D`)
- **Phần Intro & Outro (Dạng Talking Head):**
  - Giữ nguyên người nói làm trung tâm. Chỉ chèn các motion **tinh tế, vừa đủ, nhịp nhàng** ở vùng trống hai bên hoặc góc dưới phù hợp (VD: pill tên chương trình, thời gian áp dụng, badge ưu đãi nổi bật, mũi tên/nhãn ngắn hoặc thẻ sản phẩm mini tách nền bay nhẹ ở cạnh bên).
  - **TUYỆT ĐỐI KHÔNG che mặt người nói**, không che vùng mắt/miệng/tay thao tác và **KHÔNG nhồi quá nhiều thẻ/icon chuyển động gây rối mắt**.
- **Phần Thân (Dạng Voice-Off — Phân tầng 3 lớp xử lý):**
  - **Lớp A (Tầng 1 sạch) — Phân đoạn ĐÃ CÓ asset/hình ảnh/video/báo chí trong thư mục:** Ưu tiên hiển thị to rõ asset làm trung tâm; đóng khung bo cong nhẹ 4 góc kích thước lớn (chiếm `65%–82%` khung hình, không crop mất chủ thể), tối giản tối đa `1–2` badge/nhãn gọn không gây rối mắt. Nếu asset là **banner/bài báo/thông cáo/ảnh chụp có chữ ngang**, bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè sticker/nhãn xoay lên chữ chính** (footer tóm tắt đặt tách riêng bên dưới), đồng thời **quét vệt tô vàng dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` theo voice)** vào đúng tiêu đề hoặc điều khoản/con số ưu đãi được nhắc đến.
  - **Lớp B (Tầng 2 — Full 100% Motion `Sân khấu 2.5D 5 Tầng + 2.5D Cel-Shaded + 24+ Mô-đun Tương Tác`) — Phân đoạn KHÔNG CÓ sẵn asset minh hoạ:** Tự động dựng đại cảnh `100% Full Motion` bằng code (`HTML + Inline SVG + CSS + GSAP`) trên nền tông màu chủ đạo của chiến dịch (tối giản chữ **`max 6–12` từ/cảnh**, `0` bullet list, **cấm vẽ thô MS-Paint**): chọn cơ chế từ **`60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`) + chủ động gợi ý thêm `2–4` ẩn dụ/mô-đun mới bám sát chủ đề chiến dịch/sản phẩm** (kết hợp mới + cũ, cập nhật nhóm hay vào `FRAME.md`), kết hợp **Rigged SVG** tách khớp động và **bản vẽ minh hoạ 2.5D Cel-Shaded tách nền (`image-generator` nền `#FFFFFF` 0 chữ → `extract-cm-illustrations.py` + `illos_qa.png` hoặc `remove-background --device cuda`)** gắn **`8` Living Idles + `7` Camera 2.5D + `24+` mô-đun SVG động chồng lớp tương tác** (búa đấu giá xé mác giá, hộp quà bẫy/mở bất ngờ, phễu ưu đãi, odometer nhảy giá sale, máy ép giá, bục podium Top Deal, pháo giấy...) — tuyệt đối không làm cảnh tĩnh nhàm chán.
  - **Lớp C (Sản phẩm tách nền PNG — Living Idle + Camera 2.5D + SVG Tương Tác):** Với phân đoạn nhắc tới ĐIỆN THOẠI HOẶC SẢN PHẨM CỤ THỂ, dùng ảnh sản phẩm tách nền trong suốt PNG (`remove-background`), dựng cảnh motion với **Living Idle + Camera 2.5D nhẹ + mô-đun SVG tương tác bay** quanh máy tách nền (ánh sáng quét/badge nổi bật thông số cấu hình chính, thẻ gạch bỏ giá niêm yết → bật số giá khuyến mãi/trả góp 0%/quà tặng đi kèm).

## 4. Safe Zone khi là `9:16`, SFX & Xuất file
- Nếu video gốc là khung dọc `9:16` (`1080×1920`), tự động áp dụng nghiêm ngặt **TikTok / Shorts Safe Zone** theo ảnh `"F:\App nha lam\motion-video-demo\assets\TikTok+Safe+Zone.png"` (`Top y >= 160px`, `Bottom y <= 1440px`, `Left x >= 120px`; nửa trên `y: 160..840` rộng `x <= 960px`; nửa dưới `y: 840..1440` rộng `x <= 760px`).
- SFX tinh gọn đúng nhịp chuyển động (không chèn dày đặc đoạn Talking Head hay B-roll tĩnh): cắt khoảng lặng `-38dB`, phân cấp âm lượng mềm `0.07–0.24` so với voice.
- Xuất **duy nhất 1 file MP4 cuối cùng** vào lại đúng thư mục chứa file video gốc bằng tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn).
- **SEO YouTube `16:9`:** Nếu video xuất ra là bản YouTube ngang `16:9`, sau khi render tự động chạy skill [youtube-seo-metadata](../../youtube-seo-metadata/SKILL.md) theo transcript timeline cuối để xuất `<ten-video-final>.youtube-seo.json` cạnh file MP4 *(không áp dụng nếu đầu vào là `9:16`)*.

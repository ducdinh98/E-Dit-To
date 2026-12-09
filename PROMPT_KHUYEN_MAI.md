# Prompt Chuyên Dụng: Video Chương Trình Khuyến Mãi (Intro/Outro Talking Head + Thân Voice-Off 100% Motion & Tách Nền Sản Phẩm)

> **Hướng dẫn sử dụng:** Copy toàn bộ khối lệnh bên dưới, thay đúng 3 đường dẫn ở dòng mở đầu:
> 1. **File video gốc** (`"F:\duong-dan\video-goc.mp4"` — có Intro & Outro là Talking Head, phần thân là Voice-Off)
> 2. **File kịch bản** (`"F:\duong-dan\kich-ban.docx"`)
> 3. **Thư mục Asset / Hình ảnh / Video minh hoạ chương trình khuyến mãi** (`"F:\duong-dan\assets-khuyen-mai\"`)
>
> *Lưu ý: File video final sau khi duyệt xong sẽ được xuất **duy nhất 1 bản** vào lại đúng thư mục chứa file video đầu vào trên (`"F:\duong-dan\"`), tuyệt đối không nhân bản.*

---

```text
Hãy dựng motion cho video chương trình khuyến mãi từ 3 nguồn đầu vào:
- Video gốc (Intro & Outro là Talking Head, phần thân là Voice-Off): "F:\duong-dan\video-goc.mp4"
- File kịch bản chương trình: "F:\duong-dan\kich-ban.docx"
- Thư mục chứa asset, banner, hình ảnh, video minh hoạ có sẵn của chương trình: "F:\duong-dan\assets-khuyen-mai\"

Đọc kỹ `FRAME.md` và `LESSONS_LEARNED.md` trong workspace để thực hiện đúng 100% các quy chuẩn dưới đây:

1. QUY TRÌNH KIỂM TRA & DUYỆT 3 BƯỚC BẮT BUỘC (TUYỆT ĐỐI KHÔNG TỰ Ý NHẢY CÓC RENDER THẲNG VIDEO FINAL):
- Bước 1 (Quét Asset Trích Màu, Bóc Voice & Duyệt Brief phân cảnh):
  + Dùng `read_file` xem các banner/KV/ảnh chủ đạo trong thư mục `"F:\duong-dan\assets-khuyen-mai\"` để rút trích bảng màu thương hiệu của chương trình khuyến mãi (màu nền chính, màu chủ đạo, màu nhấn giá Sale/Voucher/Badge) làm tông màu chủ đạo thống nhất cho toàn bộ motion của video.
  + Dùng `ffprobe` kiểm tra tỷ lệ khung hình video gốc (`16:9` hay `9:16`), trích xuất contact sheet & bóc băng âm thanh Whisper cấp word/phrase timestamp ra `D:\cache` (không dùng `read_file` trực tiếp lên `.mp4`).
  + Đối chiếu file voice thực tế với file kịch bản (lấy VOICE THỰC TẾ làm chuẩn — tuyệt đối không tự ý cắt lời, đổi thứ tự, tăng tốc hay tạo giọng AI khi chưa được tôi đồng ý; nếu voice đọc lệch kịch bản phải báo đúng mốc giây để tôi chốt).
  + Lập bảng Brief phân cảnh chi tiết (`VOICE IN–OUT` từng phân đoạn): phân biệt rõ đoạn nào là Intro/Outro Talking Head, đoạn nào dùng asset/video có sẵn trong thư mục, đoạn nào thiếu asset phải tự dựng motion minh hoạ (chọn từ `60+` Nhóm Ẩn Dụ Thị Giác `#1–#60+` + chủ động gợi ý thêm `2–4` ẩn dụ/mô-đun SVG tương tác mới bám sát chủ đề chiến dịch, trộn mới + cũ và cập nhật vào `FRAME.md` & `SKILL.md`), và **danh sách cụ thể từng mẫu điện thoại / sản phẩm nhắc tới trong voice** cần tải ảnh thực tế về tách nền + tạo motion, rồi DỪNG LẠI trình bày cho tôi xác nhận trước khi tải ảnh hay tạo `BRIEF.md`.
- Bước 2 (Tải & Tách nền Sản Phẩm, Dựng & Duyệt Storyboard trực quan — Xem được ngay):
  + Sau khi tôi duyệt Brief: tìm tải ảnh chính hãng độ phân giải cao cho các sản phẩm/điện thoại còn thiếu (lưu vào `assets/products/`, tuyệt đối không bịa hay dùng ảnh sai đời máy), tách nền thành PNG trong suốt bằng `npx --yes hyperframes@0.8.181 remove-background "<input>" --output "<output.png>" --device cuda` (dùng cache tại `D:\cache`), sau đó kiểm tra lại ảnh đã tách nền bằng `read_file` xem có sạch viền, không mất chi tiết máy/camera trước khi đưa vào cảnh.
  + Dựng `boards/storyboard.html` và `STORYBOARD.md` (kèm xuất bộ ảnh chụp PNG/JPG qua Chromium để tôi xem được trực tiếp ngay) thể hiện bố cục từng cảnh cùng tông màu khuyến mãi đã chốt, rồi DỪNG LẠI chờ tôi duyệt Storyboard trước khi code các file scene animation.
- Bước 3 (Code Scenes, Kiểm tra HyperFrames Check, Nghiệm thu Snapshot & Mở Studio Preview trước khi Render):
  + Sau khi tôi duyệt Storyboard, code các cảnh khớp tỷ lệ video gốc (`data-fps="60"` nếu nguồn 60fps hoặc theo fps chuẩn), khai báo đầy đủ biến `data-composition-variables` (nhãn tiếng Việt) trên `index.html`.
  + Chạy `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm đạt chuẩn tương phản WCAG AA) và chạy `sync-text.mjs --variables` khớp 100%.
  + Chụp snapshot bằng `hyperframes snapshot` tại cả trạng thái chuyển động lẫn **điểm dừng cuối (settled frame)** của các cảnh Talking Head, cảnh sản phẩm tách nền và cảnh Full Motion để nghiệm thu trực quan (kiểm tra không che mặt, không vỡ dấu tiếng Việt, sạch viền sản phẩm tách nền).
  + Mở HyperFrames Studio Preview (kèm các ảnh chụp nghiệm thu) để tôi kiểm tra và chỉnh sửa, và CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG vào lại đúng thư mục chứa file video/voice đầu vào được đưa ở đầu prompt (tuyệt đối không nhân bản, không giữ bản sao trong `renders/` hay copy đi đâu khác) sau khi tôi xác nhận đồng ý xuất.

2. ĐỊNH HƯỚNG TÔNG MÀU CHỦ ĐẠO TỪ ASSET KHUYẾN MÃI:
- KHÔNG dùng mặc định cứng bộ màu của mẫu cũ nếu chương trình khuyến mãi có bộ nhận diện riêng: lấy màu nền, màu chủ đạo và màu nhấn từ các banner/KV/ảnh trong thư mục `"F:\duong-dan\assets-khuyen-mai\"` ghi vào `frame.md` của dự án để toàn bộ thẻ thông tin, bảng giá sale, viền khung, badge giảm giá, vector SVG và hiệu ứng motion đều đồng bộ 100% tinh thần chiến dịch. *(Giao diện Giáng Sinh `creative-mode-noel` chỉ là **tuỳ chọn riêng**, CHỈ bật khi tôi yêu cầu rõ chủ đề Noel/Giáng Sinh — tuyệt đối không tự gắn mặc định).*
- Giữ ngôn ngữ tạo hình phẳng, sắc nét, tương phản chữ/nền đạt chuẩn WCAG AA (`>= 4.5:1` cho chữ nhỏ, `>= 3.0:1` cho chữ lớn); không dùng blur hay gradient loang lổ làm đục chữ giá khuyến mãi.

3. BỐ CỤC 3 PHẦN: INTRO/OUTRO TALKING HEAD & THÂN VOICE-OFF (`TẦNG 1 SẠCH` VS `TẦNG 2 FULL MOTION HYBRID 2.5D`):
- Phần Intro & Outro (Dạng Talking Head):
  + Giữ nguyên người nói làm trung tâm. Chỉ chèn các motion **tinh tế, vừa đủ, nhịp nhàng** ở vùng trống hai bên hoặc góc dưới phù hợp (VD: pill tên chương trình, thời gian áp dụng, badge ưu đãi nổi bật, mũi tên/nhãn ngắn hoặc thẻ sản phẩm mini tách nền bay nhẹ ở cạnh bên).
  + TUYỆT ĐỐI KHÔNG che mặt người nói, không che vùng mắt/miệng/tay thao tác và KHÔNG nhồi quá nhiều thẻ/icon chuyển động gây rối mắt.
- Phần Thân (Dạng Voice-Off — Phân tầng 3 lớp xử lý):
  + Lớp A (Tầng 1 sạch) — Phân đoạn ĐÃ CÓ asset/hình ảnh/video/báo chí trong thư mục: Ưu tiên hiển thị to rõ asset đó làm trung tâm; đóng khung bo cong nhẹ 4 góc kích thước lớn (chiếm `65%–82%` khung hình, giữ nguyên chủ thể không crop quá sâu), tối giản tối đa `1–2` badge/nhãn gọn không gây rối mắt. Nếu asset là **banner/bài báo/ảnh chụp chữ ngang**, bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè sticker/nhãn xoay lên chữ chính** (thanh tóm tắt đặt tách riêng bên dưới ảnh), đồng thời **BẮT BUỘC quét vệt tô vàng highlight dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` trái→phải theo voice)** lên đúng dòng tiêu đề hoặc đoạn nội dung/con số ưu đãi được nhắc đến (đo toạ độ chuẩn bằng `read_file` và kiểm chứng trên snapshot).
  + Lớp B (Tầng 2 — Full 100% Motion `Sân khấu 2.5D 5 Tầng + 2.5D Cel-Shaded + 24+ Mô-đun Tương Tác`) — Phân đoạn KHÔNG CÓ sẵn asset minh hoạ: Tự động dựng đại cảnh `100% Full Motion` bằng code (`HTML + Inline SVG + CSS + GSAP`) trên nền tông màu chủ đạo của chiến dịch (**cấm vẽ thô kiểu MS-Paint**, **tối giản chữ `max 6–12` từ/cảnh, `0` bullet list, hình chiếm `70%–80%`, khoảng thở `35%–45%`**): chọn cơ chế từ `60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`) + `2–4` ẩn dụ/mô-đun mới theo chủ đề kết hợp **Rigged SVG** (`svgOrigin: "cx cy"` / FK `"0 0"`) và **bản vẽ minh hoạ 2.5D Cel-Shaded tách nền (`image-generator` nền `#FFFFFF` 0 chữ → `scripts/extract-cm-illustrations.py` + `illos_qa.png` hoặc `remove-background --device cuda`)** rồi gắn **Sân khấu 5 tầng + `8` Living Idles + `7` Camera 2.5D (`0%` CSS blur) + `24+` mô-đun SVG động chồng lớp tương tác** (búa đấu giá xé mác giá, hộp quà mở/bẫy, phễu ưu đãi, đồng hồ đếm ngược/Odometer nhảy giá sale, bục podium Top Deal, đèn LED/tia quét, bảng giá gốc vs sau voucher...) — tuyệt đối không làm cảnh tĩnh nhàm chán.
  + Lớp C (Sản phẩm tách nền PNG — `Living Idle + Camera 2.5D + SVG Tương Tác`) — Phân đoạn nhắc tới ĐIỆN THOẠI HOẶC SẢN PHẨM CỤ THỂ (dù thư mục asset chưa có sẵn): Bắt buộc tìm tải ảnh sản phẩm đúng model/màu sắc, tách nền trong suốt PNG (`remove-background`), rồi dựng cảnh motion riêng cho sản phẩm đó với **Living Idle + Camera 2.5D nhẹ + mô-đun SVG tương tác bay** quanh máy tách nền (ánh sáng quét/badge nổi bật thông số cấu hình chính, thẻ gạch bỏ giá niêm yết → bật số giá khuyến mãi/trả góp 0%/quà tặng đi kèm).

4. NGUYÊN TẮC BO GÓC NHẸ, CHỐNG LỆCH VOICE, SAFE ZONE & KHUNG HÌNH SẠCH:
- Quy tắc bo cong 4 góc nhẹ: Toàn bộ khung đóng cửa sổ video/asset, khung motion lớn, khung thẻ thông số/giá sale, badge và thanh tiến độ BẮT BUỘC bo cong 4 góc nhẹ (`border-radius: 16px–24px` cho khung lớn/khung media; `12px–16px` cho thẻ nhỏ/badge; `999px` cho thẻ pill) — TUYỆT ĐỐI KHÔNG dùng khung góc vuông nhọn `0px`.
- Đồng bộ chặt với Voice (Cấm front-loading): Dựa trên word/phrase timestamp, mọi thẻ giá, sản phẩm tách nền, quà tặng hay đường SVG chỉ xuất hiện đúng lúc hoặc ngay sau khi voice đọc tới ý đó (`t >= start_of_phrase + 0.05s`).
- CẤM chữ metadata/ghi chú edit dư thừa trên khung hình (như `SHOT #`, `ARCHIVE`, `ASSET 01`, `FULL MOTION`, `TALK HEAD`); 100% chữ hiển thị chỉ dành cho khán giả.
- Nếu video đầu vào là khung dọc `9:16` (`1080×1920`), tự động áp dụng nghiêm ngặt **TikTok / Shorts Safe Zone** theo ảnh `"F:\App nha lam\motion-video-demo\assets\TikTok+Safe+Zone.png"` (`Top y >= 160px`, `Bottom y <= 1440px`, `Left x >= 120px`; nửa trên `y: 160..840` rộng `x <= 960px`; nửa dưới `y: 840..1440` rộng `x <= 760px`).

5. QUY CHUẨN KỸ THUẬT HYPERFRAMES, TIẾNG VIỆT, `svgOrigin` & SFX:
- Tiếng Việt chuẩn dấu & Không Emoji: Nhúng `@font-face` `Be Vietnam Pro` (`600–900`) và `JetBrains Mono` ngay **trong `<template><style>` của từng sub-composition** (và `index.html`) đồng bộ cho cả HTML lẫn mọi `<text>`/`<div>` bên trong `<svg>`, dùng `line-height: 1.14–1.20` và đủ `padding-top` để không cắt dấu mũ chữ in hoa; **cấm dùng mọi Unicode emoji** (`🎄`, `⚡`, `✓`, `🇻🇳`...) — luôn vẽ biểu tượng bằng inline `<svg>`.
- Gom SVG & Tâm xoay chuẩn (`svgOrigin`): Khi animate hình + chữ nhãn (như thẻ giá trên sản phẩm, tem sale, nút CTA), phải **gom cả khối hình và chữ vào cùng 1 thẻ `<g id="...">`** hoặc container chung để không bị trôi lệch. Mọi chi tiết SVG tự xoay vẽ trực tiếp quanh tâm gốc `(cx, cy)` (tách `translate` ra thẻ `<g>` bọc ngoài) và truyền rõ `svgOrigin: "cx cy"` vào tween GSAP để chống `rotation_pivot_drift`.
- Mỗi cảnh có đúng 1 timeline GSAP `paused: true` đăng ký vào `window.__timelines`; không vẽ `.cm-topbar` / `.cm-footer`; không đặt `transform` trong CSS trên phần tử có GSAP `tl.to()`; không dùng `filter: blur(...)` trên layer chính; gắn `data-layout-allow-overlap` / `data-layout-allow-occlusion` (và `data-layout-allow-overflow` cho container camera zoom/pan + `data-hf-media-start-basis="local"` nếu `<video>` con có `data-start > 0`).
- Âm thanh SFX tinh gọn đúng nhịp chuyển động (không chèn dày đặc đoạn Talking Head hay B-roll tĩnh): cắt khoảng lặng đầu dưới `-38dB` (`4ms` fade-in), phân cấp âm lượng mềm `0.07–0.24` so với `1.0` của voice (`thump` ~`0.07`, `whoosh-short` ~`0.08–0.09`, `click-soft`/`pop` ~`0.16`, `chime`/`ping` chốt giá sale ~`0.22–0.24`).
- Toàn bộ cache/temp/model tách nền/frame extract lưu tại `D:\cache` (`TEMP`, `TMP`, `HF_HOME`, `U2NET_HOME`, `Whisper`, `HYPERFRAMES_EXTRACT_CACHE_DIR`), tuyệt đối không dùng ổ `C:`.

6. QUY CHUẨN RENDER TẬN DỤNG TỐI ĐA PHẦN CỨNG & CHỈ XUẤT DUY NHẤT 1 FILE FINAL:
- Chuẩn bị trước render: Chạy `sync-text.mjs --variables` khớp 100%, tạm đóng toàn bộ `hyperframes preview` đang mở để dồn 100% GPU (RTX NVENC), CPU đa luồng và RAM cho render.
- Lệnh render tăng tốc phần cứng tối đa: Truyền đầy đủ cờ `--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"` (hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn; thêm `--quality delivery` và `$env:HF_SEGMENTED_CAPTURE = "true"` + `--resume` nếu video dài; chỉ lùi về `--experimental-fast-capture=false --resume` nếu cảnh nền tối gặp `suspect small frame`). Khi cắt/re-encode video minh hoạ đầu vào bằng FFmpeg, ưu tiên GPU NVENC (`-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart`, fallback `libx264 -threads 0`).
- Xuất DUY NHẤT 1 file MP4 vào đúng thư mục chứa file video đầu vào: Truyền thẳng `--output "<thu-muc-chua-video-goc>\<ten-video-khuyen-mai-final>.mp4"` — TUYỆT ĐỐI KHÔNG xuất thêm bản sao vào `renders/` hay copy sang bất kỳ nơi nào khác (chỉ khi file video gốc nằm ngay gốc ổ đĩa như `F:\` gặp lỗi Windows `EPERM: mkdir`, mới render tạm vào `D:\cache\hf-out\<ten>.mp4` rồi dùng `Move-Item` — KHÔNG `Copy-Item` — chuyển về thư mục đó và xoá tạm). Kiểm chứng file thành phẩm bằng `ffprobe` + contact sheet `ffmpeg` tại `D:\cache` trước khi bàn giao.
- Nếu đầu ra là bản YouTube ngang `16:9`: sau khi nghiệm thu thành phẩm, chạy thêm skill `.agents/skills/youtube-seo-metadata/SKILL.md` trên transcript timeline cuối để xuất `<ten-video-khuyen-mai-final>.youtube-seo.json` ngay cạnh file MP4 *(không áp dụng nếu là `9:16`)*.
```

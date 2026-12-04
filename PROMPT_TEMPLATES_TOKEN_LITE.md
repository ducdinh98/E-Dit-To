# Bộ 5 Mẫu Câu Phiên Bản Tiết Kiệm Token (`TOKEN-LITE EDITION`)

> Bộ mẫu này sử dụng thư mục `token-lite/` (gồm sổ tay nén `PLAYBOOK_LITE.md`, thư viện dùng chung `creative-mode.css` + `cm-helpers.js`, và 2 script tự động `prep-video.mjs` + `proof-sheet.mjs`) để **giảm 50%–65% lượng token** tiêu thụ mà vẫn giữ đầy đủ **quy trình duyệt 3 bước (Brief → Storyboard → Studio Preview → Render Final)**, **bo cong nhẹ 4 góc toàn bộ khung**, **tận dụng tối đa phần cứng khi render** và **chỉ xuất duy nhất 1 file video final vào đúng thư mục của file voice/video đầu vào**.

---

## MẪU 1 (TOKEN-LITE): Video có A-Roll (Talking Head ngồi nói) + B-Roll sản phẩm (`16:9`)

```text
Hãy dựng motion cho video "F:\duong-dan-video.mp4" theo quy trình tiết kiệm token (TOKEN-LITE — chỉ đọc duy nhất file "token-lite/PLAYBOOK_LITE.md"):
1. Quy trình duyệt 3 bước bắt buộc (CẤM tự ý nhảy cóc render thẳng MP4):
   - Bước 1 (Duyệt Brief): Chạy `node token-lite/scripts/prep-video.mjs "F:\duong-dan-video.mp4" "ten-du-an-lite"` + bóc băng lời thoại ra D:\cache, lập bảng Brief phân cảnh chi tiết rồi DỪNG LẠI trình bày cho tôi xác nhận trước khi tạo BRIEF.md.
   - Bước 2 (Duyệt Storyboard): Sau khi tôi duyệt Brief, dựng `boards/storyboard.html` và `STORYBOARD.md`, mở/chụp cho tôi xem và DỪNG LẠI chờ tôi duyệt Storyboard trước khi code các file scene.
   - Bước 3 (Code, Check, Studio Preview & Chờ lệnh Render): Code xong các cảnh (nhúng `@font-face` `Be Vietnam Pro` trong `<template><style>` từng sub-composition, cấm Unicode emoji, vẽ tâm xoay `svgOrigin: "cx cy"`), khai báo `data-composition-variables`, chạy `npx --yes hyperframes@0.8.181 check` (0 lỗi), chạy `sync-text.mjs --variables`, ghép 1 ảnh nghiệm thu `node token-lite/scripts/proof-sheet.mjs` + mở Studio Preview; khi tôi đồng ý xuất thì đóng Studio Preview và CHỈ RENDER DUY NHẤT 1 FILE MP4 vào đúng thư mục chứa file video/voice đầu vào bằng tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn — không giữ bản sao trong `renders/` hay copy đi đâu khác; nếu đầu vào ở gốc ổ đĩa bị `EPERM`, xuất tạm vào `D:\cache\hf-out\` rồi `Move-Item` về và xoá tạm; ưu tiên `h264_nvenc` nếu re-encode B-roll).
2. Chia tỉ lệ A-Roll (Talking Head) & B-Roll (Phân tầng 2 loại cảnh):
   - Đoạn A-Roll: Lúc giữ cảnh người nói + chèn tối đa `1–2` thẻ/vector gọn ở 2 cánh (`.cm-rail-left` / `.cm-rail-right`, không che mặt/sản phẩm/nhãn góc dưới trái); lúc phân tích sâu/so sánh/kết luận thì thay hoàn toàn bằng đại cảnh **Tầng 2 (`Full 100% Motion Hybrid 2.5D + Rigged SVG`)** trên nền kem mặc định `#EFE9D9` (`creative-mode-noel` chỉ là tuỳ chọn khi yêu cầu riêng; cảnh kết nền xanh `#136636`).
   - Đoạn B-Roll & Báo chí (**Tầng 1 sạch**): Giữ nguyên cảnh B-roll lớn (`65%–82%`), chỉ chèn tối đa `1–2` thẻ gọn ở 2 bên, không crop mất người/sản phẩm; riêng báo chí/tweet chữ ngang bắt buộc `object-fit: contain` cấm cắt chữ & cấm đè sticker/video (footer đặt dưới ảnh); đoạn Pass-through đặt thẳng trên `index.html`.
3. Đồ hoạ & Bo cong 4 góc nhẹ: Dùng sẵn `assets/creative-mode.css` và `assets/cm-helpers.js`; toàn bộ khung motion, khung video và khung text làm bo cong 4 góc nhẹ (`16px–24px` cho khung lớn/video, `12px–16px` cho thẻ nhỏ, không dùng góc vuông `0px`); chọn cơ chế trong 28 Nhóm Ẩn Dụ Thị Giác của `PLAYBOOK_LITE.md` khớp từng giây lời thoại.
```

---

## MẪU 2 (TOKEN-LITE): Video có A-Roll (Tay cầm sản phẩm nói liên tục, không có mặt) + B-Roll (`16:9`)

```text
Hãy dựng motion cho video "F:\duong-dan-video.mp4" theo quy trình tiết kiệm token (TOKEN-LITE — chỉ đọc duy nhất file "token-lite/PLAYBOOK_LITE.md"):
1. Quy trình duyệt 3 bước bắt buộc (CẤM tự ý nhảy cóc render thẳng MP4):
   - Bước 1 (Duyệt Brief): Chạy `node token-lite/scripts/prep-video.mjs "F:\duong-dan-video.mp4" "ten-du-an-lite"` + bóc băng lời thoại ra D:\cache, lập bảng Brief phân cảnh chi tiết rồi DỪNG LẠI trình bày cho tôi xác nhận trước khi tạo BRIEF.md.
   - Bước 2 (Duyệt Storyboard): Sau khi tôi duyệt Brief, dựng `boards/storyboard.html` và `STORYBOARD.md`, mở/chụp cho tôi xem và DỪNG LẠI chờ tôi duyệt Storyboard trước khi code các file scene.
   - Bước 3 (Code, Check, Studio Preview & Chờ lệnh Render): Code xong các cảnh (nhúng `@font-face` `Be Vietnam Pro` trong `<template><style>` từng sub-composition, cấm Unicode emoji, vẽ tâm xoay `svgOrigin: "cx cy"`), khai báo `data-composition-variables`, chạy `npx --yes hyperframes@0.8.181 check` (0 lỗi), chạy `sync-text.mjs --variables`, ghép 1 ảnh nghiệm thu `node token-lite/scripts/proof-sheet.mjs` + mở Studio Preview; khi tôi đồng ý xuất thì đóng Studio Preview và CHỈ RENDER DUY NHẤT 1 FILE MP4 vào đúng thư mục chứa file video/voice đầu vào bằng tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn — không giữ bản sao trong `renders/` hay copy đi đâu khác; nếu đầu vào ở gốc ổ đĩa bị `EPERM`, xuất tạm vào `D:\cache\hf-out\` rồi `Move-Item` về và xoá tạm; ưu tiên `h264_nvenc` nếu re-encode B-roll).
2. Chia tỉ lệ A-Roll (Tay cầm sản phẩm) & B-Roll (Phân tầng 2 loại cảnh):
   - Đoạn A-Roll: Lúc giữ cảnh 2 bàn tay cầm máy ở giữa + chèn tối đa `1–2` thẻ/vector gọn ở 2 bên (`.cm-rail-left` / `.cm-rail-right`, không che bàn tay/máy ở giữa và nhãn góc dưới trái); lúc phân tích cơ chế phần cứng, bài toán rớt giá, đối đầu đối thủ hoặc tổng kết thì thay hoàn toàn bằng đại cảnh **Tầng 2 (`Full 100% Motion Hybrid 2.5D + Rigged SVG`)** trên nền kem mặc định `#EFE9D9` (`creative-mode-noel` chỉ là tuỳ chọn khi yêu cầu riêng; cảnh kết nền xanh `#136636`).
   - Đoạn B-Roll & Báo chí (**Tầng 1 sạch**): Giữ nguyên cảnh B-roll lớn (`65%–82%`), chỉ chèn tối đa `1–2` thẻ thông số gọn ở 2 bên, không crop mất tay/sản phẩm; riêng báo chí/ảnh màn hình chữ ngang bắt buộc `object-fit: contain` cấm cắt chữ & cấm đè layer; đoạn Pass-through đặt thẳng trên `index.html`.
3. Đồ hoạ & Bo cong 4 góc nhẹ: Dùng sẵn `assets/creative-mode.css` và `assets/cm-helpers.js`; toàn bộ khung motion, khung video và khung text làm bo cong 4 góc nhẹ (`16px–24px` cho khung lớn/video, `12px–16px` cho thẻ nhỏ, không dùng góc vuông `0px`); chọn cơ chế trong 28 Nhóm Ẩn Dụ Thị Giác của `PLAYBOOK_LITE.md` khớp từng giây lời thoại.
```

---

## MẪU 3 (TOKEN-LITE): Video thuần 100% Voice-Off (Chỉ có B-Roll xen kẽ khoảng trống — Khung ngang `16:9`)

```text
Hãy dựng motion cho video thuần 100% voice-off "F:\duong-dan-video.mp4" theo quy trình tiết kiệm token (TOKEN-LITE — chỉ đọc duy nhất file "token-lite/PLAYBOOK_LITE.md"):
1. Quy trình duyệt 3 bước bắt buộc (CẤM tự ý nhảy cóc render thẳng MP4):
   - Bước 1 (Duyệt Brief): Chạy `node token-lite/scripts/prep-video.mjs "F:\duong-dan-video.mp4" "ten-du-an-lite"` + bóc băng lời thoại ra D:\cache, lập bảng Brief phân cảnh chi tiết (cảnh nào Full Motion, cảnh nào B-roll Cách A hay Cách B đóng khung) rồi DỪNG LẠI trình bày cho tôi xác nhận trước khi tạo BRIEF.md.
   - Bước 2 (Duyệt Storyboard): Sau khi tôi duyệt Brief, dựng `boards/storyboard.html` và `STORYBOARD.md`, mở/chụp cho tôi xem và DỪNG LẠI chờ tôi duyệt Storyboard trước khi code các file scene.
   - Bước 3 (Code, Check, Studio Preview & Chờ lệnh Render): Code xong các cảnh (nhúng `@font-face` `Be Vietnam Pro` trong `<template><style>` từng sub-composition, cấm Unicode emoji, vẽ tâm xoay `svgOrigin: "cx cy"`), khai báo `data-composition-variables`, chạy `npx --yes hyperframes@0.8.181 check` (0 lỗi), chạy `sync-text.mjs --variables`, ghép 1 ảnh nghiệm thu `node token-lite/scripts/proof-sheet.mjs` + mở Studio Preview; khi tôi đồng ý xuất thì đóng Studio Preview và CHỈ RENDER DUY NHẤT 1 FILE MP4 vào đúng thư mục chứa file video/voice đầu vào bằng tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn — không giữ bản sao trong `renders/` hay copy đi đâu khác; nếu đầu vào ở gốc ổ đĩa bị `EPERM`, xuất tạm vào `D:\cache\hf-out\` rồi `Move-Item` về và xoá tạm; ưu tiên `h264_nvenc` nếu re-encode B-roll).
2. Bố cục Phân tầng Cảnh KHÔNG có B-Roll & Cảnh CÓ B-Roll (Chống crop mất người/sản phẩm/chữ):
   - Tầng 2 — Đoạn KHÔNG có B-Roll (`Full 100% Motion Hybrid 2.5D + Rigged SVG`): Dựng đại cảnh trên nền kem mặc định `#EFE9D9` (`creative-mode-noel` chỉ là tuỳ chọn khi yêu cầu riêng; cảnh kết nền xanh `#136636`), sơ đồ/Rigged SVG + Living Idle PNG + Camera 2.5D chiếm `50%–65%` khung hình.
   - Tầng 1 — Đoạn CÓ B-Roll & Báo chí (Ưu tiên to sạch): Cách A giữ B-roll tràn viền + tối đa `1–2` thẻ gọn ở góc ngoài; Cách B đóng khung lớn bo góc nhẹ `.cm-broll-window` (`65%–82%` khung hình, không crop mất người/sản phẩm). Báo chí/tweet chữ ngang bắt buộc `object-fit: contain`, cấm cắt chữ hai mép & cấm đè sticker/video (footer đặt dưới ảnh).
3. Đồ hoạ & Bo cong 4 góc nhẹ: Dùng sẵn `assets/creative-mode.css` và `assets/cm-helpers.js`; toàn bộ khung motion, khung video và khung text làm bo cong 4 góc nhẹ (`16px–24px` cho khung lớn/video, `12px–16px` cho thẻ nhỏ, không dùng góc vuông `0px`); chọn cơ chế trong 28 Nhóm Ẩn Dụ Thị Giác của `PLAYBOOK_LITE.md` khớp từng giây lời thoại.
```

---

## MẪU 4 (TOKEN-LITE): Video Dọc `9:16` (`1080×1920`) cho YouTube Shorts & TikTok — Thuần 100% Voice-Off + B-Roll

```text
Hãy dựng motion cho video dọc 9:16 (1080x1920, dùng cho YouTube Shorts và TikTok) thuần 100% voice-off "F:\duong-dan-video.mp4" theo quy trình tiết kiệm token (TOKEN-LITE — chỉ đọc duy nhất file "token-lite/PLAYBOOK_LITE.md" và ảnh "F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png"):
1. Quy trình duyệt 3 bước bắt buộc (CẤM tự ý nhảy cóc render thẳng MP4):
   - Bước 1 (Duyệt Brief): Chạy `node token-lite/scripts/prep-video.mjs "F:\duong-dan-video.mp4" "ten-du-an-lite"` + bóc băng lời thoại ra D:\cache, lập bảng Brief phân cảnh chi tiết rồi DỪNG LẠI trình bày cho tôi xác nhận trước khi tạo BRIEF.md.
   - Bước 2 (Duyệt Storyboard): Sau khi tôi duyệt Brief, dựng `boards/storyboard.html` và `STORYBOARD.md` (khung 1080x1920 chuẩn TikTok Safe Zone), mở/chụp cho tôi xem và DỪNG LẠI chờ tôi duyệt Storyboard trước khi code các file scene.
   - Bước 3 (Code, Check, Studio Preview & Chờ lệnh Render): Code xong các cảnh (nhúng `@font-face` `Be Vietnam Pro` trong `<template><style>` từng sub-composition, cấm Unicode emoji, vẽ tâm xoay `svgOrigin: "cx cy"`), khai báo `data-composition-variables`, chạy `npx --yes hyperframes@0.8.181 check` (0 lỗi), chạy `sync-text.mjs --variables`, ghép 1 ảnh nghiệm thu `node token-lite/scripts/proof-sheet.mjs` + mở Studio Preview; khi tôi đồng ý xuất thì đóng Studio Preview và CHỈ RENDER DUY NHẤT 1 FILE MP4 vào đúng thư mục chứa file video/voice đầu vào bằng tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn — không giữ bản sao trong `renders/` hay copy đi đâu khác; nếu đầu vào ở gốc ổ đĩa bị `EPERM`, xuất tạm vào `D:\cache\hf-out\` rồi `Move-Item` về và xoá tạm; ưu tiên `h264_nvenc` nếu re-encode B-roll).
2. Tuân thủ tuyệt đối TikTok & Shorts Safe Zone (1080x1920):
   - Top >= 160px; Bottom <= 1440px (cách đáy 480px); Left >= 120px; Right nửa trên (y: 160..840px) <= 960px (cách phải 120px), Right nửa dưới (y: 840..1440px) <= 760px (cách phải 320px tránh cột nút Tim/Comment/Share cao 1080px).
3. Bố cục Phân tầng B-Roll & Bo cong 4 góc nhẹ (Chống crop mất người/sản phẩm/chữ):
   - Tầng 2 — Đoạn KHÔNG có B-Roll (`Full 100% Motion Hybrid 2.5D + Rigged SVG`): Đại cảnh trên nền kem mặc định `#EFE9D9` (`creative-mode-noel` chỉ là tuỳ chọn khi yêu cầu riêng; cảnh kết nền xanh `#136636`) nằm gọn trong Safe Zone.
   - Tầng 1 — Đoạn CÓ B-Roll & Báo chí: Cách A giữ B-roll tràn viền + tối đa `1–2` thẻ gọn trong Safe Zone; Cách B đóng khung bo góc nhẹ `.cm-broll-window` (tuyệt đối không crop mất người/bàn tay/sản phẩm); báo chí/tweet chữ ngang dùng khung rộng `~90%–95%` với `object-fit: contain` (không cắt chữ, không đè sticker).
   - Toàn bộ khung motion, khung video và khung text làm bo cong 4 góc nhẹ (`16px–24px` cho khung lớn/video, `12px–16px` cho thẻ nhỏ, không dùng góc vuông `0px`); dùng sẵn `assets/creative-mode.css` và `assets/cm-helpers.js`.
```

---

## MẪU 5 (TOKEN-LITE): Video Documentary YouTube `16:9` (`1920×1080`) — Từ File Kịch Bản Docs + File Voice → Bảng B-Roll → Dựng Motion Video

```text
Hãy thực hiện dự án video Documentary YouTube 16:9 (1920x1080) từ file kịch bản "F:\duong-dan-kich-ban.docx" và file thu âm giọng đọc "F:\duong-dan-voice.mp3" theo quy trình tiết kiệm token (TOKEN-LITE — chỉ đọc duy nhất file "token-lite/PLAYBOOK_LITE.md"):
1. Nguyên tắc cốt lõi về Voice & Tư liệu Documentary:
   - Lấy VOICE THỰC TẾ làm chuẩn: Không tự cắt lời, đổi thứ tự, tăng tốc, viết lại nội dung hay tạo giọng AI khi chưa được tôi đồng ý.
   - Phân biệt rõ `VOICE IN–OUT` (vị trí chèn hình trên timeline của tôi) và `SOURCE IN–OUT` (khoảng thời gian cắt lấy trong video nguồn). Mọi timecode/gợi ý ban đầu chỉ là đề xuất: phải nghe đối chiếu voice, xem trực tiếp đoạn nguồn và căn lại điểm cắt.
   - Ưu tiên tư liệu đúng nhân vật, sự kiện, địa điểm và thời kỳ (video bổ sung ưu tiên YouTube, ghi rõ link và `SOURCE IN–OUT`; nếu đề xuất nguồn tốt hơn phải nêu nguồn thay thế, lý do và shot bị ảnh hưởng).
   - Không bịa link, tiêu đề báo, số liệu hoặc cảnh quay. Phân biệt rõ: `Footage thật`, `Ảnh tư liệu`, `Mô hình 3D`, `Hình minh hoạ`. Nếu phát hiện thông tin sai hoặc voice khác kịch bản, báo đúng timecode `VOICE IN–OUT` và đề xuất cách xử lý để tôi quyết định (không âm thầm sửa chữ trên hình nhưng giữ lời đọc mâu thuẫn).
2. Giai đoạn 1 — Xuất bảng B-Roll (`B_ROLL_SHEET.md`) gồm 6 cột (`VOICE IN–OUT`, `Nội dung Voice & Cảnh báo lệch kịch bản`, `Bản chất tư liệu`, `Link đã xác minh & Nguồn thay thế`, `SOURCE IN–OUT trên video nguồn`, `Phương án Motion theo Mẫu 3`) và DỪNG LẠI chờ tôi duyệt trước khi tải video hay dựng cảnh.
3. Giai đoạn 2 — Tải/Cắt B-Roll & Áp dụng Quy trình Phân tầng Motion Video (Sau khi tôi duyệt bảng B-Roll):
   - Đi qua đúng 3 bước duyệt: (1) Tải/cắt B-Roll theo `SOURCE IN–OUT` (ưu tiên `h264_nvenc` keyframe đều) + chốt `BRIEF.md` → (2) Dựng `boards/storyboard.html` & `STORYBOARD.md` và DỪNG LẠI chờ duyệt Storyboard → (3) Code các cảnh (Tầng 2 không có B-roll dựng `100% Full Motion Hybrid 2.5D + Rigged SVG` + `Living Idle` PNG trên nền kem mặc định `#EFE9D9`, `creative-mode-noel` chỉ là tuỳ chọn riêng; Tầng 1 có B-roll/báo chí ưu tiên to sạch `65%–82%`, tối đa `1–2` pill gọn, báo chí chữ ngang bắt buộc `object-fit: contain` cấm cắt chữ & cấm đè sticker/video; toàn bộ khung bo cong nhẹ 4 góc `16px–24px` / `12px–16px`, không dùng góc vuông `0px`; nhúng `@font-face` `Be Vietnam Pro` trong `<template><style>`, cấm Unicode emoji, đặt tâm xoay `svgOrigin: "cx cy"`), chạy `npx --yes hyperframes@0.8.181 check` (0 lỗi), `sync-text.mjs --variables`, ghép 1 ảnh `proof-sheet.mjs` + mở Studio Preview; khi tôi đồng ý xuất thì đóng preview và CHỈ RENDER DUY NHẤT 1 FILE MP4 vào đúng thư mục chứa file voice đầu vào với tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --fps 60 --quality delivery --frames-cache-dir "D:\cache\hf-render-cache"`, hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn — tuyệt đối không nhân bản trong `renders/` hay copy sang nơi khác; chỉ nếu voice ở gốc ổ đĩa bị `EPERM` mới xuất tạm vào `D:\cache\hf-out\` rồi `Move-Item` về).
4. (Nếu được yêu cầu làm thêm phiên bản dọc 9:16 — 1080x1920 @ 60fps chuẩn TikTok/Reels/Shorts từ bản 16:9): Cắt đoạn kêu gọi ấn link sản phẩm & Outro; dùng lại trực tiếp voice, B-roll, SFX, `B_ROLL_SHEET.md` & `voice_words.json` qua NTFS Directory Junction `assets/` (cache ở `D:\cache`). B-roll gameplay/hành động crop full `9:16` (`object-fit: cover`, căn chủ thể); B-roll có chữ ngang (bài báo, tweet, DMCA, HUD) dùng nền mờ tĩnh + cửa sổ bo góc lớn rộng `~95%` (`object-fit: contain`); mỗi cảnh B-roll tối đa `1–2` nhãn ngắn (`2–6` từ), cấm nhãn kỹ thuật. Full Motion cấm lặp kiểu ô bo góc xếp dọc nối dây — mỗi cảnh dùng 1 ẩn dụ SVG riêng (không Unicode emoji, chuẩn dấu, không tràn chữ). Thêm `1` track phụ đề tiếng Việt sạch (`B_ROLL_SHEET.md` + `voice_words.json`, tối đa 2 dòng/lượt, `Be Vietnam Pro` đậm `~38px`, chữ trắng hộp đen mờ KHÔNG hiệu ứng, `bottom ~425px`, né lề phải `~164px`; giữ toàn bộ video/đồ hoạ phía trên vùng sub). Xuất bộ ảnh PNG Storyboard `9:16` duyệt trước → `hyperframes check` 0 lỗi & soát snapshot → dùng chung `--frames-cache-dir "D:\cache\hf-render-cache"` với bản `16:9` và chỉ xuất duy nhất `1` file MP4 vào thư mục voice gốc bằng tối đa phần cứng (`--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --fps 60 --quality delivery`).
```

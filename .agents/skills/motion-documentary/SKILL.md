---
name: motion-documentary
description: >-
  Dựng Video Documentary YouTube 16:9 (1920x1080 @ 60fps) & tuỳ chọn phiên bản dọc 9:16 TikTok/Reels/Shorts từ file Docs kịch bản và file Voice thu âm: đối chiếu voice thực tế cấp cụm từ, phân biệt VOICE IN-OUT vs SOURCE IN-OUT, tìm & xác minh nguồn YouTube/báo chí, xuất B_ROLL_SHEET.md duyệt trước, dựng Creative Mode 28 Nhóm Ẩn Dụ Thị Giác bo góc nhẹ, render 60fps phân đoạn bằng GPU và chỉ xuất duy nhất 1 file MP4 về thư mục voice gốc.
---

# Motion Documentary (`16:9 @ 60fps` & Tuỳ Chọn `9:16`) — Bản Độc Lập Đầy Đủ

> Đọc kỹ `FRAME.md` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) và `LESSONS_LEARNED.md` trong workspace (nếu có) để thực hiện đúng 100% quy trình 2 giai đoạn dưới đây.

## NGUYÊN TẮC CỐT LÕI VỀ VOICE & KIỂM CHỨNG TƯ LIỆU DOCUMENTARY (BẮT BUỘC TUÂN THỦ 100%)
- **Lấy VOICE THỰC TẾ làm chuẩn tuyệt đối:** Tuyệt đối KHÔNG tự ý cắt lời, đổi thứ tự câu, tăng/giảm tốc độ đọc, viết lại nội dung hay tạo giọng AI thay thế nếu chưa được người dùng đồng ý.
- **Phân biệt rõ 2 hệ Timecode:**
  - `VOICE IN–OUT`: Vị trí chèn hình trên timeline video của dự án (tính theo mốc giây thực tế của file voice).
  - `SOURCE IN–OUT`: Khoảng thời gian cần cắt lấy ở trong video nguồn (VD: lấy từ `01:12.0` đến `01:20.5` của video YouTube gốc).
- **Xác minh thực tế & Không bịa đặt:**
  - Timecode hoặc gợi ý ban đầu (nếu có) chỉ là đề xuất: bắt buộc phải nghe/bóc băng đối chiếu trực tiếp với file voice, kiểm tra trực tiếp đoạn video nguồn và căn lại điểm cắt chuẩn xác. Không mặc định mọi link, số liệu hoặc mô tả ban đầu đều đã được xác minh.
  - Ưu tiên tư liệu đúng nhân vật, đúng sự kiện, đúng địa điểm và đúng thời kỳ lịch sử. Video bổ sung ưu tiên nguồn YouTube, ghi rõ link và khoảng lấy `SOURCE IN–OUT`. Có thể đề xuất nguồn tốt hơn nhưng phải nêu rõ nguồn thay thế, lý do thay thế và shot nào bị ảnh hưởng.
  - **TUYỆT ĐỐI KHÔNG bịa link, không bịa tiêu đề báo, không bịa số liệu hoặc cảnh quay.**
  - Phân biệt và ghi nhãn rõ ràng bản chất tư liệu trong bảng B-Roll (**KHÔNG in lên khung hình video**): `Footage thật` / `Ảnh tư liệu` / `Mô hình 3D` / `Hình minh hoạ`.
  - Nếu phát hiện thông tin trong kịch bản sai lệch hoặc lời đọc trong file voice khác với văn bản kịch bản: phải báo cáo đúng mốc timecode `VOICE IN–OUT` và đề xuất phương án xử lý để người dùng quyết định. **TUYỆT ĐỐI KHÔNG âm thầm sửa chữ hiển thị trên hình trong khi vẫn giữ nguyên lời đọc gây mâu thuẫn giữa hình và tiếng.**

---

## GIAI ĐOẠN 1 — ĐỐI CHIẾU VOICE & KỊCH BẢN, TÌM NGUỒN VÀ XUẤT `B_ROLL_SHEET.md` DUYỆT TRƯỚC
1. **Đồng bộ Kịch bản & Timestamp Voice cấp cụm từ (`VOICE IN–OUT` & Word/Phrase Timestamps):**
   - Dùng `ffprobe` và Whisper (`D:\cache\whisper`) ở cấp word/phrase timestamp (`voice_words.json`) đối chiếu từng câu trong kịch bản với file voice thực tế, ghi nhận mọi chỗ đọc khác kịch bản (nếu có) và lưu mốc giây bắt đầu từng ý/từ khoá để đồng bộ motion ở Giai đoạn 2.
2. **Tìm kiếm & Xác minh nguồn B-Roll theo từng ý lời thoại:**
   - Thứ tự ưu tiên nguồn B-Roll: **ƯU TIÊN SỐ 1 LÀ VIDEO TRÊN YOUTUBE** (đúng nhân vật, sự kiện, địa điểm, thời kỳ); chỉ khi không có video phù hợp mới lấy Ảnh tư liệu độ phân giải cao hoặc Tiêu đề bài báo chính thống; đoạn giải thích cơ chế/số liệu trừu tượng đánh dấu là `100% Full Motion`.
   - Tạo `B_ROLL_SHEET.md` gồm đầy đủ **6 cột**:
     1. `STT & VOICE IN–OUT` (VD: `00:14.0 – 00:22.5`)
     2. `Nội dung Voice thực tế & Cảnh báo lệch kịch bản nếu có`
     3. `Phân loại bản chất tư liệu` (`Video YouTube - Footage thật` / `Video YouTube - Mô hình 3D` / `Ảnh tư liệu thật` / `Tiêu đề bài báo thật` / `Hình minh hoạ` / `100% Full Motion`)
     4. `Link nguồn đã xác minh & Tên video/bài báo` (+ phương án nguồn thay thế nếu có)
     5. `SOURCE IN–OUT trên Video YouTube nguồn` (`01:12.0 – 01:20.5` + mô tả khoảnh khắc hình ảnh)
     6. `Phương án kết hợp Motion theo Mẫu 3` (Cách A / Cách B / Evidence Clipping / `100% Full Motion` kèm tên nhóm trong 28 Nhóm Ẩn Dụ Thị Giác).
3. **ĐIỂM DỪNG DUYỆT BẢNG B-ROLL (BẮT BUỘC):** Sau khi xuất `B_ROLL_SHEET.md` kèm danh sách điểm lệch voice/kịch bản (nếu có), **DỪNG LẠI** trình bày cho người dùng kiểm tra và duyệt trước (tuyệt đối chưa tải video hàng loạt hay code cảnh khi chưa duyệt).

---

## GIAI ĐOẠN 2 — TẢI/CẮT B-ROLL & EDIT MOTION VIDEO `16:9 @ 60fps` (SAU KHI DUYỆT BẢNG B-ROLL)

### 1. Quy trình kiểm tra & duyệt 3 bước bắt buộc (CẤM nhảy cóc render thẳng MP4)
- **Bước 1 (Tải/cắt B-Roll chuẩn keyframe theo `SOURCE IN–OUT` & Chốt Brief):** Tải và cắt đúng đoạn YouTube theo `SOURCE IN–OUT` qua `D:\cache` vào `assets/broll/`. Re-encode chuẩn keyframe đều bằng GPU NVENC (`-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart`, fallback `libx264 -threads 0`) để xử lý nhanh và tránh `sparse keyframes` gây đơ seek khi render 60fps. Kiểm tra khung hình thực tế (không đưa nhãn/logo thừa hay đoạn lỗi) rồi chốt `BRIEF.md`.
- **Bước 2 (Dựng & Duyệt Storyboard trực quan — Xem được ngay):** Tạo `boards/storyboard.html` và `STORYBOARD.md`, ĐỒNG THỜI xuất kèm bộ ảnh chụp PNG/JPG qua Chromium để người dùng xem được trực tiếp ngay, rồi **DỪNG LẠI** chờ duyệt Storyboard trước khi code scenes.
- **Bước 3 (Code Scenes, Check, Snapshot & Mở Studio Preview):** Code các cảnh (`data-fps="60"`), khai báo đầy đủ `data-composition-variables` (nhãn tiếng Việt) trên `index.html`, chạy `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm WCAG AA), chạy `sync-text.mjs --variables`, chụp `hyperframes snapshot` cả trạng thái chuyển động lẫn **settled frame** (kiểm tra dấu tiếng Việt, đè chữ & logic chỉ hướng kim đồng hồ/mũi tên/biểu đồ/cực pin...), mở **HyperFrames Studio Preview**, và **CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG** vào lại đúng thư mục chứa file voice đầu vào sau khi người dùng xác nhận đồng ý xuất.

### 2. Bố cục phân tầng sạch & 28 Nhóm Ẩn Dụ Thị Giác
- **CẤM CHỮ METADATA / NHÃN EDIT DƯ THỪA TRÊN VIDEO:** Tuyệt đối KHÔNG in `SHOT #`, `SAMSUNG ARCHIVE` / `ARCHIVE`, `XÁC MINH TƯ LIỆU BÁO CHÍ`, `EVIDENCE`, `MINH HOẠ ĐỘNG`, `FULL MOTION`, `CÁCH A/B`. Mọi chữ trên màn hình 100% chỉ phục vụ khán giả.
- **Tầng 1 — Có B-Roll / Báo chí *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:** Cách A tràn màn hình hoặc Cách B đóng khung bo cong nhẹ `18px–24px` (`65%–82%` khung hình `16:9`), không crop mất chủ thể, tối đa `1–2` nhãn pill gọn ở góc ngoài (không nhồi motion rối mắt). Riêng **Báo chí / Trang web / Tweet chữ ngang** phải hiển thị nguyên khung (`object-fit: contain`), cấm cắt chữ hai mép, cấm đè sticker/video lên mặt báo, thanh tóm tắt đặt tách rời dưới ảnh; **BẮT BUỘC quét vệt tô vàng dạ quang (`#F5C518` chuẩn / `#F2B705` Noel, `mix-blend-mode: multiply`, `clipPath` trái→phải theo voice)** lên đúng dòng tiêu đề hoặc đoạn nội dung/con số được nhắc tới trong video (đo toạ độ chuẩn bằng `read_file` và kiểm chứng trên `hyperframes snapshot` settled frame).
- **Tầng 2 — Không có B-Roll (`100% Full Motion` — bung toàn lực `Hybrid 2.5D + Rigged SVG`):** Dựng đại cảnh trên nền mặc định `#EFE9D9` *(chỉ bật tuỳ chọn `creative-mode-noel` khi người dùng yêu cầu riêng Noel)* với `50%–65%` tạo hình SVG + **chủ động sinh bộ bản vẽ minh hoạ PNG tách nền (`image-generator` + `remove-background --device cuda` → `assets/illustrations/*.png`, kiểm tra sạch viền bằng `read_file`)** kết hợp **Rigged SVG** cho cảnh cơ học (máy ép, đồng hồ áp suất, bàn cân, bánh răng, chip, server), **Living Idle + Camera 2.5D + SVG động chồng lớp tương tác trực tiếp** (đèn LED nháy, đồng xu/tia lửa bay parabol, tia quét, khói) cho minh hoạ biểu tượng, và tùy chọn pha *Blueprint X-Ray Inset* / *Collage chỉ đỏ* / *3D Matte Three.js*; không lặp lại 1 kiểu ở 2 cảnh liên tiếp.

### 3. Đồng bộ Voice, Creative-Mode bo góc nhẹ, Kỹ thuật & SFX
- **ĐỒNG BỘ CHẶT VỚI VOICE (CẤM FRONT-LOADING):** Theo `voice_words.json`, từng hình minh hoạ/thẻ/biểu đồ/kim đồng hồ chỉ xuất hiện đúng lúc hoặc sau khi giọng đọc bắt đầu nói tới ý đó (`t >= start_of_phrase + 0.05s`), lần lượt theo câu nói.
- **LOGIC HÌNH HỌC, TÂM XOAY (`svgOrigin`) & NHÓM SVG:** Tính đúng góc quay/toạ độ ứng với con số trong lời thoại và **gom cả hình khối + chữ nhãn vào cùng 1 thẻ `<g id="...">`**; các bộ phận tự xoay vẽ quanh tâm gốc SVG `(cx, cy)` và truyền `svgOrigin: "cx cy"` để tránh `rotation_pivot_drift`.
- **Creative-Mode bo góc nhẹ & Tiếng Việt:** Mặc định nền `#EFE9D9`, viền `#0F0F0F` 4px–5px, tối đa `2–3` màu nhấn/cảnh (`#1F8A4C`, `#F06CA8`, `#E85A1F`, `#F5C518`), 1 bóng cứng `#E85A1F`, Squint Test `3–5×` (*chỉ chuyển `creative-mode-noel` khi được yêu cầu rõ*); bo cong 4 góc nhẹ `16px–24px` / `12px–16px` / `999px` (cấm `0px`). Nạp `@font-face` `Be Vietnam Pro` (`600–900`, `line-height: 1.14–1.20`) trong `<template><style>` cho CẢ HTML và SVG `<text>`/`<div>`; **cấm Unicode emoji**; đạt WCAG AA (`#136636`, `#B83B0B`).
- **GSAP & SFX:** Mỗi cảnh đúng `1` timeline `paused: true` đăng ký `window.__timelines`; không `.cm-topbar`/`.cm-footer`; không CSS `transform` trên phần tử `tl.to()`; không `filter: blur(...)`; `data-layout-allow-overlap` / `data-layout-allow-occlusion` + `data-hf-media-start-basis="local"` khi cần. SFX cắt khoảng lặng dưới `-38dB` (`4ms` fade-in), đúng nhịp motion, phân cấp âm lượng mềm `0.07–0.24` (`thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime/ping ~0.22–0.24`). Toàn bộ cache tại `D:\cache`.

### 4. Render 60fps tối đa phần cứng & Xuất duy nhất 1 file MP4
- Tạm đóng `hyperframes preview`, chạy `sync-text.mjs --variables`, render `--gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --fps 60 --quality delivery --frames-cache-dir "D:\cache\hf-render-cache"` (hạ `--workers 6` hoặc `auto` nếu máy ít RAM/VRAM; bật `$env:HF_SEGMENTED_CAPTURE = "true"` + `--resume` cho video > 5 phút; dùng chung `--frames-cache-dir` khi xuất song song `16:9` & `9:16`; chỉ lùi `--experimental-fast-capture=false --resume` nếu cảnh nền tối silhouette bị `suspect small frame`).
- Xuất thẳng **DUY NHẤT 1 file MP4** qua `--output "<thu-muc-chua-voice>\<ten-final>.mp4"` (chỉ `Move-Item` từ `D:\cache\hf-out\` nếu gốc ổ đĩa bị `EPERM`), kiểm chứng bằng `ffprobe` + contact sheet `ffmpeg`.

---

## TUỲ CHỌN PHIÊN BẢN DỌC `9:16` (`1080×1920 @ 60fps` CHUẨN TIKTOK / REELS / SHORTS TỪ BẢN `16:9`)
Nếu người dùng yêu cầu làm thêm bản dọc `9:16`:
- **Thời lượng mong muốn:** Cắt đoạn kêu gọi ấn vào link sản phẩm và cắt phần Outro.
1. **Tái sử dụng tài nguyên:** Dùng lại trực tiếp voice, B-roll đã cắt, SFX, `B_ROLL_SHEET.md` và `voice_words.json` từ dự án `16:9` (link / NTFS Directory Junction thư mục `assets/`, không tải lại từ đầu; cache đặt trong `D:\cache`).
2. **Video to, tối giản chữ:**
   - B-roll gameplay/hành động: crop full màn hình `9:16` (`object-fit: cover`, căn chủ thể).
   - B-roll có chữ ngang (bài báo, tweet, DMCA, HUD): nền mờ tĩnh + cửa sổ bo góc lớn rộng `~95%` (`object-fit: contain`) để không bị cắt mất chữ, **kèm tô vàng dạ quang quét mượt lên đúng dòng tiêu đề hoặc đoạn nội dung liên quan theo voice**.
   - Rút gọn chữ trên hình: bỏ tiêu đề/sub phụ rườm rà, mỗi cảnh B-roll tối đa `1–2` nhãn ngắn (`2–6` từ); cấm in nhãn kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`).
3. **Full Motion đa dạng:** Cấm lặp kiểu liệt kê các ô bo góc xếp dọc nối dây. Mỗi cảnh Full Motion phải dùng một ẩn dụ SVG riêng biệt từ 28 Nhóm Ẩn Dụ Thị Giác (bục xếp hạng, đồng hồ/tốc độ, bản mạch, chia đôi VS, radar, X-Ray, khung chat...), chỉ dùng SVG (không dùng emoji), đảm bảo không lỗi dấu và không tràn/lệch khung chữ.
4. **Phụ đề TikTok đơn giản, chuẩn Safe Zone:**
   - Bổ sung `1` track phụ đề tiếng Việt sạch chính tả (lấy từ `B_ROLL_SHEET.md`, đồng bộ theo `voice_words.json`), tối đa `2 dòng/lượt`.
   - Kiểu chữ đơn giản, dễ đọc, KHÔNG hiệu ứng (font `Be Vietnam Pro` đậm `~38px`, chữ trắng trên nền hộp đen mờ), đặt ở độ cao vừa phải né UI đáy và cột icon bên phải TikTok (`bottom ~425px`, né lề phải `~164px`); toàn bộ đồ hoạ/video chính giữ phía trên vùng sub để không bị đè.
5. **Quy trình duyệt & xuất file:** Dựng và xuất bộ ảnh PNG Storyboard `9:16` để duyệt trước khi code & render final → `npx --yes hyperframes@0.8.181 check` (`0` lỗi/cảnh báo) + soát snapshot & Studio Preview → chỉ xuất duy nhất `1` file MP4 cuối cùng vào đúng thư mục chứa file voice gốc bằng tối đa phần cứng.

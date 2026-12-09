---
name: motion-reedit-foreign
description: >-
  Dựng lại & lồng tiếng Việt video YouTube 16:9 (1920x1080 @ 60fps) từ 1 file video gốc nước ngoài duy nhất + kịch bản + voice tiếng Việt (kèm file .srt gốc tuỳ chọn): bóc băng song song Whisper cấp word-timestamp, xuất CUT_SHEET.md duyệt trước, giữ 100% footage từ 1 source gốc, bảo toàn tiếng gốc + Vietsub sạch cho đoạn [TRÍCH CLIP] (loudnorm), chỉ dựng Motion Creative Mode bo góc nhẹ ở Disclaimer & Outro, render 60fps SDR tối đa phần cứng và tuỳ chọn chuyển đổi bản dọc 9:16 TikTok/Reels/Shorts qua NTFS Junction + phụ đề Safe Zone.
---

# Motion Re-Edit Foreign (`16:9 @ 60fps` & Tuỳ Chọn `9:16`) — Bản Độc Lập Đầy Đủ

> Bắt buộc đọc kỹ `LESSONS_LEARNED.md` ở gốc workspace và `FRAME.md` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) trước khi thực hiện. Toàn bộ cache, model Whisper, file tạm và frame cache render đặt trong `D:\cache` (tuyệt đối không lưu tạm sang ổ `C:`).

---

## NGUYÊN TẮC CỐT LÕI (BẮT BUỘC TUÂN THỦ 100%)

1. **Lấy VOICE TIẾNG VIỆT THỰC TẾ làm chuẩn tuyệt đối:** Tuyệt đối KHÔNG tự ý cắt bỏ lời, đổi thứ tự câu, tăng/giảm tốc độ đọc, viết lại nội dung hay tạo giọng AI thay thế nếu chưa được người dùng đồng ý.
2. **Dùng `100%` footage từ FILE VIDEO GỐC CÓ SẴN — CẤM tải thêm B-Roll ngoài:** Toàn bộ hình ảnh nội dung chính phải cắt từ đúng `1` file video gốc được cung cấp. Tuyệt đối KHÔNG tìm kiếm hay tải thêm video YouTube, ảnh mạng hay bài báo ngoài.
3. **Xử lý đoạn trích tiếng gốc (`[TRÍCH CLIP ...]` / phỏng vấn / gameplay / reaction — nếu có trong kịch bản):**
   - Tách lát file voice tiếng Việt tại đúng các điểm ngắt tự nhiên và ghép xen kẽ âm thanh gốc trích từ video nguồn để tạo thành `1` file `assets/voice-master.wav` thống nhất.
   - Chuẩn hoá âm lượng các đoạn tiếng gốc bằng 2-pass `loudnorm` cân bằng với mức LUFS của voice tiếng Việt (`~ -13.0 LUFS` cho hội thoại/phỏng vấn; `~ -15.0 LUFS` cho cảnh hành động/hét lớn, kèm `15ms` fade biên tại mọi điểm nối để không click và không lẹm chữ).
   - Các đoạn giữ tiếng gốc ở bản `16:9` chỉ phủ **1 thanh Vietsub sạch ở vùng đáy an toàn** (`Be Vietnam Pro` 700–800, `28px @ 1080p`, nền đen mờ bo góc nhẹ `12px`, tối đa `2` dòng/nhịp, đủ che gọn sub gốc sát đáy nếu trùng), **KHÔNG phủ badge hay SFX**.
4. **Phạm vi dựng Motion nghiêm ngặt trên bản `16:9`:**
   - CHỈ dựng cảnh đồ hoạ động (`100% Full Motion`, phong cách `Creative Mode` bo cong nhẹ 4 góc) cho đúng `2` loại phân đoạn: **Disclaimer** (lưu ý / miễn trừ trách nhiệm / kêu gọi góp ý đính chính) và **Outro** (cảm ơn, đăng ký kênh, chào tạm biệt).
   - Toàn bộ phần nội dung chính còn lại của bản `16:9` phải giữ **video gốc toàn màn hình (`100% Full-Frame Source`)** sạch tuyệt đối: KHÔNG đóng khung Cách B, KHÔNG phủ hộp chữ/callout/badge đè lên video gốc, KHÔNG chèn SFX đè lên source.
5. **Phân biệt rõ 2 hệ Timecode & Không bịa đặt:**
   - `VOICE IN–OUT`: Vị trí chèn cảnh trên timeline tổng của video tiếng Việt.
   - `SOURCE IN–OUT`: Khoảng thời gian cắt lấy trong file video gốc (VD: `01:12.0 – 01:20.5`).
   - Nếu phát hiện lời đọc trong file voice khác kịch bản `.docx`, hoặc có đoạn thoại tiếng Việt không tìm thấy cảnh tương ứng trong video gốc: bắt buộc báo cáo rõ mốc `VOICE IN–OUT` và đề xuất phương án để người dùng quyết định.

---

## GIAI ĐOẠN 1 — BÓC BĂNG SONG SONG & DUYỆT `CUT_SHEET.md` (CỔNG DUYỆT 1)

1. **Kiểm tra & bóc băng song song cấp Word/Phrase:**
   - Dùng `ffprobe` kiểm tra thông số kỹ thuật (độ phân giải, fps, codec, màu SDR/HDR, thời lượng, loudness) của voice tiếng Việt và video gốc.
   - Dùng Whisper (`D:\cache\whisper`) bóc băng word/phrase timestamp cho cả **file voice tiếng Việt** và **audio của video gốc** (kết hợp file `.srt` gốc nếu có) để gióng hàng ngữ nghĩa chính xác. Trích xuất contact sheet từ video gốc vào `D:\cache` kiểm tra trực quan điểm cắt (không dùng `read_file` trực tiếp lên `.mp4`/`.wav`).
2. **Xuất `CUT_SHEET.md` trong thư mục dự án (`videos/<ten-du-an>/`):**
   - Nối khít `100%` thời lượng (`0` khoảng hở, `0` chồng lấn) gồm đầy đủ **6 cột**:
     1. `STT & VOICE IN–OUT` (kèm độ dài slot)
     2. `Nội dung Voice tiếng Việt / Vietsub trích đoạn & Cảnh báo lệch kịch bản`
     3. `Loại phân đoạn` (`Source Video Gốc (Full-Frame)` / `Source Video Gốc — Giữ Tiếng Gốc + Vietsub` / `100% Full Motion — Disclaimer` / `100% Full Motion — Outro`)
     4. `SOURCE IN–OUT trên Video Gốc` + mô tả khung hình thực tế đã xác minh qua contact sheet
     5. `Xử lý chênh lệch độ dài Source vs Voice` (`1.0x`, cắt gọn, nối cutaway liền kề trong video gốc, hoặc đổi tốc độ nhẹ tự nhiên `0.85x–1.15x` khi thật sự cần)
     6. `Ghi chú Hình ảnh / Thiết kế Motion & Mốc bật chữ theo Whisper`
3. **ĐIỂM DỪNG DUYỆT BẢNG CẮT DỰNG (BẮT BUỘC):** Trình bày `CUT_SHEET.md` và danh sách điểm lệch voice/kịch bản cần chốt để người dùng duyệt trước — tuyệt đối chưa cắt clip hàng loạt hay code cảnh khi chưa duyệt.

---

## GIAI ĐOẠN 2 — DỰNG & XUẤT BẢN NGANG `16:9` (`1920×1080 @ 60fps`) QUA 3 BƯỚC

1. **Bước 1 — Cắt Source chuẩn Keyframe, Dựng Master Audio & Chốt `BRIEF.md`:**
   - Cắt toàn bộ đoạn `SOURCE IN–OUT` vào `assets/broll/shot-XX.mp4` (`-an`, chuẩn màu SDR `yuv420p`, re-encode keyframe đều `-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart`, fallback `libx264 -r 30 -g 30 -keyint_min 30 -sc_threshold 0 -movflags +faststart`, hoặc `60` nếu nguồn 60fps) để seek mượt ở `60fps`.
   - Xuất lưới kiểm chứng `START / MID / END` cho toàn bộ clip đã cắt vào `D:\cache`, soi trực quan bằng `read_file` và cắt lại ngay mọi biên bị lẹm cảnh chuyển, menu, flash trắng hay khung đen. Kiểm tra chất lượng âm thanh tại mọi điểm nối giọng Việt ↔ tiếng gốc. Chốt `BRIEF.md`.
2. **Bước 2 — Dựng & Duyệt Storyboard `16:9` (CỔNG DUYỆT 2):**
   - Tạo `STORYBOARD.md`, `boards/storyboard.html` và xuất bộ ảnh PNG qua Chromium thể hiện toàn bộ mạch cắt dựng + thiết kế chi tiết `Disclaimer` & `Outro`.
   - **DỪNG LẠI** chờ người dùng duyệt Storyboard trước khi code scenes.
3. **Bước 3 — Code Scenes, `hyperframes check --strict`, Snapshot & Studio Preview (CỔNG DUYỆT 3):**
   - **Quy chuẩn `Disclaimer` & `Outro` (`Creative Mode` bo góc nhẹ):**
     - `Disclaimer`: Nền giấy kem `#EFE9D9`, viền mực `#0F0F0F` dày `4px–5px`, bóng đổ cứng lệch góc `#E85A1F` trên `1` khối tiêu điểm, bo cong nhẹ 4 góc (`18px–24px` khung lớn, `12px–16px` thẻ nhỏ, `999px` pill — cấm `0px`), đồ hoạ inline `<svg>` sắc nét chiếm `50%–65%` khung hình.
     - `Outro`: Nền xanh đậm `#136636`, chữ kem `#EFE9D9`, nút đăng ký kênh vàng `#F5C518` kèm icon SVG chuông/dấu đóng.
     - Khung hình sạch tuyệt đối: cấm in chữ metadata (`SHOT #`, `SOURCE`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`, `.cm-topbar`, `.cm-footer`), cấm Unicode emoji.
   - **Kỹ thuật HyperFrames & Tiếng Việt:**
     - Sub-composition `data-fps="60"`, đúng `1` GSAP timeline `paused: true` đăng ký `window.__timelines`, `svgOrigin: "cx cy"` cho mọi phần tử SVG tự xoay, không CSS `transform` xung đột `tl.to()`, không `filter: blur(...)` trên layer chính, gắn `data-layout-allow-overlap` / `data-layout-allow-occlusion` + `data-hf-media-start-basis="local"` khi cần.
     - Nhúng `@font-face Be Vietnam Pro` (`500–900`, `line-height: 1.14–1.20`) ngay trong `<template><style>` của từng sub-composition và `index.html`, đồng bộ cho cả HTML và SVG `<text>`, đảm bảo tương phản WCAG AA (`#136636`, `#B83B0B`). Các cụm chữ/SVG trong `Disclaimer` & `Outro` chỉ bật tại `t >= start + 0.05s` theo Whisper.
     - Khai báo đầy đủ `data-composition-variables` (nhãn tiếng Việt) trên `index.html`.
     - SFX chỉ chèn dịu (`0.07–0.24`, cắt khoảng lặng dưới `-38dB`, `4ms` fade-in) ở `Disclaimer` & `Outro`; gắn `preload="auto"` cho các thẻ `<audio>` SFX nhỏ (giữ `preload="metadata"` cho `voice-master.wav`) để không dính cảnh báo `clip_media_fit`.
   - Chạy `sync-text.mjs --variables` khớp 100%, chạy `npx --yes hyperframes@0.8.181 check --strict` đạt **0 lỗi / 0 cảnh báo**, chụp `hyperframes snapshot` cả giữa nhịp và `settled frame`, mở **HyperFrames Studio Preview** cho người dùng duyệt rồi mới render `16:9`.

---

## GIAI ĐOẠN 3 — TUỲ CHỌN PHIÊN BẢN DỌC `9:16` (`1080×1920 @ 60fps` TIKTOK / REELS / SHORTS)

Nếu người dùng bật tuỳ chọn làm thêm bản dọc `9:16` (`Có — Giữ full thời lượng` hoặc `Có — Cắt đoạn CTA & Outro`):
1. **Tái sử dụng tài nguyên `100%`:** Tạo dự án `videos/<ten-du-an>-9x16/` dùng NTFS Directory Junction nối `assets/` trực tiếp sang dự án `16:9` (dùng lại `voice-master.wav`, B-roll đã cắt, SFX, `CUT_SHEET.md` và word-timestamp Whisper — không tải hay cắt lại từ đầu; cache đặt tại `D:\cache`).
2. **Video to, tối giản chữ:**
   - B-roll gameplay / hành động / người nói: crop toàn màn hình `9:16` (`object-fit: cover`, căn bám chủ thể chính).
   - B-roll có chữ ngang (bài báo, tweet, sách, HUD, bản đồ, giao diện): dùng **nền mờ tĩnh** (trích từ khung tĩnh `stills/shot-XX.jpg`) + **cửa sổ bo góc lớn rộng `~95%`** (`object-fit: contain`) để không cắt mất chữ hai mép; dùng mặt nạ đáy gọn che sub game gốc nếu trùng.
   - Bỏ tiêu đề/sub phụ rườm rà: mỗi cảnh B-roll tối đa `1–2` nhãn ngắn (`2–6` từ), cấm nhãn kỹ thuật.
3. **Full Motion SVG riêng biệt cho trục dọc:** Thiết kế lại `Disclaimer` & `Outro` theo bố cục dọc với ẩn dụ SVG riêng biệt — cấm lặp kiểu các ô bo góc xếp dọc nối dây, cấm emoji, không lỗi dấu, không tràn khung và nằm hoàn toàn phía trên vùng phụ đề.
4. **1 Track phụ đề tiếng Việt TikTok đơn giản, chuẩn Safe Zone:**
   - Tạo `compositions/captions.html` từ chính tả sạch trong `CUT_SHEET.md` + Vietsub và đồng bộ word-timestamp Whisper, tối đa `2` dòng/lượt (`<= 64` ký tự), `0` chồng lấn.
   - Kiểu chữ đơn giản, dễ đọc, KHÔNG hiệu ứng: font `Be Vietnam Pro` đậm `~38px`, chữ trắng `#FFFFFF` trên nền hộp đen mờ `rgba(15,15,15,0.86)` bo góc nhẹ.
   - Đặt trong vùng Safe Zone né UI đáy và cột nút phải TikTok (`bottom: ~425px`, `left: ~68px`, `right: ~164px`); toàn bộ đồ hoạ và cửa sổ video chính nằm phía trên vùng phụ đề.
5. **Quy trình duyệt `9:16`:** Xuất bộ ảnh PNG Storyboard `9:16` để người dùng duyệt trước → Code scenes + `captions.html` → `sync-text.mjs --variables` + `npx --yes hyperframes@0.8.181 check --strict` đạt **0 lỗi / 0 cảnh báo** + soi snapshot thực tế → Render final.

---

## QUY CHUẨN RENDER 60FPS TỐI ĐA PHẦN CỨNG & NGHIỆM THU ĐẦU RA (ÁP DỤNG CHO CẢ `16:9` & `9:16`)

1. Tắt toàn bộ tiến trình `hyperframes preview` trước khi render và **không chạy song song `2` lệnh render trên cùng `1` GPU**.
2. Thiết lập `$env:TEMP = "D:\cache\temp"`, `$env:TMP = "D:\cache\temp"`, `$env:HF_SEGMENTED_CAPTURE = "true"`, rồi chạy:
   `npx --yes hyperframes@0.8.181 render "<projDir>" --output "<thu-muc-chua-file-dau-vao>\<ten-final>.mp4" --fps 60 --quality delivery --sdr --workers 8 --gpu --browser-gpu --experimental-fast-capture --resume --frames-cache-dir "D:\cache\hf-render-cache"`
   *(Hạ `--workers 6` hoặc `auto` nếu máy ít VRAM/RAM; nếu cảnh tối nền đen gây `suspect small frame` hoặc stall capture, chạy nối tiếp với `--experimental-fast-capture=false --resume` giữ nguyên các phân đoạn đã hoàn tất.)*
3. **Chỉ xuất duy nhất `1` file MP4 cho mỗi định dạng** vào đúng thư mục đích (chỉ `Move-Item` từ `D:\cache\hf-out\` nếu gốc ổ đĩa bị `EPERM`); xoá sạch thư mục tạm `renders/` và `.hf-transaction-*` còn sót (nếu có) sau khi xong.
4. **Nghiệm thu hậu xuất bắt buộc:** Kiểm tra bằng `ffprobe` (`1920x1080` hoặc `1080x1920`, `60fps`, `h264`/`aac`, `yuv420p`, khớp thời lượng `voice-master.wav`) + `ffmpeg -af ebur128=peak=true` (Integrated LUFS, LRA, True Peak) + xuất `2` bảng ảnh contact sheet (toàn tuyến & các mốc trọng điểm) vào `D:\cache` và soi trực quan bằng `read_file`.
5. **SEO YouTube `16:9` (`youtube-seo-metadata`):** Ngay sau khi nghiệm thu bản ngang `16:9`, tự động chạy skill [youtube-seo-metadata](../youtube-seo-metadata/SKILL.md) trên transcript timeline cuối (`voice-master.wav` / `CUT_SHEET.md`) để xuất `<ten-final>.youtube-seo.json` cạnh file MP4 `16:9` *(chỉ áp dụng cho bản `16:9`, không chạy cho bản `9:16`)*.

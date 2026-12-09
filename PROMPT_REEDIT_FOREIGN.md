# Mẫu Câu Chuyên Dụng: Dựng Lại & Lồng Tiếng Video Nước Ngoài (`16:9 @ 60fps` + Tuỳ Chọn `9:16`)

> **Hướng dẫn sử dụng:** Dùng cho quy trình dựng lại video YouTube nước ngoài từ **`1` file video gốc duy nhất + kịch bản tiếng Việt + file voice thu âm (+ file `.srt` gốc tuỳ chọn)**, giữ `100%` footage từ source gốc, bảo toàn tiếng gốc kèm Vietsub cho các đoạn `[TRÍCH CLIP]`, chỉ dựng Motion (`Creative Mode` bo góc nhẹ) ở `Disclaimer` & `Outro`, và tuỳ chọn xuất thêm bản dọc `9:16` (`1080×1920 @ 60fps`) chuẩn TikTok/Reels/Shorts dùng chung `assets/` qua NTFS Junction + 1 track phụ đề Safe Zone.
>
> *Chọn 1 trong 3 bản dưới đây (Phương án A, Phương án B, hoặc Bản Đầy Đủ Độc Lập), thay đường dẫn thực tế rồi chạy.*

---

## PHƯƠNG ÁN A (Gọn — `e-dit-to-motion` + `mode-7-reedit-foreign`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-7-reedit-foreign`) để dựng lại & lồng tiếng video nước ngoài 16:9 @ 60fps:
- Kịch bản tiếng Việt: "D:\Thu-muc-du-an\kich-ban.docx"
- Voice tiếng Việt đã cắt: "D:\Thu-muc-du-an\voice-da-cut.wav"
- Video gốc nước ngoài (source duy nhất): "D:\Thu-muc-du-an\video-goc.mp4"
- Phụ đề gốc của video nguồn (tuỳ chọn): "D:\Thu-muc-du-an\video-goc.en.srt"
- Thư mục xuất thành phẩm: "D:\Thu-muc-du-an"
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts: [Có — Giữ full thời lượng / Có — Cắt đoạn CTA & Outro / Không]
Đọc `LESSONS_LEARNED.md` và `FRAME.md` trước khi làm; giữ 100% voice VI thực tế & 100% footage từ 1 source gốc, bảo toàn tiếng gốc (loudnorm -13/-15 LUFS) + Vietsub cho [TRÍCH CLIP], chỉ dựng Motion Creative Mode bo góc nhẹ ở Disclaimer & Outro, qua đủ các cổng duyệt (`CUT_SHEET.md` -> `BRIEF.md` -> Storyboard PNG -> `check --strict` 0/0 + Snapshot + Studio Preview), render 60fps SDR tối đa GPU (--workers 8, cache D:\cache), nghiệm thu ffprobe + ebur128 + contact sheet, chỉ xuất duy nhất 1 MP4 (mỗi định dạng) vào thư mục đích và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube cho bản 16:9.
```

---

## PHƯƠNG ÁN B (Gọn — Skill Độc Lập `motion-reedit-foreign`)

```text
Áp dụng skill `motion-reedit-foreign` để dựng lại & lồng tiếng video nước ngoài 16:9 @ 60fps:
- Kịch bản tiếng Việt: "D:\Thu-muc-du-an\kich-ban.docx"
- Voice tiếng Việt đã cắt: "D:\Thu-muc-du-an\voice-da-cut.wav"
- Video gốc nước ngoài (source duy nhất): "D:\Thu-muc-du-an\video-goc.mp4"
- Phụ đề gốc của video nguồn (tuỳ chọn): "D:\Thu-muc-du-an\video-goc.en.srt"
- Thư mục xuất thành phẩm: "D:\Thu-muc-du-an"
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts: [Có — Giữ full thời lượng / Có — Cắt đoạn CTA & Outro / Không]
Làm đúng quy trình duyệt (`CUT_SHEET.md` -> `BRIEF.md` -> Storyboard PNG -> `check --strict` 0/0 + Snapshot + Studio Preview), dùng 100% voice VI + 1 source MP4 gốc, giữ tiếng gốc (`loudnorm`) + Vietsub sạch ở [TRÍCH CLIP], chỉ dựng Motion Creative Mode bo góc nhẹ tại Disclaimer & Outro (bản 9:16 tái sử dụng `assets/` qua NTFS Junction, Cover/95% chứa chữ ngang + 1 track phụ đề Safe Zone), render 60fps SDR tối đa GPU (--workers 8, cache D:\cache), nghiệm thu `ffprobe` + `ebur128` + contact sheet, chỉ xuất duy nhất 1 MP4 (mỗi định dạng) vào thư mục đích và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube cho bản 16:9.
```

---

## BẢN ĐẦY ĐỦ CHI TIẾT (Standalone — Dùng Độc Lập Không Cần Gọi Skill)

```text
Hãy thực hiện dự án dựng lại (re-edit & lồng tiếng Việt) video YouTube 16:9 (`1920x1080 @ 60fps`) từ 1 file video gốc nước ngoài có sẵn trên máy, kèm tuỳ chọn chuyển đổi phiên bản dọc 9:16 (`1080x1920 @ 60fps`) chuẩn TikTok/Reels/Shorts:

### ĐẦU VÀO DỰ ÁN (Thay đường dẫn thực tế)
- **File kịch bản tiếng Việt**: `"D:\Thu-muc-du-an\kich-ban.docx"`
- **File thu âm giọng đọc tiếng Việt mới (Voice Master)**: `"D:\Thu-muc-du-an\voice-da-cut.wav"`
- **File video gốc nước ngoài (Source duy nhất)**: `"D:\Thu-muc-du-an\video-goc.mp4"`
- **File phụ đề gốc của video nguồn (tuỳ chọn, để đối chiếu nhanh)**: `"D:\Thu-muc-du-an\video-goc.en.srt"`
- **Thư mục xuất file thành phẩm duy nhất**: `"D:\Thu-muc-du-an"`
- **Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts từ dự án 16:9 sau khi xong**: `[Có — Giữ full thời lượng / Có — Cắt đoạn CTA & Outro / Không]`

Bắt buộc đọc trước `LESSONS_LEARNED.md` ở gốc workspace và `.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md` trước khi thực hiện. Toàn bộ cache, model Whisper, file tạm và frame cache render đặt trong `D:\cache` (tuyệt đối không lưu tạm sang ổ `C:`).

---

### NGUYÊN TẮC CỐT LÕI (BẮT BUỘC TUÂN THỦ 100%)
1. **Lấy VOICE TIẾNG VIỆT THỰC TẾ làm chuẩn tuyệt đối**: Tuyệt đối KHÔNG tự ý cắt bỏ lời, đổi thứ tự câu, tăng/giảm tốc độ đọc, viết lại nội dung hay tạo giọng AI thay thế nếu chưa được tôi đồng ý.
2. **Dùng 100% footage từ FILE VIDEO GỐC CÓ SẴN — CẤM tải thêm B-Roll ngoài**: Toàn bộ hình ảnh nội dung chính phải cắt từ file video gốc được cung cấp. Tuyệt đối KHÔNG tìm kiếm hay tải thêm video YouTube, ảnh mạng hay bài báo ngoài.
3. **Xử lý đoạn trích tiếng gốc (`[TRÍCH CLIP ...]` / phỏng vấn / gameplay / reaction — nếu có trong kịch bản)**:
   - Tách lát file voice tiếng Việt tại đúng các điểm ngắt tự nhiên và ghép xen kẽ âm thanh gốc từ video nguồn để tạo 1 file `assets/voice-master.wav` thống nhất.
   - Chuẩn hoá âm lượng các đoạn tiếng gốc bằng 2-pass `loudnorm` cân bằng với mức LUFS của voice tiếng Việt (`~ -13.0 LUFS` cho hội thoại/phỏng vấn; `~ -15.0 LUFS` cho cảnh hành động/hét lớn, fade biên `15ms` tại mọi điểm nối để không click và không lẹm chữ).
   - Các đoạn giữ tiếng gốc ở bản `16:9` chỉ phủ **1 thanh Vietsub sạch ở vùng đáy an toàn** (`Be Vietnam Pro` 700–800, `28px`, nền đen mờ bo góc nhẹ `12px`, tối đa `2` dòng/nhịp, đủ che gọn sub gốc sát đáy nếu cần), KHÔNG phủ badge hay SFX.
4. **Phạm vi dựng Motion nghiêm ngặt (Bản 16:9)**:
   - CHỈ dựng cảnh đồ họa động (`100% Full Motion`, phong cách `Creative Mode` bo cong nhẹ 4 góc) cho đúng 2 loại phân đoạn:
     + **Disclaimer** (lời lưu ý / miễn trừ trách nhiệm / kêu gọi góp ý đính chính).
     + **Outro** (lời cảm ơn, kêu gọi đăng ký kênh, chào tạm biệt kết video).
   - Toàn bộ phần nội dung chính còn lại của bản `16:9` giữ **video gốc toàn màn hình (`100% Full-Frame Source`)** sạch tuyệt đối: KHÔNG đóng khung Cách B, KHÔNG phủ hộp chữ/callout/badge đè lên video gốc, KHÔNG chèn SFX đè lên source.
5. **Phân biệt rõ 2 hệ Timecode & Không bịa đặt**:
   - `VOICE IN–OUT` (mốc trên timeline tổng của video tiếng Việt) vs `SOURCE IN–OUT` (mốc cắt lấy trong file video gốc).
   - Nếu lời đọc trong file voice khác với kịch bản `.docx`, hoặc có đoạn thoại tiếng Việt không tìm thấy hình tương ứng trong video gốc: báo cáo rõ mốc `VOICE IN–OUT` và đề xuất phương án để tôi quyết định.

---

### GIAI ĐOẠN 1 — BÓC BĂNG SONG SONG & DUYỆT `CUT_SHEET.md` (CỔNG DUYỆT 1)
1. Chạy `ffprobe` kiểm tra thông số voice & video gốc (độ phân giải, fps, codec, màu SDR/HDR, thời lượng, loudness).
2. Bóc băng cấp word/phrase timestamp bằng Whisper (`D:\cache\whisper`) cho cả **file voice tiếng Việt** và **audio video gốc** (kết hợp file `.srt` gốc nếu có) để gióng hàng ngữ nghĩa chính xác. Trích xuất contact sheet từ video gốc vào `D:\cache` kiểm tra trực quan điểm cắt (tuyệt đối không dùng `read_file` trực tiếp lên `.mp4`/`.wav`).
3. Xuất `CUT_SHEET.md` trong thư mục dự án `videos/<ten-du-an>/` nối khít 100% thời lượng (`0` khoảng hở, `0` chồng lấn) gồm 6 cột:
   - Cột 1: `STT & VOICE IN–OUT` (kèm độ dài slot).
   - Cột 2: `Nội dung Voice tiếng Việt / Vietsub trích đoạn & Cảnh báo lệch kịch bản`.
   - Cột 3: `Loại phân đoạn` (`Source Video Gốc (Full-Frame)` / `Source Video Gốc — Giữ Tiếng Gốc + Vietsub` / `100% Full Motion — Disclaimer` / `100% Full Motion — Outro`).
   - Cột 4: `SOURCE IN–OUT trên Video Gốc` + mô tả khung hình thực tế đã xác minh qua contact sheet.
   - Cột 5: `Xử lý chênh lệch độ dài Source vs Voice` (`1.0x`, cắt gọn, nối cutaway liền kề trong video gốc, hoặc đổi tốc độ nhẹ tự nhiên `0.85x–1.15x` khi thật sự cần).
   - Cột 6: `Ghi chú Hình ảnh / Thiết kế Motion & Mốc bật chữ theo Whisper`.
4. **DỪNG LẠI** trình bày `CUT_SHEET.md` + danh sách điểm lệch/cần chốt để tôi duyệt trước (tuyệt đối chưa cắt hàng loạt hay code scene khi chưa duyệt).

---

### GIAI ĐOẠN 2 — DỰNG & XUẤT BẢN NGANG `16:9` (`1920x1080 @ 60fps`) QUA 3 BƯỚC
1. **Bước 1 (Cắt Source chuẩn Keyframe, Dựng Master Audio & Chốt `BRIEF.md`)**:
   - Cắt toàn bộ clip `SOURCE IN–OUT` vào `assets/broll/shot-XX.mp4`: tắt tiếng gốc (`-an`), chuẩn màu SDR `yuv420p`, re-encode keyframe đều (`-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart`, fallback `libx264 -r 30 -g 30 -keyint_min 30 -sc_threshold 0 -movflags +faststart`, hoặc `60` nếu gốc 60fps) để seek mượt ở 60fps.
   - Xuất lưới kiểm chứng `START / MID / END` cho toàn bộ clip đã cắt vào `D:\cache`, soi trực quan bằng `read_file` và cắt lại ngay mọi biên bị lẹm cảnh chuyển, menu, flash trắng hay khung đen. Nếu có điểm nối giọng Việt ↔ tiếng gốc, kiểm tra chất lượng âm thanh tại mọi điểm nối. Chốt `BRIEF.md`.
2. **Bước 2 (Dựng & Duyệt Storyboard 16:9 — CỔNG DUYỆT 2)**:
   - Tạo `STORYBOARD.md`, `boards/storyboard.html` và xuất bộ ảnh PNG qua Chromium để tôi xem trực quan toàn bộ mạch cắt dựng + thiết kế `Disclaimer` & `Outro`.
   - **DỪNG LẠI** chờ tôi duyệt Storyboard trước khi code scenes.
3. **Bước 3 (Code Scenes, HyperFrames Check, Snapshot & Studio Preview — CỔNG DUYỆT 3)**:
   - Quy chuẩn thiết kế `Disclaimer` & `Outro`:
     + `Disclaimer`: Nền giấy kem `#EFE9D9`, viền mực `#0F0F0F` dày `4px–5px`, bóng đổ cứng lệch góc `#E85A1F` trên 1 khối tiêu điểm, bo cong nhẹ 4 góc (`18px–24px` khung lớn, `12px–16px` thẻ nhỏ, `999px` pill — cấm `0px`), ẩn dụ SVG nội tuyến sắc nét (`50%–65%` khung).
     + `Outro`: Nền xanh đậm `#136636`, chữ kem `#EFE9D9`, nút đăng ký kênh vàng `#F5C518` kèm icon SVG chuông/dấu đóng.
     + Tuyệt đối KHÔNG in chữ kỹ thuật (`SHOT #`, `SOURCE`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`, `.cm-topbar`, `.cm-footer`), KHÔNG dùng Unicode emoji.
   - Quy chuẩn kỹ thuật HyperFrames:
     + Sub-compositions `data-fps="60"`, đúng 1 GSAP timeline `paused: true` đăng ký `window.__timelines`, `svgOrigin: "cx cy"` cho mọi phần tử SVG tự xoay, không đặt CSS `transform` xung đột `tl.to()`, không `filter: blur(...)` trên layer chính, gắn `data-layout-allow-overlap` / `data-layout-allow-occlusion` + `data-hf-media-start-basis="local"` khi cần.
     + Nhúng `@font-face Be Vietnam Pro` (`500–900`, `line-height 1.14–1.20`) ngay trong `<template><style>` của từng sub-composition và `index.html`, đồng bộ cho cả HTML và SVG `<text>`, đảm bảo tương phản WCAG AA (`#136636`, `#B83B0B`). Các cụm chữ/SVG trong `Disclaimer` & `Outro` chỉ bật khớp word-timestamp (`t >= start + 0.05s`).
     + Khai báo đầy đủ `data-composition-variables` (nhãn tiếng Việt) trên `index.html`.
     + SFX: chỉ chèn dịu (`0.07–0.24`, cắt khoảng lặng dưới `-38dB`, `4ms` fade-in) cho `Disclaimer` & `Outro`; đặt `preload="auto"` cho các file SFX nhỏ (giữ `preload="metadata"` cho `voice-master.wav`) để tránh cảnh báo `clip_media_fit`.
   - Chạy `sync-text.mjs --variables` khớp 100%, chạy `npx --yes hyperframes@0.8.181 check --strict` đạt **0 lỗi / 0 cảnh báo**, chụp `hyperframes snapshot` kiểm chứng giữa nhịp + trạng thái dừng cuối (`settled frame`), mở **HyperFrames Studio Preview** kèm ảnh snapshot cho tôi duyệt.
   - **CHỈ RENDER MP4 16:9** sau khi tôi xác nhận đồng ý.

---

### GIAI ĐOẠN 3 (NẾU BẬT BẢN DỌC `9:16` — `1080x1920 @ 60fps` TIKTOK / REELS / SHORTS)
Sau khi hoàn thiện bản `16:9`, dựng dự án dọc `videos/<ten-du-an>-9x16/` theo các quy chuẩn bắt buộc:
1. **Tái sử dụng tài nguyên 100%**: Dùng NTFS Directory Junction nối `assets/` trực tiếp sang dự án `16:9` (dùng lại `voice-master.wav`, B-roll đã cắt, SFX, `CUT_SHEET.md` và file word-timestamp Whisper — không tải hay cắt lại từ đầu).
2. **Khung hình to, tối giản chữ**:
   - B-roll gameplay / hành động / người nói: crop toàn màn hình 9:16 (`object-fit: cover`, căn bám chủ thể chính).
   - B-roll có chữ ngang (bài báo, tweet, sách, HUD, bản đồ, giao diện): dùng **nền mờ tĩnh** (trích từ khung tĩnh `stills/shot-XX.jpg`) + **cửa sổ bo góc lớn rộng ~95%** (`object-fit: contain`) để không bao giờ bị cắt chữ hai mép; dùng mặt nạ đáy gọn che sub game gốc nếu bị trùng.
   - Tối giản chữ trên hình: bỏ tiêu đề/sub phụ rườm rà, mỗi cảnh B-roll tối đa `1–2` nhãn ngắn (`2–6` từ), tuyệt đối cấm nhãn kỹ thuật.
3. **Full Motion SVG riêng biệt cho trục dọc**: Thiết kế lại riêng `Disclaimer` và `Outro` (và mọi cảnh Full Motion khác nếu có) với ẩn dụ SVG riêng biệt — cấm lặp kiểu các ô bo góc xếp dọc nối dây, cấm emoji, đảm bảo dấu tiếng Việt sắc nét, không tràn khung và nằm hoàn toàn phía trên vùng phụ đề.
4. **1 Track phụ đề tiếng Việt TikTok đơn giản, chuẩn Safe Zone**:
   - Tạo 1 track phụ đề thống nhất (`compositions/captions.html`) lấy chính tả sạch từ `CUT_SHEET.md` + Vietsub và đồng bộ word-timestamp Whisper, tối đa `2` dòng/lượt (`<= 64` ký tự), `0` chồng lấn.
   - Kiểu chữ đơn giản, dễ đọc, KHÔNG hiệu ứng: font `Be Vietnam Pro` đậm `~38px`, chữ trắng `#FFFFFF` trên nền hộp đen mờ `rgba(15,15,15,0.86)` bo góc nhẹ.
   - Đặt trong vùng Safe Zone né UI đáy và cột nút phải TikTok (`bottom: ~425px`, `left: ~68px`, `right: ~164px`); toàn bộ đồ họa/cửa sổ video chính nằm phía trên vùng phụ đề để không bao giờ bị đè.
5. **Quy trình duyệt `9:16`**: Xuất bộ ảnh PNG Storyboard `9:16` để tôi duyệt trước → Code scenes + `captions.html` → chạy `sync-text.mjs --variables` + `npx --yes hyperframes@0.8.181 check --strict` đạt **0 lỗi / 0 cảnh báo** + soi snapshot thực tế → Render final.

---

### QUY CHUẨN RENDER 60FPS TỐI ĐA PHẦN CỨNG & NGHIỆM THU ĐẦU RA (ÁP DỤNG CHO CẢ 16:9 & 9:16)
1. Tắt toàn bộ tiến trình `hyperframes preview` trước khi render và **không chạy song song 2 lệnh render trên cùng 1 GPU**.
2. Thiết lập `$env:TEMP = "D:\cache\temp"`, `$env:TMP = "D:\cache\temp"`, `$env:HF_SEGMENTED_CAPTURE = "true"`, rồi chạy:
   `npx --yes hyperframes@0.8.181 render --output "<THƯ_MỤC_XUẤT>\<ten-video-output>.mp4" --fps 60 --quality delivery --sdr --workers 8 --gpu --browser-gpu --experimental-fast-capture --resume --frames-cache-dir "D:\cache\hf-render-cache"`
   *(Nếu gặp cảnh tối báo `suspect small frame` hoặc stall capture, chạy nối tiếp với `--experimental-fast-capture=false --resume` để tận dụng lại các phân đoạn đã xong.)*
3. **Chỉ xuất duy nhất 1 file MP4 cho mỗi định dạng** vào đúng thư mục đích (không giữ bản sao trong `renders/`, chỉ `Move-Item` từ `D:\cache\hf-out\` nếu gốc ổ đĩa bị `EPERM`); sau khi render xong xoá sạch thư mục tạm `renders/` và thư mục `.hf-transaction-*` (nếu còn sót).
4. **Nghiệm thu hậu xuất bắt buộc trước khi bàn giao**:
   - Kiểm tra file MP4 bằng `ffprobe` (đúng `1920x1080` hoặc `1080x1920`, `60fps`, `h264`/`aac`, `yuv420p`, khớp thời lượng `voice-master.wav`) và `ffmpeg -af ebur128=peak=true` (kiểm tra Integrated LUFS, LRA, True Peak).
   - Xuất 2 bảng ảnh contact sheet (toàn tuyến + các mốc trọng điểm) vào `D:\cache` và kiểm tra trực quan bằng `read_file` (không đọc trực tiếp `.mp4`) để xác nhận `0` khung đen/lỗi render/tràn chữ/đè phụ đề.
5. **Xuất metadata SEO YouTube `16:9`**: Sau khi hoàn thiện và nghiệm thu bản ngang `16:9`, chạy skill `.agents/skills/youtube-seo-metadata/SKILL.md` theo transcript timeline cuối (`voice-master.wav` / `CUT_SHEET.md`) để xuất `<ten-video-output>.youtube-seo.json` cạnh file MP4 `16:9` *(chỉ áp dụng cho bản `16:9`, không chạy cho bản `9:16`)*.
```

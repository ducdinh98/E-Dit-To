---
name: motion-documentary
description: >-
  Dựng Video Documentary YouTube 16:9 (1920x1080 @ 60fps, tuỳ chọn xuất thêm 9:16), Video Documentary Dọc 9:16 Độc Lập từ đầu (Mẫu 5C, 1080x1920 @ 60fps, ưu tiên tư liệu dọc — không có mới lấy ngang), HOẶC Video Documentary Dọc 9:16 Phong Cách Creative Mode Tư Liệu Thực Tế Không Hình Vẽ Minh Hoạ & Hoạt Hình (Mẫu 5D, giữ nguyên khung viền, text highlight, pill & SFX dịu của Mẫu 5 nhưng 0% hình vẽ minh hoạ/hoạt hình, 1080x1920 @ 60fps) từ file Docs kịch bản và file Voice thu âm (hỗ trợ tuỳ chọn chèn xen kẽ đoạn trích phóng sự/phát ngôn có tiếng gốc Documentary Soundbites và tuỳ chọn vẽ minh hoạ kể chuyện Tầng 2B cho Mẫu 5/5B/5C): đối chiếu voice thực tế cấp cụm từ, phân biệt VOICE IN-OUT vs SOURCE IN-OUT, tìm & xác minh nguồn YouTube/báo chí, chuẩn hoá 2-pass loudnorm + 15ms fade + phụ đề tách riêng/Safe Zone cho trích đoạn tiếng gốc, xuất B_ROLL_SHEET.md duyệt trước, 2 cổng duyệt (Brief -> Storyboard), đóng gói Smart Hybrid (H.264 CFR + ProRes 4444 Alpha) và xuất bộ Project Adobe Premiere Pro về thư mục voice gốc.
---

# Motion Documentary (`16:9 @ 60fps` + Tuỳ Chọn `9:16`, Dọc Thuần `Mẫu 5C`, & `Creative Mode` Không Hình Vẽ `Mẫu 5D`) — Bản Độc Lập Đầy Đủ

> Đọc kỹ `FRAME.md` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) và `LESSONS_LEARNED.md` trong workspace (nếu có) để thực hiện đúng 100% quy trình 2 giai đoạn dưới đây.

## NGUYÊN TẮC CỐT LÕI VỀ VOICE, ĐOẠN TRÍCH TIẾNG GỐC & KIỂM CHỨNG TƯ LIỆU DOCUMENTARY (BẮT BUỘC TUÂN THỦ 100%)
- **Lấy VOICE THỰC TẾ làm chuẩn tuyệt đối:** Tuyệt đối KHÔNG tự ý cắt lời, đổi thứ tự câu, tăng/giảm tốc độ đọc, viết lại nội dung hay tạo giọng AI thay thế nếu chưa được người dùng đồng ý. *(Nếu người dùng bật chế độ chèn đoạn trích phóng sự/tư liệu có tiếng gốc, chỉ chèn vào khe lặng tự nhiên `< -40 dBFS` giữa 2 câu/2 ý và giữ nguyên phần lời dẫn còn lại; chỉ áp dụng Cold Open `PA-B` khi người dùng chọn duyệt tại Cổng Duyệt.)*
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
2. **Tìm kiếm, Xác minh nguồn B-Roll & Tuyển chọn Đoạn Trích Có Tiếng Gốc (Soundbites):**
   - Thứ tự ưu tiên nguồn B-Roll: **ƯU TIÊN SỐ 1 LÀ VIDEO TRÊN YOUTUBE** (đúng nhân vật, sự kiện, địa điểm, thời kỳ); chỉ khi không có video phù hợp mới lấy Ảnh tư liệu độ phân giải cao hoặc Tiêu đề bài báo chính thống; đoạn giải thích cơ chế/số liệu trừu tượng đánh dấu là `100% Full Motion`.
   - **Kỹ năng chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (khi người dùng bật hoặc yêu cầu Documentary sống động):**
     - Chủ động tìm & đề xuất **`3–8` đoạn trích tiếng gốc đắt giá** (`2.5s–18s`/đoạn, tổng `8%–18%` thời lượng) tạo cao trào/đối chứng (phát ngôn nhân vật trung tâm, phỏng vấn cơ quan chức năng/chuyên gia/nhân chứng, bản tin VTV24/VTC14...).
     - Tải audio nguồn (`.m4a` về `D:\cache`) → bóc băng Whisper CUDA lát ngắn (`vad_filter=False, condition_on_previous_text=False` để chống lặp hallucination trên nhạc nền bản tin) → **nghe thử từng ứng viên bằng `read_file`** + soát khung hình contact sheet trước khi ghi vào `B_ROLL_SHEET.md`. Với đầu video (`00:00`), nếu câu mở dẫn trực tiếp tới lời thoại thật, chủ động đề xuất `2` lựa chọn: `PA-A` (chèn trước `00:00`, giữ 100% voice) hoặc `PA-B` (Cold Open thay câu dẫn nhại ngắn tại khe lặng `< -40 dBFS` kế tiếp).
   - Tạo `B_ROLL_SHEET.md` gồm đầy đủ **6 cột**:
     1. `STT & VOICE IN–OUT` (VD: `00:14.0 – 00:22.5`, kèm mốc khe nối `SPLICE AT` cho Soundbite)
     2. `Nội dung Voice thực tế / Nguyên văn Soundbite & Cảnh báo lệch kịch bản`
     3. `Phân loại bản chất tư liệu` (`Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` / `Video YouTube - Footage thật` / `Video YouTube - Mô hình 3D` / `Ảnh tư liệu thật` / `Tiêu đề bài báo thật` / `Hình minh hoạ` / `100% Full Motion`)
     4. `Link nguồn đã xác minh & Tên video/bài báo` (+ phương án nguồn thay thế nếu có)
     5. `SOURCE IN–OUT trên Video YouTube nguồn` (`01:12.0 – 01:20.5` + mô tả khoảnh khắc hình ảnh)
     6. `Phương án kết hợp Motion` (`.cm-clip-win` + `.doc-sub-bar` cho Soundbite / Cách A / Cách B / Evidence Clipping / `100% Full Motion` kèm tên nhóm trong **`60+` Nhóm Ẩn Dụ Thị Giác** `#1–#60+` và **gợi ý thêm `2–4` ẩn dụ/mô-đun mới bám sát chủ đề video** để phối hợp mới + cũ, cập nhật tích luỹ nhóm mới sau khi duyệt vào `FRAME.md` & `e-dit-to-motion/SKILL.md`).
3. **ĐIỂM DỪNG DUYỆT BẢNG B-ROLL (BẮT BUỘC):** Sau khi xuất `B_ROLL_SHEET.md` kèm danh sách điểm lệch voice/kịch bản (nếu có), **DỪNG LẠI** trình bày cho người dùng kiểm tra và duyệt trước (tuyệt đối chưa tải video hàng loạt hay code cảnh khi chưa duyệt).

---

## GIAI ĐOẠN 2 — TẢI/CẮT B-ROLL & EDIT MOTION VIDEO `16:9 @ 60fps` (SAU KHI DUYỆT BẢNG B-ROLL)

### 1. Quy trình ghép tiếng gốc, kiểm tra & duyệt 2 bước (`Brief → Storyboard → Đóng Gói Premiere Pro`)
- **Bước 1 (Tải/cắt B-Roll, Ghép Soundbites chuẩn `loudnorm` & Chốt Brief):**
  - Tải và cắt đúng đoạn YouTube theo `SOURCE IN–OUT` qua `D:\cache` vào `assets/broll/`. Re-encode chuẩn keyframe đều bằng GPU NVENC (`-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart`, fallback `libx264 -threads 0`) để tránh `sparse keyframes`.
  - **Nếu có Đoạn Trích Tiếng Gốc (`Soundbites`):**
    - Tách âm thanh từng clip về `48000 Hz` đồng kênh voice gốc → chuẩn hoá **FFmpeg 2-pass `loudnorm`** khớp đúng `Integrated LUFS` của voice gốc (VD: `-16.1 LUFS`, `TP -1.8 dBFS`, `LRA 5.0 LU`; **không re-loudnorm voice gốc**) + áp `15ms` `afade` đầu/cuối mọi mối nối (`0` tiếng click/pop) tại các khe lặng `< -40 dBFS` → ghép thành `assets/voice-master.wav` và xuất bảng dịch mốc `voice_shifted_timeline.json`.
    - **Cổng tự kiểm âm thanh bắt buộc:** Xuất clip nghe thử mối nối (`join-clip-01..N.mp3` `±2.5s` quanh điểm ghép) vào `D:\cache` và **nghe xác minh trực tiếp bằng `read_file`**.
    - Cắt video đồng bộ `assets/broll/clip-XX.mp4` (`-an`) theo `SOURCE IN–OUT` cộng **`+0.12s` tail headroom** chống `clip_media_fit`.
  - Kiểm tra khung hình thực tế (không đưa nhãn/logo thừa hay đoạn lỗi) rồi chốt `BRIEF.md`.
- **Bước 2 (Dựng & Duyệt Storyboard trực quan — Xem được ngay):** Tạo `boards/storyboard.html` và `STORYBOARD.md`, ĐỒNG THỜI xuất kèm bộ ảnh chụp PNG/JPG qua Chromium để người dùng xem được trực tiếp ngay, rồi **DỪNG LẠI** chờ duyệt Storyboard trước khi code scenes.
- **Bước 3 (Code Scenes, Check, Snapshot & Xuất Project Adobe Premiere Pro):** Code các cảnh (`data-fps="60"`), khai báo đầy đủ `data-composition-variables` (nhãn tiếng Việt) trên `index.html`, chạy `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm WCAG AA), chạy `sync-text.mjs --variables`, chụp `hyperframes snapshot` cả trạng thái chuyển động lẫn **settled frame** để kiểm chứng 100% pixel bằng `read_file` *(kiểm tra dấu tiếng Việt, đè chữ & logic chỉ hướng kim đồng hồ/mũi tên/biểu đồ/cực pin; KHÔNG bắt buộc mở Studio Preview & KHÔNG xuất MP4 final mặc định)*, rồi đóng gói thẳng ra bộ Project Adobe Premiere Pro tại thư mục chứa file voice gốc.

### 2. Bố cục phân tầng sạch, Mỹ thuật `2.5D Cel-Shaded` & `60+` Nhóm Ẩn Dụ Thị Giác
- **CẤM CHỮ METADATA / NHÃN EDIT DƯ THỪA TRÊN VIDEO:** Tuyệt đối KHÔNG in `SHOT #`, `SAMSUNG ARCHIVE` / `ARCHIVE`, `XÁC MINH TƯ LIỆU BÁO CHÍ`, `EVIDENCE`, `MINH HOẠ ĐỘNG`, `FULL MOTION`, `CÁCH A/B`. Mọi chữ trên màn hình 100% chỉ phục vụ khán giả.
- **Tầng 1 — Có B-Roll / Báo chí / Trích Phóng Sự (`Soundbite`) *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:** Cách A tràn màn hình hoặc Cách B đóng khung bo cong nhẹ `18px–24px` (`65%–82%` khung hình `16:9`), không crop mất chủ thể, tối đa `1–2` nhãn pill gọn ở góc ngoài (không nhồi motion rối mắt). Riêng với **Trích Phóng Sự / Tư liệu có tiếng gốc (`16:9`)**, nâng cửa sổ video `.cm-clip-win` (`top: ~66px; height: ~860px`, bo góc `22px`, bóng cam `#E85A1F`) + pill nguồn có chấm đỏ `REC` SVG góc trên trái, đồng thời đặt **thanh phụ đề nguyên văn `.doc-sub-bar` (nền `#0F0F0F` viền vàng `#F5C518`) tách hẳn bên dưới khung video** để không đè lên lower-third / tên nhân vật / logo của đài VTV24, VTC14. Riêng **Báo chí / Trang web / Tweet chữ ngang** phải hiển thị nguyên khung (`object-fit: contain`), cấm cắt chữ hai mép, cấm đè sticker/video lên mặt báo, thanh tóm tắt đặt tách rời dưới ảnh; **BẮT BUỘC quét vệt tô vàng dạ quang (`#F5C518` chuẩn / `#F2B705` Noel, `mix-blend-mode: multiply`, `clipPath` trái→phải theo voice)** lên đúng dòng tiêu đề hoặc đoạn nội dung/con số được nhắc tới trong video (đo toạ độ chuẩn bằng `read_file` và kiểm chứng trên `hyperframes snapshot` settled frame).
- **Tầng 2 — Không có B-Roll (`100% Full Motion` — Sân khấu `2.5D 5 Tầng + 2.5D Cel-Shaded + 24+ Mô-đun Tương Tác`):** Dựng đại cảnh trên nền mặc định `#EFE9D9` *(chỉ bật tuỳ chọn `creative-mode-noel` khi người dùng yêu cầu riêng Noel; cảnh kết dùng `#136636`)* với **bản vẽ chiếm `70%–80%` trọng tâm, `35%–45%` khoảng thở, tối giản chữ `max 6–12` từ/cảnh (`0` bullet list)** chọn từ **`60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`) + `2–4` ẩn dụ/mô-đun mới theo chủ đề** (trộn mới + cũ): **cấm vẽ thô kiểu MS-Paint**, **chủ động sinh bộ bản vẽ minh hoạ 2.5D Cel-Shaded tách nền (`image-generator` nền `#FFFFFF` 0 chữ → `scripts/extract-cm-illustrations.py` + `illos_qa.png` hoặc `remove-background --device cuda`)** kết hợp **Rigged SVG** (`svgOrigin: "cx cy"` / FK `"0 0"`), **Sân khấu 5 tầng + `8` Living Idles + `7` Camera 2.5D (`0%` CSS blur) + `24+` mô-đun SVG động chồng lớp tương tác** (đèn LED nháy, đồng xu/tia lửa bay parabol, tia quét, khói), và tùy chọn `6` Style Mix-Ins (*Blueprint X-Ray Inset* / *Collage chỉ đỏ* / *Thermal Lab HUD* / *2.5D Isometric Diorama* / *Puppet & Lottie* / *3D Matte Three.js*); không lặp lại 1 kiểu ở 2 cảnh liên tiếp.

### 3. Đồng bộ Voice, Creative-Mode bo góc nhẹ, Kỹ thuật & SFX
- **ĐỒNG BỘ CHẶT VỚI VOICE (CẤM FRONT-LOADING):** Theo `voice_words.json`, từng hình minh hoạ/thẻ/biểu đồ/kim đồng hồ chỉ xuất hiện đúng lúc hoặc sau khi giọng đọc bắt đầu nói tới ý đó (`t >= start_of_phrase + 0.05s`), lần lượt theo câu nói.
- **LOGIC HÌNH HỌC, TÂM XOAY (`svgOrigin`) & NHÓM SVG:** Tính đúng góc quay/toạ độ ứng với con số trong lời thoại và **gom cả hình khối + chữ nhãn vào cùng 1 thẻ `<g id="...">`**; các bộ phận tự xoay vẽ quanh tâm gốc SVG `(cx, cy)` và truyền `svgOrigin: "cx cy"` để tránh `rotation_pivot_drift`.
- **Creative-Mode bo góc nhẹ & Tiếng Việt:** Mặc định nền `#EFE9D9`, viền `#0F0F0F` 4px–5px, tối đa `2–3` màu nhấn/cảnh (`#1F8A4C`, `#F06CA8`, `#E85A1F`, `#F5C518`), 1 bóng cứng `#E85A1F`, Squint Test `3–5×` (*chỉ chuyển `creative-mode-noel` khi được yêu cầu rõ*); bo cong 4 góc nhẹ `16px–24px` / `12px–16px` / `999px` (cấm `0px`). Nạp `@font-face` `Be Vietnam Pro` (`600–900`, `line-height: 1.14–1.20`) trong `<template><style>` cho CẢ HTML và SVG `<text>`/`<div>`; **cấm Unicode emoji**; đạt WCAG AA (`#136636`, `#B83B0B`).
- **GSAP & SFX:** Mỗi cảnh có đúng `1` timeline `paused: true` đăng ký `window.__timelines`; không `.cm-topbar`/`.cm-footer`; không CSS `transform` trên phần tử `tl.to()`; không `filter: blur(...)`; `data-layout-allow-overlap` / `data-layout-allow-occlusion` + `data-hf-media-start-basis="local"` khi cần. SFX cắt khoảng lặng dưới `-38dB` (`4ms` fade-in), đúng nhịp motion, phân cấp âm lượng mềm `0.07–0.24` (`thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime/ping ~0.22–0.24`) — **tuyệt đối `0` SFX đè lên đoạn trích tiếng gốc (`clip-01..N`)**. Toàn bộ cache tại `D:\cache`.

### 4. Đóng gói 60fps & Xuất Project Adobe Premiere Pro (`16:9` Smart Hybrid)
- Tạm đóng `hyperframes preview` (nếu có), chạy `sync-text.mjs --variables`, rồi chạy:
  `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-voice>\<ten-final>-16x9-Premiere-Project" --fps 60 --validate`
- Cơ chế Smart Hybrid xuất toàn bộ cảnh Documentary nền đặc sang từng clip **H.264 CFR CQ 14 (`.mp4`, `-g 60 -bf 0`)** nhẹ mượt và cảnh overlay trong suốt sang **ProRes 4444 Alpha (`.mov`)**, giữ nguyên Voice / `voice-master.wav`, `clip-XX`/`shot-XX` & SFX tách track riêng trong `Media/` (KHÔNG xuất MP4 final mặc định; chỉ render MP4 khi người dùng yêu cầu riêng).
- **SEO YouTube `16:9` (`youtube-seo-metadata`):** Ngay sau khi đóng gói xong bản ngang `16:9`, tự động chạy skill [youtube-seo-metadata](../youtube-seo-metadata/SKILL.md) trên **transcript timeline cuối sau khi ghép đoạn trích (`voice_shifted_timeline.json`)** để xuất `<ten-final>.youtube-seo.txt` ngay bên trong `<ten-final>-16x9-Premiere-Project/` *(chỉ áp dụng cho bản `16:9`, không chạy cho bản dọc `9:16`)*.

---

## TUỲ CHỌN PHIÊN BẢN DỌC `9:16` (`1080×1920 @ 60fps` CHUẨN TIKTOK / REELS / SHORTS TỪ BẢN `16:9`)
Nếu người dùng yêu cầu làm thêm bản dọc `9:16`:
- **Thời lượng mong muốn:** Cắt đoạn kêu gọi ấn vào link sản phẩm và cắt phần Outro (giữ nguyên Cold Open và toàn bộ đoạn trích phóng sự).
1. **Tái sử dụng tài nguyên:** Dùng lại trực tiếp `assets/voice-master.wav` (cắt phần Outro thành `voice-9x16.wav`), B-roll/`clip-XX` đã cắt, SFX, `B_ROLL_SHEET.md` và `voice_shifted_timeline.json` từ dự án `16:9` (link / NTFS Directory Junction thư mục `assets/`, không tải lại từ đầu; cache đặt trong `D:\cache`).
2. **Video to, tối giản chữ & Đoạn trích tiếng gốc:**
   - **Trích phóng sự / tư liệu tiếng gốc (`clip-01..N`):** Hiển thị nguyên khung `16:9` bên trong `.cm-broll-win` (`left: 42px; top: 376px; width: 996px; height: 560px`) kèm pill nguồn gắn chấm đỏ `REC` phía trên (`top: 290px`) và pill danh tính người nói phía dưới (`top: 970px`). **KHÔNG tạo `.doc-sub-bar` riêng trên `9:16`** để tránh trùng lặp phụ đề.
   - B-roll gameplay/hành động: crop full màn hình `9:16` (`object-fit: cover`, căn chủ thể).
   - B-roll có chữ ngang (bài báo, tweet, DMCA, HUD): nền mờ tĩnh + cửa sổ bo góc lớn rộng `~95%` (`object-fit: contain`) để không bị cắt mất chữ, **kèm tô vàng dạ quang quét mượt lên đúng dòng tiêu đề hoặc đoạn nội dung liên quan theo voice**.
   - Rút gọn chữ trên hình: bỏ tiêu đề/sub phụ rườm rà, mỗi cảnh B-roll tối đa `1–2` nhãn ngắn (`2–6` từ); cấm in nhãn kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`).
3. **Full Motion đa dạng & Tối giản chữ (`6–12` từ):** Cấm lặp kiểu liệt kê các ô bo góc xếp dọc nối dây hoặc nhồi bullet list. Mỗi cảnh Full Motion phải dùng một ẩn dụ + bản vẽ 2.5D Cel-Shaded riêng biệt từ **`60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`) + `2–4` ẩn dụ/mô-đun mới theo chủ đề** (bục podium, đồng hồ/tốc độ, mạng nơ-ron, chia đôi VS, radar, X-Ray, khung chat, bàn cờ, la bàn...), chỉ dùng SVG (không dùng emoji, SVG `<rect>` pill dùng `rx = ry = height/2`), đảm bảo không lỗi dấu và không tràn/lệch khung chữ.
4. **Phụ đề TikTok đơn giản, chuẩn Safe Zone (Gộp chung Voice + Soundbite):**
   - Bổ sung duy nhất `1` track phụ đề tiếng Việt sạch chính tả (`compositions/captions.html` lấy từ `voice_shifted_timeline.json` **gộp theo trình tự thời gian cả lời dẫn chính lẫn nguyên văn mọi đoạn trích `clip-01..N`**), tách dòng thông minh **`<= 74` ký tự/cụm** (tránh cắt rời giữa cụm từ ghép tiếng Việt) để gọn **tối đa `2 dòng/lượt`**.
   - Kiểu chữ đơn giản, dễ đọc, KHÔNG hiệu ứng (font `Be Vietnam Pro` đậm `~38px`, chữ trắng trên nền hộp đen mờ), đặt ở độ cao vừa phải né UI đáy và cột icon bên phải TikTok (`bottom ~425px`, né lề phải `~164px`); toàn bộ đồ hoạ/video chính giữ phía trên vùng sub để không bị đè.
- Đóng gói & xuất **1 bộ Project Adobe Premiere Pro `9:16`** riêng (`<ten-final>-9x16-Premiere-Project/`) bằng `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir-9x16>" --out-dir "<thu-muc-chua-voice>\<ten-final>-9x16-Premiere-Project" --fps 60 --validate` *(Smart Hybrid: phụ đề/overlay dùng ProRes 4444 Alpha `.mov`, cảnh nền đặc dùng H.264 CFR `.mp4`, tách track Voice/SFX; KHÔNG xuất MP4 final mặc định & KHÔNG chạy `youtube-seo-metadata`)*.

---

## CHẾ ĐỘ DỌC THUẦN `9:16` ĐỘC LẬP TỪ ĐẦU (MẪU 5C — `1080×1920 @ 60fps`, ƯU TIÊN TƯ LIỆU DỌC)

Áp dụng khi người dùng yêu cầu dựng thẳng **Video Documentary Dọc `9:16` (`1080×1920 @ 60fps` — TikTok / Reels / YouTube Shorts)** từ `kich-ban.docx` + `voice.wav` **không qua bước dựng bản `16:9`**:

1. **Đầu vào & Hai Tuỳ Chọn `[Có / Không]` Bắt Buộc Xác Nhận Ở `B_ROLL_SHEET.md`:**
   - Giữ `100%` giọng đọc gốc trong `voice.wav` (không tự ý cắt lời hay đổi tốc độ; chỉ cắt Outro nếu người dùng yêu cầu).
   - **Tuỳ chọn Soundbites (`Có / Không`):** Nếu bật `Có`, đề xuất `2–6` đoạn trích phóng sự/phát ngôn tiếng gốc đắt giá (ưu tiên clip dọc), ghép vào khe lặng `< -40 dBFS` chuẩn **FFmpeg 2-pass `loudnorm`** khớp đúng LUFS voice gốc + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, nghe kiểm chứng `join-clip` bằng `read_file`, cắt video `+0.12s` headroom và `0` SFX đè lên tiếng gốc.
   - **Tuỳ chọn Vẽ Minh Hoạ Kể Chuyện `Tầng 2B` (`Có / Không`):** Nếu bật `Có`, kết hợp `character-puppet-rig` & `motion-design` dựng nhân vật giàn xương `3` lớp (`svgOrigin: '0 0'`) + sprite đa tư thế `2.5D Cel-Shaded` (`image-generator` nền `#FFFFFF` 0 chữ → `extract-cm-illustrations.py` + `illos_qa.png`) cho `20%–35%` đoạn ẩn dụ/tái hiện; nếu chọn `Không`, bỏ qua `Tầng 2B`, chỉ dùng `Tầng 1` + `Tầng 2A` (`60+` Nhóm Ẩn Dụ SVG & `2.5D Cel-Shaded`).
2. **Luật Ưu Tiên Tư Liệu Dạng Dọc (`Vertical-First Sourcing & Framing`):**
   - **Ưu tiên #1 — Nguồn Dọc (`9:16` / `4:5` / `3:4` / Mobile Portrait):**
     - *Video B-Roll & Soundbites:* Chủ động tìm video gốc khung dọc (`YouTube Shorts`, `Reels`, `TikTok`, footage dọc `height >= width`) để hiển thị tràn khung / cửa sổ dọc lớn sắc nét phía trên vùng phụ đề mà không crop mất hai biên.
     - *Báo chí, bài viết mạng xã hội, công văn, tài liệu, biểu đồ:* Ưu tiên chụp/lấy giao diện **mobile dọc (`viewport ~390–430px`)** hoặc tài liệu đứng (`portrait`) giúp chữ to rõ; giữ nguyên khung (`object-fit: contain`, cấm cắt chữ/đè sticker lên chữ) và quét **vệt tô vàng highlight dạ quang (`#F5C518` chuẩn / `#F2B705` Noel, `clipPath` trái→phải theo voice)** đúng dòng tiêu đề/số liệu nhắc tới (đo toạ độ chuẩn bằng `read_file` & kiểm chứng trên `snapshot`).
     - Trong `B_ROLL_SHEET.md`, ghi rõ từng dòng là **`[Nguồn Dọc]`** hay **`[Fallback Ngang — lý do]`**.
   - **Fallback Ngang (`16:9` — CHỈ dùng khi không có nguồn dọc đạt chất lượng/độ xác thực tương đương):**
     - *Video B-Roll hành động ngang:* `object-fit: cover` bám chủ thể chính (không cắt mất mặt/nhân vật/sản phẩm).
     - *Soundbite phóng sự ngang (`16:9`):* Khung nguyên vẹn trong `.cm-broll-win` (`left: 42px; top: 376px; width: 996px; height: 560px`) + pill chấm đỏ `REC` phía trên (`top: 290px`) + pill danh tính phía dưới (`top: 970px`); **KHÔNG tạo `.doc-sub-bar` riêng trên `9:16`**. *(Nếu Soundbite là clip dọc `9:16`, dùng khung dọc gọn phía trên vùng phụ đề + pill `REC` trong Safe Zone.)*
     - *Báo chí / ảnh tư liệu / HUD chữ ngang:* Nền mờ tĩnh + cửa sổ bo góc lớn rộng `~95%` (`object-fit: contain`) + vệt tô vàng highlight dạ quang theo voice.
3. **Bố Cục Dọc `1080×1920`, Safe Zone & `1` Track Phụ Đề Tiếng Việt:**
   - Khởi tạo dự án thẳng ở `1080×1920 @ 60fps`; toàn bộ đồ hoạ, `2.5D Cel-Shaded`, `60+` Nhóm Ẩn Dụ SVG (+ gợi ý `2–4` ẩn dụ/mô-đun mới theo chủ đề), nhãn (`1–2` nhãn `2–6` từ cho B-roll, `6–12` từ/cảnh cho Full Motion, cấm emoji & chữ metadata) nằm gọn trong **TikTok Safe Zone** (`assets/TikTok+Safe+Zone.png`) **phía trên vùng sub (`y <= 1350px`, né cột icon phải)**.
   - Bổ sung duy nhất `1` track phụ đề (`compositions/captions.html`) gộp theo trình tự thời gian cả lời dẫn chính lẫn nguyên văn mọi đoạn trích `clip-01..N` (nếu bật Soundbites), tách dòng thông minh **`<= 74` ký tự/cụm** (tối đa `2` dòng/lượt), `Be Vietnam Pro` 800 `~38px`, chữ trắng hộp đen mờ tại vùng Safe Zone (`bottom: ~425px; left: ~56–68px; right: ~164px`).
4. **Quy trình `2` cổng duyệt & Đóng gói Project Premiere Pro `9:16`:**
   - Xuất `B_ROLL_SHEET.md` (đánh dấu `[Nguồn Dọc]` / `[Fallback Ngang]`) duyệt trước → Chốt `BRIEF.md` (`Cổng 1`) → `Storyboard PNG 9:16` (`Cổng 2`) → Code scenes `data-fps="60"` + `captions.html` → `sync-text.mjs --variables` + `npx --yes hyperframes@0.8.181 check` (`0/0` WCAG AA) + soi `snapshot` `100%` pixel bằng `read_file` *(KHÔNG bắt buộc Studio Preview & KHÔNG render MP4 final mặc định)* → Đóng gói Smart Hybrid bằng `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-voice>\<ten-du-an>-9x16-Premiere-Project" --fps 60 --validate` → Nghiệm thu `XML VALIDATION PASSED` & `HUONG-DAN-MO-PREMIERE.txt`. **KHÔNG chạy `youtube-seo-metadata` cho bản `9:16`.**

---

## CHẾ ĐỘ DỌC THUẦN `9:16` — PHONG CÁCH `CREATIVE MODE` TƯ LIỆU THỰC TẾ, KHÔNG HÌNH VẼ MINH HOẠ & KHÔNG HOẠT HÌNH (MẪU 5D — `1080×1920 @ 60fps`)

Áp dụng khi người dùng yêu cầu dựng thẳng **Video Documentary Dọc `9:16` (`1080×1920 @ 60fps` — TikTok / Reels / YouTube Shorts)** từ `kich-ban.docx` + `voice.wav` **không qua `16:9`**, giữ trọn nhận diện **khung viền, text highlight & thẻ chữ của Mẫu 5** nhưng **KHÔNG dùng hình vẽ minh hoạ hay hoạt hình**:

1. **Giữ Trọn Đặc Trưng `Creative Mode` — Chỉ Bỏ Hình Vẽ Minh Hoạ & Hoạt Hình:**
   - **Những gì BẮT BUỘC GIỮ NGUYÊN (100% chất liệu `Creative Mode` của Mẫu 5):**
     - Nền giấy kem `#EFE9D9` *(cảnh kết có thể dùng nền xanh đậm `#136636`)*, viền mực đen `#0F0F0F` dày `4px–5px`, bóng đổ khối cứng lệch góc cam `#E85A1F` (tối đa `1` khối tiêu điểm/cảnh), bo cong nhẹ `4` góc (`18px–24px` khung video/báo chí, `12px–16px` thẻ nhỏ, `rx=ry=height/2` cho pill).
     - Đóng khung cửa sổ video / ảnh / báo chí sạch, **quét vệt tô vàng highlight dạ quang (`#F5C518`, `clipPath` trái→phải theo voice)** lên đúng dòng tiêu đề/số liệu liên quan (đo chuẩn toạ độ bằng `read_file` & kiểm chứng `snapshot`).
     - Thẻ pill / callout chữ gọn tối giản (`1–2` nhãn `2–6` từ ở góc ngoài không che chủ thể), pill nguồn chấm đỏ `REC` + pill danh tính người nói cho Soundbite, hoặc **thẻ chữ nhấn mạnh / con số đắt giá (`2–6` từ, font `Be Vietnam Pro` 800–900 / `JetBrains Mono`, WCAG AA)** khi cần chuyển nhịp ngắn; chuyển động ảnh tĩnh nhẹ nhàng (*Ken Burns* `1.00 -> 1.05`) và **SFX dịu đúng nhịp (`0.07–0.24`, tuyệt đối `0` SFX đè lên Soundbites)**.
     - Cấm Unicode emoji (`✓`, `⚡`, `🇻🇳` — dùng icon inline `<svg>` đơn giản khi cần cho pill/tick) và cấm nhãn kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`).
   - **Những gì BỊ LOẠI BỎ (`0%` Hình Vẽ Minh Hoạ & Hoạt Hình):**
     - **KHÔNG** gọi `character-puppet-rig`, `motion-design` hoạt hình hay `image-generator` để vẽ nhân vật, linh vật hay đạo cụ `2.5D Cel-Shaded`.
     - **KHÔNG** dựng đại cảnh `Tầng 2A` vẽ ẩn dụ minh hoạ (`60+` Nhóm Ẩn Dụ SVG, `Sân khấu 2.5D 5 Tầng`, `24+` mô-đun SVG minh hoạ máy móc/bánh răng/két sắt/đồ vật...) và **KHÔNG** dựng `Tầng 2B` (vẽ kể chuyện hoạt hình).
     - Toàn bộ nội dung chính dùng **tư liệu thực tế đã xác minh** (footage thật, **Đoạn trích phóng sự tiếng gốc `Soundbites`** theo tuỳ chọn `[Có / Không]`, ảnh tư liệu thật, chụp báo chí/MXH/công văn thật). Giữ `100%` giọng đọc gốc trong `voice.wav` (chỉ cắt Outro nếu người dùng yêu cầu; nếu bật Soundbites thì đề xuất `2–6` đoạn đắt giá, ghép khe lặng `< -40 dBFS` chuẩn **2-pass `loudnorm`** + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, tự nghe kiểm `join-clip` bằng `read_file`, cắt clip `+0.12s` headroom).
2. **Luật Ưu Tiên Tư Liệu Dạng Dọc (`Vertical-First Sourcing & Framing`):**
   - **Ưu tiên #1 — Nguồn Dọc (`9:16` / `4:5` / `3:4` / Mobile Portrait):**
     - *Video B-Roll & Soundbites dọc:* Tìm video gốc khung dọc (`YouTube Shorts`, `Reels`, `TikTok`, footage quay dọc `height >= width`) đặt trong khung `Creative Mode` hoặc tràn viền phía trên vùng phụ đề kèm `1–2` nhãn pill gọn (`2–6` từ).
     - *Báo chí, bài viết MXH, công văn, tài liệu, biểu đồ:* Ưu tiên chụp/lấy giao diện **mobile dọc (`viewport ~390–430px`)** hoặc tài liệu khổ đứng (`portrait`) đóng khung bo góc viền mực đen gọn phía trên vùng sub (`object-fit: contain`, cấm cắt chữ/đè sticker lên mặt chữ) + vệt tô vàng highlight dạ quang theo voice.
     - Trong `B_ROLL_SHEET.md`, **0** dòng được ghi `Hình vẽ minh hoạ` hay `Tầng 2A/2B`; mọi dòng ghi rõ **`[Nguồn Dọc]`** hoặc **`[Fallback Ngang — lý do]`**.
   - **Fallback Ngang (`16:9` — CHỈ dùng khi không có nguồn dọc đạt chất lượng/độ xác thực tương đương):**
     - *Video B-Roll hành động ngang:* `object-fit: cover` bám chủ thể chính (không cắt mất mặt/nhân vật/chi tiết chính).
     - *Soundbite phóng sự ngang (`16:9`):* Hiển thị nguyên khung `16:9` trong `.cm-broll-win` (`left: 42px; top: 376px; width: 996px; height: 560px`) kèm pill chấm đỏ `REC` phía trên (`top: 290px`) và pill danh tính phía dưới (`top: 970px`); **KHÔNG tạo `.doc-sub-bar` riêng trên `9:16`**. *(Nếu Soundbite là clip dọc `9:16`, dùng cửa sổ dọc bo góc viền đen gọn phía trên vùng sub + pill `REC` trong Safe Zone.)*
     - *Báo chí / ảnh tư liệu / HUD chữ ngang:* Đặt trên nền giấy kem `#EFE9D9` (hoặc nền mờ tĩnh) + cửa sổ bo góc lớn rộng `~95%` viền `#0F0F0F` (`object-fit: contain`) + vệt tô vàng highlight theo voice.
3. **`1` Track Phụ Đề Tiếng Việt TikTok Safe Zone (`compositions/captions.html`):**
   - Toàn bộ khung tư liệu, pill & text nhấn mạnh đặt gọn trong **TikTok Safe Zone** (`assets/TikTok+Safe+Zone.png`) **phía trên vùng sub (`y <= 1350px`, né cột icon phải)**.
   - Bổ sung duy nhất `1` track phụ đề (`compositions/captions.html`) gộp theo trình tự thời gian cả lời dẫn chính lẫn nguyên văn mọi đoạn trích `clip-01..N` (nếu bật Soundbites), tách dòng thông minh **`<= 74` ký tự/cụm** (tối đa `2` dòng/lượt), `Be Vietnam Pro` đậm `~38px`, chữ trắng hộp đen mờ đặt tại vùng Safe Zone (`bottom: ~425px; left: ~56–68px; right: ~164px`).
4. **Quy trình `2` Cổng Duyệt & Đóng Gói Project Premiere Pro `9:16`:**
   - Xuất `B_ROLL_SHEET.md` (`100%` tư liệu thật/text nhấn mạnh, đánh dấu `[Nguồn Dọc]` / `[Fallback Ngang]`, `0` cảnh vẽ minh hoạ) duyệt trước → Chốt `BRIEF.md` (`Cổng 1` + kiểm tra lưới khung hình shot cắt NVENC `-r 30 -g 30 -keyint_min 30`) → Dựng `Storyboard PNG 9:16` (`Cổng 2`) → Code scenes `data-fps="60"` + `captions.html` → `sync-text.mjs --variables` + `npx --yes hyperframes@0.8.181 check` (`0/0` WCAG AA) + soi `snapshot` `100%` pixel bằng `read_file` *(KHÔNG bắt buộc Studio Preview & KHÔNG render MP4 final mặc định)* → Đóng gói Smart Hybrid bằng `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-voice>\<ten-du-an>-9x16-Premiere-Project" --fps 60 --validate` (`ProRes 4444 Alpha .mov` cho phụ đề/overlay khung viền-pill + `H.264 CFR CQ 14 .mp4` cho cảnh nền đặc + Voice/SFX tách track Audio) → Nghiệm thu `XML VALIDATION PASSED` & `HUONG-DAN-MO-PREMIERE.txt`. **KHÔNG chạy `youtube-seo-metadata` cho bản `9:16`.**

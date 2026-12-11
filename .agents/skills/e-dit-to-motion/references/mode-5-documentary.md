# Mode 5: Video Documentary YouTube `16:9` (`1920×1080 @ 60fps`) & Tuỳ Chọn Bản Dọc `9:16`

> Áp dụng toàn bộ lõi quy chuẩn trong [SKILL.md](../SKILL.md) kết hợp toàn bộ quy trình **đối chiếu Voice – Kịch bản, tìm & xác minh nguồn tư liệu YouTube/Báo chí, xuất `B_ROLL_SHEET.md` duyệt trước, render 60fps phân đoạn an toàn, và tuỳ chọn xuất bản dọc `9:16`** dưới đây.

## NGUYÊN TẮC CỐT LÕI VỀ VOICE & KIỂM CHỨNG TƯ LIỆU DOCUMENTARY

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

## GIAI ĐOẠN 1 — ĐỐI CHIẾU VOICE & KỊCH BẢN, TÌM NGUỒN VÀ XUẤT `B_ROLL_SHEET.md` CHỜ DUYỆT

1. **Đồng bộ Kịch bản & Timestamp Voice cấp cụm từ (`VOICE IN–OUT` & Word/Phrase Timestamps):**
   - Dùng `ffprobe` và Whisper (`D:\cache\whisper`) bóc băng ở cấp word/phrase timestamp (`voice_words.json`) để đối chiếu từng câu trong kịch bản với file voice thực tế, ghi nhận mọi chỗ đọc khác kịch bản (nếu có) và lưu mốc giây bắt đầu từng ý/từ khoá để đồng bộ motion ở Giai đoạn 2 (`t >= start_of_phrase + 0.05s`, cấm front-loading).
2. **Tìm kiếm & Xác minh nguồn B-Roll:**
   - Thứ tự ưu tiên: **ƯU TIÊN SỐ 1 LÀ VIDEO TRÊN YOUTUBE** (đúng nhân vật, sự kiện, địa điểm, thời kỳ); chỉ khi không có video phù hợp mới lấy Ảnh tư liệu độ phân giải cao hoặc Tiêu đề bài báo chính thống; đoạn giải thích cơ chế/số liệu trừu tượng đánh dấu `100% Full Motion`.
   - Xuất file `B_ROLL_SHEET.md` gồm 6 cột bắt buộc:
     - Cột 1 (`STT & VOICE IN–OUT`): Mốc chèn trên timeline (`00:14.0 – 00:22.5`).
     - Cột 2 (`Nội dung Voice thực tế & Cảnh báo lệch kịch bản nếu có`).
     - Cột 3 (`Phân loại bản chất tư liệu`): `Video YouTube - Footage thật` / `Video YouTube - Mô hình 3D` / `Ảnh tư liệu thật` / `Tiêu đề bài báo thật` / `Hình minh hoạ` / `100% Full Motion`.
     - Cột 4 (`Link nguồn đã xác minh & Tên video/bài báo` + nguồn thay thế nếu có).
     - Cột 5 (`SOURCE IN–OUT trên Video YouTube nguồn` + mô tả khoảnh khắc hình ảnh tại mốc giây đó).
     - Cột 6 (`Phương án kết hợp Motion`): Cách A tràn viền + Motion xung quanh / Cách B đóng khung hình chữ nhật lớn bo góc nhẹ + Motion xung quanh hoặc đè viền / Evidence Clipping / `100% Full Motion` (kèm tên nhóm trong **`60+` Nhóm Ẩn Dụ Thị Giác** `#1–#60+` hoặc **ẩn dụ/mô-đun mới đề xuất riêng cho chủ đề video** + gợi ý `2–4` ý tưởng mới phối hợp mới & cũ).
3. **ĐIỂM DỪNG DUYỆT BẢNG B-ROLL (BẮT BUỘC):** Trình bày `B_ROLL_SHEET.md` và danh sách điểm lệch voice/kịch bản (nếu có) để người dùng duyệt trước — tuyệt đối chưa tải video hàng loạt hay code cảnh khi chưa duyệt.

---

## GIAI ĐOẠN 2 — TẢI/CẮT B-ROLL & DỰNG MOTION `16:9 @ 60fps` (SAU KHI DUYỆT `B_ROLL_SHEET.md`)

1. **Tải/cắt B-Roll chuẩn keyframe:** Dùng `yt-dlp` / `ffmpeg` qua `D:\cache` cắt đúng `SOURCE IN–OUT`, re-encode bằng GPU NVENC với keyframe đều (`-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart`, fallback `libx264 -threads 0`) để tránh `sparse keyframes` gây đơ seek khi render `60fps`.
2. **Qua đủ 2 cổng duyệt bắt buộc (`Brief` → `Storyboard`):** Chốt `BRIEF.md` → Dựng `boards/storyboard.html` + `STORYBOARD.md` + xuất ảnh PNG/JPG qua Chromium và DỪNG chờ duyệt → Code scenes (`data-fps="60"`), `data-composition-variables`, `npx --yes hyperframes@0.8.181 check` (0 lỗi/0 cảnh báo WCAG AA), `sync-text.mjs --variables`, chụp `hyperframes snapshot` cả lúc chạy & settled frame kiểm chứng 100% pixel qua `read_file` *(KHÔNG bắt buộc mở Studio Preview trừ khi người dùng yêu cầu riêng)*.
3. **Bố cục phân tầng & Đồng bộ:**
   - **Tầng 1 — Có B-Roll / Báo chí *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:** Khung Video B-roll hoặc Ảnh báo chí chiếm **`65%–82%`** khung hình (`16:9`), giữ trọn chủ thể. Với **Báo chí / Tweet chữ ngang**, bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè sticker/video lên chữ**; đặt thanh tóm tắt ở dải footer tách rời bên dưới ảnh, đồng thời **bắt buộc quét vệt tô vàng dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` theo voice)** lên đúng tiêu đề hoặc đoạn nội dung liên quan nhắc tới trong video (đo chuẩn toạ độ từ ảnh gốc bằng `read_file` và kiểm chứng trên snapshot). Video B-roll tối đa `1–2` nhãn pill gọn ở góc ngoài (không nhồi motion rối mắt).
   - **Tầng 2 — Không có B-Roll (`100% Full Motion` — Sân khấu `2.5D 5` Tầng + `2.5D Cel-Shaded` + `24+` Mô-đun Tương Tác):** Dựng đại cảnh trên nền mặc định `#EFE9D9` *(chỉ chuyển bảng màu `creative-mode-noel` khi người dùng yêu cầu rõ tùy chọn Noel; cảnh kết dùng `#136636`)* với bản vẽ chiếm `70%–80%` trọng tâm, **`35%–45%` khoảng thở**, **tối giản chữ `max 6–12` từ/cảnh (`0` bullet list)** từ **`60+` Nhóm Ẩn Dụ Thị Giác (`#1–#60+`) + `2–4` ẩn dụ/mô-đun mới theo chủ đề** (trộn mới + cũ, cập nhật tích luỹ nhóm mới vào `FRAME.md` & `SKILL.md`): **cấm vẽ thô MS-Paint**, tách khớp động **Rigged SVG**, **chủ động sinh bản vẽ 2.5D Cel-Shaded nền `#FFFFFF` 0 chữ (`image-generator` → `extract-cm-illustrations.py` + `illos_qa.png` hoặc `remove-background --device cuda`)** gắn **Sân khấu 5 tầng + `8` Living Idles + `7` Camera 2.5D + `24+` mô-đun SVG động chồng lớp tương tác** (đèn LED nháy, đồng xu/hạt bay parabol, tia quét, khói), kết hợp tuỳ chọn *Blueprint X-Ray Inset* / *Collage chỉ đỏ* / *Thermal Lab HUD* / *3D Matte Three.js*; tâm xoay dùng `svgOrigin: "cx cy"` / FK `svgOrigin: "0 0"`.
   - SFX dịu không át voice: phân cấp âm lượng mềm `0.07–0.24` (`thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime/ping ~0.22–0.24`), không gán SFX thừa ở B-roll tĩnh.
4. **Đóng gói 60fps & Xuất Project Adobe Premiere Pro (`16:9`):**
   - Tạm đóng `hyperframes preview` (nếu có) và chạy bộ đóng gói Smart Hybrid:
     `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-voice>\<ten-final>-16x9-Premiere-Project" --fps 60 --validate`
   - Các cảnh toàn màn hình Documentary/Full Motion xuất thành từng clip H.264 CFR CQ 14 nhẹ mượt (`-g 60 -bf 0`), cảnh overlay nền trong suốt xuất ProRes 4444 Alpha (`.mov`), giữ nguyên Voice & SFX tách track riêng trong `Media/` (KHÔNG xuất MP4 final mặc định).
5. **SEO YouTube `16:9`:** Ngay sau khi đóng gói xong bản ngang `16:9`, tự động chạy skill [youtube-seo-metadata](../../youtube-seo-metadata/SKILL.md) trên transcript timeline cuối để xuất `<ten-final>.youtube-seo.txt` ngay bên trong `<ten-final>-16x9-Premiere-Project/` *(chỉ áp dụng cho bản `16:9`, không chạy cho bản dọc `9:16`)*.

---

## TUỲ CHỌN PHIÊN BẢN DỌC `9:16` (`1080×1920 @ 60fps` CHUẨN TIKTOK / REELS / SHORTS TỪ BẢN `16:9`)

Nếu người dùng yêu cầu làm thêm bản dọc `9:16`:
- **Thời lượng mong muốn:** Cắt đoạn kêu gọi ấn vào link sản phẩm và cắt phần Outro.
1. **Tái sử dụng tài nguyên:** Dùng lại trực tiếp voice, B-roll đã cắt, SFX, `B_ROLL_SHEET.md` và `voice_words.json` từ dự án `16:9` (tạo liên kết / NTFS Directory Junction thư mục `assets/`, tuyệt đối không tải lại từ đầu; mọi cache/temp đặt trong `D:\cache`).
2. **Video to, tối giản chữ:**
   - B-roll gameplay/hành động: crop full màn hình `9:16` (`object-fit: cover`, căn chủ thể).
   - B-roll có chữ ngang (bài báo, tweet, DMCA, HUD): nền mờ tĩnh + cửa sổ bo góc lớn rộng `~95%` (`object-fit: contain`) để không bị cắt mất chữ, **kèm tô vàng dạ quang quét mượt lên đúng dòng tiêu đề hoặc đoạn nội dung liên quan theo voice**.
   - Rút gọn chữ trên hình: bỏ tiêu đề/sub phụ rườm rà, mỗi cảnh B-roll tối đa `1–2` nhãn ngắn (`2–6` từ); cấm in nhãn kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`).
3. **Full Motion đa dạng & Tối giản chữ (`6–12` từ):** Cấm lặp kiểu liệt kê các ô bo góc xếp dọc nối dây hoặc nhồi nhiều chữ. Mỗi cảnh Full Motion phải dùng một ẩn dụ SVG + 2.5D Cel-Shaded tách nền riêng biệt từ **`60+` Nhóm Ẩn Dụ Thị Giác** (kèm `2–4` ẩn dụ/mô-đun mới theo chủ đề nếu phù hợp: bục podium, đồng hồ/tốc độ, mạng nơ-ron, chia đôi VS, radar, X-Ray, khung chat, bàn cờ, la bàn...), chỉ dùng SVG (không dùng emoji), đảm bảo không lỗi dấu và không tràn/lệch khung chữ.
4. **Phụ đề TikTok đơn giản, chuẩn Safe Zone:**
   - Bổ sung `1` track phụ đề tiếng Việt sạch chính tả (lấy từ `B_ROLL_SHEET.md`, đồng bộ theo `voice_words.json`), tối đa `2 dòng/lượt`.
   - Kiểu chữ đơn giản, dễ đọc, KHÔNG hiệu ứng (font `Be Vietnam Pro` đậm `~38px`, chữ trắng trên nền hộp đen mờ), đặt ở độ cao vừa phải né UI đáy và cột icon bên phải TikTok (`bottom ~425px`, né lề phải `~164px`); toàn bộ đồ hoạ/video chính giữ phía trên vùng sub để không bị đè.
5. **Quy trình duyệt & xuất Project Premiere `9:16`:**
   - Dựng và xuất bộ ảnh PNG Storyboard `9:16` để người dùng duyệt trước khi code.
   - Chạy `npx --yes hyperframes@0.8.181 check` đạt `0 lỗi / 0 cảnh báo`, soát snapshot thực tế ở tỷ lệ 100% pixel bằng `read_file`.
   - Đóng gói & xuất **1 bộ Project Adobe Premiere Pro `9:16` riêng** (`<ten-final>-9x16-Premiere-Project/`) bằng `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir-9x16>" --out-dir "<thu-muc-chua-voice>\<ten-final>-9x16-Premiere-Project" --fps 60 --validate` *(Smart Hybrid: phụ đề TikTok/overlay xuất ProRes 4444 Alpha `.mov`, cảnh nền đặc xuất H.264 CFR `.mp4`, tách track Voice/SFX; KHÔNG xuất MP4 final mặc định và KHÔNG chạy `youtube-seo-metadata`)*.

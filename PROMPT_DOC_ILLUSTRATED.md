# Mẫu Câu Chuyên Dụng (Mẫu 5B): Documentary YouTube `16:9 @ 60fps` Kết Hợp Vẽ Minh Hoạ Kể Chuyện `creative-mode` (+ Tuỳ Chọn `9:16`)

> **Hướng dẫn sử dụng:** Đây là phiên bản nâng cấp của **MẪU 5 (Video Documentary YouTube)** kết hợp trực tiếp động cơ **Vẽ Minh Hoạ Kể Chuyện Neo-Brutalist `creative-mode`** (`character-puppet-rig` + `motion-design` + tách nền sprite đa tư thế `extract-cm-illustrations.py` + nhân vật 2D giàn xương 3 lớp `svgOrigin: '0 0'`) **và kỹ năng Chèn Đoạn Trích Phóng Sự & Tư Liệu Có Tiếng Gốc (Documentary Soundbites)**.
> - Phù hợp cho video tài liệu, giải thích chuyên sâu, phóng sự kinh tế/công nghệ/tâm lý/lịch sử cần xen kẽ **B-Roll/Báo chí thật đã xác minh**, **đoạn trích phóng sự/phát ngôn tiếng gốc** (VTV/VTC/phỏng vấn, `2-pass loudnorm` + `15ms` fade + phụ đề tách riêng) với **những phân đoạn được vẽ minh hoạ hoạt hình sống động bám sát từng câu thoại**.
> - Tuân thủ 100% quy tắc lưu trữ dự án tại `D:\Youtube HDD\<ten-du-an>\` và cache tại `D:\cache`.
>
> *Chọn 1 trong 3 bản dưới đây (Phương án A, Phương án B, hoặc Bản Đầy Đủ Độc Lập), thay đường dẫn thực tế rồi chạy.*

---

## PHƯƠNG ÁN A (Gọn — `e-dit-to-motion` + `character-puppet-rig` + `motion-design`)

```text
Áp dụng đồng thời các skill `e-dit-to-motion` (chế độ `mode-5-documentary`), `character-puppet-rig` và `motion-design` để dựng video Documentary 16:9 @ 60fps kết hợp vẽ minh hoạ kể chuyện Creative Mode:
- Kịch bản: "D:\Youtube HDD\ten-du-an\kich-ban.docx"
- Voice gốc: "D:\Youtube HDD\ten-du-an\voice.wav"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (phát ngôn nhân vật, bản tin VTV/VTC, phỏng vấn): [Có — Tự đề xuất 3–8 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Sử dụng đoạn vẽ minh hoạ kể chuyện (Tầng 2B — sprite đa tư thế / nhân vật 2D giàn xương): [Có — 20%–35% theo đúng các đoạn ẩn dụ, tái hiện & giải thích trong kịch bản / Không — chỉ dùng Tầng 1 B-Roll/Báo chí + Tầng 2A 60+ Nhóm Ẩn Dụ SVG]
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đọc kỹ `LESSONS_LEARNED.md` và `FRAME.md` trước khi thực hiện. Đối chiếu voice thực tế cấp cụm từ bằng Whisper (`D:\cache\whisper`), xuất `B_ROLL_SHEET.md` (phân tách rõ 3 lớp: Tầng 1 B-Roll/Báo chí sạch 65%–82% object-fit: contain + tô vàng highlight theo voice & các đoạn `Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` đã bóc băng/nghe kiểm chứng thực tế bằng `read_file` kèm phương án Cold Open PA-A/PA-B nếu phù hợp; Tầng 2A 60+ Nhóm Ẩn Dụ SVG + chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun SVG tương tác mới theo chủ đề, trộn mới + cũ và cập nhật vào FRAME.md & SKILL.md; Tầng 2B Minh Hoạ Kể Chuyện 2.5D Cel-Shaded `creative-mode` kèm danh sách nhân vật/tư thế/đạo cụ cần vẽ, tối giản chữ 6–12 từ/cảnh nếu bật tuỳ chọn — chọn Không thì bỏ qua Tầng 2B, chỉ dùng Tầng 1 + Tầng 2A) duyệt trước, rồi đi qua đủ 2 cổng duyệt (Brief -> Storyboard PNG). Nếu bật trích phóng sự tiếng gốc: chèn đúng vào khe lặng `< -40 dBFS` chuẩn hoá 2-pass FFmpeg `loudnorm` khớp LUFS voice gốc + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, tự kiểm âm mối nối `join-clip` bằng `read_file`, cắt video đồng bộ `+0.12s` headroom, `0` SFX đè lên tiếng gốc; `16:9` dùng khung nâng `.cm-clip-win` + phụ đề nguyên văn `.doc-sub-bar` tách hẳn dưới video chống đè lower-third, còn `9:16` bỏ `.doc-sub-bar` và gộp lời trích vào 1 track `captions.html` Safe Zone tách câu `<= 74` ký tự tối đa 2 dòng. Nếu bật tuỳ chọn vẽ minh hoạ kể chuyện (Tầng 2B): CẤM vẽ thô MS-Paint; sinh sprite/đạo cụ nền #FFFFFF nét mực #0F0F0F dày 6–8px đổ khối cel-shaded 2 tầng 0 chữ bằng `image-generator`, tách nền khử viền trắng bằng `extract-cm-illustrations.py` và kiểm chứng `illos_qa.png` trên 2 nền `#EFE9D9` & `#136636` trước khi code; nhân vật 2D dùng giàn xương 3 lớp (`shadow #C8BFA8 + ink #0F0F0F + body`), bắt buộc `svgOrigin: '0 0'` ở `t=0`, đúng dấu góc tay giơ cao, gắn Sân khấu 2.5D 5 tầng + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D + Disney 60fps, `<clipPath>` & pill `rx=ry=height/2`, 0 CSS `blur`/`drop-shadow`/`mix-blend-mode`, `hyperframes check --browser-gpu` 0/0 + snapshot từng tư thế, cache D:\cache, đóng gói thành bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR, 60fps — KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) vào đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` trên timeline cuối (`voice_shifted_timeline.json`) xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` cho bản 16:9.
```

---

## PHƯƠNG ÁN B (Gọn — Skill Độc Lập `motion-documentary` + `character-puppet-rig` + `motion-design`)

```text
Áp dụng đồng thời các skill `motion-documentary`, `character-puppet-rig` và `motion-design` để dựng video Documentary 16:9 @ 60fps kết hợp vẽ minh hoạ kể chuyện Creative Mode:
- Kịch bản: "D:\Youtube HDD\ten-du-an\kich-ban.docx"
- Voice gốc: "D:\Youtube HDD\ten-du-an\voice.wav"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (phát ngôn nhân vật, bản tin VTV/VTC, phỏng vấn): [Có — Tự đề xuất 3–8 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Sử dụng đoạn vẽ minh hoạ kể chuyện (Tầng 2B — sprite đa tư thế / nhân vật 2D giàn xương): [Có — 20%–35% theo đúng các đoạn ẩn dụ, tái hiện & giải thích trong kịch bản / Không — chỉ dùng Tầng 1 B-Roll/Báo chí + Tầng 2A 60+ Nhóm Ẩn Dụ SVG]
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đọc kỹ `LESSONS_LEARNED.md` và `FRAME.md` trước khi thực hiện. Đối chiếu voice thực tế cấp cụm từ bằng Whisper (`D:\cache\whisper`), xuất `B_ROLL_SHEET.md` (phân tách Tầng 1 B-Roll/Báo chí sạch + tô vàng highlight theo voice & các đoạn `Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` đã bóc băng/nghe kiểm chứng bằng `read_file` kèm phương án Cold Open PA-A/PA-B nếu phù hợp; Tầng 2A 60+ Nhóm Ẩn Dụ SVG + chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật vào FRAME.md & SKILL.md; Tầng 2B Minh Hoạ Kể Chuyện 2.5D Cel-Shaded Creative Mode ghi rõ tư thế/nhân vật/đạo cụ cần vẽ, tối giản chữ 6–12 từ/cảnh nếu bật tuỳ chọn — chọn Không thì bỏ qua Tầng 2B, chỉ dùng Tầng 1 + Tầng 2A) duyệt trước, rồi qua đủ 2 cổng duyệt (Brief -> Storyboard PNG). Nếu bật trích phóng sự tiếng gốc: ghép khe lặng `< -40 dBFS` chuẩn 2-pass `loudnorm` khớp LUFS voice gốc + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, tự kiểm `join-clip` bằng `read_file`, cắt clip `+0.12s` headroom, `0` SFX đè tiếng gốc (`16:9` dùng `.cm-clip-win` + `.doc-sub-bar` tách dưới video chống đè lower-third; `9:16` bỏ `.doc-sub-bar` và gộp lời trích vào 1 track `captions.html` Safe Zone tách câu `<= 74` ký tự tối đa 2 dòng). Nếu bật Tầng 2B (vẽ minh hoạ kể chuyện): CẤM vẽ thô MS-Paint; sinh sprite/đạo cụ nền #FFFFFF nét mực #0F0F0F khép kín 0 chữ bằng `image-generator`, tách nền khử viền trắng & kiểm tra `illos_qa.png` trên 2 nền `#EFE9D9`/`#136636`; nhân vật 2D dùng giàn xương 3 lớp `svgOrigin: '0 0'`, đúng dấu góc tay giơ cao, gắn Sân khấu 2.5D 5 tầng + 8 Living Idles + 24+ mô-đun SVG tương tác + Disney 60fps + `<clipPath>` + SVG pill `rx=ry=height/2`, 0 CSS `blur`/`mix-blend-mode`, `hyperframes check --browser-gpu` 0/0 + snapshot kiểm chứng tư thế, cache D:\cache, đóng gói thành bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR, 60fps — KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) vào đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` trên timeline cuối (`voice_shifted_timeline.json`) xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` cho bản 16:9.
```

---

## BẢN ĐẦY ĐỦ CHI TIẾT (Standalone — Tự Chứa 100% Quy Tắc Không Cần Gọi Skill)

```text
Hãy thực hiện dự án video Documentary định dạng YouTube 16:9 (`1920x1080 @ 60fps`) kết hợp **Vẽ Minh Hoạ Kể Chuyện Phong Cách Neo-Brutalist `creative-mode`** từ:
- **File kịch bản**: `"D:\Youtube HDD\ten-du-an\kich-ban.docx"`
- **File thu âm giọng đọc (Voice gốc)**: `"D:\Youtube HDD\ten-du-an\voice.wav"`
- **Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (phát ngôn nhân vật, bản tin VTV/VTC, phỏng vấn)**: `[Có — Tự đề xuất 3–8 đoạn đắt giá / Không — 100% giọng đọc gốc]`
- **Sử dụng phân đoạn vẽ minh hoạ kể chuyện (Tầng 2B — sprite đa tư thế / nhân vật 2D giàn xương)**: `[Có — 20%–35% toàn bộ các đoạn ẩn dụ, tái hiện sự kiện không có footage, giải thích cơ chế & hành vi con người / Không — bỏ qua Tầng 2B, chỉ dùng Tầng 1 B-Roll/Báo chí + Tầng 2A 60+ Nhóm Ẩn Dụ SVG]`
- **Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro)**: `[Không / Có]`

Bắt buộc đọc kỹ `.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`, `.agents/skills/character-puppet-rig/SKILL.md` và `LESSONS_LEARNED.md` ở thư mục gốc workspace trước khi thực hiện. Toàn bộ cache, model Whisper (`D:\cache\whisper`), trình duyệt tạm và frame cache render đặt tại `D:\cache` (tuyệt đối không lưu tạm sang ổ `C:`).

---

### I. NGUYÊN TẮC CỐT LÕI VỀ VOICE, ĐOẠN TRÍCH TIẾNG GỐC & KIỂM CHỨNG TƯ LIỆU DOCUMENTARY (BẮT BUỘC TUÂN THỦ 100%)
1. **Lấy VOICE THỰC TẾ làm chuẩn tuyệt đối:** Tuyệt đối KHÔNG tự ý cắt lời, đổi thứ tự câu, tăng/giảm tốc độ đọc, viết lại nội dung hay tạo giọng AI thay thế nếu chưa được tôi đồng ý. *(Nếu bật chế độ chèn đoạn trích phóng sự/tư liệu có tiếng gốc, chỉ chèn vào khe lặng tự nhiên `< -40 dBFS` giữa 2 câu/2 ý và giữ nguyên 100% lời dẫn còn lại; chỉ áp dụng Cold Open `PA-B` thay câu dẫn ngắn mở đầu khi tôi chọn duyệt ở Cổng Duyệt.)*
2. **Phân biệt rõ 2 hệ Timecode trong toàn bộ dự án:**
   - `VOICE IN–OUT`: Vị trí chèn hình trên timeline video của tôi (tính theo mốc giây thực tế của file voice).
   - `SOURCE IN–OUT`: Khoảng thời gian cần cắt lấy ở trong video nguồn (VD: lấy từ `01:12.0` đến `01:20.5` của video YouTube gốc).
3. **Xác minh thực tế & Không bịa đặt:**
   - Mọi gợi ý ban đầu chỉ là đề xuất: bắt buộc phải bóc băng đối chiếu trực tiếp với file voice, kiểm tra trực tiếp video nguồn và căn lại điểm cắt chuẩn xác.
   - Ưu tiên tư liệu đúng nhân vật, sự kiện, địa điểm, thời kỳ lịch sử. Video bổ sung ưu tiên YouTube có link thật và `SOURCE IN–OUT` rõ ràng. **TUYỆT ĐỐI KHÔNG bịa link, không bịa tiêu đề báo, không bịa số liệu hoặc cảnh quay.**
   - Nếu lời đọc trong voice khác kịch bản hoặc có thông tin lệch: phải báo cáo đúng mốc `VOICE IN–OUT` để tôi quyết định. **TUYỆT ĐỐI KHÔNG âm thầm sửa chữ hiển thị trên hình trong khi vẫn giữ nguyên lời đọc gây mâu thuẫn giữa hình và tiếng.**

---

### II. GIAI ĐOẠN 1 — ĐỐI CHIẾU VOICE & KỊCH BẢN, TÌM NGUỒN VÀ XUẤT `B_ROLL_SHEET.md` DUYỆT TRƯỚC
1. **Đồng bộ Kịch bản & Timestamp Voice cấp cụm từ (`VOICE IN–OUT` & `voice_words.json`):**
   - Dùng `ffprobe` và Whisper (`D:\cache\whisper`) bóc băng ở cấp **word/phrase timestamp** để đối chiếu từng câu trong kịch bản với file voice thực tế, ghi nhận mọi chỗ đọc khác kịch bản (nếu có) và lưu mốc giây từng cụm từ để đồng bộ `t >= start_of_phrase + 0.05s`.
2. **Phân bổ hợp lý 3 loại hình ảnh, Tuyển chọn Đoạn Trích Tiếng Gốc (`Soundbites`) & Xuất `B_ROLL_SHEET.md` (6 cột bắt buộc):**
   - **Tầng 1 (B-Roll thật / Báo chí thật / Đoạn Trích Phóng Sự có tiếng gốc):** Ưu tiên số 1 cho tư liệu sự kiện, nhân vật, địa danh, bằng chứng báo chí có thật trên YouTube / báo chính thống. Nếu bật chế độ Soundbites, chủ động đề xuất **`3–8` đoạn trích có tiếng gốc đắt giá** (`2.5s–18s`/đoạn, tổng `8%–18%` thời lượng — phát ngôn nhân vật trung tâm, phỏng vấn cơ quan chức năng/chuyên gia/nhân chứng, bản tin VTV24/VTC14...). Tải audio nguồn (`.m4a` về `D:\cache`) → Whisper CUDA lát ngắn (`vad_filter=False, condition_on_previous_text=False` chống lặp trên nhạc nền bản tin) → **nghe thử từng ứng viên bằng `read_file`** + soát khung hình trước khi ghi vào `B_ROLL_SHEET.md`. Với đầu video (`00:00`), nếu lời mở dẫn tới câu nói thật, đề xuất rõ `PA-A` (chèn trước `00:00`, giữ 100% voice) và `PA-B` (Cold Open thay câu dẫn nhại tại khe lặng kế tiếp) để tôi chọn.
   - **Tầng 2A (`100% Full Motion` — `60+` Nhóm Ẩn Dụ Thị Giác & Mô-đun mới theo chủ đề):** Dùng cho số liệu so sánh, biểu đồ đường/cột, bản đồ, bảng điều tra nối dây đỏ, phễu dòng tiền, máy ép/bánh răng/két sắt/bể rò rỉ/Lab HUD/mạng nơ-ron/bàn cờ... (đồng thời **chủ động gợi ý thêm `2–4` ẩn dụ hoặc mô-đun SVG tương tác mới phù hợp chủ đề video**, trộn mới + cũ và lưu tích luỹ nhóm hay vào `FRAME.md` & `SKILL.md`).
   - **Tầng 2B (`Minh Hoạ Kể Chuyện Creative Mode` — ĐỘNG CƠ VẼ HOẠT HÌNH 60fps — CHỈ ÁP DỤNG KHI BẬT TUỲ CHỌN `Có`; nếu chọn `Không` thì bỏ qua Tầng 2B, chỉ triển khai Tầng 1 + Tầng 2A):** Chủ động đánh dấu cho các phân đoạn:
     + Câu chuyện ngụ ngôn / ẩn dụ mở đầu hoặc kết nối ý (`parable`, ví von);
     + Tái hiện tình huống lịch sử/đời sống không có video thật (`historical / behavioral reenactment`);
     + Tâm lý học, hành vi người tiêu dùng, cuộc đối thoại hay xung đột nhân vật khó diễn đạt bằng biểu đồ khô khan.
   - Xuất `B_ROLL_SHEET.md` trong thư mục dự án gồm **6 cột**:
     1. `STT & VOICE IN–OUT` (VD: `00:14.0 – 00:22.5`, kèm `SPLICE AT` khe lặng cho Soundbite).
     2. `Nội dung Voice thực tế / Nguyên văn Soundbite & Cảnh báo lệch kịch bản (nếu có)`.
     3. `Phân loại bản chất tư liệu`: `Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` / `Video YouTube - Footage thật` / `Video YouTube - Mô hình 3D` / `Ảnh tư liệu thật` / `Tiêu đề bài báo thật` / `100% Full Motion (60+ Nhóm Ẩn Dụ / Mới Theo Chủ Đề)` / `Minh Hoạ Kể Chuyện (2.5D Cel-Shaded Creative Mode)`.
     4. `Link nguồn đã xác minh (Tầng 1) hoặc Bộ Nhân Vật/Bối Cảnh (Tầng 2B)`.
     5. `SOURCE IN–OUT trên Video nguồn` (hoặc mô tả diễn biến cảnh vẽ theo từng nhịp câu thoại).
     6. `Phương án kết hợp Motion & Danh sách Asset/Tư thế cần sinh`: Ghi rõ `.cm-clip-win` + `.doc-sub-bar` / Cách A / Cách B / Evidence Clipping / Tên nhóm trong `60+` Nhóm Ẩn Dụ (hoặc ẩn dụ/mô-đun mới đề xuất riêng cho chủ đề video), hoặc liệt kê cụ thể **ý tưởng ẩn dụ + các tư thế sprite cần vẽ + hành động nhân vật 2D** cho đoạn Minh Hoạ Kể Chuyện.
3. **ĐIỂM DỪNG DUYỆT `B_ROLL_SHEET.md` (BẮT BUỘC):**
   - Trình bày `B_ROLL_SHEET.md` và danh sách điểm lệch voice/kịch bản (nếu có) để tôi duyệt trước — **tuyệt đối chưa tải video hàng loạt hay sinh ảnh hàng loạt khi chưa duyệt.**

---

### III. GIAI ĐOẠN 2 — BỘ 6 NGUYÊN TẮC VÀNG ĐỂ HÌNH VẼ MINH HOẠ ĐẸP, TRỰC QUAN, BÁM SÁT NỘI DUNG (`60fps`)
*(Nếu chọn `Không` cho tuỳ chọn vẽ minh hoạ kể chuyện ở trên, bỏ qua phần nhân vật giàn xương & sprite kể chuyện Tầng 2B trong Nguyên tắc 1–4; vẫn tuân thủ 100% quy chuẩn `2.5D Cel-Shaded` cấm vẽ thô MS-Paint cho Tầng 2A cùng Nguyên tắc 5–6.)*

1. **Nguyên tắc 1 — Bám sát nội dung `1-1` & Tối Giản Chữ (`6–12` Từ / Khung Hình — `Show, Don't Write`):**
   - Mỗi đoạn `Minh Hoạ Kể Chuyện` phải dịch trực tiếp ý nghĩa cốt lõi của câu nói thành **1 ẩn dụ thị giác hành động cụ thể** (nhân vật bước vào/thoát ra, đặt lên bàn cân, đổ đầy rồi cạn dần, mở cánh cửa, leo dốc `+1%`...), tuyệt đối KHÔNG vẽ ảnh minh hoạ chung chung đứng im, KHÔNG làm cảnh hộp chữ tĩnh, và **KHÔNG nhồi bullet list / hộp chữ tràn lan lên chi tiết**.
   - Bố trí **nhân vật/hành động chính chiếm `70%–80%` trọng tâm sân khấu** theo kiến trúc **Sân khấu 2.5D 5 Tầng** (kèm `8` Living Idles, `24+` mô-đun SVG tương tác và `7` Camera 2.5D), tuân thủ **Squint Test** (`1` tiêu điểm lớn gấp `3–5×` chi tiết phụ), chừa **`35%–45%` khoảng thở** nền giấy kem `#EFE9D9`, giữ **tối đa `6–12` từ tổng/khung hình** (`1` tiêu đề/số liệu `2–5` từ + `0–2` chip `1–3` từ).

2. **Nguyên tắc 2 — Cấm vẽ thô kiểu MS-Paint (`Ban MS-Paint Primitives`) & Tạo Hình `2.5D Cel-Shaded`:**
   - **TUYỆT ĐỐI KHÔNG** tự vẽ máy móc, két sắt, thùng chứa, động vật, đồ vật phức tạp hay nội thất (ghế sofa, bàn làm việc, cây cối, xe cộ...) bằng vài thẻ `<ellipse>`, `<circle>`, `<rect>` thô cứng.
   - Kết hợp nhuần nhuyễn **2 động cơ vẽ chuẩn**:
     + **Động cơ A — Sprite & Đạo cụ `2.5D Cel-Shaded` (`image-generator`):** Sinh từng tư thế nhân vật/linh vật/đạo cụ riêng biệt trên **nền trắng tinh `#FFFFFF`** chừa biên rộng, **nét viền mực đen `#0F0F0F` dày `6–8px` khép kín 100%**, đổ khối sáng–tối 2 tầng cel-shading có chiều sâu isometric 3/4 trong bảng màu Neo-Brutalist (`#EFE9D9`, `#E4DCC4`, `#6E747C`, `#F06CA8`, `#F5C518`, `#E85A1F`, `#1F8A4C`, `#136636`), **0 gradient loang, 0 bóng mềm, 0 chữ thừa bên trong ảnh sinh ra**. Hỗ trợ **Multi-Pose Sprites** (`2–3` tư thế) & **Multi-Part Illustrated Rigs** (tách thân tĩnh + bộ phận xoay/dập/nhảy), khoá chặt nhận dạng giữa mọi file.
     + **Động cơ B — Nhân vật Người 2D Giàn Xương 3 Lớp (`shadow + ink + body`):** Vẽ nhân vật tối giản bằng hệ 10 khớp xương phân cấp (`pelvis -> torso -> head + uarmL/R -> farmL/R + thighL/R -> shinL/R`) gồm 3 lớp chồng khít trong cùng `viewBox` `1:1` sân khấu: lớp 1 `shadow` (`#C8BFA8`, lệch `dx=+7, dy=+7`), lớp 2 `ink` (`#0F0F0F`, dày hơn thân `+10px` tạo viền mực liền mạch không lộ ranh giới khớp), lớp 3 `body` (thân `#FFFFFF` không viền, chi sau `#E4DCC4` tạo chiều sâu, tách riêng biểu cảm mắt mở/nhướng/nháy mắt và miệng cười/ngang cùng đạo cụ cầm tay).

3. **Nguyên tắc 3 — Tách nền sạch tuyệt đối & Cổng kiểm định `illos_qa.png` bắt buộc:**
   - Xử lý toàn bộ ảnh sinh từ `image-generator` qua script tách nền chuẩn (`scripts/extract-cm-illustrations.py`): đóng khe nét mực `< 5px` bằng `MORPH_CLOSE (5×5)` → flood-fill nền trắng bên ngoài từ 4 mép → loại bỏ các hốc trắng trung tính kín (`max(R,G,B)-min(R,G,B) < 10`, diện tích `> 450px` như khe gầm bàn/vòng đuôi cuộn) mà vẫn giữ nguyên màu kem ấm/ánh mắt bên trong → làm mượt biên 1–2px và kéo màu bán trong suốt về mực `#0F0F0F` để không dính viền trắng (halo).
   - **BẮT BUỘC xuất `D:\cache\<proj>\illos_qa.png` ghép mọi sprite đã tách nền lên nền thử đôi (`#EFE9D9` kem + `#136636` xanh rừng) và mở kiểm tra trực tiếp bằng `read_file` trước khi đưa vào code cảnh.** Ảnh nào thủng ruột hoặc lem viền phải chỉnh/sinh lại ngay.

4. **Nguyên tắc 4 — Giàn Xương Khớp Chính Xác (`svgOrigin: '0 0'`) & Hoạt Hoạ Disney `60fps`:**
   - **CẤM TUYỆT ĐỐI `transformOrigin: '0px 0px'` trên SVG `<g>` xương khớp** (GSAP tính theo góc trên-trái `getBBox()`, làm lệch lìa thân khỏi hông khi xoay). Mọi thẻ `<g id="...-bone">` lồng trong `<g transform="translate(jx, jy)">` **BẮT BUỘC khởi tạo ở `t = 0` với `{ svgOrigin: '0 0' }`**. Thu gọn ổ khớp vai/hông `±3px`, thêm khớp tròn hông (`pelvisR`) và tâm cổ `(0, -120)`.
   - **Đúng dấu góc SVG thuận chiều kim đồng hồ:** Chi hướng xuống `+y` quay góc **âm** sang phải (`+x`), góc **dương** sang trái (`-x`); lưng hướng lên `-y` quay góc **dương** nghiêng phải (`+x`). Vì vậy tư thế giơ hai tay nâng tạ / ăn mừng hình chữ V bắt buộc **`uarm-l` dương (`+135°..+146°`)** và **`uarm-r` âm (`-135°..-146°`)** để tay mở rộng, không bắt chéo qua đầu.
   - Áp dụng đầy đủ nguyên lý **Disney (`motion-design`) ở `60fps`**: Anticipation (nhún gối trước khi bật), Squash & Stretch (neo gót/chân `transformOrigin: 50% 90%`), quỹ đạo parabol + hạt văng khi tiếp đất (`elastic.out(1, 0.5)`), `Living Idle` (thở, nhấp nháy mắt, bay nhẹ), chu kỳ chạy/đi bộ hình sin ngược pha tay-chân, **tách hộp/lọ kính thành 2 lớp (sau & trước nhân vật)** để nhân vật ngồi bên trong và trèo qua thành hộp thật, và luôn dùng `<clipPath>` cắt gọn mọi chi tiết trượt ngang/dọc (sóng, dải mực, vạch kẻ đường, cột mực tăng giảm) không tràn ra khỏi khung bo góc.

5. **Nguyên tắc 5 — Mỹ thuật `Creative Mode`, Bố Cục Phân Tầng Sạch, Tiếng Việt & Tối Ưu GPU Fast-Capture:**
   - **Mỹ thuật Creative Mode:** Nền giấy kem `#EFE9D9` (nền phụ `#E4DCC4`) kèm lưới kỹ thuật `64×64px` và 4 góc bo khung mực đen `#0F0F0F` (`rx: 14px`, **KHÔNG** vẽ thanh `.cm-topbar` / `.cm-footer`); riêng cảnh kết cuối dùng nền xanh rừng thẫm `#136636` lưới kem. Viền mực `#0F0F0F` dày `4px–6px`, tối đa `2–3` màu nhấn/cảnh (`#1F8A4C`/`#136636`, `#F06CA8`, `#E85A1F`/`#B83B0B`, `#F5C518`), mỗi khung hình chỉ có **tối đa `1` khối tiêu điểm đổ bóng cứng cam `#E85A1F`**.
   - **Bo góc đúng chuẩn trên cả CSS & SVG:** Khung lớn/B-roll/hũ/bảng (`border-radius / rx: 18px–24px`), thẻ nhỏ (`12px–16px`). **Riêng thẻ pill vẽ bằng `<rect>` trong SVG bắt buộc ghi rõ `rx = ry = height / 2` (CẤM `rx="999"` trên SVG `<rect>` vì dễ méo thành hình elip bầu dục).**
   - **Tối ưu GPU Fast-Capture:** Tuyệt đối **0 CSS `filter: blur(...)`, 0 CSS `drop-shadow(...)`, 0 CSS `mix-blend-mode`** (với highlight bài báo trên nền sáng, nướng sẵn lát multiply bằng PIL hoặc giữ thuần hình học SVG để `drawelement capture · hardware gpu` đạt tốc độ tối đa `~60s/phút video`).
   - **Phân tầng sạch Tầng 1 (B-Roll / Báo chí / Trích Phóng Sự có tiếng gốc):** Video/Báo chí chiếm `65%–82%` khung `16:9` (bo góc `18px–24px`), giữ trọn chủ thể, tối đa `1–2` pill gọn ở góc ngoài; **với Trích Phóng Sự / Phát ngôn tiếng gốc (`clip-01..N`)**: ghép âm thanh chuẩn **FFmpeg 2-pass `loudnorm`** khớp đúng Integrated LUFS voice gốc (không re-loudnorm voice gốc) + `15ms` fade đầu/cuối tại khe lặng `< -40 dBFS` → tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, **nghe kiểm thử `join-clip-01..N.mp3` bằng `read_file`**, cắt video đồng bộ `+0.12s` tail headroom, nâng cửa sổ `.cm-clip-win` (`top: ~66px; height: ~860px`) + pill chấm đỏ `REC`, đặt **thanh phụ đề nguyên văn `.doc-sub-bar` (nền `#0F0F0F` viền vàng `#F5C518`) tách hẳn dưới khung video** chống đè lower-third/logo đài VTV24/VTC14, và tuyệt đối `0` SFX đè tiếng gốc; **Báo chí/Tweet chữ ngang** phải `object-fit: contain`, cấm crop mất chữ hai mép, cấm đè sticker/nhân vật lên mặt báo, footer tách riêng bên dưới, **quét vệt highlight vàng (`#F5C518`)** đúng dòng tiêu đề/số liệu nhắc tới trong voice (đo toạ độ chuẩn bằng `read_file`).
   - **Tiếng Việt & Sạch Metadata:** Nạp `@font-face` `Be Vietnam Pro` (`600–900`, `line-height: 1.14–1.20`, đủ khoảng hở dấu mũ `Ể, Ằ, Ấ, Ứ, Ộ`) và `JetBrains Mono` (`700–800`) ngay trong `<template><style>` của từng sub-composition & `index.html`; cấm toàn bộ Unicode emoji (`✓`, `⚡`, `🇻🇳` — vẽ bằng inline `<svg>`); cấm in chữ kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`) lên khung hình; 100% chữ đạt tương phản WCAG AA (`#136636`, `#B83B0B`).

6. **Nguyên tắc 6 — Đồng bộ theo `voice_words.json`, SFX Dịu & Quy Trình Duyệt 2 Cổng Bắt Buộc:**
   - **Đồng bộ chặt theo voice (Cấm front-loading):** Mọi sprite, mũi tên, nhãn, đường biểu đồ, hành động nhân vật chỉ kích hoạt tại `t >= start_of_phrase + 0.05s`. SFX cắt khoảng lặng dưới `-38dB` (`4ms` fade-in), âm lượng mềm `0.07–0.24` (`thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime ~0.22`), `preload="auto"` cho SFX.
   - **Quy trình 2 Cổng Duyệt (Cấm nhảy cóc sang code / đóng gói khi chưa duyệt):**
     + **Cổng 1:** Tải/cắt B-Roll YouTube (`SOURCE IN–OUT` -> NVENC keyframe 30 đều chống `sparse keyframes`), trích xuất & kiểm tra `illos_qa.png`, chốt `BRIEF.md` chi tiết rồi **DỪNG** chờ duyệt.
     + **Cổng 2:** Dựng `boards/storyboard.html`, `STORYBOARD.md` + **xuất kèm bộ ảnh PNG/JPG qua Chromium** để xem ngay và **DỪNG** chờ duyệt.
     + **Nghiệm thu & Đóng gói Tự động:** Code sub-compositions (`60fps`, `1` timeline `paused: true` / scene), chạy `sync-text.mjs --variables` (`100%`), chạy `npx --yes hyperframes@0.8.181 check --browser-gpu --timeout 15000` đạt **`0 lỗi / 0 cảnh báo`** (kèm `100%` WCAG AA), **chụp snapshot kiểm tra mọi tư thế nhân vật vẽ minh hoạ + settled frame + vị trí highlight báo chí bằng `read_file`**, rồi đóng gói thẳng ra **1 bộ Project Adobe Premiere Pro Smart Hybrid** vào đúng thư mục chứa voice gốc để tôi tự xem và xuất video *(KHÔNG tự mở Studio Preview và KHÔNG render MP4 final trừ khi tôi yêu cầu riêng)*.

---

### IV. GIAI ĐOẠN 3 — ĐÓNG GÓI PROJECT PREMIERE PRO `60fps` SMART HYBRID & TUỲ CHỌN BẢN DỌC `9:16`
1. **Đóng gói bản `16:9 @ 60fps`:**
   - Tạm đóng `hyperframes preview` (nếu đang mở), thiết lập `$env:TEMP = "D:\cache\temp"`, `$env:TMP = "D:\cache\temp"`, rồi chạy:
     `python .agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py --project "<projDir>" --out-dir "<thu-muc-chua-voice>\<ten-du-an>-Premiere-Project" --fps 60 --validate`
   - Cơ chế Smart Hybrid xuất các cảnh/layer nền trong suốt thành **ProRes 4444 Alpha (`.mov`)**, các cảnh `100% Full Motion` / minh hoạ nền đặc thành **H.264 CFR CQ 14 (`.mp4`)**, giữ nguyên toàn bộ clip B-roll `shot-XX.mp4` / `clip-XX.mp4`, `voice.wav` (hoặc `assets/voice-master.wav`) & `SFX` tách riêng từng track trên Premiere (`XML VALIDATION PASSED`, kiểm chứng `HUONG-DAN-MO-PREMIERE.txt` và contact sheet/snapshot trong `D:\cache` bằng `read_file`), rồi tự động chạy skill `youtube-seo-metadata` (`.agents/skills/youtube-seo-metadata/SKILL.md`) trên **transcript timeline cuối sau ghép đoạn trích (`voice_shifted_timeline.json`)** để xuất `<ten-du-an>.youtube-seo.txt` ngay bên trong `<ten-du-an>-Premiere-Project/` *(chỉ chạy `hyperframes render ...` xuất MP4 khi tôi yêu cầu riêng)*.
2. **Nếu có yêu cầu xuất thêm bản dọc `9:16` (`1080×1920 @ 60fps` chuẩn TikTok / Reels / Shorts):**
   - Cắt đoạn kêu gọi link sản phẩm & Outro (giữ nguyên Cold Open và toàn bộ đoạn trích phóng sự); tái sử dụng `100%` `assets/voice-master.wav` (cắt Outro thành `voice-9x16.wav`), B-Roll/`clip-XX` đã cắt, SFX, `cm_illos/`, `B_ROLL_SHEET.md` và `voice_shifted_timeline.json` qua **NTFS Directory Junction `assets/`**.
   - B-Roll hành động dùng `object-fit: cover`; trích phóng sự tiếng gốc (`clip-01..N`) hiển thị khung `16:9` nguyên vẹn trong `.cm-broll-win` (`left: 42px; top: 376px; width: 996px; height: 560px`) kèm pill `REC` phía trên + pill danh tính người nói phía dưới (**KHÔNG tạo `.doc-sub-bar` riêng trên `9:16`**); báo chí/chữ ngang dùng cửa sổ bo góc rộng `~95%` (`object-fit: contain`) kèm highlight vàng; giữ toàn bộ cảnh vẽ minh hoạ & `60+` Nhóm Ẩn Dụ (cùng ẩn dụ mới theo chủ đề) nằm gọn phía trên vùng phụ đề (`y <= 1350px`, né cột icon phải TikTok `x <= 900px`).
   - Thêm duy nhất `1` track phụ đề tiếng Việt sạch chính tả (`compositions/captions.html` gộp theo trình tự thời gian cả **lời dẫn chính lẫn nguyên văn mọi đoạn trích `clip-01..N`** từ `voice_shifted_timeline.json`, tách dòng thông minh **`<= 74` ký tự/cụm** tránh ngắt giữa cụm từ ghép để luôn gọn tối đa `2` dòng, `Be Vietnam Pro` 800 ~38px, đặt tại vùng Safe Zone `bottom: 425px; left: 56px; right: 164px`), duyệt Storyboard PNG `9:16` → `check` 0/0 + snapshot kiểm chứng bằng `read_file` → đóng gói bằng `export_hyperframes_premiere.py --fps 60 --validate` thành **1 bộ Project Adobe Premiere Pro `9:16`** (`<ten-du-an>-9x16-Premiere-Project/`, ProRes 4444 Alpha cho track phụ đề/overlay + H.264 CFR CQ 14 cho scene nền đặc, KHÔNG chạy `youtube-seo-metadata` và KHÔNG render MP4 final mặc định).
```

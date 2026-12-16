# Bộ 14 Mẫu Câu Ngắn Gọn — PHƯƠNG ÁN B (Mỗi Mẫu 1 Skill Độc Lập)

> **100% logic của bản dài** (`PROMPT_TEMPLATES.md`, `PROMPT_DOC_ILLUSTRATED.md`, `PROMPT_KHUYEN_MAI.md`, `PROMPT_DARK_STORY.md`, `PROMPT_REEDIT_FOREIGN.md`, `PROMPT_3D_TOON_DIORAMA.md`) đã được đóng gói độc lập vào **9 Skill riêng biệt** (`motion-talking-head`, `motion-hands-on`, `motion-voice-off`, `motion-shorts-9x16`, `motion-documentary`, `motion-promo-campaign`, `motion-dark-story`, `motion-reedit-foreign`, `motion-3d-toon-diorama` — kết hợp `character-puppet-rig` & `motion-design` khi vẽ minh hoạ kể chuyện) giống hệt cấu trúc của Mẫu 6 (`tech-review-aroll-broll-premiere`).
> Bạn chỉ cần copy đúng mẫu mình cần (dài `4–6` dòng), thay đường dẫn file đầu vào rồi chạy.

---

## MẪU 1 (Gọn): A-Roll Talking Head + B-Roll (`16:9`)

```text
Áp dụng skill `motion-talking-head` để dựng motion cho video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 2 cổng duyệt (Brief -> Storyboard PNG), phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào lại đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` (16:9) bên trong thư mục `<ten-du-an>-Premiere-Project/`.
```

---

## MẪU 2 (Gọn): A-Roll Tay Cầm Sản Phẩm + B-Roll (`16:9`)

```text
Áp dụng skill `motion-hands-on` để dựng motion cho video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 2 cổng duyệt (Brief -> Storyboard PNG), phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice, không che tay/sản phẩm; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + Blueprint X-Ray), svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào lại đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` (16:9) bên trong thư mục `<ten-du-an>-Premiere-Project/`.
```

---

## MẪU 3 (Gọn): Thuần 100% Voice-Off + B-Roll (`16:9`)

```text
Áp dụng skill `motion-voice-off` để dựng motion cho video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 2 cổng duyệt (Brief -> Storyboard PNG), bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào lại đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` (16:9) bên trong thư mục `<ten-du-an>-Premiere-Project/`.
```

---

## MẪU 4 (Gọn): Video Dọc `9:16` Shorts & TikTok — Voice-Off + B-Roll

```text
Áp dụng skill `motion-shorts-9x16` để dựng motion cho video dọc 9:16:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Tuân thủ tuyệt đối TikTok Safe Zone (`F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png`), làm đúng 2 cổng duyệt (Brief -> Storyboard PNG), bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch & object-fit: contain rộng ~95% + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác), svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA rồi đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào lại đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG render MP4 final mặc định).
```

---

## MẪU 5 (Gọn): Video Documentary YouTube `16:9 @ 60fps` (+ Tuỳ chọn `9:16`)

```text
Áp dụng skill `motion-documentary` để dựng video Documentary 16:9 @ 60fps:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (phát ngôn nhân vật, bản tin VTV/VTC, phỏng vấn): [Có — Tự đề xuất 3–8 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đối chiếu voice thực tế cấp cụm từ, xuất `B_ROLL_SHEET.md` duyệt trước (dùng 60+ Nhóm Ẩn Dụ SVG + chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md; nếu bật Soundbites: đánh dấu `Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` đã bóc băng/nghe kiểm chứng bằng `read_file` kèm phương án Cold Open PA-A/PA-B nếu phù hợp), qua 2 cổng duyệt (Brief -> Storyboard PNG), nếu bật trích phóng sự tiếng gốc thì ghép khe lặng `< -40 dBFS` chuẩn 2-pass `loudnorm` khớp LUFS voice gốc + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, tự kiểm `join-clip` bằng `read_file`, cắt clip `+0.12s` headroom, `0` SFX đè tiếng gốc (`16:9` dùng `.cm-clip-win` + `.doc-sub-bar` tách dưới video chống đè lower-third; `9:16` bỏ `.doc-sub-bar` và gộp lời trích vào 1 track `captions.html` Safe Zone tách câu `<= 74` ký tự tối đa 2 dòng), áp dụng phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA, cache D:\cache, đóng gói thành bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR, 60fps — KHÔNG render MP4 final mặc định) vào đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` trên timeline cuối (`voice_shifted_timeline.json`) xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` cho bản 16:9.
```

---

## MẪU 5B (Gọn): Video Documentary Kết Hợp Vẽ Minh Hoạ Kể Chuyện `creative-mode` (`16:9 @ 60fps` + Tuỳ chọn `9:16`)

```text
Áp dụng đồng thời các skill `motion-documentary`, `character-puppet-rig` và `motion-design` để dựng video Documentary 16:9 @ 60fps kết hợp vẽ minh hoạ kể chuyện Creative Mode:
- Kịch bản: "D:\Youtube HDD\ten-du-an\kich-ban.docx"
- Voice gốc: "D:\Youtube HDD\ten-du-an\voice.wav"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (phát ngôn nhân vật, bản tin VTV/VTC, phỏng vấn): [Có — Tự đề xuất 3–8 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Sử dụng đoạn vẽ minh hoạ kể chuyện (Tầng 2B — sprite đa tư thế / nhân vật 2D giàn xương): [Có — 20%–35% theo đúng các đoạn ẩn dụ, tái hiện & giải thích trong kịch bản / Không — chỉ dùng Tầng 1 B-Roll/Báo chí + Tầng 2A 60+ Nhóm Ẩn Dụ SVG]
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đọc kỹ `LESSONS_LEARNED.md` và `FRAME.md` trước khi thực hiện. Đối chiếu voice thực tế cấp cụm từ bằng Whisper (`D:\cache\whisper`), xuất `B_ROLL_SHEET.md` (phân tách Tầng 1 B-Roll/Báo chí sạch + tô vàng highlight theo voice & các đoạn `Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` đã bóc băng/nghe kiểm chứng bằng `read_file` kèm phương án Cold Open PA-A/PA-B nếu phù hợp; Tầng 2A 60+ Nhóm Ẩn Dụ SVG + gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md; Tầng 2B Minh Hoạ Kể Chuyện `2.5D Cel-Shaded Cutout Puppet Rigging (60fps)` Creative Mode ghi rõ tư thế/nhân vật/đạo cụ cần vẽ, tối giản chữ 6–12 từ/cảnh nếu bật tuỳ chọn — chọn Không thì bỏ qua Tầng 2B, chỉ dùng Tầng 1 + Tầng 2A) duyệt trước, rồi qua đủ 2 cổng duyệt (Brief -> Storyboard PNG). Nếu bật trích phóng sự tiếng gốc: ghép khe lặng `< -40 dBFS` chuẩn 2-pass `loudnorm` khớp LUFS voice gốc + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, tự kiểm `join-clip` bằng `read_file`, cắt clip `+0.12s` headroom, `0` SFX đè tiếng gốc (`16:9` dùng `.cm-clip-win` + `.doc-sub-bar` tách dưới video chống đè lower-third; `9:16` bỏ `.doc-sub-bar` và gộp lời trích vào 1 track `captions.html` Safe Zone tách câu `<= 74` ký tự tối đa 2 dòng). Nếu bật Tầng 2B (vẽ minh hoạ kể chuyện): CẤM hộp/tròn MS-Paint phẳng VÀ CẤM trưng bày 1 ảnh PNG tĩnh rung nguyên khối suốt > 6–10s; sinh tách riêng từng bộ phận động `2.5D Cel-Shaded` nền #FFFFFF nét mực #0F0F0F khép kín 0 chữ bằng `image-generator`, tách nền khử viền trắng (`extract-cm-illustrations.py --hollow` CHỈ cho khung rỗng) & kiểm tra `illos_qa.png` trên 2 nền `#EFE9D9`/`#136636`; nhân vật 2D dùng giàn xương 3 lớp `svgOrigin: '0 0'`, đúng dấu góc tay giơ cao, gắn Sân khấu 2.5D 5 tầng + 8 Living Idles + 24+ mô-đun SVG tương tác + Disney 60fps (`immediateRender: false`, `>= 31px` badge) + `<clipPath>` + SVG pill `rx=ry=height/2`, 0 CSS `blur`/`mix-blend-mode`, `hyperframes check --browser-gpu` 0/0 + snapshot kiểm chứng tư thế, cache D:\cache, đóng gói thành bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR, 60fps — KHÔNG render MP4 final mặc định) vào đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` trên timeline cuối (`voice_shifted_timeline.json`) xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` cho bản 16:9.
```

---

## MẪU 5C (Gọn): Video Documentary Dọc `9:16` Thuần — TikTok / Reels / Shorts (`1080×1920 @ 60fps`, Không Qua Bản `16:9`)

```text
Áp dụng skill `motion-documentary` ở chế độ DỌC THUẦN 9:16 `1080×1920 @ 60fps` (kết hợp `character-puppet-rig` & `motion-design` nếu bật Tầng 2B) để dựng thẳng video Documentary dọc từ đầu:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (ưu tiên clip dọc, không có mới lấy ngang): [Có — Tự đề xuất 2–6 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Sử dụng đoạn vẽ minh hoạ kể chuyện (Tầng 2B — sprite đa tư thế / nhân vật 2D giàn xương): [Có — 20%–35% theo đúng các đoạn ẩn dụ, tái hiện & giải thích trong kịch bản / Không — chỉ dùng Tầng 1 B-Roll/Báo chí + Tầng 2A 60+ Nhóm Ẩn Dụ SVG]
Dựng thẳng khung dọc 9:16 (KHÔNG qua bản 16:9), đối chiếu voice cấp cụm từ (`D:\cache\whisper`), xuất `B_ROLL_SHEET.md` duyệt trước với LUẬT ƯU TIÊN TƯ LIỆU DẠNG DỌC (ưu tiên số 1 video YouTube Shorts/Reels/TikTok dọc, ảnh tài liệu khổ đứng & chụp báo chí/bài viết/biểu đồ giao diện mobile dọc để chữ to rõ, đánh dấu `[Nguồn Dọc]` vs `[Fallback Ngang — lý do]`; CHỈ lấy nguồn ngang 16:9 khi không có nguồn dọc phù hợp: B-roll hành động `object-fit: cover` bám chủ thể, báo chí/chữ ngang đặt trong cửa sổ ~95% `object-fit: contain` chống cắt chữ/đè sticker + tô vàng dạ quang highlight theo voice, gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề + cập nhật FRAME.md). Qua 2 cổng duyệt (Brief -> Storyboard PNG 9:16), nếu bật Soundbites: ghép khe lặng `< -40 dBFS` chuẩn 2-pass `loudnorm` + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json`, nghe kiểm `join-clip` bằng `read_file`, cắt clip `+0.12s` headroom, `0` SFX đè tiếng gốc (clip 16:9 hiển thị gọn trong `.cm-broll-win` + pill `REC`; clip 9:16 dùng khung dọc trên vùng sub; KHÔNG tạo `.doc-sub-bar` riêng). Nếu bật Tầng 2B: CẤM cả MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối; áp dụng `2.5D Cel-Shaded Cutout Puppet Rigging (60fps)` tách riêng từng bộ phận động nền #FFFFFF 0 chữ -> `extract-cm-illustrations.py --hollow` cho khung rỗng + `illos_qa.png`, giàn xương 3 lớp `svgOrigin: '0 0'`. Tuân thủ TikTok Safe Zone (`assets/TikTok+Safe+Zone.png`), toàn bộ đồ hoạ & Sân khấu 2.5D 5 tầng (`2.5D Cel-Shaded Cutout Puppet Rigging 60fps`) + 8 Living Idles + 24+ mô-đun SVG nằm phía trên vùng sub (`y <= 1350px`, tối giản 6–12 từ/cảnh, 0 emoji/metadata) + `1` track phụ đề tiếng Việt `captions.html` gộp Voice & Soundbite (`<= 74` ký tự/cụm, tối đa 2 dòng), `check` 0/0 + snapshot 100% pixel bằng `read_file`, đóng gói Smart Hybrid ra `<ten-du-an>-9x16-Premiere-Project/` (`ProRes 4444 Alpha .mov` cho phụ đề/overlay + `H.264 CFR CQ 14 .mp4` cho cảnh nền đặc, KHÔNG render MP4 final mặc định & KHÔNG chạy `youtube-seo-metadata`).
```

---

## MẪU 5D (Gọn): Video Documentary Dọc `9:16` Thuần — Phong Cách `Creative Mode` Tư Liệu Thực Tế (KHÔNG Hình Vẽ Minh Hoạ & Hoạt Hình — `1080×1920 @ 60fps`)

```text
Áp dụng skill `motion-documentary` (chế độ DỌC THUẦN 9:16 — MẪU 5D: `1080×1920 @ 60fps`, giữ nguyên phong cách Creative Mode khung viền/text highlight/pill của Mẫu 5 nhưng KHÔNG dùng hình vẽ minh hoạ & hoạt hình) để dựng thẳng video từ đầu:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (ưu tiên clip dọc, không có mới lấy ngang): [Có — Tự đề xuất 2–6 đoạn đắt giá / Không — 100% giọng đọc gốc]
Dựng thẳng khung dọc 9:16 (KHÔNG qua bản 16:9), giữ nguyên 100% nhận diện Creative Mode của Mẫu 5 (nền giấy kem #EFE9D9, viền mực đen #0F0F0F 4px–5px, tối đa 1 bóng đổ cứng cam #E85A1F/cảnh, bo cong nhẹ 4 góc 12px–24px / pill `rx=ry=height/2`, đóng khung video/ảnh/báo chí `object-fit: contain` + quét vệt tô vàng dạ quang highlight `#F5C518` theo voice đo chuẩn bằng `read_file`, nhãn pill gọn `1–2` pill `2–6` từ, thẻ chữ/số liệu nhấn mạnh tối giản `2–6` từ & `Be Vietnam Pro` nếu cần chuyển nhịp ngắn, Ken Burns nhẹ `1.00->1.05` cho ảnh tĩnh, SFX dịu `0.07–0.24` & `0` SFX đè Soundbite, 0 emoji/nhãn kỹ thuật), NHƯNG CẤM HÌNH VẼ MINH HOẠ & HOẠT HÌNH: KHÔNG dùng `character-puppet-rig`, `motion-design` hoạt hình hay `image-generator`, KHÔNG dùng `2.5D Cel-Shaded`, KHÔNG dựng `Tầng 2A` (`60+` Nhóm Ẩn Dụ SVG, `Sân khấu 2.5D`, đồ vật/máy móc SVG tự vẽ) hay `Tầng 2B` (vẽ kể chuyện). Toàn bộ nội dung chính dùng TƯ LIỆU THẬT theo LUẬT ƯU TIÊN NGUỒN DỌC (`[Nguồn Dọc]` video Shorts/Reels/TikTok, báo chí/tài liệu chụp mobile dọc; chỉ `[Fallback Ngang]` khi không có nguồn dọc: hành động `object-fit: cover` bám chủ thể, Soundbite `16:9` trong `.cm-broll-win` + pill `REC` + pill người nói và KHÔNG tạo `.doc-sub-bar`, báo chí ngang cửa sổ ~95% `object-fit: contain` + highlight vàng). Bóc băng Whisper (`D:\cache\whisper`), xuất `B_ROLL_SHEET.md` (`0` cảnh vẽ minh hoạ, ghi `[Nguồn Dọc]` vs `[Fallback Ngang — lý do]`) duyệt trước → Qua 2 cổng duyệt (`BRIEF.md` -> `Storyboard PNG 9:16`), ghép Soundbites 2-pass `loudnorm` + `15ms` fade nếu bật (`join-clip` kiểm âm bằng `read_file`, `+0.12s` headroom), thêm `1` track phụ đề `captions.html` gộp Voice + Soundbite (`<= 74` ký tự/cụm, tối đa 2 dòng chuẩn TikTok Safe Zone), `hyperframes check` 0/0 + `snapshot` `read_file`, đóng gói Smart Hybrid ra `<ten-du-an>-9x16-Premiere-Project/` (`ProRes 4444 Alpha .mov` + `H.264 CFR CQ 14 .mp4` + Voice/SFX tách track; KHÔNG render MP4 mặc định & KHÔNG chạy `youtube-seo-metadata`).
```

---

## MẪU 6 (Gọn): Video Review Công Nghệ (`tech-review-aroll-broll-premiere` — Đã có sẵn)

```text
Áp dụng skill `tech-review-aroll-broll-premiere` để edit video review mới:
- A-roll (chọn 1 — 1 file MP4 hoặc file Final Cut Pro XML đã cắt từ Premiere): "F:\Thu-muc-moi\aroll-cut.xml"
- Voice WAV đã xử lý rời (tuỳ chọn, bỏ trống nếu lấy tiếng theo XML/A-roll): ""
- B-roll: "F:\Thu-muc-moi\b-roll"
- Ảnh/Video test camera (nếu có): "F:\Thu-muc-moi\cam-samples"
Làm đúng quy trình 2 cổng duyệt (Brief/EDL -> Storyboard PNG) + `check` 0/0 & `snapshot` QA theo phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md) + nhịp A/B-roll đã chuẩn hoá (nếu đầu vào là Premiere XML thì giữ nguyên 100% các điểm cắt A-roll gốc trên V1/A1), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác), svgOrigin & @font-face trong sub-comp; nếu thiếu B-roll thì tự tìm YouTube cắt chèn đúng nội dung; khi xong KHÔNG xuất file video 4K MP4 mà chỉ đóng gói và xuất bộ Project Adobe Premiere Pro (phương án 1: giữ S-Log3 kèm LUT .cube + ProRes 4444 Alpha + bảo toàn 100% điểm cắt A-roll gốc) cùng `<ten-du-an>.youtube-seo.txt` từ skill `youtube-seo-metadata` ngay bên trong `<ten-du-an>-Premiere-Project/` vào thư mục chứa A-roll/XML đầu vào.
```

---

## MẪU 6B (Gọn): Video Review Công Nghệ Dọc `9:16` — TikTok / Reels / Shorts (`tech-review-aroll-broll-premiere`)

```text
Áp dụng skill `tech-review-aroll-broll-premiere` ở chế độ DỌC 9:16 (TikTok / Reels / Shorts — sequence 2160x3840 hoặc 1080x1920 theo nguồn) để edit video review dọc mới:
- A-roll dọc (chọn 1 — 1 file MP4 dọc hoặc file Final Cut Pro XML 9:16 đã cắt từ Premiere): "F:\Thu-muc-moi\aroll-cut-9x16.xml"
- Voice WAV đã xử lý rời (tuỳ chọn, bỏ trống nếu lấy tiếng theo XML/A-roll): ""
- B-roll: "F:\Thu-muc-moi\b-roll"
- Ảnh/Video test camera (nếu có): "F:\Thu-muc-moi\cam-samples"
Làm đúng quy trình 2 cổng duyệt (Brief/EDL -> Storyboard PNG) + `check` 0/0 & `snapshot` QA theo phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), tuân thủ tuyệt đối TikTok Safe Zone (`assets/TikTok+Safe+Zone.png`: y 160–1440px, trên x 120–960px, dưới x 120–760px), đặt thẻ overlay gọn ở dải trên hoặc dưới-trái, tự động scale B-roll ngang `fit: cover` / báo chí chữ ngang `fit: contain` + tô vàng highlight theo voice, giữ nguyên 100% điểm cắt A-roll gốc trên V1/A1 nếu là XML, Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + svgOrigin & @font-face trong sub-comp; nếu thiếu B-roll thì tự tìm YouTube cắt chèn đúng nội dung; khi xong KHÔNG xuất file MP4 và KHÔNG chạy `youtube-seo-metadata`, chỉ đóng gói và xuất bộ Project Adobe Premiere Pro 9:16 (giữ S-Log3 kèm LUT .cube + ProRes 4444 Alpha dọc + bảo toàn 100% điểm cắt A-roll gốc) vào thư mục chứa A-roll/XML đầu vào.
```

---

## MẪU KHUYẾN MÃI (Gọn): Intro/Outro Talking Head + Thân Voice-Off & Tách Nền Sản Phẩm

```text
Áp dụng skill `motion-promo-campaign` để dựng video khuyến mãi:
- Video gốc (Intro/Outro Talking Head + Thân Voice-Off): "F:\Thu-muc\video-goc.mp4"
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Thư mục asset khuyến mãi: "F:\Thu-muc\assets-khuyen-mai\"
Trích tông màu chủ đạo từ chính asset khuyến mãi, Talking Head gọn nhẹ không che mặt, thân Voice-Off phân tầng (Lớp A/Tầng 1 B-Roll & banner/báo chí sạch 65%–82% object-fit: contain + tô vàng highlight đúng đoạn ưu đãi liên quan theo voice; Lớp B/Tầng 2 Sân khấu 2.5D 5 tầng + 60+ Nhóm Ẩn Dụ & gợi ý thêm 2–4 ẩn dụ mới theo chủ đề + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác; Lớp C sản phẩm tách nền Living Idle + Camera 2.5D), svgOrigin & @font-face trong sub-comp, đi qua 2 cổng duyệt (Brief -> Storyboard PNG) + check 0/0 & snapshot QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) về lại đúng thư mục chứa video gốc để tự xem & xuất video (KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` nếu đầu ra là bản YouTube 16:9.
```

---

## MẪU 8 (Gọn): Kể Chuyện Ẩn Dụ Nền Tối Điểm Vàng (`motion-dark-story`)

```text
Áp dụng skill `motion-dark-story` để dựng video kể chuyện ẩn dụ 9:16 phong cách Dark-Gold Storytelling:
- Đầu vào (Voice / Video / Kịch bản): "F:\Thu-muc\voice-hoac-video.mp4"
Làm đúng quy trình 2 cổng duyệt (Brief -> Storyboard PNG), nền #12100E, ánh sáng SVG gradient (0 blur, 0 mix-blend-mode), nhân vật 2D Rigged SVG viền vàng #E5A93C, phụ đề Lora tô vàng khớp từng cụm thoại Whisper, tuân thủ TikTok Safe Zone, svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA rồi đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) về lại đúng thư mục chứa file đầu vào để tự xem & xuất video (KHÔNG render MP4 final mặc định).
```

---

## MẪU 9 (Gọn): Dựng Lại & Lồng Tiếng Video Nước Ngoài `16:9 @ 60fps` (+ Tuỳ chọn `9:16`)

```text
Áp dụng skill `motion-reedit-foreign` để dựng lại & lồng tiếng video nước ngoài 16:9 @ 60fps:
- Kịch bản tiếng Việt: "D:\Thu-muc-du-an\kich-ban.docx"
- Voice tiếng Việt đã cắt: "D:\Thu-muc-du-an\voice-da-cut.wav"
- Video gốc nước ngoài (source duy nhất): "D:\Thu-muc-du-an\video-goc.mp4"
- Phụ đề gốc của video nguồn (tuỳ chọn): "D:\Thu-muc-du-an\video-goc.en.srt"
- Thư mục xuất thành phẩm: "D:\Thu-muc-du-an"
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts: [Có — Giữ full thời lượng / Có — Cắt đoạn CTA & Outro / Không]
Làm đúng quy trình 2 cổng duyệt (`CUT_SHEET.md` -> `BRIEF.md` -> Storyboard PNG) + `check --strict` 0/0 + Snapshot QA (KHÔNG bắt buộc Studio Preview, KHÔNG xuất MP4 final mặc định), dùng 100% voice VI + 1 source MP4 gốc, giữ tiếng gốc (`loudnorm`) + Vietsub sạch ở [TRÍCH CLIP], chỉ dựng Motion Creative Mode bo góc nhẹ tại Disclaimer & Outro (bản 9:16 tái sử dụng `assets/` qua NTFS Junction, Cover/95% chứa chữ ngang + 1 track phụ đề Safe Zone), đóng gói 60fps Smart Hybrid thành bộ Project Adobe Premiere Pro (`ProRes 4444 Alpha` + `H.264 CFR CQ 14` + `source` tách track, `XML VALIDATION PASSED`, cache D:\cache) vào thư mục đích và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` cho bản 16:9.
```

---

## MẪU 10 (Gọn): Giải Thích Cơ Chế / Kiến Thức Bằng 3D Toon Diorama Thuần Code (`motion-3d-toon-diorama`)

```text
Áp dụng skill `motion-3d-toon-diorama` để dựng video 3D Toon Diorama chuẩn phong cách demo Chống Rung OIS:
- File voice đầu vào: "D:\Thu-muc\voice.wav"
- File kịch bản: "D:\Thu-muc\kich-ban.docx"
- Tỷ lệ khung hình: [9:16 dọc (1080x1920 @ 30fps) / 16:9 ngang (1920x1080 @ 30fps)]
Đọc kỹ `LESSONS_LEARNED.md` và `engine-recipes.md`, bóc băng CUDA (`D:\cache`) đối chiếu 1-1 kịch bản, chuẩn hoá voice `-15.5 LUFS` (`normalize_voice.py`, giữ nguyên 100% nhịp gốc), tạo phụ đề Karaoke 1 dòng khớp kịch bản (`generate_karaoke_chunks.py`). Code thẳng 100% mô hình cắt lớp 3D One-Take (`Three.js + 2-pass GLSL Sobel Ink-Outline + HyperFrames`, ánh sáng pastel không cháy trắng, 0 chữ trong texture, thẻ Callout 3D an toàn Safe Zone — CẤM vẽ storyboard 2D HTML/SVG nháp), chạy `check` 0/0 rồi chụp 10–12 ảnh WebGL 3D thật vào `boards/snaps/` lập `STORYBOARD.md` và **DỪNG LẠI** để tôi check & duyệt toàn bộ các cảnh 3D. Sau khi tôi duyệt, **KHÔNG xuất MP4 demo** mà đóng gói thẳng thành **1 bộ Project Adobe Premiere Pro Smart Hybrid** (`ProRes 4444 Alpha` + `H.264 CFR` + Voice/SFX tách track, kèm `.youtube-seo.txt` nếu 16:9) ngay vào thư mục chứa file voice gốc.
```

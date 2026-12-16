# Bộ Mẫu Câu Giao Diện Giáng Sinh (`creative-mode-noel`)

> **Phiên bản giao diện Noel dùng riêng cho mùa Giáng Sinh** — giữ nguyên **100% quy trình `2` cổng duyệt (`Brief → Storyboard`), kiểm chứng `hyperframes check` 0/0 + `snapshot`, phân tầng `2` loại cảnh (`Tầng 1`: B-Roll/Báo chí sạch `65%–82%`, báo chí chữ ngang `object-fit: contain` cấm cắt chữ/đè sticker + quét tô vàng highlight dạ quang đúng tiêu đề/đoạn liên quan theo voice; `Tầng 2`: Sân khấu 2.5D `5` Tầng + mỹ thuật `2.5D Cel-Shaded Cutout Puppet Rigging (60fps)` tách từng bộ phận động (`extract-cm-illustrations.py --hollow` cho khung rỗng + `illos_qa.png`, cấm cả MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ `6–12` từ/cảnh + `8` Living Idles + `24+` mô-đun SVG tương tác + `7` Camera 2.5D + tuỳ chọn Blueprint X-Ray/Collage), `60+` Nhóm Ẩn Dụ SVG (chủ động gợi ý thêm `2–4` ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật vào `FRAME.md`), bo cong `4` góc nhẹ, `svgOrigin`, `@font-face` trong sub-composition, TikTok Safe Zone, cache `D:\cache` & đóng gói xuất thành `1` bộ Project Adobe Premiere Pro Smart Hybrid (`ProRes 4444 Alpha` + `H.264 CFR CQ 14`) về thư mục gốc để người dùng tự xem & xuất video *(KHÔNG bắt buộc mở Studio Preview và KHÔNG render MP4 final mặc định)***, nhưng khoác hoàn toàn bộ nhận diện **Neo-Brutalist Christmas Editorial**:
> - **Bảng màu chuẩn WCAG AA**: Nền tuyết kem ấm `#F7F2E8` (cảnh tổng kết dùng xanh thông `#145A32`), viền thông đen `#14231B`, nhấn Đỏ thẫm `#C62828` (bóng cứng tiêu điểm), Xanh thông `#1E7A46` / `#145A32`, Vàng lễ hội `#F2B705`, Xanh băng tuyết `#D6EAF8`.
> - **Hoạ tiết Noel tối giản bằng code SVG (không dùng emoji)**: Tuyết rơi nhẹ GSAP sau nền, lá tầm gửi holly (`#1E7A46` + berry `#C62828`), sao 4 cánh `#F2B705`, dải ruy-băng kẻ sọc kẹo `#C62828 / #F7F2E8` tinh tế trên thẻ ưu đãi/quà tặng.
> - **Xem thử trực quan giao diện Noel mẫu (4 khung 16:9)**: Mở bằng trình duyệt file [frame-showcase.html](.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/frame-showcase.html).

---

## MẪU 1 (NOEL): A-Roll Talking Head + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-1-talking-head`) kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Dùng bảng màu Noel (#F7F2E8, #14231B, #C62828, #145A32, #F2B705, #D6EAF8), bo cong 4 góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + tuyết rơi SVG nhẹ không che mặt), svgOrigin & @font-face trong sub-comp, - Chế độ: `mode-1-talking-head` (`creative-mode-noel`) — qua 2 cổng duyệt (Brief -> Storyboard PNG) + `check` 0/0 & `snapshot` QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` (16:9) ngay bên trong thư mục `<ten-du-an>-Premiere-Project/`.
```

---

## MẪU 2 (NOEL): A-Roll Tay Cầm Sản Phẩm + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-2-hands-on`) kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Dùng bảng màu Noel (#F7F2E8, #14231B, #C62828, #145A32, #F2B705, #D6EAF8), bo cong 4 góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice, không che tay/sản phẩm; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + Blueprint X-Ray), svgOrigin & @font-face trong sub-comp, - Chế độ: `mode-1-talking-head` (`creative-mode-noel`) — qua 2 cổng duyệt (Brief -> Storyboard PNG) + `check` 0/0 & `snapshot` QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` (16:9) ngay bên trong thư mục `<ten-du-an>-Premiere-Project/`.
```

---

## MẪU 3 (NOEL): Thuần 100% Voice-Off + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-3-voice-off-16x9`) kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Dùng bảng màu & hoạ tiết SVG Giáng Sinh (`creative-mode-noel`), bo cong 4 góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, - Chế độ: `mode-1-talking-head` (`creative-mode-noel`) — qua 2 cổng duyệt (Brief -> Storyboard PNG) + `check` 0/0 & `snapshot` QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` (16:9) ngay bên trong thư mục `<ten-du-an>-Premiere-Project/`.
```

---

## MẪU 4 (NOEL): Video Dọc `9:16` Shorts & TikTok — Voice-Off + B-Roll

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-4-shorts-9x16`) kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để dựng video dọc 9:16:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Dùng bảng màu & hoạ tiết SVG Giáng Sinh (`creative-mode-noel`), tuân thủ tuyệt đối TikTok Safe Zone (`F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png`), bo cong 4 góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch & object-fit: contain rộng ~95% + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác), svgOrigin & @font-face trong sub-comp, qua 2 cổng duyệt (Brief -> Storyboard PNG) + `check` 0/0 & `snapshot` QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào đúng thư mục chứa video đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final mặc định).
```

---

## MẪU 5 (NOEL): Video Documentary YouTube `16:9 @ 60fps` (+ Tuỳ chọn `9:16`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-5-documentary`) kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để dựng video Documentary 16:9 @ 60fps:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (phát ngôn nhân vật, bản tin VTV/VTC, phỏng vấn): [Có — Tự đề xuất 3–8 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Giữ nguyên 100% chất liệu Documentary (đối chiếu voice cấp cụm từ, xuất `B_ROLL_SHEET.md` duyệt trước dùng 60+ Nhóm Ẩn Dụ SVG + gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md; nếu bật Soundbites: đánh dấu `Trích Phóng Sự / Tư Liệu Có Tiếng Gốc (Soundbite)` nghe kiểm bằng `read_file` + PA-A/PA-B Cold Open, ghép khe lặng `< -40 dBFS` chuẩn 2-pass `loudnorm` + `15ms` edge fade tạo `assets/voice-master.wav` + `voice_shifted_timeline.json` & kiểm âm `join-clip`, `0` SFX đè tiếng gốc, `.cm-clip-win` + `.doc-sub-bar` tách dưới video trên `16:9` / gộp vào 1 track `captions.html` `<= 74` ký tự trên `9:16`, 2 cổng duyệt Brief -> Storyboard PNG + `check` 0/0 & `snapshot` QA), áp dụng phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D) trên bảng màu Noel (#F7F2E8, dây đỏ #C62828, cảnh kết thông xanh #145A32), svgOrigin & @font-face trong sub-comp, cache D:\cache, đóng gói thành bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR, 60fps — KHÔNG render MP4 final mặc định) về đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` trên timeline cuối (`voice_shifted_timeline.json`) xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` cho bản 16:9.
```

---

## MẪU 5C (NOEL): Video Documentary Dọc `9:16` Thuần (`1080×1920 @ 60fps` — Không Qua `16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-5-documentary` — dựng thẳng BẢN DỌC THUẦN 9:16 `1080×1920 @ 60fps`, kết hợp `character-puppet-rig` & `motion-design` nếu bật Tầng 2B) cùng giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để làm video Documentary dọc 9:16 từ đầu:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Chèn xen kẽ đoạn trích phóng sự & tư liệu có tiếng gốc (ưu tiên clip dọc, không có mới lấy ngang): [Có — Tự đề xuất 2–6 đoạn đắt giá / Không — 100% giọng đọc gốc]
- Sử dụng đoạn vẽ minh hoạ kể chuyện (Tầng 2B — sprite đa tư thế / nhân vật 2D giàn xương): [Có — 20%–35% theo đúng các đoạn ẩn dụ, tái hiện & giải thích trong kịch bản / Không — chỉ dùng Tầng 1 B-Roll/Báo chí + Tầng 2A 60+ Nhóm Ẩn Dụ SVG]
Dựng thẳng khung dọc 9:16 (KHÔNG qua bản 16:9), tuân thủ bảng màu & hoạ tiết SVG Noel (`#F7F2E8`, `#14231B`, `#C62828`, thông xanh `#145A32`, `#F2B705`) và TikTok Safe Zone (`assets/TikTok+Safe+Zone.png`). Xuất `B_ROLL_SHEET.md` duyệt trước theo LUẬT ƯU TIÊN TƯ LIỆU DẠNG DỌC (ưu tiên số 1 video YouTube Shorts/Reels/TikTok dọc, ảnh tài liệu khổ đứng & báo chí/bài viết/biểu đồ giao diện mobile dọc; chỉ lấy nguồn ngang khi không có nguồn dọc phù hợp: B-roll hành động `object-fit: cover`, báo chí chữ ngang cửa sổ ~95% `object-fit: contain` + tô vàng `#F2B705` highlight theo voice; ghi rõ `[Nguồn Dọc]` vs `[Fallback Ngang — lý do]`), qua 2 cổng duyệt (Brief -> Storyboard PNG 9:16) + `check` 0/0 & `snapshot` QA, ghép Soundbites 2-pass `loudnorm` + `15ms` fade nếu bật, Tầng 2 Sân khấu 2.5D 5 tầng + `2.5D Cel-Shaded Cutout Puppet Rigging (60fps)` tách từng bộ phận động (`extract-cm-illustrations.py --hollow` cho khung rỗng + `illos_qa.png`, cấm cả MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản 6–12 từ/cảnh nằm trên vùng sub (`y <= 1350px`) + `1` track phụ đề `captions.html` (`<= 74` ký tự/cụm, tối đa 2 dòng), đóng gói Smart Hybrid ra `<ten-du-an>-9x16-Premiere-Project/` (ProRes 4444 Alpha + H.264 CFR, 60fps — KHÔNG render MP4 final mặc định & KHÔNG chạy `youtube-seo-metadata`).
```

---

## MẪU 6 (NOEL): Video Review Công Nghệ → Project Adobe Premiere Pro (`tech-review-aroll-broll-premiere`)

```text
Áp dụng skill `tech-review-aroll-broll-premiere` kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để edit video review mới:
- A-roll (chọn 1 — 1 file MP4 hoặc file Final Cut Pro XML đã cắt từ Premiere): "F:\Thu-muc-moi\aroll-cut.xml"
- Voice WAV đã xử lý rời (tuỳ chọn, bỏ trống nếu lấy tiếng theo XML/A-roll): ""
- B-roll: "F:\Thu-muc-moi\b-roll"
- Ảnh/Video test camera (nếu có): "F:\Thu-muc-moi\cam-samples"
Giữ nguyên nhịp cắt A/B-roll (nếu đầu vào là Premiere XML thì bảo toàn 100% các điểm cắt A-roll gốc trên V1/A1), LUT Sony S-Log3 và quy trình 2 cổng duyệt (Brief/EDL -> Storyboard PNG) + `check` 0/0 & `snapshot` QA; dùng bộ màu & hoạ tiết Giáng Sinh `creative-mode-noel` bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ) (không che mặt/tay), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác), svgOrigin & @font-face trong sub-comp; khi xong KHÔNG xuất file video 4K MP4 mà chỉ đóng gói và xuất bộ Project Adobe Premiere Pro (phương án 1: giữ S-Log3 kèm LUT .cube + ProRes 4444 Alpha + bảo toàn 100% điểm cắt A-roll gốc) cùng file text SEO (.txt) từ skill `youtube-seo-metadata` vào thư mục chứa A-roll/XML đầu vào.
```

---

## MẪU 6B (NOEL): Video Review Công Nghệ Dọc `9:16` → Project Adobe Premiere Pro (`tech-review-aroll-broll-premiere`)

```text
Áp dụng skill `tech-review-aroll-broll-premiere` ở chế độ DỌC 9:16 kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để edit video review dọc mới:
- A-roll dọc (chọn 1 — 1 file MP4 dọc hoặc file Final Cut Pro XML 9:16 đã cắt từ Premiere): "F:\Thu-muc-moi\aroll-cut-9x16.xml"
- Voice WAV đã xử lý rời (tuỳ chọn, bỏ trống nếu lấy tiếng theo XML/A-roll): ""
- B-roll: "F:\Thu-muc-moi\b-roll"
- Ảnh/Video test camera (nếu có): "F:\Thu-muc-moi\cam-samples"
Giữ nguyên nhịp cắt A/B-roll (nếu đầu vào là Premiere XML thì bảo toàn 100% các điểm cắt A-roll gốc trên V1/A1), LUT Sony S-Log3 và quy trình 2 cổng duyệt (Brief/EDL -> Storyboard PNG) + `check` 0/0 & `snapshot` QA; dùng bộ màu & hoạ tiết Giáng Sinh `creative-mode-noel` bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ) nằm gọn trong TikTok Safe Zone (y 160–1440px, trên x 120–960px, dưới x 120–760px, overlay đặt dải trên/dưới-trái, B-roll ngang tự scale `fit: cover` / báo chí `fit: contain` + highlight vàng theo voice), Tầng 2 Sân khấu 2.5D 5 tầng + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + svgOrigin & @font-face trong sub-comp; khi xong KHÔNG xuất file MP4 và KHÔNG chạy `youtube-seo-metadata`, chỉ đóng gói và xuất bộ Project Adobe Premiere Pro 9:16 (giữ S-Log3 kèm LUT .cube + ProRes 4444 Alpha dọc + bảo toàn 100% điểm cắt A-roll gốc) vào thư mục chứa A-roll/XML đầu vào.
```

---

## MẪU KHUYẾN MÃI NOEL: Intro/Outro Talking Head + Thân Voice-Off & Tách Nền Sản Phẩm

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-promo-campaign`) kết hợp giao diện Giáng Sinh `creative-mode-noel` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md`) để dựng video khuyến mãi Noel:
- Video gốc (Intro/Outro Talking Head + Thân Voice-Off): "F:\Thu-muc\video-goc.mp4"
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Thư mục asset khuyến mãi Noel: "F:\Thu-muc\assets-khuyen-mai\"
Ưu tiên phối hợp tông màu nhận diện Giáng Sinh từ chính bộ asset khuyến mãi (hoặc mặc định `creative-mode-noel`), Talking Head gọn nhẹ không che mặt kèm tuyết rơi SVG dịu, thân Voice-Off phân tầng (Lớp A/Tầng 1 B-Roll & banner/báo chí sạch 65%–82% object-fit: contain + tô vàng highlight đúng đoạn ưu đãi liên quan theo voice; Lớp B/Tầng 2 Sân khấu 2.5D 5 tầng + 60+ Nhóm Ẩn Dụ & gợi ý thêm 2–4 ẩn dụ mới theo chủ đề + 2.5D Cel-Shaded Cutout Puppet Rigging 60fps tách từng bộ phận động (extract-cm-illustrations.py --hollow cho khung rỗng + illos_qa.png, cấm cả hộp MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối) + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác; Lớp C sản phẩm tách nền Living Idle + Camera 2.5D), svgOrigin & @font-face trong sub-comp, qua 2 cổng duyệt (Brief -> Storyboard PNG) + `check` 0/0 & `snapshot` QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) về lại đúng thư mục chứa video gốc để tự xem & xuất video (KHÔNG render MP4 final mặc định) và chạy skill `youtube-seo-metadata` xuất `<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` nếu đầu ra là bản YouTube 16:9.
```

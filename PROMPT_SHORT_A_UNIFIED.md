# Bộ 10 Mẫu Câu Ngắn Gọn — PHƯƠNG ÁN A (`e-dit-to-motion` Dùng Chung)

> **100% logic của bản dài** (`PROMPT_TEMPLATES.md`, `PROMPT_DOC_ILLUSTRATED.md`, `PROMPT_KHUYEN_MAI.md`, `PROMPT_DARK_STORY.md`, `PROMPT_REEDIT_FOREIGN.md`) đã được đóng gói vào skill trung tâm **`e-dit-to-motion`** + 8 chế độ trong `references/` (kết hợp `character-puppet-rig` & `motion-design` cho các cảnh vẽ minh hoạ).
> Bạn chỉ cần copy đúng mẫu mình cần (dài `4–6` dòng y như Mẫu 6), thay đường dẫn file đầu vào rồi chạy. *(Các bản prompt dài gốc vẫn giữ nguyên không đụng chạm.)*

---

## MẪU 1 (Gọn): A-Roll Talking Head + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-1-talking-head`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật vào FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + bản vẽ 2.5D Cel-Shaded tách nền cấm vẽ thô MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8), chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube 16:9 kèm cạnh file final.
```

---

## MẪU 2 (Gọn): A-Roll Tay Cầm Sản Phẩm + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-2-hands-on`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật vào FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice, không che tay/sản phẩm; Tầng 2 Sân khấu 2.5D 5 tầng + bản vẽ 2.5D Cel-Shaded tách nền cấm vẽ thô MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + Blueprint X-Ray), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8), chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube 16:9 kèm cạnh file final.
```

---

## MẪU 3 (Gọn): Thuần 100% Voice-Off + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-3-voice-off-16x9`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + bản vẽ 2.5D Cel-Shaded tách nền cấm MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8), chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube 16:9 kèm cạnh file final.
```

---

## MẪU 4 (Gọn): Video Dọc `9:16` Shorts & TikTok — Voice-Off + B-Roll

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-4-shorts-9x16`) để dựng video dọc 9:16:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Tuân thủ tuyệt đối TikTok Safe Zone (`F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png`), làm đúng 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch & object-fit: contain rộng ~95% + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + bản vẽ 2.5D Cel-Shaded tách nền cấm MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào.
```

---

## MẪU 5 (Gọn): Video Documentary YouTube `16:9 @ 60fps` (+ Tuỳ chọn `9:16`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-5-documentary`) để dựng video Documentary 16:9 @ 60fps:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đối chiếu voice thực tế cấp cụm từ, xuất `B_ROLL_SHEET.md` duyệt trước (dùng 60+ Nhóm Ẩn Dụ SVG + chủ động gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md) rồi đi qua 3 cổng duyệt (Brief -> Storyboard PNG -> Studio Preview), áp dụng phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + bản vẽ 2.5D Cel-Shaded tách nền cấm MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 Camera 2.5D), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8 + chung --frames-cache-dir), chỉ xuất duy nhất 1 file MP4 (mỗi bản) vào đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube cho bản 16:9.
```

---

## MẪU 5B (Gọn): Video Documentary Kết Hợp Vẽ Minh Hoạ Kể Chuyện `creative-mode` (`16:9 @ 60fps` + Tuỳ chọn `9:16`)

```text
Áp dụng đồng thời các skill `e-dit-to-motion` (chế độ `mode-5-documentary`), `character-puppet-rig` và `motion-design` để dựng video Documentary 16:9 @ 60fps kết hợp vẽ minh hoạ kể chuyện Creative Mode:
- Kịch bản: "D:\Youtube HDD\ten-du-an\kich-ban.docx"
- Voice gốc: "D:\Youtube HDD\ten-du-an\voice.wav"
- Tỷ lệ đoạn vẽ minh hoạ kể chuyện gợi ý: [20%–35% / theo đúng các đoạn ẩn dụ, tái hiện & giải thích trong kịch bản]
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đọc kỹ `LESSONS_LEARNED.md` và `FRAME.md` trước khi thực hiện. Đối chiếu voice thực tế cấp cụm từ bằng Whisper (`D:\cache\whisper`), xuất `B_ROLL_SHEET.md` (phân tách rõ 3 lớp: Tầng 1 B-Roll/Báo chí sạch 65%–82% object-fit: contain + tô vàng highlight theo voice; Tầng 2A 60+ Nhóm Ẩn Dụ SVG + gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md; Tầng 2B Minh Hoạ Kể Chuyện 2.5D Cel-Shaded `creative-mode` kèm danh sách nhân vật/tư thế/đạo cụ cần vẽ, tối giản chữ 6–12 từ/cảnh) duyệt trước, rồi qua đủ 3 cổng duyệt (Brief -> Storyboard PNG -> Studio Preview). Với các đoạn vẽ minh hoạ: CẤM vẽ thô MS-Paint; sinh sprite/đạo cụ nền #FFFFFF nét mực #0F0F0F dày 6–8px đổ khối cel-shaded 0 chữ bằng `image-generator`, tách nền khử viền trắng bằng `extract-cm-illustrations.py` và kiểm chứng `illos_qa.png` trên 2 nền `#EFE9D9` & `#136636` trước khi code; nhân vật 2D dùng giàn xương 3 lớp (`shadow #C8BFA8 + ink #0F0F0F + body`), bắt buộc `svgOrigin: '0 0'` ở `t=0`, đúng dấu góc tay giơ cao, gắn Sân khấu 2.5D 5 tầng + 8 Living Idles + 24+ mô-đun SVG tương tác + Disney 60fps, `<clipPath>` & pill `rx=ry=height/2`, 0 CSS `blur`/`drop-shadow`/`mix-blend-mode`, `hyperframes check --browser-gpu` 0/0 + snapshot từng tư thế, tận dụng GPU (`--workers 8 --sdr --fps 60`), chỉ xuất duy nhất 1 file MP4 (mỗi bản) vào đúng thư mục chứa voice gốc và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube cho bản 16:9.
```

---

## MẪU 6 (Gọn): Video Review Công Nghệ (`tech-review-aroll-broll-premiere` — Đã có sẵn)

```text
Áp dụng skill `tech-review-aroll-broll-premiere` để edit video review mới:
- A-roll (chọn 1 — 1 file MP4 hoặc file Final Cut Pro XML đã cắt từ Premiere): "F:\Thu-muc-moi\aroll-cut.xml"
- Voice WAV đã xử lý rời (tuỳ chọn, bỏ trống nếu lấy tiếng theo XML/A-roll): ""
- B-roll: "F:\Thu-muc-moi\b-roll"
- Ảnh/Video test camera (nếu có): "F:\Thu-muc-moi\cam-samples"
Làm đúng quy trình 3 cổng duyệt (Brief/EDL -> Storyboard -> Studio Preview) theo phong cách Creative Mode bo góc nhẹ + 60+ Nhóm Ẩn Dụ SVG (gợi ý thêm 2–4 ẩn dụ/mô-đun mới theo chủ đề, trộn mới + cũ và cập nhật FRAME.md) + nhịp A/B-roll đã chuẩn hoá (nếu đầu vào là Premiere XML thì giữ nguyên 100% các điểm cắt A-roll gốc trên V1/A1), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Sân khấu 2.5D 5 tầng + bản vẽ 2.5D Cel-Shaded tách nền cấm MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác), svgOrigin & @font-face trong sub-comp; nếu thiếu B-roll thì tự tìm YouTube cắt chèn đúng nội dung; khi xong KHÔNG xuất file video 4K MP4 mà chỉ đóng gói và xuất bộ Project Adobe Premiere Pro (phương án 1: giữ S-Log3 kèm LUT .cube + ProRes 4444 Alpha + bảo toàn 100% điểm cắt A-roll gốc) cùng file JSON SEO từ skill `youtube-seo-metadata` vào thư mục chứa A-roll/XML đầu vào.
```

---

## MẪU KHUYẾN MÃI (Gọn): Intro/Outro Talking Head + Thân Voice-Off & Tách Nền Sản Phẩm

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-promo-campaign`) để dựng video khuyến mãi:
- Video gốc (Intro/Outro Talking Head + Thân Voice-Off): "F:\Thu-muc\video-goc.mp4"
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Thư mục asset khuyến mãi: "F:\Thu-muc\assets-khuyen-mai\"
Trích tông màu chủ đạo từ chính asset khuyến mãi, Talking Head gọn nhẹ không che mặt, thân Voice-Off phân tầng (Lớp A/Tầng 1 B-Roll & banner/báo chí sạch 65%–82% object-fit: contain + tô vàng highlight đúng đoạn ưu đãi liên quan theo voice; Lớp B/Tầng 2 Sân khấu 2.5D 5 tầng + 60+ Nhóm Ẩn Dụ & gợi ý thêm 2–4 ẩn dụ mới theo chủ đề + bản vẽ 2.5D Cel-Shaded tách nền cấm MS-Paint + tối giản chữ 6–12 từ/cảnh + 8 Living Idles + 24+ mô-đun SVG tương tác; Lớp C sản phẩm tách nền Living Idle + Camera 2.5D), svgOrigin & @font-face trong sub-comp, đi qua 3 cổng duyệt, chỉ xuất duy nhất 1 file MP4 về lại đúng thư mục chứa video gốc bằng tối đa phần cứng (--workers 8) và chạy skill `youtube-seo-metadata` nếu đầu ra là bản YouTube 16:9.
```

---

## MẪU 8 (Gọn): Kể Chuyện Ẩn Dụ Nền Tối Điểm Vàng (`mode-6-dark-storytelling` / `dark-gold-story`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-6-dark-storytelling`) kết hợp preset `dark-gold-story` để dựng video dọc 9:16:
- Voice/Video đầu vào (hoặc kịch bản): "F:\Thu-muc\voice-hoac-video.mp4"
Dùng nền tối #12100E + đèn spotlight SVG gradient (0 blur, 0 mix-blend-mode) + nhân vật 2D Rigged SVG viền vàng #E5A93C + phụ đề Serif Lora tô vàng từ khoá đồng bộ Whisper, giữ 1 trục ẩn dụ biến thiên liên hoàn, tuân thủ TikTok Safe Zone, svgOrigin & @font-face trong sub-comp, qua 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 về lại đúng thư mục chứa file đầu vào.
```

---

## MẪU 9 (Gọn): Dựng Lại & Lồng Tiếng Video Nước Ngoài `16:9 @ 60fps` (+ Tuỳ chọn `9:16`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-7-reedit-foreign`) để dựng lại & lồng tiếng video nước ngoài 16:9 @ 60fps:
- Kịch bản tiếng Việt: "D:\Thu-muc-du-an\kich-ban.docx"
- Voice tiếng Việt đã cắt: "D:\Thu-muc-du-an\voice-da-cut.wav"
- Video gốc nước ngoài (source duy nhất): "D:\Thu-muc-du-an\video-goc.mp4"
- Phụ đề gốc của video nguồn (tuỳ chọn): "D:\Thu-muc-du-an\video-goc.en.srt"
- Thư mục xuất thành phẩm: "D:\Thu-muc-du-an"
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts: [Có — Giữ full thời lượng / Có — Cắt đoạn CTA & Outro / Không]
Đọc `LESSONS_LEARNED.md` và `FRAME.md` trước khi làm; giữ 100% voice VI thực tế & 100% footage từ 1 source gốc, bảo toàn tiếng gốc (loudnorm -13/-15 LUFS) + Vietsub cho [TRÍCH CLIP], chỉ dựng Motion Creative Mode bo góc nhẹ ở Disclaimer & Outro, qua đủ các cổng duyệt (`CUT_SHEET.md` -> `BRIEF.md` -> Storyboard PNG -> `check --strict` 0/0 + Snapshot + Studio Preview), render 60fps SDR tối đa GPU (--workers 8, cache D:\cache), kiểm chứng ffprobe + ebur128 + contact sheet, chỉ xuất duy nhất 1 MP4 (mỗi định dạng) vào thư mục đích và chạy skill `youtube-seo-metadata` xuất JSON SEO YouTube cho bản 16:9.
```

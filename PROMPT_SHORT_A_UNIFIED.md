# Bộ 8 Mẫu Câu Ngắn Gọn — PHƯƠNG ÁN A (`e-dit-to-motion` Dùng Chung)

> **100% logic của bản dài** (`PROMPT_TEMPLATES.md`, `PROMPT_KHUYEN_MAI.md`, `PROMPT_DARK_STORY.md`) đã được đóng gói vào skill trung tâm **`e-dit-to-motion`** + 7 chế độ trong `references/`.
> Bạn chỉ cần copy đúng mẫu mình cần (dài `4–6` dòng y như Mẫu 6), thay đường dẫn file đầu vào rồi chạy. *(Các bản prompt dài gốc vẫn giữ nguyên không đụng chạm.)*

---

## MẪU 1 (Gọn): A-Roll Talking Head + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-1-talking-head`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), phong cách Creative Mode bo góc nhẹ + 28 Nhóm Ẩn Dụ SVG, phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác chồng lớp), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào.
```

---

## MẪU 2 (Gọn): A-Roll Tay Cầm Sản Phẩm + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-2-hands-on`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), phong cách Creative Mode bo góc nhẹ + 28 Nhóm Ẩn Dụ SVG, phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice, không che tay/sản phẩm; Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác + Blueprint X-Ray), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào.
```

---

## MẪU 3 (Gọn): Thuần 100% Voice-Off + B-Roll (`16:9`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-3-voice-off-16x9`) để dựng video:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Làm đúng quy trình 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), bo góc nhẹ, phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác chồng lớp + Camera 2.5D), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào.
```

---

## MẪU 4 (Gọn): Video Dọc `9:16` Shorts & TikTok — Voice-Off + B-Roll

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-4-shorts-9x16`) để dựng video dọc 9:16:
- Video đầu vào: "F:\Thu-muc\video-goc.mp4"
Tuân thủ tuyệt đối TikTok Safe Zone (`F:\Work\Tài nguyên công việc\TikTok+Safe+Zone.png`), làm đúng 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), bo góc nhẹ, phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch & object-fit: contain rộng ~95% + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 vào lại đúng thư mục chứa video đầu vào.
```

---

## MẪU 5 (Gọn): Video Documentary YouTube `16:9 @ 60fps` (+ Tuỳ chọn `9:16`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-5-documentary`) để dựng video Documentary 16:9 @ 60fps:
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Voice gốc: "F:\Thu-muc\voice.mp3"
- Làm thêm phiên bản dọc 9:16 TikTok/Reels/Shorts (cắt đoạn kêu gọi link sản phẩm & Outro): [Không / Có]
Đối chiếu voice thực tế cấp cụm từ, xuất `B_ROLL_SHEET.md` duyệt trước rồi đi qua 3 cổng duyệt (Brief -> Storyboard PNG -> Studio Preview), áp dụng phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác + Camera 2.5D), svgOrigin & @font-face trong sub-comp, tận dụng tối đa GPU/CPU (--workers 8 + chung --frames-cache-dir) và chỉ xuất duy nhất 1 file MP4 (mỗi bản) vào đúng thư mục chứa voice gốc.
```

---

## MẪU 6 (Gọn): Video Review Công Nghệ (`tech-review-aroll-broll-premiere` — Đã có sẵn)

```text
Áp dụng skill `tech-review-aroll-broll-premiere` để edit video review mới:
- A-roll (chọn 1 — 1 file MP4 hoặc file Final Cut Pro XML đã cắt từ Premiere): "F:\Thu-muc-moi\aroll-cut.xml"
- Voice WAV đã xử lý rời (tuỳ chọn, bỏ trống nếu lấy tiếng theo XML/A-roll): ""
- B-roll: "F:\Thu-muc-moi\b-roll"
- Ảnh/Video test camera (nếu có): "F:\Thu-muc-moi\cam-samples"
Làm đúng quy trình 3 cổng duyệt (Brief/EDL -> Storyboard -> Studio Preview) theo phong cách Creative Mode bo góc nhẹ + nhịp A/B-roll đã chuẩn hoá (nếu đầu vào là Premiere XML thì giữ nguyên 100% các điểm cắt A-roll gốc trên V1/A1), phân tầng 2 loại cảnh (Tầng 1 B-Roll/Báo chí sạch 65%–82%, báo chí object-fit: contain + tô vàng highlight đúng tiêu đề/đoạn liên quan theo voice; Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác), svgOrigin & @font-face trong sub-comp; nếu thiếu B-roll thì tự tìm YouTube cắt chèn đúng nội dung; khi xong KHÔNG xuất file video 4K MP4 mà chỉ đóng gói và xuất bộ Project Adobe Premiere Pro (phương án 1: giữ S-Log3 kèm LUT .cube + ProRes 4444 Alpha + bảo toàn 100% điểm cắt A-roll gốc) vào thư mục chứa A-roll/XML đầu vào.
```

---

## MẪU KHUYẾN MÃI (Gọn): Intro/Outro Talking Head + Thân Voice-Off & Tách Nền Sản Phẩm

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-promo-campaign`) để dựng video khuyến mãi:
- Video gốc (Intro/Outro Talking Head + Thân Voice-Off): "F:\Thu-muc\video-goc.mp4"
- Kịch bản: "F:\Thu-muc\kich-ban.docx"
- Thư mục asset khuyến mãi: "F:\Thu-muc\assets-khuyen-mai\"
Trích tông màu chủ đạo từ chính asset khuyến mãi, Talking Head gọn nhẹ không che mặt, thân Voice-Off phân tầng (Lớp A/Tầng 1 B-Roll & banner/báo chí sạch 65%–82% object-fit: contain + tô vàng highlight đúng đoạn ưu đãi liên quan theo voice; Lớp B/Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động Living Idle & SVG tương tác; Lớp C sản phẩm tách nền Living Idle + Camera 2.5D), svgOrigin & @font-face trong sub-comp, đi qua 3 cổng duyệt và chỉ xuất duy nhất 1 file MP4 về lại đúng thư mục chứa video gốc bằng tối đa phần cứng (--workers 8).
```

---

## MẪU 8 (Gọn): Kể Chuyện Ẩn Dụ Nền Tối Điểm Vàng (`mode-6-dark-storytelling` / `dark-gold-story`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-6-dark-storytelling`) kết hợp preset `dark-gold-story` để dựng video dọc 9:16:
- Voice/Video đầu vào (hoặc kịch bản): "F:\Thu-muc\voice-hoac-video.mp4"
Dùng nền tối #12100E + đèn spotlight SVG gradient (0 blur, 0 mix-blend-mode) + nhân vật 2D Rigged SVG viền vàng #E5A93C + phụ đề Serif Lora tô vàng từ khoá đồng bộ Whisper, giữ 1 trục ẩn dụ biến thiên liên hoàn, tuân thủ TikTok Safe Zone, svgOrigin & @font-face trong sub-comp, qua 3 cổng duyệt (Brief -> Storyboard -> Studio Preview), tận dụng tối đa GPU/CPU (--workers 8) và chỉ xuất duy nhất 1 file MP4 về lại đúng thư mục chứa file đầu vào.
```

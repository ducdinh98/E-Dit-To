# Mẫu Câu Dựng Video Kể Chuyện Ẩn Dụ Nền Tối Điểm Vàng (`dark-gold-story`)

> **Phong cách riêng biệt cho video kể chuyện ngụ ngôn, tâm lý, phát triển bản thân & bài học cuộc sống (`9:16` Shorts/Reels/TikTok hoặc `16:9`)** — tách biệt hoàn toàn với `creative-mode` thường (`#EFE9D9`).
> - **Bảng màu:** Nền đêm `#12100E`, kiến trúc `#1B1713`, nhân vật & chữ `#F5F0E6`, nhấn Vàng Kim `#E5A93C` / `#F2C14E`, bảng nhãn `#EAE2CE`, cảnh báo `#E56B55`.
> - **Ánh sáng & Nhân vật:** Đèn spotlight SVG Gradient (không `blur`, không `mix-blend-mode`), nhân vật 2D Rigged SVG tối giản viền vàng, 1 trục ẩn dụ biến thiên liên hoàn, phụ đề `Lora` Serif tô vàng từ khoá đồng bộ Whisper.
> - **Xem thử giao diện mẫu:** Mở [frame-showcase.html](.agents/skills/hyperframes-creative/frame-presets/dark-gold-story/frame-showcase.html).

---

## PHƯƠNG ÁN A (`e-dit-to-motion` + `mode-6-dark-storytelling`)

```text
Áp dụng skill `e-dit-to-motion` (chế độ `mode-6-dark-storytelling`) kết hợp preset `dark-gold-story` để dựng video dọc 9:16:
- Voice/Video đầu vào (hoặc kịch bản): "F:\Thu-muc\voice-hoac-video.mp4"
Dùng nền tối #12100E + đèn spotlight SVG gradient + nhân vật 2D Rigged SVG viền vàng #E5A93C + phụ đề Serif Lora tô vàng từ khoá đồng bộ Whisper, giữ 1 trục ẩn dụ biến thiên liên hoàn (tích luỹ/suy giảm -> phản chiếu con người -> +1% bứt phá -> End-card Follow), tuân thủ TikTok Safe Zone, svgOrigin & @font-face trong sub-comp, qua 2 cổng duyệt (Brief -> Storyboard) + check 0/0 & snapshot QA, đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào đúng thư mục chứa file đầu vào để tự xem & xuất video (KHÔNG tự mở Studio Preview và KHÔNG render MP4 final trừ khi được yêu cầu riêng).
```

---

## PHƯƠNG ÁN B (Skill Độc Lập `motion-dark-story`)

```text
Áp dụng skill `motion-dark-story` để dựng video kể chuyện ẩn dụ 9:16 phong cách Dark-Gold Storytelling:
- Đầu vào (Voice / Video / Kịch bản): "F:\Thu-muc\voice-hoac-video.mp4"
Làm đúng quy trình 2 cổng duyệt (Brief -> Storyboard PNG), nền #12100E, ánh sáng SVG gradient (0 blur), nhân vật 2D Rigged SVG viền vàng #E5A93C, phụ đề Lora tô vàng khớp từng cụm thoại Whisper, tuân thủ TikTok Safe Zone, svgOrigin & @font-face trong sub-comp, check 0/0 + snapshot QA, rồi đóng gói thành 1 bộ Project Adobe Premiere Pro Smart Hybrid (ProRes 4444 Alpha + H.264 CFR) vào đúng thư mục chứa file đầu vào để tự xem & xuất video (KHÔNG render MP4 final).
```

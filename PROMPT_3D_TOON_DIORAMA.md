# Mẫu Câu Dựng Video 3D Toon Diorama Thuần Code (`motion-3d-toon-diorama`)

> **Chất lượng render/nét mực 3D như bản demo Chống Rung Quang Học OIS (`9:16` TikTok/Reels/Shorts hoặc `16:9` YouTube), NHƯNG thế giới 3D phải dựng đúng theo bối cảnh & nhân vật của từng kịch bản (`Context-First Worldbuilding`) — CẤM rập khuôn mọi video lên cùng một bàn kỹ thuật hay các khối hộp đơn giản.**
> - **Tạo Storyboard bằng ảnh WebGL 3D thật (Cấm nháp 2D HTML):** Agent phân tích đủ bối cảnh, con người, dáng sản phẩm thực từ **File Voice + Kịch Bản**, code thẳng thế giới 3D + cắt lớp (`Three.js + 2-Pass GLSL Sobel Ink-Outline ~2.2px + HyperFrames`), kiểm định `check` 0/0 rồi chụp **`10–12` ảnh WebGL 3D thật** kèm `STORYBOARD.md` để bạn **check & duyệt toàn bộ các cảnh** trước khi đóng gói.
> - **Đầu ra duy nhất tại thư mục chứa file Voice gốc:** Sau khi duyệt Storyboard 3D, **KHÔNG xuất MP4 demo** mà xuất thẳng thành **1 bộ Project Adobe Premiere Pro Smart Hybrid** (`V1` 3D H.264 CFR, `V2` phụ đề ProRes 4444 Alpha `.mov`, `A1–A2` voice `-15.5 LUFS` giữ nguyên nhịp gốc, `A3–A4` SFX; kèm `.youtube-seo.txt` nếu là bản `16:9`) để bạn tự mở kiểm tra và xuất video.

---

## MẪU 1 (Gọn): File Voice + File Kịch Bản (`.docx` / `.txt` / `.md`)

```text
Áp dụng skill `motion-3d-toon-diorama` để dựng video 3D Toon Diorama đạt chất lượng render & nét mực như demo Chống Rung OIS:
- File voice đầu vào: "D:\Thu-muc\voice.wav"
- File kịch bản: "D:\Thu-muc\kich-ban.docx"
- Tỷ lệ khung hình: [9:16 dọc TikTok/Shorts (1080x1920 @ 30fps) / 16:9 ngang YouTube (1920x1080 @ 30fps)]
Đọc kỹ `LESSONS_LEARNED.md`, `AGENTS.md` (Mục 6 — Luật Hiểu Bối Cảnh Kịch Bản) và `.agents/skills/motion-3d-toon-diorama/references/engine-recipes.md`. Bóc băng `voice_words.json` bằng `transcribe_voice_cuda.py` (`D:\cache`), đối chiếu 1-1 kịch bản (nghe kiểm chứng bằng `read_file` nếu có đoạn lệch), chuẩn hoá voice `loudnorm -15.5 LUFS` giữ nguyên 100% thời lượng gốc (`normalize_voice.py`), tạo phụ đề Karaoke 1 dòng chuẩn dấu khớp kịch bản (`generate_karaoke_chunks.py`). **Phân tích kỹ bối cảnh thực tế, nhân vật con người và dáng vật thể thực trong kịch bản để dựng đúng thế giới 3D riêng biệt — CẤM rập khuôn mọi video lên cùng một bàn cắt kỹ thuật hay khối hộp đơn giản**; code thẳng 100% thế giới 3D + cắt lớp liên hoàn One-Take (`Three.js + 2-pass GLSL Sobel Ink-Outline` `diorama-post.js`, ánh sáng pastel cân bằng không cháy trắng, 0 chữ trong CanvasTexture, thẻ Callout 3D an toàn TikTok Safe Zone nếu 9:16 — CẤM vẽ storyboard 2D HTML/SVG nháp), chạy `hyperframes check` 0/0 rồi chụp 10–12 ảnh WebGL 3D thật vào `boards/snaps/` lập `STORYBOARD.md` và **DỪNG LẠI** để tôi check & duyệt toàn bộ các cảnh 3D. Sau khi tôi duyệt, **KHÔNG xuất MP4 demo** mà đóng gói thẳng thành **1 bộ Project Adobe Premiere Pro Smart Hybrid** (`ProRes 4444 Alpha` + `H.264 CFR` + Voice/SFX tách track, kèm `.youtube-seo.txt` nếu 16:9) ngay vào thư mục chứa file voice gốc.
```

---

## MẪU 2 (Gọn): File Voice + Kịch Bản Dán Trực Tiếp Trong Chat

```text
Áp dụng skill `motion-3d-toon-diorama` để dựng video 3D Toon Diorama đạt chất lượng render & nét mực như demo Chống Rung OIS:
- File voice đầu vào: "D:\Thu-muc\voice.wav"
- Tỷ lệ khung hình: [9:16 dọc TikTok/Shorts (1080x1920 @ 30fps) / 16:9 ngang YouTube (1920x1080 @ 30fps)]
- Kịch bản chi tiết:
"""
[Dán toàn bộ kịch bản tiếng Việt vào đây]
"""
Đọc kỹ `LESSONS_LEARNED.md`, `AGENTS.md` (Mục 6 — Luật Hiểu Bối Cảnh Kịch Bản) và `.agents/skills/motion-3d-toon-diorama/references/engine-recipes.md`, bóc băng CUDA (`D:\cache`) đối chiếu 1-1 với kịch bản ở trên, chuẩn hoá voice `-15.5 LUFS` giữ nguyên nhịp gốc, tạo phụ đề Karaoke 1 dòng khớp kịch bản, **phân tích kỹ bối cảnh thực tế, nhân vật con người và dáng vật thể thực trong kịch bản để dựng đúng thế giới 3D riêng biệt — CẤM rập khuôn lên bàn cắt kỹ thuật hay khối hộp đơn giản**, code thẳng thế giới 3D Toon Diorama One-Take (`Three.js + Sobel Ink-Outline + Callout 3D` — CẤM vẽ storyboard 2D HTML nháp), chạy `check` 0/0 rồi chụp 10–12 ảnh WebGL 3D thật vào `boards/snaps/` lập `STORYBOARD.md` và **DỪNG LẠI** chờ tôi check & duyệt từng cảnh 3D. Sau khi tôi duyệt, **KHÔNG xuất MP4 demo** mà đóng gói thẳng thành **1 bộ Project Adobe Premiere Pro Smart Hybrid** (`ProRes 4444 Alpha` + `H.264 CFR` + Voice/SFX tách track, kèm `.youtube-seo.txt` nếu 16:9) ngay vào thư mục chứa file voice gốc.
```

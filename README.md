# Ê Đít Tơ (E-Dit-To) — Hệ Thống Kỹ Năng & Quy Chuẩn Dựng Motion Video Tự Động

Kho lưu trữ trọn bộ **36 kỹ năng (`e-dit-to-motion`, `youtube-seo-metadata`, bộ 9 skill `motion-*` độc lập gồm `motion-3d-toon-diorama`, `tech-review-aroll-broll-premiere`, `motion-studio`, `hyperframes`, `creative-mode`...)**, bộ **Mẫu Câu Prompt bản đầy đủ & bản rút gọn**, sổ tay **kinh nghiệm thực chiến (`LESSONS_LEARNED.md`)** và **tài nguyên dùng chung (`assets/`)** để dựng Motion Video minh hoạ động bằng code (`HTML + Inline SVG + CSS + GSAP` hoặc `Three.js + GLSL Sobel 3D Toon Diorama`) trên **HyperFrames** và đóng gói trực tiếp thành **Project Adobe Premiere Pro** (2 cổng duyệt `Brief → Storyboard`, Smart Hybrid ProRes 4444 Alpha + H.264 CFR) để người dùng tự duyệt & xuất video cuối cùng.

---

## Cấu trúc thư mục chính

- **Bộ Prompt Ngắn Gọn 4–6 Dòng (Giữ 100% logic bản dài để test thử 2 phương án):**
  - **[PROMPT_SHORT_A_UNIFIED.md](PROMPT_SHORT_A_UNIFIED.md)**: **Phương án A** — gọi 1 skill trung tâm `e-dit-to-motion` + chế độ `mode-*` (bộ 13 mẫu câu gọn, dễ bảo trì 1 chỗ, đã có đủ `Mẫu 5C` Documentary dọc thuần `9:16` ưu tiên tư liệu dọc, **`Mẫu 5D` Documentary dọc `9:16` phong cách `Creative Mode` khung viền/text highlight/pill dùng tư liệu thật KHÔNG hình vẽ minh hoạ & hoạt hình**, `Mẫu 6` `16:9` & `Mẫu 6B` `9:16`).
  - **[PROMPT_SHORT_B_SEPARATE.md](PROMPT_SHORT_B_SEPARATE.md)**: **Phương án B** — gọi thẳng từng skill độc lập (`motion-talking-head`, `motion-hands-on`, `motion-voice-off`, `motion-shorts-9x16`, `motion-documentary`, `motion-promo-campaign`, `motion-dark-story`, `motion-reedit-foreign`, `motion-3d-toon-diorama`) giống hệt cấu trúc `Mẫu 5C`, **`Mẫu 5D` (`9:16` giữ nguyên `Creative Mode` khung viền/highlight nhưng KHÔNG hình vẽ minh hoạ & hoạt hình)**, `Mẫu 6`, `Mẫu 6B` (`9:16`) và `Mẫu 10` (`3D Toon Diorama`: code 3D thật -> check Storyboard ảnh 3D -> xuất Premiere Pro).
- **[PROMPT_3D_TOON_DIORAMA.md](PROMPT_3D_TOON_DIORAMA.md)**: **Video Giải Thích Cơ Chế / Kiến Thức Bằng 3D Toon Diorama Thuần Code (`motion-3d-toon-diorama` — Tách Riêng Hẳn Với 2D `e-dit-to-motion`)** — code thẳng mô hình 3D theo chuẩn demo Chống Rung OIS (`Three.js + GLSL Sobel Ink-Outline ~2.2px + HyperFrames`) từ **File Voice + Kịch Bản**, chụp **`10–12` ảnh WebGL 3D thật** vào `STORYBOARD.md` / `boards/snaps/` để check và duyệt toàn bộ các cảnh *(cấm nháp 2D HTML)*, rồi **KHÔNG xuất MP4 demo** mà đóng gói thẳng thành **Project Adobe Premiere Pro Smart Hybrid** (`9:16` & `16:9`).
  - **[PROMPT_NOEL.md](PROMPT_NOEL.md)**: **Giao diện Giáng Sinh riêng (`creative-mode-noel`)** — bộ mẫu câu 4–6 dòng áp dụng bảng màu & hoạ tiết Noel (Nền tuyết kem `#F7F2E8`, viền thông đen `#14231B`, đỏ thẫm `#C62828`, xanh thông `#145A32`, vàng `#F2B705`, xanh băng `#D6EAF8`) cho đầy đủ thể loại (gồm cả `Mẫu 5C` Documentary dọc thuần `9:16`) mà không ảnh hưởng tới `creative-mode` thường.
  - **[PROMPT_DARK_STORY.md](PROMPT_DARK_STORY.md)**: **Phong cách Kể Chuyện Ẩn Dụ Nền Tối Điểm Vàng (`dark-gold-story` / `mode-6-dark-storytelling` / `motion-dark-story`)** — chuyên dựng video ngụ ngôn/tâm lý `9:16` & `16:9` trên nền đêm `#12100E`, ánh sáng SVG gradient, nhân vật 2D Rigged SVG viền vàng `#E5A93C` & phụ đề Serif `Lora` đồng bộ Whisper.
- **[PROMPT_REEDIT_FOREIGN.md](PROMPT_REEDIT_FOREIGN.md)**: **Dựng Lại & Lồng Tiếng Video Nước Ngoài (`mode-7-reedit-foreign` / `motion-reedit-foreign`)** — bóc băng song song Voice VI ↔ Audio nguồn, dùng `100%` footage từ `1` source MP4 duy nhất, giữ tiếng gốc (`loudnorm`) + Vietsub cho `[TRÍCH CLIP]`, chỉ Motion Creative Mode ở `Disclaimer` & `Outro`, kèm tuỳ chọn bản dọc `9:16` (`NTFS Junction` + `1` track phụ đề Safe Zone).
- **[PROMPT_DOC_ILLUSTRATED.md](PROMPT_DOC_ILLUSTRATED.md)**: **Documentary Kết Hợp Vẽ Minh Hoạ Kể Chuyện & Trích Phóng Sự Tiếng Gốc (`Mẫu 5B` — `mode-5-documentary` / `motion-documentary` + `character-puppet-rig` + `motion-design`)** — kết hợp B-Roll/báo chí xác minh, chèn xen kẽ đoạn trích phóng sự/phát ngôn tiếng gốc (`2-pass loudnorm` + `15ms` fade + `.doc-sub-bar` `16:9` / gộp 1 track `captions.html` `9:16`) với động cơ vẽ minh hoạ Neo-Brutalist `creative-mode` (sprite đa tư thế tách nền `illos_qa.png` + nhân vật 2D giàn xương 3 lớp `svgOrigin: '0 0'` + 6 nguyên tắc hình vẽ đẹp, trực quan, bám sát lời thoại).
- **[PROMPT_TEMPLATES.md](PROMPT_TEMPLATES.md)**: Bộ **Mẫu Câu bản đầy đủ** (lưu giữ nguyên văn làm bản chuẩn tham chiếu, gồm cả `Mẫu 5C` Documentary dọc thuần `9:16` ưu tiên tư liệu dọc, **`Mẫu 5D` Documentary dọc `9:16` giữ nguyên `Creative Mode` khung viền/text highlight/pill dùng tư liệu thật KHÔNG hình vẽ minh hoạ & hoạt hình**, `Mẫu 6` `16:9` & `Mẫu 6B` `9:16` Review Premiere).
- **[PROMPT_KHUYEN_MAI.md](PROMPT_KHUYEN_MAI.md)**: Bản dài chuyên dụng cho **Video Chương Trình Khuyến Mãi** (Intro/Outro Talking Head nhẹ nhàng không rối mắt + Thân Voice-Off 100% Motion + Tự tải & tách nền sản phẩm + Trích màu từ bộ asset khuyến mãi).
- **[LESSONS_LEARNED.md](LESSONS_LEARNED.md)**: Tổng hợp toàn bộ lỗi thực tế và quy tắc vàng rút ra từ các dự án thực chiến (WCAG AA, font `Be Vietnam Pro`, SVG cờ, xử lý `gsap_css_transform_conflict`, tâm xoay `svgOrigin`, phân tầng `Tầng 1 sạch` vs `Tầng 2 Hybrid 2.5D + Rigged SVG`, TikTok Safe Zone, xác minh tư liệu Documentary...).
- **[AGENTS.md](AGENTS.md)**: Luật workspace cố định nguyên tắc **1 Nguồn Duy Nhất tại `.agents/skills/`** (không cài hay phân mảnh skill video ra Global) và chính sách cache `D:\cache`.
- **[.agents/skills/](.agents/skills/)**: Trọn bộ **36 kỹ năng** (`e-dit-to-motion`, `youtube-seo-metadata` — tự động phân tích transcript timeline cuối của mọi video YouTube `16:9` để xuất file text thuần (`.youtube-seo.txt`) dễ copy chứa Chapters `MM:SS`, Full Tags, Top 20 Tags và mô tả 50–90 chữ tự nhiên cấm văn mẫu AI — cùng 9 skill `motion-*` độc lập gồm `motion-3d-toon-diorama`, `motion-reedit-foreign`, `tech-review-aroll-broll-premiere`, `motion-studio`, `hyperframes`, `hyperframes-creative` với preset `creative-mode/FRAME.md` và tuỳ chọn Giáng Sinh `creative-mode-noel/FRAME.md` nâng cấp **`60+` Nhóm Ẩn Dụ Thị Giác tự động mở rộng theo chủ đề mới (`#1–#60+`)**, mỹ thuật **`2.5D Cel-Shaded Cutout Puppet Rigging (60fps)`** *(cấm cả MS-Paint phẳng lẫn ảnh tĩnh rung nguyên khối, tách nền `--hollow` có chọn lọc)* tối giản **`6–12` từ/cảnh**, **Sân khấu 2.5D `5` Tầng + `8` Living Idles + `24+` Mô-đun SVG Tương Tác + `7` Camera 2.5D**, phân tầng `Tầng 1 sạch` kèm tô vàng highlight báo chí theo voice / `Tầng 2 Full Motion` & quy tắc bo góc nhẹ, `hyperframes-animation`, `hyperframes-core`, `hyperframes-audio`, `hyperframes-keyframes`, `hyperframes-registry`, `faceless-explainer`, `embedded-captions`, v.v.).
- **[assets/](assets/)**:
  - `assets/TikTok+Safe+Zone.png`: Sơ đồ vùng an toàn `1080×1920` cho YouTube Shorts & TikTok
  - `assets/sfx/`: Bộ âm thanh hiệu ứng (`.wav`) đã cắt khoảng lặng đầu (`trim` / `fade`) để trộn trực tiếp vào timeline
- **[scripts/](scripts/)**: Các script tham khảo từ các dự án mẫu (`analyze-vo-beats.mjs`, `build-sfx.mjs`, `render-4k-30fps-ultra.mjs`, v.v.).
- **[setup-workspace.ps1](setup-workspace.ps1)**: Script PowerShell kiểm tra bộ skill trong `.agents\skills\` và tự chạy `npm install` cho `motion-studio` khi clone repo về máy mới (không cài ra Global).

---

## Cài đặt / Khôi phục nhanh trên máy mới (Windows PowerShell)

```powershell
git clone https://github.com/ducdinh98/E-Dit-To.git
cd E-Dit-To
.\setup-workspace.ps1
```

Mở trực tiếp thư mục `E-Dit-To` làm workspace trong Antigravity — toàn bộ **36 kỹ năng** sẽ được tự động nạp từ **`.agents\skills\`** (không cần chép vào `%USERPROFILE%\.gemini\config\skills\`).

### Lưu ý khi dùng `motion-studio`
Thư mục `.tools/` và `node_modules/` của `motion-studio` không được đẩy lên GitHub để giữ repo gọn nhẹ. Script `.\setup-workspace.ps1` (hoặc chạy `npm install` tại `.agents\skills\motion-studio`) sẽ tự cài các gói cần thiết ngay trong workspace; xem thêm `.agents/skills/motion-studio/INSTALL.md`.

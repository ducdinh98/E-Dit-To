# Ê Đít Tơ (E-Dit-To) — Hệ Thống Kỹ Năng & Quy Chuẩn Dựng Motion Video Tự Động

Kho lưu trữ trọn bộ **30 kỹ năng (`e-dit-to-motion`, bộ `motion-*` độc lập, `tech-review-aroll-broll-premiere`, `motion-studio`, `hyperframes`, `creative-mode`...)**, bộ **Mẫu Câu Prompt bản đầy đủ & bản rút gọn 4–6 dòng**, sổ tay **kinh nghiệm thực chiến (`LESSONS_LEARNED.md`)**, bộ công cụ **tiết kiệm token (`token-lite/`)** và **tài nguyên dùng chung (`assets/`)** để dựng Motion Video minh hoạ động bằng code (`HTML + Inline SVG + CSS + GSAP`) trên **HyperFrames**.

---

## Cấu trúc thư mục chính

- **Bộ Prompt Ngắn Gọn 4–6 Dòng (Giữ 100% logic bản dài để test thử 2 phương án):**
  - **[PROMPT_SHORT_A_UNIFIED.md](PROMPT_SHORT_A_UNIFIED.md)**: **Phương án A** — gọi 1 skill trung tâm `e-dit-to-motion` + chế độ `mode-*` (dễ bảo trì 1 chỗ cho toàn bộ mẫu).
  - **[PROMPT_SHORT_B_SEPARATE.md](PROMPT_SHORT_B_SEPARATE.md)**: **Phương án B** — gọi thẳng từng skill độc lập (`motion-talking-head`, `motion-hands-on`, `motion-voice-off`, `motion-shorts-9x16`, `motion-documentary`, `motion-promo-campaign`) giống hệt cấu trúc Mẫu 6.
  - **[PROMPT_NOEL.md](PROMPT_NOEL.md)**: **Giao diện Giáng Sinh riêng (`creative-mode-noel`)** — bộ mẫu câu 4–6 dòng áp dụng bảng màu & hoạ tiết Noel (Nền tuyết kem `#F7F2E8`, viền thông đen `#14231B`, đỏ thẫm `#C62828`, xanh thông `#145A32`, vàng `#F2B705`, xanh băng `#D6EAF8`) cho cả 7 thể loại video mà không ảnh hưởng tới `creative-mode` thường.
- **[PROMPT_TEMPLATES.md](PROMPT_TEMPLATES.md)**: Bộ **6 Mẫu Câu bản dài đầy đủ** (lưu giữ nguyên văn làm bản chuẩn tham chiếu).
- **[PROMPT_KHUYEN_MAI.md](PROMPT_KHUYEN_MAI.md)**: Bản dài chuyên dụng cho **Video Chương Trình Khuyến Mãi** (Intro/Outro Talking Head nhẹ nhàng không rối mắt + Thân Voice-Off 100% Motion + Tự tải & tách nền sản phẩm + Trích màu từ bộ asset khuyến mãi).
- **[PROMPT_TEMPLATES_TOKEN_LITE.md](PROMPT_TEMPLATES_TOKEN_LITE.md)** & **[token-lite/](token-lite/)**: Phiên bản **Tiết Kiệm Token (giảm 50%–65% token)**:
  - `token-lite/PLAYBOOK_LITE.md`: Sổ tay nén 1 file duy nhất
  - `token-lite/shared/creative-mode.css`, `creative-mode-noel.css` & `cm-helpers.js`: Thư viện CSS/GSAP dùng chung (giao diện mặc định & tuỳ chọn Noel riêng, tất cả khung bo cong nhẹ 4 góc, chống lỗi `gsap_css_transform_conflict`)
  - `token-lite/scripts/prep-video.mjs` & `proof-sheet.mjs`: Tự động chuẩn bị dự án, tách âm, xuất 1 ảnh contact sheet & ghép 1 ảnh lưới nghiệm thu
- **[LESSONS_LEARNED.md](LESSONS_LEARNED.md)**: Tổng hợp toàn bộ lỗi thực tế và quy tắc vàng rút ra từ các dự án thực chiến (WCAG AA, font `Be Vietnam Pro`, SVG cờ, xử lý `gsap_css_transform_conflict`, tâm xoay `svgOrigin`, phân tầng `Tầng 1 sạch` vs `Tầng 2 Hybrid 2.5D + Rigged SVG`, TikTok Safe Zone, xác minh tư liệu Documentary...).
- **[AGENTS.md](AGENTS.md)**: Luật workspace cố định nguyên tắc **1 Nguồn Duy Nhất tại `.agents/skills/`** (không cài hay phân mảnh skill video ra Global) và chính sách cache `D:\cache`.
- **[.agents/skills/](.agents/skills/)**: Trọn bộ **30 kỹ năng** (`e-dit-to-motion`, 6 skill `motion-*` độc lập, `tech-review-aroll-broll-premiere`, `motion-studio`, `hyperframes`, `hyperframes-creative` với preset `creative-mode/FRAME.md` và tuỳ chọn Giáng Sinh `creative-mode-noel/FRAME.md` nâng cấp **28 Nhóm Ẩn Dụ Thị Giác**, phân tầng `Tầng 1 sạch` (kèm tô vàng highlight báo chí theo voice) / `Tầng 2 Hybrid 2.5D + Rigged SVG + tự sinh bản vẽ PNG tách nền sống động` & quy tắc bo góc nhẹ, `hyperframes-animation`, `hyperframes-core`, `hyperframes-audio`, `hyperframes-keyframes`, `hyperframes-registry`, `faceless-explainer`, `embedded-captions`, v.v.).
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

Mở trực tiếp thư mục `E-Dit-To` làm workspace trong Antigravity — toàn bộ **30 kỹ năng** sẽ được tự động nạp từ **`.agents\skills\`** (không cần chép vào `%USERPROFILE%\.gemini\config\skills\`).

### Lưu ý khi dùng `motion-studio`
Thư mục `.tools/` và `node_modules/` của `motion-studio` không được đẩy lên GitHub để giữ repo gọn nhẹ. Script `.\setup-workspace.ps1` (hoặc chạy `npm install` tại `.agents\skills\motion-studio`) sẽ tự cài các gói cần thiết ngay trong workspace; xem thêm `.agents/skills/motion-studio/INSTALL.md`.

# PLAYBOOK LITE — Creative-Mode Motion Video (Phiên Bản Tiết Kiệm Token)

> **QUY TẮC TIẾT KIỆM TOKEN CHO AI**: Khi chạy quy trình `token-lite`, **CHỈ ĐỌC DUY NHẤT FILE NÀY** làm chuẩn thiết kế & kỹ thuật. Không đọc lại các file `SKILL.md`, `FRAME.md` hay `LESSONS_LEARNED.md` dài dòng trừ khi gặp lỗi lạ chưa có trong danh mục dưới đây.

---

## 1. ADN Thiết Kế Gốc `creative-mode` (Bất Di Bất Dịch)
- **Mặc định vs Tuỳ chọn Noel:** Mặc định **LUÔN** dùng `creative-mode` thường (`creative-mode.css`). Giao diện Giáng Sinh `creative-mode-noel` (`creative-mode-noel.css`) chỉ là **tuỳ chọn riêng**, CHỈ nạp khi người dùng yêu cầu rõ chủ đề Noel/Giáng Sinh (tuyệt đối không tự gắn mặc định).
- **Bảng màu chuẩn & Tương phản WCAG AA (Bắt buộc đạt 100%):**
  - Nền giấy kem chính: `#EFE9D9` (`--cm-paper`) | Nền cảnh Kết/Verdict: `#136636` (`--cm-green-dark`)
  - Mực/Viền đen: `#0F0F0F` (`--cm-ink`) | Khối phụ: `#E3DCC8` (`--cm-paper-alt`)
  - 4 Màu nhấn (Tối đa 2–3 màu nhấn/cảnh):
    1. Xanh lá: `#1F8A4C` (Ô nhỏ có chữ trắng `< 24px` bắt buộc dùng `#136636` để đạt chuẩn AA `>= 4.5:1`)
    2. Hồng: `#F06CA8` (Đi kèm chữ đen `#0F0F0F`)
    3. Cam: `#E85A1F` (Chữ cam đứng trực tiếp trên nền kem `#EFE9D9` bắt buộc dùng `#B83B0B` để đạt chuẩn AA `>= 3.0:1`)
    4. Vàng: `#F5C518` (Đi kèm chữ đen `#0F0F0F`)
- **Hình khối Neo-Brutalist Bo Góc Nhẹ:**
  - Viền mực đen đặc `4px–5px solid #0F0F0F`.
  - **Bo cong nhẹ 4 góc cho toàn bộ khung (Không dùng góc vuông `0px`)**: `border-radius: 16px–24px` cho khung lớn và khung đóng cửa sổ video B-roll (`.cm-broll-window`, `.cm-card-featured`); `border-radius: 12px–16px` cho khung thẻ text/motion nhỏ, badge và thanh đo (`.cm-card`, `.cm-badge`, `.cm-meter-track`); `border-radius: 999px` cho thẻ `.cm-pill`.
  - **Không `blur` (`filter: blur(...)`), không `gradient`, không bóng mềm.**
  - **Bóng đổ khối cứng lệch góc:** Mỗi cảnh chỉ có **tối đa 1 khối tiêu điểm** dùng `.cm-card-featured` (`box-shadow: 10px 10px 0 #E85A1F, 10px 10px 0 3px #0F0F0F`); các thẻ phụ dùng bóng đen mỏng `6px 6px 0 #0F0F0F` hoặc phẳng.
- **Typography, Tiếng Việt & Cấm Emoji:**
  - Nhúng `@font-face` `Be Vietnam Pro` (`600–900`, `line-height: 1.15`, `letter-spacing: -0.02em`) và `JetBrains Mono` (`700–800`) ngay **trong `<template><style>` của từng sub-composition** (và `index.html`) đồng bộ cho CẢ HTML lẫn SVG `<text>`/`<div>` để không vỡ dấu. Số lớn / VS / %: dùng `Archivo Black`.
  - **CẤM dùng mọi Unicode emoji** (`🎄`, `⚡`, `✓`, `🇻🇳`...) vì Chromium Windows dễ fallback/lệch font — luôn vẽ biểu tượng bằng inline `<svg>`.
- **Bố cục & Squint Test:**
  - 1 tiêu điểm chính lớn gấp `3–5×` thành phần phụ; chừa `30%–45%` nền giấy kem thoáng.
  - **CẤM** vẽ thanh `.cm-topbar` hoặc `.cm-footer` chạy ngang kiểu slide thuyết trình; cấm in nhãn kỹ thuật (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `FULL MOTION`, `CÁCH A/B`).

---

## 2. Bảng 28 Nhóm Ẩn Dụ Thị Giác Động (Chọn Theo Ý Lời Thoại — Không Lặp Lại Ở 2 Cảnh Liên Tiếp)
1. **Dây chuyền / Băng tải & Cổng quét (`svg-pipeline-machine`)**: Giải thích quy trình, thuật toán, luồng xử lý đầu vào → đầu ra.
2. **Phân loại thẻ & Thanh đo / Đồng hồ kim quay (`card-sorter-meter`)**: Chấm điểm tiêu chí, 3 câu hỏi kiểm chứng, đếm cộng dồn mức độ.
3. **Mặt cắt X-Ray / Kiến trúc 3 tầng (`svg-cross-section`)**: Mổ xẻ phần cứng (pin, chip, camera), cấu trúc hệ thống, tầng sâu bên trong.
4. **Biểu đồ tự vẽ (`svg-dataviz-chart`)**: Biểu đồ đường tách nhánh (`stroke-dashoffset`), cột đua, bánh rán, radar tăng trưởng/suy giảm.
5. **Bàn cân đối đầu / Rớt giá & Kéo cắt Voucher (`balance-scale-vs`)**: Đặt 2 sản phẩm/lựa chọn lên bàn cân nghiêng hoặc thanh trượt giá rơi.
6. **Mạng lưới Hub & Flowchart (`constellation-flowchart`)**: Hệ sinh thái, kết nối đa thiết bị, sơ đồ rẽ nhánh quyết định.
7. **Mô phỏng Giao diện & Con trỏ (`ui-cursor-simulator`)**: Cửa sổ trình duyệt/chat/terminal bo góc nhẹ, gõ chữ, con trỏ SVG click nút.
8. **Dòng thời gian & Hiệu ứng Domino (`spatial-timeline-domino`)**: Lịch sử phát triển, lộ trình, chuỗi nguyên nhân → kết quả đổ domino.
9. **Bản đồ Không gian & Radar (`geo-map-radar`)**: Độ phủ thị trường, định vị, vòng sóng radar quét toả tròn.
10. **Thử nghiệm Vật lý & Độ bền (`physics-stress-test`)**: Tia nước IP69 bắn bật lại, tia sét sạc nhanh bơm đầy pin, góc rộng mở quạt `100°`.
11. **Quá tải Hỗn loạn → Dọn Sạch (`overwhelm-to-clarity`)**: 6–8 thẻ cảnh báo rối rắm bị gạt phăng, nhường chỗ cho 1 giải pháp gọn sắc nét.
12. **Bằng chứng Báo chí / Hoá đơn (`evidence-clipping-receipt`)**: Mảnh báo + bút dạ quang vàng quét ngang hoặc hoá đơn cộng tổng.
13. **Bản đồ Đại cảnh & Camera Pan Đa Trạm (`spatial-pan-stations`)**: Mặt phẳng lớn gấp 3–4× màn hình gồm nhiều trạm nối nhau; camera ảo lướt ngang/chéo theo lời đọc.
14. **Cú Zoom-Out Lộ Diện Toàn Cảnh (`zoom-out-workspace-reveal`)**: Mở đầu cận cảnh 1 chi tiết nhỏ rồi kéo lùi camera lộ ra cả đế chế/hệ sinh thái khổng lồ.
15. **Cuộn Dài Hồ Sơ & Phóng To Điểm Đắt Giá (`transcript-scroll-artifact-reveal`)**: Cuộn dọc qua báo cáo/hợp đồng dài rồi dừng gấp, phóng to + tô dạ quang dòng quyết định.
16. **Phễu Lọc & Thác Chảy Hao Hụt (`funnel-sankey-flow`)**: Dòng hạt qua từng tầng phễu lọc hoặc luồng Sankey chia tách doanh thu → chi phí → lợi nhuận ròng.
17. **Lưới 100 Ô Tỷ Lệ (`waffle-grid-proportion`)**: Mạng lưới `10×10` ô bo góc nhẹ quét sóng đổi màu đúng theo phần trăm thị phần/thống kê.
18. **Đồng Hồ Công-Tơ-Mét / Máy Cuộn Số (`odometer-slot-ticker`)**: Bánh xe chữ số cuộn dọc tốc độ cao rồi khớp lệnh dừng ở con số chốt.
19. **Tảng Băng Chìm 2 Tầng (`iceberg-surface-vs-depth`)**: Phần nổi nhỏ trên mặt nước (quảng cáo/bề nổi), trượt xuống dưới mặt nước lộ khối băng khổng lồ (sự thật ngầm).
20. **Thanh Gạt Cắt Ngang Trước–Sau / Kính Lúp Soi (`split-wipe-loupe`)**: Thanh gạt dọc hoặc thấu kính lúp tròn quét đối chiếu Thế hệ cũ vs. Mới / Quảng cáo vs. Thực tế.
21. **Mô Hình Bóc Tách Đa Lớp (`exploded-layer-stack`)**: Thân máy/hệ thống tách rời 3–4 lớp xếp chồng chéo kèm đường chỉ dẫn ghi chú từng lớp.
22. **Thanh Kéo Biến Đổi Thời Gian Thực (`panel-edit-live-sync`)**: Kéo thanh trượt thông số bên trái làm biểu đồ/sản phẩm bên phải biến đổi tức thì.
23. **Cú Húc Va Chạm Chiếm Chỗ (`ticker-takeover-collision`)**: Nhân vật chính/câu trả lời thật lao mạnh vào húc văng các thẻ suy đoán cũ để chiếm trung tâm.
24. **Bảng Điều Tra Nối Dây Đỏ (`detective-evidence-board`)**: Ghim thẻ nhân vật/công ty/sự kiện kèm sợi dây đỏ SVG tự vẽ nối mối quan hệ (rất mạnh cho Mẫu 5 Documentary).
25. **Hồ Sơ Nhân Vật / Thẻ Chỉ Số (`character-dossier-card`)**: Tập hồ sơ mở ra gồm ảnh nhân vật/CEO, năm, thanh chỉ số và con dấu đóng mạnh.
26. **Cây Phả Hệ & Sơ Đồ Thâu Tóm M&A (`acquisition-tree-merge`)**: Sơ đồ phân nhánh công ty mẹ → con hoặc hút hợp nhất các công ty nhỏ vào tập đoàn lớn.
27. **Trụ Cố Định – Vạn Vật Xoay Vòng (`fixed-anchor-cycle`)**: 1 thẻ/biểu tượng bất động ở giữa trong khi bối cảnh thời kỳ hoặc đối thủ xoay vòng xung quanh.
28. **Khung Đối Thoại / Tranh Luận 2 Chiều (`chat-debate-thread`)**: Bong bóng tin nhắn bo góc nhẹ nảy luân phiên trái–phải giữa 2 phe quan điểm.

---

## 3. Quy Tắc Phân Tầng Bố Cục A-Roll / B-Roll & Tối Ưu Số File (Kiến Trúc Gộp Cảnh Tiết Kiệm Token)
- **Quy tắc Phân tầng 2 Loại Cảnh (`Tầng 1 sạch` vs `Tầng 2 Full Motion Hybrid 2.5D + Rigged SVG`):**
  - **Tầng 1 (B-Roll / Báo chí / Tư liệu):** Khung Video B-roll hoặc Ảnh báo chí chiếm **`65%–82%`** khung hình, giữ trọn chủ thể, tối đa `1–2` pill gọn ở góc ngoài (không nhồi rối mắt). Riêng **Báo chí / Trang web / Tweet chữ ngang** bắt buộc hiển thị nguyên khung (`object-fit: contain`), **cấm crop mất chữ hai mép và cấm đè sticker/video/layer lên mặt chữ**, footer tóm tắt đặt tách rời bên dưới ảnh; **BẮT BUỘC quét vệt tô vàng dạ quang (`#F5C518` / `#F2B705`, `mix-blend-mode: multiply`, `clipPath` trái→phải theo voice)** lên đúng tiêu đề hoặc đoạn nội dung/con số được nhắc tới trong video (đo chuẩn toạ độ từ ảnh bằng `read_file` và kiểm chứng trên snapshot).
  - **Tầng 2 (`Full 100% Motion` — `Hybrid 2.5D + Rigged SVG`):** Kết hợp **Rigged SVG** tách khớp động cho cơ học/đo đạc (máy ép, đồng hồ, cân, chip, server, biểu đồ), **chủ động sinh bản vẽ minh hoạ PNG tách nền (`image-generator` + `remove-background --device cuda` → `assets/illustrations/*.png`, kiểm tra bằng `read_file`)** gắn **Living Idle + Camera 2.5D nhẹ + SVG động chồng lớp tương tác** (`<img>` + `data-layout-allow-overlap data-layout-allow-occlusion`, đèn LED/đồng xu/tia quét/khói), và tuỳ chọn pha *Blueprint X-Ray Inset* / *Collage chỉ đỏ* / *3D Matte Three.js* (cấm `requestAnimationFrame`).
- **Tối ưu cấu trúc file (Giảm 40%–50% token):**
  - **Không tách file sub-composition riêng cho các đoạn Pass-through** (Intro, Outro, bảng Voucher Shopee, đoạn show ảnh/video chụp thử) — đặt trực tiếp trên video gốc ở `index.html`.
  - **Gộp các thẻ nổi 2 bên A-Roll / B-Roll** có thời lượng ngắn gần nhau vào cùng 1 lớp overlay hoặc gộp theo chương (Macro-Scene), chỉ tách file `compositions/scene-XX.html` riêng cho các đại cảnh **Full Motion** hoặc cụm phân tích lớn.
- **Vùng an toàn khi đè lên A-Roll / B-Roll:**
  - Thẻ motion chỉ nằm ở 2 cánh trái/phải (`x: 56..460px` hoặc `x: 1420..1864px`), **tuyệt đối không che mặt người nói, không che bàn tay/sản phẩm ở giữa, không đè nhãn mục góc dưới trái** (`x < 420px, y > 880px`).

---

## 4. Quy Chuẩn Kỹ Thuật HyperFrames & Quy Trình Duyệt 3 Bước (0 Lỗi Ngay Lần Đầu)
1. **Quy trình duyệt 3 bước chuẩn `motion-studio` & `hyperframes` (CẤM tự ý render thẳng MP4 khi chưa duyệt):**
   - **Cổng 1 (Duyệt Brief)**: Chạy `node token-lite/scripts/prep-video.mjs "<input.mp4>" "<slug>"` + bóc băng lời thoại, lập bảng Brief phân cảnh chi tiết rồi **DỪNG LẠI chờ người dùng xác nhận Brief** trước khi tạo `BRIEF.md`.
   - **Cổng 2 (Duyệt Storyboard)**: Sau khi duyệt Brief, dựng `boards/storyboard.html` & `STORYBOARD.md`, mở/chụp cho người dùng xem và **DỪNG LẠI chờ người dùng duyệt Storyboard** trước khi code các `scene-XX.html`.
   - **Cổng 3 (Check, Studio Preview & Chờ lệnh Render)**: Code `index.html` và các `scene-XX.html` (dùng `creative-mode.css` + `cm-helpers.js`), chạy `npx --yes hyperframes@0.8.181 check` (0 lỗi), `sync-text.mjs --variables`, ghép 1 ảnh nghiệm thu `proof-sheet.mjs` + mở Studio Preview, rồi **CHỈ RENDER DUY NHẤT 1 FILE MP4 CUỐI CÙNG vào lại đúng thư mục chứa file voice/video đầu vào** khi người dùng xác nhận đồng ý xuất.
2. **Dùng thư viện có sẵn**: Luôn nhúng `<link rel="stylesheet" href="assets/creative-mode.css">` và `<script src="assets/cm-helpers.js"></script>` trong các cảnh để không phải viết lại CSS/JS cơ bản.
3. **Không xung đột Transform & Tâm Xoay SVG (`svgOrigin`):** **CẤM** viết `transform: ...` trong CSS trên bất kỳ phần tử nào có dùng `tl.to()` hoặc `CM.popIn` / `CM.fillBar`; đặt trạng thái đầu bằng `tl.set(..., 0)`. Mọi chi tiết SVG tự xoay (kim đồng hồ, bánh răng, cánh cân, sao...) phải vẽ trực tiếp quanh tâm gốc `(cx, cy)` (tách `translate` ra thẻ `<g>` bọc ngoài) và truyền rõ `svgOrigin: "cx cy"` vào tween GSAP để tránh `rotation_pivot_drift`. Cấm `filter: blur(...)` trên layer chính.
4. **Thẻ xếp chồng, Camera Overflow & Media Seek:** Mọi xấp thẻ đè lên nhau (như bộ bài/thẻ phân loại) bắt buộc gắn `data-layout-allow-overlap` và `data-layout-allow-occlusion` (thêm `data-layout-allow-overflow` cho container camera zoom/pan có chủ đích, và `data-hf-media-start-basis="local"` nếu `<video>` con có `data-start > 0`).
5. **Biến Studio (`data-composition-variables`)**: Khai báo biến JSON trên `index.html` và chạy `sync-text.mjs --variables` sau khi dựng xong.
6. **Xuất duy nhất 1 file Final & Tận dụng tối đa phần cứng**: Tạm đóng `hyperframes preview` trước khi render; truyền `--output "<thu-muc-chua-voice-dau-vao>\<ten-final>.mp4" --gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"` (hạ `--workers 6` hoặc `auto` nếu máy nhỏ hơn; dùng chung `--frames-cache-dir` giữa bản `16:9` & `9:16`; chỉ lùi về `--experimental-fast-capture=false --resume` nếu cảnh tối silhouette gặp `suspect small frame`). Tuyệt đối không lưu bản sao trong `renders/` hay copy ra chỗ khác (chỉ nếu file đầu vào ở thư mục gốc ổ đĩa như `F:\` gặp lỗi `EPERM: mkdir` mới render tạm vào `D:\cache\hf-out\` rồi `Move-Item` về đúng thư mục đó và xoá tạm). Khi re-encode B-roll bằng FFmpeg, ưu tiên GPU NVENC (`-c:v h264_nvenc -preset p4 -cq 18`, fallback `libx264 -threads 0`).

---
name: e-dit-to-motion
description: >-
  Hệ thống quy chuẩn đầy đủ của "Ê Đít Tơ" để dựng Motion Video minh hoạ động (HyperFrames + Creative Mode bo cong nhẹ 4 góc + 28 Nhóm Ẩn Dụ Thị Giác + Render tối đa phần cứng + Xuất duy nhất 1 MP4 về thư mục gốc). Hỗ trợ 7 chế độ chuyên biệt: mode-1-talking-head (A-roll Talking Head + B-roll 16:9), mode-2-hands-on (A-roll Tay cầm sản phẩm + B-roll 16:9), mode-3-voice-off-16x9 (100% Voice-Off + B-roll 16:9), mode-4-shorts-9x16 (100% Voice-Off dọc 9:16 TikTok/Shorts Safe Zone), mode-5-documentary (Docs + Voice Documentary 16:9 @ 60fps + B_ROLL_SHEET + Tuỳ chọn 9:16), mode-6-dark-storytelling (Video kể chuyện ngụ ngôn/tâm lý nền tối điểm vàng Dark-Gold Storytelling 9:16 & 16:9), và mode-promo-campaign (Video Chương trình Khuyến mãi Intro/Outro Talking Head + Voice-Off tách nền sản phẩm & trích màu từ asset). Luôn đọc đúng 1 file mode tương ứng trong references/ trước khi thực hiện.
---

# Ê Đít Tơ Motion Video — Lõi Quy Chuẩn Chung (100% Full Logic)

> Đọc kỹ `FRAME.md` (`.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) và `LESSONS_LEARNED.md` trong workspace (nếu có), sau đó **đọc thêm đúng 1 file chế độ tương ứng** trong bảng dưới đây trước khi bắt tay vào phân tích:

| Chế độ (`mode`) | Loại video & định dạng | File quy tắc riêng cần đọc |
|---|---|---|
| `mode-1-talking-head` | A-Roll (Talking Head ngồi nói) + B-Roll (`16:9`) | [mode-1-talking-head.md](./references/mode-1-talking-head.md) |
| `mode-2-hands-on` | A-Roll (Tay cầm sản phẩm nói liên tục) + B-Roll (`16:9`) | [mode-2-hands-on.md](./references/mode-2-hands-on.md) |
| `mode-3-voice-off-16x9` | Thuần 100% Voice-Off + B-Roll (`16:9`) | [mode-3-voice-off-16x9.md](./references/mode-3-voice-off-16x9.md) |
| `mode-4-shorts-9x16` | Video dọc `9:16` (`1080×1920`) YouTube Shorts & TikTok — Voice-Off + B-Roll | [mode-4-shorts-9x16.md](./references/mode-4-shorts-9x16.md) |
| `mode-5-documentary` | Documentary `16:9 @ 60fps` (Docs kịch bản + Voice thu âm → `B_ROLL_SHEET.md` → Motion + Tuỳ chọn `9:16`) | [mode-5-documentary.md](./references/mode-5-documentary.md) |
| `mode-6-dark-storytelling` | Kể chuyện ngụ ngôn / tâm lý nền tối điểm vàng `dark-gold-story` (`9:16` mặc định hoặc `16:9`) — Rigged SVG 2D + Phụ đề Serif tô vàng | [mode-6-dark-storytelling.md](./references/mode-6-dark-storytelling.md) |
| `mode-promo-campaign` | Video Chương Trình Khuyến Mãi (Intro/Outro Talking Head + Thân Voice-Off + Trích màu asset + Tách nền sản phẩm) | [mode-promo-campaign.md](./references/mode-promo-campaign.md) |

---

## 1. QUY TRÌNH KIỂM TRA & DUYỆT 3 BƯỚC BẮT BUỘC (TUYỆT ĐỐI KHÔNG TỰ Ý NHẢY CÓC RENDER THẲNG VIDEO FINAL)

1. **Bước 1 — Phân tích & Duyệt Brief phân cảnh (CỔNG DUYỆT 1):**
   - **CẤM dùng `read_file` trực tiếp lên file `.mp4` lớn.** Luôn dùng `ffprobe` kiểm tra thông số và dùng `ffmpeg` xuất lưới ảnh contact sheet + bóc băng lời thoại (Whisper cấp word/phrase timestamp khi cần đồng bộ chính xác) ra `D:\cache`.
   - Lập bảng Brief & Kế hoạch phân cảnh chi tiết (ghi rõ từng mốc giây `VOICE IN–OUT`, phân loại A-Roll / B-Roll / Pass-through / Full Motion / Asset / Sản phẩm cần tách nền, chọn cơ chế nào trong **28 Nhóm Ẩn Dụ Thị Giác**) rồi **DỪNG LẠI** trình bày cho người dùng xác nhận trước khi tạo `BRIEF.md` (riêng `mode-5-documentary` có thêm điểm dừng duyệt `B_ROLL_SHEET.md` trước đó).
2. **Bước 2 — Dựng & Duyệt Storyboard trực quan (CỔNG DUYỆT 2):**
   - Sau khi người dùng duyệt Brief, khởi tạo/cập nhật dự án đúng tỷ lệ (`1920×1080` hoặc `1080×1920`), tạo Storyboard trực quan (`boards/storyboard.html` và `STORYBOARD.md` theo chuẩn `hyperframes-creative`), đồng thời xuất kèm bộ ảnh chụp PNG/JPG qua Chromium để người dùng xem được trực tiếp ngay (không phụ thuộc trình xem HTML tương tác).
   - **DỪNG LẠI** chờ người dùng duyệt Storyboard trước khi code các file scene animation.
3. **Bước 3 — Code Scenes, Kiểm tra HyperFrames Check, Nghiệm thu Snapshot & Mở Studio Preview (CỔNG DUYỆT 3):**
   - Sau khi người dùng duyệt Storyboard, tiến hành code các cảnh, khai báo đầy đủ biến chỉnh sửa nhanh `data-composition-variables` (nhãn tiếng Việt) trên `index.html`.
   - Chạy `npx --yes hyperframes@0.8.181 check` đạt **0 lỗi / 0 cảnh báo** (bao gồm đạt chuẩn tương phản WCAG AA) và chạy `sync-text.mjs --variables` khớp 100%.
   - Chụp snapshot bằng `npx --yes hyperframes@0.8.181 snapshot` tại cả trạng thái chuyển động lẫn **điểm dừng cuối (settled frame)** của các cảnh minh hoạ quan trọng để nghiệm thu trực quan (lỗi dấu tiếng Việt, lỗi đè chữ, sạch viền ảnh tách nền, khớp đúng vị trí vệt tô vàng highlight trên ảnh báo, logic chỉ hướng kim đồng hồ/mũi tên/biểu đồ).
   - Mở **HyperFrames Studio Preview** (kèm các ảnh chụp nghiệm thu) để người dùng kiểm tra và chỉnh sửa.
   - **CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG** vào lại đúng thư mục chứa file video/voice đầu vào sau khi người dùng xác nhận đồng ý xuất.

---

## 2. NGUYÊN TẮC CREATIVE-MODE BO GÓC NHẸ & ĐỒ HOẠ ĐỘNG (`HTML + INLINE SVG + CSS + GSAP`)

- **Bảng màu & Chất liệu chuẩn Creative-Mode** *(mặc định luôn dùng `creative-mode` thường; trừ `mode-6-dark-storytelling` dùng preset `dark-gold-story`, `mode-promo-campaign` trích màu theo asset chiến dịch, hoặc khi người dùng chủ động yêu cầu tuỳ chọn Giáng Sinh `creative-mode-noel`)*:
  - **Mặc định (`creative-mode` thường — LUÔN dùng cho mọi video bình thường):** Nền giấy kem `#EFE9D9` (cảnh tổng kết cuối dùng nền xanh đậm `#136636`); viền mực đen `#0F0F0F` dày `4px–5px`, không `blur`, không `gradient` loang lổ; tối đa `2–3` màu nhấn mỗi cảnh (`#1F8A4C`, `#F06CA8`, `#E85A1F`, `#F5C518`), bóng đổ khối cứng lệch góc màu Cam `#E85A1F` tối đa `1` khối tiêu điểm mỗi cảnh.
  - **Tuỳ chọn riêng giao diện Giáng Sinh (`creative-mode-noel` — CHỈ BẬT KHI ĐƯỢC YÊU CẦU, KHÔNG TỰ ÁP DỤNG MẶC ĐỊNH):** Đây là **option riêng biệt**, **CHỈ** kích hoạt khi người dùng yêu cầu rõ *"giao diện Noel"* / *"creative-mode-noel"* / làm video chủ đề Giáng Sinh (tuyệt đối không tự gắn tuyết hay bảng màu Noel cho các video thông thường). Khi kích hoạt, nạp [creative-mode-noel/FRAME.md](../hyperframes-creative/frame-presets/creative-mode-noel/FRAME.md) (và `caption-skin.html`) thay cho bảng màu mặc định — nền tuyết kem `#F7F2E8`, viền mực thông `#14231B`, nhấn Đỏ `#C62828` (bóng cứng tiêu điểm), Xanh thông `#145A32` (cảnh kết), Vàng `#F2B705`, Xanh băng `#D6EAF8`, tuyết SVG GSAP nhẹ (`opacity 0.25–0.45`, không che mặt/chữ) & lá holly/dải kẹo inline `<svg>`, vẫn giữ `100%` 3 cổng duyệt, bo góc nhẹ và quy tắc phân tầng bên dưới.
  - Đảm bảo **Squint Test**: `1` tiêu điểm chính lớn gấp `3–5` lần thành phần phụ.
- **QUY TẮC BO CONG 4 GÓC NHẸ (GHI ĐÈ QUY TẮC GÓC VUÔNG `0PX` CŨ):**
  - Toàn bộ các khung cho motion, khung đóng cửa sổ video/asset, khung bài báo, khung thẻ text, bảng biểu, badge và thanh đo BẮT BUỘC làm bo cong 4 góc nhẹ:
    - `border-radius: 16px–24px` cho khung lớn / khung đóng cửa sổ video B-roll.
    - `border-radius: 12px–16px` cho khung text / thẻ nhỏ / badge / thanh đo.
    - `border-radius: 999px` cho thẻ pill.
  - **TUYỆT ĐỐI KHÔNG dùng khung góc vuông nhọn `0px`.**
- **28 Nhóm Ẩn Dụ Thị Giác Động (`FRAME.md`):**
  - Tự động ánh xạ từng ý trong lời thoại sang cơ chế phù hợp nhất trong **28 Nhóm Ẩn Dụ Thị Giác**:
    1. `svg-pipeline-machine` (Băng tải / Cổng quét)
    2. `card-sorter-meter` (Phân loại thẻ & Thanh đo / Đồng hồ kim quay)
    3. `svg-cross-section` (Mặt cắt X-Ray / Toà nhà 3 tầng)
    4. `svg-dataviz-chart` (Biểu đồ đường/cột/radar tự vẽ)
    5. `balance-scale-vs` (Bàn cân đối đầu / Rớt giá & Kéo cắt Voucher)
    6. `constellation-flowchart` (Mạng lưới Hub & Flowchart)
    7. `ui-cursor-simulator` (Mô phỏng Giao diện & Con trỏ)
    8. `spatial-timeline-domino` (Dòng thời gian & Domino)
    9. `geo-map-radar` (Bản đồ & Radar)
    10. `physics-stress-test` (Thử nghiệm Vật lý IP69/Pin/Góc rộng)
    11. `overwhelm-to-clarity` (Quá tải → Dọn sạch)
    12. `evidence-clipping-receipt` (Báo chí highlight vàng / Hoá đơn)
    13. `spatial-pan-stations` (Camera pan đa trạm trên đại cảnh lớn)
    14. `zoom-out-workspace-reveal` (Zoom-out lộ diện toàn cảnh)
    15. `transcript-scroll-artifact-reveal` (Cuộn dài hồ sơ & phóng to điểm đắt giá)
    16. `funnel-sankey-flow` (Phễu lọc & Thác chảy dòng tiền Sankey)
    17. `waffle-grid-proportion` (Lưới 100 ô tỷ lệ `10×10`)
    18. `odometer-slot-ticker` (Đồng hồ công-tơ-mét / Cuộn số)
    19. `iceberg-surface-vs-depth` (Tảng băng chìm 2 tầng)
    20. `split-wipe-loupe` (Thanh gạt trước–sau / Kính lúp soi)
    21. `exploded-layer-stack` (Mô hình bóc tách đa lớp)
    22. `panel-edit-live-sync` (Thanh kéo biến đổi thời gian thực)
    23. `ticker-takeover-collision` (Cú húc va chạm chiếm chỗ)
    24. `detective-evidence-board` (Bảng điều tra nối dây đỏ SVG)
    25. `character-dossier-card` (Hồ sơ nhân vật / Thẻ chỉ số + con dấu)
    26. `acquisition-tree-merge` (Cây phả hệ & Sơ đồ thâu tóm M&A)
    27. `fixed-anchor-cycle` (Trụ cố định – Vạn vật xoay vòng)
    28. `chat-debate-thread` (Khung đối thoại / Tranh luận 2 chiều)
  - Tuyệt đối không làm các cảnh chỉ có hộp chữ tĩnh; không lặp lại cùng 1 kiểu minh hoạ ở 2 cảnh liên tiếp; chia nhịp **Time-Coded Shot Sequence** khớp từng giây với lời thoại (không bung hết hình ở đầu cảnh rồi đứng im).
- **QUY TẮC PHÂN TẦNG 2 LOẠI CẢNH (`TẦNG 1: VIDEO / BÁO CHÍ SẠCH` VS `TẦNG 2: FULL 100% MOTION HYBRID 2.5D + RIGGED SVG`):**
  1. **Tầng 1 — Cảnh chèn Video B-Roll & Báo Chí / Tư Liệu *(Ưu tiên hiển thị to rõ, sạch tuyệt đối)*:**
     - Khung Video B-roll hoặc Ảnh báo chí chiếm **`65%–82%` diện tích khung hình**. Tuyệt đối **KHÔNG nhồi nhiều sticker, hình bay hay lớp motion phức tạp đè lên làm rối mắt hoặc che nội dung chính**.
     - **Với Báo chí / Ảnh chụp trang web / Tweet có chữ ngang:** Hiển thị nguyên khung trọn vẹn (`object-fit: contain` trên nền thẻ trắng/giấy đúng tỷ lệ), **CẤM dùng `object-fit: cover` gây mất chữ hai mép** và **CẤM đặt video/sticker/nhãn xoay đè lên chữ bài báo**. Nếu có thanh tiêu đề/tóm tắt tiếng Việt, đặt ở dải footer tách rời hoàn toàn bên dưới ảnh báo (`padding-bottom` riêng). **BẮT BUỘC quét vệt tô vàng highlight dạ quang (`Yellow Highlighter Sweep`)** (`#F5C518` chuẩn / `#F2B705` Noel, dùng `mix-blend-mode: multiply` hoặc nền bán trong suốt `rgba(..., 0.42–0.45)`, `border-radius: 4px–6px`, gắn `data-layout-allow-overlap data-layout-allow-occlusion`) quét mượt từ trái sang phải (`clipPath: 'inset(0 100% 0 0)' -> 'inset(0 0% 0 0)'`) đúng mốc giọng đọc (`t >= start_of_phrase + 0.05s`) đè khít lên đúng **tiêu đề hoặc đoạn nội dung/con số liên quan** được nhắc trong video; bắt buộc mở ảnh báo gốc bằng `read_file` để đo chính xác toạ độ dòng cần tô và kiểm chứng lại trên `hyperframes snapshot` settled frame.
     - **Với Video B-Roll:** Chỉ giữ tối đa `1–2` thẻ pill gọn ở góc ngoài (tránh mặt người nói, bàn tay, sản phẩm trung tâm).
  2. **Tầng 2 — Cảnh `Full 100% Motion` *(CHỈ bung toàn lực Hybrid 2.5D + Rigged SVG khi cảnh KHÔNG chèn B-Roll hay trang báo lớn)*:**
     - **Cảnh có cơ học / hoạt động** *(máy ép, đồng hồ áp suất, bàn cân, bánh răng, chip, server, biểu đồ)*: Tách rõ bộ phận động bằng **SVG nhiều lớp có khớp (`Rigged SVG`)** hoặc **PNG nền tĩnh + SVG động chồng lớp** (đèn LED server nháy, tia laser EUV quét, mạch xung chạy, đầu piston dập ép bẹp điện thoại, kim đồng hồ quét vào vùng đỏ rồi rung kèm khói SVG, đĩa cân lắc bập bênh) diễn hành động khớp 100% với lời thoại & SFX.
     - **Chủ động tự sinh bản vẽ minh hoạ PNG tách nền + Gắn Motion sống động *(thay vì hình tĩnh nhàm chán)*:** Với các cảnh biểu tượng/chủ thể minh hoạ *(heo đất, máy chủ AI, chồng sách/tư liệu, tên lửa, khiên, hộp quà, ví tiền, kiện hàng...)*, chủ động dùng `image-generator` vẽ bộ minh hoạ nét mực đậm phẳng Neo-Brutalist đồng bộ bảng màu dự án trên nền trắng tinh (không chữ thừa) → tách nền PNG trong suốt bằng GPU CUDA (`npx --yes hyperframes@0.8.181 remove-background "<raw>" --output "<projDir>/assets/illustrations/<name>.png" --device cuda`, cache đặt ở `D:\cache`) → kiểm tra sạch viền bằng `read_file` → đưa vào bằng `<img>` (`data-layout-allow-overlap data-layout-allow-occlusion`) và **LUÔN gắn đồng thời 3 lớp chuyển động trực quan**: **(1) `Living Idle`** (lơ lửng bob / lắc nhịp đều), **(2) Camera 2.5D nhẹ** (`scale 1.0 → 1.03–1.045` / pan mượt), và **(3) SVG động tương tác chồng thẳng lên bản vẽ** (đèn LED nháy đúng vị trí khay, đồng xu/tia lửa/hạt dữ liệu SVG bay quỹ đạo parabol ra vào bản vẽ, tia quét laser, khói van, bánh răng/kim đồng hồ quay `svgOrigin`) để mọi khung hình đều sống động, không bao giờ đứng chết quá 2–3 giây.
     - **Pha trộn phong cách bổ trợ (tuỳ chủ đề ngay trong cảnh Full Motion):**
       - *Blueprint X-Ray Inset:* Hộp mặt cắt kỹ thuật xanh CAD (`#071426`) + tia quét laser đặt lọt trong khung bo cong `16px–20px` khi phân tích linh kiện/chip/AI.
       - *Editorial Collage / Detective Board:* Sợi chỉ đỏ SVG tự nối, hoá đơn tự bung cuộn khi tổng hợp nguyên nhân/tài chính (giữ nguyên luật không đè cắt chữ).
       - *Tuỳ chọn `3D Stylized Matte (Three.js)`* (chỉ bật khi được yêu cầu hoặc minh hoạ hệ thống vĩ mô Data Center / chuỗi cung ứng): dùng `vendor/three.min.js` offline, `preserveDrawingBuffer: true`, đủ ánh sáng nền (`HemisphereLight + DirectionalLight`), đồng bộ `clock` hoàn toàn qua GSAP `onUpdate` (cấm `requestAnimationFrame`).

---

## 3. QUY CHUẨN KỸ THUẬT HYPERFRAMES, TIẾNG VIỆT, SFX & GLOBAL CACHE

- **Khung hình sạch tuyệt đối:** Cấm in lên video các chữ metadata/ghi chú edit dư thừa (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `MINH HOẠ ĐỘNG`, `FULL MOTION`, `CÁCH A/B`, `TALK HEAD`). Mọi chữ trên khung hình `100%` chỉ dành cho khán giả xem video. Không vẽ thanh `.cm-topbar` / `.cm-footer` kiểu slide.
- **Tiếng Việt chuẩn dấu, Không Emoji & WCAG AA:**
  - Nạp fonts local `Be Vietnam Pro` (`600–900`) và `JetBrains Mono` (`700–800`) bằng `@font-face` (`font-display: block`) ngay **bên trong `<template><style>` của từng sub-composition** (và trong `index.html`), khai báo `font-family: 'Be Vietnam Pro', sans-serif` đồng bộ cho cả HTML lẫn mọi `<text>`/`<div>` bên trong `<svg>`/`<foreignObject>`.
  - Tiêu đề tiếng Việt in hoa dùng `Be Vietnam Pro` weight `900`, `line-height: 1.12–1.20` và đủ `padding-top` để không cắt/dính dấu mũ (`Ể, Ằ, Ấ, Ứ, Ộ...`).
  - **Không bao giờ dùng Unicode emoji** (`🎄`, `🎁`, `⚡`, `✓`, `🇻🇳`...) vì Windows Chromium fallback/lệch font — luôn vẽ biểu tượng bằng inline `<svg>`.
  - Đảm bảo tương phản WCAG AA (dùng xanh đậm `#136636` / `#145A32` cho ô nhỏ chữ trắng, cam đậm `#B83B0B` cho chữ cam trên nền kem).
- **GSAP Seek-Safe, Tâm Xoay SVG (`svgOrigin`) & Tối Ưu Fast-Capture:**
  - Mỗi cảnh có đúng `1` timeline GSAP `paused: true` đăng ký vào `window.__timelines`.
  - Khi animate hình + chữ nhãn hoặc các bộ phận đồng thời, gom vào cùng `<g id="...">`; đặt `transform="translate(x,y)"` ở `<g>` bọc ngoài `<g transform="translate(x,y)"><g id="...">` để `popIn` không ghi đè toạ độ.
  - **Tâm xoay SVG chuẩn xác (`rotation_pivot_drift = 0`):** Mọi chi tiết SVG tự xoay (*kim đồng hồ, bánh răng, đĩa silicon, cánh cân, ngôi sao*) phải vẽ toạ độ trực tiếp quanh tâm gốc `(cx, cy)` (không lồng trong `<g transform="translate(...)">` khi xoay hoặc dịch chuyển cùng lúc) và truyền rõ `svgOrigin: "cx cy"` vào tween GSAP.
  - Không đặt `transform` trong CSS trên phần tử có GSAP `tl.to()`; **không dùng CSS `filter: blur(...)`** trên layer chính để giữ hiệu năng `--experimental-fast-capture`; gắn `data-layout-allow-overlap` / `data-layout-allow-occlusion` (và `data-layout-allow-overflow` khi camera zoom/pan có chủ đích) + `data-hf-media-start-basis="local"` nếu `<video>` con có `data-start > 0`.
- **SFX:** Cắt khoảng lặng đầu dưới `-38dB` (`4ms` fade-in). Phân cấp âm lượng dịu theo nhịp chuyển động (`0.07–0.24` cho video Documentary/Khuyến mãi voice dày: `thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime/ping ~0.22–0.24`; tối đa `0.38` nếu dùng cho mẫu review A-roll/B-roll ngắn).
- **Global Cache Policy:** Lưu toàn bộ cache/temp/model/frame extract tại `D:\cache` (`TEMP`, `TMP`, `HF_HOME`, `U2NET_HOME`, `Whisper`, `HYPERFRAMES_EXTRACT_CACHE_DIR`), tuyệt đối không dùng ổ `C:`.

---

## 4. QUY CHUẨN RENDER TẬN DỤNG TỐI ĐA PHẦN CỨNG & CHỈ XUẤT DUY NHẤT 1 FILE FINAL

1. **Chuẩn bị trước render:** Chạy `sync-text.mjs --variables` khớp 100%; **tạm đóng toàn bộ phiên `hyperframes preview` đang mở** để dồn 100% GPU (`RTX NVENC`), CPU đa luồng và RAM cho render.
2. **Tăng tốc phần cứng tối đa:**
   - Lệnh render chuẩn (máy cấu hình cao `>= 12 luồng / 32GB RAM / RTX 12GB VRAM` ưu tiên `--workers 8`, chỉ hạ `--workers 6` nếu Chrome D3D11/RAM quá tải; các máy nhỏ hơn để `--workers auto`):
     `npx --yes hyperframes@0.8.181 render "<projDir>" --output "<thu-muc-chua-file-dau-vao>\<ten-video-final>.mp4" --gpu --browser-gpu --workers 8 --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`
   - Khi xuất song song cả bản `16:9` và `9:16` dùng chung pool B-roll, trỏ **cùng 1 `--frames-cache-dir`** để tái sử dụng toàn bộ frame video đã trích xuất.
   - Với video dài / `60fps`: thêm `--fps 60 --quality delivery --browser-timeout 120 --protocol-timeout 600000 --player-ready-timeout 120000` và bật `$env:HF_SEGMENTED_CAPTURE = "true"` cùng `--resume`. Chỉ lùi về `--experimental-fast-capture=false --resume` nếu cảnh B-roll nền tối silhouette khiến `drawElement` báo nhầm `suspect small frame`.
   - Khi cắt / re-encode B-roll bằng FFmpeg, ưu tiên GPU `NVENC`: `-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart` (fallback `libx264 -threads 0`).
3. **Chỉ xuất duy nhất 1 file MP4 vào đúng thư mục của file đầu vào:**
   - **Tuyệt đối không nhân bản**, không giữ bản sao trong `renders/` hay copy sang bất kỳ nơi nào khác.
   - Chỉ khi file voice/video đầu vào nằm ngay thư mục gốc ổ đĩa (VD: `F:\`) gặp lỗi Windows `EPERM: mkdir`, mới xuất tạm vào `D:\cache\hf-out\<ten>.mp4` rồi dùng `Move-Item` (KHÔNG `Copy-Item`) chuyển về đúng thư mục gốc đó và xoá thư mục tạm.
4. **Nghiệm thu sau render:** Kiểm chứng file MP4 thành phẩm bằng `ffprobe` (đúng phân giải, fps, codec, đủ thời lượng gốc) và trích xuất lưới khung hình bằng `ffmpeg` vào `D:\cache` kiểm tra trực quan trước khi bàn giao.

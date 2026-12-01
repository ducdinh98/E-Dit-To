---
name: e-dit-to-motion
description: >-
  Hệ thống quy chuẩn đầy đủ của "Ê Đít Tơ" để dựng Motion Video minh hoạ động (HyperFrames + Creative Mode bo cong nhẹ 4 góc + 28 Nhóm Ẩn Dụ Thị Giác + Render tối đa phần cứng + Xuất duy nhất 1 MP4 về thư mục gốc). Hỗ trợ 6 chế độ chuyên biệt: mode-1-talking-head (A-roll Talking Head + B-roll 16:9), mode-2-hands-on (A-roll Tay cầm sản phẩm + B-roll 16:9), mode-3-voice-off-16x9 (100% Voice-Off + B-roll 16:9), mode-4-shorts-9x16 (100% Voice-Off dọc 9:16 TikTok/Shorts Safe Zone), mode-5-documentary (Docs + Voice Documentary 16:9 @ 60fps + B_ROLL_SHEET + Tuỳ chọn 9:16), và mode-promo-campaign (Video Chương trình Khuyến mãi Intro/Outro Talking Head + Voice-Off tách nền sản phẩm & trích màu từ asset). Luôn đọc đúng 1 file mode tương ứng trong references/ trước khi thực hiện.
---

# Ê Đít Tơ Motion Video — Lõi Quy Chuẩn Chung (100% Full Logic)

> Đọc kỹ `FRAME.md` (`skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md`) và `LESSONS_LEARNED.md` trong workspace (nếu có), sau đó **đọc thêm đúng 1 file chế độ tương ứng** trong bảng dưới đây trước khi bắt tay vào phân tích:

| Chế độ (`mode`) | Loại video & định dạng | File quy tắc riêng cần đọc |
|---|---|---|
| `mode-1-talking-head` | A-Roll (Talking Head ngồi nói) + B-Roll (`16:9`) | [mode-1-talking-head.md](./references/mode-1-talking-head.md) |
| `mode-2-hands-on` | A-Roll (Tay cầm sản phẩm nói liên tục) + B-Roll (`16:9`) | [mode-2-hands-on.md](./references/mode-2-hands-on.md) |
| `mode-3-voice-off-16x9` | Thuần 100% Voice-Off + B-Roll (`16:9`) | [mode-3-voice-off-16x9.md](./references/mode-3-voice-off-16x9.md) |
| `mode-4-shorts-9x16` | Video dọc `9:16` (`1080×1920`) YouTube Shorts & TikTok — Voice-Off + B-Roll | [mode-4-shorts-9x16.md](./references/mode-4-shorts-9x16.md) |
| `mode-5-documentary` | Documentary `16:9 @ 60fps` (Docs kịch bản + Voice thu âm → `B_ROLL_SHEET.md` → Motion + Tuỳ chọn `9:16`) | [mode-5-documentary.md](./references/mode-5-documentary.md) |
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
   - Chụp snapshot bằng `npx --yes hyperframes@0.8.181 snapshot` tại cả trạng thái chuyển động lẫn **điểm dừng cuối (settled frame)** của các cảnh minh hoạ quan trọng để nghiệm thu trực quan (lỗi dấu tiếng Việt, lỗi đè chữ, sạch viền ảnh tách nền, logic chỉ hướng kim đồng hồ/mũi tên/biểu đồ).
   - Mở **HyperFrames Studio Preview** (kèm các ảnh chụp nghiệm thu) để người dùng kiểm tra và chỉnh sửa.
   - **CHỈ RENDER XUẤT DUY NHẤT 1 FILE MP4 CUỐI CÙNG** vào lại đúng thư mục chứa file video/voice đầu vào sau khi người dùng xác nhận đồng ý xuất.

---

## 2. NGUYÊN TẮC CREATIVE-MODE BO GÓC NHẸ & ĐỒ HOẠ ĐỘNG (`HTML + INLINE SVG + CSS + GSAP`)

- **Bảng màu & Chất liệu chuẩn Creative-Mode** *(trừ `mode-promo-campaign` dùng tông màu trích xuất trực tiếp từ bộ asset chương trình)*:
  - Nền giấy kem `#EFE9D9` (cảnh tổng kết cuối dùng nền xanh đậm `#136636`).
  - Viền mực đen `#0F0F0F` dày `4px–5px`, không `blur`, không `gradient` loang lổ.
  - Tối đa `2–3` màu nhấn mỗi cảnh (`#1F8A4C`, `#F06CA8`, `#E85A1F`, `#F5C518`), bóng đổ khối cứng lệch góc màu Cam `#E85A1F` tối đa `1` khối tiêu điểm mỗi cảnh.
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

---

## 3. QUY CHUẨN KỸ THUẬT HYPERFRAMES, TIẾNG VIỆT, SFX & GLOBAL CACHE

- **Khung hình sạch tuyệt đối:** Cấm in lên video các chữ metadata/ghi chú edit dư thừa (`SHOT #`, `ARCHIVE`, `EVIDENCE`, `MINH HOẠ ĐỘNG`, `FULL MOTION`, `CÁCH A/B`, `TALK HEAD`). Mọi chữ trên khung hình `100%` chỉ dành cho khán giả xem video. Không vẽ thanh `.cm-topbar` / `.cm-footer` kiểu slide.
- **Tiếng Việt chuẩn dấu & WCAG AA:**
  - Nạp Google Fonts `Be Vietnam Pro` (`500–900`), khai báo `font-family: 'Be Vietnam Pro', sans-serif` đồng bộ cho cả HTML lẫn mọi `<text>`/`<div>` bên trong `<svg>`/`<foreignObject>`.
  - Tiêu đề tiếng Việt in hoa dùng `Be Vietnam Pro` weight `900`, `line-height: 1.12–1.20` và đủ `padding-top` để không cắt/dính dấu mũ (`Ể, Ằ, Ấ, Ứ, Ộ...`).
  - Không dùng emoji cờ quốc gia (vẽ bằng inline `<svg>`).
  - Đảm bảo tương phản WCAG AA (dùng xanh đậm `#136636` cho ô nhỏ chữ trắng, cam đậm `#B83B0B` cho chữ cam trên nền kem).
- **GSAP Seek-Safe & Nhóm phần tử SVG:**
  - Mỗi cảnh có đúng `1` timeline GSAP `paused: true` đăng ký vào `window.__timelines`.
  - Khi animate hình + chữ nhãn (kim đồng hồ, biểu đồ, tem giá, điện cực...), **gom cả khối hình và chữ nhãn bên trong vào cùng 1 thẻ `<g id="...">`** hoặc container chung để chữ không bị trôi lệch.
  - Không đặt `transform` trong CSS trên phần tử có GSAP `tl.to()`; gắn `data-layout-allow-overlap` / `data-layout-allow-occlusion` cho xấp thẻ xếp chồng hoặc thẻ đè nhẹ viền khung B-roll.
- **SFX:** Cắt khoảng lặng đầu dưới `-38dB` (`4ms` fade-in). Phân cấp âm lượng dịu theo nhịp chuyển động (`0.07–0.24` cho video Documentary/Khuyến mãi voice dày: `thump ~0.07`, `whoosh ~0.08–0.09`, `click/pop ~0.16`, `chime/ping ~0.22–0.24`; tối đa `0.38` nếu dùng cho mẫu review A-roll/B-roll ngắn).
- **Global Cache Policy:** Lưu toàn bộ cache/temp/model/frame extract tại `D:\cache` (`TEMP`, `TMP`, `HF_HOME`, `U2NET_HOME`, `Whisper`, `HYPERFRAMES_EXTRACT_CACHE_DIR`), tuyệt đối không dùng ổ `C:`.

---

## 4. QUY CHUẨN RENDER TẬN DỤNG TỐI ĐA PHẦN CỨNG & CHỈ XUẤT DUY NHẤT 1 FILE FINAL

1. **Chuẩn bị trước render:** Chạy `sync-text.mjs --variables` khớp 100%; **tạm đóng toàn bộ phiên `hyperframes preview` đang mở** để dồn 100% GPU (`RTX NVENC`), CPU đa luồng và RAM cho render.
2. **Tăng tốc phần cứng tối đa:**
   - Lệnh render chuẩn:
     `npx --yes hyperframes@0.8.181 render "<projDir>" --output "<thu-muc-chua-file-dau-vao>\<ten-video-final>.mp4" --gpu --browser-gpu --workers auto --no-low-memory-mode --experimental-fast-capture --frames-cache-dir "D:\cache\hf-render-cache"`
   - Với video dài / `60fps`: thêm `--fps 60 --quality delivery` và bật `$env:HF_SEGMENTED_CAPTURE = "true"` cùng `--resume`. Chỉ lùi về `--experimental-fast-capture=false --resume` nếu cảnh B-roll nền tối silhouette khiến `drawElement` báo nhầm `suspect small frame`.
   - Khi cắt / re-encode B-roll bằng FFmpeg, ưu tiên GPU `NVENC`: `-c:v h264_nvenc -preset p4 -cq 18 -r 30 -g 30 -keyint_min 30 -movflags +faststart` (fallback `libx264 -threads 0`).
3. **Chỉ xuất duy nhất 1 file MP4 vào đúng thư mục của file đầu vào:**
   - **Tuyệt đối không nhân bản**, không giữ bản sao trong `renders/` hay copy sang bất kỳ nơi nào khác.
   - Chỉ khi file voice/video đầu vào nằm ngay thư mục gốc ổ đĩa (VD: `F:\`) gặp lỗi Windows `EPERM: mkdir`, mới xuất tạm vào `D:\cache\hf-out\<ten>.mp4` rồi dùng `Move-Item` (KHÔNG `Copy-Item`) chuyển về đúng thư mục gốc đó và xoá thư mục tạm.
4. **Nghiệm thu sau render:** Kiểm chứng file MP4 thành phẩm bằng `ffprobe` (đúng phân giải, fps, codec, đủ thời lượng gốc) và trích xuất lưới khung hình bằng `ffmpeg` vào `D:\cache` kiểm tra trực quan trước khi bàn giao.

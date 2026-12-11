# Chuẩn Phong Cách Edit Tech Review (Đức Biết Tech — `9BIyTozK6IU` + Creative Mode)

Tài liệu đúc kết DNA biên tập học trực tiếp từ video tham chiếu `https://youtu.be/9BIyTozK6IU` kết hợp bộ quy chuẩn thị giác `Creative Mode` của workspace.

## 1. Tỷ lệ & Nhịp cắt A-Roll / B-Roll
- **Tỷ lệ thời lượng chuẩn:** ~55–60% A-Roll (bao gồm cả Punch-in cận cảnh), ~30–35% B-Roll thực tế/bổ sung, ~8–15% Full Motion đồ hoạ phân tích sâu hoặc minh hoạ điểm nhấn.
- **Nhịp cắt trung vị (Median shot):** ~6–10 giây mỗi B-Roll (những đoạn recap nhanh ở cuối có thể 4–6 giây/cú).
- **Chuyển cảnh giữa A-Roll & B-Roll:** **100% Hard Cut** (cắt thẳng dứt khoát theo nhịp câu nói, tuyệt đối không dùng cross-dissolve hay hiệu ứng lướt sến giữa người nói và cảnh tay cầm máy).
- **Bảo vệ Live Demo:** Khi A-Roll đang thao tác thực tế trên màn hình điện thoại (xem giá web, đo FPS, lướt Settings...), **tuyệt đối không cắt sang B-Roll**; dùng **Punch-in 120–125%** (lệch tâm nhẹ `50% x 48%`) để người xem đọc rõ chi tiết nhỏ.
- **Cặp B-Roll Gaming chuẩn mẫu:** Cắt POV cận tay chơi game combat (`~7–8s`) → Hard Cut trực diện người cầm máy chơi ngang (`~6–7s`).
- **Quy tắc lấy B-Roll bổ sung từ YouTube (khi sản phẩm thiếu source nội bộ):** Gom đa nguồn (tối thiểu 3 video/máy) và cắt đa góc nhịp nhanh (`~4.5–6.0s`/cú). **Được phép lấy các cảnh hands-on / cầm máy trải nghiệm / test camera / lifestyle có lộ mặt người**, nhưng **TUYỆT ĐỐI CẤM lấy cảnh Talking Head ngồi/đứng nói chuyện trước ống kính** vì đó là A-Roll của kênh khác (bắt buộc soi contact sheet `1s` + đầu/giữa/cuối clip cắt để loại bỏ hoàn toàn).
- **Xử lý Ảnh chụp thử Camera:** Đặt trên nền chấm bi tối `#0B0B0B`, ảnh bo nhẹ 4 góc chiếm ~90–94% khung hình, chuyển giữa các ảnh bằng hiệu ứng **Push/Slide ngang 4 frames (`0.133s`)**.
- **Recap Montage cuối bài:** Trước đoạn Verdict & Outro sạch, ghép chuỗi montage 3–4 B-Roll đẹp nhất (~4.5–6s/cảnh) tóm tắt lại điểm mạnh sản phẩm.
- **Vùng Pass-through sạch 100%:** Intro đầu (`0–8s`), đoạn test ảnh/video camera và Outro cuối (`12–15s` cuối) giữ sạch hình gốc để người dùng tự ghép Intro bumper kênh, khung Đăng ký và nhạc nền.

## 2. Âm thanh & Xử lý Màu
- **Giọng đọc A-Roll:** Giữ nguyên 100% không cắt xén/tua nhanh (`volume: 1.0`).
- **B-Roll & TVC chèn:** Luôn tắt tiếng (`muted` / `-an`) để không lấn giọng đọc.
- **SFX đồ hoạ:** Cắt khoảng lặng đầu dưới `-38 dB`, fade-in `4ms`, trộn ở mức nền dịu **`0.35`** (`-9.1 dB` trong Premiere), chỉ phát khi thẻ/biểu đồ xuất hiện.
- **Màu Sony A7IV S-Log3:** Áp LUT Rec.709 cân bằng tương phản vừa mắt (`sony_slog3_to_rec709_v2.cube`) khi xuất video final; khi xuất Premiere Pro giữ nguyên file gốc trên Track V2 riêng để người dùng kiểm soát hoàn toàn trong Lumetri Color.

## 3. Quy chuẩn Đồ hoạ `Creative Mode` Trên Nền Video
- **Bảng màu:** Nền giấy kem `#EFE9D9` (Full Motion), nền Verdict xanh đậm `#136636`, viền mực đen `#0F0F0F` dày `4–5px`, bóng đổ khối cứng cam `#E85A1F` (tối đa 1 thẻ tiêu điểm mỗi cảnh), màu nhấn vàng `#F5C518`, hồng `#F06CA8`, cam chữ `#B83B0B` đạt WCAG AA.
- **Bo cong 4 góc bắt buộc:** Khung lớn `16–24px`, thẻ/badge `12–16px`, pill `999px` (không dùng `0px`).
- **Định vị A-Roll / B-Roll Overlay:** Đặt thẻ gọn ở `rail-left` (`left: 48px, width: 410px`) hoặc `rail-right` (`right: 48px, width: 410px`), tuyệt đối không che mặt người nói, hai bàn tay hoặc sản phẩm chính.
- **An toàn Font Tiếng Việt:**
  - Dùng bộ `Be Vietnam Pro` (500–900) + `JetBrains Mono` (700–800) bản offline trong `assets/fonts/`.
  - `font-display: block;` trong `@font-face` để không bao giờ xuất hiện chữ fallback khi render.
  - Chuẩn hoá chuỗi Unicode NFC; mọi icon (`✓`, `⚡`, cờ) vẽ bằng Inline `<svg>`.

## 4. Chế độ Dọc `9:16` (TikTok / Reels / YouTube Shorts — Mẫu 6B)
- **Độ phân giải Sequence & Canvas:**
  - Canvas thiết kế HyperFrames logic: **`1080×1920`**.
  - Sequence Premiere mặc định: **`2160×3840`** (4K dọc, xuất Alpha `--scale 2`) hoặc **`1080×1920`** (FHD dọc, xuất Alpha `--scale 1`), đồng bộ tự động với XML/A-Roll dọc đầu vào.
- **TikTok Safe Zone (`assets/TikTok+Safe+Zone.png` trên hệ quy chiếu `1080×1920`):**
  - Top Dead Zone: `y >= 160px` (chừa trống `160px` mép trên).
  - Bottom Dead Zone: `y <= 1440px` (chừa trống `480px` mép dưới tránh caption, tên kênh và thanh nhạc).
  - Left Margin: `x >= 120px`.
  - Right Margin (chữ L ngược): nửa trên `y: 160..840px` giữ `x <= 960px` (rộng `840px`); nửa dưới `y: 840..1440px` lùi sâu `x <= 760px` (rộng `640px`, tránh cột nút Avatar/Tim/Bình luận/Share).
- **Vị trí Overlay & Tự động Scale B-Roll Ngang (`16:9` → `9:16`):**
  - Không dùng `rail-left`/`rail-right` của `16:9`; đặt tối đa `1–2` thẻ/pill overlay gọn vào dải trên (`y: 170..430px, x: 120..960px`) hoặc dải dưới-trái (`y: 1020..1420px, x: 120..760px`), tránh đè mặt/bàn tay.
  - B-Roll quay ngang (`3840×2160` / `1920×1080`) trên Track V2 mặc định dùng `"fit": "cover"` (`scale` tự tính trong `build_premiere_xml.py`) để phủ kín chiều cao dọc; ảnh/clip báo chí hoặc màn hình chữ ngang dùng `"fit": "contain"` (`~94%` chiều ngang, `center_y: -0.04` nằm gọn Safe Zone) kết hợp quét highlight vàng dạ quang.
  - Ảnh test Camera (`cam_slides`) tự căn khung `88% × 62%` nằm phía trên đáy Safe Zone trên nền dot-grid `#0B0B0B`.
- **Không xuất file SEO YouTube:** Bản dọc `9:16` **KHÔNG** chạy `youtube-seo-metadata` (chỉ áp dụng cho YouTube `16:9`).

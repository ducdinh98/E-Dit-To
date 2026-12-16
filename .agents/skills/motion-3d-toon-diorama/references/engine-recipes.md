# Engine Recipes & Engineering Rules — Three.js 3D Toon Diorama + GLSL Sobel Ink Outline

Tài liệu kỹ thuật đúc kết từ thực chiến (`Thái Dương Năng V2` & `Chống Rung Quang Học OIS`) giúp mỗi video 3D Toon mới chạy mượt ngay lần đầu, nét mực đều `~2.2px`, màu tươi pastel không cháy sáng, phụ đề sắc nét và xuất Premiere Smart Hybrid không lỗi.

---

## 1. Hệ Thống Chiếu Sáng & 4-Step Toon Gradient (Không Cháy Trắng)

```js
// Ánh sáng cân bằng (~1.50 tổng cộng — KHÔNG vượt quá 1.7 để không bết trắng)
scene.add(new THREE.HemisphereLight(0xE0F0FA, 0x62707D, 0.50));
scene.add(new THREE.AmbientLight(0xffffff, 0.08));

const keyLight = new THREE.DirectionalLight(0xFFF5DF, 0.92);
keyLight.position.set(8, 15, 7);
keyLight.castShadow = true;
keyLight.shadow.mapSize.width = 2048;
keyLight.shadow.mapSize.height = 2048;
keyLight.shadow.radius = 2.4;
keyLight.shadow.bias = -0.0018;
keyLight.shadow.normalBias = 0.035;
scene.add(keyLight);

// BẮT BUỘC dùng THREE.RGBAFormat (KHÔNG dùng THREE.RedFormat)
const gradData = new Uint8Array([
  120, 120, 120, 255,
  170, 170, 170, 255,
  218, 218, 218, 255,
  255, 255, 255, 255
]);
const toonGrad = new THREE.DataTexture(gradData, 4, 1, THREE.RGBAFormat);
toonGrad.minFilter = THREE.NearestFilter;
toonGrad.magFilter = THREE.NearestFilter;
toonGrad.generateMipmaps = false;
toonGrad.needsUpdate = true;
```

- **Quy tắc bảng màu theo bối cảnh thực tế:** Tránh chọn màu albedo quá sáng (`> #ECEEF2`) cho vách/tường lớn hay mặt sàn để bậc sáng `255` của toon gradient không bị cháy bết lên `#FFFFFF`. Phối bảng màu pastel theo đúng không gian kịch bản: ví dụ khoang máy bay (`#95C8E8` bầu trời + `#EBE8E0` vách thân máy bay + `#314459` thảm xanh + `#3A6EA5` ghế ngồi), sân thượng (`#9BC1D8` trời + gạch ấm/bồn Inox), bàn gỗ studio (`#B07B4B`), hoặc **chỉ dùng** tấm thảm lab `#6A94A3` khi kịch bản thực sự nói về mổ xẻ linh kiện trên bàn kỹ thuật. Giữ vỏ thiết bị trong khoảng `#94A1AF`–`#EEF2F6` để chủ thể & thẻ chú thích `#FFFFFF` nổi bật rõ nét.
- **CẤM truyền `{ flatShading: true }`** vào `new THREE.MeshToonMaterial(...)` (gây warning console).

---

## 2. 2-Pass GLSL Sobel Depth+Normal Ink Outline (`assets/diorama-post.js`)

- Nạp sẵn `assets/diorama-post.js` (`window.createToonInkPipeline(THREE, renderer, scene, camera, W, H)`).
- Cơ chế:
  1. Render `normalDepthRT` (`MeshNormalMaterial` + `DepthTexture UnsignedIntType`, `samples: 0`) sau khi ẩn tạm toàn bộ mesh thuộc `rig.outlineExcludeMeshes`.
  2. Hiện lại `outlineExcludeMeshes`, render `colorRT` (`samples: 4, HalfFloatType`).
  3. Pass hậu kỳ vẽ nét mực `#181A1E` dựa trên gradient độ sâu + khác biệt vector pháp tuyến, kết thúc shader bằng **`#include <encodings_fragment>`** (Three.js r152/r153) — tuyệt đối không dùng `pow()` trong GLSL.
- **Tỷ lệ kích thước vàng:** Giữ mô hình chính dài/rộng khoảng `3.0–5.5` world units và khoảng cách camera `3.2–9.0` units để `nearFade` trong `diorama-post.js` giữ đường viền mực sắc nét `~2.2px` (quá xa `> 16` units nét viền cạnh nội bộ sẽ mờ dần).
- **Những gì PHẢI đưa vào `rig.outlineExcludeMeshes`:**
  - Thấu kính thuỷ tinh trong suốt, vỏ kính bảo vệ, tia sáng/luồng sáng, hạt dòng chảy phát sáng, vòng từ trường, sóng âm thanh, vòng hồng tâm / vệt nhòe, màn hình LCD UV (`PlaneGeometry` phát sáng).
  - Nhờ loại khỏi pass normal/depth, toàn bộ chi tiết cơ khí nằm *bên dưới* hoặc *sau* lớp thuỷ tinh vẫn giữ được viền mực đen sắc nét không bị kính che mất!

---

## 3. Khung Hình `9:16` vs `16:9` & Bố Cục Camera An Toàn

### Khung dọc `9:16` (`1080×1920`, `aspect = 0.5625`, `FOV = 44°`)
- Chiều ngang khung nhìn ở khoảng cách `d = 7.5`: chỉ rộng `~3.4` units (`2 × 7.5 × 0.5625 × tan(22°)`), trong khi chiều cao rộng `~6.0` units!
- **Luật bố cục `9:16`:**
  - **Sắp xếp theo trục DỌC thay vì bày dàn hàng ngang rộng `> 3.5` units.** Nếu có màn hình phụ (Live Viewfinder / Đồng hồ đo), đặt nó **phía trên và hơi lùi về sau** mô hình chính (`y ≈ 3.85, z ≈ -2.55`) thay vì đặt ngang hông.
  - Ở các cú máy đặc tả gần (`closeup`), đẩy mục tiêu camera `tgt.y` cao thêm `+0.15..+0.25` để hạ phần đỉnh mô hình xuống, chừa khoảng không thoáng sạch ở dải trên cho phụ đề Karaoke 1 dòng (`top: 158px`).
  - **Chỉ tạo bối cảnh thật đúng theo kịch bản:** Luôn dựng mặt sàn/mặt đất + kiến trúc không gian + cửa sổ/bầu trời/đạo cụ thực tế theo đúng ngữ cảnh bài viết để đổ bóng thật — **TUYỆT ĐỐI KHÔNG đóng khung mọi video lên cùng một tấm thảm bàn kỹ thuật (`cuttingMat`) hay khối hộp trên cọc vô hồn**. Mọi màn hình đo sóng phải được gắn hợp lý theo không gian (VD: màn hình gập từ trần máy bay tự thu lên `y > 6.5` ở toàn cảnh) và đặt phía trên (`y >= 340px`, dưới dải phụ đề `top: 158px`) khi phân tích.

### Khung ngang `16:9` (`1920×1080`, `aspect = 1.7778`)
- Khi dựng `16:9` (`FOV = 40–44°`), chiều ngang mở rộng gấp ~3 lần (`~11` units ở `d = 8`): có thể đặt màn hình Viewfinder / Bảng so sánh song song ở bên phải (`x = +3.2`) cạnh mô hình chính (`x = -1.2`), và đặt dải phụ đề 1 dòng ở phần đáy (`bottom: 72px`).

---

## 4. Kho Khối Dựng Procedural Tái Sử Dụng (`*-builders.js`)

1. **Deterministic Pseudo-Random (Zero `Math.random()`):**
   ```js
   function hash01(n) { const s = Math.sin(n * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); }
   ```
2. **Texture Vẽ Canvas (Cấm tuyệt đối chữ/số trong texture để không ngược UV hay nhoè):**
   - Tấm thảm cắt kỹ thuật, bo mạch PCB với đường mạch & tụ điện, lưới cảm biến RGB Bayer, cuộn dây đồng quấn ngang, nam châm phân cực Đỏ/Xanh, màn hình Viewfinder cuộn UV (`vfTex.offset.set(u, v)`).
3. **Cấu Kiện Cơ Khí Nối Điểm Động (`placeSegmentBetween`):**
   - Dùng `CylinderGeometry(..., 1.0, ...)` (chiều cao đơn vị `1.0`) cho dây treo kim loại, thanh truyền động, tia sáng khúc xạ hoặc piston — mỗi frame tính `placeSegmentBetween(mesh, ptA, ptB)` để 2 đầu nối khít 100% khi bộ phận rung/lắc/dịch chuyển.
4. **Dòng Tín Hiệu / Hạt Dòng Chảy Theo Quỹ Đạo (`CatmullRomCurve3` + `TubeGeometry`):**
   - Dùng `curve.getPointAt(u)` cho các gói hạt dữ liệu, electron, nước nóng/lạnh chạy mượt dọc ống dẫn/dây đồng.
5. **Thẻ Callout 3D Bám Theo Điểm Neo (`PILL_EST` Tĩnh):**
   - Chiếu toạ độ local qua `group.updateMatrixWorld(true)` -> `pt.applyMatrix4(...)` -> `.project(camera)`.
   - Khai báo bảng chiều rộng ước lượng tĩnh `PILL_EST[id]` — **TUYỆT ĐỐI KHÔNG đọc `offsetWidth`/`offsetHeight` trong `onUpdate`** (dính lỗi lint `gsap_callback_dom_measurement`).
   - Kẹp an toàn `9:16` TikTok Safe Zone: `const safeRight = py > 840 ? 755 : 950; px = clamp(px, 120, safeRight - pillW); py = clamp(py, 420, 1380);`.
   - Gắn `data-layout-allow-overflow` lên `#callout-lines` và từng `<g id="lg-...">`.
6. **Thế Giới Thực, Nhân Vật 3D Hữu Cơ & Chuyển Trạng Thái `Solid ↔ Cutaway` Liền Mạch:**
   - Tách riêng `assets/<topic>-env.js` dựng đúng không gian kịch bản; dùng `THREE.Shape.holes` để đục cửa sổ/ô thoáng thật nhìn thấu ngoại cảnh 3D có chiều sâu (cánh máy bay, động cơ quay, mây trôi parallax) thay vì vẽ giả 2D.
   - **Tắt `addInkEdges` trên khối hữu cơ** (đầu/tay/tóc nhân vật 3D, mây, nút cao su cong) và giữ `keyLight.shadow.normalBias = 0.035` để `diorama-post.js` tự vẽ viền silhouette mượt mà, tránh sọc răng cưa hoặc sọc bóng mờ trên da nhân vật.
   - Khi chuyển đổi giữa **Toàn cảnh nhân vật (`isCutaway = false`)** và **Macro cắt lớp (`isCutaway = true`)**, tách 2 trạng thái sạch: ở `Solid`, đóng kín đầu nhân vật + nắp vỏ thiết bị (`budFrontCap`) và ẩn ruột điện tử; ở `Cutaway`, dùng quả cầu mặt/cằm liền mạch + 4 vách hốc cắt lắp kín khít (không để hở màu nền/ghế sau lưng) đồng thời đặt ống tai/linh kiện hoàn toàn phía trước vách hốc để không bị che khuất.

---

## 5. Checklist 13 Bẫy Đã Khắc Phục (KHÔNG Được Tái Phạm)

1. **`.clip[data-composition-id]` trong `index.html`:** HyperFrames xoá `data-composition-src` khi compile sub-composition, nên selector `.clip[data-composition-src]` làm Track 1 rớt xuống `y = 1920px` (mất sạch phụ đề!). **Luôn dùng `.clip[data-composition-id]`.**
2. **Resolve Shadow DOM trong sub-comp:** `const host = document.querySelector('#slot-...'); const rootEl = (host && host.shadowRoot) ? (host.shadowRoot.querySelector('#root') || host.shadowRoot) : ...`
3. **Giới hạn `< 280` dòng mỗi file `.html`:** Đưa toàn bộ code builder 3D, animator và mảng dữ liệu phụ đề ra `assets/*.js`, nạp qua `<script src="../assets/...">` trong `<template>`.
4. **Không truyền `flatShading: true` cho `MeshToonMaterial`**, và luôn dùng `THREE.RGBAFormat` cho `DataTexture`.
5. **Không dùng `pow()` trong GLSL**, không gắn `DepthTexture` vào `WebGLRenderTarget` có `samples > 0`, luôn kết thúc post-shader bằng `#include <encodings_fragment>`.
6. **Phụ đề Karaoke sắc nét 1 dòng (`top: 158px` ở `9:16`):** Để `.kw { opacity: 1; color: #D4D8DE; }` (chữ chưa đọc xám nhạt sáng) với viền `-webkit-text-stroke: 11px #141414; paint-order: stroke fill;` — **cấm giảm `opacity` của `.kw` dưới 1** vì viền đen sẽ bị trong suốt bóng ma. Giới hạn `<= 4` từ và `<= 22` ký tự/dòng.
7. **`@font-face` cục bộ `Be Vietnam Pro`:** Phải nhúng cả trong `<template><style>` của mỗi sub-composition (`font-display: block`), không chỉ ở `index.html`.
8. **Zero Unicode emoji** trong HTML/SVG/JSON hiển thị.
9. **Cờ lệnh `hyperframes snapshot`:** Luôn dùng `-o "<dir>" --no-end --describe false` (không dùng `--out`, không gộp `--at` với `--composition`).
10. **Track 3 SFX không chồng lấn (`clip_overlap`):** Đặt `data-duration` từng thẻ `<audio>` SFX ngắn hơn khoảng cách tới SFX kế tiếp; giữ voice gốc nguyên nhịp (`loudnorm -15.5 LUFS`).
11. **Xoá thư mục Premiere cũ trước khi export lại** (`export_hyperframes_premiere.py --validate`) để tránh file scene dư thừa.
12. **Global Cache `D:\cache`:** Đặt `$env:TEMP="D:\cache\tmp"; $env:TMP="D:\cache\tmp"`, `--frames-cache-dir "D:\cache\hf-render-cache-..."`, mọi bản build `faster-whisper` chạy qua `D:\cache\venv_whisper\Scripts\python.exe`.
13. **Đóng khung mọi chủ đề lên bàn cắt `cuttingMat` & quy giản con người/sản phẩm thành khối hộp vô hồn:** Cấm rập khuôn bố cục OIS cho kịch bản có địa điểm/nhân vật riêng; bắt buộc phân tích bối cảnh thực từ kịch bản trước khi code, tách `*-env.js`, tắt `addInkEdges` trên hình hữu cơ, bật `shadow.normalBias = 0.035`, và khép kín hốc cắt lớp `Solid ↔ Cutaway` không để hở nền sau hay che mất cấu trúc giải phẫu bên trong.

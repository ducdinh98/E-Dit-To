---
name: motion-3d-toon-diorama
description: >-
  Dựng Video Giải Thích Cơ Chế / Kiến Thức Phong Cách 3D Toon Diorama Thuần Code
  (Three.js + 2-Pass GLSL Sobel Ink-Outline + HyperFrames, 9:16 TikTok/Shorts hoặc 16:9 YouTube)
  từ file Voice thu âm + Kịch bản chữ (.docx/.txt/.md hoặc dán trực tiếp) đạt chất lượng render/nét mực
  3D của demo Chống Rung OIS, bắt buộc phân tích đúng bối cảnh, nhân vật con người và dáng vật thể thực từ
  kịch bản — không rập khuôn mọi video lên cùng một bàn kỹ thuật hay khối hộp đơn giản.
  Code thẳng thế giới 3D + mô hình cắt lớp liên hoàn One-Take theo từng câu thoại,
  thẻ chú thích 3D bám linh kiện, phụ đề Karaoke 1 dòng khớp 1-1 kịch bản và Whisper CUDA (`D:\cache`),
  chạy `check` 0/0 + xuất **Storyboard bằng 10–12 ảnh WebGL 3D thật** (`STORYBOARD.md` + `boards/snaps/`)
  để người dùng check và duyệt toàn bộ các cảnh, sau đó **KHÔNG xuất MP4 demo** mà đóng gói thẳng thành
  **Project Adobe Premiere Pro Smart Hybrid** (`V1` 3D H.264 CFR + `V2` Karaoke ProRes 4444 Alpha + Voice/SFX)
  về đúng thư mục chứa file voice gốc.
---

# Motion 3D Toon Diorama (`9:16` & `16:9`) — Code Thẳng 3D Thật → Storyboard Check 3D → Xuất Premiere Pro

> Skill độc lập 100% tách rời hoàn toàn khỏi quy chuẩn 2D `creative-mode` / `FRAME.md` / Storyboard 2D HTML, dựng thẳng bằng **Three.js + 2-Pass GLSL Sobel Ink-Outline + HyperFrames**.
> **Bắt buộc đọc trước khi code:**
> - [references/engine-recipes.md](./references/engine-recipes.md) (ánh sáng Toon 4 bậc không cháy trắng, `diorama-post.js` 2-pass Sobel GLSL `~2.2px`, bố cục `9:16`/`16:9`, Callout 3D & 13 bẫy đã xử lý).
> - `LESSONS_LEARNED.md` ở thư mục gốc workspace.
> - `assets/TikTok+Safe+Zone.png` (khi dựng bản dọc `9:16`).

---

## 1. ĐẦU VÀO & NGUYÊN TẮC DỰNG 3D THỰC TẾ

- **Đầu vào chính:** `1` file Voice thu âm (`.wav`, `.mp3`, `.m4a`) **+** `1` Kịch bản chữ (`.docx`, `.txt`, `.md` hoặc dán trực tiếp trong chat).
- **Bảo toàn Voice Gốc:** Tuyệt đối **KHÔNG** cắt bỏ câu, tua tốc độ hay sửa lời voice gốc. Giữ `100%` nhịp nói và thời lượng nguyên bản (`±0.00s`).
- **Luật Hiểu Bối Cảnh & Chống Đóng Khung Khuôn Mẫu (`Context-First Worldbuilding`):**
  - Demo **Chống Rung OIS** chỉ là chuẩn mực về **chất lượng render Toon 4 bậc + nét mực Sobel GLSL**, tuyệt đối **KHÔNG** phải khuôn mẫu bắt buộc dựng mọi video lên cùng một bàn thảm xanh `cuttingMat` với các hộp chữ nhật đặt trên cọc kim loại.
  - Trước khi viết bất kỳ dòng code Three.js nào, phải bóc tách đủ 4 thành phần từ **cả lời thoại lẫn kịch bản hình ảnh/B-roll**: *(1) Không gian bối cảnh thực tế* (VD: khoang máy bay có cửa sổ oval thấy cánh/động cơ/mây trời, sân thượng, căn phòng, cơ thể người...); *(2) Nhân vật con người, cảm xúc & cử động tay chân* khi kịch bản có người (VD: hành khách nhíu mày/mỉm cười và đưa tay chạm tai nghe, tiếp viên bưng khay nước...); *(3) Dáng vật thể hữu cơ/đặc trưng thật* của chủ thể (VD: AirPods Pro, cấu trúc tai người giải phẫu, ly nước...); *(4) Thiết bị đo/sóng hoà nhập tự nhiên vào bối cảnh* (VD: màn hình gập từ trần máy bay tự thu lên ở cảnh toàn cảnh).
  - Bố cục One-Take chuyển mượt mà giữa **Toàn cảnh bối cảnh thật (`Solid`) ↔ Cận cảnh cắt lớp cơ chế (`Cutaway`)** qua cơ chế bật/tắt vỏ khép kín (`Solid ↔ Cutaway`) thay vì để lộ ruột cơ khí thô ngay từ giây đầu.
- **Storyboarding Bằng Ảnh 3D Thật (CẤM Vẽ Nháp 2D HTML/SVG):**
  - Không bao giờ dùng bảng lưới 2D HTML/SVG nháp để giả lập Storyboard 3D.
  - Phải **code thẳng mô hình 3D Three.js thật** (`builders.js` + `animator.js` + `diorama-post.js`), chạy `hyperframes check` 0/0, rồi chụp **10–12 khung hình WebGL 3D thật** làm Storyboard trực quan (`STORYBOARD.md` + `boards/snaps/`) để người dùng check từng Hồi cảnh 3D trước khi đóng gói thành Project Adobe Premiere Pro.
- **Chuẩn Đóng Gói Đầu Ra:** Mặc định **KHÔNG render file MP4 demo** (chỉ xuất khi người dùng yêu cầu riêng sau đó). Đầu ra duy nhất là **1 bộ Project Adobe Premiere Pro Smart Hybrid** đặt ngay tại thư mục chứa file voice gốc để người dùng mở chỉnh sửa và tự xuất video.

---

## 2. QUY TRÌNH 4 BƯỚC (CODE 3D → CHECK STORYBOARD 3D THẬT → XUẤT PREMIERE PRO)

### Bước 1 — Bóc Băng Whisper CUDA, Đối Chiếu Kịch Bản & Chuẩn Hoá Voice / Phụ Đề

1. Đặt biến tạm tại `D:\cache`:
   ```powershell
   $env:TEMP="D:\cache\tmp"; $env:TMP="D:\cache\tmp"
   ```
2. Bóc băng word-timestamp cấp từ trên GPU:
   ```powershell
   D:\cache\venv_whisper\Scripts\python.exe ".agents/skills/motion-3d-toon-diorama/scripts/transcribe_voice_cuda.py" `
     --audio "<duong-dan-voice>" --out "D:\cache\<ten-du-an>\voice_words.json" --language vi
   ```
3. Đọc kịch bản (`.docx`/`.txt`/`.md`) và đối chiếu với `voice_words.json` — nếu có đoạn Whisper nghe nhầm hoặc người đọc chêm chữ ngoài kịch bản, cắt MP3 đoạn ngắn vào `D:\cache` và **nghe kiểm chứng trực tiếp bằng `read_file`**.
4. Chuẩn hoá voice gốc (`2-pass loudnorm` `-15.5 LUFS`, `48kHz stereo PCM`, giữ nguyên 100% thời lượng):
   ```powershell
   python ".agents/skills/motion-3d-toon-diorama/scripts/normalize_voice.py" `
     --in "<duong-dan-voice>" --out "videos\<ten-du-an>\audio\voice-master.wav"
   ```
5. Tạo mảng phụ đề Karaoke 1 dòng tự động vá chính tả theo kịch bản:
   ```powershell
   python ".agents/skills/motion-3d-toon-diorama/scripts/generate_karaoke_chunks.py" `
     --words-json "D:\cache\<ten-du-an>\voice_words.json" `
     --script "<duong-dan-kich-ban>" `
     --out-js "videos\<ten-du-an>\assets\captions-data.js" `
     --global-var "DIORAMA_CAPTION_CHUNKS" --max-words 4 --max-chars 22
   ```
   *(Rà lại log `[REVIEW]` của script và sửa nốt dấu câu/từ ad-lib nếu cần trong `captions-data.js`.)*

### Bước 2 — Phân Tích Bối Cảnh Kịch Bản, Khởi Tạo Tài Nguyên & Code Thế Giới 3D Modular

1. **Phân tích Bối cảnh & Thực thể (`Worldbuilding Breakdown`):** Liệt kê rõ từ file kịch bản tất cả **địa điểm**, **nhân vật con người & biểu cảm/hành động**, **hình dáng thật của sản phẩm/cơ quan**, và **đạo cụ phụ hoạ** — chỉ chọn bàn kỹ thuật `cuttingMat` khi kịch bản thực sự là cảnh mổ xẻ linh kiện trên bàn lab.
2. Khởi tạo `videos/<ten-du-an>/` và copy runtime offline từ skill:
   - `.agents/skills/motion-3d-toon-diorama/assets/vendor/three.min.js` → `vendor/three.min.js`
   - `.agents/skills/motion-3d-toon-diorama/assets/vendor/gsap.min.js` → `assets/vendor/gsap.min.js`
   - `.agents/skills/motion-3d-toon-diorama/assets/diorama-post.js` → `assets/diorama-post.js`
   - `.agents/skills/motion-3d-toon-diorama/assets/fonts/*.woff2` → `assets/fonts/`
   - Chọn SFX phù hợp từ `assets/sfx/` (`whoosh-short.wav`, `click-soft.wav`, `pop.wav`, `ping.wav`, `chime.wav`, `key-press.wav`, `sparkle.wav`) → `audio/sfx/`.
3. Code thẳng hệ module 3D chuyên biệt theo chủ đề (giữ mọi `.html` `< 280` dòng):
   - `assets/<topic>-env.js`: `window.build<Topic>Environment(THREE, scene, ctx)` dựng đúng không gian thế giới của kịch bản (vách/cửa sổ đục lỗ thực bằng `THREE.Shape.holes` nhìn thấu ngoại cảnh 3D, nội thất, đạo cụ & màn hình đo theo bối cảnh).
   - `assets/<topic>-builders.js`: `window.build<Topic>DioramaScene(THREE, scene)` nạp `*-env.js`, dựng nhân vật 3D (khuôn mặt biểu cảm, tay khớp chuyển động thật), dáng sản phẩm thật/cơ quan giải phẫu hữu cơ với trạng thái chuyển đổi **`Solid ↔ Cutaway`** liền mạch, kết cấu `4-step Toon RGBA`, texture procedural `0` chữ, và `outlineExcludeMeshes`.
   - `assets/<topic>-animator.js`: `window.create<Topic>Animator(THREE, rig, camera)` chứa `CAM_KEYS` 5–10 Hồi One-Take nối mạch **Toàn cảnh (`Solid`) ↔ Macro cắt lớp (`Cutaway`)**, cơ học & cử động tay/biểu cảm chính xác, và `setupCallouts(rootEl)` với `PILL_EST` tĩnh.
   - `compositions/scene-3d-<topic>.html` (`< 200` dòng): Khởi tạo `WebGLRenderer`, ánh sáng (`Hemi 0.50 + Ambient 0.08 + Dir 0.92` kèm `shadow.bias = -0.0018`, `shadow.normalBias = 0.035`), nạp `*-env.js`, `*-builders.js`, `*-animator.js`, `diorama-post.js`, `gsap.timeline({ paused: true })` + `hf-seek`.
   - `compositions/captions-karaoke.html` (`~110` dòng): Track 1 nền trong suốt, `.cap-stage` ở `top: 158px` (cho `9:16`) hoặc `bottom: 72px` (cho `16:9`), `.kw { opacity: 1; color: #D4D8DE; -webkit-text-stroke: 11px #141414; paint-order: stroke fill; }`.
   - `index.html` + `hyperframes.json` (`1080×1920` hoặc `1920×1080`, `30fps`): Bắt buộc dùng `.clip[data-composition-id]` *(tuyệt đối KHÔNG dùng `[data-composition-src]`)*, Track 3 SFX đặt `data-duration` không chồng lấn thời gian.

### Bước 3 — Nghiệm Thu Kỹ Thuật & CỔNG DUYỆT STORYBOARD 3D THẬT (`STORYBOARD.md` + PNG)

1. Chạy `check` bằng CLI đã cache:
   ```powershell
   $env:TEMP="D:\cache\tmp"; $env:TMP="D:\cache\tmp"
   node "D:\cache\npm-cache\_npx\ac3b1248114d4dbf\node_modules\hyperframes\dist\cli.js" check --json
   ```
   - Bắt buộc đạt **`0 error`, `0 warning`, `0 layout issue`**.
2. Chụp **`10–12` ảnh WebGL 3D thật** trải đều tất cả các Hồi vào `videos/<ten-du-an>/boards/snaps/`:
   ```powershell
   node "D:\cache\npm-cache\_npx\ac3b1248114d4dbf\node_modules\hyperframes\dist\cli.js" snapshot --at "t1,t2,...,t12" --no-end --describe false -o "videos\<ten-du-an>\boards\snaps"
   ```
3. AI mở soi **100% tất cả các ảnh PNG trong `boards/snaps/` bằng `read_file`** và tự sửa sạch lỗi kỹ thuật + kiểm định đúng bối cảnh kịch bản trước khi trình duyệt:
   - **Kiểm định đúng bối cảnh kịch bản:** Không gian thực tế (máy bay/phòng/đường phố...), nhân vật con người (nếu kịch bản có nhắc) và hình dáng nhận diện thật của sản phẩm có xuất hiện rõ ràng đúng như lời thoại/kịch bản không — nếu nhìn giống bàn lab/khối hộp đơn giản rập khuôn hoặc thiếu nhân vật/bối cảnh cốt lõi, **bắt buộc dựng lại trước khi lập `STORYBOARD.md`**.
   - **Kiểm định kỹ thuật 3D:** Chi tiết cắt lớp không hở nền hay cắt vào nhau (`Solid ↔ Cutaway` khép kín), không mất phần tử ra ngoài khung `9:16`, nền/vỏ không cháy trắng quá sáng, đầu mũi tên Callout 3D rõ nét, phụ đề không chạm đỉnh mô hình hay màn hình đo sóng.
4. Lập tệp **`videos/<ten-du-an>/STORYBOARD.md`** tổng hợp bảng toàn bộ các Hồi (`STT`, `VOICE IN–OUT`, câu thoại gốc, mô tả diễn hoạt 3D + góc máy `CAM_KEYS`, thẻ Callout 3D + SFX, gắn liên kết trực tiếp từng ảnh WebGL 3D thật trong `boards/snaps/` và lưới tổng quan `contact-sheet*.jpg`).
5. **DỪNG LẠI** trình bày Storyboard kèm link xem các ảnh render 3D thật cho người dùng check từng cảnh.
   - Nếu người dùng yêu cầu chỉnh sửa bất kỳ cảnh nào → sửa thẳng code `builders.js` / `animator.js` / `captions-data.js`, chạy lại `check` 0/0 + chụp lại ảnh vào `boards/snaps/` để người dùng xác nhận đạt yêu cầu trước khi sang Bước 4.

### Bước 4 — Xuất Thẳng Project Adobe Premiere Pro Smart Hybrid (BỎ Xuất MP4 Demo)

1. Sau khi người dùng duyệt Storyboard 3D, **KHÔNG render file MP4 demo** (chỉ chạy `hyperframes render` khi người dùng yêu cầu riêng sau này) và **KHÔNG mở Studio Preview bắt buộc**.
2. Xoá thư mục đích cũ nếu trùng tên rồi đóng gói thẳng vào đúng thư mục chứa file voice gốc:
   ```powershell
   $env:TEMP="D:\cache\tmp"; $env:TMP="D:\cache\tmp"
   python ".agents/skills/e-dit-to-motion/scripts/export_hyperframes_premiere.py" `
     --project "videos\<ten-du-an>" `
     --out-dir "<thu-muc-chua-voice>\<ten-du-an>-Premiere-Project" `
     --seq-name "<Ten Sequence>" --fps 30 --cap-workers 6 --enc-workers 3 --validate
   ```
3. Xác nhận `XML VALIDATION PASSED` (`0` overlap, `1 alpha .mov verified`: `V1` cảnh 3D H.264 CFR `.mp4`, `V2` phụ đề Karaoke nền trong suốt `ProRes 4444 Alpha .mov`, `A1–A2` voice `-15.5 LUFS`, `A3–A4` SFX) và trích `1` khung từ `Media/Scenes/scene-3d-*.mp4` bằng `ffmpeg` soi lại qua `read_file` để chắc chắn không dính chữ phụ đề.
4. Nếu là bản YouTube ngang `16:9`, tự động chạy thêm skill [youtube-seo-metadata](../youtube-seo-metadata/SKILL.md) xuất `<ten-du-an>.youtube-seo.txt` ngay bên trong `<ten-du-an>-Premiere-Project/` *(không chạy cho `9:16`)*.
5. Tự động chạy `python scripts/log-video-to-sheet.py --title "<Tên video> (3D Toon Diorama)" --format <9:16|16:9|both> --note "<Thư mục dự án>"` để ghi video mới hoàn thành vào Google Sheet quản lý đăng đa nền tảng `1JHrRQxAT316RQl-kIdFiH6oh6uuFpVaNErhviC8-LdI`.

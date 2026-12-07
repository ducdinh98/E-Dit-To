# Workspace Rules — Motion Video Editing (`E-Dit-To`)

## 1. Quy tắc 1 Nguồn Duy Nhất cho Skill Dựng Video (`.agents/skills/`)
- Toàn bộ 34 skill dựng/edit video (`e-dit-to-motion`, 8 skill `motion-*` gồm `motion-reedit-foreign`, `tech-review-aroll-broll-premiere`, `motion-studio`, bộ `hyperframes*`, `media-use`, `embedded-captions`, `faceless-explainer`, `general-video`, `motion-graphics`, `music-to-video`, `pr-to-video`, `product-launch-video`, `remotion-to-hyperframes`, `slideshow`, `talking-head-recut`, `figma`) **chỉ lưu, cập nhật và thực thi trực tiếp tại `.agents/skills/` trong workspace này**.
- **Cấm phân mảnh sang Global:** Tuyệt đối **KHÔNG** cài mới, sao chép, mirror hay update bất kỳ skill dựng video nào vào `C:\Users\Cong Duc\.gemini\config\skills\`, `~/.claude/skills/` hay `~/.agents/skills/`.
- Mọi cập nhật rule, thêm skill video mới, chỉnh preset (`creative-mode` / `creative-mode-noel`) hoặc chạy `node .agents/skills/motion-studio/scripts/setup.mjs --update` phải ghi thẳng vào `.agents/skills/`.
- Mọi script và prompt mới trong repo phải dùng đường dẫn tương đối tới `.agents/skills/...`, tuyệt đối không hardcode `C:\Users\...\.gemini\config\skills\`.
- Không tự ý sửa hay xoá các skill không liên quan tới video ở Global (ví dụ `auto-game-localization-vi`).

## 2. Cache & Render Hardware
- Tuân thủ chính sách **Global Cache Policy**: toàn bộ cache, model AI, trình duyệt tạm, Whisper, U2NET và frame cache render đặt tại `D:\cache` (`--frames-cache-dir "D:\cache\hf-render-cache"`), tuyệt đối không lưu tạm sang ổ `C:`.
- Chỉ xuất duy nhất `1` file MP4 cuối cùng vào đúng thư mục chứa file voice/video đầu vào (không lưu trùng bản sao trong `renders/`).

## 3. Bắt Buộc Đọc `LESSONS_LEARNED.md` Trước Khi Dựng/Sửa Video
- **Bắt buộc đối chiếu lịch sử lỗi:** Trước khi bắt đầu Bước 1 (lập `CUT_SHEET.md` / `B_ROLL_SHEET.md` / `BRIEF.md` / `edl.json` hoặc code/sửa bất kỳ dự án video nào — áp dụng cho mọi prompt ngắn/dài/Noel/tự do và toàn bộ các skill `e-dit-to-motion`, `motion-*`, `tech-review-aroll-broll-premiere`, `motion-studio`), AI **BẮT BUỘC dùng `read_file` đọc `LESSONS_LEARNED.md`** tại thư mục gốc workspace để không lặp lại lỗi cũ (dấu tiếng Việt, Unicode emoji, tâm xoay `svgOrigin`, cắt chữ/đè sticker lên báo chí, thiếu vệt tô vàng highlight dạ quang, lỗi CUDA/NVENC, `data-composition-id`...).

## 4. Mỹ Thuật 2.5D Cel-Shaded, Tối Giản Chữ (`6–12` Từ) & Luật Tự Động Tiến Hoá Kho `60+` Ẩn Dụ / `24+` Mô-đun Theo Chủ Đề Mới
- **Cấm hình khối MS-Paint thô sơ:** Tuyệt đối không ghép vài `<rect>/<circle>/<ellipse>` thô kệch để giả làm máy móc, két sắt, thùng chứa, con vật, toà nhà hay đạo cụ phức tạp. Mọi cảnh `Full 100% Motion` (Tầng 2) phải dùng bản vẽ **Neo-Brutalist 2.5D Cel-Shaded** sinh qua `image-generator` trên nền `#FFFFFF` (`6–8px` nét mực `#0F0F0F` khép kín, đổ khối cel-shaded 2 tầng isometric 3/4, **0 chữ trong ảnh**), tách nền RGBA sạch bằng `scripts/extract-cm-illustrations.py` (kiểm tra `illos_qa.png` trên 2 nền `#EFE9D9` & `#136636` qua `read_file`, hoặc `remove-background --device cuda`), kết hợp **Sân khấu 2.5D 5 tầng + 8 Living Idles + 24+ mô-đun SVG tương tác + 7 chuyển động Camera 2.5D + 4 quy tắc tâm xoay/truyền động**.
- **Trần chữ tối giản (`Show, Don't Write`):** Mỗi cảnh `Full 100% Motion` giữ tối đa **`1` tiêu đề/con số đắt giá (`2–5` từ)** + **`0–2` nhãn chip (`1–3` từ)** (`tổng 6–12 từ/khung hình`), bản vẽ chiếm `70%–80%`, khoảng thở `35%–45%`. Cấm tuyệt đối danh sách bullet list hay nhồi hộp chữ lên chi tiết máy móc.
- **Luật tự động sáng tạo & bổ sung kho ẩn dụ theo chủ đề mới (`60+ → ∞`):**
  1. Ở **Bước 1 (Cổng duyệt 1)** của bất kỳ video mới nào, dựa trên chủ đề cụ thể của video đó *(Mạng xã hội, Crypto/Chứng khoán, Thương mại điện tử, Y tế, Gaming, Bất động sản, Tâm lý học...)*, AI **BẮT BUỘC chủ động gợi ý thêm `2–4` Nhóm Ẩn Dụ Thị Giác mới và/hoặc Mô-đun SVG Tương Tác mới** mang đặc trưng riêng của chủ đề mà trong kho `60+` / `24+` hiện tại chưa có.
  2. **Pha trộn Mới + Cũ:** Đan xen các nhóm/mô-đun mới đề xuất riêng cho video đó với những nhóm phù hợp từ bộ `60+` có sẵn (không lặp `1` cơ chế ở `2` cảnh liên tiếp) để video luôn sinh động, không bị rập khuôn.
  3. **Tích luỹ ngược về kho chung:** Ngay sau khi người dùng chốt `BRIEF.md` hoặc hoàn tất nghiệm thu dự án, các nhóm ẩn dụ mới & mô-đun tương tác mới có tính tái sử dụng cao **phải được ghi bổ sung nối tiếp (`#61, #62...` / mô-đun `#25, #26...`)** vào `.agents/skills/hyperframes-creative/frame-presets/creative-mode/FRAME.md` và `.agents/skills/e-dit-to-motion/SKILL.md`.

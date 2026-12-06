# Workspace Rules — Motion Video Editing (`E-Dit-To`)

## 1. Quy tắc 1 Nguồn Duy Nhất cho Skill Dựng Video (`.agents/skills/`)
- Toàn bộ 30 skill dựng/edit video (`e-dit-to-motion`, 6 skill `motion-*`, `tech-review-aroll-broll-premiere`, `motion-studio`, bộ `hyperframes*`, `media-use`, `embedded-captions`, `faceless-explainer`, `general-video`, `motion-graphics`, `music-to-video`, `pr-to-video`, `product-launch-video`, `remotion-to-hyperframes`, `slideshow`, `talking-head-recut`, `figma`) **chỉ lưu, cập nhật và thực thi trực tiếp tại `.agents/skills/` trong workspace này**.
- **Cấm phân mảnh sang Global:** Tuyệt đối **KHÔNG** cài mới, sao chép, mirror hay update bất kỳ skill dựng video nào vào `C:\Users\Cong Duc\.gemini\config\skills\`, `~/.claude/skills/` hay `~/.agents/skills/`.
- Mọi cập nhật rule, thêm skill video mới, chỉnh preset (`creative-mode` / `creative-mode-noel`) hoặc chạy `node .agents/skills/motion-studio/scripts/setup.mjs --update` phải ghi thẳng vào `.agents/skills/`.
- Mọi script và prompt mới trong repo phải dùng đường dẫn tương đối tới `.agents/skills/...`, tuyệt đối không hardcode `C:\Users\...\.gemini\config\skills\`.
- Không tự ý sửa hay xoá các skill không liên quan tới video ở Global (ví dụ `auto-game-localization-vi`).

## 2. Cache & Render Hardware
- Tuân thủ chính sách **Global Cache Policy**: toàn bộ cache, model AI, trình duyệt tạm, Whisper, U2NET và frame cache render đặt tại `D:\cache` (`--frames-cache-dir "D:\cache\hf-render-cache"`), tuyệt đối không lưu tạm sang ổ `C:`.
- Chỉ xuất duy nhất `1` file MP4 cuối cùng vào đúng thư mục chứa file voice/video đầu vào (không lưu trùng bản sao trong `renders/`).

## 3. Bắt Buộc Đọc `LESSONS_LEARNED.md` Trước Khi Dựng/Sửa Video
- **Bắt buộc đối chiếu lịch sử lỗi:** Trước khi bắt đầu Bước 1 (lập `B_ROLL_SHEET.md` / `BRIEF.md` / `edl.json` hoặc code/sửa bất kỳ dự án video nào — áp dụng cho mọi prompt ngắn/dài/Noel/tự do và toàn bộ các skill `e-dit-to-motion`, `motion-*`, `tech-review-aroll-broll-premiere`, `motion-studio`), AI **BẮT BUỘC dùng `read_file` đọc `LESSONS_LEARNED.md`** tại thư mục gốc workspace để không lặp lại lỗi cũ (dấu tiếng Việt, Unicode emoji, tâm xoay `svgOrigin`, cắt chữ/đè sticker lên báo chí, thiếu vệt tô vàng highlight dạ quang, lỗi CUDA/NVENC, `data-composition-id`...).

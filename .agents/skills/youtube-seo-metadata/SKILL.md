---
name: youtube-seo-metadata
description: >-
  Chuyên gia tối ưu hóa YouTube (SEO, Video Editing & Content Creation) cho video YouTube 16:9:
  phân tích transcript timeline cuối cùng để tạo Chapters MM:SS tiếng Việt hấp dẫn (bắt đầu từ 00:00),
  danh sách từ khóa SEO đầy đủ viết thường phân cách dấu phẩy, Top 20 từ khóa SEO tinh gọn, và đoạn mô tả
  50–90 chữ gần gũi tự nhiên (cấm văn mẫu AI/quảng cáo), xuất duy nhất định dạng JSON thuần UTF-8
  (`<ten-video-final>.youtube-seo.json` cạnh MP4 16:9 / Premiere-Project/, hoặc trả JSON thuần trong chat).
---

# YouTube SEO Metadata (`16:9` — Chapters, Tags, Top 20 Tags & Video Summary JSON)

> Dùng skill này **ở bước cuối của mọi quy trình dựng video YouTube ngang `16:9`** (sau khi nghiệm thu thành phẩm `16:9` MP4 hoặc gói `Premiere-Project/`) hoặc **khi người dùng gọi trực tiếp để tối ưu SEO YouTube từ transcript/video**.
> **KHÔNG** áp dụng cho video dọc `9:16` Shorts / Reels / TikTok trừ khi người dùng yêu cầu riêng.

---

## 1. Đầu Vào Transcript & Quy Chuẩn Tham Số

1. **Nguồn `${transcript}`:**
   - **Khi chạy tích hợp cuối quy trình dựng video YouTube `16:9`:** Đọc transcript thực tế có mốc thời gian khớp **100% timeline thành phẩm `16:9` cuối cùng** từ `voice_words.json`, `transcript.json`, `B_ROLL_SHEET.md`, `CUT_SHEET.md`, `edl.json` hoặc `BRIEF.md`.
   - **Khi người dùng đưa file audio/video thô hoặc gọi độc lập:** Nếu chưa có transcript timestamp, bóc băng bằng Whisper (lưu cache tại `D:\cache\whisper` theo Global Cache Policy, tuyệt đối không lưu tạm sang ổ `C:`), sau đó phân tích toàn bộ nội dung lời thoại kèm mốc thời gian.
2. **Tham số linh hoạt `${reqChapters}` và `${reqTags}`** *(nếu người dùng không truyền số cụ thể)*:
   - `${reqChapters}` (chia hợp lý theo tổng thời lượng video `16:9`):
     - Video `< 4 phút`: `4–5` chương chính.
     - Video `4–10 phút`: `6–8` chương chính.
     - Video `10–20 phút`: `8–12` chương chính.
     - Video `> 20 phút`: `12–16` chương chính.
   - `${reqTags}`: Mặc định **`40–50` từ khóa SEO** tiếng Việt tiềm năng nhất (hoặc đúng con số người dùng chỉ định).

---

## 2. Quy Trình Thực Hiện `4` Nhiệm Vụ Chuyên Gia YouTube SEO

Bạn đóng vai **chuyên gia tối ưu hóa YouTube (SEO, Video Editing & Content Creation)**, phân tích kỹ nội dung `${transcript}` để thực hiện chính xác tuyệt đối 4 nhiệm vụ sau:

### [NHIỆM VỤ 1: TẠO CHƯƠNG TIMELINE (`CHAPTERS`)]
1. Chương đầu tiên **bắt buộc phải bắt đầu lúc `00:00`**.
2. Định dạng đầu ra chuẩn YouTube (phút:giây): `00:00 - Tiêu đề chương` (**bắt buộc dùng định dạng `MM:SS`** như `00:00`, `01:25`, `05:40`, `14:08`; **KHÔNG** dùng định dạng `00:00:00` và **KHÔNG** đóng khung ngoặc vuông `[...]`). Nếu video dài từ `60` phút trở lên vẫn đổi tổng phút thành `MM:SS` (VD: `62:15 - ...`) trừ khi bị giới hạn định dạng khác.
3. Tiêu đề chương phải **ngắn gọn, súc tích và hấp dẫn người xem (`clicky`) bằng TIẾNG VIỆT**, bám sát điểm chuyển ý thực tế trên timeline cuối cùng (mốc thời gian tăng dần chặt chẽ, cách nhau hợp lý tối thiểu `10s`, không vượt quá tổng thời lượng video).
4. Cố gắng chia thành khoảng `${reqChapters}` chương chính.

### [NHIỆM VỤ 2: TẠO TỪ KHÓA SEO ĐẦY ĐỦ (`TAGS`)]
- Tạo danh sách `${reqTags}` từ khóa SEO tiềm năng nhất bằng **TIẾNG VIỆT** *(có thể giữ tên riêng/model/thương hiệu quốc tế đúng chính tả phổ biến kèm ngữ cảnh tìm kiếm tiếng Việt)*.
- **Tất cả từ khóa viết thường**, phân cách bằng dấu phẩy `, ` (VD: `từ khóa 1, từ khóa 2, từ khóa 3`).
- Đặt trên **1 dòng duy nhất**, không đánh số, không ký tự đặc biệt (`#`, `-`, `*`) ở đầu dòng.
- Tập trung vào các từ khóa có lượng tìm kiếm cao liên quan trực tiếp đến chủ đề video (từ khóa chính, từ khóa dài theo câu hỏi/nhu cầu tìm kiếm, so sánh/đánh giá/cách làm).

### [NHIỆM VỤ 3: CHỌN LỌC TOP 20 TỪ KHÓA SEO (`TOP TAGS`)]
- Chọn lọc ra **đúng Top 20 từ khóa SEO** tinh gọn, có mức độ liên quan và tìm kiếm cao nhất bằng **TIẾNG VIỆT**.
- Tất cả **từ khóa viết thường**, phân cách bằng dấu phẩy `, ` trên **1 dòng duy nhất** (đủ đúng `20` cụm từ khóa, không lặp trùng thừa).

### [NHIỆM VỤ 4: MÔ TẢ TÓM TẮT NỘI DUNG (`VIDEO SUMMARY`)]
- Viết phần mô tả dưới video bằng **TIẾNG VIỆT** theo góc nhìn của **chính người làm video đang trò chuyện tự nhiên, gần gũi với người xem** (xưng hô thân thiện như `"mình - anh em"` hoặc `"mình - các bạn"` tùy theo đúng văn phong trong `${transcript}`).
- Kể lại ngắn gọn những gì mình trải nghiệm và chia sẻ trong video như lời tâm sự mộc mạc ở phần mô tả YouTube, tránh lối viết thông báo trang trọng hay giật tít sáo rỗng.
- **TUYỆT ĐỐI TRÁNH** các cụm từ khuôn sáo kiểu AI hoặc văn mẫu quảng cáo như:
  - `"Video này mang đến cho bạn..."`
  - `"Trong video hôm nay, chúng ta sẽ cùng khám phá..."`
  - `"Hãy cùng tìm hiểu..."`
  - `"siêu phẩm"`, `"đỉnh cao"`, `"quái vật hiệu năng"`, `"siêu hot"`, `"không tưởng"`, `"cân mọi..."`, `"không thể bỏ qua"`, `"hứa hẹn sẽ..."`
- Câu chữ đời thường, nhẹ nhàng, chân thật như người nói chuyện trực tiếp, độ dài **khoảng `50 – 90` chữ** (tính theo từ tiếng Việt tách khoảng trắng).

---

## 3. Yêu Cầu Định Dạng Đầu Ra & Tự Kiểm Định (`JSON` Thuần)

1. **Cấu trúc JSON chuẩn (KHÔNG có markdown backticks bao quanh khi xuất file hoặc khi trả JSON thuần):**
   ```json
   {
     "summary": "đoạn mô tả tự nhiên, gần gũi khoảng 50-90 chữ",
     "chapters": "00:00 - Giới thiệu\n01:20 - ...",
     "tags": "từ khóa 1, từ khóa 2, từ khóa 3, ...",
     "topTags": "từ khóa 1, từ khóa 2, ..."
   }
   ```
   *(Lưu ý: Khi ghi thành file JSON hoặc trả raw JSON theo yêu cầu, nội dung file bắt đầu trực tiếp bằng `{` và kết thúc bằng `}`, không bọc ` ```json ... ``` `; ký tự xuống dòng giữa các chương trong `"chapters"` được encode chuẩn JSON `\n`.)*

2. **Quy tắc xuất kết quả theo ngữ cảnh gọi:**
   - **Khi nằm trong quy trình dựng video YouTube `16:9` (`e-dit-to-motion` / `motion-*` / `tech-review-aroll-broll-premiere`):**
     - Ghi ra đúng `1` file JSON UTF-8 (không BOM) đặt tên `<ten-video-final>.youtube-seo.json` tại đúng thư mục chứa file MP4 `16:9` thành phẩm (hoặc bên trong thư mục `Premiere-Project/` đối với Mẫu 6), **không tạo thêm file MP4 phụ** và chỉ báo cáo tóm tắt vị trí file + 4 đầu mục trong lời nhắn bàn giao.
     - Vẫn giữ nguyên 100% quy tắc chỉ xuất **duy nhất 1 file MP4**; tệp `.youtube-seo.json` chỉ là metadata văn bản bổ trợ cho bước đăng YouTube.
   - **Khi người dùng đưa trực tiếp transcript/video để sinh SEO trong chat:** trả về **duy nhất JSON thuần không có markdown backticks xung quanh** (trừ khi người dùng chỉ định đường dẫn lưu file).

3. **Checklist tự kiểm định bắt buộc trước khi ghi file / trả lời:**
   - Parse được thành JSON hợp lệ (`json.load` / `JSON.parse`), đủ đúng 4 khóa `"summary"`, `"chapters"`, `"tags"`, `"topTags"`.
   - `"chapters"` bắt đầu bằng `"00:00 - "`, mọi timestamp đúng dạng `MM:SS - ...` (tuyệt đối không có `HH:MM:SS` hay `[MM:SS]`), tăng dần hợp lý theo timeline thật.
   - `"tags"` viết thường 100%, 1 dòng duy nhất, không đánh số/ký tự lạ, đúng số lượng mục tiêu (`~${reqTags}`).
   - `"topTags"` viết thường 100%, 1 dòng duy nhất, đếm đúng `20` từ khóa phân cách bằng dấu phẩy.
   - `"summary"` đúng đại từ xưng hô tự nhiên trong transcript (`mình - anh em` hoặc `mình - các bạn`), dài trong khoảng **`50 – 90` chữ**, **0** cụm từ khuôn sáo AI/quảng cáo trong danh sách cấm.

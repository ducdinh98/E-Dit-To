---
name: youtube-seo-metadata
description: >-
  Chuyên gia tối ưu hóa YouTube (SEO, Video Editing & Content Creation) cho video YouTube 16:9:
  phân tích transcript timeline cuối cùng để tạo Chapters MM:SS tiếng Việt hấp dẫn (bắt đầu từ 00:00),
  danh sách từ khóa SEO đầy đủ viết thường phân cách dấu phẩy, Top 20 từ khóa SEO tinh gọn, và đoạn mô tả
  50–90 chữ gần gũi tự nhiên (cấm văn mẫu AI/quảng cáo), xuất file văn bản thuần UTF-8 dễ copy-paste
  (`<ten-du-an>.youtube-seo.txt` bên trong `<ten-du-an>-Premiere-Project/` hoặc cạnh MP4 `16:9` nếu có, hoặc trả văn bản thuần trong chat).
---

# YouTube SEO Metadata (`16:9` — Chapters, Tags, Top 20 Tags & Mô Tả Chuẩn Text)

> Dùng skill này **ở bước cuối của mọi quy trình dựng video YouTube ngang `16:9`** (sau khi đóng gói xong bộ `<ten-du-an>-Premiere-Project/` hoặc nghiệm thu MP4 `16:9` nếu có yêu cầu xuất riêng) hoặc **khi người dùng gọi trực tiếp để tối ưu SEO YouTube từ transcript/video**.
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

## 3. Yêu Cầu Định Dạng Đầu Ra & Tự Kiểm Định (File Text Thuần Dễ Copy)

1. **Cấu trúc văn bản chuẩn (KHÔNG dấu ngoặc nhọn `{}` JSON, KHÔNG bọc ngoặc kép `""`, KHÔNG ký tự `\n` thoát chuỗi, KHÔNG bọc ` ``` ` trong file `.txt`):**
   ```text
   ==================================================
   MÔ TẢ VIDEO (DÁN VÀO Ô MÔ TẢ YOUTUBE)
   ==================================================
   đoạn mô tả tự nhiên, gần gũi khoảng 50–90 chữ

   ==================================================
   TIMELINE / CHAPTERS (DÁN VÀO DƯỚI PHẦN MÔ TẢ)
   ==================================================
   00:00 - Giới thiệu
   01:20 - ...

   ==================================================
   TOP 20 TỪ KHÓA SEO (DÁN THẲNG Ô TAGS YOUTUBE)
   ==================================================
   từ khóa 1, từ khóa 2, ...

   ==================================================
   TỪ KHÓA SEO ĐẦY ĐỦ (40–50 TỪ KHÓA)
   ==================================================
   từ khóa 1, từ khóa 2, từ khóa 3, ...
   ```
   *(Lưu ý: Nội dung file `.txt` bắt đầu trực tiếp bằng tiêu đề phân đoạn trên — xuống dòng thật giữa từng chương trong `TIMELINE / CHAPTERS` để người dùng bôi đen copy-paste thẳng lên YouTube Studio mà không cần chỉnh sửa. Chỉ xuất JSON nếu người dùng yêu cầu riêng định dạng JSON.)*

2. **Quy tắc xuất kết quả theo ngữ cảnh gọi:**
   - **Khi nằm trong quy trình dựng video YouTube `16:9` (`e-dit-to-motion` / `motion-*` / `tech-review-aroll-broll-premiere`):**
     - Ghi ra đúng `1` file text UTF-8 (không BOM) đặt tên `<ten-du-an>.youtube-seo.txt` ngay **bên trong thư mục `<ten-du-an>-Premiere-Project/`** (hoặc `Premiere-Project/` đối với Mẫu 6, hay cạnh file MP4 `16:9` nếu người dùng yêu cầu render MP4), **không tạo thêm file MP4 phụ** và chỉ báo cáo tóm tắt vị trí file + 4 đầu mục trong lời nhắn bàn giao.
     - Tệp `.youtube-seo.txt` chỉ là metadata văn bản bổ trợ cho bước đăng YouTube sau khi bạn tự xuất video trên Premiere Pro.
   - **Khi người dùng đưa trực tiếp transcript/video để sinh SEO trong chat:** trả về **văn bản thuần đúng chuẩn 4 phần ở trên để copy ngay** (trừ khi người dùng chỉ định đường dẫn lưu file hoặc yêu cầu định dạng khác).

3. **Checklist tự kiểm định bắt buộc trước khi ghi file / trả lời:**
   - File `.txt` mở đọc bình thường (UTF-8 thuần, không BOM), đủ rõ ràng 4 phần tách biệt (`MÔ TẢ VIDEO`, `TIMELINE / CHAPTERS`, `TOP 20 TỪ KHÓA SEO`, `TỪ KHÓA SEO ĐẦY ĐỦ`), **không** dính dấu ngoặc JSON/markdown fence.
   - `TIMELINE / CHAPTERS` bắt đầu bằng `00:00 - `, xuống dòng thật từng dòng, mọi timestamp đúng dạng `MM:SS - ...` (tuyệt đối không có `HH:MM:SS` hay `[MM:SS]`), tăng dần hợp lý theo timeline thật.
   - `TỪ KHÓA SEO ĐẦY ĐỦ` viết thường 100%, 1 dòng duy nhất, không đánh số/ký tự lạ, đúng số lượng mục tiêu (`~${reqTags}`).
   - `TOP 20 TỪ KHÓA SEO` viết thường 100%, 1 dòng duy nhất, đếm đúng `20` từ khóa phân cách bằng dấu phẩy.
   - `MÔ TẢ VIDEO` đúng đại từ xưng hô tự nhiên trong transcript (`mình - anh em` hoặc `mình - các bạn`), dài trong khoảng **`50 – 90` chữ**, **0** cụm từ khuôn sáo AI/quảng cáo trong danh sách cấm.

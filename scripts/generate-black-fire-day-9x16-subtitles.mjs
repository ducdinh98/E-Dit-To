import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const PROJ_9X16 = path.join(WORKSPACE, "videos/black-fire-day-cps-9x16");
const COMP_DIR = path.join(PROJ_9X16, "compositions");
const CACHE_DIR = "D:/cache/bf-cps-inspect";
const VOICE_WORDS_JSON = path.join(CACHE_DIR, "transcript_words.json");
const OUT_JSON = path.join(PROJ_9X16, "subtitles.json");
const OUT_CAPTIONS = path.join(COMP_DIR, "captions.html");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_9x16_preview.txt");

fs.mkdirSync(COMP_DIR, { recursive: true });
const fontsSubCss = fs.readFileSync(path.join(PROJ_9X16, "assets/fonts/fonts-subcomp.css"), "utf8");

// Clean, human-proofread Vietnamese copy indexed 1:1 to Whisper segment ids + PA1 fill at 152.88-162.20s
const CLEAN_SEGMENTS = [
  [0.00, 4.54, "Anh em nào từ đầu năm 2026 đến bây giờ nhịn ăn nhịn uống và không dám mua bất kỳ"],
  [4.54, 8.00, "một món đồ công nghệ nào bởi vì thấy giá của nó quá đắt, mà công nhận là 2026"],
  [8.00, 12.10, "mấy món đồ công nghệ như điện thoại, laptop, máy tính bảng đắt thật các bạn ạ."],
  [12.28, 14.86, "Vì câu chuyện liên quan đến chip nhớ, RAM riếc này kia các thứ."],
  [15.06, 18.54, "Tuy nhiên, ở thời điểm hiện tại, ngay lúc các bạn đang xem video hôm nay"],
  [18.54, 23.22, "thì các bạn hoàn toàn có thể săn sale, có cơ hội mua những dòng sản phẩm công nghệ"],
  [23.22, 26.78, "với mức giá cực kỳ tốt, bởi vì bây giờ đang là dịp Black Fire-Day,"],
  [26.78, 30.76, "và đây có lẽ là một trong những dịp có thể nói là sale lớn nhất trong năm 2026,"],
  [30.76, 35.22, "giúp các bạn mua được những sản phẩm công nghệ với mức giá tốt nhất có thể rồi."],
  [35.22, 38.88, "Và còn gì tuyệt vời hơn khi các bạn hoàn toàn có thể săn sale Black Fire-Day"],
  [38.88, 42.72, "ngay trên CellphoneS, bởi cá nhân tôi thấy những deal sale trên CellphoneS"],
  [42.72, 46.88, "là sale thật 100%, chứ không phải tăng giá lên rồi sau đó mới giảm giá xuống đâu,"],
  [46.88, 48.42, "nên anh em hoàn toàn có thể mua nhé."],
  [48.42, 53.28, "Và trong video hôm nay tôi sẽ hướng dẫn các bạn những bước để săn sale trên CellphoneS."],
  [53.28, 57.78, "Ok, trước khi chốt đơn thì anh em nên nhớ 4 quyền lợi cộng dồn tại CellphoneS đợt này"],
  [57.78, 59.08, "để tối ưu ví tiền nhất có thể."],
  [59.08, 62.38, "Thứ nhất là chúng ta sẽ có 2 khung giờ Flash Sale bỏng tay mỗi ngày:"],
  [62.38, 66.86, "sáng từ 9h đến 11h, giảm từ 20% cho đến 45%,"],
  [66.86, 69.64, "khung giờ này tập trung điện thoại, máy tính bảng và laptop văn phòng."],
  [69.64, 72.52, "Tối sẽ diễn ra từ 8h tối cho đến 10h tối,"],
  [72.52, 74.52, "giảm sâu từ 30% cho đến 50%,"],
  [74.52, 79.44, "khung giờ này tập trung tai nghe, loa Bluetooth, đồ nhà thông minh và phụ kiện cáp sạc."],
  [79.44, 83.86, "Thứ hai, anh em đừng quên chúng ta sẽ có thêm vòng quay may mắn trên trang chương trình"],
  [83.86, 86.26, "để các bạn săn voucher giảm thêm đến tận 2 triệu."],
  [86.26, 90.16, "Và thứ ba, với những anh em đã đăng ký Smember và học sinh sinh viên S-Student"],
  [90.16, 91.86, "thì sẽ được trừ trực tiếp vào trên hóa đơn,"],
  [91.86, 95.60, "cộng thêm ưu đãi thanh toán từ ngân hàng, ví điện tử và hỗ trợ trả góp 3 KHÔNG."],
  [95.60, 100.92, "Và cuối cùng, khi mua điện thoại và laptop dịp Black Fire-Day từ 27 đến 30 tháng 11"],
  [100.92, 105.18, "thì các bạn còn được tặng thêm voucher 500 đến 1 triệu để mua đồ gia dụng"],
  [105.18, 107.52, "ví dụ như robot hút bụi, Tivi, tủ lạnh hay máy giặt."],
  [107.52, 111.14, "Giờ tiếp theo tôi sẽ điểm mặt những top deal chạm đáy theo từng nhóm hàng nhé."],
  [111.14, 116.42, "Đầu tiên là nhóm hàng Apple: ngoài việc có đến tận 5.000 suất giảm trực tiếp 1 triệu"],
  [116.42, 118.30, "khi các bạn mua đồ Apple tại cửa hàng,"],
  [118.30, 121.40, "thì giá niêm yết dịp Black Fire-Day năm nay cũng cực kỳ dễ chịu."],
  [121.40, 126.26, "Chúng ta có iPhone 17 Pro Max 256GB giảm thẳng 3 triệu từ 37,9 triệu"],
  [126.26, 127.88, "xuống chỉ còn khoảng 34,9 triệu,"],
  [127.88, 130.12, "Smember sẽ được giảm thêm 350K nữa."],
  [130.12, 133.28, "Anh em muốn lên đời iPhone mới rẻ nhất có chip Apple A18,"],
  [133.28, 136.96, "có Apple Intelligence Tiếng Việt thì chốt ngay iPhone 16e 128GB,"],
  [136.96, 139.00, "giá chỉ 14.290.000đ thôi."],
  [139.00, 142.42, "Còn với anh em học sinh sinh viên, nếu mua máy tính bảng thì chúng ta có"],
  [142.42, 147.88, "deal iPad A16 phiên bản Wi-Fi 128GB giảm chỉ còn 12,09 triệu mà thôi,"],
  [147.88, 150.40, "ưu đãi học sinh sinh viên giảm chỉ còn 11.790.000đ."],
  [150.40, 152.88, "Hoặc một phiên bản khác có cấu hình khỏe hơn phục vụ học tập và làm việc:"],
  // PA1 verified speech bridge for 152.88 -> 162.20 (iPad Air 11" M4 2026, without showing wrong 11,19TR slip)
  [152.88, 157.50, "iPad Air 11 inch M4 2026 giảm từ 20,99 triệu"],
  [157.50, 162.18, "chỉ còn 19.490.000đ, kèm ưu đãi S-Student giảm thêm cực tốt."],
  [162.24, 165.58, "Sang nhóm hàng Samsung, đây mới chính là cơn địa chấn giảm giá luôn."],
  [165.58, 169.94, "Ví dụ như flagship Samsung Galaxy S26 Ultra phiên bản 12GB/256GB"],
  [170.34, 172.02, "sẽ được giảm đến 27%,"],
  [172.02, 175.20, "giảm thẳng 11 triệu, bây giờ chỉ còn đúng 29.990.000đ,"],
  [175.20, 177.20, "chưa kể Smember được giảm thêm 300K"],
  [177.20, 178.98, "và S-Student được giảm thêm 500K,"],
  [178.98, 181.42, "còn được tặng thêm 1 triệu để mua đồ gia dụng."],
  [181.42, 186.44, "Siêu phẩm điện thoại màn hình gập Galaxy Z Fold8 cũng giảm 17% từ 46,9 triệu,"],
  [186.44, 189.24, "bây giờ chỉ còn khoảng 38.890.000đ thôi."],
  [189.24, 191.78, "Và ở phân khúc tầm trung phổ thông thì Galaxy A57 5G"],
  [191.78, 194.26, "cũng được giảm 22% còn 10.490.000đ,"],
  [194.26, 199.14, "còn Galaxy A07 5G cũng giảm 24% chỉ còn khoảng 4.490.000đ thôi."],
  [199.14, 202.86, "Với nhóm điện thoại Android cấu hình cao như Xiaomi, OPPO,"],
  [202.86, 207.60, "thì Xiaomi 17T 5G bản 512GB giảm 26% từ 20,9 triệu"],
  [207.60, 209.00, "xuống còn 15.590.000đ."],
  [209.00, 214.22, "Quái vật hiệu năng POCO F9 Ultra 5G giảm 24% từ 29,9 triệu"],
  [214.22, 216.36, "xuống còn 22.790.000đ."],
  [216.36, 220.74, "Bộ đôi quốc dân Redmi Note 17 Pro 5G giảm còn 9.290.000đ,"],
  [220.74, 224.34, "phiên bản Pro Max 512GB thì chỉ còn 13.990.000đ."],
  [224.34, 229.24, "Và với OPPO Reno15 5G thì giảm 19% còn 13.790.000đ."],
  [229.24, 232.52, "Cuối cùng là nhóm hàng laptop, phụ kiện và gia dụng xả kho:"],
  [232.52, 235.16, "hàng loạt mẫu laptop ASUS giảm sâu hơn 5 triệu,"],
  [235.16, 236.78, "laptop gaming HP Victus"],
  [236.78, 239.90, "và Acer Nitro RTX 5050 giảm giá không phanh luôn."],
  [239.90, 243.38, "Nhóm lưu trữ thì có thẻ nhớ SanDisk 64GB giảm giá"],
  [243.38, 244.64, "chỉ còn chưa đến 200K,"],
  [245.06, 247.42, "SSD di động 1TB giảm nửa giá."],
  [247.42, 250.54, "Tai nghe chống ồn của Sony là WF-1000XM5"],
  [250.54, 254.02, "Flash Sale tối 27 tháng 11 chỉ còn giá hơn 4 triệu mà thôi."],
  [254.02, 256.12, "Còn với đồ gia dụng thông minh, thiết bị phát Wi-Fi"],
  [256.12, 259.26, "đang được mở bán với giá thấp nhất chỉ từ 99.000đ,"],
  [259.26, 261.38, "đồng hồ thông minh chỉ từ 490.000đ,"],
  [261.38, 264.24, "còn máy lạnh Inverter 1.5HP chính hãng"],
  [264.24, 266.84, "giá cũng chỉ bắt đầu từ 6.490.000đ mà thôi."],
  [267.26, 269.66, "Tiếp theo là một vài mẹo để các bạn săn deal"],
  [269.66, 270.36, "mà không bị hụt suất,"],
  [270.36, 272.54, "bởi những suất Flash Sale giảm 50%"],
  [272.54, 275.06, "và 5.000 suất mua đồ Apple giảm thêm 1 triệu"],
  [275.06, 276.20, "đều có giới hạn số lượng."],
  [276.20, 278.68, "Vậy nên anh em nên nhớ 3 bước chuẩn bị trước giờ G:"],
  [278.68, 281.18, "Đầu tiên là đăng nhập sẵn tài khoản Smember"],
  [281.18, 282.80, "trên website hoặc app của CellphoneS."],
  [282.80, 285.94, "Bỏ sẵn tất cả những món đồ muốn mua vào giỏ hàng"],
  [285.94, 289.08, "trước khung 9h sáng hoặc 20h tối khoảng 15 phút."],
  [289.08, 292.16, "Và kiểm tra sẵn hạn mức thẻ/ví để chốt đơn trong một nốt nhạc."],
  [292.16, 296.08, "Chương trình cũng chỉ kéo dài trong 4 ngày từ 27/11 đến 30/11 mà thôi."],
  [296.08, 298.52, "Đường link săn sale chính thức tại CellphoneS tôi sẽ để"],
  [298.52, 300.36, "ngay dưới phần mô tả cũng như ghim bình luận nhé."],
  [300.36, 302.24, "Anh em hoàn toàn có thể ấn vào để giữ suất,"],
  [302.24, 305.76, "chứ sang tháng 12 chắc chắn sẽ không còn những đợt sale như thế này nữa đâu."],
  [305.76, 310.24, "Và đó là tất cả thông tin cũng như mẹo để các bạn săn sale"],
  [310.24, 312.76, "trong dịp Black Fire-Day của CellphoneS nhé."],
  [312.76, 316.48, "Cá nhân tôi thấy đợt này CellphoneS sale rất nhiều và cực kỳ đa dạng luôn."],
  [316.48, 320.02, "Ngoài những món phụ kiện mà năm nào anh em cũng săn sale được,"],
  [320.02, 324.90, "như củ sạc, cáp, tai nghe, sạc dự phòng bắt đầu từ 99K, thì bây giờ"],
  [324.90, 331.68, "CellphoneS cũng sale cả những mẫu điện thoại Samsung, Xiaomi, OPPO với mức giá rất tốt."],
  [331.68, 336.22, "Và đặc biệt với anh em dùng iPhone thì có đến tận 5.000 suất"],
  [336.22, 341.08, "giảm trực tiếp 1 triệu khi mua sản phẩm Apple tại cửa hàng CellphoneS."],
  [341.08, 343.30, "Nên đây là cơ hội cực kỳ tuyệt vời"],
  [343.30, 347.30, "để các bạn mua những dòng sản phẩm công nghệ với giá tốt nhất năm 2026 này."],
  [347.30, 351.14, "Chứ anh em nào chờ đến Tết hay chờ đến tháng 12 mới mua thì"],
  [351.64, 353.80, "đảm bảo kiểu gì mua cũng đắt hơn bây giờ mà thôi."],
  [353.80, 357.24, "Cảm ơn tất cả các bạn đã xem đến phút này của video cũng như đã đăng ký kênh."],
  [357.24, 359.72, "Tạm biệt mọi người và hẹn gặp lại trong những video lần sau."],
  [359.72, 364.22, "Chúc anh em săn sale được với mức giá tốt nhất nhé!"],
];

const MAX_CHARS = 54;
const HARD_MAX = 60;

const GLUE_PHRASES = [
  "Black Fire-Day", "CellphoneS", "Flash Sale", "S-Student", "Smember",
  "Apple Intelligence Tiếng Việt", "Apple A18", "iPhone 17 Pro Max", "iPhone 16e",
  "iPad A16", "iPad Air 11 inch M4 2026", "Galaxy S26 Ultra", "Galaxy Z Fold8",
  "Galaxy A57 5G", "Galaxy A07 5G", "Xiaomi 17T 5G", "POCO F9 Ultra 5G",
  "Redmi Note 17 Pro 5G", "Pro Max 512GB", "OPPO Reno15 5G", "Acer Nitro RTX 5050",
  "HP Victus", "SanDisk 64GB", "WF-1000XM5", "Inverter 1.5HP", "trả góp 3 KHÔNG",
  "robot hút bụi", "đồ gia dụng", "5.000 suất", "11.790.000đ", "14.290.000đ",
  "19.490.000đ", "29.990.000đ", "38.890.000đ", "10.490.000đ", "4.490.000đ",
  "15.590.000đ", "22.790.000đ", "9.290.000đ", "13.990.000đ", "13.790.000đ",
  "6.490.000đ", "năm 2026"
];

function glueTokens(text) {
  let out = text;
  for (const p of GLUE_PHRASES) {
    const escaped = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(escaped, "gi"), (m) => m.replace(/ /g, "\u00A0"));
  }
  return out;
}
const unglueTokens = (t) => t.replace(/\u00A0/g, " ");

function splitLongClause(clause) {
  const clean = clause.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  if (clean.length <= HARD_MAX) return [clean];
  const words = glueTokens(clean).split(" ");
  const CONJ = new Set(["thì", "nhưng", "mà", "và", "khi", "để", "nên", "hay", "vì", "với", "trước", "sau", "còn", "tuy", "hoặc", "đến", "lúc", "nếu", "trong", "tại"]);
  const chunks = [];
  let i = 0;
  while (i < words.length) {
    const rest = unglueTokens(words.slice(i).join(" "));
    if (rest.length <= HARD_MAX) { chunks.push(rest); break; }
    const targetLen = rest.length <= MAX_CHARS * 2 ? Math.ceil(rest.length / 2) + 3 : MAX_CHARS;
    let bestIdx = -1, bestScore = -1e9, curLen = 0;
    for (let j = i; j < words.length; j++) {
      curLen += (j === i ? 0 : 1) + words[j].length;
      if (curLen > HARD_MAX) break;
      const wc = unglueTokens(words.slice(i, j + 1).join(" ")).split(" ").length;
      if (wc < 3 && j > i) continue;
      let score = -Math.abs(curLen - Math.min(targetLen, MAX_CHARS));
      if (/[,;:–]$/.test(words[j])) score += 32;
      if (j + 1 < words.length && CONJ.has(unglueTokens(words[j + 1]).toLowerCase())) score += 20;
      const remWords = unglueTokens(words.slice(j + 1).join(" ")).split(" ").filter(Boolean).length;
      if (remWords > 0 && remWords < 3) score -= 24;
      if (score > bestScore) { bestScore = score; bestIdx = j; }
    }
    if (bestIdx === -1) {
      let len = 0; bestIdx = i;
      for (let j = i; j < words.length; j++) {
        const nl = len + (j === i ? 0 : 1) + words[j].length;
        if (nl > HARD_MAX && j > i) break;
        len = nl; bestIdx = j;
      }
    }
    chunks.push(unglueTokens(words.slice(i, bestIdx + 1).join(" ")));
    i = bestIdx + 1;
  }
  return chunks;
}

function splitToCues(text) {
  const sentences = text.replace(/([.?!:])\s+/g, "$1\n").split("\n").map(s => s.trim()).filter(Boolean);
  const out = [];
  for (const sent of sentences) {
    if (sent.length <= HARD_MAX) { out.push(sent); continue; }
    const parts = sent.split(/(?<=[,;])\s+/).filter(Boolean);
    let buf = "";
    for (const part of parts) {
      if (!buf) buf = part;
      else if ((buf + " " + part).length <= MAX_CHARS) buf += " " + part;
      else { out.push(...splitLongClause(buf)); buf = part; }
    }
    if (buf) out.push(...splitLongClause(buf));
  }
  return out;
}

const cleanWeight = (s) => Math.max(1, s.replace(/[^\p{L}\p{N}]/gu, "").length);
const voiceData = JSON.parse(fs.readFileSync(VOICE_WORDS_JSON, "utf8"));
const allWords = [];
for (const seg of voiceData.segments || []) {
  for (const w of seg.words || []) {
    const start = Number(w.start), end = Math.max(start + 0.04, Number(w.end));
    const text = String(w.word || "").trim();
    if (text) allWords.push({ text, start, end, mid: (start + end) / 2 });
  }
}
allWords.sort((a, b) => a.start - b.start);

const ALL_CUES = [];
let cueId = 1;
for (let idx = 0; idx < CLEAN_SEGMENTS.length; idx++) {
  const [segStart, segEnd, segText] = CLEAN_SEGMENTS[idx];
  const chunks = splitToCues(segText);
  let wList = allWords.filter(w => w.mid >= segStart - 0.04 && w.mid < segEnd + 0.02);
  if (wList.length === 0) wList = [{ text: segText, start: segStart, end: segEnd }];

  const totalW = wList.reduce((a, w) => a + cleanWeight(w.text), 0);
  const wCum = [];
  let accW = 0;
  for (const w of wList) {
    const f0 = accW / totalW; accW += cleanWeight(w.text); const f1 = accW / totalW;
    wCum.push({ f0, f1, s: Math.max(segStart, w.start), e: Math.min(segEnd, w.end) });
  }
  const timeAt = (f) => {
    if (f <= 0) return Math.max(segStart, wList[0].start);
    if (f >= 1) return Math.min(segEnd, wList[wList.length - 1].end);
    for (const item of wCum) {
      if (f <= item.f1) return item.s + ((f - item.f0) / Math.max(1e-6, item.f1 - item.f0)) * (item.e - item.s);
    }
    return segEnd;
  };
  const totalC = chunks.reduce((a, c) => a + cleanWeight(c), 0);
  let accC = 0;
  for (let ci = 0; ci < chunks.length; ci++) {
    const f0 = accC / totalC; accC += cleanWeight(chunks[ci]); const f1 = accC / totalC;
    let s = Number((ci === 0 ? Math.max(segStart, wList[0].start - 0.04) : timeAt(f0)).toFixed(2));
    let e = Number((ci === chunks.length - 1 ? Math.min(segEnd + 0.06, Math.max(s + 0.4, wList[wList.length - 1].end + 0.08)) : timeAt(f1)).toFixed(2));
    if (ALL_CUES.length > 0 && s < ALL_CUES[ALL_CUES.length - 1].e) {
      s = ALL_CUES[ALL_CUES.length - 1].e;
    }
    if (e <= s) e = Number((s + 0.45).toFixed(2));
    ALL_CUES.push({ id: cueId++, s, e, text: chunks[ci] });
  }
}

// Verify zero ASR typos & monotonic boundaries
const BAD_WORDS = ["Xemphonet", "xanh xeo", "Blackfyre", "Sandeep", "ASOS", "Inventum", "năm 2016", "2016"];
const cuesJsonStr = JSON.stringify(ALL_CUES);
for (const bw of BAD_WORDS) {
  if (cuesJsonStr.includes(bw)) throw new Error(`Forbidden Whisper typo still present: ${bw}`);
}
for (let i = 0; i < ALL_CUES.length; i++) {
  const c = ALL_CUES[i];
  if (i > 0 && c.s < ALL_CUES[i - 1].e) throw new Error(`Overlap at cue ${c.id}`);
  if (c.e <= c.s) throw new Error(`Zero/negative duration at cue ${c.id}`);
}

fs.writeFileSync(OUT_JSON, JSON.stringify(ALL_CUES, null, 2), "utf8");
fs.writeFileSync(
  OUT_PREVIEW,
  ALL_CUES.map(c => `#${String(c.id).padStart(3, "0")} [${c.s.toFixed(2)} -> ${c.e.toFixed(2)}] (${c.text.length}c) ${c.text}`).join("\n"),
  "utf8"
);

// Compact cue triples [s, e, text] inside captions.html (pure static switch, zero animations)
const COMPACT_CUES = ALL_CUES.map(c => [c.s, c.e, c.text]);
const captionsHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Phụ đề Tiếng Việt (TikTok Safe)</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontsSubCss}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: transparent; }
  #root {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: transparent;
    pointer-events: none;
  }
  #sub-wrap {
    position: absolute;
    left: 68px;
    right: 164px;
    bottom: 425px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    pointer-events: none;
    z-index: 10;
  }
  #sub-box {
    font-family: 'Be Vietnam Pro', sans-serif;
    font-size: 38px;
    font-weight: 700;
    line-height: 1.32;
    color: #FFFFFF;
    text-align: center;
    background: rgba(15, 15, 15, 0.86);
    padding: 14px 24px;
    border-radius: 16px;
    border: 2px solid rgba(255, 255, 255, 0.16);
    max-width: 848px;
    word-break: keep-all;
    overflow-wrap: break-word;
    -webkit-font-smoothing: antialiased;
    visibility: hidden;
  }
</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-fps="60" data-duration="365.483">
  <div id="sub-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
    <div id="sub-box" data-layout-allow-overlap data-layout-allow-occlusion></div>
  </div>
</div>
<script>
(function() {
  const host = document.querySelector('#slot-captions');
  const scope = (host && host.shadowRoot)
    ? (host.shadowRoot.querySelector('#root') || host.shadowRoot)
    : (document.querySelector('#slot-captions #root')
       || document.querySelector('#root[data-composition-id="captions"]')
       || document.getElementById('root'));
  if (!scope || typeof gsap === 'undefined') return;
  const subBox = scope.querySelector('#sub-box');
  if (!subBox) return;

  const CUES = ${JSON.stringify(COMPACT_CUES)};
  let lastIdx = -999;

  function findCue(t) {
    let lo = 0, hi = CUES.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const c = CUES[mid];
      if (t < c[0]) hi = mid - 1;
      else if (t >= c[1]) lo = mid + 1;
      else return mid;
    }
    return -1;
  }

  function renderSub(t) {
    const idx = findCue(t);
    if (idx === lastIdx) return;
    lastIdx = idx;
    if (idx === -1) {
      subBox.style.visibility = 'hidden';
      subBox.textContent = '';
    } else {
      subBox.textContent = CUES[idx][2];
      subBox.style.visibility = 'visible';
    }
  }

  renderSub(0);
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const state = { t: 0 };
  tl.to(state, {
    t: 365.483,
    duration: 365.483,
    ease: 'none',
    onUpdate: () => renderSub(state.t),
  }, 0);
  window.__timelines["captions"] = tl;
})();
</script>
</template>
</body>
</html>
`;

fs.writeFileSync(OUT_CAPTIONS, captionsHtml, "utf8");
const maxLen = Math.max(...ALL_CUES.map(c => c.text.length));
console.log(JSON.stringify({
  totalCues: ALL_CUES.length,
  spanStart: ALL_CUES[0].s,
  spanEnd: ALL_CUES[ALL_CUES.length - 1].e,
  maxLen,
  over60: ALL_CUES.filter(c => c.text.length > HARD_MAX).length,
  outJson: OUT_JSON,
  outCaptions: OUT_CAPTIONS,
  outPreview: OUT_PREVIEW
}, null, 2));

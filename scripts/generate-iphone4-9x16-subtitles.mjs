import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const CACHE_DIR = "D:/cache/iphone-4-doc-9x16";
const B_ROLL_SHEET = path.join(WORKSPACE, "videos/iphone-4-documentary/B_ROLL_SHEET.md");
const TIMELINE_9X16 = path.join(CACHE_DIR, "timeline_9x16.json");
const OUT_JSON = path.join(WORKSPACE, "videos/iphone-4-documentary-9x16/subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_preview.txt");

fs.mkdirSync(CACHE_DIR, { recursive: true });
fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });

const tl = JSON.parse(fs.readFileSync(TIMELINE_9X16, "utf8"));
if (tl.shots.length !== 43) throw new Error(`Expected 43 shots, got ${tl.shots.length}`);

// Clean human-verified Vietnamese spoken text for every shot #01..#43 matching timeline_9x16.json words.
// Eliminates shifted B_ROLL_SHEET rows and fixes Whisper phonetic misspellings.
const CLEAN_SHOT_TEXT = {
  "01": "Sáu trăm nghìn đơn đặt trước trong đúng 24 giờ làm sập cả máy chủ của Apple, 1,7 triệu máy bay sạch chỉ trong 3 ngày mở bán, trụ vững trên kệ gần 4 năm với doanh số ước tính vượt mốc 90 cho đến 100 triệu chiếc.",
  "02": "Đó không chỉ là những con số biết nói của iPhone 4, mà là dấu mốc định hình lại toàn bộ thế giới smartphone. Ra mắt vào tháng 6 năm 2010, iPhone 4 chính là chiếc máy đã khai tử máy ảnh du lịch giá rẻ,",
  "03": "trực tiếp khai sinh ra Instagram, FaceTime, trào lưu selfie và đặt ra tiêu chuẩn thiết kế khung viền phẳng, hai mặt kính mà 16 năm sau, cả ngành di động vẫn đang dùng đến thời điểm hiện tại.",
  "04": "Vậy thì điều gì đã biến một chiếc máy dày 9,3 mm trở thành kiệt tác vĩ đại nhất thời Steve Jobs, dù nó từng vướng vào hai vụ bê bối ồn ào nhất lịch sử của Apple?",
  "05": "Trong video ngày hôm nay, chúng ta sẽ cùng nhau nhìn lại toàn bộ câu chuyện đằng sau huyền thoại của iPhone 4, và toàn bộ nội dung của video này đều được tổng hợp và cóp nhặt từ nhiều nguồn khác nhau. Vậy nên nếu như có gì sai hay là cần đính chính thì mời các bạn comment bên dưới. Còn bây giờ thì chúng ta sẽ cùng nhau bắt đầu vào video nhá.",
  "06": "Steve Jobs: Và hôm nay, chúng tôi xin giới thiệu iPhone 4, chiếc iPhone thế hệ thứ tư.",
  "07": "Ok, muốn hiểu vì sao Apple phải chơi tất tay ở trên iPhone 4 thì chúng ta cứ nhìn lại đầu năm 2010 là sẽ thấy rõ. Lúc đó thì iPhone sẽ không còn là một mình một chợ nữa, bên phía phe của Android đang đánh lên cực gắt với Motorola Droid, Nexus One và đặc biệt là HTC Evo 4G có màn hình to tới 4,3 inch cùng với chip 1GHz. Đặt chiếc iPhone 3GS có vỏ nhựa bóng nè, màn hình chỉ là 480×320 cạnh mấy con máy Android tự nhiên thấy hơi lỗi thời.",
  "08": "Apple lúc này buộc phải tung ra một cú đánh úp khiến cả thế giới ngã ngửa, nhưng trớ trêu thay thì cái bí mật lớn nhất lịch sử của hãng lại bị lộ trước ngày ra mắt đến tận hai tháng chỉ vì mấy cốc bia ở Đức.",
  "09": "Tối ngày 18 tháng 3 năm 2010, một kỹ sư phần mềm 27 tuổi của Apple là Gray Powell mang nguyên mẫu của một chiếc iPhone 4 đã ngụy trang khéo léo trong một bộ vỏ giả iPhone 3GS rồi nha, đi uống bia mừng sinh nhật ở quán Gourmet Haus Staudt tại California. Chắc là bia ở Đức thì ngon quá, vậy nên anh giai này còn đăng hẳn một dòng trạng thái trên Facebook đại ý là 'Mình đã đánh giá thấp bia của Đức rồi', thế là cứ đứng dậy đi về thôi, bỏ quên luôn chiếc iPhone tối mật ngay trên ghế quán bar.",
  "10": "Một thanh niên đã nhặt được chiếc máy này, nhưng tất nhiên là nó đã bị Apple khóa từ xa rồi không sử dụng được đâu và đem bán cho trang tin công nghệ Gizmodo với giá 5.000 đô la. Ngày 19 tháng 4 năm 2010 thì Gizmodo tháo tung từng con ốc trên mặt báo.",
  "11": "Và chỉ ba tuần sau là ngày 12 tháng 5 năm 2010, một chiếc nguyên mẫu thứ hai bất ngờ bị lộ tiếp ngay trên diễn đàn Táo Việt tại Việt Nam với giá 4.000 đô la. Vụ việc căng đến mức cảnh sát phải đi khám nhà biên tập viên Gizmodo.",
  "12": "Còn lúc mà Steve Jobs bước lên sân khấu để giới thiệu iPhone 4 thì ông chỉ còn biết cười trừ mở đầu bằng câu đùa để đời đấy chính là: 'Anh em nhớ chặn tôi lại nếu như thấy con máy này rồi nhé'.",
  "13": "Steve Jobs: Nào, hãy ngăn tôi lại nếu các bạn đã từng nhìn thấy chiếc máy này rồi.",
  "14": "Dù bị lộ ảnh trước gần hai tháng, cảm giác cầm chiếc iPhone 4 thật trên tay vào năm 2010 vẫn khiến người ta phải nổi da gà luôn. Jony Ive và Steve Jobs đã bỏ sạch lớp vỏ nhựa bo tròn cũ kỹ, kẹp hai mặt kính siêu cứng aluminosilicate vào một bộ khung thép không gỉ vát phẳng sắc lẹm, mỏng 9,3 mm, mỏng hơn 24% so với cả 3GS và là chiếc điện thoại mỏng nhất thế giới ở thời điểm đấy.",
  "15": "Steve Jobs ví nó đẹp và cơ khí chính xác giống như một chiếc máy ảnh Leica cổ điển. Nhưng hay ở chỗ khung thép đó không chỉ để cho đẹp: Apple đã xẻ rãnh biến cả bộ khung viền thành hệ thống ăng-ten ngoài thu sóng, nhờ vậy dư chỗ bên trong để nhét viên pin dung lượng 1.420 mAh giúp thời gian đàm thoại trên chiếc máy này nhảy vọt thêm 40%,",
  "16": "nhưng thứ thực sự khiến các hãng đối thủ vào năm 2010 toát mồ hôi lại nằm ở trải nghiệm sử dụng bên trong. Mở màn hình lên chúng ta sẽ có tiêu chuẩn Retina 326 ppi, độ phân giải 960×640 trên tấm nền IPS 3,5 inch. Bây giờ nghe có vẻ hơi rỗ nhưng ở thời điểm đấy thì nó VIP pro phết đấy anh em ạ!",
  "17": "Và lần đầu tiên, chữ trên màn hình điện thoại mịn mượt như chữ in trên giấy tạp chí, nhìn xong quay lại. Nếu thời điểm đấy các bạn nhìn trên màn hình con iPhone 4, sau đó nhìn sang những con điện thoại Android khác trong cùng thời điểm, thì các bạn sẽ thấy những con máy khác kiểu nó bị rỗ hạt ngay lập tức luôn.",
  "18": "Trang bị bên trong con iPhone 4 chúng ta sẽ có con chip Apple A4. Đây là con chip đầu tiên trên iPhone do chính Apple tự thiết kế, đi kèm 512MB RAM gấp đôi so với cả 3GS, mở đường cho cả đế chế chip A và chip M bá đạo sau này của hãng.",
  "19": "Đồng thời giúp iOS 4 lần đầu tiên chạy được đa nhiệm và gom các app vào cùng một thư mục, chưa hết Apple còn nhét thêm cảm biến con quay hồi chuyển 3 trục,",
  "20": "giúp iPhone trở thành một cái máy chơi game chuyển động 6 trục đúng nghĩa với những siêu phẩm ví dụ như Infinity Blade.",
  "21": "Ở mảng camera, thay vì chạy đua theo số chấm cho oai thì Apple chỉ đơn giản nâng camera độ phân giải 5 megapixel, sử dụng cảm biến chiếu sáng phía sau BSI kèm đèn flash LED chụp tối ngon hơn hẳn, quay được video HD 720p và dựng luôn video bằng iMovie ngay trên điện thoại,",
  "22": "rồi cuối buổi ra mắt, Steve Jobs chốt hạ bằng màn 'One more thing': thêm camera trước và trình làng FaceTime, biến giấc mơ gọi video từng chỉ có trong phim viễn tưởng thành cú chạm miễn phí thông qua Wi-Fi mà thôi.",
  "23": "Steve Jobs: Chào Jony, anh khoẻ không? Jony Ive: Tôi ổn, rất ổn. Còn anh thế nào?",
  "24": "Bây giờ nghe mấy cái này có vẻ là mặc định trên tất cả điện thoại nhưng ngày xưa đây đều là những cái rất wow luôn đấy anh em ạ. Cá nhân tôi ngày xưa thời đi học cũng đã từng được nghe nói đến iPhone 4 rồi và thậm chí phải mãi đến tận hai ba năm sau khi con máy này ra mắt, thì tôi mới thật sự được cầm trên tay bởi một thằng bạn nhà giàu vãi chưởng được xách tay về, và cảm giác cầm trên tay con đấy mẹ nó sang dã man luôn,",
  "25": "xong rồi có cả các pháp sư Trung Hoa cũng làm lại những phiên bản iPhone 4 kiểu dạng như hàng dựng, hàng Tàu ấy, dùng giao diện siêu lag nhưng cầm trên tay nó vẫn oai các bạn ạ. Hồi đấy đúng nghĩa thiết kế iPhone 4 đỉnh cao thật.",
  "26": "Thật ra nếu nói iPhone 4 đã thay đổi cuộc sống chúng ta ở chỗ nào nhiều nhất, thì nó nằm ở thói quen cầm máy lên chụp ảnh mỗi ngày. Trước giữa năm 2010, đi du lịch hay đi ăn cưới thì ai cũng phải kè kè một chiếc máy ảnh du lịch như Canon hay Sony, chụp xong còn phải về nhà cắm cáp chép vào máy tính mới đăng lên Facebook được.",
  "27": "Và chính sự kết hợp giữa camera 5 megapixel chụp nét, màn hình Retina ngắm ảnh sướng mắt và kết nối mạng luôn bật trên iPhone 4 đã quét sạch phân khúc máy ảnh du lịch giá rẻ, vô tình đẻ ra Instagram chỉ vài tuần sau khi iPhone 4 bán ra vào tháng 7 năm 2010.",
  "28": "Kevin Systrom và Mike Krieger bỏ luôn ứng dụng cũ đang làm để viết lại một app chia sẻ ảnh vuông tận dụng trọn vẹn camera iPhone 4. Bức ảnh thử nghiệm đầu tiên của Instagram được chụp vào ngày 16 tháng 7 năm 2010 cũng chính từ chiếc máy này.",
  "29": "Ngày Instagram lên App Store vào tháng 10 năm 2010, Kevin Systrom đã nói thẳng một câu trên tờ báo TechCrunch: 'Chiếc iPhone 4 giờ đây sẽ trở thành máy ảnh chính của tôi'.",
  "30": "Cùng lúc đó camera trước của iPhone 4 đã kéo trào lưu selfie bùng nổ trên toàn cầu. Đạo diễn Hàn Quốc Park Chan-wook đã dùng chính nó để quay bộ phim ngắn Night Fishing được chiếu rạp vào năm 2011.",
  "31": "Thậm chí năm 2011 có hai chiếc iPhone 4 còn được mang lên tàu con thoi STS-135 bay thẳng lên Trạm Vũ trụ Quốc tế ISS để làm thiết bị thí nghiệm.",
  "32": "Tất nhiên, làm đồ công nghệ đột phá thì rất dễ dính lỗi, và iPhone 4 dính ngay vụ lùm xùm nổi tiếng nhất lịch sử Apple mang tên Antennagate, cộng thêm câu chuyện chiếc iPhone 4 màu trắng bị nguyền rủa do lỗi rò sáng camera và sơn lệch màu nên trễ hẹn đến tận 10 tháng rưỡi, sang tháng 4 năm 2011 mới bán được.",
  "33": "Ngay sau ngày mở bán 24 tháng 6 năm 2010, dân tình tá hỏa phát hiện cứ cầm máy bằng tay trái theo đúng kiểu tự nhiên, chạm lòng bàn tay vào khe hở nhỏ dưới góc trái khung thép là vạch sóng sẽ tụt thê thảm, dễ rớt cuộc gọi, báo chí đặt luôn biệt danh đấy là 'Death Grip', cú nắm tử thần.",
  "34": "Mọi chuyện bùng nổ khi lộ ra email được cho là của Steve Jobs đáp lại khách hàng cực kỳ phũ phàng: 'Thế thì các bạn đừng cầm máy theo kiểu đấy nữa'. Rồi tạp chí tiêu dùng uy tín Consumer Reports thẳng tay gạch tên iPhone 4 khỏi danh sách khuyên mua.",
  "35": "Consumer Reports: Chúng tôi không thể khuyên mua iPhone 4 tới khi Apple sửa lỗi thiết kế này.",
  "36": "Để dập lửa ngày 16 tháng 7 năm 2010, Steve Jobs phải bỏ dở kỳ nghỉ ở Hawaii để bay về họp báo khẩn cấp. Ông vừa trưng số liệu chỉ có 0,55% người dùng gọi lên AppleCare phàn nàn và chứng minh máy hãng khác khi các bạn nắm chặt cũng sẽ bị tụt sóng.",
  "37": "Steve Jobs: Chúng tôi không hoàn hảo, các bạn biết điều đó. Và điện thoại cũng không hoàn hảo nốt.",
  "38": "Vừa mở cửa phòng lab ăng-ten 100 triệu đô cho báo chí vào xem, rồi chơi lớn tặng miễn phí ốp viền Bumper giá 29 đô cho toàn bộ người mua máy, cú chơi tốn của Apple đâu đó tầm khoảng 175 triệu đô la,",
  "39": "nhưng buồn cười nhất là càng ồn ào thì chiếc máy này càng bán chạy. iPhone 4 lập kỷ lục hơn 600.000 đơn đặt hàng trong 24 giờ đầu tiên, sập luôn website Apple lẫn nhà mạng AT&T, bán sạch 1,7 triệu máy chỉ trong 3 ngày, phá kỷ lục ngày đầu nhà mạng Verizon tháng 2 năm 2011, giữ ngôi flagship suốt 15 tháng và bán bền bỉ tới đầu năm 2015 với tổng số ước tính tầm khoảng 90–100 triệu máy.",
  "40": "Nhìn lại cả vòng đời iPhone 4 từ lúc ra mắt với giao diện mô phỏng thực tế Skeuomorphism bóng bẩy của iOS 4 cho đến khi khép lại với iOS 7.1.2 phẳng hoàn toàn năm 2014, chúng ta mới thấy sức sống của nó kinh khủng đến mức nào.",
  "41": "Rồi Steve Jobs còn giới thiệu iPad 2 vào năm 2011 và iPhone 4S ra mắt đúng một ngày trước khi ông qua đời, nhưng trong lòng phần lớn anh em yêu công nghệ, iPhone 4 mới chính là kiệt tác thiết kế hoàn toàn cuối cùng của Steve Jobs tự tay đặt lên sân khấu.",
  "42": "Mười năm sau khi Apple quay về kiểu viền vuông vức vát phẳng từ đời iPhone 12 năm 2020 và giữ mãi đến tận thời điểm hiện tại, đó chính là lời thừa nhận rõ thẳng nhất rằng thiết kế năm 2010 của iPhone 4 đã chạm tới ngưỡng kinh điển.",
  "43": "Còn với anh em thì sao? Anh em có cái kỷ niệm đáng nhớ nào với chiếc iPhone 4 hay không, hay là chiếc iPhone đầu tiên mà các bạn đã từng trên tay là gì? Thì anh em đừng quên chia sẻ lại những kỷ niệm của các bạn ngay dưới phần bình luận của video nhé."
};

const MAX_CHARS = 56;
const HARD_MAX = 64;

const GLUE_PHRASES = [
  "iPhone 4S", "iPhone 4", "iPhone 3GS", "iPhone 12", "Steve Jobs", "Jony Ive",
  "Gray Powell", "Kevin Systrom", "Mike Krieger", "Park Chan-wook",
  "Gourmet Haus Staudt", "Consumer Reports", "TechCrunch", "Apple Newsroom",
  "App Store", "FaceTime", "Instagram", "AppleCare", "Infinity Blade",
  "Death Grip", "Antennagate", "Apple A4", "Motorola Droid", "Nexus One",
  "HTC Evo 4G", "Samsung Galaxy S", "BlackBerry Torch", "Nokia N8",
  "Night Fishing", "iOS 7.1.2", "iOS 4", "Skeuomorphism", "aluminosilicate",
  "Việt Nam", "Táo Việt", "Gizmodo", "Verizon", "AT&T", "iMovie", "Wi-Fi",
  "Retina", "326 ppi", "960×640", "1.420 mAh", "STS-135", "trạm ISS",
  "bên dưới", "nhưng mà", "đấy chính là", "có thể", "cũng như", "hiện tại", "thời điểm"
];

function glueTokens(text) {
  let out = text;
  for (const p of GLUE_PHRASES) {
    const escaped = p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    out = out.replace(new RegExp(escaped, "gi"), (m) => m.replace(/ /g, "\u00A0"));
  }
  return out;
}

function unglueTokens(text) {
  return text.replace(/\u00A0/g, " ");
}

function splitLongClause(clause) {
  const clean = clause.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  if (clean.length <= HARD_MAX) return [clean];

  const glued = glueTokens(clean);
  const words = glued.split(" ");
  const chunks = [];
  const CONJ = new Set([
    "thì", "nhưng", "mà", "và", "khi", "để", "nên", "rằng",
    "hay", "vì", "bởi", "nhờ", "với", "trước", "sau", "như",
    "còn", "tuy", "hoặc", "đến", "lúc", "nếu", "trong", "tại"
  ]);

  let i = 0;
  while (i < words.length) {
    const rest = unglueTokens(words.slice(i).join(" "));
    if (rest.length <= HARD_MAX) {
      chunks.push(rest);
      break;
    }
    const targetLen = rest.length <= MAX_CHARS * 2 ? Math.ceil(rest.length / 2) + 4 : MAX_CHARS;
    let bestIdx = -1;
    let bestScore = -1e9;
    let curLen = 0;
    for (let j = i; j < words.length; j++) {
      curLen += (j === i ? 0 : 1) + words[j].length;
      if (curLen > HARD_MAX) break;
      const wordCount = unglueTokens(words.slice(i, j + 1).join(" ")).split(" ").length;
      if (wordCount < 3) continue;

      let score = -Math.abs(curLen - Math.min(targetLen, MAX_CHARS));
      if (/[,;:–—]$/.test(words[j])) score += 35;
      if (j + 1 < words.length && CONJ.has(unglueTokens(words[j + 1]).toLowerCase())) score += 22;
      if (CONJ.has(unglueTokens(words[j]).toLowerCase().replace(/[,.]/g, ""))) score -= 20;
      const remWords = unglueTokens(words.slice(j + 1).join(" ")).split(" ").filter(Boolean).length;
      if (remWords > 0 && remWords < 3) score -= 28;
      if (score > bestScore) {
        bestScore = score;
        bestIdx = j;
      }
    }
    if (bestIdx === -1) {
      let len = 0;
      bestIdx = i;
      for (let j = i; j < words.length; j++) {
        const nextLen = len + (j === i ? 0 : 1) + words[j].length;
        if (nextLen > HARD_MAX && j > i) break;
        len = nextLen;
        bestIdx = j;
      }
    }
    chunks.push(unglueTokens(words.slice(i, bestIdx + 1).join(" ")));
    i = bestIdx + 1;
  }
  return chunks;
}

function splitTextToCues(text) {
  const sentences = text
    .replace(/([.?!])\s+/g, "$1\n")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  const rawCues = [];
  for (const sent of sentences) {
    if (sent.length <= HARD_MAX) {
      rawCues.push(sent);
      continue;
    }
    const parts = sent.split(/(?<=[,;])\s+/).filter(Boolean);
    let buf = "";
    for (const part of parts) {
      if (!buf) buf = part;
      else if ((buf + " " + part).length <= MAX_CHARS) buf += " " + part;
      else {
        rawCues.push(...splitLongClause(buf));
        buf = part;
      }
    }
    if (buf) rawCues.push(...splitLongClause(buf));
  }

  const merged = [];
  for (let idx = 0; idx < rawCues.length; idx++) {
    const c = rawCues[idx];
    const prev = merged[merged.length - 1];
    if (prev && c.split(/\s+/).length <= 2 && prev.length + 1 + c.length <= HARD_MAX) {
      merged[merged.length - 1] = `${prev} ${c}`;
    } else if (c.split(/\s+/).length <= 2 && idx + 1 < rawCues.length && c.length + 1 + rawCues[idx + 1].length <= HARD_MAX) {
      rawCues[idx + 1] = `${c} ${rawCues[idx + 1]}`;
    } else {
      merged.push(c);
    }
  }
  return merged.map((c) => c.replace(/\s+/g, " ").trim());
}

function cleanWeight(str) {
  return Math.max(1, str.replace(/[^\p{L}\p{N}]/gu, "").length);
}

const fmtTime = (sec) => {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${String(m).padStart(2, "0")}:${s.toFixed(2).padStart(5, "0")}`;
};

const ALL_CUES = [];
let cueIdx = 1;

for (let i = 0; i < tl.shots.length; i++) {
  const sh = tl.shots[i];
  const sid = sh.shot;
  const shotStart = sh.voice_in;
  const shotEnd = sh.voice_out;
  const text = CLEAN_SHOT_TEXT[sid];
  if (!text) throw new Error(`Missing voice text for shot #${sid}`);

  const chunks = splitTextToCues(text);

  let wList = (sh.words || []).map((w) => ({
    text: String(w.word || "").trim(),
    start: Number(w.start),
    end: Math.max(Number(w.start) + 0.04, Number(w.end)),
  })).filter((w) => w.text);

  // Special alignment on Shot #05 because words at [50.6..66.28] were trimmed out -> join cleanly at 50.60
  if (sid === "05") {
    wList = wList.filter((w) => w.end <= 50.65 || w.start >= 50.55);
  }
  if (wList.length === 0) {
    // Raw archival speech typically runs smoothly across clip duration (small padding inside)
    wList = [{ text, start: shotStart + 0.15, end: shotEnd - 0.35 }];
  }

  const speechStart = i === 0 ? 0.0 : Math.max(shotStart, wList[0].start - 0.04);
  const speechEnd = Math.min(shotEnd - 0.03, Math.max(speechStart + 0.5, wList[wList.length - 1].end + 0.12));

  const totalWordChars = wList.reduce((acc, w) => acc + cleanWeight(w.text), 0);
  const wordCum = [];
  let accW = 0;
  for (const w of wList) {
    const w0 = accW / totalWordChars;
    accW += cleanWeight(w.text);
    const w1 = accW / totalWordChars;
    wordCum.push({ w0, w1, start: Math.max(shotStart, w.start), end: Math.min(shotEnd, w.end) });
  }

  const timeAtFrac = (frac) => {
    if (frac <= 0) return speechStart;
    if (frac >= 1) return speechEnd;
    for (const item of wordCum) {
      if (frac <= item.w1) {
        const local = (frac - item.w0) / Math.max(1e-6, item.w1 - item.w0);
        return item.start + local * (item.end - item.start);
      }
    }
    return speechEnd;
  };

  const totalChunkChars = chunks.reduce((acc, c) => acc + cleanWeight(c), 0);
  let accC = 0;
  const rawSlots = chunks.map((c, ci) => {
    const f0 = accC / totalChunkChars;
    accC += cleanWeight(c);
    const f1 = accC / totalChunkChars;
    const s = ci === 0 ? speechStart : timeAtFrac(f0);
    const e = ci === chunks.length - 1 ? speechEnd : timeAtFrac(f1);
    return { shot: Number(sid), text: c, s, e };
  });

  for (let ci = 0; ci < rawSlots.length; ci++) {
    const cur = rawSlots[ci];
    cur.s = ci === 0
      ? Number(Math.max(shotStart, cur.s).toFixed(2))
      : Number(Math.max(rawSlots[ci - 1].e, cur.s).toFixed(2));

    if (ci < rawSlots.length - 1) {
      const next = rawSlots[ci + 1];
      if (next.s - cur.e < 0.40) cur.e = Number(next.s.toFixed(2));
      else cur.e = Number(Math.min(next.s, Math.max(cur.s + 0.65, cur.e + 0.10)).toFixed(2));
    } else {
      cur.e = Number(Math.min(shotEnd, Math.max(cur.s + 0.65, cur.e)).toFixed(2));
    }
    if (cur.e <= cur.s) cur.e = Number(Math.min(shotEnd, cur.s + 0.45).toFixed(2));

    ALL_CUES.push({ id: cueIdx++, shot: Number(sid), s: cur.s, e: cur.e, text: cur.text });
  }
}

for (let i = 0; i < ALL_CUES.length; i++) {
  const c = ALL_CUES[i];
  if (i > 0 && c.s < ALL_CUES[i - 1].e) c.s = ALL_CUES[i - 1].e;
  if (c.e <= c.s) throw new Error(`Bad cue #${c.id}: ${c.s}..${c.e}`);
}

const maxLen = Math.max(...ALL_CUES.map((c) => c.text.length));
const over64 = ALL_CUES.filter((c) => c.text.length > HARD_MAX);
fs.writeFileSync(OUT_JSON, JSON.stringify(ALL_CUES, null, 2), "utf8");

const previewLines = [
  `Total cues: ${ALL_CUES.length} | Span: ${fmtTime(ALL_CUES[0].s)} -> ${fmtTime(ALL_CUES[ALL_CUES.length - 1].e)} | Max chars: ${maxLen} | Over ${HARD_MAX} chars: ${over64.length}`,
  "",
  ...ALL_CUES.map((c) => `#${String(c.id).padStart(3, "0")} [S${String(c.shot).padStart(2, "0")}] [${fmtTime(c.s)} -> ${fmtTime(c.e)}] (${c.text.length}c) ${c.text}`),
];
fs.writeFileSync(OUT_PREVIEW, previewLines.join("\n"), "utf8");

console.log(JSON.stringify({
  totalCues: ALL_CUES.length,
  spanEnd: ALL_CUES[ALL_CUES.length - 1].e,
  maxLen,
  over64Count: over64.length,
  outJson: OUT_JSON,
  outPreview: OUT_PREVIEW,
}, null, 2));

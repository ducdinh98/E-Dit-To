import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const CACHE_DIR = "D:/cache/top-7-iphone-ban-chay-phase2";
const B_ROLL_SHEET = path.join(WORKSPACE, "videos/top-7-iphone-ban-chay/B_ROLL_SHEET.md");
const TL_JSON = path.join(CACHE_DIR, "timeline_master.json");
const VOICE_WORDS_JSON = "D:/cache/top-7-iphone-ban-chay-phase1/voice_whisper_words.json";
const OUT_DIR = path.join(WORKSPACE, "videos/top-7-iphone-ban-chay-9x16");
const OUT_JSON = path.join(OUT_DIR, "subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_9x16_preview.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(CACHE_DIR, { recursive: true });

const TL_DATA = JSON.parse(fs.readFileSync(TL_JSON, "utf8"));
const DURATION_9X16 = 542.32;

const voiceRaw = JSON.parse(fs.readFileSync(VOICE_WORDS_JSON, "utf8"));
const segments = Array.isArray(voiceRaw) ? voiceRaw : (voiceRaw.segments || []);
const allWords = [];
for (const seg of segments) {
  for (const w of seg.words || []) {
    const start = Number(w.start);
    const end = Math.max(start + 0.04, Number(w.end));
    const text = String(w.word || "").trim();
    if (text && start < DURATION_9X16) {
      allWords.push({ text, start, end: Math.min(DURATION_9X16, end), mid: (start + Math.min(DURATION_9X16, end)) / 2 });
    }
  }
}
allWords.sort((a, b) => a.start - b.start);

// Parse verbatim voice text per shot from B_ROLL_SHEET.md
const brollMd = fs.readFileSync(B_ROLL_SHEET, "utf8");
const rows = brollMd.split(/\r?\n/).filter((l) => /^\|\s*\*\*#\d+\*\*/.test(l));
if (rows.length !== 31) throw new Error(`Expected 31 B_ROLL_SHEET rows, got ${rows.length}`);

const shotTextMap = new Map();
for (const line of rows) {
  const cols = line.split("|");
  const num = Number((cols[1].match(/#(\d+)/) || [])[1]);
  const rawCol = cols[2].trim();
  const quoted = rawCol.match(/\*"([^"]+)"\*/);
  let cell = quoted ? quoted[1] : rawCol;

  // Resolve intentional A1/A3 bracket markers cleanly and trim Shot #31 before Outro
  cell = cell
    .replace(/\[A1:\s*nghìn đô\s*\/\s*nghìn tỷ đô\]/gi, "toàn cầu")
    .replace(/\[A3:\s*đầu năm 2026\]/gi, "đầu năm 2026")
    .replace(/\[[^\]]+\]/g, "")
    .replace(/\*\*/g, "")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .replace(/,\s*,/g, ",")
    .replace(/\.\s*,/g, ".")
    .trim();

  if (num === 31) {
    cell = cell.replace(/\s*Và cảm ơn tất cả các bạn.*$/i, "").trim();
  }
  shotTextMap.set(num, cell);
}

const MAX_CHARS = 54;
const HARD_MAX = 60;

const GLUE_PHRASES = [
  "iPhone 6s Plus",
  "iPhone 6 Plus",
  "iPhone 7 Plus",
  "iPhone 11 Series",
  "iPhone 12 Series",
  "iPhone 13 Series",
  "iPhone 16 Pro Max",
  "iPhone 16 Pro",
  "iPhone 17 Series",
  "iPhone 18 Pro",
  "iPhone Duo",
  "iPhone Air",
  "iPhone XS",
  "iPhone XR",
  "XS Max",
  "Nokia 1100",
  "Nokia 1110",
  "Tim Cook",
  "Series 7000",
  "Touch ID",
  "Face ID",
  "Night Mode",
  "Portrait Mode",
  "Counterpoint Research",
  "Canalys",
  "MagSafe",
  "AirPods",
  "USB-C",
  "Pro Max",
  "222 triệu",
  "174 triệu",
  "160 triệu",
  "159,2 triệu",
  "151,1 triệu",
  "102 triệu",
  "100 triệu",
  "77,4 triệu",
  "63 triệu",
  "1.000 đô la",
  "999 đô la",
  "749 đô la",
  "699 đô la",
  "3,5mm",
  "4,7 inch",
  "5,5 inch",
  "120Hz",
  "IP67",
  "OLED",
  "smartphone",
  "lần đầu tiên",
  "thành công nhất",
  "bán chạy nhất",
  "tràn viền",
  "người dùng",
  "doanh thu",
  "lợi nhuận",
  "bình luận",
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

    const targetLen = rest.length <= MAX_CHARS * 2 ? Math.ceil(rest.length / 2) + 3 : MAX_CHARS;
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
    .replace(/([.?!:])\s+/g, "$1\n")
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
  for (const c of rawCues) {
    const prev = merged[merged.length - 1];
    if (prev && c.split(/\s+/).length <= 2 && prev.length + 1 + c.length <= HARD_MAX) {
      merged[merged.length - 1] = `${prev} ${c}`;
    } else {
      merged.push(c);
    }
  }
  return merged.map((c) => c.replace(/\s+/g, " ").trim()).filter(Boolean);
}

function cleanWeight(str) {
  const s = str.replace(/[^\p{L}\p{N}]/gu, "");
  return Math.max(1, s.length);
}

const fmtTime = (sec) => {
  const m = Math.floor(sec / 60);
  const s = sec - m * 60;
  return `${String(m).padStart(2, "0")}:${s.toFixed(2).padStart(5, "0")}`;
};

const ALL_CUES = [];
let cueIdx = 1;

for (let i = 0; i < TL_DATA.shots.length; i++) {
  const sh = TL_DATA.shots[i];
  const shotNum = sh.num;
  const shotStart = sh.vin;
  const shotEnd = shotNum === 31 ? DURATION_9X16 : sh.vout;
  const text = shotTextMap.get(shotNum);
  if (!text) throw new Error(`Missing voice text for shot #${shotNum}`);

  const chunks = splitTextToCues(text);
  let wList = allWords.filter((w) => w.mid >= shotStart - 0.05 && w.mid < shotEnd - 0.02);
  if (wList.length === 0) {
    wList = [{ text, start: shotStart, end: shotEnd - 0.1 }];
  }

  const speechStart = i === 0 ? 0.0 : Math.max(shotStart, wList[0].start - 0.05);
  const speechEnd = Math.min(shotEnd - 0.03, Math.max(speechStart + 0.5, wList[wList.length - 1].end + 0.14));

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
    const start = ci === 0 ? speechStart : timeAtFrac(f0);
    const end = ci === chunks.length - 1 ? speechEnd : timeAtFrac(f1);
    return { shot: shotNum, text: c, start, end };
  });

  for (let ci = 0; ci < rawSlots.length; ci++) {
    const cur = rawSlots[ci];
    if (ci === 0) cur.start = Number(Math.max(shotStart, cur.start).toFixed(2));
    else cur.start = Number(Math.max(rawSlots[ci - 1].end, cur.start).toFixed(2));

    if (ci < rawSlots.length - 1) {
      const next = rawSlots[ci + 1];
      if (next.start - cur.end < 0.40) cur.end = Number(next.start.toFixed(2));
      else cur.end = Number(Math.min(next.start, Math.max(cur.start + 0.65, cur.end + 0.12)).toFixed(2));
    } else {
      cur.end = Number(Math.min(shotEnd, Math.max(cur.start + 0.65, cur.end)).toFixed(2));
    }
    if (cur.end <= cur.start) cur.end = Number(Math.min(shotEnd, cur.start + 0.45).toFixed(2));

    ALL_CUES.push({ id: cueIdx++, shot: shotNum, start: cur.start, end: cur.end, text: cur.text });
  }
}

for (let i = 0; i < ALL_CUES.length; i++) {
  const c = ALL_CUES[i];
  if (i > 0 && c.start < ALL_CUES[i - 1].end) c.start = ALL_CUES[i - 1].end;
  if (c.end > DURATION_9X16) c.end = DURATION_9X16;
  if (c.end <= c.start) throw new Error(`Bad cue #${c.id}: ${c.start}..${c.end}`);
}

const maxLen = Math.max(...ALL_CUES.map((c) => c.text.length));
const overMax = ALL_CUES.filter((c) => c.text.length > HARD_MAX);
fs.writeFileSync(OUT_JSON, JSON.stringify({ duration: DURATION_9X16, cues: ALL_CUES }, null, 2), "utf8");

const previewLines = [
  `Total cues: ${ALL_CUES.length} | Span: ${fmtTime(ALL_CUES[0].start)} -> ${fmtTime(ALL_CUES[ALL_CUES.length - 1].end)} | Max chars: ${maxLen} | Over ${HARD_MAX}: ${overMax.length}`,
  "",
  ...ALL_CUES.map((c) => `#${String(c.id).padStart(3, "0")} [S${String(c.shot).padStart(2, "0")}] [${fmtTime(c.start)} -> ${fmtTime(c.end)}] (${c.text.length}c) ${c.text}`),
];
fs.writeFileSync(OUT_PREVIEW, previewLines.join("\n"), "utf8");

console.log(JSON.stringify({
  totalCues: ALL_CUES.length,
  spanEnd: ALL_CUES[ALL_CUES.length - 1].end,
  maxLen,
  overMaxCount: overMax.length,
  outJson: OUT_JSON,
}, null, 2));

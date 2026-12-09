import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const CACHE_DIR = "D:/cache/tao-quan-phase2";
const B_ROLL_SHEET = path.join(WORKSPACE, "videos/tao-quan/B_ROLL_SHEET.md");
const VOICE_WORDS_JSON = "D:/cache/tao-quan-phase1/voice_whisper_words.json";
const OUT_DIR = path.join(WORKSPACE, "videos/tao-quan-9x16");
const OUT_JSON = path.join(OUT_DIR, "subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_9x16_preview.txt");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(CACHE_DIR, { recursive: true });

const DURATION_9X16 = 715.860;

const SHOTS_9X16 = [
  { num: 1,  vin: 0.000,   vout: 9.900 },
  { num: 2,  vin: 9.900,   vout: 21.200 },
  { num: 3,  vin: 21.200,  vout: 27.000 },
  { num: 4,  vin: 27.000,  vout: 46.220 },
  { num: 5,  vin: 46.220,  vout: 55.500 },
  { num: 6,  vin: 55.500,  vout: 74.300 },
  { num: 7,  vin: 74.300,  vout: 91.000 },
  { num: 8,  vin: 91.000,  vout: 108.000 },
  { num: 9,  vin: 108.000, vout: 122.800 },
  { num: 10, vin: 122.800, vout: 134.200 },
  { num: 11, vin: 134.200, vout: 149.500 },
  { num: 12, vin: 149.500, vout: 176.400 },
  { num: 13, vin: 176.400, vout: 202.000 },
  { num: 14, vin: 202.000, vout: 228.200 },
  { num: 15, vin: 228.200, vout: 244.500 },
  { num: 16, vin: 244.500, vout: 272.200 },
  { num: 17, vin: 272.200, vout: 301.800 },
  { num: 18, vin: 301.800, vout: 315.800 },
  { num: 19, vin: 315.800, vout: 325.000 },
  { num: 20, vin: 325.000, vout: 350.800 },
  { num: 21, vin: 350.800, vout: 377.600 },
  { num: 22, vin: 377.600, vout: 392.400 },
  { num: 23, vin: 392.400, vout: 399.600 },
  { num: 24, vin: 399.600, vout: 410.600 },
  { num: 25, vin: 410.600, vout: 424.700 },
  { num: 26, vin: 424.700, vout: 460.000 },
  { num: 27, vin: 460.000, vout: 475.800 },
  { num: 28, vin: 475.800, vout: 496.200 },
  { num: 29, vin: 496.200, vout: 519.800 },
  { num: 30, vin: 519.800, vout: 537.000 },
  { num: 31, vin: 537.000, vout: 552.000 },
  { num: 32, vin: 552.000, vout: 564.000 },
  { num: 33, vin: 564.000, vout: 590.700 },
  { num: 34, vin: 590.700, vout: 602.600 },
  { num: 35, vin: 602.600, vout: 619.340 },
  { num: 36, vin: 619.340, vout: 638.900 },
  { num: 37, vin: 638.900, vout: 652.600 },
  { num: 38, vin: 652.600, vout: 670.700 },
  { num: 39, vin: 670.700, vout: 689.500 },
  { num: 40, vin: 689.500, vout: 702.800 },
  { num: 41, vin: 702.800, vout: 715.860 },
];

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

const brollMd = fs.readFileSync(B_ROLL_SHEET, "utf8");
const rows = brollMd.split(/\r?\n/).filter((l) => /^\|\s*\*\*#\d+\*\*/.test(l));
if (rows.length !== 42) throw new Error(`Expected 42 B_ROLL_SHEET rows, got ${rows.length}`);

const shotTextMap = new Map();
for (const line of rows) {
  const cols = line.split("|");
  const num = Number((cols[1].match(/#(\d+)/) || [])[1]);
  if (num > 41) continue;
  const rawCol = cols[2].trim();
  const quoted = rawCol.match(/\*"([^"]+)"\*/);
  let cell = quoted ? quoted[1] : rawCol;

  cell = cell
    .replace(/\[2023\s*→\s*2003\]/g, "2003")
    .replace(/\[[^\]]+\]/g, "")
    .replace(/\*\*/g, "")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s*\.\.\.\s*/g, ". ")
    .replace(/\s+/g, " ")
    .replace(/,\s*,/g, ",")
    .replace(/\.\s*,/g, ".")
    .trim();

  shotTextMap.set(num, cell);
}

const MAX_CHARS = 54;
const HARD_MAX = 60;

const GLUE_PHRASES = [
  "Táo Quân", "Việt Nam", "Chí Trung", "Đỗ Thanh Hải", "Khải Anh",
  "Quốc Khánh", "Xuân Bắc", "Công Lý", "Tự Long", "Quang Thắng", "Vân Dung",
  "Đỗ Duy Nam", "Trung Ruồi", "Đinh Tiến Dũng", "Cù Trọng Xoay",
  "Nguyễn Thị Minh Thái", "Karl Marx", "Quảng Trường Mùa Xuân", "Quảng trường mùa xuân",
  "Làng Vũ Đại", "Ngọc Hoàng", "Nam Tào", "Bắc Đẩu", "Thiên Lôi", "Thiên đình",
  "Bính Ngọ", "Giao thừa", "Đêm Giao thừa", "645,5 triệu", "1,3 tỷ đồng",
  "Gen Z", "TikTok", "Facebook", "Threads", "VTV", "rating", "format",
  "truyền hình", "chương trình", "khán giả", "bình luận", "quảng cáo",
  "nhân sự", "kịch bản", "huyền thoại", "thế hệ", "đỉnh cao",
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

for (let i = 0; i < SHOTS_9X16.length; i++) {
  const sh = SHOTS_9X16[i];
  const shotNum = sh.num;
  const shotStart = sh.vin;
  const shotEnd = sh.vout;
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

import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const CACHE_DIR = "D:/cache/tin-don-s27-series-9x16";
const B_ROLL_SHEET = path.join(WORKSPACE, "videos/tin-don-s27-series/B_ROLL_SHEET.md");
const VOICE_WORDS_JSON = path.join(CACHE_DIR, "voice_words_9x16.json");
const OUT_JSON = path.join(WORKSPACE, "videos/tin-don-s27-series-9x16/subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_preview.txt");

fs.mkdirSync(CACHE_DIR, { recursive: true });

// Exact 26-scene 9:16 timeline [sceneNum, start9x16, end9x16, orig16x9ShotNum]
const TIMELINE_9X16 = [
  [1,  0.00,   8.80,   1],
  [2,  8.80,   20.75,  2],
  [3,  20.75,  35.00,  3],
  [4,  35.00,  47.50,  4],  // Includes 2.18s bridge "Còn bây giờ thì chúng ta sẽ cùng nhau bắt đầu vào video nhá."
  [5,  47.50,  65.15,  6],
  [6,  65.15,  84.73,  7],
  [7,  84.73,  97.75,  8],
  [8,  97.75,  114.95, 9],
  [9,  114.95, 136.09, 10],
  [10, 136.09, 146.07, 11],
  [11, 146.07, 160.21, 12],
  [12, 160.21, 174.77, 13],
  [13, 174.77, 191.65, 14],
  [14, 191.65, 217.99, 15],
  [15, 217.99, 235.59, 16],
  [16, 235.59, 244.40, 17],
  [17, 244.40, 259.33, 18],
  [18, 259.33, 272.59, 19],
  [19, 272.59, 286.50, 20],
  [20, 286.50, 302.29, 21],
  [21, 302.29, 321.63, 22],
  [22, 321.63, 345.25, 23],
  [23, 345.25, 365.15, 24],
  [24, 365.15, 396.05, 25],
  [25, 396.05, 413.05, 26],
  [26, 413.05, 429.65, 27],
];

// 1. Read Whisper word timestamps (array schema)
const voiceRaw = JSON.parse(fs.readFileSync(VOICE_WORDS_JSON, "utf8"));
const segments = Array.isArray(voiceRaw) ? voiceRaw : (voiceRaw.segments || []);
const allWords = [];
for (const seg of segments) {
  for (const w of seg.words || []) {
    const start = Number(w.start);
    const end = Math.max(start + 0.04, Number(w.end));
    const text = String(w.word || "").trim();
    if (text) allWords.push({ text, start, end, mid: (start + end) / 2 });
  }
}
allWords.sort((a, b) => a.start - b.start);

// 2. Read verbatim human-verified voice text per 16:9 shot from B_ROLL_SHEET.md
const brollMd = fs.readFileSync(B_ROLL_SHEET, "utf8");
const rows = brollMd.split(/\r?\n/).filter((l) => /^\|\s*\*\*#\d+\*\*/.test(l));
if (rows.length !== 28) throw new Error(`Expected 28 B_ROLL_SHEET rows, got ${rows.length}`);

const origShotMap = new Map();
for (const line of rows) {
  const cols = line.split("|");
  const num = Number((cols[1].match(/#(\d+)/) || [])[1]);
  let cell = cols[2].split("<br>")[0].trim();
  cell = cell.replace(/^\*+\s*/, "").replace(/\s*\*+$/, "");
  if (cell.startsWith('"') && cell.endsWith('"')) cell = cell.slice(1, -1);
  // Strip inline bracket annotations like [CẢNH BÁO A1] & bold markdown **...**
  cell = cell
    .replace(/\[CẢNH BÁO[^\]]*\]/gi, "")
    .replace(/\*\*/g, "")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .replace(/,\s*,/g, ",")
    .replace(/\.\s*,/g, ".")
    .trim();
  origShotMap.set(num, cell);
}

// 3. Split clean Vietnamese text into crisp <= 2-line chunks (<= 58 chars target, <= 60 hard max)
const MAX_CHARS = 54;
const HARD_MAX = 60;

const GLUE_PHRASES = [
  "Snapdragon 8 Elite Extreme Gen 6",
  "Snapdragon 8 Elite Gen 6",
  "Galaxy S27 Ultra",
  "Galaxy S27 Plus",
  "Galaxy S27 Pro",
  "Galaxy S27 Series",
  "Galaxy S26 Ultra",
  "iPhone 18 Pro Max",
  "iPhone Pro",
  "Exynos 2700",
  "Samsung Foundry",
  "Privacy Display",
  "Android Central",
  "Notebookcheck",
  "SamMobile",
  "5.700 mAh",
  "5.534 mAh",
  "5.240 mAh",
  "5.087 mAh",
  "5.000 mAh",
  "7.000 mAh",
  "6.000",
  "700 mAh",
  "200 MP",
  "50 MP",
  "16 MP",
  "10 MP",
  "6,5 inch",
  "6,9 inch",
  "60W",
  "45W",
  "2nm",
  "S Pen",
  "S Plus",
  "3x",
  "5x",
  "1x",
  "tổng hợp",
  "góc siêu rộng",
  "nhỏ gọn",
  "chuyên nghiệp",
  "tinh túy",
  "đình chính",
  "bắt đầu",
  "tiền lệ",
  "công nghệ",
  "phiên bản",
  "người dùng",
  "linh kiện",
  "thời lượng",
  "cộng đồng",
  "nhỏ giọt",
  "đại phẫu thuật",
  "kính thưa",
  "chúng ta",
  "hiện tại",
  "tuy nhiên",
  "nếu như",
  "vậy nên",
  "đấy chính là",
  "nhưng mà",
  "với cả",
  "cũng như",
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
      const sub = words[i].includes("\u00A0") ? [unglueTokens(words[i])] : [];
      if (sub.length && sub[0].length <= HARD_MAX) {
        chunks.push(sub[0]);
        i++;
        continue;
      }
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
      if (!buf) {
        buf = part;
      } else if ((buf + " " + part).length <= MAX_CHARS) {
        buf += " " + part;
      } else {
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
  return merged.map((c) => c.replace(/\s+/g, " ").trim());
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

for (let i = 0; i < TIMELINE_9X16.length; i++) {
  const [sceneNum, shotStart, shotEnd, origShot] = TIMELINE_9X16[i];
  let text = origShotMap.get(origShot);
  if (!text) throw new Error(`Missing voice text for original shot #${origShot}`);
  if (sceneNum === 4) {
    text = `${text} Còn bây giờ thì chúng ta sẽ cùng nhau bắt đầu vào video nhá.`;
  }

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
    const s = ci === 0 ? speechStart : timeAtFrac(f0);
    const e = ci === chunks.length - 1 ? speechEnd : timeAtFrac(f1);
    return { shot: sceneNum, text: c, s, e };
  });

  for (let ci = 0; ci < rawSlots.length; ci++) {
    const cur = rawSlots[ci];
    if (ci === 0) cur.s = Number(Math.max(shotStart, cur.s).toFixed(2));
    else cur.s = Number(Math.max(rawSlots[ci - 1].e, cur.s).toFixed(2));

    if (ci < rawSlots.length - 1) {
      const next = rawSlots[ci + 1];
      if (next.s - cur.e < 0.40) {
        cur.e = Number(next.s.toFixed(2));
      } else {
        cur.e = Number(Math.min(next.s, Math.max(cur.s + 0.65, cur.e + 0.12)).toFixed(2));
      }
    } else {
      cur.e = Number(Math.min(shotEnd, Math.max(cur.s + 0.65, cur.e)).toFixed(2));
    }

    if (cur.e <= cur.s) cur.e = Number(Math.min(shotEnd, cur.s + 0.45).toFixed(2));

    ALL_CUES.push({
      id: cueIdx++,
      shot: sceneNum,
      s: cur.s,
      e: cur.e,
      text: cur.text,
    });
  }
}

for (let i = 0; i < ALL_CUES.length; i++) {
  const c = ALL_CUES[i];
  if (i > 0 && c.s < ALL_CUES[i - 1].e) {
    c.s = ALL_CUES[i - 1].e;
  }
  if (c.e <= c.s) throw new Error(`Bad cue #${c.id}: ${c.s}..${c.e}`);
}

const maxLen = Math.max(...ALL_CUES.map((c) => c.text.length));
const overMax = ALL_CUES.filter((c) => c.text.length > HARD_MAX);
fs.writeFileSync(OUT_JSON, JSON.stringify(ALL_CUES, null, 2), "utf8");

const previewLines = [
  `Total cues: ${ALL_CUES.length} | Span: ${fmtTime(ALL_CUES[0].s)} -> ${fmtTime(ALL_CUES[ALL_CUES.length - 1].e)} | Max chars: ${maxLen} | Over ${HARD_MAX}: ${overMax.length}`,
  "",
  ...ALL_CUES.map((c) => `#${String(c.id).padStart(3, "0")} [S${String(c.shot).padStart(2, "0")}] [${fmtTime(c.s)} -> ${fmtTime(c.e)}] (${c.text.length}c) ${c.text}`),
];
fs.writeFileSync(OUT_PREVIEW, previewLines.join("\n"), "utf8");

console.log(JSON.stringify({
  totalCues: ALL_CUES.length,
  spanEnd: ALL_CUES[ALL_CUES.length - 1].e,
  maxLen,
  overMaxCount: overMax.length,
  outJson: OUT_JSON,
  outPreview: OUT_PREVIEW,
}, null, 2));

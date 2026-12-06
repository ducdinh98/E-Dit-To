import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const CACHE_DIR = "D:/cache/nhin-lai-galaxy-s24-ultra-9x16";
const B_ROLL_SHEET = path.join(WORKSPACE, "videos/nhin-lai-galaxy-s24-ultra/B_ROLL_SHEET.md");
const TL_JSON = path.join(CACHE_DIR, "timeline_9x16.json");
const VOICE_WORDS_JSON = path.join(CACHE_DIR, "voice_words_9x16.json");
const OUT_JSON = path.join(WORKSPACE, "videos/nhin-lai-galaxy-s24-ultra-9x16/subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_preview.txt");

fs.mkdirSync(CACHE_DIR, { recursive: true });

const TL = JSON.parse(fs.readFileSync(TL_JSON, "utf8"));
const voiceRaw = JSON.parse(fs.readFileSync(VOICE_WORDS_JSON, "utf8"));
const allWords = (Array.isArray(voiceRaw) ? voiceRaw : (voiceRaw.segments || []))
  .flatMap((s) => s.words || [])
  .map((w) => {
    const start = Number(w.start);
    const end = Math.max(start + 0.04, Number(w.end));
    return { text: String(w.word || "").trim(), start, end, mid: (start + end) / 2 };
  })
  .filter((w) => w.text)
  .sort((a, b) => a.start - b.start);

const brollMd = fs.readFileSync(B_ROLL_SHEET, "utf8");
const rows = brollMd.split(/\r?\n/).filter((l) => /^\|\s*\*\*#\d+\*\*/.test(l));
if (rows.length !== 36) throw new Error(`Expected 36 B_ROLL_SHEET rows, got ${rows.length}`);

const origShotMap = new Map();
for (const line of rows) {
  const cols = line.split("|");
  const num = Number((cols[1].match(/#(\d+)/) || [])[1]);
  let cell = cols[2].split("<br>")[0].trim();
  // Remove leading/trailing quotes & bold adlib annotations outside quote
  cell = cell.replace(/\*\*\([^)]*\)\*\*/g, "").trim();
  cell = cell.replace(/^\*+/, "").replace(/\*+$/, "").trim();
  if (cell.startsWith('"') && cell.endsWith('"')) cell = cell.slice(1, -1);
  cell = cell
    .replace(/\*\*/g, "")
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .replace(/,\s*,/g, ",")
    .trim();
  origShotMap.set(num, cell);
}

const MAX_CHARS = 52;
const HARD_MAX = 58;

const GLUE_PHRASES = [
  "Samsung Galaxy S24 Ultra",
  "Galaxy S24 Ultra",
  "Galaxy S25 Ultra",
  "Galaxy S26 Ultra",
  "Galaxy S27 Ultra",
  "Galaxy S24 Series",
  "Galaxy S23 Series",
  "Galaxy S24 Plus",
  "Galaxy S24",
  "Galaxy S10",
  "Galaxy AI",
  "Snapdragon 8 Gen 3 for Galaxy",
  "Snapdragon 8 Gen 3",
  "Corning Gorilla Armor",
  "Dynamic AMOLED 2X",
  "Bluetooth Low Energy",
  "Circle to Search",
  "iPhone 15 Pro Max",
  "YouTube Shopping",
  "Android Central",
  "Consumer Reports",
  "Hana Securities",
  "Samsung Notes",
  "Samsung DeX",
  "Air Actions",
  "Di Động Việt",
  "CellphoneS",
  "16,82 triệu",
  "1,21 triệu",
  "1,09 triệu",
  "13,2 triệu",
  "7,14 triệu",
  "33,99 triệu",
  "44,49 triệu",
  "35–40 triệu",
  "14–16 triệu",
  "23 triệu",
  "16 triệu",
  "15 triệu",
  "37 triệu",
  "2.600 nits",
  "5.000 mAh",
  "200 MP",
  "50 MP",
  "232 gram",
  "6,8 inch",
  "120Hz",
  "45W",
  "12GB RAM",
  "IP68",
  "S Pen",
  "2nm",
  "5x",
  "3x",
  "4K",
  "8K",
  "Top 10",
  "Tết Giáp Thìn",
  "Hàn Quốc",
  "Việt Nam",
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
  return merged.map((c) => c.replace(/\s+/g, " ").trim());
}

function cleanWeight(str) {
  const s = str.replace(/[^\p{L}\p{N}]/gu, "");
  return Math.max(1, s.length);
}

const ALL_CUES = [];
let cueIdx = 1;

for (let i = 0; i < TL.shots.length; i++) {
  const sh = TL.shots[i];
  const sceneNum = sh.num;
  const shotStart = sh.vin;
  const shotEnd = sh.vout;
  let text = origShotMap.get(sh.origNum);
  if (!text) throw new Error(`Missing voice text for original shot #${sh.origNum}`);

  if (sh.origNum === 4) {
    text = `${text} Bây giờ thì chúng ta sẽ cùng nhau bắt đầu vào video nhá.`;
  }
  if (sh.origNum === 36) {
    text = text.replace(/\s*Và cảm ơn tất cả các bạn.*$/i, "").trim();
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
    cur.s = ci === 0
      ? Number(Math.max(shotStart, cur.s).toFixed(2))
      : Number(Math.max(rawSlots[ci - 1].e, cur.s).toFixed(2));

    if (ci < rawSlots.length - 1) {
      const next = rawSlots[ci + 1];
      cur.e = next.s - cur.e < 0.40
        ? Number(next.s.toFixed(2))
        : Number(Math.min(next.s, Math.max(cur.s + 0.65, cur.e + 0.12)).toFixed(2));
    } else {
      cur.e = Number(Math.min(shotEnd, Math.max(cur.s + 0.65, cur.e)).toFixed(2));
    }
    if (cur.e <= cur.s) cur.e = Number(Math.min(shotEnd, cur.s + 0.45).toFixed(2));
    ALL_CUES.push({ id: cueIdx++, shot: sceneNum, s: cur.s, e: cur.e, text: cur.text });
  }
}

for (let i = 0; i < ALL_CUES.length; i++) {
  if (i > 0 && ALL_CUES[i].s < ALL_CUES[i - 1].e) ALL_CUES[i].s = ALL_CUES[i - 1].e;
  if (ALL_CUES[i].e <= ALL_CUES[i].s) throw new Error(`Bad cue #${ALL_CUES[i].id}`);
}

const maxLen = Math.max(...ALL_CUES.map((c) => c.text.length));
fs.writeFileSync(OUT_JSON, JSON.stringify(ALL_CUES, null, 2), "utf8");
fs.writeFileSync(
  OUT_PREVIEW,
  ALL_CUES.map((c) => `#${String(c.id).padStart(3, "0")} [S${String(c.shot).padStart(2, "0")}] [${c.s.toFixed(2)}->${c.e.toFixed(2)}] (${c.text.length}c) ${c.text}`).join("\n"),
  "utf8"
);

console.log(JSON.stringify({ totalCues: ALL_CUES.length, spanEnd: ALL_CUES[ALL_CUES.length - 1].e, maxLen }, null, 2));

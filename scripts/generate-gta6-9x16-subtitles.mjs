import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const CACHE_DIR = "D:/cache/gta6-pc-ai-port-9x16";
const B_ROLL_SHEET = path.join(WORKSPACE, "videos/gta6-pc-ai-port/B_ROLL_SHEET.md");
const VOICE_WORDS_JSON = "D:/cache/gta6-pc-ai-port-phase1/voice_words.json";
const MASTER_BUILDER = path.join(WORKSPACE, "scripts/build-gta6-pc-ai-port.mjs");
const OUT_JSON = path.join(WORKSPACE, "videos/gta6-pc-ai-port-9x16/subtitles.json");
const OUT_PREVIEW = path.join(CACHE_DIR, "subtitles_preview.txt");

fs.mkdirSync(CACHE_DIR, { recursive: true });

// 1. Read TIMELINE_META from 16:9 builder (single source of truth for shot boundaries)
const builderSrc = fs.readFileSync(MASTER_BUILDER, "utf8");
const metaMatch = builderSrc.match(/const TIMELINE_META\s*=\s*(\[[\s\S]*?\n\]);/);
if (!metaMatch) throw new Error("Cannot locate TIMELINE_META in build-gta6-pc-ai-port.mjs");
const TIMELINE_META = Function(`"use strict"; return (${metaMatch[1]});`)();
if (TIMELINE_META.length !== 37) throw new Error(`Expected 37 shots, got ${TIMELINE_META.length}`);

// 2. Read Whisper word timestamps
const voiceData = JSON.parse(fs.readFileSync(VOICE_WORDS_JSON, "utf8"));
const allWords = [];
for (const seg of voiceData.segments || []) {
  for (const w of seg.words || []) {
    const start = Number(w.start);
    const end = Math.max(start + 0.04, Number(w.end));
    const text = String(w.word || "").trim();
    if (text) allWords.push({ text, start, end, mid: (start + end) / 2 });
  }
}
allWords.sort((a, b) => a.start - b.start);

// 3. Read verbatim human-verified voice text per shot from B_ROLL_SHEET.md
const brollMd = fs.readFileSync(B_ROLL_SHEET, "utf8");
const rows = brollMd.split(/\r?\n/).filter((l) => /^\|\s*\*\*#\d+\*\*/.test(l));
if (rows.length !== 37) throw new Error(`Expected 37 B_ROLL_SHEET rows, got ${rows.length}`);

const shotVoices = rows.map((line, idx) => {
  const cols = line.split("|");
  const num = Number((cols[1].match(/#(\d+)/) || [])[1]);
  if (num !== idx + 1) throw new Error(`Shot mismatch at row ${idx + 1}: got #${num}`);
  let cell = cols[2].split("<br>")[0].trim();
  // Strip outer markdown italics *"..."*
  cell = cell.replace(/^\*+\s*/, "").replace(/\s*\*+$/, "");
  if (cell.startsWith('"') && cell.endsWith('"')) cell = cell.slice(1, -1);
  // Normalize typography for clean 2-line subtitle display
  cell = cell
    .replace(/\s*—\s*/g, ", ")
    .replace(/\s+/g, " ")
    .replace(/\.\s*,/g, ".")
    .trim();
  return { shot: num, text: cell };
});

// 4. Split verbatim Vietnamese text into natural 1-2 line chunks (<= 60 chars target, <= 64 hard max)
const MAX_CHARS = 58;
const HARD_MAX = 64;

const GLUE_PHRASES = [
  "GTA 6 Online", "GTA 6 PC", "GTA 6", "GTA 5", "DLSS Frame Generation",
  "Rockstar Games", "Take-Two Interactive", "Xbox Series X", "Xbox Cloud Gaming",
  "Xbox One", "PlayStation 5", "Claude Opus 5.5", "Fable 5.2", "Happy GTA VImas",
  "FiveM Roleplay", "Belobug Port", "Project Leonida", "CGBJ Build", "Astro Bot",
  "capture card", "mô tô", "đô la", "tình hình", "cũng như", "mã độc", "bản quyền",
  "chính chủ", "độc quyền", "kiểm soát", "cộng đồng", "lập trình viên", "phiên bản",
  "người chơi", "thời điểm", "công nghệ", "tuy nhiên", "điều khiển", "hiệu năng",
  "thông số", "hiện tại", "nếu như", "vậy nên", "đấy chính là", "nhưng mà",
  "Việt Nam", "tuyệt đối", "ngân hàng", "ví điện tử"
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
      // Fall back to unglued word split if a glued token exceeds HARD_MAX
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
  // First split by sentence endings (. ? ! :) preserving punctuation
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
    // Try splitting by comma/semicolon clauses first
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

  // Merge trailing micro-cues (< 3 words and <= 18 chars) if combined <= HARD_MAX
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

// 5. Align each shot's clean cues against real spoken Whisper timestamps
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

for (let i = 0; i < TIMELINE_META.length; i++) {
  const [shotNum, shotStart, shotEnd] = TIMELINE_META[i];
  const { text } = shotVoices[i];
  const chunks = splitTextToCues(text);

  // Gather spoken words inside [shotStart, shotEnd]
  let wList = allWords.filter((w) => w.mid >= shotStart - 0.05 && w.mid < shotEnd - 0.02);
  if (wList.length === 0) {
    wList = [{ text: text, start: shotStart, end: shotEnd - 0.1 }];
  }

  const speechStart = i === 0 ? 0.0 : Math.max(shotStart, wList[0].start - 0.05);
  const speechEnd = Math.min(shotEnd - 0.03, Math.max(speechStart + 0.5, wList[wList.length - 1].end + 0.14));

  // Build cumulative character timeline over wList so real pauses map realistically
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
    let s = ci === 0 ? speechStart : timeAtFrac(f0);
    let e = ci === chunks.length - 1 ? speechEnd : timeAtFrac(f1);
    return { shot: shotNum, text: c, s, e };
  });

  // Ensure monotonic, non-overlapping, minimum comfortable duration >= 0.70s where room exists
  for (let ci = 0; ci < rawSlots.length; ci++) {
    const cur = rawSlots[ci];
    if (ci === 0) cur.s = Number(Math.max(shotStart, cur.s).toFixed(2));
    else cur.s = Number(Math.max(rawSlots[ci - 1].e, cur.s).toFixed(2));

    if (ci < rawSlots.length - 1) {
      // Snap across tiny inter-word breath gaps (< 0.40s) so subtitles stay steady without blinking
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
      shot: shotNum,
      s: cur.s,
      e: cur.e,
      text: cur.text,
    });
  }
}

// Final strict monotonicity check across whole film
for (let i = 0; i < ALL_CUES.length; i++) {
  const c = ALL_CUES[i];
  if (i > 0 && c.s < ALL_CUES[i - 1].e) {
    c.s = ALL_CUES[i - 1].e;
  }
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

console.log(JSON.stringify({ totalCues: ALL_CUES.length, spanEnd: ALL_CUES[ALL_CUES.length - 1].e, maxLen, over64Count: over64.length, outJson: OUT_JSON, outPreview: OUT_PREVIEW }, null, 2));

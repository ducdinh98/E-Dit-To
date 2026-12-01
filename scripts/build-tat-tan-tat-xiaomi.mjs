import fs from "node:fs";
import path from "node:path";
import {
  ROOT,
  COMP_DIR,
  TOTAL_DUR,
  COMP_VARS,
  RAW_SFX_EVENTS,
  FONT_FACE_ROOT_CSS,
} from "./xiaomi-lib.mjs";
import { TIMELINE_PART1, BUILDERS_PART1 } from "./build-tat-tan-tat-xiaomi-part1.mjs";
import { TIMELINE_PART2, BUILDERS_PART2 } from "./build-tat-tan-tat-xiaomi-part2.mjs";

const TIMELINE = [...TIMELINE_PART1, ...TIMELINE_PART2];
const BUILDERS = [...BUILDERS_PART1, ...BUILDERS_PART2];

if (TIMELINE.length !== 48 || BUILDERS.length !== 48) {
  throw new Error(`Expected 48 scenes/builders, got ${TIMELINE.length} / ${BUILDERS.length}`);
}

// Verify contiguous timeline
let cursor = 0;
for (let i = 0; i < TIMELINE.length; i++) {
  const s = TIMELINE[i];
  if (Math.abs(s.start - cursor) > 0.02) {
    throw new Error(`Scene ${s.num} start mismatch: expected ${cursor.toFixed(2)}, got ${s.start}`);
  }
  cursor = Number((s.start + s.dur).toFixed(2));
}
if (Math.abs(cursor - TOTAL_DUR) > 0.05) {
  throw new Error(`Total timeline duration ${cursor} != ${TOTAL_DUR}`);
}

fs.mkdirSync(COMP_DIR, { recursive: true });

// Generate all 48 sub-compositions and collect asset references for validation
const referencedAssets = new Set([
  "assets/voice-master.wav",
  "assets/vendor/gsap.min.js",
  "assets/fonts/fonts-root.css",
  "assets/fonts/fonts-subcomp.css",
]);

for (let i = 0; i < TIMELINE.length; i++) {
  const t = TIMELINE[i];
  const html = BUILDERS[i](t);
  const numStr = String(t.num).padStart(2, "0");
  const outPath = path.join(COMP_DIR, `scene-${numStr}.html`);
  fs.writeFileSync(outPath, html, "utf-8");

  // Validate referenced broll & articles inside composition HTML
  const srcMatches = html.matchAll(/src="\.\.\/(assets\/[^"]+)"/g);
  for (const m of srcMatches) {
    referencedAssets.add(m[1]);
  }
}

// Pack RAW_SFX_EVENTS onto non-overlapping Tracks 2, 3, 4 (fallback 5)
RAW_SFX_EVENTS.sort((a, b) => a.start - b.start);
const trackEnd = { 2: -1, 3: -1, 4: -1, 5: -1 };
const packedSfx = RAW_SFX_EVENTS.map((ev, idx) => {
  let chosen = null;
  for (const tr of [2, 3, 4, 5]) {
    if (ev.start >= trackEnd[tr] + 0.06) {
      chosen = tr;
      break;
    }
  }
  if (chosen === null) chosen = 5;
  trackEnd[chosen] = ev.start + ev.dur;
  referencedAssets.add(`assets/sfx/${ev.file}`);
  return { ...ev, track: chosen, idx: idx + 1 };
});

// Verify every referenced asset exists on disk
for (const rel of referencedAssets) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) {
    throw new Error(`Missing referenced asset: ${full}`);
  }
}

const sceneTags = TIMELINE.map((t) => {
  const numStr = String(t.num).padStart(2, "0");
  return `  <div id="slot-scene-${numStr}" class="clip" data-Common-Name="${numStr} — ${t.title}" data-composition-id="scene-${numStr}" data-composition-src="compositions/scene-${numStr}.html" data-start="${t.start.toFixed(2)}" data-duration="${t.dur.toFixed(2)}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
}).join("\n");

const sfxTags = packedSfx
  .map((s) => {
    const idStr = String(s.idx).padStart(3, "0");
    return `  <audio id="sfx-beat-${idStr}" class="clip" src="assets/sfx/${s.file}" data-Common-Name="${s.label}" data-start="${s.start.toFixed(2)}" data-duration="${s.dur.toFixed(2)}" data-track-index="${s.track}" data-volume="${s.vol.toFixed(2)}"></audio>`;
  })
  .join("\n");

const varsAttr = JSON.stringify(COMP_VARS).replace(/'/g, "&#39;");

const indexHtml = `<!DOCTYPE html>
<html lang="vi" data-composition-variables='${varsAttr}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>Tất Tần Tật Về Xiaomi (2010–2026) — Documentary (1920x1080 @ 60fps)</title>
<link rel="stylesheet" href="assets/fonts/fonts-root.css" />
<style>
  ${FONT_FACE_ROOT_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1920px; height: 1080px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1920" data-height="1080" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneTags}
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voiceover Master (Giữ nguyên 100%)" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
${sfxTags}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
tl.set(document.getElementById('root'), { opacity: 1 }, ${TOTAL_DUR.toFixed(2)});
window.__timelines["main"] = tl;
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, "index.html"), indexHtml, "utf-8");

console.log(
  `Built ${TIMELINE.length} scenes (0.00 -> ${cursor.toFixed(2)}s), ${COMP_VARS.length} composition variables, ${packedSfx.length} SFX clips, ${referencedAssets.size} verified assets.`
);

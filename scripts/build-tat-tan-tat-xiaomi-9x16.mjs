import fs from "node:fs";
import path from "node:path";
import {
  ROOT,
  COMP_DIR,
  TOTAL_DUR,
  SCENES_9X16,
  COMP_VARS,
  RAW_SFX_EVENTS,
  FONT_FACE_ROOT_CSS,
  FONT_FACE_SUBCOMP_CSS,
} from "./xiaomi-9x16-lib.mjs";
import { BUILDERS_9X16_PART1 } from "./build-tat-tan-tat-xiaomi-9x16-part1.mjs";
import { BUILDERS_9X16_PART2 } from "./build-tat-tan-tat-xiaomi-9x16-part2.mjs";

const BUILDERS = [...BUILDERS_9X16_PART1, ...BUILDERS_9X16_PART2];

if (SCENES_9X16.length !== 48 || BUILDERS.length !== 48) {
  throw new Error(`Expected 48 scenes/builders, got ${SCENES_9X16.length} / ${BUILDERS.length}`);
}

// Verify contiguous 9:16 timeline
let cursor = 0;
for (let i = 0; i < SCENES_9X16.length; i++) {
  const s = SCENES_9X16[i];
  if (Math.abs(s.start - cursor) > 0.02) {
    throw new Error(`Scene ${s.num} start mismatch: expected ${cursor.toFixed(2)}, got ${s.start}`);
  }
  cursor = Number((s.start + s.dur).toFixed(2));
}
if (Math.abs(cursor - TOTAL_DUR) > 0.05) {
  throw new Error(`Total timeline duration ${cursor} != ${TOTAL_DUR}`);
}

fs.mkdirSync(COMP_DIR, { recursive: true });

// Generate all 48 sub-compositions and collect asset references
const referencedAssets = new Set([
  "assets/voice-master-9x16.wav",
  "assets/vendor/gsap.min.js",
  "assets/fonts/fonts-root.css",
  "assets/fonts/fonts-subcomp.css",
]);

for (let i = 0; i < SCENES_9X16.length; i++) {
  const sc = SCENES_9X16[i];
  const html = BUILDERS[i]();
  const numStr = String(sc.num).padStart(2, "0");
  const outPath = path.join(COMP_DIR, `scene-${numStr}.html`);
  fs.writeFileSync(outPath, html, "utf-8");

  const srcMatches = html.matchAll(/src="\.\.\/((?:assets|stills)\/[^"]+)"/g);
  for (const m of srcMatches) {
    referencedAssets.add(m[1]);
  }
}

// Build TikTok Safe-Zone Captions sub-composition (bottom: 425px, right: 164px, static switch)
const rawSubs = JSON.parse(fs.readFileSync(path.join(ROOT, "subtitles.json"), "utf-8"));
const compactCues = rawSubs.map((c) => [Number(c.s.toFixed(3)), Number(c.e.toFixed(3)), c.text]);
const captionsHtml = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Phụ đề Tiếng Việt — TikTok Safe Zone</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
  ${FONT_FACE_SUBCOMP_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: transparent; font-family: 'Be Vietnam Pro', sans-serif; }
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
    left: 56px;
    right: 164px;
    bottom: 425px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    pointer-events: none;
    z-index: 60;
  }
  #sub-box {
    display: none;
    max-width: 860px;
    padding: 12px 22px;
    border-radius: 14px;
    background: rgba(15, 15, 15, 0.86);
    border: 2.5px solid rgba(255, 255, 255, 0.16);
    color: #FFFFFF;
    font-family: 'Be Vietnam Pro', sans-serif;
    font-size: 38px;
    font-weight: 700;
    line-height: 1.32;
    text-align: center;
    letter-spacing: -0.01em;
    box-shadow: 0 6px 20px rgba(0, 0, 0, 0.45);
    white-space: pre-wrap;
    word-break: break-word;
  }
</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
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

  const CUES = ${JSON.stringify(compactCues)};
  let lastIdx = -2;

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

  function renderAt(t) {
    const idx = findCue(t);
    if (idx === lastIdx) return;
    lastIdx = idx;
    if (idx >= 0) {
      subBox.textContent = CUES[idx][2];
      subBox.style.display = 'inline-block';
    } else {
      subBox.textContent = '';
      subBox.style.display = 'none';
    }
  }

  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  tl.to({}, {
    duration: ${TOTAL_DUR.toFixed(2)},
    ease: 'none',
    onUpdate: function() { renderAt(tl.time()); }
  }, 0);
  renderAt(0);
  window.__timelines["captions"] = tl;
})();
</script>
</template>
</body>
</html>
`;
fs.writeFileSync(path.join(COMP_DIR, "captions.html"), captionsHtml, "utf-8");

// Pack RAW_SFX_EVENTS onto non-overlapping Tracks 2, 3, 4 (fallback 6, since Track 5 = captions)
RAW_SFX_EVENTS.sort((a, b) => a.start - b.start);
const trackEnd = { 2: -1, 3: -1, 4: -1, 6: -1 };
const packedSfx = RAW_SFX_EVENTS.map((ev, idx) => {
  let chosen = null;
  for (const tr of [2, 3, 4, 6]) {
    if (ev.start >= trackEnd[tr] + 0.06) {
      chosen = tr;
      break;
    }
  }
  if (chosen === null) chosen = 6;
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

const sceneTags = SCENES_9X16.map((s) => {
  const numStr = String(s.num).padStart(2, "0");
  return `  <div id="slot-scene-${numStr}" class="clip" data-Common-Name="${numStr} — ${s.title}" data-composition-id="scene-${numStr}" data-composition-src="compositions/scene-${numStr}.html" data-start="${s.start.toFixed(2)}" data-duration="${s.dur.toFixed(2)}" data-track-index="0" data-width="1080" data-height="1920"></div>`;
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
<meta name="viewport" content="width=1080, height=1920" />
<title>Tất Tần Tật Về Xiaomi (2010–2026) — Vertical 9:16 (1080x1920 @ 60fps)</title>
<link rel="stylesheet" href="assets/fonts/fonts-root.css" />
<style>
  ${FONT_FACE_ROOT_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1080px; height: 1920px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneTags}
  <div id="slot-captions" class="clip" data-Common-Name="Phụ đề Tiếng Việt" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="5" data-track-kind="captions" data-width="1080" data-height="1920" style="z-index:50;pointer-events:none;"></div>
  <audio id="voice-master" class="clip" src="assets/voice-master-9x16.wav" data-Common-Name="Voiceover Master 9:16" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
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
  `Built 9:16 project: ${SCENES_9X16.length} scenes (0.00 -> ${cursor.toFixed(2)}s), ${compactCues.length} subtitles, ${COMP_VARS.length} variables, ${packedSfx.length} SFX clips, ${referencedAssets.size} verified assets.`
);

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/gta6-pc-ai-port-9x16");
const MASTER_INDEX = path.resolve("videos/gta6-pc-ai-port/index.html");
const MASTER_BUILDER = path.resolve("scripts/build-gta6-pc-ai-port.mjs");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const STILLS_DIR = path.join(ROOT, "stills");
const SUBTITLES_PATH = path.join(ROOT, "subtitles.json");

fs.mkdirSync(COMP_DIR, { recursive: true });

// --- Verify Assets & Subtitles ---
const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
if (!fs.existsSync(VOICE_PATH)) throw new Error(`Missing voice-master.wav via junction: ${VOICE_PATH}`);
if (!fs.existsSync(SUBTITLES_PATH)) throw new Error(`Missing subtitles.json: ${SUBTITLES_PATH}`);

const SUBTITLES = JSON.parse(fs.readFileSync(SUBTITLES_PATH, "utf8"));
const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
const STILLS_FILES = new Set(fs.readdirSync(STILLS_DIR));

// Read exact TIMELINE_META & packed 142 SFX beats from the 16:9 master build
const masterBuilderSrc = fs.readFileSync(MASTER_BUILDER, "utf8");
const metaMatch = masterBuilderSrc.match(/const TIMELINE_META\s*=\s*(\[[\s\S]*?\n\]);/);
if (!metaMatch) throw new Error("Cannot locate TIMELINE_META in scripts/build-gta6-pc-ai-port.mjs");
const TIMELINE_META = Function(`"use strict"; return (${metaMatch[1]});`)();

const masterIndexHtml = fs.readFileSync(MASTER_INDEX, "utf8");
const sfxAudioTags = masterIndexHtml.match(/^  <audio id="sfx-beat-\d+"[\s\S]*?<\/audio>$/gm) || [];
if (sfxAudioTags.length === 0) throw new Error("Cannot find sfx-beat audio tags in videos/gta6-pc-ai-port/index.html");

const TOTAL_DUR = 572.62;
const COMP_VARS = [];
function regVar(key, label, defVal) {
  COMP_VARS.push({ id: key, type: "string", label, default: String(defVal) });
  return key;
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// --- Shared Portrait 9:16 CSS (Creative Mode, Zero Tech Labels, TikTok/Subtitle Safe) ---
// Subtitles occupy y = 1365..1495 (x = 68..916). All scene art & pills stay strictly within y <= 1335!
const BASE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800;900&display=swap');
  @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18;
    -webkit-font-smoothing: antialiased;
  }
  .cm-canvas {
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm-canvas.cm-outro { background: #136636; color: #EFE9D9; }
  .cm-canvas.cm-dark { background: #0B0D10; color: #EFE9D9; }
  .cm-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
    pointer-events: none;
  }
  .cm-corner {
    position: absolute;
    width: 36px;
    height: 36px;
    border-color: #0F0F0F;
    border-style: solid;
    pointer-events: none;
    z-index: 4;
  }
  .cm-corner.tl { top: 152px; left: 32px; border-width: 5px 0 0 5px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 152px; right: 32px; border-width: 5px 5px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { top: 1298px; left: 32px; border-width: 0 0 5px 5px; border-bottom-left-radius: 14px; }
  .cm-corner.br { top: 1298px; right: 32px; border-width: 0 5px 5px 0; border-bottom-right-radius: 14px; }

  /* Full-bleed 9:16 cropped gameplay / live footage */
  .v-full {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
    object-fit: cover;
    display: block;
    z-index: 1;
  }
  .v-vignette {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, rgba(15,15,15,0.42) 0%, rgba(15,15,15,0.0) 22%, rgba(15,15,15,0.0) 58%, rgba(15,15,15,0.52) 100%);
    pointer-events: none;
    z-index: 2;
  }

  /* Blurred 9:16 backdrop + Giant Portrait Window (Documents / Tweets / HUD / Chyrons) */
  .v-blur-bg {
    position: absolute;
    inset: -32px;
    width: calc(100% + 64px);
    height: calc(100% + 64px);
    object-fit: cover;
    filter: blur(26px) brightness(0.42);
    z-index: 1;
    pointer-events: none;
  }
  .v-big-win {
    position: absolute;
    left: 28px;
    width: 1024px;
    border-radius: 26px;
    border: 6px solid #0F0F0F;
    box-shadow: 10px 10px 0 #E85A1F;
    overflow: hidden;
    background: #0B0D10;
    z-index: 3;
  }
  .v-big-win video {
    width: 100%;
    height: 100%;
    object-fit: contain;
    background: #0B0D10;
    display: block;
  }
  .v-big-win.tall video {
    object-fit: cover;
  }

  /* Minimal Safe-Zone Pills (Top: y=170..255, Bot: y=1020..1285; always clear of subtitles y=1365..1495 & TikTok right icons) */
  .v-top-pill {
    position: absolute;
    left: 56px;
    top: 175px;
    max-width: 900px;
    z-index: 6;
    background: #F5C518;
    color: #0F0F0F;
    border: 5px solid #0F0F0F;
    border-radius: 18px;
    padding: 13px 26px;
    font-weight: 900;
    font-size: 32px;
    letter-spacing: 0.015em;
    box-shadow: 7px 7px 0 #0F0F0F;
    line-height: 1.18;
    text-transform: uppercase;
  }
  .v-top-pill.dark { background: #0F0F0F; color: #F5C518; }
  .v-top-pill.green { background: #136636; color: #EFE9D9; }
  .v-top-pill.orange { background: #E85A1F; color: #0F0F0F; }
  .v-top-pill.pink { background: #F06CA8; color: #0F0F0F; }

  .v-bot-pill {
    position: absolute;
    left: 56px;
    top: 1185px;
    max-width: 800px;
    z-index: 6;
    background: #EFE9D9;
    color: #0F0F0F;
    border: 5px solid #0F0F0F;
    border-radius: 18px;
    padding: 14px 26px;
    font-weight: 900;
    font-size: 31px;
    letter-spacing: 0.01em;
    box-shadow: 7px 7px 0 #E85A1F;
    line-height: 1.18;
    text-transform: uppercase;
  }
  .v-bot-pill.yellow { background: #F5C518; color: #0F0F0F; box-shadow: 7px 7px 0 #0F0F0F; }
  .v-bot-pill.pink { background: #F06CA8; color: #0F0F0F; box-shadow: 7px 7px 0 #0F0F0F; }
  .v-bot-pill.green { background: #136636; color: #EFE9D9; box-shadow: 7px 7px 0 #0F0F0F; }
  .v-bot-pill.orange { background: #E85A1F; color: #0F0F0F; box-shadow: 7px 7px 0 #0F0F0F; }
  .v-bot-pill.dark { background: #0F0F0F; color: #F5C518; box-shadow: 7px 7px 0 #E85A1F; }

  .v-stamp {
    position: absolute;
    z-index: 7;
    background: #E85A1F;
    color: #EFE9D9;
    border: 5px solid #0F0F0F;
    border-radius: 16px;
    padding: 10px 22px;
    font-size: 28px;
    font-weight: 900;
    box-shadow: 6px 6px 0 #0F0F0F;
    letter-spacing: 0.02em;
    text-transform: uppercase;
  }

  /* Full-Motion bespoke SVG stage strictly within y=150..1335 (above subtitles y=1365..1495) */
  .fm-stage {
    position: absolute;
    left: 0;
    top: 150px;
    width: 1080px;
    height: 1185px;
    z-index: 3;
    overflow: visible;
  }
`;

function wrapScene(num, title, dur, bodyHtml, jsBody, canvasCls = "") {
  const numStr = String(num).padStart(2, "0");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>${esc(title)}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<template>
<style>${BASE_CSS}</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1080" data-height="1920" data-fps="60" data-duration="${dur.toFixed(2)}">
  <div class="cm-canvas ${canvasCls}" data-layout-allow-overlap>
${bodyHtml}
  </div>
</div>
<script>
(function() {
  const host = document.querySelector('#slot-scene-${numStr}');
  const scope = (host && host.shadowRoot)
    ? (host.shadowRoot.querySelector('#root') || host.shadowRoot)
    : (document.querySelector('#slot-scene-${numStr} #root')
       || document.querySelector('#root[data-composition-id="scene-${numStr}"]')
       || document.getElementById('root'));
  if (!scope || typeof gsap === 'undefined') return;
  const q = (sel) => scope.querySelector(sel);
  const qa = (sel) => Array.from(scope.querySelectorAll(sel));
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.16) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };
  const drawStroke = (sel, t, dur = 0.65, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el || typeof el.getTotalLength !== 'function') return;
    const len = Math.ceil(el.getTotalLength()) + 4;
    if (t <= 0.16) {
      tl.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: dur, ease }, t);
    } else {
      tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
      tl.to(el, { strokeDashoffset: 0, duration: dur, ease }, t);
    }
  };
${jsBody}
  tl.set(scope, { opacity: 1 }, ${dur.toFixed(2)});
  window.__timelines["scene-${numStr}"] = tl;
})();
</script>
</template>
</body>
</html>
`;
}

// Helper for 12 Full-Bleed 9:16 B-roll scenes
function buildFullCropScene(num, title, dur, brollFile, objPos, topSpec, botSpec) {
  const numStr = String(num).padStart(2, "0");
  if (!BROLL_FILES.has(brollFile)) throw new Error(`Missing ${brollFile}`);
  const topKey = regVar(`s${numStr}_top`, `Cảnh ${numStr} — Nhãn trên`, topSpec.text);
  const botKey = regVar(`s${numStr}_bot`, `Cảnh ${numStr} — Nhãn dưới`, botSpec.text);
  const body = `
    <video id="vid_s${numStr}" class="clip v-full" data-layout-allow-overlap src="../assets/broll/${brollFile}" data-start="0" data-duration="${dur.toFixed(2)}" muted playsinline style="object-position:${objPos};"></video>
    <div class="v-vignette" data-layout-allow-overlap></div>
    <div id="s${numStr}-top" class="v-top-pill ${topSpec.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion>
      <span data-var-text="${topKey}">${esc(topSpec.text)}</span>
    </div>
    <div id="s${numStr}-bot" class="v-bot-pill ${botSpec.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion>
      <span data-var-text="${botKey}">${esc(botSpec.text)}</span>
    </div>
  `;
  const js = `
    popIn('#s${numStr}-top', ${topSpec.t.toFixed(2)}, { y: -18, scale: 0.94 }, { y: 0, scale: 1 }, 0.36, 'power2.out');
    popIn('#s${numStr}-bot', ${botSpec.t.toFixed(2)}, { y: 22, scale: 0.94 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.4)');
  `;
  return wrapScene(num, title, dur, body, js, "cm-dark");
}

// Helper for 9 Giant Window B-roll scenes (blurred static still + sharp single video)
function buildBigWinScene(num, title, dur, brollFile, stillFile, opts) {
  const numStr = String(num).padStart(2, "0");
  if (!BROLL_FILES.has(brollFile)) throw new Error(`Missing ${brollFile}`);
  if (!STILLS_FILES.has(stillFile)) throw new Error(`Missing still ${stillFile}`);
  const topKey = regVar(`s${numStr}_top`, `Cảnh ${numStr} — Nhãn trên`, opts.top.text);
  const botKey = regVar(`s${numStr}_bot`, `Cảnh ${numStr} — Nhãn dưới`, opts.bot.text);
  const stampHtml = opts.stamp
    ? `<div id="s${numStr}-stamp" class="v-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="top:${opts.stamp.top}px;right:${opts.stamp.right}px;transform:rotate(${opts.stamp.rot}deg);"><span data-var-text="${regVar(`s${numStr}_stamp`, `Cảnh ${numStr} — Mộc`, opts.stamp.text)}">${esc(opts.stamp.text)}</span></div>`
    : "";
  const winTop = opts.winTop ?? 360;
  const winH = opts.winH ?? 610;
  const botTop = opts.botTop ?? 1020;
  const vidStyle = opts.tall ? `style="object-position:${opts.objPos || "50% 50%"};"` : "";

  const body = `
    <img class="v-blur-bg" src="../stills/${stillFile}" alt="" data-layout-allow-overlap data-layout-allow-overflow />
    <div id="s${numStr}-win" class="v-big-win ${opts.tall ? "tall" : ""}" data-layout-allow-overlap style="top:${winTop}px;height:${winH}px;">
      <video id="vid_s${numStr}" class="clip" data-layout-allow-overlap src="../assets/broll/${brollFile}" data-start="0" data-duration="${dur.toFixed(2)}" muted playsinline ${vidStyle}></video>
    </div>
    <div id="s${numStr}-top" class="v-top-pill ${opts.top.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion>
      <span data-var-text="${topKey}">${esc(opts.top.text)}</span>
    </div>
    ${stampHtml}
    <div id="s${numStr}-bot" class="v-bot-pill ${opts.bot.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion style="top:${botTop}px;">
      <span data-var-text="${botKey}">${esc(opts.bot.text)}</span>
    </div>
  `;
  const stampJs = opts.stamp
    ? `popIn('#s${numStr}-stamp', ${opts.stamp.t.toFixed(2)}, { scale: 1.45, rotation: ${opts.stamp.rot - 10} }, { scale: 1, rotation: ${opts.stamp.rot} }, 0.36, 'back.out(2)');`
    : "";
  const js = `
    tl.fromTo(q('#s${numStr}-win'), { scale: 0.96 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);
    popIn('#s${numStr}-top', ${opts.top.t.toFixed(2)}, { y: -18, scale: 0.94 }, { y: 0, scale: 1 }, 0.36, 'power2.out');
    popIn('#s${numStr}-bot', ${opts.bot.t.toFixed(2)}, { y: 22, scale: 0.94 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.4)');
    ${stampJs}
  `;
  return wrapScene(num, title, dur, body, js, "cm-dark");
}

// Helper for 16 Bespoke Full-Motion SVG scenes mapped strictly inside y=150..1335 (above subtitles y=1365..1495)
function buildSvgScene(num, title, dur, svgInner, jsBody, isOutro = false) {
  const cornerCss = isOutro ? `style="border-color:#F5C518;"` : "";
  const body = `
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" ${cornerCss} data-layout-allow-overlap></div>
    <div class="cm-corner tr" ${cornerCss} data-layout-allow-overlap></div>
    <div class="cm-corner bl" ${cornerCss} data-layout-allow-overlap></div>
    <div class="cm-corner br" ${cornerCss} data-layout-allow-overlap></div>
    <svg class="fm-stage" viewBox="0 56 360 450" preserveAspectRatio="xMidYMid meet" data-layout-allow-overlap>
${svgInner}
    </svg>
  `;
  return wrapScene(num, title, dur, body, jsBody, isOutro ? "cm-outro" : "");
}

// =====================================================================
// 37 SCENE BUILDERS MATCHING APPROVED 9:16 STORYBOARD & PHASE 1 RULES
// =====================================================================
const SCENE_BUILDERS = [];

// #01 (00:00.00 - 00:07.60): Full 9:16 FB Clip (A1)
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(1, "Lướt Facebook Gặp Clip 4K 120 FPS", dur, "shot-01.mp4", "44% 50%",
    { text: "LƯỚT FACEBOOK", cls: "", t: 0.45 },
    { text: "GTA 6 PC • 4K 120 FPS?", cls: "yellow", t: 4.30 }
  )
);

// #02 (00:07.60 - 00:22.00): Full 9:16 Reddit Clip + Claude 5.5
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(2, "Reddit r/FitGirlRepack & Claude 5.5", dur, "shot-02.mp4", "44% 50%",
    { text: "r/FITGIRLREPACK", cls: "dark", t: 2.10 },
    { text: '"CLAUDE 5.5 & FABLE 5.2"', cls: "pink", t: 8.80 }
  )
);

// #03 (00:22.00 - 00:34.26): Full 9:16 Terminal Left Crop
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(3, "Soi Terminal & Thông Số 4K", dur, "shot-03.mp4", "26% 50%",
    { text: "THÔNG SỐ 4K · 120HZ", cls: "green", t: 5.40 },
    { text: 'DÒNG LỆNH "HACKER" ↑', cls: "orange", t: 8.90 }
  )
);

// #04 (00:34.26 - 00:48.56): Bespoke SVG — Tilted Reddit Card + Jagged FAKE 100% Stamp + 0 Score Dial
SCENE_BUILDERS.push((dur) => {
  const kSub = regVar("s04_sub", "Cảnh 04 — Cộng đồng", "r/FitGirlRepack");
  const kTtl = regVar("s04_ttl", "Cảnh 04 — Tiêu đề", "4K 120 FPS?");
  const kSt = regVar("s04_st", "Cảnh 04 — Mộc", "FAKE 100%");
  const kPts = regVar("s04_pts", "Cảnh 04 — Điểm", "ĐIỂM TIN");
  const svg = `
    <line x1="24" y1="88" x2="336" y2="88" stroke="#E4DCC4" stroke-width="2" />
    <line x1="24" y1="248" x2="336" y2="248" stroke="#E4DCC4" stroke-width="2" />
    <g transform="translate(180,176) rotate(-3)">
      <g id="s04-card">
        <rect x="-140" y="-88" width="280" height="176" rx="18" fill="#0F0F0F" transform="translate(5,6)" />
        <rect x="-140" y="-88" width="280" height="176" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5" />
        <rect x="-140" y="-88" width="54" height="176" rx="14" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5" />
        <polygon points="-113,-56 -125,-36 -101,-36" fill="#9E9785" />
        <text id="s04-votes" x="-113" y="-6" text-anchor="middle" fill="#B83B0B" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="14">-999</text>
        <polygon points="-113,56 -127,28 -99,28" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5" />
        <rect x="-70" y="-70" width="144" height="24" rx="12" fill="#0F0F0F" />
        <text x="2" y="-54" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="10.5" data-var-text="${kSub}">r/FitGirlRepack</text>
        <text x="28" y="-12" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22" data-var-text="${kTtl}">4K 120 FPS?</text>
        <rect x="-70" y="10" width="186" height="58" rx="10" fill="#1E1E1E" stroke="#0F0F0F" stroke-width="3" />
        <polygon points="10,28 10,50 32,39" fill="#F5C518" />
        <text x="-56" y="44" fill="#A39B88" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="11">CLIP.MP4</text>
      </g>
    </g>
    <g transform="translate(184,308) rotate(-8)">
      <g id="s04-stamp">
        <polygon points="-118,-36 118,-32 126,0 116,36 -122,32 -128,-2" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5" />
        <polygon points="-108,-26 108,-23 114,0 107,26 -112,23 -117,-2" fill="none" stroke="#EFE9D9" stroke-width="2" stroke-dasharray="6 4" />
        <text x="0" y="10" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26" data-var-text="${kSt}">FAKE 100%</text>
      </g>
    </g>
    <g id="s04-specks">
      <circle cx="52" cy="342" r="5" fill="#E85A1F" />
      <circle cx="308" cy="276" r="4" fill="#E85A1F" />
      <circle cx="294" cy="348" r="6" fill="#0F0F0F" />
    </g>
    <path id="s04-zigzag" d="M212 356 L176 396 L196 406 L146 454" fill="none" stroke="#B83B0B" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" />
    <g transform="translate(122,442)">
      <g id="s04-zero">
        <circle cx="0" cy="0" r="54" fill="#0F0F0F" stroke="#E85A1F" stroke-width="5" />
        <circle cx="0" cy="0" r="43" fill="none" stroke="#F5C518" stroke-width="2.5" stroke-dasharray="5 4" />
        <text x="0" y="1" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="36">0</text>
        <text x="0" y="25" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11" data-var-text="${kPts}">ĐIỂM TIN</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s04-card', 0.20, { y: 30, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s04-stamp', 9.70, { scale: 1.65, rotation: -10 }, { scale: 1, rotation: 0 }, 0.34, 'back.out(2)');
    popIn('#s04-specks', 9.85, { scale: 0.5 }, { scale: 1 }, 0.25);
    drawStroke('#s04-zigzag', 11.75, 0.70, 'power2.inOut');
    popIn('#s04-zero', 12.85, { scale: 0.65, y: 20 }, { scale: 1, y: 0 }, 0.40, 'back.out(1.9)');
  `;
  return buildSvgScene(4, "Bóc Phốt Fake 100% Về 0 Điểm", dur, svg, js);
});

// #05 (00:48.56 - 01:06.82): Full 9:16 PS5 Capture Card (A2 compliant: NO RTX 50 series / 4K upscaler)
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(5, "PS5 Qua Capture Card + DLSS Frame Gen", dur, "shot-05.mp4", "50% 50%",
    { text: "#1 PS5 → CAPTURE CARD", cls: "orange", t: 6.00 },
    { text: "DLSS FRAME GEN (GIẢ)", cls: "yellow", t: 12.20 }
  )
);

// #06 (01:06.82 - 01:18.64): Full 9:16 Log AI + Repeat FPS
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(6, "Log AI Giả & Chỉ Số FPS Lặp Lại", dur, "shot-06.mp4", "18% 32%",
    { text: "#2 LOG AI DỊCH GIẢ", cls: "orange", t: 0.40 },
    { text: "#3 FPS LẶP: 120.9 · 122.7", cls: "pink", t: 7.20 }
  )
);

// #07 (01:18.64 - 01:39.80): Full 9:16 Truck Shadow Glitch
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(7, "Cú Twist: Bản Port AI Chạy Thật Trên PC", dur, "shot-07.mp4", "44% 52%",
    { text: "48 GIỜ BIẾN CỐ", cls: "", t: 14.50 },
    { text: "PORT AI CHẠY THẬT TRÊN PC!", cls: "pink", t: 8.00 }
  )
);

// #08 (01:39.80 - 02:02.94): Bespoke SVG — Radial Blueprint Hub (B1a)
SCENE_BUILDERS.push((dur) => {
  const kHub = regVar("s08_hub", "Cảnh 08 — Tâm hub", "GTA 6 PC");
  const k1a = regVar("s08_n1a", "Cảnh 08 — Nhánh 1a", "DỊCH NGƯỢC");
  const k1b = regVar("s08_n1b", "Cảnh 08 — Nhánh 1b", "BẰNG AI");
  const k2a = regVar("s08_n2a", "Cảnh 08 — Nhánh 2a", "CHẠY ĐƯỢC");
  const k2b = regVar("s08_n2b", "Cảnh 08 — Nhánh 2b", "TỚI ĐÂU?");
  const k3 = regVar("s08_n3", "Cảnh 08 — Nhánh 3", "CHƠI HAY CHỜ?");
  const svg = `
    <circle id="s08-ring" cx="180" cy="280" r="142" fill="none" stroke="#D8CFBA" stroke-width="2.5" stroke-dasharray="7 6" />
    <path id="s08-t1" d="M144 236 C 122 184, 96 172, 92 152" fill="none" stroke="#136636" stroke-width="5" />
    <path id="s08-t2" d="M216 236 C 242 188, 264 182, 266 164" fill="none" stroke="#B83B0B" stroke-width="5" />
    <path id="s08-t3" d="M150 326 C 120 374, 108 396, 112 426" fill="none" stroke="#0F0F0F" stroke-width="5" />
    <g transform="translate(180,280)">
      <g id="s08-hub">
        <rect x="-74" y="-50" width="148" height="92" rx="14" fill="#0F0F0F" />
        <rect x="-64" y="-40" width="128" height="72" rx="8" fill="#136636" />
        <text x="0" y="-8" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22" data-var-text="${kHub}">GTA 6 PC</text>
        <text x="0" y="16" text-anchor="middle" fill="#EFE9D9" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="11">3 CÂU HỎI LỚN</text>
        <rect x="-14" y="42" width="28" height="16" fill="#0F0F0F" />
        <rect x="-42" y="56" width="84" height="10" rx="5" fill="#0F0F0F" />
      </g>
    </g>
    <g transform="translate(96,120)">
      <g id="s08-n1">
        <rect x="-70" y="-34" width="146" height="68" rx="20" fill="#136636" stroke="#0F0F0F" stroke-width="4" />
        <circle cx="-42" cy="0" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
        <text x="-42" y="5" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13">1</text>
        <text x="16" y="-5" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${k1a}">DỊCH NGƯỢC</text>
        <text x="16" y="15" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${k1b}">BẰNG AI</text>
      </g>
    </g>
    <g transform="translate(262,138)">
      <g id="s08-n2">
        <rect x="-74" y="-34" width="148" height="68" rx="20" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" />
        <circle cx="-46" cy="0" r="14" fill="#0F0F0F" />
        <text x="-46" y="5" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13">2</text>
        <text x="14" y="-4" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${k2a}">CHẠY ĐƯỢC</text>
        <text x="14" y="16" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${k2b}">TỚI ĐÂU?</text>
      </g>
    </g>
    <g transform="translate(128,450)">
      <g id="s08-n3">
        <rect x="-98" y="-34" width="196" height="68" rx="20" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4" />
        <circle cx="-68" cy="0" r="15" fill="#0F0F0F" />
        <text x="-68" y="5" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13">3</text>
        <text x="14" y="6" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="16" data-var-text="${k3}">CHƠI HAY CHỜ?</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s08-hub', 0.25, { scale: 0.78 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    drawStroke('#s08-t1', 3.20, 0.55);
    popIn('#s08-n1', 3.55, { scale: 0.85, y: 12 }, { scale: 1, y: 0 }, 0.38);
    drawStroke('#s08-t2', 7.30, 0.55);
    popIn('#s08-n2', 7.65, { scale: 0.85, y: 12 }, { scale: 1, y: 0 }, 0.38);
    drawStroke('#s08-t3', 13.10, 0.55);
    popIn('#s08-n3', 13.45, { scale: 0.85, y: 14 }, { scale: 1, y: 0 }, 0.42);
  `;
  return buildSvgScene(8, "Mục Lục 3 Nhánh Nội Dung", dur, svg, js);
});

// #09 (02:02.94 - 02:13.28): Bespoke SVG — 3-Layer Fanned Dossier + Speech Bubble (B1b)
SCENE_BUILDERS.push((dur) => {
  const kSrc = regVar("s09_src", "Cảnh 09 — Nhãn nguồn", "TỔNG HỢP ĐA NGUỒN");
  const kTtl = regVar("s09_ttl", "Cảnh 09 — Đính chính", "GÓP Ý ĐÍNH CHÍNH");
  const kCta = regVar("s09_cta", "Cảnh 09 — Kêu gọi", "COMMENT BÊN DƯỚI");
  const svg = `
    <g id="s09-p1" transform="rotate(-7 172 220)">
      <rect x="60" y="96" width="224" height="248" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" />
    </g>
    <g id="s09-p2" transform="rotate(5 186 226)">
      <rect x="74" y="102" width="224" height="248" rx="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4" />
    </g>
    <g id="s09-p3">
      <rect x="58" y="114" width="244" height="252" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5" />
      <path d="M94 94 V142 A14 14 0 0 0 122 142 V104 A8 8 0 0 0 106 104 V138" fill="none" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round" />
      <rect x="134" y="128" width="150" height="28" rx="14" fill="#0F0F0F" />
      <text x="209" y="147" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="11" data-var-text="${kSrc}">TỔNG HỢP ĐA NGUỒN</text>
      <line x1="82" y1="184" x2="276" y2="184" stroke="#D8CFBA" stroke-width="8" stroke-linecap="round" />
      <line x1="82" y1="206" x2="232" y2="206" stroke="#D8CFBA" stroke-width="8" stroke-linecap="round" />
      <text x="180" y="256" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22" data-var-text="${kTtl}">GÓP Ý ĐÍNH CHÍNH</text>
      <line x1="82" y1="284" x2="262" y2="284" stroke="#D8CFBA" stroke-width="8" stroke-linecap="round" />
      <line x1="82" y1="306" x2="210" y2="306" stroke="#D8CFBA" stroke-width="8" stroke-linecap="round" />
    </g>
    <g id="s09-cta">
      <path d="M52 394 H256 Q274 394 274 412 V454 Q274 472 256 472 H126 L94 496 L102 472 H52 Q34 472 34 454 V412 Q34 394 52 394 Z" fill="#136636" stroke="#0F0F0F" stroke-width="4.5" />
      <text x="154" y="440" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="15" data-var-text="${kCta}">COMMENT BÊN DƯỚI</text>
    </g>
  `;
  const js = `
    popIn('#s09-p1', 1.40, { rotation: 0, x: 24 }, { rotation: 0, x: 0 }, 0.42);
    popIn('#s09-p2', 1.70, { rotation: 0, x: -24 }, { rotation: 0, x: 0 }, 0.42);
    popIn('#s09-p3', 0.25, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s09-cta', 5.80, { y: 18, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.7)');
  `;
  return buildSvgScene(9, "Tổng Hợp Đa Nguồn & Bình Luận", dur, svg, js);
});

// #10 (02:13.28 - 02:25.54): Bespoke SVG — Torn Spiral Calendar 8 NGÀY + Area Spike Chart (C1)
SCENE_BUILDERS.push((dur) => {
  const kHdr = regVar("s10_hdr", "Cảnh 10 — Đầu lịch", "SAU MỞ BÁN");
  const kLbl = regVar("s10_lbl", "Cảnh 10 — Nhãn lịch", "NGÀY KỶ LỤC");
  const kRes = regVar("s10_res", "Cảnh 10 — Kết luận", "CHƯA TỪNG CÓ TIỀN LỆ");
  const svg = `
    <g transform="translate(180,148)">
      <g id="s10-cal">
        <rect x="-86" y="-68" width="172" height="136" rx="16" fill="#0F0F0F" transform="translate(5,6)" />
        <rect x="-86" y="-68" width="172" height="136" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5" />
        <rect x="-86" y="-68" width="172" height="36" rx="14" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4" />
        <circle cx="-54" cy="-68" r="7" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
        <circle cx="-18" cy="-68" r="7" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
        <circle cx="18" cy="-68" r="7" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
        <circle cx="54" cy="-68" r="7" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
        <text x="0" y="-44" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${kHdr}">SAU MỞ BÁN</text>
        <text x="0" y="22" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="52">8</text>
        <text x="0" y="50" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="16" data-var-text="${kLbl}">NGÀY KỶ LỤC</text>
      </g>
    </g>
    <g id="s10-axes">
      <line x1="46" y1="418" x2="320" y2="418" stroke="#0F0F0F" stroke-width="4.5" />
      <line x1="46" y1="246" x2="46" y2="418" stroke="#0F0F0F" stroke-width="4.5" />
    </g>
    <path id="s10-fill" d="M56 406 C 146 404, 212 368, 294 252 L294 416 L56 416 Z" fill="#1F8A4C" fill-opacity="0.24" />
    <path id="s10-line" d="M56 406 C 146 404, 212 368, 294 252" fill="none" stroke="#136636" stroke-width="9" stroke-linecap="round" />
    <polygon id="s10-star" points="294,226 302,244 322,246 306,258 310,278 294,268 278,278 282,258 266,246 286,244" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
    <g transform="translate(148,468) rotate(-2)">
      <g id="s10-tag">
        <rect x="-112" y="-24" width="224" height="48" rx="14" fill="#0F0F0F" />
        <text x="0" y="6" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kRes}">CHƯA TỪNG CÓ TIỀN LỆ</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s10-cal', 5.20, { y: -22, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s10-axes', 0.25, { y: 18 }, { y: 0 }, 0.36);
    drawStroke('#s10-line', 7.00, 1.50, 'power2.inOut');
    popIn('#s10-fill', 7.30, { scaleY: 0, transformOrigin: 'bottom center' }, { scaleY: 1 }, 1.20, 'power2.out');
    popIn('#s10-star', 9.20, { scale: 0.4, rotation: -35 }, { scale: 1, rotation: 0 }, 0.40, 'back.out(2)');
    popIn('#s10-tag', 10.60, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.40, 'back.out(1.6)');
  `;
  return buildSvgScene(10, "Đồ Thị Tiến Triển Trong 8 Ngày", dur, svg, js);
});

// #11 (02:25.54 - 02:45.20): Giant Window — Cyberleek / Leonida / Dev 15yo
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(11, "Cyberleek & Project Leonida", dur, "shot-11.mp4", "shot-11.jpg", {
    top: { text: "LEONIDA • DEV 15 TUỔI • 180K", cls: "", t: 7.80 },
    bot: { text: "TOM'S HARDWARE • CYBERLEEK", cls: "dark", t: 1.80 },
    stamp: { text: "ĐÁNH SẬP 24/11", top: 295, right: 48, rot: 4, t: 16.80 },
  })
);

// #12 (02:45.20 - 02:54.32): Bespoke SVG — Architectural 3-Column Olympic Podium
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s12_top", "Cảnh 12 — Nhãn trên", "LEONIDA NGÃ XUỐNG");
  const k1 = regVar("s12_r1", "Cảnh 12 — Hạng 1", "VICTORY");
  const k2 = regVar("s12_r2", "Cảnh 12 — Hạng 2", "BELOBUG");
  const k3 = regVar("s12_r3", "Cảnh 12 — Hạng 3", "ANYPS5");
  const svg = `
    <g transform="translate(180,104) rotate(-5)">
      <g id="s12-top">
        <rect x="-102" y="-24" width="204" height="48" rx="12" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4" />
        <polyline points="-18,-24 -6,-4 -14,10 -2,24" fill="none" stroke="#0F0F0F" stroke-width="3.5" />
        <text x="0" y="6" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kTop}">LEONIDA NGÃ XUỐNG</text>
      </g>
    </g>
    <polygon id="s12-ray" points="180,154 114,474 246,474" fill="#F5C518" fill-opacity="0.22" />
    <line x1="22" y1="474" x2="338" y2="474" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round" />
    <g id="s12-p2">
      <rect x="28" y="294" width="96" height="180" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" />
      <text x="76" y="346" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="38">2</text>
      <line x1="44" y1="364" x2="108" y2="364" stroke="#0F0F0F" stroke-width="3" />
      <text x="76" y="392" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${k2}">BELOBUG</text>
      <text x="76" y="414" text-anchor="middle" fill="#B83B0B" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="11">25 FPS</text>
    </g>
    <polygon id="s12-star" points="180,148 188,166 208,168 192,180 196,200 180,190 164,200 168,180 152,168 172,166" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5" />
    <g id="s12-p1">
      <rect x="128" y="218" width="104" height="256" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="5" />
      <text x="180" y="280" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="48">1</text>
      <line x1="146" y1="302" x2="214" y2="302" stroke="#F5C518" stroke-width="3" />
      <text x="180" y="336" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${k1}">VICTORY</text>
      <text x="180" y="358" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="12">/ CGBJ</text>
    </g>
    <g id="s12-p3">
      <rect x="236" y="334" width="96" height="140" rx="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5" />
      <text x="284" y="378" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34">3</text>
      <line x1="252" y1="392" x2="316" y2="392" stroke="#0F0F0F" stroke-width="3" />
      <text x="284" y="418" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="12.5" data-var-text="${k3}">ANYPS5</text>
      <text x="284" y="438" text-anchor="middle" fill="#0F0F0F" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="10">+KYTYPS5</text>
    </g>
  `;
  const js = `
    popIn('#s12-top', 0.30, { y: -22, rotation: 5 }, { y: 0, rotation: 0 }, 0.38);
    popIn('#s12-p1', 3.00, { scaleY: 0.05, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.45, 'back.out(1.3)');
    popIn('#s12-ray', 3.10, { scaleY: 0.2, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.40);
    popIn('#s12-star', 3.45, { scale: 0.3, rotation: -45 }, { scale: 1, rotation: 0 }, 0.38, 'back.out(2)');
    popIn('#s12-p2', 4.10, { scaleY: 0.05, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.42, 'back.out(1.3)');
    popIn('#s12-p3', 4.90, { scaleY: 0.05, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.42, 'back.out(1.3)');
  `;
  return buildSvgScene(12, "Bục Vinh Quang Top 3 Dự Án", dur, svg, js);
});

// #13 (02:54.32 - 03:09.28): Giant Window — GitHub VIctory Repo
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(13, "#1 Dự Án VIctory Mã Nguồn Mở", dur, "shot-13.mp4", "shot-13.jpg", {
    top: { text: "#1 VICTORY • MÃ NGUỒN MỞ", cls: "green", t: 0.80 },
    bot: { text: "XBOX → WINDOWS · TECHPOWERUP", cls: "yellow", t: 4.80 },
  })
);

// #14 (03:09.28 - 03:29.40): Full 9:16 CGBJ Gameplay
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(14, "CGBJ Build Gameplay 30 → 19–23 → 10 FPS", dur, "shot-14.mp4", "50% 50%",
    { text: "CGBJ BUILD • AZRAGE (X)", cls: "dark", t: 1.20 },
    { text: "30 FPS → 19–23 → 10 FPS", cls: "green", t: 10.10 }
  )
);

// #15 (03:29.40 - 03:36.20): Bespoke SVG — Cockpit Circular Tachometer Dial (Inline SVG icons)
SCENE_BUILDERS.push((dur) => {
  const kCrash = regVar("s15_crash", "Cảnh 15 — Trạng thái repo", "GITHUB BỊ SẬP");
  const kRec = regVar("s15_rec", "Cảnh 15 — Kỷ lục", "KỶ LỤC NHANH NHẤT");
  const svg = `
    <path d="M56 112 H112 M248 112 H304" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="6 4" />
    <g transform="translate(180,112) rotate(-3)">
      <g id="s15-crash">
        <rect x="-86" y="-22" width="172" height="44" rx="12" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4" />
        <polygon points="-64,-10 -72,2 -64,2 -68,12 -56,-1 -64,-1" fill="#F5C518" />
        <text x="8" y="6" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13.5" data-var-text="${kCrash}">GITHUB BỊ SẬP</text>
      </g>
    </g>
    <g id="s15-dial">
      <circle cx="180" cy="306" r="136" fill="#0F0F0F" />
      <circle cx="180" cy="306" r="124" fill="#1C1C1C" stroke="#EFE9D9" stroke-width="3" />
      <path d="M100 354 A92 92 0 0 1 142 222" fill="none" stroke="#E85A1F" stroke-width="14" stroke-linecap="round" />
      <path d="M150 218 A92 92 0 0 1 210 218" fill="none" stroke="#F5C518" stroke-width="14" />
      <path d="M218 222 A92 92 0 0 1 260 354" fill="none" stroke="#1F8A4C" stroke-width="14" stroke-linecap="round" />
      <text x="88" y="380" text-anchor="middle" fill="#EFE9D9" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="12">0</text>
      <text x="180" y="201" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="12">20</text>
      <text x="272" y="380" text-anchor="middle" fill="#1F8A4C" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="12">60</text>
      <g transform="translate(180,306)">
        <g id="s15-needle">
          <line x1="0" y1="0" x2="15" y2="-76" stroke="#E85A1F" stroke-width="7" stroke-linecap="round" />
        </g>
      </g>
      <circle cx="180" cy="306" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" />
      <rect x="108" y="336" width="144" height="58" rx="10" fill="#0F0F0F" stroke="#F5C518" stroke-width="3" />
      <text x="180" y="370" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="23">19–23 FPS</text>
      <text x="180" y="387" text-anchor="middle" fill="#1F8A4C" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="9.5">ĐỈNH CHẠY THẬT</text>
    </g>
    <g id="s15-rec">
      <rect x="54" y="458" width="218" height="46" rx="23" fill="#136636" stroke="#0F0F0F" stroke-width="4" />
      <polygon points="82,472 85,478 92,479 87,484 88,490 82,487 76,490 77,484 72,479 79,478" fill="#F5C518" />
      <text x="176" y="486" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13.5" data-var-text="${kRec}">KỶ LỤC NHANH NHẤT</text>
    </g>
  `;
  const js = `
    popIn('#s15-dial', 0.15, { scale: 0.88 }, { scale: 1 }, 0.38);
    popIn('#s15-crash', 1.20, { scale: 1.35, y: -14 }, { scale: 1, y: 0 }, 0.34, 'back.out(2)');
    tl.fromTo(q('#s15-needle'), { rotation: -110 }, { rotation: 8, duration: 1.40, ease: 'elastic.out(1, 0.55)' }, 0.65);
    popIn('#s15-rec', 3.90, { y: 18, scale: 0.9 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.7)');
  `;
  return buildSvgScene(15, "Đồng Hồ Kỷ Lục 19–23 FPS", dur, svg, js);
});

// #16 (03:36.20 - 04:07.56): Giant Tall Window — #2 Belobug 25 FPS + 12 GB VRAM
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(16, "#2 Belobug Port & Bước Nhảy 12GB VRAM", dur, "shot-16.mp4", "shot-16.jpg", {
    tall: true,
    winTop: 300,
    winH: 790,
    botTop: 1130,
    objPos: "22% 50%",
    top: { text: "#2 BELOBUG • r/PCMASTERRACE", cls: "", t: 0.90 },
    bot: { text: "RTX 5090 → CHỈ 12 GB VRAM", cls: "green", t: 22.00 },
  })
);

// #17 (04:07.56 - 04:30.00): Bespoke SVG — Silicon Cutaway Blueprint (PS5 Chip -> Hex Vulkan Core -> .EXE Window)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s17_top", "Cảnh 17 — Phân nhánh", "HẠNG 1–2: NGUỒN XBOX · HẠNG 3: PS5");
  const kCore = regVar("s17_core", "Cảnh 17 — Lõi dịch", "DỊCH THẲNG LÕI VULKAN");
  const kExe = regVar("s17_exe", "Cảnh 17 — Kết quả", "CHẠY .EXE");
  const kNo = regVar("s17_noemu", "Cảnh 17 — Không giả lập", "✕ GIẢ LẬP CŨ");
  const svg = `
    <path d="M40 164 H104 L144 218 M316 266 H254 L222 302" fill="none" stroke="#D8CFBA" stroke-width="3" />
    <g id="s17-top">
      <rect x="52" y="72" width="256" height="32" rx="16" fill="#0F0F0F" />
      <text x="180" y="92" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="10.5" data-var-text="${kTop}">HẠNG 1–2: NGUỒN XBOX · HẠNG 3: PS5</text>
    </g>
    <path id="s17-bus1" d="M126 198 C 126 238, 180 222, 180 250" fill="none" stroke="#E85A1F" stroke-width="6" />
    <path id="s17-bus2" d="M180 356 C 180 388, 134 378, 134 406" fill="none" stroke="#136636" stroke-width="6" />
    <g transform="translate(116,162)">
      <g id="s17-chip">
        <path d="M-46,-36 V-44 M-22,-36 V-44 M2,-36 V-44 M26,-36 V-44 M46,-36 V-44 M-46,36 V44 M-22,36 V44 M2,36 V44 M26,36 V44 M46,36 V44 M-76,-16 H-84 M-76,0 H-84 M-76,16 H-84 M76,-16 H84 M76,0 H84 M76,16 H84" stroke="#0F0F0F" stroke-width="4" stroke-linecap="round" />
        <rect x="-76" y="-36" width="152" height="72" rx="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5" />
        <text x="0" y="-4" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="15">CHIP x86-64</text>
        <text x="0" y="18" text-anchor="middle" fill="#0F0F0F" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="12">PS5 BINARY</text>
      </g>
    </g>
    <g id="s17-ir">
      <rect x="228" y="160" width="96" height="34" rx="10" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3" />
      <text x="276" y="181" text-anchor="middle" fill="#136636" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="11">0110 → IR</text>
    </g>
    <g transform="translate(180,302)">
      <g id="s17-hex">
        <g transform="translate(96,-26)">
          <g id="s17-gear">
            <circle cx="0" cy="0" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" />
            <line x1="-26" y1="0" x2="26" y2="0" stroke="#0F0F0F" stroke-width="4" />
            <line x1="0" y1="-26" x2="0" y2="26" stroke="#0F0F0F" stroke-width="4" />
            <circle cx="0" cy="0" r="9" fill="#0F0F0F" />
          </g>
        </g>
        <polygon points="0,-64 114,-34 114,34 0,64 -114,34 -114,-34" fill="#0F0F0F" stroke="#F5C518" stroke-width="4" />
        <text x="0" y="-10" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="15">ANYPS5 + KYTYPS5</text>
        <text x="0" y="14" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="11.5" data-var-text="${kCore}">DỊCH THẲNG LÕI VULKAN</text>
        <text x="0" y="34" text-anchor="middle" fill="#E85A1F" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="10">NATIVE CALLS</text>
      </g>
    </g>
    <g transform="translate(274,386) rotate(6)">
      <g id="s17-noemu">
        <rect x="-56" y="-18" width="112" height="36" rx="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3" />
        <text x="0" y="5" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="10.5" data-var-text="${kNo}">✕ GIẢ LẬP CŨ</text>
      </g>
    </g>
    <g transform="translate(136,448)">
      <g id="s17-win">
        <rect x="-100" y="-44" width="200" height="88" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4.5" />
        <rect x="-100" y="-44" width="200" height="24" rx="10" fill="#0F0F0F" />
        <circle cx="-82" cy="-32" r="4" fill="#E85A1F" />
        <circle cx="-68" cy="-32" r="4" fill="#F5C518" />
        <circle cx="-54" cy="-32" r="4" fill="#1F8A4C" />
        <text x="12" y="-28" text-anchor="middle" fill="#EFE9D9" font-family="'JetBrains Mono', monospace" font-weight="700" font-size="10">GTA6.EXE</text>
        <polygon points="-66,-4 -74,10 -64,10 -70,22 -54,5 -64,5" fill="#F5C518" />
        <text x="8" y="13" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="20" data-var-text="${kExe}">CHẠY .EXE</text>
        <text x="0" y="32" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="11">TRỰC TIẾP WINDOWS</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s17-top', 0.30, { y: -16 }, { y: 0 }, 0.36);
    popIn('#s17-chip', 2.40, { scale: 0.85, y: -12 }, { scale: 1, y: 0 }, 0.42);
    popIn('#s17-ir', 3.20, { x: 16 }, { x: 0 }, 0.35);
    drawStroke('#s17-bus1', 11.40, 0.65);
    popIn('#s17-hex', 11.90, { scale: 0.78 }, { scale: 1 }, 0.48, 'back.out(1.6)');
    tl.to(q('#s17-gear'), { rotation: 360, duration: 9.0, ease: 'none' }, 12.20);
    drawStroke('#s17-bus2', 17.50, 0.55);
    popIn('#s17-win', 17.90, { y: 20, scale: 0.9 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.5)');
    popIn('#s17-noemu', 19.60, { scale: 1.35, rotation: -6 }, { scale: 1, rotation: 0 }, 0.36);
  `;
  return buildSvgScene(17, "Sơ Đồ Bo Mạch Silicon AnyPS5 + Vulkan", dur, svg, js);
});

// #18 (04:30.00 - 04:46.76): Full 9:16 GTA 5 / Astro Bot
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(18, "GTA 5 / Astro Bot Test & Kháng DMCA", dur, "shot-18.mp4", "52% 48%",
    { text: "GTA 5: 60 · ASTRO BOT: 120 FPS", cls: "green", t: 1.50 },
    { text: "KHÔNG CHỨA FILE ROCKSTAR", cls: "yellow", t: 11.20 }
  )
);

// #19 (04:46.76 - 05:05.88): Giant Window — Take-Two DMCA Letter
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(19, "Càn Quét DMCA > 3.000 Repo GitHub", dur, "shot-19.mp4", "shot-19.jpg", {
    top: { text: "TAKE-TWO • CÀN QUÉT DMCA", cls: "orange", t: 0.60 },
    bot: { text: "> 3.000 KHO MÃ BỊ XÓA", cls: "dark", t: 12.10 },
  })
);

// #20 (05:05.88 - 05:21.16): Bespoke SVG — Glitch 404 Browser + 3D Isometric [F5] Keycap (A7 PA1)
SCENE_BUILDERS.push((dur) => {
  const kUrl = regVar("s20_url", "Cảnh 20 — URL", "github.com/cgbj · 26/11");
  const k404 = regVar("s20_404", "Cảnh 20 — Lỗi 404 (PA1)", "GITHUB CGBJ: LỖI 404 SAU VÀI PHÚT");
  const kLaw = regVar("s20_law", "Cảnh 20 — Luật sư", "TRỰC CHIẾN?");
  const svg = `
    <g id="s20-win">
      <rect x="34" y="84" width="292" height="236" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5" />
      <rect x="34" y="84" width="292" height="40" rx="14" fill="#0F0F0F" />
      <circle cx="56" cy="104" r="5" fill="#E85A1F" />
      <circle cx="72" cy="104" r="5" fill="#F5C518" />
      <circle cx="88" cy="104" r="5" fill="#1F8A4C" />
      <rect x="106" y="93" width="204" height="22" rx="11" fill="#242424" />
      <text x="208" y="108" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="10" data-var-text="${kUrl}">github.com/cgbj · 26/11</text>
      <g id="s20-404">
        <text x="184" y="218" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="76">404</text>
        <text x="178" y="212" text-anchor="middle" fill="#E85A1F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="76">404</text>
        <rect x="52" y="246" width="256" height="32" rx="10" fill="#0F0F0F" />
        <text x="180" y="266" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="10.5" data-var-text="${k404}">GITHUB CGBJ: LỖI 404 SAU VÀI PHÚT</text>
      </g>
      <text x="180" y="302" text-anchor="middle" fill="#136636" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="10.5">MakeTechEasier (27/11)</text>
    </g>
    <g transform="translate(114,412)">
      <g id="s20-f5">
        <rect x="-70" y="-44" width="140" height="94" rx="18" fill="#0F0F0F" />
        <g id="s20-keycap">
          <rect x="-64" y="-50" width="128" height="78" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" />
          <text x="0" y="-8" text-anchor="middle" fill="#0F0F0F" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="28">F5</text>
          <text x="0" y="16" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="10">CHƯA KỊP TẢI!</text>
        </g>
      </g>
    </g>
    <g transform="translate(260,398) rotate(4)">
      <g id="s20-law">
        <rect x="-64" y="-32" width="128" height="64" rx="14" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5" />
        <text x="0" y="-6" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="12">LUẬT SƯ</text>
        <text x="0" y="14" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11.5" data-var-text="${kLaw}">TRỰC CHIẾN?</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s20-win', 0.25, { y: 20, scale: 0.95 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s20-404', 7.20, { scale: 1.35 }, { scale: 1 }, 0.36, 'back.out(1.8)');
    popIn('#s20-law', 10.00, { scale: 0.85, x: 16 }, { scale: 1, x: 0 }, 0.38);
    popIn('#s20-f5', 11.10, { y: 18 }, { y: 0 }, 0.36);
    tl.to(q('#s20-keycap'), { y: 7, duration: 0.12, yoyo: true, repeat: 3, ease: 'power1.inOut' }, 11.90);
  `;
  return buildSvgScene(20, "CGBJ Bay Màu Lỗi 404 Sau Vài Phút", dur, svg, js);
});

// #21 (05:21.16 - 05:31.88): Giant Window — Fork & Hidden Discord
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(21, "Hàng Ngàn Bản Fork & Nhóm Kín", dur, "shot-21.mp4", "shot-21.jpg", {
    top: { text: "HÀNG NGÀN BẢN FORK", cls: "green", t: 4.50 },
    bot: { text: "NHÓM KÍN PHÁT TRIỂN NGẦM", cls: "yellow", t: 7.80 },
  })
);

// #22 (05:31.88 - 05:54.44): Giant Window — GitHub Tweet "Happy GTA VImas!" (A3 & A4)
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(22, "Tweet Happy GTA VImas!", dur, "shot-22.mp4", "shot-22.jpg", {
    top: { text: "27/11/2026 • GITHUB", cls: "", t: 3.40 },
    bot: { text: '58.000 ★ • "HAPPY GTA VIMAS!"', cls: "pink", t: 15.10 },
  })
);

// #23 (05:54.44 - 06:04.70): Giant Tall Window — Reaction Tweet + Now-Deleted
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(23, "Làn Sóng Phản Ứng & Xóa Bài", dur, "shot-23.mp4", "shot-23.jpg", {
    tall: true,
    winTop: 280,
    winH: 860,
    botTop: 1175,
    objPos: "44% 50%",
    top: { text: "CỔ VŨ BẺ KHÓA PS5?", cls: "orange", t: 4.20 },
    stamp: { text: "ĐÃ XÓA BÀI", top: 235, right: 56, rot: 4, t: 7.70 },
    bot: { text: 'IGN: "NOW-DELETED TWEET"', cls: "", t: 0.90 },
  })
);

// #24 (06:04.70 - 06:13.72): Bespoke SVG — Diagonal Lightning Split Clash + VS Starburst
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s24_top", "Cảnh 24 — Nền tảng", "REDDIT • X • FACEBOOK");
  const kP1 = regVar("s24_p1", "Cảnh 24 — Phe ủng hộ", "PHE ỦNG HỘ");
  const kP2 = regVar("s24_p2", "Cảnh 24 — Phe phản đối", "PHE PHẢN ĐỐI");
  const svg = `
    <g id="s24-top">
      <rect x="64" y="64" width="232" height="34" rx="17" fill="#0F0F0F" />
      <text x="180" y="86" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="11" data-var-text="${kTop}">REDDIT • X • FACEBOOK</text>
    </g>
    <clipPath id="arena24"><rect x="26" y="114" width="308" height="364" rx="22" /></clipPath>
    <g id="s24-arena" clip-path="url(#arena24)">
      <polygon points="26,114 334,114 334,218 26,374" fill="#136636" />
      <polygon points="26,374 334,218 334,478 26,478" fill="#E85A1F" />
      <path d="M56 138 H76 A12 12 0 0 1 88 150 V152 A12 12 0 0 1 76 164 H56 A12 12 0 0 1 44 152 V150 A12 12 0 0 1 56 138 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
      <circle cx="56" cy="151" r="4" fill="#0F0F0F" />
      <circle cx="76" cy="151" r="4" fill="#0F0F0F" />
      <circle cx="294" cy="436" r="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3" />
      <polyline points="294,426 294,436 302,440" fill="none" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round" />
    </g>
    <rect x="26" y="114" width="308" height="364" rx="22" fill="none" stroke="#0F0F0F" stroke-width="5" />
    <g id="s24-l1">
      <text x="134" y="210" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22" data-var-text="${kP1}">PHE ỦNG HỘ</text>
      <text x="128" y="240" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="14">CHƠI BẢN PORT AI</text>
    </g>
    <g id="s24-l2">
      <text x="206" y="388" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22" data-var-text="${kP2}">PHE PHẢN ĐỐI</text>
      <text x="206" y="418" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="13.5">CHỜ BẢN CHÍNH CHỦ</text>
    </g>
    <polyline id="s24-bolt1" points="26,374 114,324 134,334 224,264 244,274 334,218" fill="none" stroke="#F5C518" stroke-width="8" stroke-linejoin="round" />
    <polyline id="s24-bolt2" points="26,374 114,324 134,334 224,264 244,274 334,218" fill="none" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round" />
    <g transform="translate(180,296)">
      <g id="s24-vs">
        <polygon points="0,-42 14,-22 38,-28 28,-4 44,12 20,22 22,42 0,28 -22,42 -20,22 -44,12 -28,-4 -38,-28 -14,-22" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" />
        <text x="0" y="9" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="23">VS</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s24-arena', 0.20, { scale: 0.94 }, { scale: 1 }, 0.40);
    popIn('#s24-l1', 0.60, { x: -24, y: -12 }, { x: 0, y: 0 }, 0.42);
    popIn('#s24-l2', 0.85, { x: 24, y: 12 }, { x: 0, y: 0 }, 0.42);
    popIn('#s24-top', 4.10, { y: -14 }, { y: 0 }, 0.36);
    drawStroke('#s24-bolt1', 6.10, 0.45);
    drawStroke('#s24-bolt2', 6.15, 0.45);
    popIn('#s24-vs', 6.45, { scale: 0.35, rotation: -30 }, { scale: 1, rotation: 0 }, 0.42, 'back.out(2)');
  `;
  return buildSvgScene(24, "Chia Chéo Tia Sét Đối Đầu VS", dur, svg, js);
});

// #25 (06:13.72 - 06:26.20): Bespoke SVG — Open Leather Wallet + 2 Price Tags (A5 compliant: NO double-dipping)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s25_k", "Cảnh 25 — Nhãn", '"THU TIỀN HAI LẦN"');
  const kW = regVar("s25_w", "Cảnh 25 — Ví", "VÍ GAME THỦ PC");
  const kT1 = regVar("s25_t1", "Cảnh 25 — Lần 1", "MUA CONSOLE");
  const kT2 = regVar("s25_t2", "Cảnh 25 — Lần 2", "MUA LẠI STEAM");
  const kB = regVar("s25_btm", "Cảnh 25 — Ém PC", "ÉM BẢN PC CẢ NĂM TRỜI");
  const svg = `
    <g transform="translate(180,88) rotate(-3)">
      <g id="s25-top">
        <rect x="-126" y="-22" width="252" height="44" rx="12" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4" />
        <text x="0" y="6" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14" data-var-text="${kTop}">"THU TIỀN HAI LẦN"</text>
      </g>
    </g>
    <g transform="translate(180,174)">
      <g id="s25-wallet">
        <g transform="translate(-14,-27) rotate(-10)">
          <rect x="-32" y="-17" width="64" height="34" rx="6" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="3" />
          <text x="-8" y="5" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="14">$</text>
        </g>
        <g transform="translate(22,-29) rotate(8)">
          <rect x="-32" y="-17" width="64" height="34" rx="6" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="3" />
          <text x="4" y="5" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="14">$</text>
        </g>
        <g>
          <rect x="-98" y="-20" width="196" height="72" rx="16" fill="#0F0F0F" />
          <rect x="-88" y="-12" width="176" height="56" rx="10" fill="none" stroke="#F5C518" stroke-width="2" stroke-dasharray="5 4" />
          <circle cx="68" cy="16" r="8" fill="#F5C518" />
          <text x="-10" y="21" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kW}">VÍ GAME THỦ PC</text>
        </g>
      </g>
    </g>
    <path id="s25-arc1" d="M138 232 Q 100 248, 96 276" fill="none" stroke="#B83B0B" stroke-width="5" />
    <path id="s25-arc2" d="M222 232 Q 260 248, 264 276" fill="none" stroke="#B83B0B" stroke-width="5" />
    <g transform="translate(94,344) rotate(-3)">
      <g id="s25-tag1">
        <rect x="-68" y="-56" width="136" height="112" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" />
        <circle cx="0" cy="-38" r="6" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="3" />
        <text x="0" y="-6" text-anchor="middle" fill="#B83B0B" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="22">$$$ ①</text>
        <text x="0" y="20" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${kT1}">MUA CONSOLE</text>
        <text x="0" y="40" text-anchor="middle" fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="11.5">PS5 / XBOX</text>
      </g>
    </g>
    <g transform="translate(266,344) rotate(3)">
      <g id="s25-tag2">
        <rect x="-68" y="-56" width="136" height="112" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5" />
        <circle cx="0" cy="-38" r="6" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="3" />
        <text x="0" y="-6" text-anchor="middle" fill="#0F0F0F" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="22">$$$ ②</text>
        <text x="0" y="20" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${kT2}">MUA LẠI STEAM</text>
        <text x="0" y="40" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="11.5">SAU 1 NĂM</text>
      </g>
    </g>
    <g id="s25-btm">
      <rect x="28" y="438" width="222" height="40" rx="20" fill="#0F0F0F" />
      <text x="139" y="463" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11.5" data-var-text="${kB}">ÉM BẢN PC CẢ NĂM TRỜI</text>
    </g>
  `;
  const js = `
    popIn('#s25-wallet', 1.40, { y: -20, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s25-top', 3.40, { scale: 1.35, rotation: 3 }, { scale: 1, rotation: 0 }, 0.36, 'back.out(2)');
    popIn('#s25-btm', 5.40, { y: 16 }, { y: 0 }, 0.36);
    drawStroke('#s25-arc1', 7.00, 0.45);
    popIn('#s25-tag1', 7.45, { scale: 0.85, rotation: -7 }, { scale: 1, rotation: 0 }, 0.42, 'back.out(1.6)');
    drawStroke('#s25-arc2', 9.20, 0.45);
    popIn('#s25-tag2', 9.65, { scale: 0.85, rotation: 7 }, { scale: 1, rotation: 0 }, 0.42, 'back.out(1.6)');
  `;
  return buildSvgScene(25, 'Ví Da Thu Tiền Hai Lần (A5)', dur, svg, js);
});

// #26 (06:26.20 - 06:38.52): Full 9:16 Xbox One Cloud Gaming
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(26, "Xbox One Cloud Gaming vs PC Khóa Cửa", dur, "shot-26.mp4", "52% 48%",
    { text: "XBOX ONE ✓ CHƠI NGÀY ĐẦU", cls: "green", t: 2.00 },
    { text: "PC NGHÌN ĐÔ • KHÓA CỬA", cls: "dark", t: 9.20 }
  )
);

// #27 (06:38.52 - 06:56.48): Bespoke SVG — Metallic AI Wedge Cracking Brick Masonry ĐỘC | QUYỀN
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s27_top", "Cảnh 27 — Tập đoàn", "AI CẮT GIẢM NHÂN SỰ");
  const kD1 = regVar("s27_d1", "Cảnh 27 — Mở cửa", "PC SỚM HƠN");
  const kD2 = regVar("s27_d2", "Cảnh 27 — Năm", "ĐẦU NĂM 2027?");
  const svg = `
    <g id="s27-top">
      <rect x="64" y="72" width="232" height="44" rx="22" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5" />
      <text x="180" y="99" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14" data-var-text="${kTop}">AI CẮT GIẢM NHÂN SỰ</text>
    </g>
    <g id="s27-door">
      <path d="M72 486 V422 A108 62 0 0 1 288 422 V486 Z" fill="#136636" stroke="#0F0F0F" stroke-width="5" />
      <text x="180" y="426" text-anchor="middle" fill="#FBE056" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="19" data-var-text="${kD1}">PC SỚM HƠN</text>
      <text x="180" y="458" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="16" data-var-text="${kD2}">ĐẦU NĂM 2027?</text>
    </g>
    <g transform="translate(106,306)">
      <g id="s27-wallL">
        <rect x="-72" y="-38" width="144" height="76" rx="10" fill="#0F0F0F" />
        <line x1="-68" y1="-8" x2="68" y2="-8" stroke="#2D2D2D" stroke-width="2" />
        <line x1="-68" y1="16" x2="68" y2="16" stroke="#2D2D2D" stroke-width="2" />
        <text x="0" y="10" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="23">ĐỘC</text>
      </g>
    </g>
    <g transform="translate(254,306)">
      <g id="s27-wallR">
        <rect x="-72" y="-38" width="144" height="76" rx="10" fill="#0F0F0F" />
        <line x1="-68" y1="-8" x2="68" y2="-8" stroke="#2D2D2D" stroke-width="2" />
        <line x1="-68" y1="16" x2="68" y2="16" stroke="#2D2D2D" stroke-width="2" />
        <text x="0" y="10" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="23">QUYỀN</text>
      </g>
    </g>
    <g id="s27-chips">
      <polygon points="118,246 132,238 136,256" fill="#0F0F0F" />
      <polygon points="244,242 228,236 226,254" fill="#0F0F0F" />
      <polygon points="94,358 112,354 106,370" fill="#B83B0B" />
      <polygon points="266,356 248,354 256,370" fill="#B83B0B" />
    </g>
    <g id="s27-wedge">
      <polygon points="180,276 116,144 244,144" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5" />
      <polygon points="180,152 136,152 180,248" fill="#F5C518" fill-opacity="0.35" />
      <text x="180" y="196" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">AI</text>
    </g>
  `;
  const js = `
    popIn('#s27-top', 2.80, { y: -16 }, { y: 0 }, 0.38);
    popIn('#s27-wallL', 0.25, { y: 12 }, { y: 0 }, 0.36);
    popIn('#s27-wallR', 0.30, { y: 12 }, { y: 0 }, 0.36);
    popIn('#s27-wedge', 6.40, { y: -48, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'power3.in');
    tl.to(q('#s27-wallL'), { rotation: -11, x: -10, duration: 0.45, ease: 'back.out(1.6)' }, 8.10);
    tl.to(q('#s27-wallR'), { rotation: 11, x: 10, duration: 0.45, ease: 'back.out(1.6)' }, 8.10);
    popIn('#s27-chips', 8.15, { scale: 0.4 }, { scale: 1 }, 0.30);
    popIn('#s27-door', 13.00, { scaleY: 0.2, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.48, 'back.out(1.5)');
  `;
  return buildSvgScene(27, "Nêm AI Chẻ Tường Độc Quyền", dur, svg, js);
});

// #28 (06:56.48 - 07:15.76): Full 9:16 10-20 FPS Glitch Shadows
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(28, "Phản Đối #1: Siêu Phẩm 99/100 Metacritic", dur, "shot-28.mp4", "44% 52%",
    { text: "99/100 METACRITIC • CHỜ 13 NĂM", cls: "", t: 6.70 },
    { text: "10–20 FPS • ĐEN BÓNG • VĂNG", cls: "pink", t: 10.50 }
  )
);

// #29 (07:15.76 - 07:27.04): Full 9:16 FiveM Roleplay 2027
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(29, "GTA 6 Online & FiveM Roleplay 2027", dur, "shot-29.mp4", "50% 52%",
    { text: "GTA 6 ONLINE & FIVEM (2027)", cls: "green", t: 2.40 },
    { text: "✕ BẢN LẬU KHÔNG TRUY CẬP ĐƯỢC", cls: "orange", t: 8.10 }
  )
);

// #30 (07:27.04 - 07:45.00): Giant Window — CNN $3.7B Chyron & >32,5M Preorders (C2)
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(30, "CNN $3,79 Tỷ & >32,5 Triệu Bản", dur, "shot-30.mp4", "shot-30.jpg", {
    top: { text: "$3,79 TỶ USD (NGÀY ĐẦU)", cls: "", t: 11.40 },
    bot: { text: "> 32,5 TRIỆU BẢN ĐẶT TRƯỚC", cls: "green", t: 13.00 },
  })
);

// #31 (07:45.00 - 07:53.48): Full 9:16 Vice City Official Release
SCENE_BUILDERS.push((dur) =>
  buildFullCropScene(31, "Bản Chính Chủ 60–120 FPS Mượt Mà", dur, "shot-31.mp4", "34% 50%",
    { text: "BẢN CHÍNH CHỦ HOÀN HẢO", cls: "green", t: 1.20 },
    { text: "60–120 FPS MƯỢT MÀ", cls: "yellow", t: 4.50 }
  )
);

// #32 (07:53.48 - 08:06.06): Bespoke SVG — Locked Calendar 27/11/2026 + Two-Way Crossroads Signpost (C1)
SCENE_BUILDERS.push((dur) => {
  const kDt = regVar("s32_dt", "Cảnh 32 — Ngày (C1)", "27/11/2026");
  const kNo = regVar("s32_st", "Cảnh 32 — Chốt", "CHƯA CÔNG BỐ NGÀY PC");
  const kL = regVar("s32_c1", "Cảnh 32 — Phe 1", "◀ PHE LẠC QUAN");
  const kR = regVar("s32_c2", "Cảnh 32 — Phe 2", "PHE THẬN TRỌNG ▶");
  const svg = `
    <rect id="s32-sh" x="47" y="82" width="276" height="116" rx="16" fill="#0F0F0F" />
    <g transform="translate(180,134)">
      <g id="s32-cal">
        <rect x="-138" y="-58" width="276" height="116" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5" />
        <rect x="-138" y="-58" width="276" height="36" rx="14" fill="#0F0F0F" />
        <text x="0" y="-33" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="16" data-var-text="${kDt}">27/11/2026</text>
        <path d="M-120 -2 H-92 V22 H-120 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3" />
        <path d="M-114 -2 V-10 A8 8 0 0 1 -98 -10 V-2" fill="none" stroke="#0F0F0F" stroke-width="3.5" />
        <text x="20" y="4" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13.5">ROCKSTAR &amp; TAKE-TWO</text>
        <text x="20" y="28" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${kNo}">CHƯA CÔNG BỐ NGÀY PC</text>
      </g>
    </g>
    <g id="s32-pole">
      <rect x="172" y="218" width="16" height="264" rx="8" fill="#0F0F0F" />
      <ellipse cx="180" cy="482" rx="46" ry="9" fill="#D8CFBA" />
    </g>
    <g transform="translate(0,262)">
      <g id="s32-armL">
        <polygon points="34,0 248,0 248,66 34,66 14,33" fill="#136636" stroke="#0F0F0F" stroke-width="4.5" />
        <circle cx="222" cy="33" r="5" fill="#F5C518" />
        <text x="128" y="30" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="15.5" data-var-text="${kL}">◀ PHE LẠC QUAN</text>
        <text x="128" y="52" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="11">ĐẦU 2027 (SỚM)</text>
      </g>
    </g>
    <g transform="translate(0,356)">
      <g id="s32-armR">
        <polygon points="104,0 322,0 344,33 322,66 104,66" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" />
        <circle cx="128" cy="33" r="5" fill="#0F0F0F" />
        <text x="218" y="30" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="15" data-var-text="${kR}">PHE THẬN TRỌNG ▶</text>
        <text x="218" y="52" text-anchor="middle" fill="#B83B0B" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="10.5">CUỐI 2027 (CÙNG ONLINE)</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s32-sh', 0.25, { scale: 0.94 }, { scale: 1 }, 0.35);
    popIn('#s32-cal', 0.25, { y: -20, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s32-pole', 8.90, { scaleY: 0, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.42);
    popIn('#s32-armL', 9.80, { x: 40, scale: 0.88 }, { x: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s32-armR', 10.60, { x: -40, scale: 0.88 }, { x: 0, scale: 1 }, 0.42, 'back.out(1.6)');
  `;
  return buildSvgScene(32, "Lịch Khóa 27/11 & Biển Chỉ Đường 2 Ngả", dur, svg, js);
});

// #33 (08:06.06 - 08:27.26): Bespoke SVG — 12-Month 2027 Radar Clock
SCENE_BUILDERS.push((dur) => {
  const kQ1 = regVar("s33_q1", "Cảnh 33 — Mốc Q1", "QUÝ 1 / 2027 · GAMESBEAT");
  const kSp = regVar("s33_sp", "Cảnh 33 — Tốc độ AI", "AI RÚT NGẮN: 1 → 25 FPS / 1 TUẦN");
  const kM6 = regVar("s33_m6", "Cảnh 33 — Mốc 6-12T", "6–12 THÁNG SAU (2027)");
  const kOn = regVar("s33_on", "Cảnh 33 — GTA Online", "RA MẮT CÙNG GTA 6 ONLINE");
  const svg = `
    <g id="s33-clock">
      <circle cx="180" cy="242" r="126" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5" />
      <path id="s33-q1" d="M180 242 L180 124 A118 118 0 0 1 298 242 Z" fill="#136636" stroke="#0F0F0F" stroke-width="3.5" />
      <path id="s33-m6" d="M180 242 L180 360 A118 118 0 1 1 180 124 Z" fill="#E85A1F" fill-opacity="0.88" stroke="#0F0F0F" stroke-width="3.5" />
      <circle cx="180" cy="242" r="46" fill="#0F0F0F" stroke="#F5C518" stroke-width="4" />
      <text x="180" y="249" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="22">2027</text>
      <text x="234" y="200" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14">Q1</text>
      <text x="108" y="250" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13">6–12T</text>
    </g>
    <g id="s33-c1">
      <line x1="238" y1="146" x2="238" y2="112" stroke="#136636" stroke-width="4" />
      <rect x="44" y="68" width="236" height="44" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4" />
      <text x="162" y="88" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="12.5" data-var-text="${kQ1}">QUÝ 1 / 2027 · GAMESBEAT</text>
      <text x="162" y="104" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="10.5" data-var-text="${kSp}">AI RÚT NGẮN: 1 → 25 FPS / 1 TUẦN</text>
    </g>
    <g id="s33-c2">
      <line x1="116" y1="346" x2="116" y2="402" stroke="#B83B0B" stroke-width="4" />
      <rect x="28" y="402" width="230" height="62" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5" />
      <text x="143" y="428" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="15" data-var-text="${kM6}">6–12 THÁNG SAU (2027)</text>
      <text x="143" y="450" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="12" data-var-text="${kOn}">RA MẮT CÙNG GTA 6 ONLINE</text>
    </g>
  `;
  const js = `
    popIn('#s33-clock', 0.20, { scale: 0.85 }, { scale: 1 }, 0.45);
    popIn('#s33-q1', 1.80, { scale: 0.7, transformOrigin: '180px 242px' }, { scale: 1 }, 0.45);
    popIn('#s33-c1', 2.40, { y: -16, scale: 0.92 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s33-m6', 13.60, { scale: 0.75, transformOrigin: '180px 242px' }, { scale: 1 }, 0.45);
    popIn('#s33-c2', 14.20, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.42);
  `;
  return buildSvgScene(33, "Đồng Hồ Radar 2027 Hai Kịch Bản", dur, svg, js);
});

// #34 (08:27.26 - 08:44.00): Giant Window — Malwarebytes Infostealer Warning
SCENE_BUILDERS.push((dur) =>
  buildBigWinScene(34, "Cảnh Báo Game Thủ Việt Nam Link Giả", dur, "shot-34.mp4", "shot-34.jpg", {
    top: { text: "CẢNH BÁO GAME THỦ VN", cls: "orange", t: 2.10 },
    bot: { text: "LINK .EXE · FITGIRL GIẢ", cls: "dark", t: 12.40 },
  })
);

// #35 (08:44.00 - 09:04.26): Bespoke SVG — X-Ray Malware Scanner (A6 compliant: NO .co/.cc/.to/.net, inline icons)
SCENE_BUILDERS.push((dur) => {
  const k1 = regVar("s35_t1", "Cảnh 35 — Mối nguy 1", "1. VIRUS PHÁ HOẠI");
  const k2 = regVar("s35_t2", "Cảnh 35 — Mối nguy 2", "2. ĐÀO BITCOIN");
  const k3 = regVar("s35_t3", "Cảnh 35 — Mối nguy 3", "3. CHIẾM MÁY");
  const kW = regVar("s35_warn", "Cảnh 35 — Khuyên", "✕ KHÔNG TẢI & CHẠY");
  const svg = `
    <g id="s35-xray">
      <rect x="28" y="74" width="304" height="332" rx="22" fill="#0C1720" stroke="#0F0F0F" stroke-width="5" />
      <path d="M44 106 V90 H62 M298 90 H316 V106 M44 374 V390 H62 M298 390 H316 V374" fill="none" stroke="#1F8A4C" stroke-width="3" />
      <polygon points="74,116 248,116 284,152 284,376 74,376" fill="#122836" stroke="#36C777" stroke-width="3.5" />
      <polygon points="248,116 248,152 284,152" fill="#36C777" />
      <text x="164" y="148" text-anchor="middle" fill="#F5C518" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="16">GTA6_PC.EXE</text>
      <line id="s35-beam" x1="42" y1="224" x2="318" y2="206" stroke="#36C777" stroke-width="4" stroke-dasharray="10 5" />
    </g>
    <g id="s35-n1">
      <circle cx="180" cy="202" r="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3" />
      <polygon points="180,189 193,212 167,212" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linejoin="round" />
      <line x1="180" y1="196" x2="180" y2="205" stroke="#EFE9D9" stroke-width="2.5" stroke-linecap="round" />
      <circle cx="180" cy="209" r="1.5" fill="#EFE9D9" />
      <text x="180" y="242" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11.5" data-var-text="${k1}">1. VIRUS PHÁ HOẠI</text>
    </g>
    <g id="s35-n2">
      <circle cx="122" cy="296" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" />
      <text x="122" y="304" text-anchor="middle" fill="#0F0F0F" font-family="'JetBrains Mono', monospace" font-weight="800" font-size="22">₿</text>
      <text x="122" y="336" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11" data-var-text="${k2}">2. ĐÀO BITCOIN</text>
    </g>
    <g id="s35-n3">
      <circle cx="238" cy="296" r="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3" />
      <path d="M229 294 H247 V308 H229 Z" fill="#0F0F0F" />
      <path d="M233 294 V289 A5 5 0 0 1 243 289 V294" fill="none" stroke="#0F0F0F" stroke-width="3" />
      <text x="238" y="336" text-anchor="middle" fill="#F06CA8" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11" data-var-text="${k3}">3. CHIẾM MÁY</text>
    </g>
    <g transform="translate(148,448) rotate(-2)">
      <g id="s35-warn">
        <rect x="-118" y="-26" width="236" height="52" rx="14" fill="#0F0F0F" stroke="#F5C518" stroke-width="3.5" />
        <text x="0" y="-4" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13" data-var-text="${kW}">✕ KHÔNG TẢI &amp; CHẠY</text>
        <text x="0" y="14" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="9.5">BẢO VỆ NGÂN HÀNG · VÍ ĐIỆN TỬ</text>
      </g>
    </g>
  `;
  const js = `
    popIn('#s35-xray', 0.20, { scale: 0.94 }, { scale: 1 }, 0.42);
    tl.fromTo(q('#s35-beam'), { y: -70 }, { y: 40, duration: 2.2, ease: 'power1.inOut' }, 3.40);
    popIn('#s35-n1', 4.80, { scale: 0.45 }, { scale: 1 }, 0.36, 'back.out(2)');
    popIn('#s35-n2', 6.10, { scale: 0.45 }, { scale: 1 }, 0.36, 'back.out(2)');
    popIn('#s35-n3', 8.40, { scale: 0.45 }, { scale: 1 }, 0.36, 'back.out(2)');
    popIn('#s35-warn', 11.40, { y: 20, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.7)');
  `;
  return buildSvgScene(35, "X-Ray File Cài Đặt Lậu (A6)", dur, svg, js);
});

// #36 (09:04.26 - 09:25.26): Bespoke SVG — Comic Chat Thread with Avatars & Tailed Speech Bubbles (B2a)
SCENE_BUILDERS.push((dur) => {
  const kQ1a = regVar("s36_q1a", "Cảnh 36 — Câu 1a", "CÓ ÉP ROCKSTAR RA");
  const kQ1b = regVar("s36_q1b", "Cảnh 36 — Câu 1b", "PC ĐẦU 2027 KHÔNG?");
  const kQ2a = regVar("s36_q2a", "Cảnh 36 — Câu 2a", "CÓ DÁM CHƠI THỬ");
  const kQ2b = regVar("s36_q2b", "Cảnh 36 — Câu 2b", "BẢN SHARE TRÊN MẠNG?");
  const kCta = regVar("s36_cta", "Cảnh 36 — Comment", "COMMENT Ý KIẾN ↓");
  const svg = `
    <g id="s36-q1">
      <circle cx="52" cy="146" r="24" fill="#136636" stroke="#0F0F0F" stroke-width="4" />
      <circle cx="52" cy="139" r="7" fill="#F5C518" />
      <path d="M40 160 A14 10 0 0 1 64 160" fill="#F5C518" />
      <path d="M102 98 H312 Q328 98 328 114 V178 Q328 194 312 194 H102 Q86 194 86 178 V158 L70 148 L86 138 V114 Q86 98 102 98 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" />
      <text x="207" y="138" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kQ1a}">CÓ ÉP ROCKSTAR RA</text>
      <text x="207" y="164" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kQ1b}">PC ĐẦU 2027 KHÔNG?</text>
    </g>
    <g id="s36-q2">
      <circle cx="308" cy="288" r="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4" />
      <circle cx="308" cy="281" r="7" fill="#EFE9D9" />
      <path d="M296 302 A14 10 0 0 1 320 302" fill="#EFE9D9" />
      <path d="M48 240 H258 Q274 240 274 256 V280 L290 290 L274 300 V320 Q274 336 258 336 H48 Q32 336 32 320 V256 Q32 240 48 240 Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5" />
      <text x="153" y="280" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kQ2a}">CÓ DÁM CHƠI THỬ</text>
      <text x="153" y="306" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14.5" data-var-text="${kQ2b}">BẢN SHARE TRÊN MẠNG?</text>
    </g>
    <g id="s36-cta">
      <rect x="32" y="394" width="224" height="52" rx="26" fill="#136636" stroke="#0F0F0F" stroke-width="4.5" />
      <path d="M56 411 H76 V425 H65 L59 431 V425 H56 Z" fill="#F5C518" />
      <text x="158" y="425" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="13.5" data-var-text="${kCta}">COMMENT Ý KIẾN ↓</text>
    </g>
  `;
  const js = `
    popIn('#s36-q1', 1.10, { x: -24, scale: 0.92 }, { x: 0, scale: 1 }, 0.44, 'back.out(1.6)');
    popIn('#s36-q2', 10.60, { x: 24, scale: 0.92 }, { x: 0, scale: 1 }, 0.44, 'back.out(1.6)');
    popIn('#s36-cta', 17.20, { y: 18, scale: 0.9 }, { y: 0, scale: 1 }, 0.40, 'back.out(1.7)');
  `;
  return buildSvgScene(36, "Câu Hỏi Thảo Luận Cộng Đồng", dur, svg, js);
});

// #37 (09:25.26 - 09:32.62): Bespoke SVG — Green Closing Plate with Bell CTA (B2b)
SCENE_BUILDERS.push((dur) => {
  const kThanks = regVar("s37_k", "Cảnh 37 — Cảm ơn", "CẢM ƠN ĐÃ XEM");
  const kSub = regVar("s37_sub", "Cảnh 37 — Đăng ký", "ĐĂNG KÝ KÊNH");
  const kBye = regVar("s37_yr", "Cảnh 37 — Hẹn gặp", "HẸN GẶP LẠI VIDEO SAU!");
  const svg = `
    <path id="s37-corners" d="M32 104 V72 H64 M296 72 H328 V104 M32 454 V486 H64" fill="none" stroke="#F5C518" stroke-width="4" />
    <g transform="translate(248,126) rotate(-6)">
      <g id="s37-date">
        <rect x="-58" y="-22" width="116" height="44" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3.5" />
        <text x="0" y="6" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14">27/11/2026</text>
      </g>
    </g>
    <text id="s37-k" x="180" y="232" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26" data-var-text="${kThanks}">CẢM ƠN ĐÃ XEM</text>
    <g id="s37-sub">
      <rect x="44" y="274" width="272" height="66" rx="33" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" />
      <g transform="translate(93,307)">
        <g id="s37-bell">
          <path d="M-9 -7 A9 9 0 0 1 9 -7 V3 L13 8 H-13 L-9 3 Z" fill="#0F0F0F" />
          <circle cx="0" cy="11" r="2.5" fill="#0F0F0F" />
        </g>
      </g>
      <text x="196" y="314" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="20" data-var-text="${kSub}">ĐĂNG KÝ KÊNH</text>
    </g>
    <g id="s37-bye">
      <rect x="44" y="380" width="234" height="48" rx="14" fill="none" stroke="#EFE9D9" stroke-width="3.5" />
      <text x="161" y="409" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="14" data-var-text="${kBye}">HẸN GẶP LẠI VIDEO SAU!</text>
    </g>
  `;
  const js = `
    popIn('#s37-k', 0.25, { y: 18, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s37-sub', 2.20, { scale: 0.85, y: 16 }, { scale: 1, y: 0 }, 0.42, 'back.out(1.7)');
    tl.to(q('#s37-bell'), { rotation: 16, duration: 0.14, yoyo: true, repeat: 5, ease: 'power1.inOut' }, 2.60);
    popIn('#s37-date', 3.40, { scale: 1.35, rotation: 6 }, { scale: 1, rotation: 0 }, 0.36);
    popIn('#s37-bye', 4.30, { y: 16 }, { y: 0 }, 0.40);
  `;
  return buildSvgScene(37, "Closing Plate Cảm Ơn & Đăng Ký", dur, svg, js, true);
});

// Sanity-check all 37 scenes
if (SCENE_BUILDERS.length !== 37 || TIMELINE_META.length !== 37) {
  throw new Error(`Expected 37 scenes, got builders=${SCENE_BUILDERS.length}, meta=${TIMELINE_META.length}`);
}

for (let i = 0; i < TIMELINE_META.length; i++) {
  const [n, st, en, title] = TIMELINE_META[i];
  const dur = Number((en - st).toFixed(2));
  const numStr = String(n).padStart(2, "0");
  const outHtml = SCENE_BUILDERS[i](dur);
  fs.writeFileSync(path.join(COMP_DIR, `scene-${numStr}.html`), outHtml, "utf8");
}

// --- Build Single Dedicated Captions Sub-Composition (Simple, Legible, Zero Effects, TikTok Safe) ---
const cuesCompact = SUBTITLES.map((c) => [c.s, c.e, c.text]);
const CAPTIONS_HTML = `<!DOCTYPE html>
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
  @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@600;700;800&display=swap');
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
    line-height: 1.34;
    color: #FFFFFF;
    text-align: center;
    background: rgba(15, 15, 15, 0.86);
    padding: 12px 24px;
    border-radius: 16px;
    border: 2px solid rgba(255, 255, 255, 0.16);
    max-width: 840px;
    word-break: keep-all;
    overflow-wrap: break-word;
    -webkit-font-smoothing: antialiased;
    visibility: hidden;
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

  const CUES = ${JSON.stringify(cuesCompact)};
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
    t: ${TOTAL_DUR.toFixed(2)},
    duration: ${TOTAL_DUR.toFixed(2)},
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

fs.writeFileSync(path.join(COMP_DIR, "captions.html"), CAPTIONS_HTML, "utf8");

// --- Build Root index.html (1080x1920 @ 60fps) ---
const sceneClipsHtml = TIMELINE_META.map(([n, st, en, name]) => {
  const numStr = String(n).padStart(2, "0");
  const dur = (en - st).toFixed(2);
  return `  <div id="slot-scene-${numStr}" class="clip" data-Common-Name="${esc(name)}" data-composition-id="scene-${numStr}" data-composition-src="compositions/scene-${numStr}.html" data-start="${st.toFixed(2)}" data-duration="${dur}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`;
}).join("\n");

const varsJsonAttr = JSON.stringify(COMP_VARS).replace(/'/g, "&#39;");

const INDEX_HTML = `<!DOCTYPE html>
<html lang="vi" data-composition-variables='${varsJsonAttr}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>GTA 6 PC AI Port — Documentary 9:16 + Phụ Đề Tiếng Việt (1080x1920 @ 60fps)</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800;900&display=swap" rel="stylesheet" />
<link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@700;800&display=swap" rel="stylesheet" />
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1080px; height: 1920px; }
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneClipsHtml}
  <div id="slot-captions" class="clip" data-Common-Name="Phụ đề Tiếng Việt (TikTok Safe)" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="5" data-track-kind="captions" data-width="1080" data-height="1920" data-layout-allow-overlap style="z-index:50;pointer-events:none;"></div>
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voiceover Master (Giữ nguyên 100%)" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
${sfxAudioTags.join("\n")}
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

fs.writeFileSync(path.join(ROOT, "index.html"), INDEX_HTML, "utf8");

console.log(JSON.stringify({
  status: "ok",
  format: "1080x1920@60",
  scenes: SCENE_BUILDERS.length,
  subtitleCues: cuesCompact.length,
  variablesCount: COMP_VARS.length,
  sfxReused: sfxAudioTags.length,
}, null, 2));

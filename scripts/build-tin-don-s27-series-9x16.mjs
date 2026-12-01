import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/tin-don-s27-series-9x16");
const MASTER_INDEX = path.resolve("videos/tin-don-s27-series/index.html");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const STILLS_DIR = path.join(ROOT, "boards/stills");
const SUBTITLES_PATH = path.join(ROOT, "subtitles.json");
const FONTS_CSS_PATH = path.join(ROOT, "assets/fonts/fonts-subcomp.css");

fs.mkdirSync(COMP_DIR, { recursive: true });

// --- Verify Inputs ---
const VOICE_PATH = path.join(ROOT, "assets/voice-master-9x16.wav");
if (!fs.existsSync(VOICE_PATH)) throw new Error(`Missing voice-master-9x16.wav: ${VOICE_PATH}`);
if (!fs.existsSync(SUBTITLES_PATH)) throw new Error(`Missing subtitles.json: ${SUBTITLES_PATH}`);

const SUBTITLES = JSON.parse(fs.readFileSync(SUBTITLES_PATH, "utf8"));
const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
const STILLS_FILES = new Set(fs.readdirSync(STILLS_DIR));
const RAW_FONTS_CSS = fs.readFileSync(FONTS_CSS_PATH, "utf8");
const SUBCOMP_FONT_CSS = RAW_FONTS_CSS.replace(/url\('\.\//g, "url('../assets/fonts/");
const ROOT_FONT_CSS = RAW_FONTS_CSS.replace(/url\('\.\//g, "url('./assets/fonts/");

const TOTAL_DUR = 429.65;

// --- Remap SFX Audio Clips from 16:9 Master (Cut [45.25..65.30] and >= 447.40) ---
const masterIndexHtml = fs.readFileSync(MASTER_INDEX, "utf8");
const rawSfxTags = masterIndexHtml.match(/^  <audio id="sfx-beat-\d+"[\s\S]*?<\/audio>$/gm) || [];
const REMAPPED_SFX_TAGS = [];
let sfxCounter = 1;
for (const tag of rawSfxTags) {
  const startM = tag.match(/data-start="([^"]+)"/);
  const durM = tag.match(/data-duration="([^"]+)"/);
  const srcM = tag.match(/src="([^"]+)"/);
  const labelM = tag.match(/data-label="([^"]+)"/);
  const volM = tag.match(/data-volume="([^"]+)"/);
  if (!startM || !durM || !srcM) continue;
  const origStart = Number(startM[1]);
  const dur = Number(durM[1]);
  let newStart = null;
  if (origStart < 45.25) {
    newStart = origStart;
  } else if (origStart >= 65.30 && origStart < 447.40) {
    newStart = Number((origStart - 17.85).toFixed(2));
  }
  if (newStart === null || newStart + dur > TOTAL_DUR - 0.05) continue;
  const sfxId = `sfx-beat-${String(sfxCounter++).padStart(3, "0")}`;
  const lbl = labelM ? labelM[1] : "SFX";
  const vol = volM ? volM[1] : "0.16";
  REMAPPED_SFX_TAGS.push(
    `  <audio id="${sfxId}" class="clip" src="${srcM[1]}" data-Common-Name="${lbl}" data-start="${newStart.toFixed(2)}" data-duration="${dur.toFixed(2)}" data-track-index="2" data-volume="${vol}"></audio>`
  );
}

// --- Composition Variables ---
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

// --- Timeline Meta (26 Scenes covering 00:00.00 - 07:09.65 seamlessly) ---
const TIMELINE_META = [
  [1,  0.00,   8.80,   "01 — Đại Phẫu Galaxy S27 Series 2027"],
  [2,  8.80,   20.75,  "02 — Mở Rộng 4 Phiên Bản (+S27 Pro)"],
  [3,  20.75,  35.00,  "03 — Cân Đo: Mong Chờ vs Cắt Gọt"],
  [4,  35.00,  47.50,  "04 — Tổng Hợp Đa Nguồn & Không Tài Trợ"],
  [5,  47.50,  65.15,  "05 — Sự Ra Đời Galaxy S27 Pro"],
  [6,  65.15,  84.73,  "06 — Đối Thủ iPhone Pro & Khe Giữa S27+"],
  [7,  84.73,  97.75,  "07 — Bản Dựng 6,5 Inch vs 6,9 Inch"],
  [8,  97.75,  114.95, "08 — Phân Tầng Pro/Ultra vs S27/S27+"],
  [9,  114.95, 136.09, "09 — Cụm Đảo Camera Thanh Ngang"],
  [10, 136.09, 146.07, "10 — Tranh Luận Hai Phe & 3 Bài Toán"],
  [11, 146.07, 160.21, "11 — 3 Lợi Ích Không Gian, Cập Kênh & Qi2"],
  [12, 160.21, 174.77, "12 — Mặt Trước 6,9 Inch, S Pen & Privacy Display"],
  [13, 174.77, 191.65, "13 — Hãng TQ 6.000–7.000 vs Samsung 5.000 mAh"],
  [14, 191.65, 217.99, "14 — Chứng Nhận 3C: 5.700 / 5.240 mAh & Sạc 60W"],
  [15, 217.99, 235.59, "15 — Đọ Thời Lượng Pin Ngang iPhone 18 Pro Max"],
  [16, 235.59, 244.40, "16 — Giải Phẫu Chip: Snapdragon vs Exynos 2700"],
  [17, 244.40, 259.33, "17 — Samsung Foundry GAA & Exynos 2700"],
  [18, 259.33, 272.59, "18 — Nguồn Meeco: Độc Quyền Snapdragon 8 Elite Extreme"],
  [19, 272.59, 286.50, "19 — Nút Thắt Sản Lượng Samsung Foundry 2nm"],
  [20, 286.50, 302.29, "20 — Hai Tầng Phân Cấp Chip S27 Pro vs Ultra"],
  [21, 302.29, 321.63, "21 — Selfie 16 MP & S27 Pro Thừa Hưởng 200 MP"],
  [22, 321.63, 345.25, "22 — Phân Tách Tele 50 MP 5x vs 10 MP 3x"],
  [23, 345.25, 365.15, "23 — Chụp 1x Hằng Ngày vs Đu Concert Zoom Xa"],
  [24, 365.15, 396.05, "24 — Bảng Tổng Kết Thông Số S27 Pro vs Ultra"],
  [25, 396.05, 413.05, "25 — Giá Chip 2nm Tăng & Chốt S26 Ultra Ngay"],
  [26, 413.05, 429.65, "26 — Băng Chuyền Chờ Bộ Đôi S27 Pro & Ultra"],
];

// --- Shared 9:16 CSS (1080x1920, Zero Tech Labels, TikTok Safe Zone y <= 1320) ---
const BASE_CSS = `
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
    z-index: 1;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image:
      linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px);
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
  .cm-canvas.cm-outro .cm-corner { border-color: #EFE9D9; }
  .cm-corner.tl { top: 148px; left: 32px; border-width: 5px 0 0 5px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 148px; right: 32px; border-width: 5px 5px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { top: 1296px; left: 32px; border-width: 0 0 5px 5px; border-bottom-left-radius: 14px; }
  .cm-corner.br { top: 1296px; right: 32px; border-width: 0 5px 5px 0; border-bottom-right-radius: 14px; }

  /* Full-bleed 9:16 Cover Video */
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
    background: linear-gradient(180deg, rgba(15,15,15,0.44) 0%, rgba(15,15,15,0.0) 22%, rgba(15,15,15,0.0) 56%, rgba(15,15,15,0.56) 100%);
    pointer-events: none;
    z-index: 2;
  }

  /* Blurred Static Backdrop + ~95% Width Rounded Contain Window (1028x590 @ y=385..975) */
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
    left: 26px;
    width: 1028px;
    height: 590px;
    top: 385px;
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

  /* Minimal Safe-Zone Pills (Top: y=175..260, Bot: y=1115..1235; strictly above subtitles y=1365..1495 & left of TikTok right icons) */
  .v-top-pill {
    position: absolute;
    left: 52px;
    top: 175px;
    max-width: 850px;
    z-index: 6;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #F5C518;
    color: #0F0F0F;
    border: 5px solid #0F0F0F;
    border-radius: 999px;
    padding: 14px 28px;
    font-weight: 900;
    font-size: 32px;
    letter-spacing: 0.015em;
    box-shadow: 7px 7px 0 #0F0F0F;
    line-height: 1.16;
    text-transform: uppercase;
  }
  .v-top-pill.dark { background: #0F0F0F; color: #F5C518; }
  .v-top-pill.green { background: #136636; color: #EFE9D9; }
  .v-top-pill.orange { background: #E85A1F; color: #0F0F0F; }
  .v-top-pill.pink { background: #F06CA8; color: #0F0F0F; }
  .v-top-pill.cream { background: #EFE9D9; color: #0F0F0F; }

  .v-bot-pill {
    position: absolute;
    left: 52px;
    top: 1110px;
    max-width: 830px;
    z-index: 6;
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: #EFE9D9;
    color: #0F0F0F;
    border: 5px solid #0F0F0F;
    border-radius: 20px;
    padding: 15px 28px;
    font-weight: 900;
    font-size: 30px;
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

  /* Full Motion SVG Stage (Cleanly above subtitle box: y=275..1275) */
  .fm-stage {
    position: absolute;
    left: 50px;
    top: 275px;
    width: 980px;
    height: 1000px;
    z-index: 5;
  }
  .fm-svg {
    width: 100%;
    height: 100%;
    overflow: visible;
    display: block;
  }
  .t-bvp {
    font-family: 'Be Vietnam Pro', sans-serif;
    font-weight: 900;
  }
  .t-mono {
    font-family: 'JetBrains Mono', monospace;
    font-weight: 800;
  }
`;

// Reusable inline SVG Korea flag (Zero Emoji!)
const KR_FLAG_SVG = `<svg viewBox="0 0 60 40" width="42" height="28" style="border-radius:5px;border:2.5px solid #0F0F0F;flex-shrink:0;" aria-label="Korea Flag"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="8.5" fill="#DC2626"/><path d="M21.5 20 A8.5 8.5 0 0 0 38.5 20 A4.25 4.25 0 0 1 30 20 A4.25 4.25 0 0 0 21.5 20 Z" fill="#1D4ED8"/></svg>`;

// Scene wrapper with SAFE GSAP timeline helpers (gsap.set OUTSIDE tl — 0 StaticGuard warnings!)
function wrapScene(num, title, dur, bodyHtml, jsBody, rootClass = "") {
  const numStr = String(num).padStart(2, "0");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Scene ${numStr} — ${esc(title)}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${SUBCOMP_FONT_CSS}
${BASE_CSS}
</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1080" data-height="1920" data-fps="60" data-duration="${dur.toFixed(2)}">
  <div class="cm-canvas${rootClass ? " " + rootClass : ""}" data-layout-allow-overlap>
    ${rootClass === "cm-dark" ? "" : `<div class="cm-grid-bg" data-layout-allow-overlap></div>`}
    ${rootClass === "cm-dark" ? "" : `<div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div><div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>`}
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
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });

  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.18) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      gsap.set(el, { autoAlpha: 0 });
      tl.fromTo(el, { autoAlpha: 0, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };

  const drawStroke = (sel, t, dur = 0.65, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el || typeof el.getTotalLength !== 'function') return;
    const len = Math.ceil(el.getTotalLength()) + 4;
    if (t <= 0.18) {
      tl.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: dur, ease }, t);
    } else {
      gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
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

// Helper: Full-Bleed 9:16 Cover B-Roll (2 scenes: #05, #17)
function buildFullCoverScene(num, title, dur, brollFile, objPos, topSpec, botSpec) {
  const numStr = String(num).padStart(2, "0");
  if (!BROLL_FILES.has(brollFile)) throw new Error(`Missing broll: ${brollFile}`);
  const topKey = regVar(`s${numStr}_top`, `Cảnh ${numStr} — Nhãn trên`, topSpec.text);
  const botKey = regVar(`s${numStr}_bot`, `Cảnh ${numStr} — Nhãn dưới`, botSpec.text);
  const body = `
    <video id="vid_s${numStr}" class="clip v-full" data-layout-allow-overlap src="../assets/broll/${brollFile}" data-start="0" data-duration="${dur.toFixed(2)}" muted playsinline style="object-position:${objPos};"></video>
    <div class="v-vignette" data-layout-allow-overlap></div>
    <div id="s${numStr}-top" class="v-top-pill ${topSpec.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion>
      ${topSpec.prefixHtml || ""}<span data-var-text="${topKey}">${esc(topSpec.text)}</span>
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

// Helper: ~95% Rounded Window Contain B-Roll + Static Blurred Backdrop (13 scenes)
function buildContainScene(num, title, dur, brollFile, stillFile, topSpec, botSpec) {
  const numStr = String(num).padStart(2, "0");
  if (!BROLL_FILES.has(brollFile)) throw new Error(`Missing broll: ${brollFile}`);
  if (!STILLS_FILES.has(stillFile)) throw new Error(`Missing still: ${stillFile}`);
  const topKey = regVar(`s${numStr}_top`, `Cảnh ${numStr} — Nhãn trên`, topSpec.text);
  const botKey = regVar(`s${numStr}_bot`, `Cảnh ${numStr} — Nhãn dưới`, botSpec.text);
  const body = `
    <img class="v-blur-bg" src="../boards/stills/${stillFile}" alt="" data-layout-allow-overlap data-layout-allow-overflow />
    <div class="v-vignette" data-layout-allow-overlap></div>
    <div id="s${numStr}-win" class="v-big-win" data-layout-allow-overlap>
      <video id="vid_s${numStr}" class="clip" data-layout-allow-overlap src="../assets/broll/${brollFile}" data-start="0" data-duration="${dur.toFixed(2)}" muted playsinline></video>
    </div>
    <div id="s${numStr}-top" class="v-top-pill ${topSpec.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion>
      ${topSpec.prefixHtml || ""}<span data-var-text="${topKey}">${esc(topSpec.text)}</span>
    </div>
    <div id="s${numStr}-bot" class="v-bot-pill ${botSpec.cls || ""}" data-layout-allow-overlap data-layout-allow-occlusion>
      <span data-var-text="${botKey}">${esc(botSpec.text)}</span>
    </div>
  `;
  const js = `
    popIn('#s${numStr}-win', 0.05, { scale: 0.96, y: 12 }, { scale: 1, y: 0 }, 0.36, 'power2.out');
    popIn('#s${numStr}-top', ${topSpec.t.toFixed(2)}, { y: -18, scale: 0.94 }, { y: 0, scale: 1 }, 0.36, 'power2.out');
    popIn('#s${numStr}-bot', ${botSpec.t.toFixed(2)}, { y: 22, scale: 0.94 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.4)');
  `;
  return wrapScene(num, title, dur, body, js, "cm-dark");
}

// --- Build All 26 Scenes ---
const SCENE_BUILDERS = [];

// 01: Full Motion #1 — Surgical Blueprint & Drip Dropper (00:00.00 - 00:08.80, dur 8.80)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s01_top", "Cảnh 01 — Nhãn trên", "ĐẦU NĂM 2027");
  const kDrip = regVar("s01_drip", "Cảnh 01 — Nhỏ giọt", "+5% NHỎ GIỌT");
  const kMain = regVar("s01_title", "Cảnh 01 — Tiêu đề chính", "ĐẠI PHẪU");
  const body = `
    <div id="s01-top" class="v-top-pill" data-layout-allow-overlap><span data-var-text="${kTop}">ĐẦU NĂM 2027</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s01-drip-card">
          <rect x="40" y="20" width="900" height="270" rx="34" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="85" y="54" width="142" height="202" rx="20" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="122" cy="92" r="11" fill="#0F0F0F"/><circle cx="122" cy="124" r="11" fill="#0F0F0F"/><circle cx="122" cy="156" r="11" fill="#0F0F0F"/>
          <g id="s01-pipette" transform="translate(310,44) rotate(26)">
            <rect x="0" y="0" width="54" height="34" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
            <rect x="10" y="34" width="34" height="80" rx="8" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5"/>
            <polygon points="16,114 38,114 27,142" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          </g>
          <path id="s01-drop" d="M254 190 C254 190 236 222 254 234 C272 222 254 190 254 190 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
          <text x="395" y="120" class="t-bvp" font-size="34" fill="#0F0F0F">NHIỀU THẾ HỆ TRƯỚC</text>
          <rect x="395" y="148" width="490" height="84" rx="20" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <text x="640" y="202" text-anchor="middle" class="t-bvp" font-size="36" fill="#8F2900" data-var-text="${kDrip}">+5% NHỎ GIỌT</text>
        </g>

        <polygon id="s01-arrow" points="490,362 454,316 474,316 474,296 506,296 506,316 526,316" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>

        <g id="s01-blueprint">
          <rect x="40" y="388" width="900" height="574" rx="40" fill="#E85A1F" transform="translate(14,14)"/>
          <rect x="40" y="388" width="900" height="574" rx="40" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
          <g stroke="rgba(239,233,217,0.18)" stroke-width="2">
            <line x1="40" y1="502" x2="940" y2="502"/><line x1="40" y1="616" x2="940" y2="616"/><line x1="40" y1="730" x2="940" y2="730"/><line x1="40" y1="844" x2="940" y2="844"/>
            <line x1="220" y1="388" x2="220" y2="962"/><line x1="400" y1="388" x2="400" y2="962"/><line x1="580" y1="388" x2="580" y2="962"/><line x1="760" y1="388" x2="760" y2="962"/>
          </g>
          <rect x="108" y="454" width="290" height="444" rx="34" fill="none" stroke="#EFE9D9" stroke-width="6" stroke-dasharray="14 10"/>
          <rect x="136" y="486" width="234" height="114" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <circle cx="186" cy="543" r="24" fill="#0F0F0F"/><circle cx="252" cy="543" r="24" fill="#0F0F0F"/>
          <circle cx="322" cy="520" r="14" fill="#0F0F0F"/><circle cx="322" cy="566" r="11" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
          <path id="s01-caliper" d="M446 488 H886" stroke="#EFE9D9" stroke-width="5"/>
          <circle cx="446" cy="488" r="9" fill="#F5C518"/><circle cx="886" cy="488" r="9" fill="#F5C518"/>
          <text x="666" y="590" text-anchor="middle" class="t-bvp" font-size="60" fill="#F5C518" data-var-text="${kMain}">ĐẠI PHẪU</text>
          <text x="666" y="662" text-anchor="middle" class="t-bvp" font-size="52" fill="#EFE9D9">GALAXY S27</text>
          <text x="666" y="726" text-anchor="middle" class="t-bvp" font-size="34" fill="#FFE373">LỚN NHẤT NHIỀU NĂM</text>
          <g id="s01-stamp">
            <rect x="478" y="778" width="376" height="96" rx="48" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
            <text x="666" y="839" text-anchor="middle" class="t-bvp" font-size="38" fill="#0F0F0F">ĐẦU NĂM 2027</text>
          </g>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s01-top', 0.05, { y: -16 }, { y: 0 }, 0.32, 'power2.out');
    popIn('#s01-drip-card', 0.10, { scale: 0.94 }, { scale: 1 }, 0.40, 'back.out(1.4)');
    tl.to('#s01-drop', { y: 18, duration: 0.7, repeat: 2, yoyo: true, ease: 'power1.inOut' }, 0.6);
    popIn('#s01-arrow', 2.40, { y: -16, scale: 0.8 }, { y: 0, scale: 1 }, 0.30, 'back.out(1.5)');
    popIn('#s01-blueprint', 2.65, { y: 28, scale: 0.93 }, { y: 0, scale: 1 }, 0.50, 'back.out(1.3)');
    drawStroke('#s01-caliper', 3.40, 0.55);
    popIn('#s01-stamp', 6.80, { scale: 0.78 }, { scale: 1 }, 0.40, 'back.out(1.7)');
  `;
  return wrapScene(1, "Đại Phẫu Galaxy S27 Series 2027", dur, body, js);
});

// 02: B-Roll CONTAIN — 4 Models Lineup (00:08.80 - 00:20.75, dur 11.95)
SCENE_BUILDERS.push((dur) => buildContainScene(
  2, "Mở Rộng 4 Phiên Bản (+S27 Pro)", dur, "shot-02.mp4", "broll-shot-02.jpg",
  { text: "4 PHIÊN BẢN (+S27 PRO)", cls: "", t: 2.80 },
  { text: "PHÁ MỐC 5.000 mAh • SẠC 60W", cls: "", t: 6.60 }
));

// 03: Full Motion #2 — Mechanical Balance Scale (00:20.75 - 00:35.00, dur 14.25)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s03_top", "Cảnh 03 — Nhãn trên", "MONG CHỜ HAY CẮT GỌT?");
  const kLt = regVar("s03_lt", "Cảnh 03 — Đĩa trái", "ĐÁNG MONG CHỜ");
  const kRt = regVar("s03_rt", "Cảnh 03 — Đĩa phải", "ĐIỂM CẮT GỌT");
  const kBot = regVar("s03_bot", "Cảnh 03 — Thanh đáy", "TỔNG HỢP TIN MỚI NHẤT");
  const body = `
    <div id="s03-top" class="v-top-pill orange" data-layout-allow-overlap><span data-var-text="${kTop}">MONG CHỜ HAY CẮT GỌT?</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s03-head">
          <rect x="90" y="24" width="800" height="106" rx="53" fill="#0F0F0F"/>
          <text x="490" y="92" text-anchor="middle" class="t-bvp" font-size="40" fill="#F5C518">S27 PRO &amp; S27 ULTRA</text>
        </g>
        <rect x="330" y="756" width="320" height="58" rx="24" fill="#0F0F0F"/>
        <polygon points="490,340 448,760 532,760" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="8" stroke-linejoin="round"/>
        <g id="s03-beam">
          <rect x="118" y="322" width="744" height="38" rx="19" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
          <circle cx="490" cy="341" r="32" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
          <circle cx="158" cy="341" r="15" fill="#0F0F0F"/>
          <circle cx="822" cy="341" r="15" fill="#0F0F0F"/>
        </g>
        <g id="s03-left">
          <line x1="170" y1="372" x2="96" y2="544" stroke="#0F0F0F" stroke-width="7"/>
          <line x1="170" y1="372" x2="314" y2="544" stroke="#0F0F0F" stroke-width="7"/>
          <rect x="44" y="538" width="366" height="186" rx="34" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
          <circle cx="227" cy="598" r="32" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M212 598 L223 610 L244 587" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
          <text x="227" y="684" text-anchor="middle" class="t-bvp" font-size="34" fill="#EFE9D9" data-var-text="${kLt}">ĐÁNG MONG CHỜ</text>
        </g>
        <g id="s03-right">
          <line x1="810" y1="316" x2="670" y2="492" stroke="#0F0F0F" stroke-width="7"/>
          <line x1="810" y1="316" x2="914" y2="492" stroke="#0F0F0F" stroke-width="7"/>
          <rect x="570" y="486" width="366" height="186" rx="34" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
          <circle cx="753" cy="546" r="32" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M741 534 L765 558 M765 534 L741 558" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
          <text x="753" y="632" text-anchor="middle" class="t-bvp" font-size="34" fill="#0F0F0F" data-var-text="${kRt}">ĐIỂM CẮT GỌT</text>
        </g>
        <g id="s03-bot">
          <rect x="86" y="852" width="808" height="106" rx="28" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="7"/>
          <text x="490" y="920" text-anchor="middle" class="t-bvp" font-size="34" fill="#0F0F0F" data-var-text="${kBot}">TỔNG HỢP TIN MỚI NHẤT</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s03-top', 0.05, { y: -16 }, { y: 0 }, 0.34, 'power2.out');
    popIn('#s03-head', 0.12, { scale: 0.94 }, { scale: 1 }, 0.36, 'back.out(1.4)');
    popIn('#s03-left', 2.40, { y: -24, scale: 0.92 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    tl.fromTo('#s03-beam', { rotation: 0, svgOrigin: '490 341' }, { rotation: -7, duration: 0.6, ease: 'power2.out' }, 2.45);
    popIn('#s03-right', 4.90, { y: -24, scale: 0.92 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    tl.to('#s03-beam', { rotation: -4, duration: 0.6, ease: 'elastic.out(1, 0.5)' }, 5.00);
    popIn('#s03-bot', 8.20, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.40, 'back.out(1.4)');
  `;
  return wrapScene(3, "Cân Đo: Mong Chờ vs Cắt Gọt", dur, body, js);
});

// 04: Full Motion #3 — Fanned Source Receipts & Rotated Stamp (00:35.00 - 00:47.50, dur 12.50)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s04_top", "Cảnh 04 — Nhãn trên", "CÔNG BỐ NGUỒN TỔNG HỢP");
  const kCmt = regVar("s04_cmt", "Cảnh 04 — Lời mời", "ĐÍNH CHÍNH BÊN DƯỚI");
  const kStp = regVar("s04_stamp", "Cảnh 04 — Dấu mộc", "KHÔNG NHÀ TÀI TRỢ");
  const body = `
    <div id="s04-top" class="v-top-pill pink" data-layout-allow-overlap><span data-var-text="${kTop}">CÔNG BỐ NGUỒN TỔNG HỢP</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s04-b1" transform="translate(490,340) rotate(-9)">
          <rect x="-320" y="-235" width="640" height="470" rx="36" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="7"/>
        </g>
        <g id="s04-b2" transform="translate(490,340) rotate(7)">
          <rect x="-320" y="-235" width="640" height="470" rx="36" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        </g>
        <g id="s04-card">
          <rect x="132" y="84" width="716" height="496" rx="40" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <rect x="352" y="48" width="276" height="58" rx="29" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <text x="490" y="89" text-anchor="middle" class="t-bvp" font-size="28" fill="#0F0F0F">ĐA NGUỒN</text>
          <text x="490" y="196" text-anchor="middle" class="t-bvp" font-size="44" fill="#0F0F0F">TỔNG HỢP RÒ RỈ</text>
          <rect x="192" y="232" width="596" height="72" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="490" y="280" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">SammyGuru • Tom's Guide</text>
          <rect x="192" y="324" width="596" height="72" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="490" y="372" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">Notebookcheck • 3C • Meeco</text>
          <rect id="s04-cmt-box" x="192" y="424" width="596" height="94" rx="24" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <text x="490" y="484" text-anchor="middle" class="t-bvp" font-size="32" fill="#EFE9D9" data-var-text="${kCmt}">ĐÍNH CHÍNH BÊN DƯỚI</text>
        </g>
        <g id="s04-stamp" transform="translate(490,775) rotate(-7)">
          <rect x="-370" y="-96" width="740" height="192" rx="34" fill="#0F0F0F" transform="translate(14,14)"/>
          <rect x="-370" y="-96" width="740" height="192" rx="34" fill="#E85A1F" stroke="#0F0F0F" stroke-width="9"/>
          <rect x="-348" y="-74" width="696" height="148" rx="22" fill="none" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="14 9"/>
          <text x="0" y="18" text-anchor="middle" class="t-bvp" font-size="52" fill="#0F0F0F" data-var-text="${kStp}">KHÔNG NHÀ TÀI TRỢ</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s04-top', 0.05, { y: -16 }, { y: 0 }, 0.32, 'power2.out');
    popIn('#s04-b1', 0.25, { scale: 0.9 }, { scale: 1 }, 0.40, 'back.out(1.4)');
    popIn('#s04-b2', 0.45, { scale: 0.9 }, { scale: 1 }, 0.40, 'back.out(1.4)');
    popIn('#s04-card', 0.12, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.40, 'back.out(1.4)');
    popIn('#s04-cmt-box', 4.80, { scale: 0.92 }, { scale: 1 }, 0.38, 'back.out(1.5)');
    popIn('#s04-stamp', 7.60, { scale: 1.25 }, { scale: 1 }, 0.38, 'back.out(1.6)');
  `;
  return wrapScene(4, "Tổng Hợp Đa Nguồn & Không Tài Trợ", dur, body, js);
});

// 05: B-Roll COVER Full 9:16 — Hands-on S27 Ultra & S27 Pro (00:47.50 - 01:05.15, dur 17.65)
SCENE_BUILDERS.push((dur) => buildFullCoverScene(
  5, "Sự Ra Đời Galaxy S27 Pro", dur, "shot-06.mp4", "50% 45%",
  { text: "RA ĐỜI GALAXY S27 PRO", cls: "", t: 1.80 },
  { text: "ULTRA CŨ: TO • NẶNG • CẤN TAY", cls: "orange", t: 11.20 }
));

// 06: B-Roll CONTAIN — S27 Pro vs iPhone Pro & 4-model lineup (01:05.15 - 01:24.73, dur 19.58)
SCENE_BUILDERS.push((dur) => buildContainScene(
  6, "Đối Thủ iPhone Pro & Khe Giữa S27+", dur, "shot-07.mp4", "broll-shot-07.jpg",
  { text: "ĐỐI THỦ: iPHONE PRO", cls: "pink", t: 9.20 },
  { text: "S27 • S27+ • S27 PRO • ULTRA", cls: "", t: 13.80 }
));

// 07: B-Roll CONTAIN — Side-by-side 6.5" vs 6.9" (01:24.73 - 01:37.75, dur 13.02)
SCENE_BUILDERS.push((dur) => buildContainScene(
  7, "Bản Dựng 6,5 Inch vs 6,9 Inch", dur, "shot-08.mp4", "broll-shot-08.jpg",
  { text: "S27 PRO: 6,5\" VỪA TAY", cls: "green", t: 4.50 },
  { text: "S27 ULTRA: 6,9\" KHỔNG LỒ", cls: "yellow", t: 9.20 }
));

// 08: Full Motion #4 — Stepped Elevation Podium & Rift Chasm + Notebookcheck (01:37.75 - 01:54.95, dur 17.20)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s08_top", "Cảnh 08 — Nhãn trên", "PHÂN TẦNG RÕ RỆT");
  const kQuote = regVar("s08_q", "Cảnh 08 — Trích dẫn", "\"Tin vui Pro & Ultra — Tin buồn S27 & S27+\"");
  const kGap = regVar("s08_gap", "Cảnh 08 — Vực phân cách", "KHOẢNG CÁCH RỘNG HƠN");
  const body = `
    <div id="s08-top" class="v-top-pill" data-layout-allow-overlap><span data-var-text="${kTop}">PHÂN TẦNG RÕ RỆT</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s08-news">
          <rect x="44" y="20" width="892" height="176" rx="30" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="7"/>
          <rect x="82" y="46" width="388" height="56" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="276" y="85" text-anchor="middle" class="t-bvp" font-size="28" fill="#0F0F0F">NOTEBOOKCHECK</text>
          <rect x="492" y="46" width="406" height="56" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="695" y="85" text-anchor="middle" class="t-bvp" font-size="28" fill="#0F0F0F">ANDROID CENTRAL</text>
          <text x="490" y="156" text-anchor="middle" class="t-bvp" font-size="30" fill="#0F0F0F" data-var-text="${kQuote}">"Tin vui Pro &amp; Ultra — Tin buồn S27 &amp; S27+"</text>
        </g>

        <g id="s08-hi">
          <rect x="530" y="274" width="398" height="656" rx="34" fill="#E85A1F" transform="translate(12,12)"/>
          <rect x="530" y="274" width="398" height="656" rx="34" fill="#136636" stroke="#0F0F0F" stroke-width="8"/>
          <rect x="564" y="310" width="330" height="110" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5.5"/>
          <text x="729" y="382" text-anchor="middle" class="t-bvp" font-size="38" fill="#0F0F0F">TIN VUI</text>
          <text x="729" y="514" text-anchor="middle" class="t-bvp" font-size="48" fill="#EFE9D9">S27 PRO</text>
          <text x="729" y="576" text-anchor="middle" class="t-bvp" font-size="48" fill="#EFE9D9">&amp; ULTRA</text>
          <text x="729" y="680" text-anchor="middle" class="t-bvp" font-size="32" fill="#FFE373">DỒN PHẦN CỨNG</text>
          <text x="729" y="726" text-anchor="middle" class="t-bvp" font-size="32" fill="#FFE373">XỊN NHẤT 2027</text>
        </g>

        <g id="s08-lo">
          <rect x="48" y="670" width="386" height="260" rx="34" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="8"/>
          <text x="241" y="750" text-anchor="middle" class="t-bvp" font-size="34" fill="#8F2900">TIN BUỒN</text>
          <text x="241" y="818" text-anchor="middle" class="t-bvp" font-size="44" fill="#0F0F0F">S27 &amp; S27+</text>
          <text x="241" y="876" text-anchor="middle" class="t-bvp" font-size="30" fill="#2A2A2A">BẢN TIÊU CHUẨN</text>
        </g>

        <g id="s08-gap">
          <line id="s08-line" x1="484" y1="296" x2="484" y2="668" stroke="#E85A1F" stroke-width="10" stroke-dasharray="14 10"/>
          <polygon points="484,274 464,314 504,314" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <polygon points="484,686 464,646 504,646" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="48" y="428" width="404" height="122" rx="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6.5"/>
          <text x="250" y="482" text-anchor="middle" class="t-bvp" font-size="30" fill="#0F0F0F" data-var-text="${kGap}">KHOẢNG CÁCH</text>
          <text x="250" y="524" text-anchor="middle" class="t-bvp" font-size="30" fill="#0F0F0F">RỘNG HƠN BAO GIỜ</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s08-top', 0.05, { y: -16 }, { y: 0 }, 0.32, 'power2.out');
    popIn('#s08-hi', 0.45, { y: 60, scale: 0.92 }, { y: 0, scale: 1 }, 0.50, 'back.out(1.4)');
    popIn('#s08-lo', 2.40, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.44, 'power2.out');
    popIn('#s08-news', 4.60, { y: -22, scale: 0.94 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.4)');
    popIn('#s08-gap', 11.40, { scale: 0.85 }, { scale: 1 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene(8, "Phân Tầng Pro/Ultra vs S27/S27+", dur, body, js);
});

// 09: B-Roll CONTAIN — Horizontal Camera Bar (01:54.95 - 02:16.09, dur 21.14)
SCENE_BUILDERS.push((dur) => buildContainScene(
  9, "Cụm Đảo Camera Thanh Ngang", dur, "shot-10.mp4", "broll-shot-10.jpg",
  { text: "ĐẢO CAMERA THANH NGANG", cls: "", t: 11.80 },
  { text: "TIN TỪ MINT & SAMMOBILE", cls: "", t: 15.20 }
));

// 10: Full Motion #5 — Split Chat Debate Thread (02:16.09 - 02:26.07, dur 9.98)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s10_top", "Cảnh 10 — Nhãn trên", "TRANH LUẬN KHEN CHÊ");
  const kPro = regVar("s10_pro", "Cảnh 10 — Phe khen", "Mới mẻ, gọn gàng hơn");
  const kCon = regVar("s10_con", "Cảnh 10 — Phe chê", "Hơi thô, mất chất cũ");
  const kCore = regVar("s10_core", "Cảnh 10 — Chốt", "3 BÀI TOÁN KỸ THUẬT");
  const body = `
    <div id="s10-top" class="v-top-pill pink" data-layout-allow-overlap><span data-var-text="${kTop}">TRANH LUẬN KHEN CHÊ</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <rect x="44" y="22" width="892" height="686" rx="44" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
        <rect x="44" y="22" width="892" height="106" rx="38" fill="#0F0F0F"/>
        <text x="490" y="90" text-anchor="middle" class="t-bvp" font-size="38" fill="#F5C518">CỘNG ĐỒNG CHIA 2 PHE</text>

        <g id="s10-pro">
          <rect x="88" y="172" width="610" height="162" rx="34" fill="#136636" stroke="#0F0F0F" stroke-width="6.5"/>
          <text x="130" y="232" class="t-bvp" font-size="32" fill="#FFE373">PHE KHEN</text>
          <text x="130" y="288" class="t-bvp" font-size="36" fill="#EFE9D9" data-var-text="${kPro}">Mới mẻ, gọn gàng hơn</text>
        </g>

        <g id="s10-con">
          <rect x="282" y="366" width="610" height="162" rx="34" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6.5"/>
          <text x="324" y="426" class="t-bvp" font-size="32" fill="#0F0F0F">PHE CHÊ</text>
          <text x="324" y="482" class="t-bvp" font-size="36" fill="#0F0F0F" data-var-text="${kCon}">Hơi thô, mất chất cũ</text>
        </g>

        <g id="s10-mid">
          <rect x="130" y="564" width="720" height="98" rx="49" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5.5"/>
          <text x="490" y="626" text-anchor="middle" class="t-bvp" font-size="33" fill="#0F0F0F">GIỚI PHÂN TÍCH GIẢI THÍCH</text>
        </g>

        <g id="s10-core">
          <rect x="44" y="748" width="892" height="214" rx="38" fill="#E85A1F" transform="translate(12,12)"/>
          <rect x="44" y="748" width="892" height="214" rx="38" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
          <text x="490" y="832" text-anchor="middle" class="t-bvp" font-size="42" fill="#0F0F0F">GIẢI QUYẾT TRIỆT ĐỂ</text>
          <text x="490" y="904" text-anchor="middle" class="t-bvp" font-size="50" fill="#8F2900" data-var-text="${kCore}">3 BÀI TOÁN KỸ THUẬT</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s10-top', 0.05, { y: -16 }, { y: 0 }, 0.32, 'power2.out');
    popIn('#s10-pro', 1.25, { x: -30, scale: 0.94 }, { x: 0, scale: 1 }, 0.38, 'back.out(1.5)');
    popIn('#s10-con', 2.65, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.38, 'back.out(1.5)');
    popIn('#s10-mid', 4.60, { y: 14, scale: 0.94 }, { y: 0, scale: 1 }, 0.36, 'power2.out');
    popIn('#s10-core', 7.30, { y: 24, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
  `;
  return wrapScene(10, "Tranh Luận Hai Phe & 3 Bài Toán", dur, body, js);
});

// 11: B-Roll CONTAIN — Desk Wobble & Qi2 Magnets (02:26.07 - 02:40.21, dur 14.14)
SCENE_BUILDERS.push((dur) => buildContainScene(
  11, "3 Lợi Ích Không Gian, Cập Kênh & Qi2", dur, "shot-12.mp4", "broll-shot-12.jpg",
  { text: "TĂNG KHÔNG GIAN • BỚT CẬP KÊNH", cls: "green", t: 0.50 },
  { text: "GẮN NAM CHÂM KHÔNG CẤN", cls: "yellow", t: 8.60 }
));

// 12: B-Roll CONTAIN — S27 Ultra 6.9", S Pen & Privacy Display (02:40.21 - 02:54.77, dur 14.56) [Rule A2]
SCENE_BUILDERS.push((dur) => buildContainScene(
  12, "Mặt Trước 6,9 Inch, S Pen & Privacy Display", dur, "shot-13.mp4", "broll-shot-13.jpg",
  { text: "6,9\" SÁNG HƠN • BÚT S PEN", cls: "", t: 2.60 },
  { text: "PRIVACY DISPLAY NÂNG CẤP", cls: "", t: 8.80 }
));

// 13: B-Roll CONTAIN — 5700mAh / China 6000-7000 vs Samsung 5000 (02:54.77 - 03:11.65, dur 16.88)
SCENE_BUILDERS.push((dur) => buildContainScene(
  13, "Hãng TQ 6.000–7.000 vs Samsung 5.000 mAh", dur, "shot-14.mp4", "broll-shot-14.jpg",
  { text: "HÃNG TQ: 6.000–7.000 mAh", cls: "orange", t: 9.20 },
  { text: "SAMSUNG CŨ: 5.000 mAh • 45W", cls: "", t: 13.40 }
));

// 14: Full Motion #6 — Dual Cylindrical Batteries + 60W Gauge (03:11.65 - 03:37.99, dur 26.34) [Rule A1 = PA1 STRICT]
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s14_top", "Cảnh 14 — Nhãn trên", "MỞ KHÓA GIỚI HẠN NĂNG LƯỢNG");
  const kU = regVar("s14_u", "Cảnh 14 — Pin Ultra", "5.700");
  const kUR = regVar("s14_ur", "Cảnh 14 — Định mức Ultra", "ĐỊNH MỨC: 5.534");
  const kP = regVar("s14_p", "Cảnh 14 — Pin Pro", "5.240");
  const kPR = regVar("s14_pr", "Cảnh 14 — Định mức Pro", "ĐỊNH MỨC: 5.087");
  const kW = regVar("s14_w", "Cảnh 14 — Sạc nhanh", "60W");
  const body = `
    <div id="s14-top" class="v-top-pill green" data-layout-allow-overlap><span data-var-text="${kTop}">MỞ KHÓA GIỚI HẠN NĂNG LƯỢNG</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s14-cert">
          <rect x="115" y="16" width="750" height="84" rx="42" fill="#0F0F0F"/>
          <text x="490" y="71" text-anchor="middle" class="t-bvp" font-size="34" fill="#F5C518">CHỨNG NHẬN 3C • 11/2026</text>
        </g>

        <g id="s14-ult">
          <rect x="166" y="128" width="140" height="28" rx="12" fill="#0F0F0F"/>
          <rect x="52" y="152" width="368" height="422" rx="40" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <rect x="78" y="192" width="316" height="356" rx="28" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <text x="236" y="264" text-anchor="middle" class="t-bvp" font-size="34" fill="#FFE373">S27 ULTRA</text>
          <text x="236" y="352" text-anchor="middle" class="t-bvp" font-size="68" fill="#EFE9D9" data-var-text="${kU}">5.700</text>
          <text x="236" y="400" text-anchor="middle" class="t-bvp" font-size="32" fill="#EFE9D9">mAh</text>
          <rect x="94" y="446" width="284" height="62" rx="14" fill="#F5C518"/>
          <text x="236" y="489" text-anchor="middle" class="t-bvp" font-size="26" fill="#0F0F0F" data-var-text="${kUR}">ĐỊNH MỨC: 5.534</text>
        </g>

        <g id="s14-pro">
          <rect x="674" y="128" width="140" height="28" rx="12" fill="#0F0F0F"/>
          <rect x="560" y="152" width="368" height="422" rx="40" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <rect x="586" y="232" width="316" height="316" rx="28" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <text x="744" y="294" text-anchor="middle" class="t-bvp" font-size="34" fill="#0F0F0F">S27 PRO</text>
          <text x="744" y="376" text-anchor="middle" class="t-bvp" font-size="66" fill="#0F0F0F" data-var-text="${kP}">5.240</text>
          <text x="744" y="422" text-anchor="middle" class="t-bvp" font-size="32" fill="#0F0F0F">mAh</text>
          <rect x="602" y="454" width="284" height="62" rx="14" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="744" y="497" text-anchor="middle" class="t-bvp" font-size="26" fill="#0F0F0F" data-var-text="${kPR}">ĐỊNH MỨC: 5.087</text>
        </g>

        <g id="s14-gauge">
          <rect x="86" y="612" width="808" height="352" rx="44" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <path d="M236 854 A254 254 0 0 1 744 854" fill="none" stroke="#CFC6AE" stroke-width="52" stroke-linecap="round"/>
          <path id="s14-arc" d="M236 854 A254 254 0 0 1 722 764" fill="none" stroke="#E85A1F" stroke-width="52" stroke-linecap="round"/>
          <g id="s14-needle">
            <line x1="490" y1="854" x2="672" y2="736" stroke="#0F0F0F" stroke-width="14" stroke-linecap="round"/>
          </g>
          <circle cx="490" cy="854" r="24" fill="#0F0F0F"/>
          <text x="220" y="920" text-anchor="middle" class="t-bvp" font-size="30" fill="#2A2A2A">45W CŨ</text>
          <text x="490" y="790" text-anchor="middle" class="t-bvp" font-size="76" fill="#136636" data-var-text="${kW}">60W</text>
          <text x="760" y="920" text-anchor="middle" class="t-bvp" font-size="32" fill="#8F2900">SẠC NHANH</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s14-top', 0.05, { y: -16 }, { y: 0 }, 0.34, 'power2.out');
    popIn('#s14-cert', 0.14, { scale: 0.94 }, { scale: 1 }, 0.36, 'back.out(1.4)');
    popIn('#s14-ult', 6.80, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    popIn('#s14-pro', 14.50, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    popIn('#s14-gauge', 20.80, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.4)');
    drawStroke('#s14-arc', 21.30, 0.95);
    tl.fromTo('#s14-needle', { rotation: -75, svgOrigin: '490 854' }, { rotation: 0, duration: 0.95, ease: 'elastic.out(1, 0.55)' }, 21.30);
  `;
  return wrapScene(14, "Chứng Nhận 3C: 5.700 / 5.240 mAh & Sạc 60W", dur, body, js);
});

// 15: B-Roll CONTAIN — +700mAh + 2nm vs iPhone 18 Pro Max (03:37.99 - 03:55.59, dur 17.60) [Rule B2]
SCENE_BUILDERS.push((dur) => buildContainScene(
  15, "Đọ Thời Lượng Pin Ngang iPhone 18 Pro Max", dur, "shot-16.mp4", "broll-shot-16.jpg",
  { text: "+700 mAh • CHIP 2nm TIẾT KIỆM", cls: "", t: 4.50 },
  { text: "ĐỌ NGANG IPHONE 18 PRO MAX", cls: "pink", t: 13.80 }
));

// 16: Full Motion #7 — Isometric X-Ray Exploded Phone Layers (03:55.59 - 04:04.40, dur 8.81)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s16_top", "Cảnh 16 — Nhãn trên", "CUỘC CHIẾN CHIP XỬ LÝ");
  const kU = regVar("s16_u", "Cảnh 16 — Chip Ultra", "SNAPDRAGON");
  const kP = regVar("s16_p", "Cảnh 16 — Chip Pro", "EXYNOS 2700");
  const body = `
    <div id="s16-top" class="v-top-pill orange" data-layout-allow-overlap><span data-var-text="${kTop}">CUỘC CHIẾN CHIP XỬ LÝ</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <rect x="66" y="22" width="848" height="96" rx="48" fill="#0F0F0F"/>
        <text x="490" y="84" text-anchor="middle" class="t-bvp" font-size="38" fill="#F5C518">GIẢI PHẪU CHIP BÊN TRONG</text>

        <g id="s16-ult">
          <rect x="48" y="160" width="884" height="366" rx="40" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="8"/>
          <polygon points="88,284 244,218 362,284 206,350" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="6"/>
          <polygon points="88,354 244,288 362,354 206,420" fill="#0F0F0F"/>
          <polygon points="88,424 244,358 362,424 206,490" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="190" y="328" width="76" height="58" rx="10" fill="#F5C518" stroke="#EFE9D9" stroke-width="4"/>
          <text x="408" y="268" class="t-bvp" font-size="38" fill="#0F0F0F">GALAXY S27 ULTRA</text>
          <rect x="408" y="298" width="466" height="94" rx="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
          <text x="641" y="362" text-anchor="middle" class="t-bvp" font-size="40" fill="#0F0F0F" data-var-text="${kU}">SNAPDRAGON</text>
          <text x="408" y="454" class="t-bvp" font-size="32" fill="#8F2900">ĐỘC QUYỀN TOÀN CẦU</text>
        </g>

        <g id="s16-pro">
          <rect x="48" y="566" width="884" height="366" rx="40" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <polygon points="88,690 244,624 362,690 206,756" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="6"/>
          <polygon points="88,760 244,694 362,760 206,826" fill="#0F0F0F"/>
          <polygon points="88,830 244,764 362,830 206,896" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="190" y="734" width="76" height="58" rx="10" fill="#F06CA8" stroke="#EFE9D9" stroke-width="4"/>
          <text x="408" y="674" class="t-bvp" font-size="38" fill="#0F0F0F">GALAXY S27 PRO</text>
          <rect x="408" y="704" width="466" height="94" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
          <text x="641" y="768" text-anchor="middle" class="t-bvp" font-size="40" fill="#EFE9D9" data-var-text="${kP}">EXYNOS 2700</text>
          <text x="408" y="860" class="t-bvp" font-size="32" fill="#136636">CÂY NHÀ LÁ VƯỜN</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s16-top', 0.05, { y: -16 }, { y: 0 }, 0.32, 'power2.out');
    popIn('#s16-ult', 2.60, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    popIn('#s16-pro', 5.60, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.4)');
  `;
  return wrapScene(16, "Giải Phẫu Chip: Snapdragon vs Exynos 2700", dur, body, js);
});

// 17: B-Roll COVER Full 9:16 — 3D S27 Pro & Samsung Foundry GAA (04:04.40 - 04:19.33, dur 14.93)
SCENE_BUILDERS.push((dur) => buildFullCoverScene(
  17, "Samsung Foundry GAA & Exynos 2700", dur, "shot-18.mp4", "48% 50%",
  { text: "EXYNOS 2700 • SAMSUNG TỰ LÀM", cls: "green", t: 5.50 },
  { text: "HIỆU NĂNG CỰC KỲ ẤN TƯỢNG", cls: "yellow", t: 9.80 }
));

// 18: B-Roll CONTAIN — Meeco Report & Qualcomm Summit (04:19.33 - 04:32.59, dur 13.26) [Rule A3: Meeco Only]
SCENE_BUILDERS.push((dur) => buildContainScene(
  18, "Nguồn Meeco: Độc Quyền Snapdragon 8 Elite Extreme", dur, "shot-19.mp4", "broll-shot-19.jpg",
  { text: "MEECO (HÀN QUỐC) • 25–26/11", cls: "cream", prefixHtml: KR_FLAG_SVG, t: 1.50 },
  { text: "SNAPDRAGON 8 ELITE EXTREME 2nm", cls: "orange", t: 7.40 }
));

// 19: Full Motion #8 — Circular Wafer Pipe Manifold + Shut-Off Valve (04:32.59 - 04:46.50, dur 13.91)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s19_top", "Cảnh 19 — Nhãn trên", "NÚT THẮT SẢN LƯỢNG 2nm");
  const kFab = regVar("s19_fab", "Cảnh 19 — Nhà máy", "SAMSUNG FOUNDRY");
  const kBot = regVar("s19_bot", "Cảnh 19 — Kết luận", "CHƯA ĐỦ GÁNH DOANH SỐ ULTRA");
  const body = `
    <div id="s19-top" class="v-top-pill" data-layout-allow-overlap><span data-var-text="${kTop}">NÚT THẮT SẢN LƯỢNG 2nm</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s19-wafer">
          <circle cx="490" cy="176" r="144" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
          <g stroke="rgba(15,15,15,0.22)" stroke-width="3">
            <line x1="382" y1="126" x2="598" y2="126"/><line x1="356" y1="176" x2="624" y2="176"/><line x1="382" y1="226" x2="598" y2="226"/>
            <line x1="436" y1="54" x2="436" y2="298"/><line x1="490" y1="36" x2="490" y2="316"/><line x1="544" y1="54" x2="544" y2="298"/>
          </g>
          <rect x="190" y="120" width="600" height="112" rx="22" fill="#0F0F0F"/>
          <text x="490" y="170" text-anchor="middle" class="t-bvp" font-size="34" fill="#F5C518" data-var-text="${kFab}">SAMSUNG FOUNDRY</text>
          <text x="490" y="212" text-anchor="middle" class="t-bvp" font-size="28" fill="#EFE9D9">SẢN LƯỢNG EXYNOS 2700</text>
        </g>

        <path id="s19-p1" d="M380 320 V420 H148 V576" fill="none" stroke="#136636" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="s19-p2" d="M452 320 V576" fill="none" stroke="#136636" stroke-width="24" stroke-linecap="round"/>
        <path id="s19-p3" d="M530 320 V420 H662 V576" fill="none" stroke="#136636" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/>
        <path id="s19-p4" d="M598 320 V384 H844 V576" fill="none" stroke="#DC2626" stroke-width="24" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="22 14"/>

        <g id="s19-valve">
          <circle cx="844" cy="468" r="44" fill="#DC2626" stroke="#0F0F0F" stroke-width="7"/>
          <path d="M824 448 L864 488 M864 448 L824 488" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
        </g>

        <g id="s19-outs">
          <rect x="44" y="584" width="206" height="210" rx="30" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
          <text x="147" y="672" text-anchor="middle" class="t-bvp" font-size="38" fill="#EFE9D9">S27</text>
          <text x="147" y="742" text-anchor="middle" class="t-bvp" font-size="32" fill="#FFE373">ĐỦ</text>

          <rect x="276" y="584" width="206" height="210" rx="30" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
          <text x="379" y="672" text-anchor="middle" class="t-bvp" font-size="38" fill="#EFE9D9">S27+</text>
          <text x="379" y="742" text-anchor="middle" class="t-bvp" font-size="32" fill="#FFE373">ĐỦ</text>

          <rect x="508" y="584" width="212" height="210" rx="30" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
          <text x="614" y="672" text-anchor="middle" class="t-bvp" font-size="34" fill="#EFE9D9">S27 PRO</text>
          <text x="614" y="742" text-anchor="middle" class="t-bvp" font-size="32" fill="#FFE373">ĐỦ</text>

          <rect x="746" y="584" width="194" height="210" rx="30" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
          <text x="843" y="672" text-anchor="middle" class="t-bvp" font-size="34" fill="#0F0F0F">ULTRA</text>
          <text x="843" y="742" text-anchor="middle" class="t-bvp" font-size="30" fill="#0F0F0F">NGHẼN</text>
        </g>

        <g id="s19-bot">
          <rect x="44" y="840" width="896" height="114" rx="30" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="7.5"/>
          <text x="492" y="912" text-anchor="middle" class="t-bvp" font-size="35" fill="#8F2900" data-var-text="${kBot}">CHƯA ĐỦ GÁNH DOANH SỐ ULTRA</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s19-top', 0.05, { y: -16 }, { y: 0 }, 0.34, 'power2.out');
    popIn('#s19-wafer', 0.20, { scale: 0.90 }, { scale: 1 }, 0.44, 'back.out(1.4)');
    drawStroke('#s19-p1', 3.40, 0.70);
    drawStroke('#s19-p2', 3.60, 0.70);
    drawStroke('#s19-p3', 3.80, 0.70);
    popIn('#s19-outs', 4.60, { y: 20, scale: 0.95 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.3)');
    drawStroke('#s19-p4', 9.20, 0.70);
    popIn('#s19-valve', 9.80, { scale: 1.3 }, { scale: 1 }, 0.36, 'back.out(1.8)');
    popIn('#s19-bot', 10.60, { y: 20 }, { y: 0 }, 0.38, 'back.out(1.4)');
  `;
  return wrapScene(19, "Nút Thắt Sản Lượng Samsung Foundry 2nm", dur, body, js);
});

// 20: Full Motion #9 — Dual VS Tachometer Arena + Sforum (04:46.50 - 05:02.29, dur 15.79)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s20_top", "Cảnh 20 — Nhãn trên", "HAI TẦNG HIỆU NĂNG");
  const kPro = regVar("s20_pro", "Cảnh 20 — Nhánh Pro", "BẢN TIÊU CHUẨN");
  const kUlt = regVar("s20_ult", "Cảnh 20 — Nhánh Ultra", "LỰA CHỌN DUY NHẤT");
  const body = `
    <div id="s20-top" class="v-top-pill pink" data-layout-allow-overlap><span data-var-text="${kTop}">HAI TẦNG HIỆU NĂNG</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s20-src">
          <rect x="115" y="12" width="750" height="80" rx="40" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <text x="490" y="64" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">NGUỒN: SFORUM • PHÂN CẤP CHIP</text>
        </g>

        <g id="s20-pro">
          <rect x="52" y="124" width="876" height="352" rx="42" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <path d="M132 398 A142 142 0 0 1 416 398" fill="none" stroke="#CFC6AE" stroke-width="34" stroke-linecap="round"/>
          <path d="M132 398 A142 142 0 0 1 364 294" fill="none" stroke="#136636" stroke-width="34" stroke-linecap="round"/>
          <g id="s20-n1">
            <line x1="274" y1="398" x2="352" y2="306" stroke="#0F0F0F" stroke-width="10" stroke-linecap="round"/>
          </g>
          <circle cx="274" cy="398" r="16" fill="#0F0F0F"/>
          <text x="466" y="218" class="t-bvp" font-size="44" fill="#136636">S27 PRO</text>
          <text x="466" y="280" class="t-bvp" font-size="34" fill="#0F0F0F">Exynos 2700 hoặc</text>
          <text x="466" y="328" class="t-bvp" font-size="34" fill="#0F0F0F">SD 8 Elite Gen 6</text>
          <rect x="466" y="362" width="386" height="72" rx="18" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="659" y="410" text-anchor="middle" class="t-bvp" font-size="30" fill="#0F0F0F" data-var-text="${kPro}">BẢN TIÊU CHUẨN</text>
        </g>

        <g id="s20-vs">
          <circle cx="490" cy="518" r="56" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
          <text x="490" y="534" text-anchor="middle" class="t-bvp" font-size="42" fill="#0F0F0F">VS</text>
        </g>

        <g id="s20-ult">
          <rect x="52" y="564" width="876" height="392" rx="42" fill="#E85A1F" transform="translate(12,12)"/>
          <rect x="52" y="564" width="876" height="392" rx="42" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="8"/>
          <path d="M132 864 A142 142 0 0 1 416 864" fill="none" stroke="#2D3139" stroke-width="34" stroke-linecap="round"/>
          <path d="M132 864 A142 142 0 0 1 416 864" fill="none" stroke="#E85A1F" stroke-width="34" stroke-linecap="round"/>
          <g id="s20-n2">
            <line x1="274" y1="864" x2="394" y2="824" stroke="#F5C518" stroke-width="11" stroke-linecap="round"/>
          </g>
          <circle cx="274" cy="864" r="16" fill="#F5C518"/>
          <text x="466" y="662" class="t-bvp" font-size="46" fill="#F5C518">S27 ULTRA</text>
          <text x="466" y="726" class="t-bvp" font-size="35" fill="#EFE9D9">SD 8 Elite Extreme</text>
          <text x="466" y="776" class="t-bvp" font-size="35" fill="#EFE9D9">Xung nhịp cao nhất</text>
          <rect x="466" y="818" width="386" height="78" rx="18" fill="#F06CA8" stroke="#EFE9D9" stroke-width="4.5"/>
          <text x="659" y="870" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F" data-var-text="${kUlt}">LỰA CHỌN DUY NHẤT</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s20-top', 0.05, { y: -16 }, { y: 0 }, 0.34, 'power2.out');
    popIn('#s20-src', 0.14, { scale: 0.94 }, { scale: 1 }, 0.36, 'back.out(1.4)');
    popIn('#s20-pro', 2.40, { x: -24, scale: 0.94 }, { x: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    tl.fromTo('#s20-n1', { rotation: -70, svgOrigin: '274 398' }, { rotation: 0, duration: 0.85, ease: 'power2.out' }, 2.65);
    popIn('#s20-vs', 6.80, { scale: 0.7 }, { scale: 1 }, 0.36, 'back.out(1.7)');
    popIn('#s20-ult', 7.40, { x: 24, scale: 0.94 }, { x: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    tl.fromTo('#s20-n2', { rotation: -120, svgOrigin: '274 864' }, { rotation: 0, duration: 0.95, ease: 'elastic.out(1, 0.5)' }, 7.75);
  `;
  return wrapScene(20, "Hai Tầng Phân Cấp Chip S27 Pro vs Ultra", dur, body, js);
});

// 21: B-Roll CONTAIN — Selfie 16MP + 200MP + 50MP Ultrawide (05:02.29 - 05:21.63, dur 19.34)
SCENE_BUILDERS.push((dur) => buildContainScene(
  21, "Selfie 16 MP & S27 Pro Thừa Hưởng 200 MP", dur, "shot-22.mp4", "broll-shot-22.jpg",
  { text: "SELFIE 16 MP MỚI (CẢ 2 MÁY)", cls: "", t: 6.40 },
  { text: "PRO: CHÍNH 200 MP + RỘNG 50 MP", cls: "green", t: 13.80 }
));

// 22: B-Roll CONTAIN — Tele 50MP 5x vs 10MP 3x (05:21.63 - 05:45.25, dur 23.62)
SCENE_BUILDERS.push((dur) => buildContainScene(
  22, "Phân Tách Tele 50 MP 5x vs 10 MP 3x", dur, "shot-23.mp4", "broll-shot-23.jpg",
  { text: "ULTRA: TELE 50 MP • ZOOM 5X", cls: "green", t: 5.80 },
  { text: "PRO: TELE 10 MP • 3X (S26 ULTRA)", cls: "orange", t: 14.80 }
));

// 23: B-Roll CONTAIN — 1x Daily vs Concert Zoom (05:45.25 - 06:05.15, dur 19.90)
SCENE_BUILDERS.push((dur) => buildContainScene(
  23, "Chụp 1x Hằng Ngày vs Đu Concert Zoom Xa", dur, "shot-24.mp4", "broll-shot-24.jpg",
  { text: "1X & RỘNG: PRO ≈ ULTRA (9/10)", cls: "cream", t: 2.20 },
  { text: "CONCERT • ZOOM XA: ULTRA HƠN", cls: "yellow", t: 9.40 }
));

// 24: Full Motion #10 — 6-Row Spec Comparison Ledger (06:05.15 - 06:36.05, dur 30.90)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s24_top", "Cảnh 24 — Nhãn trên", "TỔNG KẾT S27 PRO & ULTRA");
  const kTitle = regVar("s24_tbl", "Cảnh 24 — Tiêu đề bảng", "HẠNG MỤC");
  const body = `
    <div id="s24-top" class="v-top-pill" data-layout-allow-overlap><span data-var-text="${kTop}">TỔNG KẾT S27 PRO &amp; ULTRA</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s24-board">
          <rect x="34" y="14" width="912" height="962" rx="40" fill="#E85A1F" transform="translate(12,12)"/>
          <rect x="34" y="14" width="912" height="962" rx="40" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="8"/>
          <rect x="34" y="14" width="912" height="122" rx="34" fill="#0F0F0F"/>
          <text x="180" y="92" text-anchor="middle" class="t-bvp" font-size="31" fill="#E4DCC4" data-var-text="${kTitle}">HẠNG MỤC</text>
          <text x="488" y="92" text-anchor="middle" class="t-bvp" font-size="35" fill="#F06CA8">S27 PRO</text>
          <text x="794" y="92" text-anchor="middle" class="t-bvp" font-size="35" fill="#F5C518">S27 ULTRA</text>
          <line x1="330" y1="136" x2="330" y2="976" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="646" y1="136" x2="646" y2="976" stroke="#0F0F0F" stroke-width="5"/>
        </g>

        <g id="s24-r1">
          <text x="182" y="216" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">MÀN HÌNH</text>
          <text x="488" y="216" text-anchor="middle" class="t-bvp" font-size="33" fill="#0F0F0F">6,5 INCH</text>
          <text x="794" y="216" text-anchor="middle" class="t-bvp" font-size="30" fill="#136636">6,9" SÁNG HƠN</text>
          <line x1="48" y1="276" x2="932" y2="276" stroke="#CFC6AE" stroke-width="4"/>
        </g>

        <g id="s24-r2">
          <text x="182" y="352" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">VI XỬ LÝ</text>
          <text x="488" y="336" text-anchor="middle" class="t-bvp" font-size="29" fill="#0F0F0F">Exynos 2700</text>
          <text x="488" y="376" text-anchor="middle" class="t-bvp" font-size="27" fill="#2A2A2A">Gen 6 Chuẩn</text>
          <text x="794" y="336" text-anchor="middle" class="t-bvp" font-size="29" fill="#8F2900">SD 8 Elite</text>
          <text x="794" y="376" text-anchor="middle" class="t-bvp" font-size="27" fill="#8F2900">Extreme 2nm</text>
          <line x1="48" y1="416" x2="932" y2="416" stroke="#CFC6AE" stroke-width="4"/>
        </g>

        <g id="s24-r3">
          <text x="182" y="492" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">CAM SAU</text>
          <text x="488" y="476" text-anchor="middle" class="t-bvp" font-size="30" fill="#0F0F0F">200+50 MP</text>
          <text x="488" y="516" text-anchor="middle" class="t-bvp" font-size="28" fill="#8F2900">Tele 10MP 3x</text>
          <text x="794" y="476" text-anchor="middle" class="t-bvp" font-size="30" fill="#136636">200+50 MP</text>
          <text x="794" y="516" text-anchor="middle" class="t-bvp" font-size="28" fill="#136636">Tele 50MP 5x</text>
          <line x1="48" y1="556" x2="932" y2="556" stroke="#CFC6AE" stroke-width="4"/>
        </g>

        <g id="s24-r4">
          <text x="182" y="632" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">SELFIE</text>
          <text x="488" y="632" text-anchor="middle" class="t-bvp" font-size="32" fill="#0F0F0F">16 MP MỚI</text>
          <text x="794" y="632" text-anchor="middle" class="t-bvp" font-size="32" fill="#0F0F0F">16 MP MỚI</text>
          <line x1="48" y1="696" x2="932" y2="696" stroke="#CFC6AE" stroke-width="4"/>
        </g>

        <g id="s24-r5">
          <text x="182" y="772" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">PIN &amp; SẠC</text>
          <text x="488" y="772" text-anchor="middle" class="t-bvp" font-size="32" fill="#0F0F0F">5.240 • 60W</text>
          <text x="794" y="772" text-anchor="middle" class="t-bvp" font-size="32" fill="#136636">5.700 • 60W</text>
          <line x1="48" y1="836" x2="932" y2="836" stroke="#CFC6AE" stroke-width="4"/>
        </g>

        <g id="s24-r6">
          <text x="182" y="916" text-anchor="middle" class="t-bvp" font-size="31" fill="#0F0F0F">BÚT S PEN</text>
          <circle cx="488" cy="906" r="28" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M475 893 L501 919 M501 893 L475 919" stroke="#0F0F0F" stroke-width="6.5" stroke-linecap="round"/>
          <circle cx="794" cy="906" r="28" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M780 906 L791 917 L810 895" fill="none" stroke="#EFE9D9" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s24-top', 0.05, { y: -16 }, { y: 0 }, 0.34, 'power2.out');
    popIn('#s24-board', 0.14, { scale: 0.95 }, { scale: 1 }, 0.42, 'back.out(1.3)');
    popIn('#s24-r1', 9.20, { x: -16 }, { x: 0 }, 0.34, 'power2.out');
    popIn('#s24-r2', 11.40, { x: -16 }, { x: 0 }, 0.34, 'power2.out');
    popIn('#s24-r3', 13.60, { x: -16 }, { x: 0 }, 0.34, 'power2.out');
    popIn('#s24-r4', 15.80, { x: -16 }, { x: 0 }, 0.34, 'power2.out');
    popIn('#s24-r5', 18.00, { x: -16 }, { x: 0 }, 0.34, 'power2.out');
    popIn('#s24-r6', 20.60, { x: -16 }, { x: 0 }, 0.34, 'power2.out');
  `;
  return wrapScene(24, "Bảng Tổng Kết Thông Số S27 Pro vs Ultra", dur, body, js);
});

// 25: B-Roll CONTAIN — Price Rise 2nm + Chốt S26 Ultra (06:36.05 - 06:53.05, dur 17.00)
SCENE_BUILDERS.push((dur) => buildContainScene(
  25, "Giá Chip 2nm Tăng & Chốt S26 Ultra Ngay", dur, "shot-26.mp4", "broll-shot-26.jpg",
  { text: "LINH KIỆN & CHIP 2nm TĂNG GIÁ", cls: "orange", t: 0.60 },
  { text: "CẦN NGAY + TIẾT KIỆM → S26 ULTRA", cls: "green", t: 10.60 }
));

// 26: Full Motion #11 (Dark Green #136636 Finale) — Gear Conveyor & Verdict Stamp (06:53.05 - 07:09.65, dur 16.60)
SCENE_BUILDERS.push((dur) => {
  const kTop = regVar("s26_top", "Cảnh 26 — Nhãn trên", "CHỐT ĐƠN CHO HỘI CHỜ ĐỢI");
  const kQ = regVar("s26_q", "Cảnh 26 — Điều kiện", "MÁY HIỆN TẠI VẪN DÙNG ỔN?");
  const kEnd1 = regVar("s26_e1", "Cảnh 26 — Con dấu dòng 1", "XỨNG ĐÁNG CHỜ");
  const kEnd2 = regVar("s26_e2", "Cảnh 26 — Con dấu dòng 2", "S27 PRO & S27 ULTRA");
  const body = `
    <div id="s26-top" class="v-top-pill" data-layout-allow-overlap><span data-var-text="${kTop}">CHỐT ĐƠN CHO HỘI CHỜ ĐỢI</span></div>
    <div class="fm-stage" data-layout-allow-overlap>
      <svg viewBox="0 0 980 1000" class="fm-svg">
        <g id="s26-q">
          <rect x="44" y="24" width="892" height="106" rx="53" fill="#F5C518" stroke="#0F0F0F" stroke-width="7.5"/>
          <text x="490" y="92" text-anchor="middle" class="t-bvp" font-size="39" fill="#0F0F0F" data-var-text="${kQ}">MÁY HIỆN TẠI VẪN DÙNG ỔN?</text>
        </g>

        <rect x="48" y="514" width="884" height="54" rx="27" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="7.5"/>
        <circle id="s26-g1" cx="170" cy="541" r="34" fill="#F5C518" stroke="#0F0F0F" stroke-width="6.5"/>
        <circle id="s26-g2" cx="490" cy="541" r="34" fill="#F5C518" stroke="#0F0F0F" stroke-width="6.5"/>
        <circle id="s26-g3" cx="810" cy="541" r="34" fill="#F5C518" stroke="#0F0F0F" stroke-width="6.5"/>

        <g id="s26-c1">
          <rect x="48" y="200" width="272" height="292" rx="34" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="7.5"/>
          <circle cx="184" cy="276" r="34" fill="#136636" stroke="#0F0F0F" stroke-width="5.5"/>
          <path d="M168 276 L179 288 L201 264" fill="none" stroke="#EFE9D9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="184" y="370" text-anchor="middle" class="t-bvp" font-size="35" fill="#0F0F0F">PIN LỚN</text>
          <text x="184" y="424" text-anchor="middle" class="t-bvp" font-size="32" fill="#136636">&gt;5.000 mAh</text>
        </g>

        <g id="s26-c2">
          <rect x="354" y="200" width="272" height="292" rx="34" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="7.5"/>
          <circle cx="490" cy="276" r="34" fill="#136636" stroke="#0F0F0F" stroke-width="5.5"/>
          <path d="M474 276 L485 288 L507 264" fill="none" stroke="#EFE9D9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="490" y="370" text-anchor="middle" class="t-bvp" font-size="34" fill="#0F0F0F">SẠC NHANH</text>
          <text x="490" y="424" text-anchor="middle" class="t-bvp" font-size="36" fill="#8F2900">60W</text>
        </g>

        <g id="s26-c3">
          <rect x="660" y="200" width="272" height="292" rx="34" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="7.5"/>
          <circle cx="796" cy="276" r="34" fill="#136636" stroke="#0F0F0F" stroke-width="5.5"/>
          <path d="M780 276 L791 288 L813 264" fill="none" stroke="#EFE9D9" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="796" y="370" text-anchor="middle" class="t-bvp" font-size="35" fill="#0F0F0F">GỌN 6,5"</text>
          <text x="796" y="424" text-anchor="middle" class="t-bvp" font-size="34" fill="#136636">200 MP</text>
        </g>

        <g id="s26-stamp" transform="translate(490,775) rotate(-5)">
          <rect x="-396" y="-108" width="792" height="216" rx="40" fill="#0F0F0F" transform="translate(14,14)"/>
          <rect x="-396" y="-108" width="792" height="216" rx="40" fill="#F06CA8" stroke="#0F0F0F" stroke-width="9"/>
          <text x="0" y="-16" text-anchor="middle" class="t-bvp" font-size="48" fill="#0F0F0F" data-var-text="${kEnd1}">XỨNG ĐÁNG CHỜ</text>
          <text x="0" y="54" text-anchor="middle" class="t-bvp" font-size="42" fill="#0F0F0F" data-var-text="${kEnd2}">S27 PRO &amp; S27 ULTRA</text>
        </g>
      </svg>
    </div>
  `;
  const js = `
    popIn('#s26-top', 0.05, { y: -16 }, { y: 0 }, 0.34, 'power2.out');
    popIn('#s26-q', 0.14, { scale: 0.94 }, { scale: 1 }, 0.36, 'back.out(1.4)');
    popIn('#s26-c1', 4.30, { y: 20, scale: 0.92 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.5)');
    popIn('#s26-c2', 5.60, { y: 20, scale: 0.92 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.5)');
    popIn('#s26-c3', 7.80, { y: 20, scale: 0.92 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.5)');
    popIn('#s26-stamp', 13.00, { scale: 1.2 }, { scale: 1 }, 0.44, 'back.out(1.7)');
  `;
  return wrapScene(26, "Băng Chuyền Chờ Bộ Đôi S27 Pro & Ultra", dur, body, js, "cm-outro");
});

// Sanity check
if (SCENE_BUILDERS.length !== 26 || TIMELINE_META.length !== 26) {
  throw new Error(`Expected 26 scenes, got builders=${SCENE_BUILDERS.length}, meta=${TIMELINE_META.length}`);
}

for (let i = 0; i < TIMELINE_META.length; i++) {
  const [n, st, en] = TIMELINE_META[i];
  const dur = Number((en - st).toFixed(2));
  const numStr = String(n).padStart(2, "0");
  const outHtml = SCENE_BUILDERS[i](dur);
  fs.writeFileSync(path.join(COMP_DIR, `scene-${numStr}.html`), outHtml, "utf8");
}

// --- Build Dedicated Captions Sub-Composition (Simple, Legible, ZERO Animations, Local Fonts) ---
const cuesCompact = SUBTITLES.map((c) => [c.s, c.e, c.text]);
const CAPTIONS_HTML = `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Phụ Đề Tiếng Việt (TikTok Safe)</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${SUBCOMP_FONT_CSS}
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
<title>Tổng Hợp Galaxy S27 Pro &amp; Galaxy S27 Ultra — Bản Dọc 9:16 (1080x1920 @ 60fps)</title>
<style>
${ROOT_FONT_CSS}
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
  <audio id="voice-master" class="clip" src="assets/voice-master-9x16.wav" data-Common-Name="Voiceover Master 9:16 (Cắt sạch CTA & Outro)" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
${REMAPPED_SFX_TAGS.join("\n")}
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
  totalDur: TOTAL_DUR,
  scenes: SCENE_BUILDERS.length,
  subtitleCues: cuesCompact.length,
  variablesCount: COMP_VARS.length,
  sfxCount: REMAPPED_SFX_TAGS.length,
}, null, 2));

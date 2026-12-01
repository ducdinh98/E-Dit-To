import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/tin-don-s27-series");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const FONTS_CSS_PATH = path.join(ROOT, "assets/fonts/fonts-subcomp.css");
const RAW_FONTS_CSS = fs.readFileSync(FONTS_CSS_PATH, "utf-8");
const SUBCOMP_FONT_CSS = RAW_FONTS_CSS.replace(/url\('\.\//g, "url('../assets/fonts/");
const ROOT_FONT_CSS = RAW_FONTS_CSS.replace(/url\('\.\//g, "url('./assets/fonts/");

fs.mkdirSync(COMP_DIR, { recursive: true });

// --- Asset Verification ---
const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
if (!fs.existsSync(VOICE_PATH)) {
  throw new Error(`Missing voice master: ${VOICE_PATH}`);
}

const SFX_SPEC_MAP = {
  whoosh: { file: "whoosh-short.wav", dur: 0.36, vol: 0.09, label: "Whoosh" },
  swipe: { file: "whoosh-short.wav", dur: 0.32, vol: 0.08, label: "Swipe" },
  pop: { file: "pop.wav", dur: 0.24, vol: 0.16, label: "Pop" },
  click: { file: "click-soft.wav", dur: 0.20, vol: 0.16, label: "Click" },
  key: { file: "key-press.wav", dur: 0.18, vol: 0.15, label: "Key Press" },
  ding: { file: "chime.wav", dur: 0.50, vol: 0.22, label: "Chime" },
  ping: { file: "ping.wav", dur: 0.45, vol: 0.24, label: "Ping" },
  notify: { file: "notification.wav", dur: 0.55, vol: 0.20, label: "Notify" },
  sparkle: { file: "sparkle.wav", dur: 0.60, vol: 0.18, label: "Sparkle" },
  slam: { file: "thump.wav", dur: 0.24, vol: 0.07, label: "Slam" },
  warn: { file: "error.wav", dur: 0.36, vol: 0.16, label: "Warning" },
};

for (const [key, spec] of Object.entries(SFX_SPEC_MAP)) {
  const f = path.join(SFX_DIR, spec.file);
  if (!fs.existsSync(f)) {
    throw new Error(`Missing SFX "${key}" file: ${f}`);
  }
}

// --- Composition Variables & SFX Scheduler ---
const TOTAL_DUR = 469.36;
const COMP_VARS = [];
function regVar(key, label, defVal) {
  COMP_VARS.push({ id: key, type: "string", label, default: String(defVal) });
  return key;
}

const RAW_SFX_EVENTS = [];
function queueSfx(sceneStart, tLocal, kind) {
  const spec = SFX_SPEC_MAP[kind];
  if (!spec) throw new Error(`Unknown SFX kind: ${kind}`);
  const start = Number((sceneStart + Math.max(0.02, tLocal)).toFixed(3));
  if (start + spec.dur > 469.35) return;
  RAW_SFX_EVENTS.push({
    start,
    dur: spec.dur,
    vol: spec.vol,
    file: spec.file,
    label: spec.label,
  });
}

// --- Inline Vector Flags & Icons (ZERO UNICODE SYMBOL OR EMOJI) ---
const FLAGS = {
  KR: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Korea Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><circle cx="30" cy="20" r="8.5" fill="#DC2626"/><path d="M21.5 20 A8.5 8.5 0 0 0 38.5 20 A4.25 4.25 0 0 1 30 20 A4.25 4.25 0 0 0 21.5 20 Z" fill="#1D4ED8"/><g stroke="#0F0F0F" stroke-width="2" stroke-linecap="round"><line x1="10" y1="12" x2="17" y2="7"/><line x1="12" y1="15" x2="19" y2="10"/><line x1="43" y1="7" x2="50" y2="12"/><line x1="41" y1="10" x2="48" y2="15"/><line x1="10" y1="28" x2="17" y2="33"/><line x1="12" y1="25" x2="19" y2="30"/><line x1="43" y1="33" x2="50" y2="28"/><line x1="41" y1="30" x2="48" y2="25"/></g></svg>`,
  CN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="China Flag"><rect width="60" height="40" rx="5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="12,6.5 13.7,11.6 19,11.6 14.7,14.7 16.3,19.8 12,16.7 7.7,19.8 9.3,14.7 5,11.6 10.3,11.6" fill="#F5C518"/><circle cx="23.5" cy="7.5" r="1.7" fill="#F5C518"/><circle cx="26" cy="12" r="1.7" fill="#F5C518"/><circle cx="24" cy="17" r="1.7" fill="#F5C518"/><circle cx="20" cy="20.5" r="1.7" fill="#F5C518"/></svg>`,
  US: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="US Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><g fill="#B91C1C"><rect y="2" width="60" height="3.2"/><rect y="8.4" width="60" height="3.2"/><rect y="14.8" width="60" height="3.2"/><rect y="21.2" width="60" height="3.2"/><rect y="27.6" width="60" height="3.2"/><rect y="34" width="60" height="3.2"/></g><rect width="27" height="21.5" rx="3" fill="#1E3A8A" stroke="#0F0F0F" stroke-width="2"/><g fill="#FFFFFF"><circle cx="6.5" cy="5.5" r="1.3"/><circle cx="13.5" cy="5.5" r="1.3"/><circle cx="20.5" cy="5.5" r="1.3"/><circle cx="10" cy="10.7" r="1.3"/><circle cx="17" cy="10.7" r="1.3"/><circle cx="6.5" cy="16" r="1.3"/><circle cx="13.5" cy="16" r="1.3"/><circle cx="20.5" cy="16" r="1.3"/></g></svg>`,
};

const ICONS = {
  alert: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 30,28 2,28" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="11" x2="16" y2="19" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="#0F0F0F"/></svg>`,
  shield: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 L27 7 V15 C27 22.5 22 27.5 16 29.5 C10 27.5 5 22.5 5 15 V7 Z" fill="#136636" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 16 L14.5 19.5 L21.5 12" fill="none" stroke="#EFE9D9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cpu: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="7" y="7" width="18" height="18" rx="3" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11.5" y="11.5" width="9" height="9" rx="1.5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><path d="M11 3 V7 M16 3 V7 M21 3 V7 M11 25 V29 M16 25 V29 M21 25 V29 M3 11 H7 M3 16 H7 M3 21 H7 M25 11 H29 M25 16 H29 M25 21 H29" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  bolt: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="18,2 7,17 15,17 13,30 25,14 17,14" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/></svg>`,
  battery: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="4" y="8" width="21" height="16" rx="4" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><rect x="25" y="12.5" width="4" height="7" rx="1.5" fill="#0F0F0F"/><rect x="8" y="11.5" width="13" height="9" rx="2" fill="#F5C518"/></svg>`,
  camera: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="8" width="26" height="18" rx="4" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="17" r="5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.4"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#0F0F0F"/></svg>`,
  check: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><path d="M10 16.5 L14.2 20.5 L22 12" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.6"/><path d="M11 11 L21 21 M21 11 L11 21" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`,
  pen: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M6 26 L8 19 L22 5 L27 10 L13 24 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><line x1="19" y1="8" x2="24" y2="13" stroke="#0F0F0F" stroke-width="2.4"/></svg>`,
  magnet: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M8 6 V16 A8 8 0 0 0 24 16 V6" fill="none" stroke="#E85A1F" stroke-width="6" stroke-linecap="butt"/><path d="M8 6 V16 A8 8 0 0 0 24 16 V6" fill="none" stroke="#0F0F0F" stroke-width="2"/><rect x="5" y="4" width="6" height="5" rx="1" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2"/><rect x="21" y="4" width="6" height="5" rx="1" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2"/></svg>`,
  phone: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="8" y="3" width="16" height="26" rx="4" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11" y="6.5" width="10" height="4" rx="2" fill="#0F0F0F"/><circle cx="16" cy="24.5" r="1.4" fill="#0F0F0F"/></svg>`,
  trendUp: `<svg viewBox="0 0 32 32" width="24" height="24"><polyline points="4,22 12,14 17,18 27,8" fill="none" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/><polyline points="19,8 27,8 27,16" fill="none" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  eye: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M3 16 C7 9 25 9 29 16 C25 23 7 23 3 16 Z" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="16" r="4.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/><line x1="6" y1="6" x2="26" y2="26" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/></svg>`,
  doc: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M7 3 H20 L26 9 V29 H7 Z" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 3 V10 H26" fill="none" stroke="#0F0F0F" stroke-width="2.4"/><line x1="11" y1="15" x2="22" y2="15" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/><line x1="11" y1="21" x2="19" y2="21" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
};

// --- Shared CSS (100% Local Fonts Be Vietnam Pro + JetBrains Mono, Soft-Rounded Creative Mode) ---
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
    width: 1920px;
    height: 1080px;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm-canvas.cm-outro { background: #136636; color: #EFE9D9; }
  .cm-canvas.cm-pinboard { background: #E4DCC4; color: #0F0F0F; }
  .cm-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
    pointer-events: none;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image:
      linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px);
  }
  .cm-corner {
    position: absolute;
    width: 34px;
    height: 34px;
    border-color: #0F0F0F;
    border-style: solid;
    pointer-events: none;
  }
  .cm-canvas.cm-outro .cm-corner { border-color: #EFE9D9; }
  .cm-corner.tl { top: 26px; left: 26px; border-width: 4px 0 0 4px; border-top-left-radius: 12px; }
  .cm-corner.tr { top: 26px; right: 26px; border-width: 4px 4px 0 0; border-top-right-radius: 12px; }
  .cm-corner.bl { bottom: 26px; left: 26px; border-width: 0 0 4px 4px; border-bottom-left-radius: 12px; }
  .cm-corner.br { bottom: 26px; right: 26px; border-width: 0 4px 4px 0; border-bottom-right-radius: 12px; }

  .cm-header {
    position: absolute;
    top: 30px;
    left: 68px;
    right: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    z-index: 6;
  }
  .cm-kicker {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #F5C518;
    color: #0F0F0F;
    border: 3.5px solid #0F0F0F;
    border-radius: 14px;
    padding: 8px 20px;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.015em;
    box-shadow: 5px 5px 0 #0F0F0F;
    line-height: 1.18;
  }
  .cm-kicker.dark { background: #136636; color: #EFE9D9; }
  .cm-kicker.orange { background: #E85A1F; color: #0F0F0F; }
  .cm-kicker.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-kicker.cream { background: #FBF7EC; color: #0F0F0F; }

  .cm-date-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #0F0F0F;
    color: #EFE9D9;
    border: 3.5px solid #0F0F0F;
    border-radius: 999px;
    padding: 8px 22px;
    font-size: 22px;
    font-weight: 800;
    box-shadow: 5px 5px 0 #E85A1F;
    line-height: 1.18;
  }

  .cm-wayb-win {
    position: absolute;
    border-radius: 22px;
    border: 5px solid #0F0F0F;
    overflow: hidden;
    background: #141414;
    box-shadow: 12px 12px 0 #E85A1F;
    z-index: 2;
  }
  .cm-wayb-win.shadow-green { box-shadow: 12px 12px 0 #136636; }
  .cm-wayb-win.shadow-yellow { box-shadow: 12px 12px 0 #F5C518; }
  .cm-wayb-win.shadow-pink { box-shadow: 12px 12px 0 #F06CA8; }
  .cm-wayb-win video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .cm-card {
    background: #FBF7EC;
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 20px;
    padding: 16px 24px;
    box-shadow: 7px 7px 0 #0F0F0F;
    line-height: 1.2;
  }
  .cm-card.orange-shadow { box-shadow: 7px 7px 0 #E85A1F; }
  .cm-card.green-shadow { box-shadow: 7px 7px 0 #136636; }
  .cm-card.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-card.orange { background: #E85A1F; color: #0F0F0F; }
  .cm-card.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-card.green { background: #136636; color: #EFE9D9; }
  .cm-card.dark { background: #161618; color: #EFE9D9; }

  .cm-sub {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.24;
    color: #262626;
  }
  .cm-card.green .cm-sub, .cm-card.dark .cm-sub { color: #E4DCC4; }
  .cm-card.pink .cm-sub, .cm-card.orange .cm-sub, .cm-card.yellow .cm-sub { color: #0F0F0F; }
  .cm-orange-ink { color: #B83B0B; }
  .cm-green-ink { color: #136636; }
  .cm-hl-yellow {
    display: inline;
    background: #F5C518;
    color: #0F0F0F;
    padding: 2px 8px;
    border-radius: 6px;
  }

  .cm-lower-banner {
    position: absolute;
    left: 68px;
    right: 68px;
    bottom: 24px;
    display: flex;
    align-items: stretch;
    justify-content: center;
    gap: 18px;
    z-index: 7;
  }
  .cm-float-badge {
    position: absolute;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    border-radius: 16px;
    border: 4px solid #0F0F0F;
    font-size: 22px;
    font-weight: 800;
    line-height: 1.18;
    box-shadow: 6px 6px 0 #0F0F0F;
    z-index: 8;
  }
  .cm-stamp {
    position: absolute;
    border: 5px solid #B83B0B;
    color: #B83B0B;
    background: #FBF7EC;
    border-radius: 14px;
    padding: 10px 22px;
    font-size: 25px;
    font-weight: 900;
    letter-spacing: 0.03em;
    line-height: 1.15;
    box-shadow: 6px 6px 0 #0F0F0F;
    z-index: 9;
  }
  .cm-evidence-paper {
    background: #FBF7EC;
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 20px;
    box-shadow: 10px 10px 0 #136636;
    padding: 20px 24px;
    z-index: 8;
  }
  .cm-masthead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 10px;
    margin-bottom: 12px;
    border-bottom: 3.5px solid #0F0F0F;
    font-size: 16px;
    font-weight: 900;
    letter-spacing: 0.03em;
  }
  .cm-flag {
    display: inline-block;
    vertical-align: middle;
    flex-shrink: 0;
  }
`;

const POPIN_FN = `
  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.20) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      gsap.set(el, { autoAlpha: 0 });
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };`;

function wrapScene(num, title, dur, bodyHtml, jsBody, extraCss = "", rootClass = "") {
  const numStr = String(num).padStart(2, "0");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>Scene ${numStr} — ${title}</title>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<template>
<style>${SUBCOMP_FONT_CSS}\n${BASE_CSS}${extraCss}</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1920" data-height="1080" data-fps="60" data-duration="${dur.toFixed(2)}">
  <div class="cm-canvas${rootClass ? " " + rootClass : ""}" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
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
  ${POPIN_FN}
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

// --- Way B Hero B-Roll Scene Builder ---
function buildWayBScene(spec) {
  const {
    num,
    title,
    start,
    dur,
    broll,
    kicker,
    kickerStyle = "",
    datePill,
    flags = [],
    shadow = "orange",
    // Default 1560x878 at left:180, top:102 = 65.9% of 1920x1080
    winRect = { left: 180, top: 102, width: 1560, height: 878 },
    cornerBadges = [],
    bottomCards = [],
    sideCards = [],
    stamp = null,
    miniClip = null,
    extraHtml = "",
    extraJs = "",
    prefix = `s${String(num).padStart(2, "0")}`,
  } = spec;

  const numStr = String(num).padStart(2, "0");
  const shadowClass = shadow === "green" ? "shadow-green" : shadow === "yellow" ? "shadow-yellow" : shadow === "pink" ? "shadow-pink" : "";
  const kickerKey = regVar(`${prefix}_kicker`, `Cảnh ${numStr} — Nhãn tiêu đề`, kicker);
  const dateKey = regVar(`${prefix}_date`, `Cảnh ${numStr} — Mốc / Chủ đề`, datePill);

  const flagsHtml = flags.map((f) => FLAGS[f] || "").join("");

  const headerHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker ${kickerStyle}" id="${prefix}-kicker" data-layout-allow-overlap data-layout-allow-occlusion>
        ${flagsHtml}
        <span data-var-text="${kickerKey}">${kicker}</span>
      </div>
      <div class="cm-date-pill" id="${prefix}-date" data-layout-allow-overlap data-layout-allow-occlusion>
        <span data-var-text="${dateKey}">${datePill}</span>
      </div>
    </div>`;

  const winHtml = `
    <div class="cm-wayb-win ${shadowClass}" id="${prefix}-win" data-layout-allow-overlap style="left:${winRect.left}px;top:${winRect.top}px;width:${winRect.width}px;height:${winRect.height}px;">
      <video id="vid_wb_${numStr}" class="clip" data-layout-allow-overlap src="../assets/broll/${broll}" data-start="0" data-duration="${dur.toFixed(2)}" muted playsinline></video>
    </div>`;

  const cornerHtml = cornerBadges
    .map((b, idx) => {
      const bKey = regVar(`${prefix}_cb${idx + 1}`, `Cảnh ${numStr} — Thẻ nổi ${idx + 1}`, b.text);
      const bg = b.bg || "#F5C518";
      const fg = bg === "#136636" || bg === "#161618" || bg === "#0F0F0F" ? "#EFE9D9" : "#0F0F0F";
      const iconHtml = (b.flag ? FLAGS[b.flag] || "" : "") + (b.icon ? ICONS[b.icon] || "" : "");
      const pos = [];
      if (b.top !== undefined) pos.push(`top:${b.top}px`);
      if (b.left !== undefined) pos.push(`left:${b.left}px`);
      if (b.right !== undefined) pos.push(`right:${b.right}px`);
      if (b.bottom !== undefined) pos.push(`bottom:${b.bottom}px`);
      if (b.maxWidth !== undefined) pos.push(`max-width:${b.maxWidth}px`);
      return `<div class="cm-float-badge" id="${prefix}-cb-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="${pos.join(";")};background:${bg};color:${fg};">
        ${iconHtml}<span data-var-text="${bKey}">${b.text}</span>
      </div>`;
    })
    .join("\n");

  const sideHtml = sideCards
    .map((c, idx) => {
      const tKey = regVar(`${prefix}_sc_t${idx + 1}`, `Cảnh ${numStr} — Thẻ cạnh ${idx + 1} (Chính)`, c.title);
      const sKey = c.sub ? regVar(`${prefix}_sc_s${idx + 1}`, `Cảnh ${numStr} — Thẻ cạnh ${idx + 1} (Phụ)`, c.sub) : null;
      const cls = c.variant || "orange-shadow";
      const pos = [`top:${c.top}px`];
      if (c.left !== undefined) pos.push(`left:${c.left}px`);
      if (c.right !== undefined) pos.push(`right:${c.right}px`);
      if (c.width !== undefined) pos.push(`width:${c.width}px`);
      return `<div class="cm-card ${cls}" id="${prefix}-sc-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;${pos.join(";")};padding:18px 22px;z-index:8;">
        <div style="display:flex;align-items:center;gap:10px;font-size:${c.numSize || 30}px;font-weight:900;line-height:1.15;">
          ${c.flag ? FLAGS[c.flag] : ""}${c.icon ? ICONS[c.icon] : ""}
          <span data-var-text="${tKey}">${c.title}</span>
        </div>
        ${c.sub ? `<div class="cm-sub" style="margin-top:6px;font-size:19px;" data-var-text="${sKey}">${c.sub}</div>` : ""}
      </div>`;
    })
    .join("\n");

  const bottomHtml =
    bottomCards.length > 0
      ? `<div class="cm-lower-banner" id="${prefix}-lower" data-layout-allow-overlap data-layout-allow-occlusion>
          ${bottomCards
            .map((c, idx) => {
              const tKey = regVar(`${prefix}_bc_t${idx + 1}`, `Cảnh ${numStr} — Thẻ đáy ${idx + 1}`, c.title);
              const sKey = c.sub ? regVar(`${prefix}_bc_s${idx + 1}`, `Cảnh ${numStr} — Phụ đề đáy ${idx + 1}`, c.sub) : null;
              const cls = c.variant || "green-shadow";
              const wStyle = c.flex ? `flex:${c.flex};` : "flex:1;";
              return `<div class="cm-card ${cls}" id="${prefix}-bc-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="${wStyle}max-width:${c.maxWidth || 920}px;padding:14px 20px;display:flex;align-items:center;gap:12px;">
                ${c.flag ? FLAGS[c.flag] : ""}${c.icon ? ICONS[c.icon] : ""}
                <div style="min-width:0;">
                  <div style="font-size:${c.fontSize || 23}px;font-weight:900;line-height:1.18;" data-var-text="${tKey}">${c.title}</div>
                  ${c.sub ? `<div class="cm-sub" style="margin-top:4px;font-size:17px;" data-var-text="${sKey}">${c.sub}</div>` : ""}
                </div>
              </div>`;
            })
            .join("")}
        </div>`
      : "";

  const miniHtml = miniClip
    ? (() => {
        const mHead = regVar(`${prefix}_mh`, `Cảnh ${numStr} — Tiêu đề báo`, miniClip.headline);
        return `<div class="cm-evidence-paper" id="${prefix}-mini" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;top:${miniClip.top}px;${miniClip.left !== undefined ? `left:${miniClip.left}px;` : `right:${miniClip.right}px;`}width:${miniClip.width || 500}px;">
          <div class="cm-masthead">
            <span>${miniClip.source}</span>
            <span>${miniClip.date}</span>
          </div>
          <div style="font-size:20px;font-weight:900;line-height:1.25;">
            <span class="cm-hl-yellow" data-var-text="${mHead}">${miniClip.headline}</span>
          </div>
        </div>`;
      })()
    : "";

  const stampHtml = stamp
    ? (() => {
        const stKey = regVar(`${prefix}_stamp`, `Cảnh ${numStr} — Dấu mộc`, stamp.text);
        return `<div class="cm-stamp" id="${prefix}-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="top:${stamp.top}px;${stamp.left !== undefined ? `left:${stamp.left}px;` : `right:${stamp.right}px;`}color:${stamp.color || "#B83B0B"};border-color:${stamp.color || "#B83B0B"};">
          <span data-var-text="${stKey}">${stamp.text}</span>
        </div>`;
      })()
    : "";

  const bodyHtml = `
    ${headerHtml}
    ${winHtml}
    ${extraHtml}
    ${cornerHtml}
    ${sideHtml}
    ${miniHtml}
    ${bottomHtml}
    ${stampHtml}
  `;

  queueSfx(start, 0.08, "whoosh");
  const animLines = [
    `tl.fromTo(q('#${prefix}-win'), { scale: 0.96 }, { scale: 1, duration: 0.45, ease: 'power3.out' }, 0);`,
    `popIn('#${prefix}-kicker', 0.06, { y: -14, scale: 0.96 }, { y: 0, scale: 1 }, 0.36, 'power2.out');`,
    `popIn('#${prefix}-date', 0.14, { y: -14, scale: 0.96 }, { y: 0, scale: 1 }, 0.36, 'power2.out');`,
  ];

  cornerBadges.forEach((b, idx) => {
    const tCue = Math.min(dur - 0.65, Math.max(0.28, b.t ?? 0.6 + idx * 1.4));
    queueSfx(start, tCue, b.sfx || "pop");
    animLines.push(
      `popIn('#${prefix}-cb-${idx}', ${tCue.toFixed(2)}, { scale: 0.84, y: 14 }, { scale: 1, y: 0 }, 0.38, 'back.out(1.6)');`
    );
  });

  sideCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.65, Math.max(0.3, c.t ?? 1.2 + idx * 1.8));
    queueSfx(start, tCue, c.sfx || "ping");
    const dx = c.left !== undefined ? -28 : 28;
    animLines.push(
      `popIn('#${prefix}-sc-${idx}', ${tCue.toFixed(2)}, { x: ${dx} }, { x: 0 }, 0.40, 'power3.out');`
    );
  });

  bottomCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.65, Math.max(0.35, c.t ?? 1.5 + idx * 2.2));
    queueSfx(start, tCue, c.sfx || (idx === bottomCards.length - 1 ? "ping" : "click"));
    animLines.push(
      `popIn('#${prefix}-bc-${idx}', ${tCue.toFixed(2)}, { y: 24 }, { y: 0 }, 0.40, 'power3.out');`
    );
  });

  if (miniClip) {
    const tCue = Math.min(dur - 0.85, Math.max(0.5, miniClip.t ?? 2.2));
    queueSfx(start, tCue, "notify");
    animLines.push(
      `popIn('#${prefix}-mini', ${tCue.toFixed(2)}, { y: -18, rotation: -3 }, { y: 0, rotation: 1.5 }, 0.44, 'back.out(1.4)');`
    );
  }

  if (stamp) {
    const tCue = Math.min(dur - 0.65, Math.max(0.5, stamp.t ?? dur * 0.55));
    queueSfx(start, tCue, stamp.sfx || "slam");
    const rot = stamp.rot ?? -6;
    animLines.push(
      `popIn('#${prefix}-stamp', ${tCue.toFixed(2)}, { scale: 1.35, rotation: ${rot - 6} }, { scale: 1, rotation: ${rot} }, 0.34, 'back.out(2)');`
    );
  }

  if (extraJs) animLines.push(extraJs);

  return wrapScene(num, title, dur, bodyHtml, animLines.join("\n  "));
}

// =========================================================================
// ALL 28 SCENE BUILDERS (16:9 @ 60fps · 0.00s -> 469.36s)
// =========================================================================

// #01 (00:00.00 - 00:08.80): Full Motion #20 zoom-out-workspace-reveal
function scene01() {
  const num = 1, start = 0.0, dur = 8.80;
  const k = regVar("s01_k", "Cảnh 01 — Nhãn mở đầu", "GALAXY S SERIES • NHIỀU THẾ HỆ");
  const d = regVar("s01_d", "Cảnh 01 — Mốc thời gian", "ĐẦU NĂM 2027");
  const title = regVar("s01_title", "Cảnh 01 — Tiêu đề chính", "ĐẠI PHẪU GALAXY S27 SERIES");
  const drip = regVar("s01_drip", "Cảnh 01 — Nhãn nhỏ giọt", "+5% NÂNG CẤP NHỎ GIỌT");

  queueSfx(start, 0.10, "click");
  queueSfx(start, 2.30, "whoosh");
  queueSfx(start, 3.75, "ping");
  queueSfx(start, 7.65, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s01-k">${ICONS.phone}<span data-var-text="${k}">GALAXY S SERIES • NHIỀU THẾ HỆ</span></div>
      <div class="cm-date-pill" id="s01-d"><span data-var-text="${d}">ĐẦU NĂM 2027</span></div>
    </div>

    <div id="s01-stage" data-layout-allow-overlap style="position:absolute;left:210px;top:128px;width:1500px;height:760px;z-index:2;">
      <svg viewBox="0 0 1500 760" width="1500" height="760">
        <!-- Blueprint workspace frame -->
        <rect x="20" y="20" width="1460" height="720" rx="26" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
        <rect x="40" y="40" width="1420" height="680" rx="20" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5" stroke-dasharray="10 8"/>

        <!-- Drip dropper / old iterative side -->
        <g id="s01-old-group">
          <rect x="110" y="130" width="320" height="500" rx="28" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="148" y="168" width="70" height="190" rx="24" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="3.5"/>
          <circle cx="183" cy="204" r="19" fill="#0F0F0F"/>
          <circle cx="183" cy="260" r="19" fill="#0F0F0F"/>
          <circle cx="183" cy="316" r="19" fill="#0F0F0F"/>
          <!-- Drip bottle above -->
          <path d="M270 72 L308 72 L300 108 L278 108 Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3"/>
          <path d="M289 112 C298 124 298 134 289 138 C280 134 280 124 289 112 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
          <rect x="132" y="476" width="276" height="114" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="270" y="524" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">THẾ HỆ CŨ</text>
          <text x="270" y="562" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="20">NÂNG CẤP NHỎ GIỌT</text>
        </g>

        <!-- Transformation arrow -->
        <g id="s01-arrow-group">
          <line x1="470" y1="380" x2="625" y2="380" stroke="#E85A1F" stroke-width="10" stroke-linecap="round"/>
          <polygon points="615,358 656,380 615,402" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
        </g>

        <!-- Surgical Blueprint S27 Reveal (Large mechanical illustration) -->
        <g id="s01-new-group">
          <rect x="686" y="88" width="720" height="584" rx="26" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <!-- Phone chassis blueprint -->
          <rect x="742" y="134" width="274" height="492" rx="34" fill="#161618" stroke="#EFE9D9" stroke-width="4.5"/>
          <!-- New horizontal camera bar -->
          <rect x="764" y="160" width="230" height="92" rx="20" fill="#E85A1F" stroke="#F5C518" stroke-width="3.5"/>
          <circle cx="814" cy="206" r="24" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="3"/>
          <circle cx="879" cy="206" r="24" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="3"/>
          <circle cx="944" cy="206" r="20" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="3"/>
          <!-- Internal battery highlight -->
          <rect x="782" y="300" width="194" height="224" rx="18" fill="#1F8A4C" stroke="#F5C518" stroke-width="3.5"/>
          <polygon points="888,342 848,408 878,408 866,466 914,394 882,394" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/>
          <!-- Callout pills on right side of blueprint -->
          <rect x="1056" y="152" width="312" height="72" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="1212" y="198" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">CAMERA BAR MỚI</text>
          <rect x="1056" y="254" width="312" height="72" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="1212" y="300" text-anchor="middle" fill="#136636" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">PIN 5.700 mAh • 60W</text>
          <rect x="1056" y="356" width="312" height="72" rx="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="1212" y="402" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">GALAXY S27 PRO 6,5"</text>
          <rect x="1056" y="458" width="312" height="72" rx="14" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="1212" y="504" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">CHIP TIẾN TRÌNH 2nm</text>
          <text x="1212" y="592" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">ĐỘT PHÁ TOÀN DIỆN</text>
        </g>
      </svg>
    </div>

    <div class="cm-float-badge" id="s01-drip" data-layout-allow-overlap style="left:84px;top:150px;background:#F5C518;color:#0F0F0F;">
      ${ICONS.alert}<span data-var-text="${drip}">+5% NÂNG CẤP NHỎ GIỌT</span>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s01-main-card" style="padding:18px 44px;box-shadow:10px 10px 0 #136636;text-align:center;">
        <div style="font-size:40px;font-weight:900;line-height:1.15;" data-var-text="${title}">ĐẠI PHẪU GALAXY S27 SERIES</div>
      </div>
    </div>

    <div class="cm-stamp" id="s01-stamp" data-layout-allow-overlap style="right:90px;bottom:110px;">RA MẮT ĐẦU 2027</div>
  `;

  // Zoom-out reveal: start closely zoomed on the left old phone drip, then smoothly zoom out to reveal entire surgical blueprint
  const js = `
    tl.set('#s01-stage', { scale: 1.85, x: 460, y: 60, transformOrigin: 'center center' }, 0);
    popIn('#s01-k', 0.05, { y: -12 }, { y: 0 }, 0.34);
    popIn('#s01-d', 0.12, { y: -12 }, { y: 0 }, 0.34);
    popIn('#s01-drip', 0.18, { scale: 0.88 }, { scale: 1 }, 0.34);
    tl.to('#s01-stage', { scale: 1, x: 0, y: 0, duration: 1.45, ease: 'power3.inOut' }, 2.25);
    popIn('#s01-arrow-group', 3.10, { scale: 0.5 }, { scale: 1 }, 0.40);
    popIn('#s01-new-group', 3.40, { scale: 0.92, y: 20 }, { scale: 1, y: 0 }, 0.45);
    popIn('#s01-main-card', 3.80, { y: 26, scale: 0.94 }, { y: 0, scale: 1 }, 0.44);
    popIn('#s01-stamp', 7.60, { scale: 1.35, rotation: -12 }, { scale: 1, rotation: -6 }, 0.34, 'back.out(2)');
  `;
  return wrapScene(num, "Đại Phẫu Galaxy S27 Series 2027", dur, bodyHtml, js);
}

// #02 (00:08.80 - 00:20.75): Cách B — Mô hình 3D 4 phiên bản
function scene02() {
  return buildWayBScene({
    num: 2,
    title: "Bốn Điểm Nâng Cấp Lớn Galaxy S27 Series",
    start: 8.80,
    dur: 11.95,
    broll: "shot-02.mp4",
    kicker: "RÒ RỈ & CHỨNG NHẬN MỚI NHẤT",
    kickerStyle: "yellow",
    datePill: "GALAXY S27 SERIES • 2027",
    shadow: "orange",
    bottomCards: [
      { t: 4.05, sfx: "click", variant: "yellow", icon: "phone", fontSize: 21, title: "4 PHIÊN BẢN (+S27 PRO)", sub: "Lần đầu mở rộng đội hình" },
      { t: 6.95, sfx: "pop", variant: "green", icon: "battery", fontSize: 21, title: "PHÁ MỐC 5.000 mAh", sub: "Tăng dung lượng pin vượt chuẩn" },
      { t: 8.95, sfx: "sparkle", variant: "pink", icon: "bolt", fontSize: 21, title: "SẠC NHANH 60W", sub: "Nâng cấp công suất mới" },
      { t: 10.50, sfx: "ping", variant: "orange", icon: "camera", fontSize: 21, title: "CỤM CAMERA MỚI", sub: "Đổi hẳn thiết kế mặt sau" },
    ],
  });
}

// #03 (00:20.75 - 00:35.00): Full Motion #11 balance-scale-vs (A4)
function scene03() {
  const num = 3, start = 20.75, dur = 14.25;
  const k = regVar("s03_k", "Cảnh 03 — Nhãn đối chiếu", "GALAXY S27 PRO & GALAXY S27 ULTRA");
  const d = regVar("s03_d", "Cảnh 03 — Chủ đề", "CÂN ĐO 2 MẶT");
  const lTitle = regVar("s03_lt", "Cảnh 03 — Vế trái", "ĐIỂM ĐÁNG MONG CHỜ");
  const lSub = regVar("s03_ls", "Cảnh 03 — Chi tiết trái", "Nâng cấp cốt lõi trên bộ đôi 2027");
  const rTitle = regVar("s03_rt", "Cảnh 03 — Vế phải", "ĐIỂM SAMSUNG CẮT GỌT");
  const rSub = regVar("s03_rs", "Cảnh 03 — Chi tiết phải", "Những giới hạn đánh đổi cần lưu ý");
  const bot = regVar("s03_bot", "Cảnh 03 — Thanh tổng hợp", "TỔNG HỢP TẤT CẢ THÔNG TIN MỚI NHẤT HÔM NAY");

  queueSfx(start, 0.15, "whoosh");
  queueSfx(start, 3.05, "ding");
  queueSfx(start, 5.65, "warn");
  queueSfx(start, 9.15, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s03-k">${ICONS.phone}<span data-var-text="${k}">GALAXY S27 PRO & GALAXY S27 ULTRA</span></div>
      <div class="cm-date-pill" id="s03-d"><span data-var-text="${d}">CÂN ĐO 2 MẶT</span></div>
    </div>

    <!-- Central Mechanical Balance Scale SVG (~58% frame) -->
    <div id="s03-scale-wrap" data-layout-allow-overlap style="position:absolute;left:210px;top:145px;width:1500px;height:690px;z-index:2;">
      <svg viewBox="0 0 1500 690" width="1500" height="690">
        <!-- Base & Pillar -->
        <rect x="520" y="590" width="460" height="58" rx="18" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="722" y="130" width="56" height="470" rx="16" fill="#0F0F0F"/>
        <!-- Beam with attached end-pins -->
        <g id="s03-beam">
          <rect x="270" y="140" width="960" height="28" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <circle cx="310" cy="154" r="14" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="1190" cy="154" r="14" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
        </g>
        <!-- Fulcrum hub -->
        <circle cx="750" cy="154" r="34" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
        <circle cx="750" cy="154" r="12" fill="#FBF7EC"/>
        <!-- Left Pan Hanging Group (moves vertically cleanly without tilting text) -->
        <g id="s03-left-pan">
          <line x1="310" y1="154" x2="180" y2="290" stroke="#0F0F0F" stroke-width="4.5"/>
          <line x1="310" y1="154" x2="440" y2="290" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="88" y="290" width="444" height="240" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="242" y="312" width="136" height="36" rx="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
          <text x="310" y="337" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="18">KỲ VỌNG</text>
        </g>
        <!-- Right Pan Hanging Group -->
        <g id="s03-right-pan">
          <line x1="1190" y1="154" x2="1060" y2="290" stroke="#0F0F0F" stroke-width="4.5"/>
          <line x1="1190" y1="154" x2="1320" y2="290" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="968" y="290" width="444" height="240" rx="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="1122" y="312" width="136" height="36" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3"/>
          <text x="1190" y="337" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="18">ĐÁNH ĐỔI</text>
        </g>
      </svg>

      <!-- Left Pan Content Card Inside Safe Area -->
      <div id="s03-l-txt" data-layout-allow-overlap style="position:absolute;left:110px;top:368px;width:400px;text-align:center;color:#EFE9D9;">
        <div style="display:flex;align-items:center;justify-content:center;gap:10px;font-size:28px;font-weight:900;color:#F5C518;">
          ${ICONS.check}<span data-var-text="${lTitle}">ĐIỂM ĐÁNG MONG CHỜ</span>
        </div>
        <div style="font-size:20px;font-weight:700;margin-top:10px;line-height:1.3;" data-var-text="${lSub}">Nâng cấp cốt lõi trên bộ đôi 2027</div>
      </div>

      <!-- Right Pan Content Card Inside Safe Area -->
      <div id="s03-r-txt" data-layout-allow-overlap style="position:absolute;right:110px;top:368px;width:400px;text-align:center;color:#0F0F0F;">
        <div style="display:flex;align-items:center;justify-content:center;gap:10px;font-size:28px;font-weight:900;">
          ${ICONS.cross}<span data-var-text="${rTitle}">ĐIỂM SAMSUNG CẮT GỌT</span>
        </div>
        <div style="font-size:20px;font-weight:700;margin-top:10px;line-height:1.3;" data-var-text="${rSub}">Những giới hạn đánh đổi cần lưu ý</div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s03-bot" style="padding:16px 38px;border-radius:999px;box-shadow:8px 8px 0 #136636;">
        <div style="font-size:27px;font-weight:900;" data-var-text="${bot}">TỔNG HỢP TẤT CẢ THÔNG TIN MỚI NHẤT HÔM NAY</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s03-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s03-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s03-scale-wrap', 0.18, { scale: 0.94, y: 16 }, { scale: 1, y: 0 }, 0.45);
    popIn('#s03-left-pan', 3.00, { y: -24 }, { y: 16 }, 0.45);
    popIn('#s03-l-txt', 3.05, { y: -24 }, { y: 16 }, 0.45);
    tl.to('#s03-beam', { rotation: -4.5, transformOrigin: '750px 154px', duration: 0.60, ease: 'back.out(1.4)' }, 3.05);
    popIn('#s03-right-pan', 5.60, { y: -24 }, { y: 18 }, 0.45);
    popIn('#s03-r-txt', 5.65, { y: -24 }, { y: 18 }, 0.45);
    tl.to('#s03-beam', { rotation: 0, duration: 0.65, ease: 'elastic.out(1, 0.5)' }, 5.70);
    tl.to(['#s03-left-pan', '#s03-l-txt', '#s03-right-pan', '#s03-r-txt'], { y: 0, duration: 0.55, ease: 'power2.out' }, 5.75);
    popIn('#s03-bot', 9.10, { y: 24, scale: 0.95 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Cân Đối Sánh S27 Pro vs S27 Ultra", dur, bodyHtml, js);
}

// #04 (00:35.00 - 00:45.25): Full Motion #18 evidence-clipping-receipt (B1.1)
function scene04() {
  const num = 4, start = 35.0, dur = 10.25;
  const k = regVar("s04_k", "Cảnh 04 — Nhãn hồ sơ", "TỔNG HỢP TỪ NHIỀU NGUỒN");
  const d = regVar("s04_d", "Cảnh 04 — Minh bạch", "KHÔNG TÀI TRỢ");
  const cmt = regVar("s04_cmt", "Cảnh 04 — Hộp comment", "NẾU CÓ SAI SÓT / ĐÍNH CHÍNH: MỜI BÌNH LUẬN BÊN DƯỚI");
  const st = regVar("s04_stamp", "Cảnh 04 — Dấu mộc", "KHÔNG NHÀ TÀI TRỢ");

  queueSfx(start, 0.15, "swipe");
  queueSfx(start, 2.20, "click");
  queueSfx(start, 5.75, "notify");
  queueSfx(start, 8.35, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker cream" id="s04-k">${ICONS.doc}<span data-var-text="${k}">TỔNG HỢP TỪ NHIỀU NGUỒN</span></div>
      <div class="cm-date-pill" id="s04-d"><span data-var-text="${d}">KHÔNG TÀI TRỢ</span></div>
    </div>

    <!-- Fanned 5-source dossier cards (2 clean staggered rows, zero clipping) -->
    <div id="s04-fan" data-layout-allow-overlap style="position:absolute;left:120px;top:138px;width:1680px;height:520px;z-index:3;">
      <div class="cm-evidence-paper" id="s04-f1" data-layout-allow-overlap style="position:absolute;left:30px;top:16px;width:490px;">
        <div class="cm-masthead"><span>SAMMYGURU</span><span>25/11/2026</span></div>
        <div style="font-size:21px;font-weight:900;">Đội hình 4 phiên bản gồm Galaxy S27 Pro &amp; Ultra</div>
      </div>
      <div class="cm-evidence-paper" id="s04-f2" data-layout-allow-overlap style="position:absolute;left:595px;top:8px;width:490px;">
        <div class="cm-masthead"><span>TOM'S GUIDE</span><span>14/11/2026</span></div>
        <div style="font-size:21px;font-weight:900;">Camera 200 MP, Selfie 16 MP &amp; S27 Pro giữa dòng</div>
      </div>
      <div class="cm-evidence-paper" id="s04-f3" data-layout-allow-overlap style="position:absolute;right:30px;top:16px;width:490px;box-shadow:10px 10px 0 #E85A1F;">
        <div class="cm-masthead"><span>NOTEBOOKCHECK</span><span>20/11/2026</span></div>
        <div style="font-size:21px;font-weight:900;"><span class="cm-hl-yellow">Exynos 2700</span> &amp; phân cấp nâng cấp Pro / Ultra</div>
      </div>
      <div class="cm-evidence-paper" id="s04-f4" data-layout-allow-overlap style="position:absolute;left:280px;top:248px;width:510px;">
        <div class="cm-masthead"><span>CHỨNG NHẬN 3C</span><span>02/11/2026</span></div>
        <div style="font-size:21px;font-weight:900;">Pin 5.700 mAh / 5.240 mAh &amp; sạc nhanh 60W</div>
      </div>
      <div class="cm-evidence-paper" id="s04-f5" data-layout-allow-overlap style="position:absolute;right:280px;top:248px;width:510px;">
        <div class="cm-masthead"><span>DIỄN ĐÀN MEECO</span><span>26/11/2026</span></div>
        <div style="font-size:21px;font-weight:900;">Sản lượng Foundry 2nm &amp; chip bản Ultra</div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:48px;">
      <div class="cm-card yellow" id="s04-cmt" style="padding:20px 36px;box-shadow:10px 10px 0 #136636;display:flex;align-items:center;gap:16px;max-width:1100px;">
        ${ICONS.alert}
        <div style="font-size:27px;font-weight:900;" data-var-text="${cmt}">NẾU CÓ SAI SÓT / ĐÍNH CHÍNH: MỜI BÌNH LUẬN BÊN DƯỚI</div>
      </div>
    </div>

    <div class="cm-stamp" id="s04-stamp" data-layout-allow-overlap style="right:110px;bottom:180px;font-size:32px;padding:14px 28px;">
      <span data-var-text="${st}">KHÔNG NHÀ TÀI TRỢ</span>
    </div>
  `;

  const js = `
    popIn('#s04-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s04-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s04-f1', 0.16, { y: 24, rotation: -8 }, { y: 0, rotation: -4 }, 0.42);
    popIn('#s04-f2', 0.80, { y: 24, rotation: -4 }, { y: 0, rotation: -1.5 }, 0.42);
    popIn('#s04-f3', 1.45, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
    popIn('#s04-f4', 2.05, { y: 24, rotation: 5 }, { y: 0, rotation: 2 }, 0.42);
    popIn('#s04-f5', 2.65, { y: 24, rotation: 8 }, { y: 0, rotation: 4.5 }, 0.42);
    popIn('#s04-cmt', 5.70, { y: 28, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s04-stamp', 8.30, { scale: 1.45, rotation: -14 }, { scale: 1, rotation: -6 }, 0.36, 'back.out(2)');
  `;
  return wrapScene(num, "Disclaimer Tổng Hợp Đa Nguồn & Không Tài Trợ", dur, bodyHtml, js, "", "cm-pinboard");
}

// #05 (00:45.25 - 01:05.35): Full Motion #13 ui-cursor-simulator (B1.2)
function scene05() {
  const num = 5, start = 45.25, dur = 20.10;
  const k = regVar("s05_k", "Cảnh 05 — Nhãn góc sản phẩm", "YOUTUBE SHOPPING × SHOPEE");
  const d = regVar("s05_d", "Cảnh 05 — Khuyến khích", "ỦNG HỘ KÊNH");
  const btn = regVar("s05_btn", "Cảnh 05 — Nút góc dưới", "SẢN PHẨM GẮN GÓC DƯỚI");
  const vTitle = regVar("s05_vt", "Cảnh 05 — Tiêu đề voucher", "VOUCHER ĐỘC QUYỀN YOUTUBE SHOPPING × SHOPEE");
  const vNum = regVar("s05_vn", "Cảnh 05 — Mức giảm", "GIẢM 20% • TỐI ĐA 2 TRIỆU");
  const cta = regVar("s05_cta", "Cảnh 05 — Lời nhắn cuối", "CHỈ CẦN ẤN VÀO THÔI LÀ ĐÃ ỦNG HỘ RỒI!");

  queueSfx(start, 0.15, "whoosh");
  queueSfx(start, 3.05, "click");
  queueSfx(start, 8.85, "notify");
  queueSfx(start, 11.45, "sparkle");
  queueSfx(start, 16.05, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker pink" id="s05-k"><span data-var-text="${k}">YOUTUBE SHOPPING × SHOPEE</span></div>
      <div class="cm-date-pill" id="s05-d"><span data-var-text="${d}">ỦNG HỘ KÊNH</span></div>
    </div>

    <!-- Mock YouTube Player Window (60% area left/center) -->
    <div id="s05-player" data-layout-allow-overlap style="position:absolute;left:72px;top:145px;width:1120px;height:690px;border-radius:24px;border:5px solid #0F0F0F;background:#161618;box-shadow:12px 12px 0 #E85A1F;overflow:hidden;z-index:2;">
      <svg viewBox="0 0 1120 690" width="1120" height="690">
        <!-- Video screen area -->
        <rect x="28" y="28" width="1064" height="530" rx="16" fill="#23252A" stroke="#0F0F0F" stroke-width="3"/>
        <!-- Decorative phone silhouette inside player -->
        <rect x="465" y="106" width="190" height="350" rx="28" fill="#EFE9D9" stroke="#F5C518" stroke-width="4"/>
        <rect x="492" y="130" width="136" height="58" rx="16" fill="#0F0F0F"/>
        <circle cx="526" cy="159" r="14" fill="#E85A1F"/>
        <circle cx="562" cy="159" r="14" fill="#F5C518"/>
        <circle cx="598" cy="159" r="11" fill="#1F8A4C"/>
        <text x="560" y="390" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">S27 SERIES</text>
        <!-- Progress bar -->
        <rect x="48" y="520" width="1024" height="10" rx="5" fill="#4B5563"/>
        <rect x="48" y="520" width="420" height="10" rx="5" fill="#DC2626"/>
        <circle cx="468" cy="525" r="9" fill="#DC2626" stroke="#FFFFFF" stroke-width="2.5"/>
        <!-- Click ripple around bottom-left shopping icon -->
        <circle id="s05-ripple" cx="72" cy="634" r="24" fill="none" stroke="#F5C518" stroke-width="5"/>
      </svg>

      <!-- Bottom-left Shopping Tag Pill -->
      <div id="s05-tag-btn" data-layout-allow-overlap style="position:absolute;left:36px;bottom:26px;background:#F5C518;color:#0F0F0F;border:4px solid #0F0F0F;border-radius:999px;padding:12px 26px;font-size:23px;font-weight:900;display:inline-flex;align-items:center;gap:12px;box-shadow:5px 5px 0 #0F0F0F;">
        <svg viewBox="0 0 28 28" width="24" height="24"><path d="M5 9 H23 L21 25 H7 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 9 V7 A4 4 0 0 1 18 7 V9" fill="none" stroke="#0F0F0F" stroke-width="2.5"/></svg>
        <span data-var-text="${btn}">SẢN PHẨM GẮN GÓC DƯỚI</span>
      </div>

      <!-- Animated SVG Cursor -->
      <svg id="s05-cursor" data-layout-allow-overlap viewBox="0 0 48 48" width="54" height="54" style="position:absolute;left:540px;top:240px;z-index:12;">
        <polygon points="8,4 8,36 17,28 24,42 30,39 23,25 36,25" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
      </svg>
    </div>

    <!-- Right side Voucher Cards -->
    <div class="cm-card orange" id="s05-vhead" data-layout-allow-overlap style="position:absolute;right:72px;top:165px;width:590px;padding:26px 28px;box-shadow:10px 10px 0 #0F0F0F;">
      <div style="font-size:19px;font-weight:900;letter-spacing:0.04em;">ƯU ĐÃI MUA SẮM QUA VIDEO</div>
      <div style="font-size:31px;font-weight:900;line-height:1.22;margin-top:8px;" data-var-text="${vTitle}">VOUCHER ĐỘC QUYỀN YOUTUBE SHOPPING × SHOPEE</div>
    </div>

    <div class="cm-card yellow" id="s05-vbig" data-layout-allow-overlap style="position:absolute;right:72px;top:400px;width:590px;padding:34px 28px;box-shadow:12px 12px 0 #136636;text-align:center;">
      <div style="font-size:21px;font-weight:800;color:#B83B0B;">MỨC GIẢM ÁP DỤNG</div>
      <div style="font-size:46px;font-weight:900;line-height:1.15;margin-top:8px;" data-var-text="${vNum}">GIẢM 20% • TỐI ĐA 2 TRIỆU</div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card green" id="s05-cta" style="padding:18px 42px;border-radius:999px;box-shadow:8px 8px 0 #F5C518;">
        <div style="font-size:29px;font-weight:900;color:#F5C518;" data-var-text="${cta}">CHỈ CẦN ẤN VÀO THÔI LÀ ĐÃ ỦNG HỘ RỒI!</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s05-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s05-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s05-player', 0.16, { scale: 0.96 }, { scale: 1 }, 0.42);
    gsap.set(q('#s05-ripple'), { autoAlpha: 0, scale: 0.5, transformOrigin: '72px 634px' });
    tl.to('#s05-cursor', { x: -468, y: 386, duration: 1.15, ease: 'power2.inOut' }, 2.15);
    tl.to('#s05-tag-btn', { scale: 0.92, duration: 0.12 }, 3.30);
    tl.to('#s05-tag-btn', { scale: 1.04, duration: 0.18, ease: 'back.out(2)' }, 3.42);
    tl.fromTo('#s05-ripple', { autoAlpha: 1, scale: 0.6 }, { autoAlpha: 0, scale: 2.3, duration: 0.55, ease: 'power2.out', immediateRender: false }, 3.32);
    popIn('#s05-vhead', 8.80, { x: 34 }, { x: 0 }, 0.45);
    popIn('#s05-vbig', 11.40, { scale: 0.86, y: 20 }, { scale: 1, y: 0 }, 0.48, 'back.out(1.6)');
    popIn('#s05-cta', 16.00, { y: 26 }, { y: 0 }, 0.44);
  `;
  return wrapScene(num, "YouTube Shopping × Shopee CTA", dur, bodyHtml, js);
}

// #06 (01:05.35 - 01:23.00): Cách B — Nghịch lý Galaxy Ultra to nặng vs S27 Pro
function scene06() {
  return buildWayBScene({
    num: 6,
    title: "Sự Ra Đời Của Galaxy S27 Pro & Nghịch Lý Ultra",
    start: 65.35,
    dur: 17.65,
    broll: "shot-06.mp4",
    kicker: "CHIẾN LƯỢC GALAXY S27 PRO",
    kickerStyle: "dark",
    datePill: "NGHỊCH LÝ NHIỀU NĂM",
    shadow: "green",
    cornerBadges: [
      { t: 2.35, sfx: "ping", top: 108, right: 86, bg: "#F5C518", icon: "phone", text: "SỰ RA ĐỜI GALAXY S27 PRO" },
    ],
    bottomCards: [
      { t: 8.40, sfx: "click", variant: "green", icon: "camera", title: "MUỐN: CAMERA 200 MP + TINH TÚY", sub: "Những công nghệ đầu bảng của Samsung" },
      { t: 13.20, sfx: "warn", variant: "orange", icon: "alert", title: "BUỘC MUA ULTRA: TO • NẶNG • CẤN TAY", sub: "Trải nghiệm cồng kềnh với người thích máy gọn" },
    ],
  });
}

// #07 (01:23.00 - 01:42.58): Cách B — iPhone Pro & Chèn khe giữa S27+ và S27 Ultra
function scene07() {
  const stepKey = regVar("s07_steps", "Cảnh 07 — Thước phân bậc", "S27   →   S27+   →   GALAXY S27 PRO   →   S27 ULTRA");
  return buildWayBScene({
    num: 7,
    title: "Đối Thủ Trực Diện iPhone Pro",
    start: 83.00,
    dur: 19.58,
    broll: "shot-07.mp4",
    kicker: "LẤP KHOẢNG TRỐNG PHÂN KHÚC",
    kickerStyle: "pink",
    datePill: "ĐỐI ĐẦU IPHONE PRO",
    shadow: "pink",
    winRect: { left: 220, top: 96, width: 1480, height: 832 },
    cornerBadges: [
      { t: 3.30, sfx: "warn", top: 120, left: 86, bg: "#E85A1F", icon: "alert", text: "S / S+ GỌN NHƯNG BỊ CẮT PHẦN CỨNG" },
      { t: 10.10, sfx: "ping", top: 120, right: 86, bg: "#F06CA8", icon: "phone", text: "ĐỐI THỦ TRỰC DIỆN: iPHONE PRO" },
    ],
    extraHtml: `
      <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:22px;">
        <div class="cm-card yellow" id="s07-ladder" data-layout-allow-overlap data-layout-allow-occlusion style="padding:14px 36px;border-radius:999px;box-shadow:8px 8px 0 #136636;display:flex;align-items:center;gap:14px;">
          ${ICONS.check}
          <span style="font-size:26px;font-weight:900;letter-spacing:0.015em;" data-var-text="${stepKey}">S27   →   S27+   →   GALAXY S27 PRO   →   S27 ULTRA</span>
        </div>
      </div>
    `,
    extraJs: `popIn('#s07-ladder', 14.00, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);`,
  });
}

// #08 (01:42.58 - 01:55.60): Cách B — Bản dựng CAD & Dummy 6,5" vs 6,9"
function scene08() {
  return buildWayBScene({
    num: 8,
    title: "Bản Dựng CAD: S27 Pro 6,5 inch vs Ultra 6,9 inch",
    start: 102.58,
    dur: 13.02,
    broll: "shot-08.mp4",
    kicker: "BẢN DỰNG CAD & MÔ HÌNH",
    kickerStyle: "cream",
    datePill: "TỶ LỆ KÍCH THƯỚC",
    shadow: "green",
    winRect: { left: 320, top: 138, width: 1280, height: 720 },
    sideCards: [
      { t: 5.00, sfx: "ping", variant: "green", left: 68, top: 360, width: 320, numSize: 40, icon: "phone", title: "6,5 INCH", sub: "Galaxy S27 Pro — Gọn vừa tay" },
      { t: 9.85, sfx: "slam", variant: "orange", right: 68, top: 360, width: 320, numSize: 40, icon: "phone", title: "6,9 INCH", sub: "Galaxy S27 Ultra — Khổng lồ" },
    ],
    bottomCards: [
      { t: 6.20, sfx: "click", variant: "yellow", title: "NGOẠI HÌNH S27 PRO NHƯ ULTRA THU GỌN", sub: "Cầm nắm thoải mái nhưng giữ ngôn ngữ thiết kế đầu bảng" },
    ],
  });
}

// #09 (01:55.60 - 02:12.80): Full Motion #8 card-sorter-meter + Evidence (Notebookcheck & Android Central)
function scene09() {
  const num = 9, start = 115.60, dur = 17.20;
  const k = regVar("s09_k", "Cảnh 09 — Nhãn phân tầng", "PHÂN HÓA ĐỘI HÌNH 2027");
  const d = regVar("s09_d", "Cảnh 09 — Nguồn tin", "NOTEBOOKCHECK & ANDROID CENTRAL");
  const lo = regVar("s09_lo", "Cảnh 09 — Tầng thấp", "S27 & S27+ TIÊU CHUẨN");
  const hi = regVar("s09_hi", "Cảnh 09 — Tầng cao", "S27 PRO & S27 ULTRA");
  const gap = regVar("s09_gap", "Cảnh 09 — Khoảng cách", "DỒN PHẦN CỨNG XỊN NHẤT • KHOẢNG CÁCH RỘNG HƠN BAO GIỜ HẾT");

  queueSfx(start, 0.70, "ping");
  queueSfx(start, 4.70, "notify");
  queueSfx(start, 6.40, "notify");
  queueSfx(start, 12.10, "whoosh");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s09-k">${ICONS.alert}<span data-var-text="${k}">PHÂN HÓA ĐỘI HÌNH 2027</span></div>
      <div class="cm-date-pill" id="s09-d"><span data-var-text="${d}">NOTEBOOKCHECK &amp; ANDROID CENTRAL</span></div>
    </div>

    <!-- Hardware Separation Meter SVG + Cards -->
    <div id="s09-stage" data-layout-allow-overlap style="position:absolute;left:76px;top:148px;width:1050px;height:760px;z-index:3;">
      <svg viewBox="0 0 1050 760" width="1050" height="760">
        <rect x="10" y="10" width="1030" height="740" rx="24" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
        <!-- Meter vertical axis -->
        <line x1="525" y1="90" x2="525" y2="660" stroke="#0F0F0F" stroke-width="4" stroke-dasharray="10 8"/>
        <!-- Widening gap double arrow -->
        <g id="s09-gap-arrow">
          <line x1="275" y1="380" x2="775" y2="380" stroke="#E85A1F" stroke-width="10" stroke-linecap="round"/>
          <polygon points="285,360 245,380 285,400" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
          <polygon points="765,360 805,380 765,400" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
        </g>
      </svg>

      <!-- Low tier card (left-bottom) -->
      <div class="cm-card" id="s09-lo" data-layout-allow-overlap style="position:absolute;left:56px;bottom:76px;width:410px;background:#E4DCC4;padding:24px;">
        <div style="font-size:18px;font-weight:900;color:#8F2900;">TIN BUỒN • BỊ CẮT GIẢM</div>
        <div style="font-size:32px;font-weight:900;margin-top:8px;" data-var-text="${lo}">S27 &amp; S27+ TIÊU CHUẨN</div>
        <div class="cm-sub" style="margin-top:8px;">Giữ cấu hình cơ bản, ít đột phá phần cứng</div>
      </div>

      <!-- High tier card (right-top) -->
      <div class="cm-card green" id="s09-hi" data-layout-allow-overlap style="position:absolute;right:56px;top:64px;width:430px;padding:24px;box-shadow:10px 10px 0 #F5C518;">
        <div style="font-size:18px;font-weight:900;color:#FFE373;">TIN VUI • NÂNG CẤP ĐỈNH CAO</div>
        <div style="font-size:32px;font-weight:900;color:#EFE9D9;margin-top:8px;" data-var-text="${hi}">S27 PRO &amp; S27 ULTRA</div>
        <div class="cm-sub" style="margin-top:8px;">Hưởng trọn cảm biến &amp; công nghệ cao cấp nhất</div>
      </div>

      <!-- Gap pill -->
      <div class="cm-card yellow" id="s09-gap" data-layout-allow-overlap style="position:absolute;left:56px;right:56px;bottom:20px;padding:10px 18px;text-align:center;border-radius:14px;">
        <span style="font-size:20px;font-weight:900;" data-var-text="${gap}">DỒN PHẦN CỨNG XỊN NHẤT • KHOẢNG CÁCH RỘNG HƠN BAO GIỜ HẾT</span>
      </div>
    </div>

    <!-- Verified 200 OK News Clippings on right column -->
    <div class="cm-evidence-paper" id="s09-ev1" data-layout-allow-overlap style="position:absolute;right:76px;top:164px;width:670px;">
      <div class="cm-masthead"><span>NOTEBOOKCHECK</span><span>10/11/2026</span></div>
      <div style="font-size:24px;font-weight:900;line-height:1.3;">
        “Samsung Galaxy S27 series: <span class="cm-hl-yellow">Good camera news for Pro and Ultra</span>, bad news for S27 and S27+”
      </div>
    </div>

    <div class="cm-evidence-paper" id="s09-ev2" data-layout-allow-overlap style="position:absolute;right:76px;top:495px;width:670px;box-shadow:10px 10px 0 #E85A1F;">
      <div class="cm-masthead"><span>ANDROID CENTRAL</span><span>11/2026</span></div>
      <div style="font-size:24px;font-weight:900;line-height:1.3;">
        “Samsung is <span class="cm-hl-yellow">betting big on Galaxy S27 Pro</span> and Galaxy S27 Ultra”
      </div>
    </div>
  `;

  const js = `
    popIn('#s09-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s09-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s09-stage', 0.16, { scale: 0.96 }, { scale: 1 }, 0.42);
    popIn('#s09-hi', 0.70, { y: 40, scale: 0.92 }, { y: -14, scale: 1 }, 0.48);
    popIn('#s09-lo', 2.45, { y: -20 }, { y: 12 }, 0.45);
    popIn('#s09-ev1', 4.65, { x: 32, rotation: 2 }, { x: 0, rotation: -1 }, 0.46);
    popIn('#s09-ev2', 6.35, { x: 32, rotation: -2 }, { x: 0, rotation: 1 }, 0.46);
    popIn('#s09-gap-arrow', 12.00, { scaleX: 0.3, transformOrigin: 'center center' }, { scaleX: 1 }, 0.65);
    popIn('#s09-gap', 12.15, { y: 18 }, { y: 0 }, 0.44);
  `;
  return wrapScene(num, "Phân Tầng S27 Pro & Ultra vs S27 / S27+", dur, bodyHtml, js);
}

// #10 (02:12.80 - 02:33.94): Cách B — Đảo camera thanh ngang + Mint/SamMobile
function scene10() {
  return buildWayBScene({
    num: 10,
    title: "Chuyển Sang Cụm Đảo Camera Thanh Ngang",
    start: 132.80,
    dur: 21.14,
    broll: "shot-10.mp4",
    kicker: "THIẾT KẾ MẶT LƯNG MỚI",
    kickerStyle: "orange",
    datePill: "CUỐI THÁNG 11 • RÒ RỈ",
    shadow: "orange",
    cornerBadges: [
      { t: 1.95, sfx: "click", top: 112, left: 86, bg: "#FBF7EC", icon: "camera", text: "ỐNG KÍNH RỜI RẠC (ĐỜI CŨ)" },
    ],
    miniClip: {
      t: 12.50,
      top: 110,
      right: 84,
      width: 540,
      source: "MINT & SAMMOBILE",
      date: "11/2026",
      headline: "Galaxy S27 Pro & Ultra chuyển sang cụm đảo camera thanh ngang cực nổi bật",
    },
    bottomCards: [
      { t: 17.65, sfx: "ping", variant: "yellow", icon: "camera", title: "CỤM ĐẢO CAMERA DẠNG THANH NGANG", sub: "Áp dụng cho cả Galaxy S27 Pro lẫn Galaxy S27 Ultra" },
    ],
  });
}

// #11 (02:33.94 - 02:43.92): Full Motion #34 chat-debate-thread
function scene11() {
  const num = 11, start = 153.94, dur = 9.98;
  const k = regVar("s11_k", "Cảnh 11 — Tranh luận cộng đồng", "NGOẠI HÌNH MỚI CHIA RẼ FAN");
  const d = regVar("s11_d", "Cảnh 11 — Góc phân tích", "HAI LUỒNG Ý KIẾN");
  const pro = regVar("s11_pro", "Cảnh 11 — Phe khen", "PHE KHEN: MỚI MẺ, GỌN GÀNG VÀ LẠ MẮT HƠN!");
  const con = regVar("s11_con", "Cảnh 11 — Phe chê", "PHE CHÊ: THÔ, MẤT CHẤT RIÊNG TRUYỀN THỐNG!");
  const core = regVar("s11_core", "Cảnh 11 — Kết luận phân tích", "GIẢI QUYẾT TRIỆT ĐỂ 3 BÀI TOÁN KỸ THUẬT LỚN");

  queueSfx(start, 1.45, "pop");
  queueSfx(start, 3.05, "warn");
  queueSfx(start, 8.05, "ping");

  const thumbUp = `<svg viewBox="0 0 32 32" width="28" height="28"><path d="M4 15 H10 V28 H4 Z M10 15 L15 5 C17 5 18 7 18 11 H26 C28 11 29 13 28 16 L26 25 C25 27 23 28 21 28 H10 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/></svg>`;
  const thumbDown = `<svg viewBox="0 0 32 32" width="28" height="28"><path d="M4 4 H10 V17 H4 Z M10 17 L15 27 C17 27 18 25 18 21 H26 C28 21 29 19 28 16 L26 7 C25 5 23 4 21 4 H10 Z" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/></svg>`;

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker pink" id="s11-k">${ICONS.camera}<span data-var-text="${k}">NGOẠI HÌNH MỚI CHIA RẼ FAN</span></div>
      <div class="cm-date-pill" id="s11-d"><span data-var-text="${d}">HAI LUỒNG Ý KIẾN</span></div>
    </div>

    <!-- Debate Arena Stage (~58% area) -->
    <div id="s11-arena" data-layout-allow-overlap style="position:absolute;left:130px;top:156px;width:1660px;height:560px;border-radius:26px;border:5px solid #0F0F0F;background:#FBF7EC;box-shadow:12px 12px 0 #136636;z-index:2;">
      <!-- Central divider SVG -->
      <svg viewBox="0 0 1660 560" width="1660" height="560" style="position:absolute;inset:0;">
        <line x1="830" y1="44" x2="830" y2="516" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="14 10"/>
        <circle cx="830" cy="280" r="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <text x="830" y="294" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34">VS</text>
      </svg>

      <!-- Left praise chat bubble -->
      <div class="cm-card green" id="s11-pro" data-layout-allow-overlap style="position:absolute;left:56px;top:96px;width:670px;padding:30px;border-radius:24px;box-shadow:10px 10px 0 #0F0F0F;">
        <div style="display:flex;align-items:center;gap:12px;color:#FFE373;font-size:20px;font-weight:900;">
          ${thumbUp}<span>LUỒNG ỦNG HỘ</span>
        </div>
        <div style="font-size:34px;font-weight:900;color:#EFE9D9;margin-top:14px;line-height:1.25;" data-var-text="${pro}">PHE KHEN: MỚI MẺ, GỌN GÀNG VÀ LẠ MẮT HƠN!</div>
      </div>

      <!-- Right critique chat bubble -->
      <div class="cm-card orange" id="s11-con" data-layout-allow-overlap style="position:absolute;right:56px;top:210px;width:670px;padding:30px;border-radius:24px;box-shadow:10px 10px 0 #0F0F0F;">
        <div style="display:flex;align-items:center;gap:12px;font-size:20px;font-weight:900;">
          ${thumbDown}<span>LUỒNG PHẢN ĐỐI</span>
        </div>
        <div style="font-size:34px;font-weight:900;margin-top:14px;line-height:1.25;" data-var-text="${con}">PHE CHÊ: THÔ, MẤT CHẤT RIÊNG TRUYỀN THỐNG!</div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:36px;">
      <div class="cm-card yellow" id="s11-core" style="padding:20px 44px;box-shadow:10px 10px 0 #E85A1F;display:flex;align-items:center;gap:16px;">
        ${ICONS.check}
        <span style="font-size:32px;font-weight:900;" data-var-text="${core}">GIẢI QUYẾT TRIỆT ĐỂ 3 BÀI TOÁN KỸ THUẬT LỚN</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s11-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s11-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s11-arena', 0.16, { scale: 0.96 }, { scale: 1 }, 0.40);
    popIn('#s11-pro', 1.40, { x: -34, scale: 0.92 }, { x: 0, scale: 1 }, 0.44);
    popIn('#s11-con', 3.00, { x: 34, scale: 0.92 }, { x: 0, scale: 1 }, 0.44);
    popIn('#s11-core', 8.00, { y: 26, scale: 0.93 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Tranh Luận Hai Phe Khen Chê Cụm Camera", dur, bodyHtml, js);
}

// #12 (02:43.92 - 02:58.06): Cách B — 3 bài toán kỹ thuật của cụm Camera Bar
function scene12() {
  return buildWayBScene({
    num: 12,
    title: "3 Bài Toán Kỹ Thuật Của Cụm Camera Bar",
    start: 163.92,
    dur: 14.14,
    broll: "shot-12.mp4",
    kicker: "3 BÀI TOÁN KỸ THUẬT",
    kickerStyle: "dark",
    datePill: "LỢI ÍCH THỰC TẾ",
    shadow: "yellow",
    bottomCards: [
      { t: 0.55, sfx: "click", variant: "yellow", icon: "cpu", fontSize: 21, title: "01 TẠO KHÔNG GIAN BÊN TRONG", sub: "Chỗ cho cảm biến & linh kiện mới" },
      { t: 4.05, sfx: "pop", variant: "cream", icon: "check", fontSize: 21, title: "02 GIẢM CẬP KÊNH MẶT BÀN", sub: "Cân bằng máy khi đặt nằm ngang" },
      { t: 9.60, sfx: "ping", variant: "green", icon: "magnet", fontSize: 21, title: "03 GẮN NAM CHÂM KHÔNG CẤN", sub: "Tối ưu mặt lưng cho phụ kiện từ tính" },
    ],
  });
}

// #13 (02:58.06 - 03:12.62): Cách B — Mặt trước S27 Ultra + Privacy Display (TUÂN THỦ A2)
function scene13() {
  return buildWayBScene({
    num: 13,
    title: "Màn Hình 6,9\", Bút S Pen & Privacy Display Nâng Cấp",
    start: 178.06,
    dur: 14.56,
    broll: "shot-13.mp4",
    kicker: "GALAXY S27 ULTRA • MẶT TRƯỚC",
    kickerStyle: "yellow",
    datePill: "HIỂN THỊ & BẢO MẬT",
    shadow: "green",
    cornerBadges: [
      { t: 2.80, sfx: "pop", top: 112, left: 86, bg: "#F5C518", icon: "phone", text: "6,9 INCH SÁNG HƠN" },
      { t: 5.10, sfx: "click", top: 112, right: 86, bg: "#136636", icon: "pen", text: "BÚT S PEN ĐẶC TRƯNG" },
    ],
    bottomCards: [
      { t: 9.35, sfx: "ping", variant: "green", icon: "eye", fontSize: 25, title: "PRIVACY DISPLAY NÂNG CẤP MẠNH MẼ", sub: "Chống nhìn trộm hiệu quả khi làm việc hay mở ngân hàng nơi công cộng" },
    ],
  });
}

// #14 (03:12.62 - 03:29.50): Cách B — Pin Silicon-Carbon Trung Quốc 6.000-7.000 vs Samsung cũ 5.000/45W
function scene14() {
  return buildWayBScene({
    num: 14,
    title: "Bước Ngoặt Pin Sau Nhiều Năm Trung Thành 5.000 mAh",
    start: 192.62,
    dur: 16.88,
    broll: "shot-14.mp4",
    kicker: "CÚ NHẢY VỌT PIN & SẠC",
    kickerStyle: "dark",
    datePill: "SAMFAN VỠ ÒA",
    shadow: "orange",
    cornerBadges: [
      { t: 1.90, sfx: "ping", top: 110, right: 86, bg: "#F5C518", icon: "battery", text: "PIN 5.700 mAh • SẠC 60W" },
    ],
    bottomCards: [
      { t: 9.80, sfx: "click", variant: "yellow", flag: "CN", title: "HÃNG TRUNG QUỐC: 6.000 – 7.000 mAh", sub: "Cuộc đua pin dung lượng lớn nhiều năm qua" },
      { t: 13.30, sfx: "warn", variant: "orange", icon: "battery", title: "SAMSUNG CŨ: 5.000 mAh • SẠC 45W", sub: "Giữ nguyên nhiều thế hệ trước 2027" },
    ],
  });
}

// #15 (03:29.50 - 03:55.84): Full Motion #16 physics-stress-test (A1 = PA1: 5.700/5.534 & 5.240/5.087 — NO "công suất")
function scene15() {
  const num = 15, start = 209.50, dur = 26.34;
  const k = regVar("s15_k", "Cảnh 15 — Chứng nhận 3C", "CHỨNG NHẬN 3C • THÁNG 11/2026");
  const d = regVar("s15_d", "Cảnh 15 — Trạng thái", "MỞ KHÓA GIỚI HẠN NĂNG LƯỢNG");
  const uCap = regVar("s15_uc", "Cảnh 15 — Pin S27 Ultra", "5.700 mAh");
  const uRat = regVar("s15_ur", "Cảnh 15 — Định mức Ultra", "ĐỊNH MỨC: 5.534 mAh");
  const pCap = regVar("s15_pc", "Cảnh 15 — Pin S27 Pro", "5.240 mAh");
  const pRat = regVar("s15_pr", "Cảnh 15 — Định mức Pro", "ĐỊNH MỨC: 5.087 mAh");
  const chg = regVar("s15_chg", "Cảnh 15 — Sạc nhanh", "NÂNG CẤP SẠC NHANH 60W (CẢ 2 MÁY)");

  queueSfx(start, 0.25, "notify");
  queueSfx(start, 4.70, "click");
  queueSfx(start, 9.50, "ping");
  queueSfx(start, 17.10, "ping");
  queueSfx(start, 23.60, "sparkle");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s15-k">${ICONS.shield}<span data-var-text="${k}">CHỨNG NHẬN 3C • THÁNG 11/2026</span></div>
      <div class="cm-date-pill" id="s15-d"><span data-var-text="${d}">MỞ KHÓA GIỚI HẠN NĂNG LƯỢNG</span></div>
    </div>

    <!-- Dual Battery Cells + Unlock Icon + 60W Lightning (62% area) -->
    <div id="s15-lab" data-layout-allow-overlap style="position:absolute;left:130px;top:140px;width:1660px;height:750px;z-index:2;">
      <svg viewBox="0 0 1660 750" width="1660" height="750">
        <!-- Left Ultra Battery Shell -->
        <rect x="200" y="68" width="140" height="30" rx="10" fill="#0F0F0F"/>
        <rect x="90" y="96" width="360" height="530" rx="28" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="6"/>
        <rect id="s15-fill-ultra" x="114" y="120" width="312" height="482" rx="18" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="3.5"/>

        <!-- Right Pro Battery Shell -->
        <rect x="1320" y="92" width="140" height="30" rx="10" fill="#0F0F0F"/>
        <rect x="1210" y="120" width="360" height="506" rx="28" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="6"/>
        <rect id="s15-fill-pro" x="1234" y="170" width="312" height="432" rx="18" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="3.5"/>

        <!-- Center Unlock Shackle + 60W Bolt -->
        <g id="s15-lock">
          <path d="M775 190 V135 A55 55 0 0 1 885 135 V165" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round"/>
          <rect x="750" y="185" width="160" height="125" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="830" cy="240" r="16" fill="#0F0F0F"/>
          <rect x="822" y="246" width="16" height="30" rx="6" fill="#0F0F0F"/>
        </g>

        <!-- Power lines linking center bolt to both cells -->
        <g id="s15-bolt-group">
          <line x1="450" y1="420" x2="1210" y2="420" stroke="#E85A1F" stroke-width="10" stroke-dasharray="18 12"/>
          <polygon points="848,340 778,430 826,430 806,515 888,412 838,412" fill="#F5C518" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>
      </svg>

      <!-- Left Ultra Spec Card -->
      <div class="cm-card" id="s15-card-u" data-layout-allow-overlap style="position:absolute;left:104px;top:172px;width:332px;padding:18px 16px;text-align:center;box-shadow:8px 8px 0 #F5C518;">
        <div style="font-size:20px;font-weight:900;color:#136636;">GALAXY S27 ULTRA</div>
        <div style="font-size:46px;font-weight:900;line-height:1.15;margin-top:8px;" data-var-text="${uCap}">5.700 mAh</div>
        <div id="s15-u-rat" style="margin-top:12px;padding:8px 10px;border-radius:12px;background:#F5C518;border:3px solid #0F0F0F;font-size:19px;font-weight:900;white-space:nowrap;" data-var-text="${uRat}">ĐỊNH MỨC: 5.534 mAh</div>
      </div>

      <!-- Right Pro Spec Card -->
      <div class="cm-card" id="s15-card-p" data-layout-allow-overlap style="position:absolute;right:104px;top:198px;width:332px;padding:18px 16px;text-align:center;box-shadow:8px 8px 0 #E85A1F;">
        <div style="font-size:20px;font-weight:900;color:#136636;">GALAXY S27 PRO</div>
        <div style="font-size:46px;font-weight:900;line-height:1.15;margin-top:8px;" data-var-text="${pCap}">5.240 mAh</div>
        <div id="s15-p-rat" style="margin-top:12px;padding:8px 10px;border-radius:12px;background:#EFE9D9;border:3px solid #0F0F0F;font-size:19px;font-weight:900;white-space:nowrap;" data-var-text="${pRat}">ĐỊNH MỨC: 5.087 mAh</div>
      </div>

      <!-- Dev Duniya 3C citation badge center top -->
      <div class="cm-evidence-paper" id="s15-dev" data-layout-allow-overlap style="position:absolute;left:575px;top:24px;width:510px;padding:14px 20px;">
        <div class="cm-masthead" style="margin-bottom:6px;padding-bottom:6px;"><span>CHỨNG NHẬN 3C • DEV DUNIYA</span><span>02/11/2026</span></div>
        <div style="font-size:19px;font-weight:900;">Rò rỉ 2 mã pin mới của Samsung dòng 2027</div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:32px;">
      <div class="cm-card yellow" id="s15-chg" style="padding:18px 46px;border-radius:999px;box-shadow:10px 10px 0 #136636;display:flex;align-items:center;gap:14px;">
        ${ICONS.bolt}
        <span style="font-size:32px;font-weight:900;" data-var-text="${chg}">NÂNG CẤP SẠC NHANH 60W (CẢ 2 MÁY)</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s15-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s15-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s15-dev', 0.25, { y: -16 }, { y: 0 }, 0.42);
    popIn('#s15-lock', 4.65, { scale: 0.85 }, { scale: 1 }, 0.45);
    tl.fromTo('#s15-fill-ultra', { scaleY: 0.08, transformOrigin: 'bottom center' }, { scaleY: 1, duration: 1.4, ease: 'power3.out' }, 7.70);
    popIn('#s15-card-u', 7.75, { scale: 0.88, y: 18 }, { scale: 1, y: 0 }, 0.45);
    popIn('#s15-u-rat', 11.40, { scale: 0.88 }, { scale: 1 }, 0.38);
    tl.fromTo('#s15-fill-pro', { scaleY: 0.08, transformOrigin: 'bottom center' }, { scaleY: 1, duration: 1.3, ease: 'power3.out' }, 15.45);
    popIn('#s15-card-p', 15.50, { scale: 0.88, y: 18 }, { scale: 1, y: 0 }, 0.45);
    popIn('#s15-p-rat', 19.10, { scale: 0.88 }, { scale: 1 }, 0.38);
    popIn('#s15-bolt-group', 23.50, { scale: 0.7 }, { scale: 1 }, 0.42, 'back.out(1.8)');
    popIn('#s15-chg', 23.60, { y: 24, scale: 0.92 }, { y: 0, scale: 1 }, 0.44);
  `;
  return wrapScene(num, "Chứng Nhận Pin 3C & Sạc 60W (A1 = PA1)", dur, bodyHtml, js);
}

// #16 (03:55.84 - 04:13.44): Cách B — +700 mAh + Chip 2nm → Đọ ngang iPhone 18 Pro Max (Ad-lib B2)
function scene16() {
  return buildWayBScene({
    num: 16,
    title: "Pin +700 mAh & Chip 2nm Đọ Ngang iPhone 18 Pro Max",
    start: 235.84,
    dur: 17.60,
    broll: "shot-16.mp4",
    kicker: "THỜI LƯỢNG PIN THỰC TẾ",
    kickerStyle: "pink",
    datePill: "TIẾN TRÌNH 2nm + 5.700 mAh",
    shadow: "pink",
    cornerBadges: [
      { t: 4.85, sfx: "pop", top: 112, left: 86, bg: "#136636", icon: "battery", text: "+700 mAh TRÊN S27 ULTRA" },
      { t: 8.05, sfx: "click", top: 112, right: 86, bg: "#F5C518", icon: "cpu", text: "+ CHIP 2nm TIẾT KIỆM PIN" },
    ],
    bottomCards: [
      { t: 14.65, sfx: "ping", variant: "pink", icon: "bolt", fontSize: 27, title: "ĐỌ NGANG VỚI IPHONE 18 PRO MAX", sub: "Mở ra trang mới cho thời lượng sử dụng dòng Galaxy Ultra" },
    ],
  });
}

// #17 (04:13.44 - 04:22.25): Full Motion #27 exploded-layer-stack
function scene17() {
  const num = 17, start = 253.44, dur = 8.81;
  const k = regVar("s17_k", "Cảnh 17 — Cuộc chiến chip", "CUỘC CHIẾN VI XỬ LÝ 2027");
  const d = regVar("s17_d", "Cảnh 17 — Câu hỏi", "CHIA HAI CHIẾN TUYẾN");
  const uChip = regVar("s17_uc", "Cảnh 17 — Chip Ultra", "S27 ULTRA • ĐỘC QUYỀN SNAPDRAGON");
  const pChip = regVar("s17_pc", "Cảnh 17 — Chip Pro", "S27 PRO • DÙNG EXYNOS 2700");

  queueSfx(start, 0.50, "whoosh");
  queueSfx(start, 4.10, "ping");
  queueSfx(start, 6.80, "pop");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s17-k">${ICONS.cpu}<span data-var-text="${k}">CUỘC CHIẾN VI XỬ LÝ 2027</span></div>
      <div class="cm-date-pill" id="s17-d"><span data-var-text="${d}">CHIA HAI CHIẾN TUYẾN</span></div>
    </div>

    <!-- Dual Isometric Exploded Layer Phones (~60% frame) -->
    <div id="s17-stage" data-layout-allow-overlap style="position:absolute;left:130px;top:150px;width:1660px;height:680px;z-index:2;">
      <svg viewBox="0 0 1660 680" width="1660" height="680">
        <!-- Stack Top Labels -->
        <rect x="260" y="18" width="300" height="44" rx="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
        <text x="410" y="48" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">GALAXY S27 ULTRA</text>
        <rect x="1100" y="18" width="300" height="44" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
        <text x="1250" y="48" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">GALAXY S27 PRO</text>

        <!-- LEFT EXPLODED STACK: S27 ULTRA -->
        <g id="s17-u-back">
          <polygon points="150,430 430,320 670,420 390,530" fill="#2A2A2E" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>
        <g id="s17-u-board">
          <polygon points="150,310 430,200 670,300 390,410" fill="#136636" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
          <!-- Snapdragon die -->
          <polygon points="335,280 430,242 505,274 410,312" fill="#E85A1F" stroke="#F5C518" stroke-width="4" stroke-linejoin="round"/>
        </g>
        <g id="s17-u-glass">
          <polygon points="150,185 430,75 670,175 390,285" fill="#FBF7EC" fill-opacity="0.88" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>

        <!-- Center VS Badge -->
        <circle cx="830" cy="310" r="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <text x="830" y="324" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="32">VS</text>

        <!-- RIGHT EXPLODED STACK: S27 PRO -->
        <g id="s17-p-back">
          <polygon points="990,430 1270,320 1510,420 1230,530" fill="#2A2A2E" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>
        <g id="s17-p-board">
          <polygon points="990,310 1270,200 1510,300 1230,410" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
          <!-- Exynos die -->
          <polygon points="1175,280 1270,242 1345,274 1250,312" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" stroke-linejoin="round"/>
        </g>
        <g id="s17-p-glass">
          <polygon points="990,185 1270,75 1510,175 1230,285" fill="#FBF7EC" fill-opacity="0.88" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:36px;">
      <div class="cm-card orange" id="s17-ucard" style="flex:1;max-width:780px;padding:18px 28px;display:flex;align-items:center;gap:14px;">
        ${ICONS.cpu}
        <div style="font-size:28px;font-weight:900;" data-var-text="${uChip}">S27 ULTRA • ĐỘC QUYỀN SNAPDRAGON</div>
      </div>
      <div class="cm-card green" id="s17-pcard" style="flex:1;max-width:780px;padding:18px 28px;display:flex;align-items:center;gap:14px;">
        ${ICONS.cpu}
        <div style="font-size:28px;font-weight:900;color:#F5C518;" data-var-text="${pChip}">S27 PRO • DÙNG EXYNOS 2700</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s17-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s17-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    tl.fromTo(['#s17-u-glass', '#s17-p-glass'], { y: 65 }, { y: -10, duration: 0.9, ease: 'power3.out' }, 0.50);
    tl.fromTo(['#s17-u-back', '#s17-p-back'], { y: -45 }, { y: 12, duration: 0.9, ease: 'power3.out' }, 0.50);
    popIn('#s17-ucard', 4.05, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.44);
    popIn('#s17-pcard', 6.75, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.44);
  `;
  return wrapScene(num, "Giải Phẫu Chip S27 Ultra vs S27 Pro", dur, bodyHtml, js);
}

// #18 (04:22.25 - 04:37.18): Cách B — Samsung Foundry GAA + Notebookcheck Exynos 2700
function scene18() {
  return buildWayBScene({
    num: 18,
    title: "Kỳ Vọng Exynos 2700 Trở Lại Trên Ultra?",
    start: 262.25,
    dur: 14.93,
    broll: "shot-18.mp4",
    kicker: "CHIP CÂY NHÀ LÁ VƯỜN",
    kickerStyle: "green",
    datePill: "HIỆU NĂNG ẤN TƯỢNG",
    shadow: "green",
    miniClip: {
      t: 11.20,
      top: 112,
      right: 84,
      width: 560,
      source: "NOTEBOOKCHECK • GEEKBENCH",
      date: "20/11/2026",
      headline: "Exynos 2700 đạt điểm số ấn tượng — từng đồn quay lại trên S27 Ultra?",
    },
    bottomCards: [
      { t: 7.25, sfx: "ping", variant: "yellow", icon: "cpu", title: "EXYNOS 2700 • SAMSUNG TỰ PHÁT TRIỂN", sub: "Liên tục có tin đồn hiệu năng đủ sức gánh phiên bản Ultra" },
    ],
  });
}

// #19 (04:37.18 - 04:50.44): Cách B — Qualcomm Summit + Nguồn MEECO (TUÂN THỦ A3 — NO FPT SHOP)
function scene19() {
  return buildWayBScene({
    num: 19,
    title: "Nguồn Meeco Hàn Quốc: S27 Ultra Độc Quyền Snapdragon 2nm",
    start: 277.18,
    dur: 13.26,
    broll: "shot-19.mp4",
    kicker: "DIỄN ĐÀN MEECO (HÀN QUỐC) • 25–26/11",
    kickerStyle: "cream",
    flags: ["KR"],
    datePill: "BÁO CÁO MỚI NHẤT",
    shadow: "orange",
    cornerBadges: [
      { t: 1.70, sfx: "notify", top: 112, right: 86, bg: "#F5C518", flag: "KR", text: "MEECO • 25–26/11" },
    ],
    bottomCards: [
      { t: 8.30, sfx: "ping", variant: "orange", icon: "cpu", fontSize: 25, title: "SNAPDRAGON 8 ELITE EXTREME GEN 6 (2nm)", sub: "Galaxy S27 Ultra chạy độc quyền trên toàn cầu" },
    ],
  });
}

// #20 (04:50.44 - 05:04.35): Full Motion #22 funnel-sankey-flow (Samsung Foundry Yield Bottleneck)
function scene20() {
  const num = 20, start = 290.44, dur = 13.91;
  const k = regVar("s20_k", "Cảnh 20 — Nguyên nhân thật sự", "VÌ SAO KHÔNG PHẢI DO EXYNOS YẾU?");
  const d = regVar("s20_d", "Cảnh 20 — Nút thắt sản lượng", "NÚT THẮT SAMSUNG FOUNDRY");
  const fab = regVar("s20_fab", "Cảnh 20 — Nhà máy", "NHÀ MÁY ĐÚC CHIP SAMSUNG FOUNDRY");
  const okTxt = regVar("s20_ok", "Cảnh 20 — Đủ cung", "ĐỦ CUNG BỘ BA");
  const noTxt = regVar("s20_no", "Cảnh 20 — Nghẽn van", "CHƯA ĐỦ GÁNH DOANH SỐ KHỔNG LỒ CỦA ULTRA");

  queueSfx(start, 0.20, "whoosh");
  queueSfx(start, 3.30, "click");
  queueSfx(start, 7.55, "ding");
  queueSfx(start, 11.00, "warn");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s20-k">${ICONS.cpu}<span data-var-text="${k}">VÌ SAO KHÔNG PHẢI DO EXYNOS YẾU?</span></div>
      <div class="cm-date-pill" id="s20-d"><span data-var-text="${d}">NÚT THẮT SAMSUNG FOUNDRY</span></div>
    </div>

    <!-- Sankey Pipeline SVG (62% frame) -->
    <div id="s20-stage" data-layout-allow-overlap style="position:absolute;left:96px;top:145px;width:1728px;height:790px;z-index:2;">
      <svg viewBox="0 0 1728 790" width="1728" height="790">
        <!-- Three green yield pipes -->
        <path id="s20-p1" d="M 460 280 C 700 280, 740 120, 1080 120" fill="none" stroke="#136636" stroke-width="34" stroke-linecap="round" stroke-dasharray="780"/>
        <path id="s20-p2" d="M 460 330 C 700 330, 740 280, 1080 280" fill="none" stroke="#1F8A4C" stroke-width="34" stroke-linecap="round" stroke-dasharray="780"/>
        <path id="s20-p3" d="M 460 380 C 700 380, 740 440, 1080 440" fill="none" stroke="#1F8A4C" stroke-width="34" stroke-linecap="round" stroke-dasharray="780"/>
        <!-- Blocked bottom pipe for Ultra -->
        <path id="s20-p4" d="M 460 470 C 660 470, 700 640, 1080 640" fill="none" stroke="#E85A1F" stroke-width="38" stroke-linecap="round" stroke-dasharray="18 14"/>
        <!-- Valve Red Gate -->
        <g id="s20-valve">
          <circle cx="800" cy="598" r="38" fill="#DC2626" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M782 580 L818 616 M818 580 L782 616" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        </g>
      </svg>

      <!-- Left Foundry Source Block -->
      <div class="cm-card yellow" id="s20-fab" data-layout-allow-overlap style="position:absolute;left:24px;top:170px;width:440px;height:410px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;box-shadow:12px 12px 0 #0F0F0F;">
        ${ICONS.cpu}
        <div style="font-size:19px;font-weight:900;color:#B83B0B;margin-top:12px;">EXYNOS 2700 KHÔNG YẾU</div>
        <div style="font-size:33px;font-weight:900;margin-top:10px;line-height:1.2;" data-var-text="${fab}">NHÀ MÁY ĐÚC CHIP SAMSUNG FOUNDRY</div>
        <div style="margin-top:18px;padding:8px 20px;border-radius:999px;background:#0F0F0F;color:#F5C518;font-size:21px;font-weight:900;">GIỚI HẠN SẢN LƯỢNG</div>
      </div>

      <!-- Top 3 Supplied Cards -->
      <div class="cm-card green" id="s20-t1" data-layout-allow-overlap style="position:absolute;right:40px;top:64px;width:610px;display:flex;align-items:center;justify-content:space-between;padding:18px 28px;">
        <span style="font-size:28px;font-weight:900;color:#EFE9D9;">GALAXY S27</span>
        <span style="display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:900;color:#FFE373;">${ICONS.check} ĐỦ CUNG</span>
      </div>
      <div class="cm-card green" id="s20-t2" data-layout-allow-overlap style="position:absolute;right:40px;top:224px;width:610px;display:flex;align-items:center;justify-content:space-between;padding:18px 28px;">
        <span style="font-size:28px;font-weight:900;color:#EFE9D9;">GALAXY S27+</span>
        <span style="display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:900;color:#FFE373;">${ICONS.check} ĐỦ CUNG</span>
      </div>
      <div class="cm-card green" id="s20-t3" data-layout-allow-overlap style="position:absolute;right:40px;top:384px;width:610px;display:flex;align-items:center;justify-content:space-between;padding:18px 28px;">
        <span style="font-size:28px;font-weight:900;color:#EFE9D9;">GALAXY S27 PRO</span>
        <span style="display:inline-flex;align-items:center;gap:8px;font-size:21px;font-weight:900;color:#FFE373;">${ICONS.check} <span data-var-text="${okTxt}">ĐỦ CUNG BỘ BA</span></span>
      </div>

      <!-- Bottom Ultra Bottleneck Card -->
      <div class="cm-card orange" id="s20-t4" data-layout-allow-overlap style="position:absolute;right:40px;top:548px;width:610px;padding:20px 28px;box-shadow:10px 10px 0 #0F0F0F;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:30px;font-weight:900;">GALAXY S27 ULTRA</span>
          ${ICONS.cross}
        </div>
        <div style="font-size:21px;font-weight:900;margin-top:8px;" data-var-text="${noTxt}">CHƯA ĐỦ GÁNH DOANH SỐ KHỔNG LỒ CỦA ULTRA</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s20-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s20-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s20-fab', 0.16, { x: -30 }, { x: 0 }, 0.45);
    tl.fromTo(['#s20-p1', '#s20-p2', '#s20-p3'], { strokeDashoffset: 780 }, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.out' }, 7.20);
    popIn('#s20-t1', 7.50, { x: 24 }, { x: 0 }, 0.40);
    popIn('#s20-t2', 8.10, { x: 24 }, { x: 0 }, 0.40);
    popIn('#s20-t3', 8.70, { x: 24 }, { x: 0 }, 0.40);
    popIn('#s20-valve', 10.90, { scale: 1.4 }, { scale: 1 }, 0.38, 'back.out(2)');
    popIn('#s20-t4', 11.00, { x: 28, scale: 0.94 }, { x: 0, scale: 1 }, 0.46);
  `;
  return wrapScene(num, "Sankey Nút Thắt Sản Lượng Samsung Foundry", dur, bodyHtml, js);
}

// #21 (05:04.35 - 05:20.14): Full Motion #12 constellation-flowchart + Sforum
function scene21() {
  const num = 21, start = 304.35, dur = 15.79;
  const k = regVar("s21_k", "Cảnh 21 — Phân cấp chip", "PHÂN CẤP HIỆU NĂNG RÕ RÀNG");
  const d = regVar("s21_d", "Cảnh 21 — Nguồn", "SFORUM • 19/11/2026");
  const pro = regVar("s21_pro", "Cảnh 21 — Nhánh S27 Pro", "EXYNOS 2700 HOẶC SD 8 ELITE GEN 6 (TIÊU CHUẨN • TÙY THỊ TRƯỜNG)");
  const ult = regVar("s21_ult", "Cảnh 21 — Nhánh S27 Ultra", "SNAPDRAGON 8 ELITE EXTREME GEN 6 • XUNG NHỊP CAO NHẤT (DUY NHẤT)");

  queueSfx(start, 0.30, "whoosh");
  queueSfx(start, 2.40, "click");
  queueSfx(start, 9.55, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s21-k">${ICONS.cpu}<span data-var-text="${k}">PHÂN CẤP HIỆU NĂNG RÕ RÀNG</span></div>
      <div class="cm-date-pill" id="s21-d"><span data-var-text="${d}">SFORUM • 19/11/2026</span></div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <path id="s21-b1" d="M 960 330 L 960 420 L 490 420 L 490 510" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="700"/>
      <path id="s21-b2" d="M 960 330 L 960 420 L 1430 420 L 1430 510" fill="none" stroke="#136636" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="700"/>
    </svg>

    <div class="cm-card dark" id="s21-root" data-layout-allow-overlap style="position:absolute;left:560px;top:155px;width:800px;height:176px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;box-shadow:10px 10px 0 #E85A1F;z-index:4;">
      <div style="font-size:20px;font-weight:800;color:#F5C518;">PHÂN TẦNG CHIP XỬ LÝ 2027</div>
      <div style="font-size:38px;font-weight:900;color:#EFE9D9;margin-top:8px;">HAI MỨC SỨC MẠNH KHÁC BIỆT</div>
    </div>

    <div class="cm-card yellow" id="s21-left" data-layout-allow-overlap style="position:absolute;left:130px;top:510px;width:720px;height:360px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:10px 10px 0 #0F0F0F;z-index:4;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:36px;font-weight:900;">GALAXY S27 PRO</span>
        ${ICONS.phone}
      </div>
      <div style="font-size:28px;font-weight:900;line-height:1.28;" data-var-text="${pro}">EXYNOS 2700 HOẶC SD 8 ELITE GEN 6 (TIÊU CHUẨN • TÙY THỊ TRƯỜNG)</div>
      <div class="cm-sub">Đáp ứng mượt mà nhu cầu flagship gọn nhẹ</div>
    </div>

    <div class="cm-card green" id="s21-right" data-layout-allow-overlap style="position:absolute;right:130px;top:510px;width:720px;height:360px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:12px 12px 0 #E85A1F;z-index:4;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:36px;font-weight:900;color:#F5C518;">GALAXY S27 ULTRA</span>
        ${ICONS.bolt}
      </div>
      <div style="font-size:28px;font-weight:900;color:#EFE9D9;line-height:1.28;" data-var-text="${ult}">SNAPDRAGON 8 ELITE EXTREME GEN 6 • XUNG NHỊP CAO NHẤT (DUY NHẤT)</div>
      <div class="cm-sub">Lựa chọn duy nhất cho sức mạnh tối đa</div>
    </div>
  `;

  const js = `
    popIn('#s21-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s21-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s21-root', 0.16, { scale: 0.94 }, { scale: 1 }, 0.42);
    tl.fromTo('#s21-b1', { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.out' }, 2.15);
    popIn('#s21-left', 2.40, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
    tl.fromTo('#s21-b2', { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: 0.75, ease: 'power2.out' }, 9.25);
    popIn('#s21-right', 9.55, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.48);
  `;
  return wrapScene(num, "Cây Phân Cấp Chip S27 Pro vs Ultra", dur, bodyHtml, js);
}

// #22 (05:20.14 - 05:39.48): Cách B — Selfie 16 MP & S27 Pro 200 MP + 50 MP + Tom's Guide
function scene22() {
  return buildWayBScene({
    num: 22,
    title: "Selfie 16 MP Mới & S27 Pro Thừa Hưởng 200 MP",
    start: 320.14,
    dur: 19.34,
    broll: "shot-22.mp4",
    kicker: "NÂNG CẤP HỆ THỐNG CAMERA",
    kickerStyle: "pink",
    datePill: "TOM'S GUIDE • RÒ RỈ CAMERA",
    shadow: "pink",
    cornerBadges: [
      { t: 6.95, sfx: "ping", top: 112, right: 86, bg: "#F5C518", icon: "camera", text: "CAMERA SELFIE 16 MP MỚI (CẢ 2 MÁY)" },
    ],
    bottomCards: [
      { t: 14.15, sfx: "click", variant: "green", icon: "camera", fontSize: 25, title: "S27 PRO: CHÍNH 200 MP + GÓC RỘNG 50 MP", sub: "Được Samsung bê nguyên từ phiên bản Ultra sang — cực kỳ hời" },
    ],
  });
}

// #23 (05:39.48 - 06:03.10): Cách B — Phân tách Tele 50 MP 5x vs 10 MP 3x
function scene23() {
  return buildWayBScene({
    num: 23,
    title: "Phân Tách Tele: 50 MP 5x (Ultra) vs 10 MP 3x (Pro)",
    start: 339.48,
    dur: 23.62,
    broll: "shot-23.mp4",
    kicker: "PHÂN TÁCH CAMERA TELE",
    kickerStyle: "orange",
    datePill: "GIỮ ĐẤT SỐNG BẢN ULTRA",
    shadow: "orange",
    bottomCards: [
      { t: 6.00, sfx: "ping", variant: "green", icon: "camera", title: "S27 ULTRA: TELE 50 MP • ZOOM 5X", sub: "Tinh giản ống kính cho gọn gàng, thực dụng hơn" },
      { t: 15.10, sfx: "warn", variant: "orange", icon: "camera", title: "S27 PRO: TELE 10 MP • ZOOM 3X", sub: "Tận dụng phần cứng tele phụ từ Galaxy S26 Ultra" },
    ],
  });
}

// #24 (06:03.10 - 06:23.00): Cách B — Chụp 1x/Siêu rộng vs Đu Concert / Zoom xa
function scene24() {
  return buildWayBScene({
    num: 24,
    title: "1x Hằng Ngày vs Đu Concert & Zoom Tầm Xa",
    start: 363.10,
    dur: 19.90,
    broll: "shot-24.mp4",
    kicker: "SO SÁNH NHU CẦU THỰC TẾ",
    kickerStyle: "yellow",
    datePill: "TEST ZOOM TẦM XA",
    shadow: "green",
    bottomCards: [
      { t: 2.35, sfx: "click", variant: "yellow", icon: "camera", title: "1X & GÓC RỘNG: S27 PRO ≈ ULTRA (9/10)", sub: "Chụp hằng ngày gần như tương đương nhau" },
      { t: 9.55, sfx: "ping", variant: "green", icon: "bolt", title: "ĐU CONCERT • CHÂN DUNG XA: ULTRA ĐẲNG CẤP KHÁC", sub: "Quay chụp chuyên nghiệp vượt trội" },
    ],
  });
}

// #25 (06:23.00 - 06:53.90): Full Motion #6 Comparison Ledger (Exact 6-row PDF Page 5 Spec Table)
function scene25() {
  const num = 25, start = 383.00, dur = 30.90;
  const k = regVar("s25_k", "Cảnh 25 — Câu hỏi kết luận", "MUA S26 ULTRA NGAY HAY CHỜ S27 SERIES?");
  const d = regVar("s25_d", "Cảnh 25 — Tổng hợp", "BẢNG SO SÁNH THÔNG SỐ RÒ RỈ");
  const pFoot = regVar("s25_pf", "Cảnh 25 — Điểm nhấn Pro", "S27 PRO: GỌN 6,5\" • 200 MP • 5.240 mAh");
  const uFoot = regVar("s25_uf", "Cảnh 25 — Điểm nhấn Ultra", "S27 ULTRA: 5.700 mAh • 60W • 2nm EXTREME • CAMERA MỚI");

  queueSfx(start, 0.25, "whoosh");
  queueSfx(start, 7.60, "notify");
  queueSfx(start, 15.40, "ping");
  queueSfx(start, 22.60, "sparkle");

  const css = `
    .s25-table {
      width: 100%;
      border-collapse: separate;
      border-spacing: 0 10px;
      font-size: 22px;
      font-weight: 800;
    }
    .s25-table th {
      background: #0F0F0F;
      color: #EFE9D9;
      padding: 15px 22px;
      text-align: left;
      font-size: 23px;
      font-weight: 900;
    }
    .s25-table th:first-child { border-radius: 14px 0 0 14px; }
    .s25-table th:last-child { border-radius: 0 14px 14px 0; }
    .s25-table td {
      background: #FBF7EC;
      color: #0F0F0F;
      padding: 15px 22px;
      border-top: 3.5px solid #0F0F0F;
      border-bottom: 3.5px solid #0F0F0F;
    }
    .s25-table td:first-child {
      border-left: 3.5px solid #0F0F0F;
      border-radius: 14px 0 0 14px;
      background: #E4DCC4;
      color: #0F0F0F;
      width: 24%;
    }
    .s25-table td:nth-child(2) { width: 38%; }
    .s25-table td:last-child {
      border-right: 3.5px solid #0F0F0F;
      border-radius: 0 14px 14px 0;
      width: 38%;
    }
    .s25-hl-pro td:nth-child(2) { background: #F5C518; }
    .s25-hl-ult td:last-child { background: #136636; color: #EFE9D9; }
  `;

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s25-k">${ICONS.doc}<span data-var-text="${k}">MUA S26 ULTRA NGAY HAY CHỜ S27 SERIES?</span></div>
      <div class="cm-date-pill" id="s25-d"><span data-var-text="${d}">BẢNG SO SÁNH THÔNG SỐ RÒ RỈ</span></div>
    </div>

    <div class="cm-card" id="s25-ledger" data-layout-allow-overlap style="position:absolute;left:96px;top:128px;width:1728px;padding:24px 32px;border-radius:24px;box-shadow:12px 12px 0 #E85A1F;z-index:3;">
      <table class="s25-table">
        <thead>
          <tr>
            <th>THÔNG SỐ RÒ RỈ</th>
            <th style="color:#F5C518;">GALAXY S27 PRO</th>
            <th style="color:#F06CA8;">GALAXY S27 ULTRA</th>
          </tr>
        </thead>
        <tbody>
          <tr id="s25-r1"><td>Màn hình</td><td>6,5 inch (Gọn vừa tay)</td><td>6,9 inch sáng hơn + Privacy Display</td></tr>
          <tr id="s25-r2"><td>Vi xử lý (2nm)</td><td>Exynos 2700 / SD 8 Elite Gen 6</td><td>Snapdragon 8 Elite Extreme Gen 6 (Độc quyền)</td></tr>
          <tr id="s25-r3"><td>Camera sau</td><td>Chính 200 MP + 50 MP + Tele 10 MP (3x)</td><td>Chính 200 MP + 50 MP + Tele 50 MP (5x)</td></tr>
          <tr id="s25-r4"><td>Camera Selfie</td><td>16 MP hoàn toàn mới</td><td>16 MP hoàn toàn mới</td></tr>
          <tr id="s25-r5"><td>Pin &amp; Sạc nhanh</td><td>5.240 mAh (Định mức 5.087) • Sạc 60W</td><td>5.700 mAh (Định mức 5.534) • Sạc 60W</td></tr>
          <tr id="s25-r6"><td>Bút S Pen</td><td>Không tích hợp</td><td>Đặc trưng của dòng Ultra</td></tr>
        </tbody>
      </table>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:28px;">
      <div class="cm-card yellow" id="s25-pf" style="flex:1;padding:15px 24px;text-align:center;">
        <div style="font-size:23px;font-weight:900;" data-var-text="${pFoot}">S27 PRO: GỌN 6,5" • 200 MP • 5.240 mAh</div>
      </div>
      <div class="cm-card green" id="s25-uf" style="flex:1.25;padding:15px 24px;text-align:center;">
        <div style="font-size:23px;font-weight:900;color:#F5C518;" data-var-text="${uFoot}">S27 ULTRA: 5.700 mAh • 60W • 2nm EXTREME • CAMERA MỚI</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s25-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s25-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s25-ledger', 7.45, { y: 26, scale: 0.96 }, { y: 0, scale: 1 }, 0.50);
    popIn('#s25-pf', 15.35, { y: 20 }, { y: 0 }, 0.44);
    tl.to('#s25-r3 td:nth-child(2), #s25-r5 td:nth-child(2)', { backgroundColor: '#F5C518', duration: 0.4 }, 15.45);
    popIn('#s25-uf', 22.55, { y: 20 }, { y: 0 }, 0.44);
    tl.to('#s25-r2 td:last-child, #s25-r5 td:last-child', { backgroundColor: '#136636', color: '#EFE9D9', duration: 0.4 }, 22.65);
  `;
  return wrapScene(num, "Bảng So Sánh Thông Số Galaxy S27 Pro vs Ultra", dur, bodyHtml, js, css);
}

// #26 (06:53.90 - 07:10.90): Cách B — Giá 2027 tăng vs Chốt S26 Ultra giá ngon
function scene26() {
  return buildWayBScene({
    num: 26,
    title: "Giá Linh Kiện 2nm Tăng Cao & Lựa Chọn S26 Ultra",
    start: 413.90,
    dur: 17.00,
    broll: "shot-26.mp4",
    kicker: "CHIẾN LƯỢC TỐI ƯU VÍ TIỀN",
    kickerStyle: "orange",
    datePill: "GALAXY S26 ULTRA HIỆN TẠI",
    shadow: "orange",
    cornerBadges: [
      { t: 0.75, sfx: "warn", top: 112, left: 86, bg: "#E85A1F", icon: "trendUp", text: "LINH KIỆN & CHIP 2nm TĂNG GIÁ 2027" },
    ],
    bottomCards: [
      { t: 10.95, sfx: "ping", variant: "green", icon: "check", fontSize: 26, title: "CẦN MÁY NGAY + TỐI ƯU VÍ TIỀN → CHỐT S26 ULTRA", sub: "Mức giá Galaxy S26 Ultra ở thời điểm hiện tại đang quá ngon" },
    ],
  });
}

// #27 (07:10.90 - 07:27.45): Full Motion #7 svg-pipeline-machine
function scene27() {
  const num = 27, start = 430.90, dur = 16.55;
  const k = regVar("s27_k", "Cảnh 27 — Kịch bản chờ đợi", "NẾU ĐIỆN THOẠI HIỆN TẠI VẪN DÙNG ỔN");
  const d = regVar("s27_d", "Cảnh 27 — Lời khuyên", "ĐẦU NĂM 2027");
  const g1 = regVar("s27_g1", "Cảnh 27 — Cổng 1", "PIN LỚN HƠN (5.240–5.700 mAh)");
  const g2 = regVar("s27_g2", "Cảnh 27 — Cổng 2", "SẠC NHANH 60W");
  const g3 = regVar("s27_g3", "Cảnh 27 — Cổng 3", "GỌN 6,5\" + CAMERA 200 MP");
  const ok = regVar("s27_ok", "Cảnh 27 — Kết luận chờ", "CHỜ THÊM VÀI THÁNG: HOÀN TOÀN XỨNG ĐÁNG!");

  queueSfx(start, 0.25, "whoosh");
  queueSfx(start, 4.35, "click");
  queueSfx(start, 5.65, "click");
  queueSfx(start, 8.10, "pop");
  queueSfx(start, 13.20, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker green" style="background:#136636;color:#EFE9D9;" id="s27-k">${ICONS.phone}<span data-var-text="${k}">NẾU ĐIỆN THOẠI HIỆN TẠI VẪN DÙNG ỔN</span></div>
      <div class="cm-date-pill" id="s27-d"><span data-var-text="${d}">ĐẦU NĂM 2027</span></div>
    </div>

    <!-- Pipeline Conveyor Machine SVG (~60% frame) -->
    <div id="s27-machine" data-layout-allow-overlap style="position:absolute;left:110px;top:155px;width:1700px;height:660px;z-index:2;">
      <svg viewBox="0 0 1700 660" width="1700" height="660">
        <!-- Main Conveyor Track -->
        <rect x="40" y="380" width="1620" height="58" rx="29" fill="#0F0F0F"/>
        <line x1="80" y1="409" x2="1620" y2="409" stroke="#F5C518" stroke-width="6" stroke-dasharray="28 22"/>
        <!-- Roller wheels -->
        <circle cx="120" cy="409" r="14" fill="#E85A1F" stroke="#FBF7EC" stroke-width="3"/>
        <circle cx="490" cy="409" r="14" fill="#E85A1F" stroke="#FBF7EC" stroke-width="3"/>
        <circle cx="850" cy="409" r="14" fill="#E85A1F" stroke="#FBF7EC" stroke-width="3"/>
        <circle cx="1210" cy="409" r="14" fill="#E85A1F" stroke="#FBF7EC" stroke-width="3"/>
        <circle cx="1580" cy="409" r="14" fill="#E85A1F" stroke="#FBF7EC" stroke-width="3"/>

        <!-- Three Gate Pillars -->
        <rect x="410" y="130" width="22" height="260" rx="8" fill="#0F0F0F"/>
        <rect x="840" y="130" width="22" height="260" rx="8" fill="#0F0F0F"/>
        <rect x="1270" y="130" width="22" height="260" rx="8" fill="#0F0F0F"/>
      </svg>

      <!-- Moving User Phone Token Box -->
      <div class="cm-card yellow" id="s27-token" data-layout-allow-overlap style="position:absolute;left:46px;top:460px;width:300px;padding:16px 20px;text-align:center;box-shadow:8px 8px 0 #136636;">
        <div style="font-size:21px;font-weight:900;">MÁY HIỆN TẠI ỔN</div>
      </div>

      <!-- 3 Criterion Gate Cards -->
      <div class="cm-card green" id="s27-g1" data-layout-allow-overlap style="position:absolute;left:180px;top:64px;width:470px;padding:18px 22px;display:flex;align-items:center;gap:14px;">
        ${ICONS.battery}
        <div style="font-size:22px;font-weight:900;color:#EFE9D9;white-space:nowrap;" data-var-text="${g1}">PIN LỚN HƠN (5.240–5.700 mAh)</div>
      </div>

      <div class="cm-card green" id="s27-g2" data-layout-allow-overlap style="position:absolute;left:670px;top:170px;width:360px;padding:18px 22px;display:flex;align-items:center;gap:14px;">
        ${ICONS.bolt}
        <div style="font-size:22px;font-weight:900;color:#F5C518;white-space:nowrap;" data-var-text="${g2}">SẠC NHANH 60W</div>
      </div>

      <div class="cm-card green" id="s27-g3" data-layout-allow-overlap style="position:absolute;left:1050px;top:64px;width:460px;padding:18px 22px;display:flex;align-items:center;gap:14px;">
        ${ICONS.camera}
        <div style="font-size:22px;font-weight:900;color:#EFE9D9;white-space:nowrap;" data-var-text="${g3}">GỌN 6,5" + CAMERA 200 MP</div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap style="bottom:36px;">
      <div class="cm-card yellow" id="s27-ok" style="padding:20px 46px;border-radius:999px;box-shadow:10px 10px 0 #136636;display:flex;align-items:center;gap:16px;">
        ${ICONS.check}
        <span style="font-size:32px;font-weight:900;" data-var-text="${ok}">CHỜ THÊM VÀI THÁNG: HOÀN TOÀN XỨNG ĐÁNG!</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s27-k', 0.05, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s27-d', 0.12, { y: -14 }, { y: 0 }, 0.34);
    popIn('#s27-token', 0.25, { x: -30 }, { x: 0 }, 0.42);
    tl.to('#s27-token', { x: 320, duration: 1.4, ease: 'power2.inOut' }, 4.20);
    popIn('#s27-g1', 4.35, { scale: 0.88, y: 14 }, { scale: 1, y: 0 }, 0.40);
    popIn('#s27-g2', 5.65, { scale: 0.88, y: 14 }, { scale: 1, y: 0 }, 0.40);
    tl.to('#s27-token', { x: 980, duration: 2.0, ease: 'power2.inOut' }, 7.80);
    popIn('#s27-g3', 8.10, { scale: 0.88, y: 14 }, { scale: 1, y: 0 }, 0.42);
    popIn('#s27-ok', 13.15, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.48, 'back.out(1.6)');
  `;
  return wrapScene(num, "Băng Chuyền Chờ Bộ Đôi Galaxy S27", dur, bodyHtml, js);
}

// #28 (07:27.45 - 07:49.36): Full Motion #4 Closing Plate on #136636 (Ad-lib B3)
function scene28() {
  const num = 28, start = 447.45, dur = 21.91;
  const q1 = regVar("s28_q1", "Cảnh 28 — Câu hỏi 1", "BẠN NGHĨ SAO VỀ CỤM CAMERA MỚI?");
  const c1 = regVar("s28_c1", "Cảnh 28 — Bình chọn Pro", "GALAXY S27 PRO (6,5\" GỌN NHẸ)");
  const c2 = regVar("s28_c2", "Cảnh 28 — Bình chọn Ultra", "GALAXY S27 ULTRA (ĐỈNH CAO TOÀN DIỆN)");
  const cmt = regVar("s28_cmt", "Cảnh 28 — Lời mời comment", "ĐỂ LẠI Ý KIẾN NGAY DƯỚI PHẦN BÌNH LUẬN");
  const thk = regVar("s28_thk", "Cảnh 28 — Lời cảm ơn", "CẢM ƠN ĐÃ XEM & ĐĂNG KÝ KÊNH!");
  const sub = regVar("s28_sub", "Cảnh 28 — Nút đăng ký", "ĐĂNG KÝ KÊNH");
  const bye = regVar("s28_bye", "Cảnh 28 — Lời chào", "TẠM BIỆT & HẸN GẶP LẠI Ở NHỮNG VIDEO LẦN SAU");

  queueSfx(start, 0.25, "pop");
  queueSfx(start, 9.60, "click");
  queueSfx(start, 12.60, "notify");
  queueSfx(start, 15.40, "ding");
  queueSfx(start, 18.85, "sparkle");

  const bodyHtml = `
    <!-- Phase A: Community Poll (0s -> 15.20s) -->
    <div id="s28-poll-wrap" data-layout-allow-overlap style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:34px;padding:70px;">
      <div class="cm-card yellow" id="s28-q" data-layout-allow-overlap style="padding:20px 44px;border-radius:999px;box-shadow:10px 10px 0 #0F0F0F;">
        <span style="font-size:34px;font-weight:900;" data-var-text="${q1}">BẠN NGHĨ SAO VỀ CỤM CAMERA MỚI?</span>
      </div>

      <div style="display:flex;align-items:stretch;gap:40px;width:1520px;" data-layout-allow-overlap>
        <div class="cm-card" id="s28-opt1" data-layout-allow-overlap style="flex:1;padding:38px 34px;text-align:center;box-shadow:12px 12px 0 #F5C518;">
          <div style="font-size:20px;font-weight:900;color:#B83B0B;">LỰA CHỌN 1</div>
          <div style="font-size:38px;font-weight:900;margin-top:12px;line-height:1.2;" data-var-text="${c1}">GALAXY S27 PRO (6,5" GỌN NHẸ)</div>
        </div>
        <div class="cm-card orange" id="s28-opt2" data-layout-allow-overlap style="flex:1;padding:38px 34px;text-align:center;box-shadow:12px 12px 0 #F5C518;">
          <div style="font-size:20px;font-weight:900;">LỰA CHỌN 2</div>
          <div style="font-size:38px;font-weight:900;margin-top:12px;line-height:1.2;" data-var-text="${c2}">GALAXY S27 ULTRA (ĐỈNH CAO TOÀN DIỆN)</div>
        </div>
      </div>

      <div class="cm-card pink" id="s28-cmt" data-layout-allow-overlap style="padding:18px 42px;border-radius:999px;box-shadow:8px 8px 0 #0F0F0F;">
        <span style="font-size:29px;font-weight:900;" data-var-text="${cmt}">ĐỂ LẠI Ý KIẾN NGAY DƯỚI PHẦN BÌNH LUẬN</span>
      </div>
    </div>

    <!-- Phase B: Extended Closing Plate (15.40s -> 21.91s) -->
    <div id="s28-outro-wrap" data-layout-allow-overlap style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:40px;padding:80px;">
      <div id="s28-thk" style="font-size:70px;font-weight:900;color:#EFE9D9;text-align:center;line-height:1.18;" data-var-text="${thk}">CẢM ƠN ĐÃ XEM &amp; ĐĂNG KÝ KÊNH!</div>

      <div id="s28-sub" class="cm-card yellow" style="padding:26px 64px;border-radius:999px;border:5px solid #0F0F0F;box-shadow:12px 12px 0 #0F0F0F;display:inline-flex;align-items:center;gap:20px;">
        <svg viewBox="0 0 40 40" width="44" height="44"><circle cx="20" cy="20" r="18" fill="#DC2626" stroke="#0F0F0F" stroke-width="3"/><polygon points="16,12 29,20 16,28" fill="#FFFFFF"/></svg>
        <span style="font-size:42px;font-weight:900;color:#0F0F0F;" data-var-text="${sub}">ĐĂNG KÝ KÊNH</span>
      </div>

      <div id="s28-bye" style="padding:18px 42px;border-radius:18px;border:4px solid #EFE9D9;color:#EFE9D9;font-size:31px;font-weight:900;text-align:center;" data-var-text="${bye}">TẠM BIỆT &amp; HẸN GẶP LẠI Ở NHỮNG VIDEO LẦN SAU</div>
    </div>

    <div class="cm-card pink" id="s28-tag" data-layout-allow-overlap style="position:absolute;right:92px;top:86px;padding:16px 32px;border-radius:18px;box-shadow:8px 8px 0 #0F0F0F;font-size:26px;font-weight:900;">
      HẸN GẶP LẠI
    </div>
  `;

  const js = `
    gsap.set([q('#s28-outro-wrap'), q('#s28-tag')], { autoAlpha: 0 });
    popIn('#s28-q', 0.18, { y: -16, scale: 0.94 }, { y: 0, scale: 1 }, 0.44);
    popIn('#s28-opt1', 9.55, { x: -30, scale: 0.94 }, { x: 0, scale: 1 }, 0.44);
    popIn('#s28-opt2', 10.60, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.44);
    popIn('#s28-cmt', 12.60, { y: 20 }, { y: 0 }, 0.42);
    // Cleanly switch from Phase A Poll to Phase B Closing Plate
    tl.to('#s28-poll-wrap', { autoAlpha: 0, y: -20, duration: 0.35, ease: 'power2.in' }, 15.00);
    tl.fromTo('#s28-outro-wrap', { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.50, ease: 'power3.out', immediateRender: false }, 15.40);
    popIn('#s28-sub', 16.50, { scale: 0.85 }, { scale: 1 }, 0.48, 'back.out(1.7)');
    popIn('#s28-tag', 18.85, { scale: 1.25, rotation: -12 }, { scale: 1, rotation: -6 }, 0.40);
    popIn('#s28-bye', 18.85, { y: 16 }, { y: 0 }, 0.45);
  `;
  return wrapScene(num, "Bình Chọn Pro vs Ultra & Closing Plate", dur, bodyHtml, js, "", "cm-outro");
}

// =========================================================================
// ASSEMBLY & VALIDATION
// =========================================================================
const SCENE_BUILDERS = [
  scene01, scene02, scene03, scene04, scene05, scene06, scene07,
  scene08, scene09, scene10, scene11, scene12, scene13, scene14,
  scene15, scene16, scene17, scene18, scene19, scene20, scene21,
  scene22, scene23, scene24, scene25, scene26, scene27, scene28,
];

const TIMELINE_META = [
  [1, 0.0, 8.80, "01 — Đại Phẫu Galaxy S27 Series 2027"],
  [2, 8.80, 20.75, "02 — 4 Phiên Bản, Pin >5.000, Sạc 60W & Camera Mới"],
  [3, 20.75, 35.00, "03 — Cân Đối Sánh S27 Pro vs Ultra"],
  [4, 35.00, 45.25, "04 — Disclaimer Tổng Hợp Đa Nguồn & Không Tài Trợ"],
  [5, 45.25, 65.35, "05 — YouTube Shopping × Shopee Giảm 20%"],
  [6, 65.35, 83.00, "06 — Nghịch Lý Ultra Nặng Tay & Ra Đời S27 Pro"],
  [7, 83.00, 102.58, "07 — Đối Thủ iPhone Pro & Khe Giữa S27+ / Ultra"],
  [8, 102.58, 115.60, "08 — Bản Dựng CAD 6,5 inch vs 6,9 inch"],
  [9, 115.60, 132.80, "09 — Phân Tầng Pro/Ultra vs S27/S27+"],
  [10, 132.80, 153.94, "10 — Cụm Đảo Camera Thanh Ngang (Mint & SamMobile)"],
  [11, 153.94, 163.92, "11 — Tranh Luận Hai Phe & 3 Bài Toán Kỹ Thuật"],
  [12, 163.92, 178.06, "12 — 3 Lợi Ích Không Gian, Cập Kênh & Nam Châm"],
  [13, 178.06, 192.62, "13 — Mặt Trước 6,9\" S Pen & Privacy Display"],
  [14, 192.62, 209.50, "14 — Pin Trung Quốc 6.000–7.000 vs Samsung 5.000"],
  [15, 209.50, 235.84, "15 — Chứng Nhận 3C: 5.700 / 5.240 mAh & Sạc 60W"],
  [16, 235.84, 253.44, "16 — Đọ Ngang iPhone 18 Pro Max"],
  [17, 253.44, 262.25, "17 — Giải Phẫu Chip: Snapdragon vs Exynos 2700"],
  [18, 262.25, 277.18, "18 — Samsung Foundry GAA & Tin Đồn Exynos Ultra"],
  [19, 277.18, 290.44, "19 — Nguồn Meeco: Độc Quyền Snapdragon 8 Elite Extreme"],
  [20, 290.44, 304.35, "20 — Sankey Nút Thắt Sản Lượng Samsung Foundry"],
  [21, 304.35, 320.14, "21 — Cây Phân Cấp Chip S27 Pro vs Ultra"],
  [22, 320.14, 339.48, "22 — Selfie 16 MP & S27 Pro Thừa Hưởng 200 MP"],
  [23, 339.48, 363.10, "23 — Phân Tách Tele 50 MP 5x vs 10 MP 3x"],
  [24, 363.10, 383.00, "24 — 1x Hằng Ngày vs Đu Concert & Zoom Xa"],
  [25, 383.00, 413.90, "25 — Bảng Tổng Hợp Thông Số S27 Pro vs Ultra"],
  [26, 413.90, 430.90, "26 — Giá 2nm Tăng & Lựa Chọn Chốt S26 Ultra"],
  [27, 430.90, 447.45, "27 — Băng Chuyền Chờ Bộ Đôi S27 Pro & Ultra"],
  [28, 447.45, 469.36, "28 — Bình Chọn Pro vs Ultra & Closing Plate"],
];

if (SCENE_BUILDERS.length !== 28 || TIMELINE_META.length !== 28) {
  throw new Error(`Expected 28 scenes, got builders=${SCENE_BUILDERS.length}, meta=${TIMELINE_META.length}`);
}

for (let i = 0; i < TIMELINE_META.length; i++) {
  const [n, st, en] = TIMELINE_META[i];
  if (n !== i + 1) throw new Error(`Index mismatch at ${i}`);
  if (i > 0 && Math.abs(st - TIMELINE_META[i - 1][2]) > 1e-6) {
    throw new Error(`Gap/overlap at scene ${n}: prevEnd=${TIMELINE_META[i - 1][2]} curStart=${st}`);
  }
  if (en <= st) throw new Error(`Invalid duration at scene ${n}`);
}

const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
let brollRefsVerified = 0;

for (let i = 0; i < SCENE_BUILDERS.length; i++) {
  const num = i + 1;
  const numStr = String(num).padStart(2, "0");
  const outHtml = SCENE_BUILDERS[i]();

  const m = outHtml.match(/src="\.\.\/assets\/broll\/(shot-\d+\.mp4)"/);
  if (m) {
    if (!BROLL_FILES.has(m[1])) {
      throw new Error(`Missing B-roll file on disk: ${m[1]} required by scene-${numStr}.html`);
    }
    brollRefsVerified++;
  }
  fs.writeFileSync(path.join(COMP_DIR, `scene-${numStr}.html`), outHtml, "utf-8");
}

// Pack SFX onto Tracks 2, 3, 4 without overlap
RAW_SFX_EVENTS.sort((a, b) => a.start - b.start);
const trackLastEnd = { 2: -1, 3: -1, 4: -1 };
const PACKED_SFX = [];

for (const ev of RAW_SFX_EVENTS) {
  let chosenTrack = null;
  for (const tIdx of [2, 3, 4]) {
    if (ev.start >= trackLastEnd[tIdx] + 0.06) {
      chosenTrack = tIdx;
      break;
    }
  }
  if (!chosenTrack) continue;
  trackLastEnd[chosenTrack] = ev.start + ev.dur;
  PACKED_SFX.push({ ...ev, track: chosenTrack });
}

const sceneClipsHtml = TIMELINE_META.map(([n, st, en, name]) => {
  const numStr = String(n).padStart(2, "0");
  const dur = (en - st).toFixed(2);
  return `  <div id="slot-scene-${numStr}" class="clip" data-label="${name}" data-composition-id="scene-${numStr}" data-composition-src="compositions/scene-${numStr}.html" data-start="${st.toFixed(2)}" data-duration="${dur}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
}).join("\n");

const sfxClipsHtml = PACKED_SFX.map((ev, idx) => {
  const id = `sfx-beat-${String(idx + 1).padStart(3, "0")}`;
  return `  <audio id="${id}" class="clip" src="assets/sfx/${ev.file}" data-label="${ev.label}" data-start="${ev.start.toFixed(2)}" data-duration="${ev.dur.toFixed(2)}" data-track-index="${ev.track}" data-volume="${ev.vol}"></audio>`;
}).join("\n");

const varsJsonAttr = JSON.stringify(COMP_VARS).replace(/'/g, "&#39;");

const INDEX_HTML = `<!DOCTYPE html>
<html lang="vi" data-composition-variables='${varsJsonAttr}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>Tổng Hợp Galaxy S27 Ultra &amp; Galaxy S27 Pro — Documentary (1920x1080 @ 60fps)</title>
<style>
  ${ROOT_FONT_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1920px; height: 1080px; }
</style>
<script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1920" data-height="1080" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneClipsHtml}
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-label="Voiceover Master (100% Gốc)" data-start="0.00" data-duration="469.35" data-track-index="1" data-volume="1.00"></audio>
${sfxClipsHtml}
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

fs.writeFileSync(path.join(ROOT, "index.html"), INDEX_HTML, "utf-8");

console.log(
  JSON.stringify(
    {
      status: "ok",
      scenes: SCENE_BUILDERS.length,
      brollRefsVerified,
      duration: TOTAL_DUR,
      variablesCount: COMP_VARS.length,
      sfxQueued: RAW_SFX_EVENTS.length,
      sfxPacked: PACKED_SFX.length,
    },
    null,
    2
  )
);

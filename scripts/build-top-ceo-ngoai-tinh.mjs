import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/top-ceo-ngoai-tinh");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const SFX_DIR = path.join(ROOT, "assets/sfx");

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
const TOTAL_DUR = 609.95;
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
  if (start + spec.dur > 609.94) return;
  RAW_SFX_EVENTS.push({
    start,
    dur: spec.dur,
    vol: spec.vol,
    file: spec.file,
    label: spec.label,
  });
}

// --- Inline Vector Flags & Icons (ZERO EMOJIS) ---
const FLAGS = {
  US: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="US Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><g fill="#B91C1C"><rect y="2" width="60" height="3.2"/><rect y="8.4" width="60" height="3.2"/><rect y="14.8" width="60" height="3.2"/><rect y="21.2" width="60" height="3.2"/><rect y="27.6" width="60" height="3.2"/><rect y="34" width="60" height="3.2"/></g><rect width="27" height="21.5" rx="3" fill="#1E3A8A" stroke="#0F0F0F" stroke-width="2"/><g fill="#FFFFFF"><circle cx="6.5" cy="5.5" r="1.3"/><circle cx="13.5" cy="5.5" r="1.3"/><circle cx="20.5" cy="5.5" r="1.3"/><circle cx="10" cy="10.7" r="1.3"/><circle cx="17" cy="10.7" r="1.3"/><circle cx="6.5" cy="16" r="1.3"/><circle cx="13.5" cy="16" r="1.3"/><circle cx="20.5" cy="16" r="1.3"/></g></svg>`,
  CN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="China Flag"><rect width="60" height="40" rx="5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="12,6.5 13.7,11.6 19,11.6 14.7,14.7 16.3,19.8 12,16.7 7.7,19.8 9.3,14.7 5,11.6 10.3,11.6" fill="#F5C518"/><circle cx="23.5" cy="7.5" r="1.7" fill="#F5C518"/><circle cx="26" cy="12" r="1.7" fill="#F5C518"/><circle cx="24" cy="17" r="1.7" fill="#F5C518"/><circle cx="20" cy="20.5" r="1.7" fill="#F5C518"/></svg>`,
  RU: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Russia Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><rect x="1.2" y="13.3" width="57.6" height="13.4" fill="#1D4ED8"/><rect x="1.2" y="26.7" width="57.6" height="12.1" rx="2" fill="#DC2626"/><rect x="1.2" y="1.2" width="57.6" height="37.6" rx="4" fill="none" stroke="#0F0F0F" stroke-width="2"/></svg>`,
};

const ICONS = {
  alert: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 30,28 2,28" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="11" x2="16" y2="19" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="#0F0F0F"/></svg>`,
  shield: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 L27 7 V15 C27 22.5 22 27.5 16 29.5 C10 27.5 5 22.5 5 15 V7 Z" fill="#136636" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 16 L14.5 19.5 L21.5 12" fill="none" stroke="#EFE9D9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cpu: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="7" y="7" width="18" height="18" rx="3" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11.5" y="11.5" width="9" height="9" rx="1.5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><path d="M11 3 V7 M16 3 V7 M21 3 V7 M11 25 V29 M16 25 V29 M21 25 V29 M3 11 H7 M3 16 H7 M3 21 H7 M25 11 H29 M25 16 H29 M25 21 H29" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  gavel: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="4" y="24" width="24" height="5" rx="2" fill="#0F0F0F"/><rect x="11" y="5" width="12" height="8" rx="2" transform="rotate(-35 17 9)" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.4"/><line x1="17" y1="12" x2="26" y2="22" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round"/></svg>`,
  mail: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="6" width="26" height="20" rx="4" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.8"/><path d="M4 8 L16 18 L28 8" fill="none" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/></svg>`,
  dollar: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="13" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.8"/><path d="M16 7 V25 M20 11.5 C20 9.5 18 8.5 16 8.5 C13.5 8.5 12 9.8 12 11.5 C12 15.5 20.5 14.5 20.5 19.5 C20.5 21.5 18.5 23 16 23 C13 23 11.5 21.5 11.5 19.5" fill="none" stroke="#0F0F0F" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  doc: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M7 3 H20 L26 9 V29 H7 Z" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 3 V10 H26" fill="none" stroke="#0F0F0F" stroke-width="2.4"/><line x1="11" y1="15" x2="22" y2="15" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/><line x1="11" y1="21" x2="19" y2="21" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  phone: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M6.5 5 H12 L14.5 11 L11 13.5 C12.8 17 15 19.2 18.5 21 L21 17.5 L27 20 V25.5 C27 26.8 25.8 28 24.3 28 C14.5 27.5 4.5 17.5 4 7.7 C4 6.2 5.2 5 6.5 5 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/></svg>`,
  broken: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.6"/><path d="M11 11 L21 21 M21 11 L11 21" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><path d="M10 16.5 L14.2 20.5 L22 12" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  camera: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="8" width="26" height="18" rx="4" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="17" r="5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.4"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#0F0F0F"/></svg>`,
  ring: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="12" cy="17" r="7" fill="none" stroke="#F5C518" stroke-width="3.6"/><circle cx="20" cy="17" r="7" fill="none" stroke="#0F0F0F" stroke-width="3"/><polygon points="16,4 20,9 12,9" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="1.8"/></svg>`,
};

// --- Shared CSS (100% Be Vietnam Pro, Soft-Rounded Creative Mode, #root width/height 100%) ---
const BASE_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800;900&display=swap');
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
    top: 32px;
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

  .cm-stat-num {
    font-size: 54px;
    font-weight: 900;
    line-height: 1.14;
    letter-spacing: -0.02em;
  }
  .cm-h1 {
    font-size: 46px;
    font-weight: 900;
    line-height: 1.15;
    letter-spacing: -0.015em;
  }
  .cm-h2 {
    font-size: 30px;
    font-weight: 800;
    line-height: 1.18;
  }
  .cm-body {
    font-size: 24px;
    font-weight: 700;
    line-height: 1.24;
  }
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
      tl.set(el, { autoAlpha: 0 }, 0);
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
<style>${BASE_CSS}${extraCss}</style>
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

// --- Way B Builder (Huge 66% 1560x878 hero window centered, or custom rect) ---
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
    // 1560x878 at left 180, top 102 covers 65.9% of 1920x1080!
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
  const dateKey = regVar(`${prefix}_date`, `Cảnh ${numStr} — Mốc thời gian`, datePill);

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
      // WCAG AA safe ink: only cream on deep green/black; black ink on yellow, orange, pink, cream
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
        <div style="display:flex;align-items:center;gap:10px;font-size:${c.numSize || 34}px;font-weight:900;line-height:1.15;">
          ${c.flag ? FLAGS[c.flag] : ""}${c.icon ? ICONS[c.icon] : ""}
          <span data-var-text="${tKey}">${c.title}</span>
        </div>
        ${c.sub ? `<div class="cm-sub" style="margin-top:6px;font-size:20px;" data-var-text="${sKey}">${c.sub}</div>` : ""}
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
              return `<div class="cm-card ${cls}" id="${prefix}-bc-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="${wStyle}max-width:${c.maxWidth || 920}px;padding:14px 22px;display:flex;align-items:center;gap:14px;">
                ${c.flag ? FLAGS[c.flag] : ""}${c.icon ? ICONS[c.icon] : ""}
                <div style="min-width:0;">
                  <div style="font-size:${c.fontSize || 24}px;font-weight:900;line-height:1.18;" data-var-text="${tKey}">${c.title}</div>
                  ${c.sub ? `<div class="cm-sub" style="margin-top:4px;font-size:18px;" data-var-text="${sKey}">${c.sub}</div>` : ""}
                </div>
              </div>`;
            })
            .join("")}
        </div>`
      : "";

  const miniHtml = miniClip
    ? (() => {
        const mHead = regVar(`${prefix}_mh`, `Cảnh ${numStr} — Tiêu đề báo`, miniClip.headline);
        return `<div class="cm-evidence-paper" id="${prefix}-mini" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;top:${miniClip.top}px;${miniClip.left !== undefined ? `left:${miniClip.left}px;` : `right:${miniClip.right}px;`}width:${miniClip.width || 480}px;">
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
    const tCue = Math.min(dur - 0.7, Math.max(0.28, b.t ?? 0.6 + idx * 1.4));
    queueSfx(start, tCue, b.sfx || "pop");
    animLines.push(
      `popIn('#${prefix}-cb-${idx}', ${tCue.toFixed(2)}, { scale: 0.84, y: 14 }, { scale: 1, y: 0 }, 0.38, 'back.out(1.6)');`
    );
  });

  sideCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.7, Math.max(0.3, c.t ?? 1.2 + idx * 1.8));
    queueSfx(start, tCue, c.sfx || "ping");
    const dx = c.left !== undefined ? -28 : 28;
    animLines.push(
      `popIn('#${prefix}-sc-${idx}', ${tCue.toFixed(2)}, { x: ${dx} }, { x: 0 }, 0.40, 'power3.out');`
    );
  });

  bottomCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.7, Math.max(0.35, c.t ?? 1.5 + idx * 2.2));
    queueSfx(start, tCue, c.sfx || (idx === bottomCards.length - 1 ? "ping" : "click"));
    animLines.push(
      `popIn('#${prefix}-bc-${idx}', ${tCue.toFixed(2)}, { y: 24 }, { y: 0 }, 0.40, 'power3.out');`
    );
  });

  if (miniClip) {
    const tCue = Math.min(dur - 0.9, Math.max(0.5, miniClip.t ?? 2.2));
    queueSfx(start, tCue, "notify");
    animLines.push(
      `popIn('#${prefix}-mini', ${tCue.toFixed(2)}, { y: -18, rotation: -3 }, { y: 0, rotation: 1.5 }, 0.44, 'back.out(1.4)');`
    );
  }

  if (stamp) {
    const tCue = Math.min(dur - 0.7, Math.max(0.5, stamp.t ?? dur * 0.55));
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
// ALL 47 SCENE BUILDERS (16:9 @ 60fps · 0.00s -> 609.95s)
// =========================================================================

// Ch.1: Jensen Huang & Ad-lib B1 (00:00.00 - 01:42.60)
function scene01() {
  return buildWayBScene({
    num: 1,
    title: "Jensen Huang Nộp Đơn Từ Chức 12/11/2026",
    start: 0.0,
    dur: 9.26,
    broll: "shot-01.mp4",
    kicker: "CHỦ TỊCH KIÊM CEO NVIDIA",
    kickerStyle: "yellow",
    datePill: "12/11/2026 • ĐƠN TỪ CHỨC",
    shadow: "orange",
    bottomCards: [
      { t: 4.3, sfx: "slam", variant: "yellow", icon: "doc", title: "JENSEN HUANG NỘP ĐƠN TỪ CHỨC", sub: "Chấn động toàn cầu sau 33 năm chèo lái Nvidia" },
      { t: 6.5, sfx: "warn", variant: "pink", icon: "alert", title: "TÂM BÃO BÊ BỐI NGOẠI TÌNH LIÊN HOÀN", sub: "Áp lực trực diện từ dư luận & điều tra nội bộ" },
    ],
  });
}

function scene02() {
  return buildWayBScene({
    num: 2,
    title: "Hai Mối Quan Hệ Bị Phanh Phui",
    start: 9.26,
    dur: 8.38,
    broll: "shot-02.mp4",
    kicker: "HAI MỐI QUAN HỆ BỊ PHANH PHUI",
    kickerStyle: "cream",
    datePill: "ALICE HUANG & KIMBERLY POWELL",
    shadow: "green",
    bottomCards: [
      { t: 0.6, sfx: "click", variant: "yellow", flag: "US", title: "#1 ALICE HUANG • NGHI ÁN MEGASPEED", sub: "Tình báo Mỹ nghi ngờ đường dây chuyển chip" },
      { t: 4.6, sfx: "pop", variant: "pink", icon: "broken", title: "#2 KIMBERLY POWELL • PHÓ CHỦ TỊCH Y TẾ", sub: "Mối tình công sở với lãnh đạo cấp dưới trực tiếp" },
    ],
  });
}

function scene03() {
  return buildWayBScene({
    num: 3,
    title: "Cú Quay Xe Tái Bổ Nhiệm 23/11/2026",
    start: 17.64,
    dur: 11.33,
    broll: "shot-03.mp4",
    kicker: "CÚ \"QUAY XE\" CỦA HĐQT NVIDIA",
    kickerStyle: "dark",
    datePill: "23/11/2026 • TÁI BỔ NHIỆM",
    shadow: "green",
    stamp: { t: 0.8, text: "SAU ĐÚNG 11 NGÀY", top: 145, left: 95, rot: -5, color: "#136636", sfx: "ping" },
    miniClip: {
      t: 5.0,
      source: "NVIDIA NEWSROOM",
      date: "23/11/2026",
      headline: "NVIDIA BOARD REINSTATES JENSEN HUANG AS PRESIDENT AND CEO EFFECTIVE IMMEDIATELY",
      top: 145,
      right: 85,
      width: 520,
    },
    bottomCards: [
      { t: 6.5, sfx: "ding", variant: "green", icon: "check", title: "BỎ PHIẾU NHẤT TRÍ TÁI BỔ NHIỆM NGAY LẬP TỨC", sub: "Giữ trọn chức Chủ tịch, CEO và Thành viên HĐQT" },
    ],
  });
}

function scene04() {
  return buildWayBScene({
    num: 4,
    title: "Sức Ép Nhà Trắng & Phố Wall",
    start: 28.97,
    dur: 8.16,
    broll: "shot-04.mp4",
    kicker: "SỨC ÉP TỪ NHÀ TRẮNG & PHỐ WALL",
    flags: ["US"],
    kickerStyle: "yellow",
    datePill: "THÁNG 11/2026",
    shadow: "orange",
    cornerBadges: [
      { t: 2.2, sfx: "notify", bg: "#F5C518", flag: "US", text: "TRUMP: \"BÁU VẬT QUỐC GIA\"", top: 142, left: 78 },
    ],
    bottomCards: [
      { t: 5.3, sfx: "click", variant: "green-shadow", icon: "doc", title: "> 115.000 CHỮ KÝ KIẾN NGHỊ", sub: "Làn sóng kêu gọi đưa Jensen Huang trở lại" },
      { t: 6.5, sfx: "ping", variant: "orange", icon: "dollar", title: "CƠN KHÁT TỪ PHỐ WALL", sub: "Thị trường chờ tín hiệu ổn định" },
    ],
  });
}

function scene05() {
  return buildWayBScene({
    num: 5,
    title: "Trở Lại Trụ Sở Santa Clara",
    start: 37.13,
    dur: 10.29,
    broll: "shot-05.mp4",
    kicker: "TRỤ SỞ SANTA CLARA, CALIFORNIA",
    kickerStyle: "dark",
    datePill: "SÁNG 23/11/2026",
    shadow: "green",
    bottomCards: [
      { t: 6.4, sfx: "ding", variant: "pink", icon: "check", fontSize: 26, title: "\"CẢM ƠN ĐÃ CHO TÔI CƠ HỘI THỨ HAI — TÔI SẼ LÀ CEO TỐT HƠN\"", sub: "Tiếng reo hò vang dội của nhân viên tại sảnh tập đoàn" },
    ],
  });
}

function scene06() {
  return buildWayBScene({
    num: 6,
    title: "Cổ Phiếu NVDA +31,5% & Kỷ Lục +$1.000 Tỷ",
    start: 47.42,
    dur: 12.94,
    broll: "shot-06.mp4",
    kicker: "PHẢN ỨNG CHẤN ĐỘNG TRÊN PHỐ WALL",
    kickerStyle: "dark",
    datePill: "PHIÊN GIAO DỊCH 23/11/2026",
    shadow: "green",
    winRect: { left: 68, top: 132, width: 1248, height: 702 },
    sideCards: [
      { t: 2.1, sfx: "ping", variant: "yellow", left: 1344, top: 132, width: 508, numSize: 44, icon: "dollar", title: "+31,5% CỔ PHIẾU NVDA", sub: "Tăng dựng đứng ngay phiên mở cửa" },
      { t: 4.8, sfx: "ding", variant: "green", left: 1344, top: 368, width: 508, numSize: 42, title: "+$1.000 TỶ VỐN HÓA", sub: "Kỷ lục tăng vốn hóa 1 ngày lớn nhất lịch sử" },
      { t: 9.1, sfx: "sparkle", variant: "pink", left: 1344, top: 618, width: 508, numSize: 42, title: "+$34 TỶ TÀI SẢN RIÊNG", sub: "Jensen Huang giàu thêm chỉ sau 1 đêm" },
    ],
    bottomCards: [
      { t: 1.8, sfx: "click", variant: "green-shadow", icon: "check", title: "KỶ LỤC TĂNG VỐN HÓA MỘT NGÀY LỚN NHẤT LỊCH SỬ TÀI CHÍNH" },
    ],
  });
}

function scene07() {
  const num = 7, start = 60.36, dur = 16.40;
  const k = regVar("s07_k", "Cảnh 07 — Câu hỏi trung tâm", "TRƯỚC JENSEN HUANG: KẾT CỤC CÁC CEO RA SAO?");
  const c1 = regVar("s07_c1", "Cảnh 07 — Câu hỏi 1", "MẤT SẠCH SỰ NGHIỆP");
  const c2 = regVar("s07_c2", "Cảnh 07 — Câu hỏi 2", "MẤT ~$40 TỶ USD");
  const c3 = regVar("s07_c3", "Cảnh 07 — Câu hỏi 3", "VÌ SAO CHỈ JENSEN HUANG?");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.1, "pop");
  queueSfx(start, 8.8, "warn");
  queueSfx(start, 11.5, "slam");
  queueSfx(start, 13.6, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s07-k"><span data-var-text="${k}">TRƯỚC JENSEN HUANG: KẾT CỤC CÁC CEO RA SAO?</span></div>
      <div class="cm-date-pill" id="s07-d">MỘT CÂU HỎI CỰC KỲ THÚ VỊ</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <path id="s07-cable-1" d="M 960 356 L 960 442 L 360 442 L 360 540" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 10" data-layout-allow-overlap/>
      <path id="s07-cable-2" d="M 960 356 L 960 540" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 10" data-layout-allow-overlap/>
      <path id="s07-cable-3" d="M 960 356 L 960 442 L 1560 442 L 1560 540" fill="none" stroke="#136636" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="14 10" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card dark" id="s07-hub" data-layout-allow-overlap style="position:absolute;left:560px;top:172px;width:800px;height:184px;display:flex;align-items:center;justify-content:center;gap:24px;box-shadow:10px 10px 0 #E85A1F;z-index:5;">
      <svg viewBox="0 0 72 72" width="76" height="76">
        <circle cx="36" cy="36" r="32" fill="#F5C518" stroke="#EFE9D9" stroke-width="4"/>
        <text x="36" y="51" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="44">?</text>
      </svg>
      <div>
        <div style="font-size:21px;font-weight:800;color:#F5C518;">CÚ HỒI SINH THẦN KỲ ĐẶT RA CÂU HỎI</div>
        <div style="font-size:38px;font-weight:900;color:#EFE9D9;margin-top:6px;">TRƯỚC JENSEN HUANG?</div>
      </div>
    </div>

    <div class="cm-card pink" id="s07-n1" data-layout-allow-overlap style="position:absolute;left:130px;top:540px;width:460px;height:390px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:28px;box-shadow:10px 10px 0 #0F0F0F;z-index:5;">
      <svg viewBox="0 0 220 150" width="220" height="150">
        <rect x="20" y="16" width="180" height="114" rx="16" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="34" y="30" width="152" height="86" rx="10" fill="#FBF7EC"/>
        <circle cx="88" cy="70" r="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
        <circle cx="132" cy="70" r="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <rect x="64" y="12" width="92" height="22" rx="999" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
        <text x="110" y="27" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="11">KISS CAM</text>
      </svg>
      <div style="text-align:center;">
        <div style="font-size:30px;font-weight:900;line-height:1.18;" data-var-text="${c1}">MẤT SẠCH SỰ NGHIỆP</div>
        <div class="cm-sub" style="margin-top:8px;">Chỉ sau vài chục giây lên màn hình lớn?</div>
      </div>
    </div>

    <div class="cm-card yellow" id="s07-n2" data-layout-allow-overlap style="position:absolute;left:730px;top:540px;width:460px;height:390px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:28px;box-shadow:10px 10px 0 #E85A1F;z-index:5;">
      <svg viewBox="0 0 220 150" width="220" height="150">
        <rect x="34" y="38" width="152" height="72" rx="12" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="48" y="50" width="124" height="48" rx="8" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5"/>
        <text x="110" y="83" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26">~$40 TỶ</text>
        <path d="M168 18 L184 52 M152 12 L144 36" stroke="#B83B0B" stroke-width="4" stroke-linecap="round"/>
      </svg>
      <div style="text-align:center;">
        <div style="font-size:30px;font-weight:900;line-height:1.18;" data-var-text="${c2}">MẤT ~$40 TỶ USD</div>
        <div class="cm-sub" style="margin-top:8px;">Cái giá đắt nhất lịch sử hôn nhân?</div>
      </div>
    </div>

    <div class="cm-card green" id="s07-n3" data-layout-allow-overlap style="position:absolute;left:1330px;top:540px;width:460px;height:390px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:28px;box-shadow:10px 10px 0 #F5C518;z-index:5;">
      <svg viewBox="0 0 220 150" width="220" height="150">
        <path d="M52 118 L52 54 L84 82 L110 34 L136 82 L168 54 L168 118 Z" fill="#F5C518" stroke="#EFE9D9" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="52" cy="46" r="8" fill="#F06CA8" stroke="#EFE9D9" stroke-width="2.5"/>
        <circle cx="110" cy="26" r="10" fill="#E85A1F" stroke="#EFE9D9" stroke-width="2.5"/>
        <circle cx="168" cy="46" r="8" fill="#F06CA8" stroke="#EFE9D9" stroke-width="2.5"/>
      </svg>
      <div style="text-align:center;">
        <div style="font-size:28px;font-weight:900;line-height:1.18;color:#F5C518;" data-var-text="${c3}">VÌ SAO CHỈ JENSEN HUANG?</div>
        <div class="cm-sub" style="margin-top:8px;">Làm được điều không tưởng sau 11 ngày?</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s07-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s07-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s07-hub', 3.10, { scale: 0.90, y: -16 }, { scale: 1, y: 0 }, 0.48, 'back.out(1.6)');
    tl.fromTo(q('#s07-cable-1'), { strokeDashoffset: 360 }, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.out' }, 8.1);
    popIn('#s07-n1', 8.80, { y: 28, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
    tl.fromTo(q('#s07-cable-2'), { strokeDashoffset: 240 }, { strokeDashoffset: 0, duration: 0.70, ease: 'power2.out' }, 11.0);
    popIn('#s07-n2', 11.50, { y: 28, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
    tl.fromTo(q('#s07-cable-3'), { strokeDashoffset: 360 }, { strokeDashoffset: 0, duration: 0.85, ease: 'power2.out' }, 13.0);
    popIn('#s07-n3', 13.60, { y: 28, scale: 0.9 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Câu Hỏi Lớn Trước Jensen Huang", dur, bodyHtml, js);
}

function scene08() {
  const num = 8, start = 76.76, dur = 25.84;
  const k = regVar("s08_k", "Cảnh 08 — Nguồn tin", "TỔNG HỢP ĐA NGUỒN & GÓP Ý ĐÍNH CHÍNH");
  const cmt = regVar("s08_cmt", "Cảnh 08 — Mời bình luận", "MỜI BẠN BÌNH LUẬN GÓP Ý BÊN DƯỚI ↓");
  const nsp = regVar("s08_nsp", "Cảnh 08 — Không tài trợ", "0 NHÀ TÀI TRỢ — ĐỘC LẬP 100%");
  const cta = regVar("s08_cta", "Cảnh 08 — Voucher Shopee", "YOUTUBE SHOPPING × SHOPEE VOUCHER");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.2, "click");
  queueSfx(start, 8.6, "pop");
  queueSfx(start, 11.7, "ding");
  queueSfx(start, 18.8, "click");
  queueSfx(start, 19.6, "sparkle");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s08-k">${ICONS.doc}<span data-var-text="${k}">TỔNG HỢP ĐA NGUỒN & GÓP Ý ĐÍNH CHÍNH</span></div>
      <div class="cm-date-pill" id="s08-d">MINH BẠCH THÔNG TIN</div>
    </div>

    <!-- Left Panel: Fanned multi-source dossier SVG + Comment Box -->
    <div class="cm-card" id="s08-left" data-layout-allow-overlap style="position:absolute;left:72px;top:140px;width:850px;height:860px;padding:34px;box-shadow:12px 12px 0 #0F0F0F;">
      <svg viewBox="0 0 780 540" width="780" height="540" data-layout-allow-overlap>
        <g id="s08-doc1" data-layout-allow-overlap>
          <rect x="64" y="64" width="380" height="270" rx="18" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4"/>
          <line x1="98" y1="112" x2="360" y2="112" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>
          <line x1="98" y1="150" x2="400" y2="150" stroke="#262626" stroke-width="5" stroke-linecap="round"/>
          <line x1="98" y1="186" x2="330" y2="186" stroke="#262626" stroke-width="5" stroke-linecap="round"/>
        </g>
        <g id="s08-doc2" data-layout-allow-overlap>
          <rect x="170" y="74" width="380" height="250" rx="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="196" y="102" width="236" height="38" rx="999" fill="#0F0F0F"/>
          <text x="314" y="127" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="18">TỔNG HỢP ĐA NGUỒN</text>
          <line x1="196" y1="168" x2="500" y2="168" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
          <line x1="196" y1="202" x2="460" y2="202" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
        </g>
        <g id="s08-doc3" data-layout-allow-overlap>
          <rect x="346" y="168" width="390" height="260" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="376" y="200" width="220" height="36" rx="10" fill="#136636"/>
          <text x="486" y="224" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="16">BÁO CHÍ &amp; HỒ SƠ</text>
          <line x1="376" y1="268" x2="686" y2="268" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
          <line x1="376" y1="304" x2="636" y2="304" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
          <line x1="376" y1="340" x2="576" y2="340" stroke="#B83B0B" stroke-width="6" stroke-linecap="round"/>
        </g>
      </svg>

      <div class="cm-card yellow" id="s08-cmt" data-layout-allow-overlap style="margin-top:16px;padding:24px 28px;box-shadow:8px 8px 0 #136636;">
        <div style="font-size:28px;font-weight:900;line-height:1.2;" data-var-text="${cmt}">MỜI BẠN BÌNH LUẬN GÓP Ý BÊN DƯỚI ↓</div>
        <div class="cm-sub" style="margin-top:8px;font-size:20px;">Nếu có chi tiết cần đính chính, hãy chia sẻ trong phần bình luận</div>
      </div>
    </div>

    <!-- Right Panel: Zero Sponsor Badge + YouTube Shopping Corner Bag UI Cursor Demo -->
    <div class="cm-card green" id="s08-right" data-layout-allow-overlap style="position:absolute;right:72px;top:140px;width:880px;height:860px;padding:34px;box-shadow:12px 12px 0 #E85A1F;">
      <div class="cm-card yellow" id="s08-nsp" data-layout-allow-overlap style="padding:18px 26px;display:flex;align-items:center;gap:16px;box-shadow:7px 7px 0 #0F0F0F;">
        ${ICONS.shield}
        <span style="font-size:28px;font-weight:900;" data-var-text="${nsp}">0 NHÀ TÀI TRỢ — ĐỘC LẬP 100%</span>
      </div>

      <div style="margin-top:28px;background:#FBF7EC;border:4px solid #0F0F0F;border-radius:20px;padding:20px;box-shadow:8px 8px 0 #0F0F0F;position:relative;" data-layout-allow-overlap>
        <svg viewBox="0 0 780 410" width="780" height="410" data-layout-allow-overlap>
          <!-- Mock video screen -->
          <rect x="16" y="16" width="748" height="378" rx="18" fill="#161618" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="44" y="346" width="692" height="12" rx="6" fill="#3F3F46"/>
          <rect x="44" y="346" width="380" height="12" rx="6" fill="#E85A1F"/>
          <!-- Center play graphic -->
          <circle cx="390" cy="195" r="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <polygon points="376,174 416,195 376,216" fill="#0F0F0F"/>
          <!-- Shopping bag corner button -->
          <g id="s08-bag" data-layout-allow-overlap>
            <rect x="598" y="42" width="138" height="66" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <path d="M626 64 H658 L654 94 H630 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/>
            <path d="M634 64 V58 A8 8 0 0 1 650 58 V64" fill="none" stroke="#0F0F0F" stroke-width="2.5"/>
            <text x="692" y="82" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="17">MUA</text>
          </g>
          <!-- Animated click ripple -->
          <circle id="s08-ripple" cx="667" cy="75" r="36" fill="none" stroke="#F5C518" stroke-width="5" data-layout-allow-overlap/>
          <!-- Animated vector cursor -->
          <g id="s08-cursor" data-layout-allow-overlap>
            <polygon points="0,0 0,44 13,34 22,52 31,47 22,30 38,28" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
          </g>
        </svg>
      </div>

      <div class="cm-card pink" id="s08-cta" data-layout-allow-overlap style="margin-top:26px;padding:20px 26px;box-shadow:7px 7px 0 #0F0F0F;display:flex;align-items:center;justify-content:space-between;gap:14px;">
        <div>
          <div style="font-size:27px;font-weight:900;line-height:1.18;" data-var-text="${cta}">YOUTUBE SHOPPING × SHOPEE VOUCHER</div>
          <div class="cm-sub" style="margin-top:6px;">Nhấn vào nút sản phẩm góc màn hình để nhận voucher độc quyền</div>
        </div>
        <div style="background:#0F0F0F;color:#F5C518;padding:10px 18px;border-radius:12px;font-weight:900;font-size:21px;white-space:nowrap;">GÓC MÀN HÌNH</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s08-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s08-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s08-left', 0.25, { x: -30 }, { x: 0 }, 0.45);
    tl.fromTo(q('#s08-doc1'), { rotation: -6, x: -16 }, { rotation: -4, x: 0, duration: 0.6, ease: 'power2.out' }, 2.6);
    tl.fromTo(q('#s08-doc2'), { rotation: 2, y: 14 }, { rotation: 1, y: 0, duration: 0.6, ease: 'power2.out' }, 3.2);
    tl.fromTo(q('#s08-doc3'), { rotation: 6, x: 16 }, { rotation: 4, x: 0, duration: 0.6, ease: 'power2.out' }, 3.8);
    popIn('#s08-cmt', 8.60, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s08-right', 11.20, { x: 30 }, { x: 0 }, 0.45);
    popIn('#s08-nsp', 11.70, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.40);
    tl.set(q('#s08-ripple'), { autoAlpha: 0, scale: 0.5, svgOrigin: '667 75' }, 0);
    tl.fromTo(q('#s08-cursor'), { x: 260, y: 270, autoAlpha: 1 }, { x: 660, y: 78, duration: 3.4, ease: 'power2.inOut' }, 15.2);
    tl.to(q('#s08-bag'), { scale: 0.92, duration: 0.14, svgOrigin: '667 75', yoyo: true, repeat: 1 }, 18.8);
    tl.fromTo(q('#s08-ripple'), { autoAlpha: 1, scale: 0.5 }, { autoAlpha: 0, scale: 1.9, duration: 0.55, ease: 'power2.out' }, 18.85);
    popIn('#s08-cta', 19.60, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Tổng Hợp Đa Nguồn & YouTube Shopping", dur, bodyHtml, js);
}

// Ch.2: Andy Byron — Astronomer (01:42.60 - 02:57.50)
function scene09() {
  return buildWayBScene({
    num: 9,
    title: "Andy Byron — CEO Astronomer (07/2025)",
    start: 102.6,
    dur: 13.1,
    broll: "shot-09.mp4",
    kicker: "NHÂN VẬT SỐ 1: ANDY BYRON • CEO ASTRONOMER",
    kickerStyle: "yellow",
    datePill: "THÁNG 07/2025",
    shadow: "pink",
    bottomCards: [
      { t: 5.5, sfx: "warn", variant: "pink", icon: "camera", title: "VỤ NGOẠI TÌNH MUỐI MẶT NHẤT MẠNG XÃ HỘI", sub: "Không bị điều tra báo chí mà bị lộ ngay giữa đám đông" },
      { t: 10.2, sfx: "ping", variant: "yellow", icon: "alert", title: "LỘ TRỰC TIẾP TRÊN MÀN HÌNH KHỔNG LỒ", sub: "Khoảnh khắc không ai có thể đỡ nổi" },
    ],
  });
}

function scene10() {
  return buildWayBScene({
    num: 10,
    title: "Màn Hình Jumbotron Coldplay & Cơn Bão Ảnh Chế",
    start: 115.7,
    dur: 14.82,
    broll: "shot-10.mp4",
    kicker: "ĐÊM NHẠC COLDPLAY • MÀN HÌNH JUMBOTRON",
    kickerStyle: "dark",
    datePill: "THÁNG 07/2025",
    shadow: "orange",
    stamp: { t: 11.7, text: "BỊ CHẾ ẢNH NHIỀU NHẤT HÀNH TINH", top: 148, right: 86, rot: -4, color: "#B83B0B", sfx: "slam" },
    bottomCards: [
      { t: 4.2, sfx: "click", variant: "green-shadow", title: "CEO CÔNG TY PHẦN MỀM DỮ LIỆU ASTRONOMER", sub: "Vốn ít ai ngoài giới công nghệ biết mặt, bỗng nổi tiếng sau một đêm" },
    ],
  });
}

function scene11() {
  return buildWayBScene({
    num: 11,
    title: "Kiss Cam Bắt Gặp Kristin Cabot",
    start: 130.52,
    dur: 12.88,
    broll: "shot-11.mp4",
    kicker: "KISS CAM LIA TRÚNG KHÁN ĐÀI",
    kickerStyle: "pink",
    datePill: "ASTRONOMER • 07/2025",
    shadow: "pink",
    cornerBadges: [
      { t: 3.5, sfx: "pop", bg: "#F06CA8", icon: "camera", text: "KISS CAM • ÔM ẤP TÌNH TỨ", top: 142, left: 82 },
    ],
    bottomCards: [
      { t: 4.8, sfx: "click", variant: "yellow", title: "ANDY BYRON • GIÁM ĐỐC ĐIỀU HÀNH (CEO)" },
      { t: 8.2, sfx: "warn", variant: "pink", icon: "alert", title: "KRISTIN CABOT • GIÁM ĐỐC NHÂN SỰ (CPO)", sub: "Nhân sự cấp cao dưới quyền trực tiếp tại Astronomer" },
    ],
  });
}

function scene12() {
  return buildWayBScene({
    num: 12,
    title: "90 Triệu Lượt Xem TikTok & Cơn Bão Meme",
    start: 143.4,
    dur: 11.1,
    broll: "shot-12.mp4",
    kicker: "PHẢN ỨNG HOẢNG LOẠN NÉ ỐNG KÍNH",
    kickerStyle: "orange",
    datePill: "TIKTOK VIRAL • TOÀN CẦU",
    shadow: "orange",
    cornerBadges: [
      { t: 0.6, sfx: "warn", bg: "#E85A1F", icon: "ring", text: "CẢ HAI ĐỀU ĐANG CÓ GIA ĐÌNH RIÊNG", top: 142, right: 82 },
    ],
    bottomCards: [
      { t: 6.5, sfx: "ping", variant: "yellow", icon: "camera", fontSize: 28, title: "> 90.000.000 LƯỢT XEM TRÊN TIKTOK", sub: "Phản ứng cúi gằm mặt né ống kính biến thành cơn bão meme toàn cầu" },
    ],
  });
}

function scene13() {
  const num = 13, start = 154.5, dur = 11.16;
  const k = regVar("s13_k", "Cảnh 13 — HĐQT Astronomer", "HĐQT ASTRONOMER: KHÔNG HỀ NƯƠNG TAY");
  const d1 = regVar("s13_d1", "Cảnh 13 — Domino +3 ngày", "+3 NGÀY");
  const d1s = regVar("s13_d1s", "Cảnh 13 — Andy Byron", "ANDY BYRON TỪ CHỨC CEO");
  const d2 = regVar("s13_d2", "Cảnh 13 — Domino +1 tuần", "+1 TUẦN");
  const d2s = regVar("s13_d2s", "Cảnh 13 — Kristin Cabot", "KRISTIN CABOT RỜI CTY & LY HÔN");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 0.8, "slam");
  queueSfx(start, 3.4, "slam");
  queueSfx(start, 6.8, "warn");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s13-k"><span data-var-text="${k}">HĐQT ASTRONOMER: KHÔNG HỀ NƯƠNG TAY</span></div>
      <div class="cm-date-pill" id="s13-d">HIỆU ỨNG DOMINO SỤP ĐỔ</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <line x1="120" y1="840" x2="1800" y2="840" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
      <!-- Impulse arrows -->
      <path id="s13-arr1" d="M 520 510 Q 595 450 660 510" fill="none" stroke="#B83B0B" stroke-width="7" stroke-linecap="round" stroke-dasharray="180" data-layout-allow-overlap/>
      <path id="s13-arr2" d="M 1100 510 Q 1185 450 1260 510" fill="none" stroke="#B83B0B" stroke-width="7" stroke-linecap="round" stroke-dasharray="180" data-layout-allow-overlap/>
    </svg>

    <!-- Domino 1: Board trigger -->
    <div class="cm-card dark" id="s13-dom0" data-layout-allow-overlap style="position:absolute;left:160px;top:310px;width:360px;height:520px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #E85A1F;z-index:5;">
      <div style="width:68px;height:68px;border-radius:16px;background:#F5C518;color:#0F0F0F;display:flex;align-items:center;justify-content:center;font-size:32px;font-weight:900;">01</div>
      <div>
        <div style="font-size:20px;font-weight:800;color:#F5C518;">HỘI ĐỒNG QUẢN TRỊ</div>
        <div style="font-size:38px;font-weight:900;color:#EFE9D9;margin-top:8px;line-height:1.15;">ASTRONOMER KHÔNG NƯƠNG TAY</div>
      </div>
      <div style="height:10px;border-radius:999px;background:#E85A1F;"></div>
    </div>

    <!-- Domino 2: +3 Days -->
    <div class="cm-card orange" id="s13-dom1" data-layout-allow-overlap style="position:absolute;left:690px;top:310px;width:430px;height:520px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="padding:8px 18px;border-radius:999px;background:#0F0F0F;color:#EFE9D9;font-size:20px;font-weight:900;">CHỈ SAU 72H</span>
        ${ICONS.broken}
      </div>
      <div style="font-size:66px;font-weight:900;line-height:1.12;" data-var-text="${d1}">+3 NGÀY</div>
      <div>
        <div style="font-size:30px;font-weight:900;line-height:1.18;" data-var-text="${d1s}">ANDY BYRON TỪ CHỨC CEO</div>
        <div class="cm-sub" style="margin-top:8px;">Buộc phải nộp đơn rời ghế ngay lập tức</div>
      </div>
    </div>

    <!-- Domino 3: +1 Week -->
    <div class="cm-card pink" id="s13-dom2" data-layout-allow-overlap style="position:absolute;left:1290px;top:310px;width:450px;height:520px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="padding:8px 18px;border-radius:999px;background:#0F0F0F;color:#EFE9D9;font-size:20px;font-weight:900;">HỆ LỤY KÉP</span>
        ${ICONS.ring}
      </div>
      <div style="font-size:66px;font-weight:900;line-height:1.12;" data-var-text="${d2}">+1 TUẦN</div>
      <div>
        <div style="font-size:28px;font-weight:900;line-height:1.18;" data-var-text="${d2s}">KRISTIN CABOT RỜI CTY & LY HÔN</div>
        <div class="cm-sub" style="margin-top:8px;">Mất chức Giám đốc Nhân sự và đệ đơn ly hôn chồng</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s13-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s13-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    tl.fromTo(q('#s13-dom0'), { y: -24, rotation: 0 }, { y: 0, rotation: 6, duration: 0.45, ease: 'power3.out', transformOrigin: 'bottom right' }, 0.8);
    tl.fromTo(q('#s13-arr1'), { strokeDashoffset: 180 }, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 3.0);
    popIn('#s13-dom1', 3.4, { y: -24, rotation: -3 }, { y: 0, rotation: 5 }, 0.46, 'back.out(1.6)');
    tl.fromTo(q('#s13-arr2'), { strokeDashoffset: 180 }, { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 6.3);
    popIn('#s13-dom2', 6.8, { y: -24, rotation: -2 }, { y: 0, rotation: 4 }, 0.46, 'back.out(1.6)');
  `;
  return wrapScene(num, "Domino Sụp Đổ +3 Ngày & +1 Tuần", dur, bodyHtml, js);
}

function scene14() {
  const num = 14, start = 165.66, dur = 11.84;
  const k = regVar("s14_k", "Cảnh 14 — Hậu quả Andy Byron", "BÁN NHÀ $5,8 TRIỆU & Ở ẨN HƠN 1 NĂM");
  const p = regVar("s14_p", "Cảnh 14 — Giá bán nhà NY", "$5,8 TRIỆU USD");
  const st = regVar("s14_st", "Cảnh 14 — Ở ẩn", "Ở ẨN HƠN 1 NĂM → THÁNG 11/2026");
  const hl = regVar("s14_hl", "Cảnh 14 — Tiêu đề Hindustan Times", "EX-ASTRONOMER CEO WHO RESIGNED AFTER COLDPLAY KISS CAM CONTROVERSY LANDS NEW JOB AT SOFTWARE STARTUP");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 2.3, "slam");
  queueSfx(start, 5.2, "click");
  queueSfx(start, 7.8, "notify");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s14-k"><span data-var-text="${k}">BÁN NHÀ $5,8 TRIỆU & Ở ẨN HƠN 1 NĂM</span></div>
      <div class="cm-date-pill" id="s14-d">CẬP NHẬT 11/2026</div>
    </div>

    <!-- Left Card: New York Townhouse SVG + Timeline -->
    <div class="cm-card" id="s14-left" data-layout-allow-overlap style="position:absolute;left:76px;top:150px;width:760px;height:830px;padding:34px;box-shadow:12px 12px 0 #E85A1F;">
      <svg viewBox="0 0 690 430" width="690" height="430">
        <!-- NY Townhouse vector -->
        <polygon points="345,28 110,164 580,164" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        <rect x="148" y="164" width="394" height="236" rx="12" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
        <rect x="196" y="204" width="110" height="92" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="384" y="204" width="110" height="92" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="296" y="302" width="98" height="98" rx="8" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="374" cy="354" r="7" fill="#F5C518"/>
        <!-- SOLD tag -->
        <g id="s14-sold" data-layout-allow-overlap>
          <rect x="440" y="64" width="210" height="68" rx="14" fill="#0F0F0F" stroke="#F5C518" stroke-width="4"/>
          <text x="545" y="106" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">ĐÃ BÁN NHÀ NY</text>
        </g>
      </svg>

      <div style="margin-top:20px;display:flex;align-items:center;justify-content:space-between;background:#F5C518;border:4px solid #0F0F0F;border-radius:18px;padding:18px 24px;" id="s14-price">
        <div style="font-size:24px;font-weight:900;">GIÁ TRỊ CĂN NHÀ NEW YORK</div>
        <div style="font-size:44px;font-weight:900;color:#B83B0B;" data-var-text="${p}">$5,8 TRIỆU USD</div>
      </div>

      <div class="cm-card green" id="s14-hide" style="margin-top:20px;padding:18px 24px;box-shadow:6px 6px 0 #0F0F0F;">
        <div style="font-size:24px;font-weight:900;" data-var-text="${st}">Ở ẨN HƠN 1 NĂM → THÁNG 11/2026</div>
        <div class="cm-sub" style="margin-top:6px;">Âm thầm tìm việc mới tại một startup phần mềm khác</div>
      </div>
    </div>

    <!-- Right Card: Authentic Hindustan Times Newspaper Clipping -->
    <div class="cm-evidence-paper" id="s14-paper" data-layout-allow-overlap style="position:absolute;right:76px;top:170px;width:940px;height:780px;padding:42px;box-shadow:14px 14px 0 #136636;">
      <div class="cm-masthead" style="font-size:22px;padding-bottom:18px;margin-bottom:28px;">
        <span>HINDUSTAN TIMES</span>
        <span>21/11/2026</span>
      </div>
      <div style="font-size:18px;font-weight:800;color:#136636;margin-bottom:18px;">TECH NEWS • SILICON VALLEY UPDATE</div>
      <div style="font-size:38px;font-weight:900;line-height:1.35;">
        <span class="cm-hl-yellow" data-var-text="${hl}">EX-ASTRONOMER CEO WHO RESIGNED AFTER COLDPLAY KISS CAM CONTROVERSY LANDS NEW JOB AT SOFTWARE STARTUP</span>
      </div>
      <div style="margin-top:46px;display:flex;gap:16px;">
        <div style="flex:1;height:16px;border-radius:999px;background:#E4DCC4;"></div>
        <div style="flex:1;height:16px;border-radius:999px;background:#E4DCC4;"></div>
      </div>
      <div style="margin-top:18px;height:16px;width:72%;border-radius:999px;background:#E4DCC4;"></div>
      <div style="margin-top:38px;padding:18px 24px;border-radius:16px;background:#0F0F0F;color:#EFE9D9;font-size:22px;font-weight:800;display:flex;align-items:center;justify-content:space-between;">
        <span>TÁI XUẤT ÂM THẦM SAU 16 THÁNG RỜI GHẾ CEO</span>
        <span style="color:#F5C518;">11/2026</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s14-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s14-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s14-left', 0.22, { x: -24 }, { x: 0 }, 0.42);
    popIn('#s14-sold', 2.30, { scale: 1.3, rotation: -12 }, { scale: 1, rotation: -6 }, 0.38, 'back.out(2)');
    popIn('#s14-price', 2.40, { scale: 0.92 }, { scale: 1 }, 0.40);
    popIn('#s14-hide', 5.20, { y: 18 }, { y: 0 }, 0.42);
    popIn('#s14-paper', 7.80, { x: 30, rotation: 3 }, { x: 0, rotation: -1.5 }, 0.50, 'back.out(1.4)');
  `;
  return wrapScene(num, "Bán Nhà $5,8M & Báo Hindustan Times", dur, bodyHtml, js);
}

// Ch.3: Brian Krzanich — Intel (02:57.50 - 03:59.44)
function scene15() {
  return buildWayBScene({
    num: 15,
    title: "Brian Krzanich — Cựu CEO Intel (06/2018)",
    start: 177.5,
    dur: 13.0,
    broll: "shot-15.mp4",
    kicker: "NHÂN VẬT SỐ 2: BRIAN KRZANICH • CEO INTEL",
    kickerStyle: "dark",
    datePill: "THÁNG 06/2018",
    shadow: "green",
    bottomCards: [
      { t: 4.8, sfx: "click", variant: "yellow", icon: "cpu", title: "NGAY TRONG CHÍNH NGÀNH BÁN DẪN", sub: "Tập đoàn chip hàng đầu thế giới giai đoạn 2013–2018" },
      { t: 7.5, sfx: "ping", variant: "orange", icon: "alert", title: "ĐỐI LẬP HOÀN TOÀN VỚI JENSEN HUANG", sub: "Cùng ngành bán dẫn nhưng kết cục một trời một vực" },
    ],
  });
}

function scene16() {
  const num = 16, start = 190.5, dur = 9.5;
  const k = regVar("s16_k", "Cảnh 16 — Thâm niên Intel", "36 NĂM GẮN BÓ TẠI INTEL (1982 → 2013)");
  const s1 = regVar("s16_s1", "Cảnh 16 — Bậc 1", "1982 • KỸ SƯ QUÈN");
  const s2 = regVar("s16_s2", "Cảnh 16 — Bậc 2", "36 NĂM CỐNG HIẾN");
  const s3 = regVar("s16_s3", "Cảnh 16 — Bậc 3", "2013 • GHẾ CEO INTEL");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 0.7, "click");
  queueSfx(start, 2.5, "pop");
  queueSfx(start, 5.2, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s16-k">${ICONS.cpu}<span data-var-text="${k}">36 NĂM GẮN BÓ TẠI INTEL (1982 → 2013)</span></div>
      <div class="cm-date-pill" id="s16-d">KHÔNG PHẢI NGƯỜI NGOÀI MỚI TỚI</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <line x1="110" y1="920" x2="1810" y2="920" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
      <!-- Ascending growth trajectory arrow -->
      <path id="s16-traj" d="M 330 560 L 920 350 L 1460 180" fill="none" stroke="#B83B0B" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 10" data-layout-allow-overlap/>
      <polygon id="s16-tip" points="1450,158 1495,168 1465,204" fill="#B83B0B" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card" id="s16-b1" data-layout-allow-overlap style="position:absolute;left:150px;top:630px;width:440px;height:270px;display:flex;flex-direction:column;justify-content:center;padding:30px;box-shadow:10px 10px 0 #0F0F0F;z-index:5;">
      <div style="font-size:48px;font-weight:900;color:#B83B0B;">1982</div>
      <div style="font-size:30px;font-weight:900;margin-top:10px;" data-var-text="${s1}">1982 • KỸ SƯ QUÈN</div>
      <div class="cm-sub" style="margin-top:8px;">Bắt đầu từ vị trí kỹ sư cấp thấp</div>
    </div>

    <div class="cm-card yellow" id="s16-b2" data-layout-allow-overlap style="position:absolute;left:710px;top:430px;width:480px;height:470px;display:flex;flex-direction:column;justify-content:center;padding:34px;box-shadow:10px 10px 0 #0F0F0F;z-index:5;">
      <div style="font-size:74px;font-weight:900;line-height:1.12;">36 NĂM</div>
      <div style="font-size:32px;font-weight:900;margin-top:14px;" data-var-text="${s2}">36 NĂM CỐNG HIẾN</div>
      <div class="cm-sub" style="margin-top:10px;">Đi lên qua hàng loạt vị trí sản xuất và vận hành tại Intel</div>
    </div>

    <div class="cm-card green" id="s16-b3" data-layout-allow-overlap style="position:absolute;left:1310px;top:240px;width:460px;height:660px;display:flex;flex-direction:column;justify-content:space-between;padding:36px;box-shadow:12px 12px 0 #E85A1F;z-index:5;">
      <div style="padding:10px 20px;border-radius:999px;background:#F5C518;color:#0F0F0F;font-weight:900;font-size:20px;align-self:flex-start;">ĐỈNH CAO QUYỀN LỰC</div>
      <div>
        <div style="font-size:80px;font-weight:900;color:#EFE9D9;line-height:1.12;">2013</div>
        <div style="font-size:34px;font-weight:900;color:#F5C518;margin-top:12px;" data-var-text="${s3}">2013 • GHẾ CEO INTEL</div>
        <div class="cm-sub" style="margin-top:12px;">Chính thức lên ngôi người đứng đầu đế chế bán dẫn số 1 nước Mỹ</div>
      </div>
      <div style="height:12px;border-radius:999px;background:#F5C518;"></div>
    </div>
  `;

  const js = `
    popIn('#s16-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s16-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s16-b1', 0.70, { y: 36, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s16-b2', 2.50, { y: 36, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
    tl.fromTo(q('#s16-traj'), { strokeDashoffset: 1300 }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.out' }, 2.8);
    popIn('#s16-tip', 4.35, { scale: 0.5 }, { scale: 1 }, 0.25);
    popIn('#s16-b3', 5.20, { y: 40, scale: 0.92 }, { y: 0, scale: 1 }, 0.48);
  `;
  return wrapScene(num, "36 Năm Bậc Thang Sự Nghiệp Brian Krzanich", dur, bodyHtml, js);
}

function scene17() {
  return buildWayBScene({
    num: 17,
    title: "Tố Giác Tình Cảm Quá Khứ Dù Doanh Thu Kỷ Lục",
    start: 200.0,
    dur: 15.0,
    broll: "shot-17.mp4",
    kicker: "06/2018 • DOANH THU INTEL VƯỢT KỲ VỌNG",
    kickerStyle: "green",
    datePill: "TỐ GIÁC NỘI BỘ",
    shadow: "green",
    bottomCards: [
      { t: 4.5, sfx: "warn", variant: "orange", icon: "alert", title: "TỐ GIÁC MỐI QUAN HỆ QUÁ KHỨ VỚI NỮ NHÂN VIÊN" },
      { t: 10.0, sfx: "click", variant: "yellow", icon: "doc", title: "ĐIỀU TRA KẾT LUẬN: TỰ NGUYỆN & ĐÃ KẾT THÚC", sub: "Dù không ép buộc và đã chấm dứt từ trước" },
    ],
  });
}

function scene18() {
  const num = 18, start = 215.0, dur = 14.5;
  const k = regVar("s18_k", "Cảnh 18 — Chính sách Intel", "CHÍNH SÁCH CẤM HẸN HÒ NỘI BỘ — KHÔNG NGOẠI LỆ");
  const st = regVar("s18_st", "Cảnh 18 — Quyết định 21/06", "✕ TỪ CHỨC NGAY • 21/06/2018");
  const bt = regVar("s18_bt", "Cảnh 18 — Rút khỏi HĐQT", "ÁP DỤNG CHO MỌI CẤP BẬC KỂ CẢ CEO • RÚT KHỎI HĐQT");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.0, "click");
  queueSfx(start, 5.2, "warn");
  queueSfx(start, 6.7, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s18-k">${ICONS.gavel}<span data-var-text="${k}">CHÍNH SÁCH CẤM HẸN HÒ NỘI BỘ — KHÔNG NGOẠI LỆ</span></div>
      <div class="cm-date-pill" id="s18-d">21/06/2018</div>
    </div>

    <div class="cm-card" id="s18-stage" data-layout-allow-overlap style="position:absolute;left:96px;top:144px;width:1728px;height:680px;padding:30px;box-shadow:12px 12px 0 #0F0F0F;z-index:3;">
      <svg viewBox="0 0 1660 620" width="1660" height="620" data-layout-allow-overlap>
        <!-- Conveyor belt frame -->
        <rect x="60" y="420" width="1540" height="58" rx="29" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
        <g fill="#0F0F0F">
          <circle cx="110" cy="449" r="14"/><circle cx="310" cy="449" r="14"/><circle cx="510" cy="449" r="14"/>
          <circle cx="710" cy="449" r="14"/><circle cx="910" cy="449" r="14"/><circle cx="1110" cy="449" r="14"/>
          <circle cx="1310" cy="449" r="14"/><circle cx="1510" cy="449" r="14"/>
        </g>

        <!-- Moving CEO Card on Conveyor -->
        <g id="s18-idcard" data-layout-allow-overlap>
          <rect x="130" y="210" width="330" height="202" rx="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="156" y="238" width="90" height="28" rx="8" fill="#136636"/>
          <text x="201" y="258" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="14">CEO INTEL</text>
          <text x="156" y="308" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="25">BRIAN KRZANICH</text>
          <text x="156" y="346" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="18">QUAN HỆ VỚI NHÂN VIÊN</text>
          <rect x="156" y="366" width="240" height="20" rx="10" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5"/>
        </g>

        <!-- Central Scanner Gate -->
        <rect x="650" y="70" width="360" height="390" rx="26" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="5" data-layout-allow-overlap/>
        <rect x="684" y="138" width="292" height="114" rx="16" fill="#161618" stroke="#EFE9D9" stroke-width="3"/>
        <text x="830" y="184" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="21">NON-FRATERNIZATION</text>
        <text x="830" y="220" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">KHÔNG NGOẠI LỆ</text>
        <!-- Red alarm light -->
        <circle id="s18-lamp" cx="830" cy="100" r="18" fill="#E85A1F" stroke="#EFE9D9" stroke-width="3" data-layout-allow-overlap/>
        <!-- Laser scan beam -->
        <rect x="690" y="274" width="280" height="10" rx="5" fill="#E85A1F" id="s18-beam" data-layout-allow-overlap/>
      </svg>

      <!-- Red Stamp Overlay positioned cleanly above the exited card -->
      <div class="cm-stamp" id="s18-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="right:76px;top:48px;font-size:32px;padding:18px 28px;background:#E85A1F;color:#0F0F0F;border-color:#0F0F0F;">
        <span data-var-text="${st}">✕ TỪ CHỨC NGAY • 21/06/2018</span>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card dark" id="s18-bot" style="flex:1;padding:18px 28px;text-align:center;">
        <span class="cm-h2" data-var-text="${bt}">ÁP DỤNG CHO MỌI CẤP BẬC KỂ CẢ CEO • RÚT KHỎI HĐQT</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s18-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s18-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s18-stage', 0.20, { scale: 0.96 }, { scale: 1 }, 0.40);
    tl.fromTo(q('#s18-idcard'), { x: 0 }, { x: 540, duration: 3.6, ease: 'power2.inOut' }, 1.2);
    tl.fromTo(q('#s18-beam'), { scaleX: 0.2 }, { scaleX: 1, duration: 0.6, yoyo: true, repeat: 2, svgOrigin: '830 279' }, 4.6);
    tl.fromTo(q('#s18-lamp'), { scale: 1 }, { scale: 1.35, duration: 0.3, yoyo: true, repeat: 3, svgOrigin: '830 100' }, 5.2);
    tl.to(q('#s18-idcard'), { x: 960, duration: 1.4, ease: 'power2.out' }, 5.6);
    popIn('#s18-stamp', 6.70, { scale: 1.45, rotation: -12 }, { scale: 1, rotation: -5 }, 0.36, 'back.out(2)');
    popIn('#s18-bot', 8.00, { y: 20 }, { y: 0 }, 0.42);
  `;
  return wrapScene(num, "Máy Quét Chính Sách Intel Không Ngoại Lệ", dur, bodyHtml, js);
}

function scene19() {
  const num = 19, start = 229.5, dur = 9.94;
  const k = regVar("s19_k", "Cảnh 19 — Cú sốc 2018", "CÚ SỐC LÃNH ĐẠO 2018 & VÒNG XOÁY TRƯỢT DÀI");
  const g1 = regVar("s19_g1", "Cảnh 19 — Đối thủ tăng", "TSMC & NVIDIA BỨT PHÁ");
  const g2 = regVar("s19_g2", "Cảnh 19 — Intel giảm", "INTEL TRƯỢT DÀI");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.0, "click");
  queueSfx(start, 4.4, "ping");
  queueSfx(start, 5.2, "warn");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s19-k"><span data-var-text="${k}">CÚ SỐC LÃNH ĐẠO 2018 & VÒNG XOÁY TRƯỢT DÀI</span></div>
      <div class="cm-date-pill" id="s19-d">2018 → 2026</div>
    </div>

    <div class="cm-card" id="s19-stage" data-layout-allow-overlap style="position:absolute;left:96px;top:144px;width:1728px;height:750px;padding:30px;box-shadow:12px 12px 0 #E85A1F;">
      <svg viewBox="0 0 1660 680" width="1660" height="680" data-layout-allow-overlap>
        <!-- Grid -->
        <g stroke="#E4DCC4" stroke-width="2.5">
          <line x1="120" y1="110" x2="1560" y2="110"/><line x1="120" y1="260" x2="1560" y2="260"/>
          <line x1="120" y1="410" x2="1560" y2="410"/><line x1="120" y1="560" x2="1560" y2="560"/>
        </g>
        <!-- Axes -->
        <line x1="120" y1="70" x2="120" y2="590" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>
        <line x1="120" y1="590" x2="1580" y2="590" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>

        <!-- Vertical 2018 pivot -->
        <line id="s19-piv" x1="560" y1="70" x2="560" y2="590" stroke="#0F0F0F" stroke-width="4" stroke-dasharray="10 8" data-layout-allow-overlap/>
        <rect x="490" y="602" width="140" height="44" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <text x="560" y="631" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">2018</text>

        <!-- Shared pre-2018 climb -->
        <path d="M 150 400 L 560 325" fill="none" stroke="#0F0F0F" stroke-width="10" stroke-linecap="round"/>
        <circle cx="560" cy="325" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>

        <!-- TSMC & NVIDIA upward path + arrowhead -->
        <path id="s19-up" d="M 560 325 C 820 270, 1140 165, 1460 112" fill="none" stroke="#136636" stroke-width="12" stroke-linecap="round" stroke-dasharray="1000" data-layout-allow-overlap/>
        <polygon id="s19-up-tip" points="1445,88 1502,106 1456,136" fill="#136636" data-layout-allow-overlap/>

        <!-- INTEL downward path + arrowhead (ends clearly left of the label card) -->
        <path id="s19-dn" d="M 560 325 C 760 390, 960 475, 1140 526" fill="none" stroke="#E85A1F" stroke-width="12" stroke-linecap="round" stroke-dasharray="1000" data-layout-allow-overlap/>
        <polygon id="s19-dn-tip" points="1136,502 1184,536 1126,550" fill="#E85A1F" data-layout-allow-overlap/>
      </svg>

      <!-- Well-spaced HTML label cards inside chart corners, zero overlap with lines or arrows -->
      <div class="cm-card green" id="s19-lbl1" data-layout-allow-overlap style="position:absolute;right:80px;top:36px;padding:16px 26px;">
        <div style="font-size:28px;font-weight:900;color:#F5C518;" data-var-text="${g1}">TSMC & NVIDIA BỨT PHÁ</div>
      </div>
      <div class="cm-card orange" id="s19-lbl2" data-layout-allow-overlap style="position:absolute;right:80px;bottom:110px;padding:16px 26px;">
        <div style="font-size:28px;font-weight:900;" data-var-text="${g2}">INTEL TRƯỢT DÀI</div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s19-bot" style="flex:1;padding:16px 28px;text-align:center;">
        <span class="cm-h2">INTEL KHÔNG BAO GIỜ GỌI BRIAN KRZANICH QUAY TRỞ LẠI</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s19-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s19-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s19-stage', 0.22, { scale: 0.96 }, { scale: 1 }, 0.42);
    popIn('#s19-bot', 0.80, { y: 18 }, { y: 0 }, 0.40);
    tl.fromTo(q('#s19-up'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' }, 4.2);
    popIn('#s19-up-tip', 6.1, { scale: 0.5 }, { scale: 1 }, 0.25);
    popIn('#s19-lbl1', 5.8, { x: 24 }, { x: 0 }, 0.42);
    tl.fromTo(q('#s19-dn'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' }, 4.6);
    popIn('#s19-dn-tip', 6.5, { scale: 0.5 }, { scale: 1 }, 0.25);
    popIn('#s19-lbl2', 6.2, { x: 24 }, { x: 0 }, 0.42);
  `;
  return wrapScene(num, "Biểu Đồ Cuộc Đua Bán Dẫn TSMC Nvidia vs Intel", dur, bodyHtml, js);
}

// Ch.4: Mark Hurd — HP / Oracle (03:59.44 - 05:01.59)
function scene20() {
  // STRICT PA1: Never display "BỊ BẮT" — neutral factual label!
  return buildWayBScene({
    num: 20,
    title: "Mark Hurd — CEO HP (08/2010)",
    start: 239.44,
    dur: 16.56,
    broll: "shot-20.mp4",
    kicker: "MARK HURD • CEO HP (08/2010)",
    kickerStyle: "cream",
    datePill: "THÁNG 08/2010",
    shadow: "orange",
    bottomCards: [
      { t: 6.8, sfx: "warn", variant: "orange", icon: "alert", title: "CÚ SỤP ĐỔ RÚNG ĐỘNG THUNG LŨNG SILICON" },
      { t: 11.2, sfx: "ping", variant: "yellow", icon: "dollar", title: "VỰC DẬY HP TỪ 2005 • NGÔI SAO PHỐ WALL" },
    ],
  });
}

function scene21() {
  return buildWayBScene({
    num: 21,
    title: "Đơn Tố Cáo Jodi Fisher & Lỗi Che Giấu Quan Hệ",
    start: 256.0,
    dur: 16.8,
    broll: "shot-21.mp4",
    kicker: "ĐƠN TỐ CÁO TỪ CỰU NHÀ THẦU SỰ KIỆN",
    kickerStyle: "yellow",
    datePill: "08/2010 • ĐIỀU TRA ĐỘC LẬP",
    shadow: "orange",
    cornerBadges: [
      { t: 3.5, sfx: "pop", bg: "#F5C518", icon: "doc", text: "JODI FISHER • ĐƠN TỐ CÁO", top: 142, left: 82 },
    ],
    bottomCards: [
      { t: 10.2, sfx: "click", variant: "green", icon: "check", title: "KẾT LUẬN: KHÔNG QUẤY RỐI TÌNH DỤC" },
      { t: 13.0, sfx: "warn", variant: "pink", icon: "alert", title: "LỘ LỖI CHẾT NGƯỜI CHE GIẤU QUAN HỆ THÂN MẬT" },
    ],
  });
}

function scene22() {
  const num = 22, start = 272.8, dur = 17.7;
  const k = regVar("s22_k", "Cảnh 22 — Hóa đơn kê khống", "KÊ KHỐNG HÓA ĐƠN CÔNG TÁC & BỮA TỐI");
  const cmp = regVar("s22_cmp", "Cảnh 22 — So sánh Jensen", "GIỐNG JENSEN HUANG: THIẾU TRUNG THỰC KHI BỊ ĐIỀU TRA");
  const st = regVar("s22_st", "Cảnh 22 — Mộc ép từ chức", "ÉP TỪ CHỨC CHỦ TỊCH & CEO • 06/08/2010");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.5, "click");
  queueSfx(start, 6.0, "notify");
  queueSfx(start, 11.8, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s22-k">${ICONS.doc}<span data-var-text="${k}">KÊ KHỐNG HÓA ĐƠN CÔNG TÁC & BỮA TỐI</span></div>
      <div class="cm-date-pill" id="s22-d">06/08/2010 • HP</div>
    </div>

    <!-- Left: Corporate Receipt + Moving SVG Magnifying Glass -->
    <div class="cm-card" id="s22-receipt" data-layout-allow-overlap style="position:absolute;left:96px;top:148px;width:880px;height:840px;padding:34px;box-shadow:12px 12px 0 #0F0F0F;">
      <svg viewBox="0 0 810 760" width="810" height="760" data-layout-allow-overlap>
        <path d="M 50 26 L 760 26 L 760 710 L 725 688 L 690 710 L 655 688 L 620 710 L 585 688 L 550 710 L 515 688 L 480 710 L 445 688 L 410 710 L 375 688 L 340 710 L 305 688 L 270 710 L 235 688 L 200 710 L 165 688 L 130 710 L 95 688 L 50 710 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
        <rect x="92" y="64" width="626" height="68" rx="14" fill="#0F0F0F"/>
        <text x="405" y="107" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26">CHỨNG TỪ CÔNG TÁC • HEWLETT-PACKARD</text>

        <text x="102" y="185" fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="22">CHI PHÍ KHÁCH SẠN &amp; SỰ KIỆN</text>
        <text x="690" y="185" text-anchor="end" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">$4.200</text>
        <line x1="92" y1="212" x2="718" y2="212" stroke="#0F0F0F" stroke-width="2.5" stroke-dasharray="8 6"/>

        <rect x="88" y="242" width="634" height="64" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <text x="108" y="282" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">✕ BỮA TỐI RIÊNG TƯ (TIỀN CTY)</text>
        <text x="702" y="282" text-anchor="end" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="21">SAI LỆCH</text>

        <rect x="88" y="338" width="634" height="64" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3"/>
        <text x="108" y="378" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">✕ CHỨNG TỪ KÈM JODI FISHER</text>
        <text x="702" y="378" text-anchor="end" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="21">CHE GIẤU</text>

        <text x="102" y="468" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="25">KẾT LUẬN: MẤT SẠCH NIỀM TIN TÀI CHÍNH</text>

        <!-- Moving magnifying glass (scans rows cleanly, rests on red target stamp lower right of receipt) -->
        <circle cx="585" cy="590" r="48" fill="#F5C518" stroke="#B83B0B" stroke-width="5" stroke-dasharray="10 6"/>
        <text x="585" y="598" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="20">100%</text>
        <g id="s22-lens" data-layout-allow-overlap>
          <circle cx="240" cy="300" r="68" fill="rgba(79, 167, 245, 0.20)" stroke="#0F0F0F" stroke-width="8"/>
          <line x1="288" y1="348" x2="352" y2="412" stroke="#0F0F0F" stroke-width="15" stroke-linecap="round"/>
          <line x1="288" y1="348" x2="352" y2="412" stroke="#E85A1F" stroke-width="8" stroke-linecap="round"/>
        </g>
      </svg>
    </div>

    <!-- Right Column: Comparison & Stamp -->
    <div class="cm-card yellow" id="s22-cmp" data-layout-allow-overlap style="position:absolute;right:96px;top:210px;width:780px;padding:34px;box-shadow:10px 10px 0 #136636;">
      <div style="font-size:20px;font-weight:800;color:#B83B0B;">ĐỐI CHIẾU HÀNH VI</div>
      <div style="font-size:34px;font-weight:900;line-height:1.22;margin-top:10px;" data-var-text="${cmp}">GIỐNG JENSEN HUANG: THIẾU TRUNG THỰC KHI BỊ ĐIỀU TRA</div>
      <div class="cm-sub" style="margin-top:12px;font-size:22px;">Sự thiếu minh bạch tài chính khiến HĐQT HP mất sạch niềm tin</div>
    </div>

    <div class="cm-stamp" id="s22-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="right:110px;top:590px;width:760px;text-align:center;font-size:34px;padding:28px 34px;background:#E85A1F;color:#0F0F0F;border-color:#0F0F0F;">
      <span data-var-text="${st}">ÉP TỪ CHỨC CHỦ TỊCH & CEO • 06/08/2010</span>
    </div>
  `;

  const js = `
    popIn('#s22-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s22-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s22-receipt', 0.24, { y: 26 }, { y: 0 }, 0.45);
    tl.fromTo(q('#s22-lens'), { x: 0, y: -30 }, { x: 345, y: 290, duration: 4.0, ease: 'power1.inOut' }, 1.5);
    popIn('#s22-cmp', 6.00, { x: 30 }, { x: 0 }, 0.45);
    popIn('#s22-stamp', 11.80, { scale: 1.4, rotation: -10 }, { scale: 1, rotation: -3 }, 0.38, 'back.out(2)');
  `;
  return wrapScene(num, "Hóa Đơn Công Tác Kê Khống & Ép Từ Chức", dur, bodyHtml, js);
}

function scene23() {
  return buildWayBScene({
    num: 23,
    title: "Oracle Trải Thảm Đỏ Sau 1 Tháng",
    start: 290.5,
    dur: 11.09,
    broll: "shot-23.mp4",
    kicker: "CÚ LẬT KÈO TRỚ TRÊU SAU ĐÚNG 1 THÁNG",
    kickerStyle: "dark",
    datePill: "09/2010 • ORACLE",
    shadow: "green",
    bottomCards: [
      { t: 2.2, sfx: "ping", variant: "green", icon: "check", title: "LARRY ELLISON TRẢI THẢM ĐỎ", sub: "Mời Mark Hurd về làm Đồng Chủ tịch Oracle" },
      { t: 7.8, sfx: "warn", variant: "orange", icon: "broken", title: "HP: KHỦNG HOẢNG THAY CEO LIÊN TỤC", sub: "Bất ổn lãnh đạo kéo dài nhiều năm sau đó" },
    ],
  });
}

// Ch.5: Bill Gates — Microsoft (05:01.59 - 06:13.56)
function scene24() {
  return buildWayBScene({
    num: 24,
    title: "Bill Gates — Hình Ảnh Hoàn Hảo Trước 2021",
    start: 301.59,
    dur: 16.47,
    broll: "shot-24.mp4",
    kicker: "BILL GATES • ĐỒNG SÁNG LẬP MICROSOFT",
    kickerStyle: "green",
    datePill: "PHÁT HIỆN 2019 → 2026",
    shadow: "green",
    bottomCards: [
      { t: 9.5, sfx: "click", variant: "yellow", title: "THIÊN TÀI MỌT SÁCH HIỀN LÀNH" },
      { t: 12.2, sfx: "click", variant: "green-shadow", title: "SỐNG GIẢN DỊ" },
      { t: 13.8, sfx: "pop", variant: "pink", title: "NHÀ TỪ THIỆN VĨ ĐẠI", sub: "Cùng Melinda French Gates" },
    ],
  });
}

function scene25() {
  return buildWayBScene({
    num: 25,
    title: "Hình Tượng Nứt Vỡ & Ly Hôn 05/2021",
    start: 318.06,
    dur: 7.94,
    broll: "shot-25.mp4",
    kicker: "HÌNH TƯỢNG HOÀN HẢO NỨT VỠ HOÀN TOÀN",
    kickerStyle: "orange",
    datePill: "THÁNG 05/2021",
    shadow: "orange",
    extraHtml: `<svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;pointer-events:none;z-index:5;" data-layout-allow-overlap>
      <path id="s25-crack" d="M 1550 105 L 1490 215 L 1545 275 L 1465 395 L 1510 470" fill="none" stroke="#F5C518" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="520" data-layout-allow-overlap/>
    </svg>`,
    extraJs: `tl.fromTo(q('#s25-crack'), { strokeDashoffset: 520 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power3.out' }, 0.8);`,
    bottomCards: [
      { t: 3.6, sfx: "slam", variant: "orange", icon: "ring", fontSize: 28, title: "BILL & MELINDA TUYÊN BỐ LY HÔN", sub: "Chấm dứt cuộc hôn nhân kéo dài 27 năm (05/2021)" },
    ],
  });
}

function scene26() {
  return buildWayBScene({
    num: 26,
    title: "WSJ & NYT Phanh Phui Điều Tra 2019",
    start: 326.0,
    dur: 16.35,
    broll: "shot-26.mp4",
    kicker: "THE WALL STREET JOURNAL & NEW YORK TIMES",
    kickerStyle: "cream",
    datePill: "NĂM 2000 → NỬA CUỐI 2019",
    shadow: "orange",
    bottomCards: [
      { t: 5.2, sfx: "notify", variant: "yellow", icon: "doc", title: "NỬA CUỐI 2019: HĐQT MICROSOFT ĐIỀU TRA BÍ MẬT" },
      { t: 10.0, sfx: "warn", variant: "pink", icon: "mail", title: "THƯ NỮ KỸ SƯ MICROSOFT", sub: "Tiết lộ quan hệ kéo dài nhiều năm bắt đầu từ năm 2000" },
    ],
  });
}

function scene27() {
  return buildWayBScene({
    num: 27,
    title: "Bill Gates Rút Khỏi HĐQT Microsoft 03/2020",
    start: 342.35,
    dur: 11.95,
    broll: "shot-27.mp4",
    kicker: "KHÔNG PHÙ HỢP NGỒI GHẾ HỘI ĐỒNG QUẢN TRỊ",
    kickerStyle: "dark",
    datePill: "THÁNG 03/2020",
    shadow: "green",
    miniClip: {
      t: 3.2,
      source: "THE GUARDIAN",
      date: "2021",
      headline: "BILL GATES LEFT MICROSOFT BOARD AMID INQUIRY INTO RELATIONSHIP WITH EMPLOYEE",
      top: 145,
      right: 85,
      width: 520,
    },
    bottomCards: [
      { t: 7.4, sfx: "slam", variant: "orange", icon: "broken", title: "03/2020 • RÚT KHỎI HĐQT MICROSOFT", sub: "Rời đi trước khi cuộc điều tra độc lập hoàn tất" },
    ],
  });
}

function scene28() {
  return buildWayBScene({
    num: 28,
    title: "Họp Nội Bộ 02/2026 & Ad-lib B2",
    start: 354.3,
    dur: 19.26,
    broll: "shot-28.mp4",
    kicker: "HỌP NỘI BỘ QUỸ GATES • GIẢI TRÌNH EPSTEIN",
    kickerStyle: "yellow",
    datePill: "THÁNG 02/2026",
    shadow: "pink",
    cornerBadges: [
      { t: 7.5, sfx: "warn", bg: "#F5C518", icon: "alert", text: "THỪA NHẬN THÊM 2 MỐI QUAN HỆ NGOÀI LUỒNG", top: 142, left: 82 },
    ],
    bottomCards: [
      { t: 12.6, sfx: "pop", variant: "pink", flag: "RU", title: "#1 KỲ THỦ BÀI BRIDGE (NGA)" },
      { t: 14.0, sfx: "ping", variant: "yellow", flag: "RU", title: "#2 NHÀ VẬT LÝ HẠT NHÂN (NGA)", sub: "\"Toàn quen những người có trí óc\"" },
    ],
  });
}

// Ch.6: Jeff Bezos — Amazon & Venice (06:13.56 - 07:39.98)
function scene29() {
  return buildWayBScene({
    num: 29,
    title: "Jeff Bezos — Bậc Thầy Xử Lý Khủng Hoảng",
    start: 373.56,
    dur: 13.44,
    broll: "shot-29.mp4",
    kicker: "JEFF BEZOS • NHÀ SÁNG LẬP AMAZON",
    kickerStyle: "yellow",
    datePill: "NĂM 2019",
    shadow: "green",
    bottomCards: [
      { t: 5.0, sfx: "ping", variant: "green", icon: "shield", fontSize: 27, title: "XỬ LÝ KHỦNG HOẢNG NGOẠI TÌNH MÀ KHÔNG MẤT GHẾ CEO", sub: "Không ai qua mặt được chiến thuật của Jeff Bezos" },
    ],
  });
}

function scene30() {
  return buildWayBScene({
    num: 30,
    title: "Tweet Ly Hôn & National Enquirer",
    start: 387.0,
    dur: 16.4,
    broll: "shot-30.mp4",
    kicker: "TWEET LY HÔN & BÁO LÁ CẢI TUNG TIN NHẮN",
    kickerStyle: "cream",
    datePill: "09/01/2019",
    shadow: "pink",
    bottomCards: [
      { t: 1.2, sfx: "click", variant: "yellow", icon: "ring", title: "MACKENZIE SCOTT • 25 NĂM TỪ GARA AMAZON" },
      { t: 8.2, sfx: "warn", variant: "pink", icon: "mail", title: "NATIONAL ENQUIRER & LAUREN SÁNCHEZ", sub: "Vài giờ sau Tweet ly hôn, báo tung loạt tin nhắn tình cảm" },
    ],
  });
}

function scene31() {
  return buildWayBScene({
    num: 31,
    title: "Ván Bài Medium 'No Thank You, Mr. Pecker'",
    start: 403.4,
    dur: 19.7,
    broll: "shot-31.mp4",
    kicker: "PHẢN ĐÒN TỐNG TIỀN TRÊN NỀN TẢNG MEDIUM",
    kickerStyle: "dark",
    datePill: "THÁNG 02/2019",
    shadow: "orange",
    cornerBadges: [
      { t: 13.2, sfx: "slam", bg: "#F5C518", icon: "doc", text: "\"NO THANK YOU, MR. PECKER\"", top: 142, left: 82 },
    ],
    bottomCards: [
      { t: 10.0, sfx: "ping", variant: "green", icon: "shield", title: "ĐĂNG CÔNG KHAI TOÀN BỘ EMAIL TỐNG TIỀN", sub: "Lật ngược thế cờ: Kẻ ngoại tình → Nạn nhân âm mưu tống tiền" },
    ],
  });
}

function scene32() {
  const num = 32, start = 423.1, dur = 17.1;
  const k = regVar("s32_k", "Cảnh 32 — Cái giá giữ ghế CEO", "GIỮ TRỌN GHẾ CEO — CHUYỂN GIAO ~$38 TỶ USD");
  const keep = regVar("s32_keep", "Cảnh 32 — Jeff Bezos giữ", "75% + 100% QUYỀN BIỂU QUYẾT");
  const give = regVar("s32_give", "Cảnh 32 — Chuyển MacKenzie", "25% CỔ PHẦN (~$38 TỶ USD)");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.0, "ping");
  queueSfx(start, 8.0, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s32-k">${ICONS.dollar}<span data-var-text="${k}">GIỮ TRỌN GHẾ CEO — CHUYỂN GIAO ~$38 TỶ USD</span></div>
      <div class="cm-date-pill" id="s32-d">KHÔNG HỢP ĐỒNG TIỀN HÔN NHÂN</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <!-- Upper thick green stream (75%) -->
      <path id="s32-flow-top" d="M 540 480 C 780 480, 820 330, 1080 330" fill="none" stroke="#136636" stroke-width="58" stroke-linecap="round" stroke-dasharray="720" data-layout-allow-overlap/>
      <!-- Lower orange stream (25%) -->
      <path id="s32-flow-bot" d="M 540 620 C 780 620, 820 755, 1080 755" fill="none" stroke="#E85A1F" stroke-width="34" stroke-linecap="round" stroke-dasharray="720" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card yellow" id="s32-src" data-layout-allow-overlap style="position:absolute;left:96px;top:300px;width:444px;height:480px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="font-size:22px;font-weight:800;color:#B83B0B;">KHỐI TÀI SẢN CHUNG</div>
      <div style="font-size:48px;font-weight:900;margin-top:12px;line-height:1.15;">CỔ PHẦN AMAZON</div>
      <div style="margin-top:20px;padding:10px 26px;border-radius:999px;background:#0F0F0F;color:#F5C518;font-size:32px;font-weight:900;">100%</div>
    </div>

    <div class="cm-card green" id="s32-keep" data-layout-allow-overlap style="position:absolute;right:96px;top:175px;width:744px;height:310px;display:flex;flex-direction:column;justify-content:center;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="font-size:22px;font-weight:800;color:#F5C518;">JEFF BEZOS GIỮ LẠI</div>
      <div style="font-size:42px;font-weight:900;color:#EFE9D9;margin-top:10px;" data-var-text="${keep}">75% + 100% QUYỀN BIỂU QUYẾT</div>
      <div class="cm-sub" style="margin-top:12px;font-size:22px;">Giữ vững tuyệt đối chiếc ghế CEO của Amazon</div>
    </div>

    <div class="cm-card pink" id="s32-give" data-layout-allow-overlap style="position:absolute;right:96px;top:565px;width:744px;height:330px;display:flex;flex-direction:column;justify-content:center;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="font-size:22px;font-weight:900;">CHUYỂN GIAO CHO MACKENZIE SCOTT</div>
      <div style="font-size:46px;font-weight:900;margin-top:10px;" data-var-text="${give}">25% CỔ PHẦN (~$38 TỶ USD)</div>
      <div class="cm-sub" style="margin-top:12px;font-size:21px;">Cái giá đắt nhất lịch sử hôn nhân nhân loại</div>
    </div>
  `;

  const js = `
    popIn('#s32-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s32-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s32-src', 0.25, { x: -28 }, { x: 0 }, 0.45);
    tl.fromTo(q('#s32-flow-top'), { strokeDashoffset: 720 }, { strokeDashoffset: 0, duration: 1.0, ease: 'power2.out' }, 0.8);
    popIn('#s32-keep', 1.00, { x: 28 }, { x: 0 }, 0.45);
    tl.fromTo(q('#s32-flow-bot'), { strokeDashoffset: 720 }, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.out' }, 7.6);
    popIn('#s32-give', 8.00, { x: 28, scale: 0.94 }, { x: 0, scale: 1 }, 0.48);
  `;
  return wrapScene(num, "Sơ Đồ Sankey Phân Chia Cổ Phần $38 Tỷ", dur, bodyHtml, js);
}

function scene33() {
  return buildWayBScene({
    num: 33,
    title: "Đám Cưới Venice 06/2025 & Ad-lib B3",
    start: 440.2,
    dur: 19.78,
    broll: "shot-33.mp4",
    kicker: "ĐÁM CƯỚI XA HOA TẠI VENICE, Ý",
    kickerStyle: "pink",
    datePill: "THÁNG 06/2025",
    shadow: "pink",
    bottomCards: [
      { t: 5.2, sfx: "pop", variant: "pink", icon: "check", title: "✓ CƯỚI NGƯỜI MỚI", sub: "Lauren Sánchez tại Venice 06/2025" },
      { t: 11.2, sfx: "ping", variant: "green", icon: "check", title: "✓ GIỮ NGUYÊN GHẾ CEO", sub: "Không mất quyền kiểm soát" },
      { t: 15.6, sfx: "click", variant: "yellow", icon: "dollar", title: "-$38 TỶ CỔ PHẦN", sub: "\"Happy ending\" đắt giá nhất" },
    ],
  });
}

// Ch.7: Sergey Brin — Google Glass (07:39.98 - 08:58.24)
function scene34() {
  return buildWayBScene({
    num: 34,
    title: "Sergey Brin — Drama Tại Google 2013",
    start: 459.98,
    dur: 12.22,
    broll: "shot-34.mp4",
    kicker: "SERGEY BRIN • ĐỒNG SÁNG LẬP GOOGLE",
    kickerStyle: "dark",
    datePill: "NĂM 2013",
    shadow: "green",
    bottomCards: [
      { t: 4.2, sfx: "pop", variant: "yellow", icon: "alert", title: "DRAMA TÌNH CÔNG SỞ ĐẬM CHẤT NGÔN TÌNH", sub: "Ngay tại đại bản doanh Google năm 2013" },
    ],
  });
}

function scene35() {
  return buildWayBScene({
    num: 35,
    title: "Cuộc Hôn Nhân 6 Năm Với Anne Wojcicki",
    start: 472.2,
    dur: 10.8,
    broll: "shot-35.mp4",
    kicker: "ANNE WOJCICKI • HÔN NHÂN 6 NĂM",
    kickerStyle: "cream",
    datePill: "23ANDME & YOUTUBE",
    shadow: "orange",
    bottomCards: [
      { t: 3.2, sfx: "click", variant: "yellow", title: "ĐỒNG SÁNG LẬP HÃNG XÉT NGHIỆM GEN 23ANDME" },
      { t: 7.8, sfx: "pop", variant: "pink", title: "EM GÁI CỰU CEO YOUTUBE SUSAN WOJCICKI" },
    ],
  });
}

function scene36() {
  return buildWayBScene({
    num: 36,
    title: "Amanda Rosenberg — Quản Lý Tiếp Thị Google Glass",
    start: 483.0,
    dur: 8.0,
    broll: "shot-36.mp4",
    kicker: "TRUYỀN THÔNG MỸ PHANH PHUI HẸN HÒ BÍ MẬT",
    kickerStyle: "pink",
    datePill: "DỰ ÁN GOOGLE GLASS",
    shadow: "pink",
    bottomCards: [
      { t: 2.2, sfx: "notify", variant: "pink", icon: "alert", fontSize: 27, title: "AMANDA ROSENBERG • QUẢN LÝ TIẾP THỊ GOOGLE GLASS" },
    ],
  });
}

function scene37() {
  const num = 37, start = 491.0, dur = 12.3;
  const k = regVar("s37_k", "Cảnh 37 — Cú twist tam giác", "TÌNH TAY BA NỘI BỘ GOOGLE: CÚ TWIST CỰC GẮT");
  const b1 = regVar("s37_b1", "Cảnh 37 — Nhân vật 1", "SERGEY BRIN • ĐỒNG SÁNG LẬP GOOGLE");
  const b2 = regVar("s37_b2", "Cảnh 37 — Nhân vật 2", "HUGO BARRA • PHÓ CHỦ TỊCH ANDROID");
  const b3 = regVar("s37_b3", "Cảnh 37 — Nhân vật 3", "AMANDA ROSENBERG • GOOGLE GLASS");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.6, "slam");
  queueSfx(start, 5.2, "click");
  queueSfx(start, 6.8, "warn");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s37-k">${ICONS.alert}<span data-var-text="${k}">TÌNH TAY BA NỘI BỘ GOOGLE: CÚ TWIST CỰC GẮT</span></div>
      <div class="cm-date-pill" id="s37-d">GOOGLEPLEX 2013</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <!-- Pinboard red strings -->
      <path id="s37-str-hb" d="M 1420 420 L 960 660" fill="none" stroke="#B83B0B" stroke-width="8" stroke-linecap="round" stroke-dasharray="600" data-layout-allow-overlap/>
      <path id="s37-str-sb" d="M 500 420 L 960 660" fill="none" stroke="#E85A1F" stroke-width="8" stroke-linecap="round" stroke-dasharray="600" data-layout-allow-overlap/>
      <!-- Pin dots -->
      <circle cx="500" cy="215" r="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="3"/>
      <circle cx="1420" cy="215" r="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="3"/>
    </svg>

    <div class="cm-card" id="s37-c1" data-layout-allow-overlap style="position:absolute;left:140px;top:210px;width:580px;padding:30px;box-shadow:12px 12px 0 #136636;z-index:5;">
      <div style="padding:8px 16px;border-radius:999px;background:#136636;color:#EFE9D9;display:inline-block;font-weight:900;font-size:18px;">ÔNG CHỦ GOOGLE</div>
      <div style="font-size:32px;font-weight:900;margin-top:14px;" data-var-text="${b1}">SERGEY BRIN • ĐỒNG SÁNG LẬP GOOGLE</div>
    </div>

    <div class="cm-card yellow" id="s37-c2" data-layout-allow-overlap style="position:absolute;right:140px;top:210px;width:580px;padding:30px;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="padding:8px 16px;border-radius:999px;background:#0F0F0F;color:#F5C518;display:inline-block;font-weight:900;font-size:18px;">BẠN TRAI CŨ TRƯỚC ĐÓ</div>
      <div style="font-size:32px;font-weight:900;margin-top:14px;" data-var-text="${b2}">HUGO BARRA • PHÓ CHỦ TỊCH ANDROID</div>
    </div>

    <div class="cm-stamp" id="s37-twist" data-layout-allow-overlap data-layout-allow-occlusion style="left:755px;top:270px;width:410px;text-align:center;font-size:30px;background:#F5C518;color:#0F0F0F;border-color:#0F0F0F;">
      CÚ TWIST CỰC GẮT
    </div>

    <div class="cm-card pink" id="s37-c3" data-layout-allow-overlap style="position:absolute;left:600px;top:650px;width:720px;padding:32px;text-align:center;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="padding:8px 18px;border-radius:999px;background:#0F0F0F;color:#EFE9D9;display:inline-block;font-weight:900;font-size:18px;">TÂM ĐIỂM TAM GIÁC TÌNH ÁI</div>
      <div style="font-size:34px;font-weight:900;margin-top:14px;" data-var-text="${b3}">AMANDA ROSENBERG • GOOGLE GLASS</div>
    </div>
  `;

  const js = `
    popIn('#s37-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s37-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s37-c1', 0.35, { x: -24, rotation: -3 }, { x: 0, rotation: -1.5 }, 0.42);
    popIn('#s37-twist', 3.60, { scale: 1.35, rotation: -8 }, { scale: 1, rotation: -3 }, 0.36, 'back.out(2)');
    popIn('#s37-c3', 5.00, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.42);
    tl.fromTo(q('#s37-str-sb'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, 5.1);
    popIn('#s37-c2', 6.80, { x: 24, rotation: 3 }, { x: 0, rotation: 1.5 }, 0.45);
    tl.fromTo(q('#s37-str-hb'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.9, ease: 'power2.out' }, 7.0);
  `;
  return wrapScene(num, "Bảng Điều Tra Tình Tay Ba Google Glass", dur, bodyHtml, js, "", "cm-pinboard");
}

function scene38() {
  return buildWayBScene({
    num: 38,
    title: "Hugo Barra Rời Google Sang Xiaomi Trung Quốc",
    start: 503.3,
    dur: 10.6,
    broll: "shot-38.mp4",
    kicker: "HUGO BARRA RỜI GOOGLE SANG TRUNG QUỐC",
    flags: ["CN"],
    kickerStyle: "yellow",
    datePill: "THÁNG 08/2013",
    shadow: "orange",
    bottomCards: [
      { t: 3.4, sfx: "ping", variant: "orange", flag: "CN", fontSize: 27, title: "GOOGLE → PHÓ CHỦ TỊCH TOÀN CẦU XIAOMI (TRUNG QUỐC)", sub: "Bất ngờ tuyên bố ra đi ngay giữa tin đồn tình tay ba 08/2013" },
    ],
  });
}

function scene39() {
  return buildWayBScene({
    num: 39,
    title: "Siêu Biểu Quyết Bảo Vệ Sergey Brin",
    start: 513.9,
    dur: 11.44,
    broll: "shot-39.mp4",
    kicker: "VỊ THẾ CỦA SERGEY BRIN SAU LY HÔN 2015",
    kickerStyle: "dark",
    datePill: "LY HÔN 2015",
    shadow: "green",
    bottomCards: [
      { t: 1.2, sfx: "click", variant: "pink", icon: "ring", title: "LY HÔN ANNE WOJCICKI (2015)" },
      { t: 5.0, sfx: "ding", variant: "green", icon: "shield", title: "SIÊU BIỂU QUYẾT (BRIN + LARRY PAGE)", sub: "Kiểm soát tuyệt đối Google → vị thế không hề sứt mẻ" },
    ],
  });
}

function scene40() {
  const num = 40, start = 525.34, dur = 12.9;
  const k = regVar("s40_k", "Cảnh 40 — Bùng binh Google", "DRAMA \"BÙNG BINH\" CÁC MẢNG CỦA GOOGLE");
  const q = regVar("s40_q", "Cảnh 40 — Câu hỏi Glass", "GOOGLE GLASS BỊ KHAI TỬ VÌ DRAMA NÀY?");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 5.5, "pop");
  queueSfx(start, 6.5, "pop");
  queueSfx(start, 7.4, "warn");
  queueSfx(start, 9.2, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s40-k"><span data-var-text="${k}">DRAMA "BÙNG BINH" CÁC MẢNG CỦA GOOGLE</span></div>
      <div class="cm-date-pill" id="s40-d">GÓC NHÌN LỊCH SỬ</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:2;" data-layout-allow-overlap>
      <circle cx="960" cy="480" r="290" fill="none" stroke="#E4DCC4" stroke-width="6" stroke-dasharray="16 12"/>
      <path id="s40-sp1" d="M 960 480 L 420 300" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-dasharray="600" data-layout-allow-overlap/>
      <path id="s40-sp2" d="M 960 480 L 1500 300" fill="none" stroke="#136636" stroke-width="7" stroke-dasharray="600" data-layout-allow-overlap/>
      <path id="s40-sp3" d="M 960 480 L 960 770" fill="none" stroke="#B83B0B" stroke-width="8" stroke-dasharray="400" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card dark" id="s40-hub" data-layout-allow-overlap style="position:absolute;left:790px;top:370px;width:340px;height:220px;display:flex;flex-direction:column;align-items:center;justify-content:center;border-radius:999px;box-shadow:10px 10px 0 #F5C518;z-index:5;">
      <div style="font-size:48px;font-weight:900;color:#EFE9D9;">GOOGLE</div>
      <div style="font-size:18px;font-weight:800;color:#F5C518;margin-top:6px;">HỆ SINH THÁI</div>
    </div>

    <div class="cm-card pink" id="s40-yt" data-layout-allow-overlap style="position:absolute;left:180px;top:210px;width:430px;padding:28px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;z-index:5;">
      <div style="font-size:38px;font-weight:900;">YOUTUBE</div>
      <div class="cm-sub" style="margin-top:8px;">Susan Wojcicki (Chị gái Anne)</div>
    </div>

    <div class="cm-card green" id="s40-an" data-layout-allow-overlap style="position:absolute;right:180px;top:210px;width:430px;padding:28px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;z-index:5;">
      <div style="font-size:38px;font-weight:900;color:#F5C518;">ANDROID</div>
      <div class="cm-sub" style="margin-top:8px;">Hugo Barra (Rời sang Xiaomi)</div>
    </div>

    <div class="cm-card orange" id="s40-gl" data-layout-allow-overlap style="position:absolute;left:560px;top:730px;width:800px;padding:28px;text-align:center;box-shadow:12px 12px 0 #0F0F0F;z-index:5;">
      <div style="font-size:38px;font-weight:900;" data-var-text="${q}">GOOGLE GLASS BỊ KHAI TỬ VÌ DRAMA NÀY?</div>
      <div class="cm-sub" style="margin-top:8px;font-size:20px;">Một trong những câu chuyện nội bộ kỳ lạ nhất Silicon Valley</div>
    </div>
  `;

  const js = `
    popIn('#s40-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s40-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s40-hub', 0.35, { scale: 0.8 }, { scale: 1 }, 0.45);
    tl.fromTo(q('#s40-sp1'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.65 }, 5.2);
    popIn('#s40-yt', 5.50, { scale: 0.88 }, { scale: 1 }, 0.40);
    tl.fromTo(q('#s40-sp2'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.65 }, 6.2);
    popIn('#s40-an', 6.50, { scale: 0.88 }, { scale: 1 }, 0.40);
    tl.fromTo(q('#s40-sp3'), { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 0.65 }, 7.1);
    popIn('#s40-gl', 7.40, { y: 24, scale: 0.92 }, { y: 0, scale: 1 }, 0.48);
  `;
  return wrapScene(num, "Bùng Binh YouTube Android Google Glass", dur, bodyHtml, js);
}

// Ch.8: Quy Luật Silicon Valley & Closing Plate (08:58.24 - 10:09.95)
function scene41() {
  const num = 41, start = 538.24, dur = 10.06;
  const k = regVar("s41_k", "Cảnh 41 — Đặt cạnh 7 CEO", "ĐẶT CẢ 7 CÂU CHUYỆN CẠNH NHAU");
  const cL = regVar("s41_cL", "Cảnh 41 — Cột trái", "BỊ ÉP TỪ CHỨC / MẤT GHẾ");
  const cR = regVar("s41_cR", "Cảnh 41 — Cột phải", "GIỮ GHẾ / TRỞ LẠI ĐỈNH CAO");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.2, "click");
  queueSfx(start, 2.2, "click");
  queueSfx(start, 3.2, "click");
  queueSfx(start, 4.2, "pop");
  queueSfx(start, 5.2, "pop");
  queueSfx(start, 6.0, "pop");
  queueSfx(start, 7.0, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s41-k"><span data-var-text="${k}">ĐẶT CẢ 7 CÂU CHUYỆN CẠNH NHAU</span></div>
      <div class="cm-date-pill" id="s41-d">BẢNG PHÂN LOẠI KẾT CỤC</div>
    </div>

    <!-- Left Column: Hired CEOs -->
    <div class="cm-card orange" id="s41-left" data-layout-allow-overlap style="position:absolute;left:96px;top:148px;width:820px;height:840px;padding:32px;box-shadow:12px 12px 0 #0F0F0F;">
      <div style="background:#0F0F0F;color:#EFE9D9;border-radius:16px;padding:18px 24px;font-size:30px;font-weight:900;text-align:center;" data-var-text="${cL}">BỊ ÉP TỪ CHỨC / MẤT GHẾ</div>
      <div style="display:flex;flex-direction:column;gap:28px;margin-top:34px;">
        <div class="cm-card" id="s41-l1" style="padding:26px 30px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:34px;font-weight:900;">BRIAN KRZANICH</span>
          <span style="padding:8px 18px;border-radius:999px;background:#F5C518;font-weight:900;font-size:20px;">INTEL • 2018</span>
        </div>
        <div class="cm-card" id="s41-l2" style="padding:26px 30px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:34px;font-weight:900;">MARK HURD</span>
          <span style="padding:8px 18px;border-radius:999px;background:#F5C518;font-weight:900;font-size:20px;">HP • 2010</span>
        </div>
        <div class="cm-card" id="s41-l3" style="padding:26px 30px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:34px;font-weight:900;">ANDY BYRON</span>
          <span style="padding:8px 18px;border-radius:999px;background:#F5C518;font-weight:900;font-size:20px;">ASTRONOMER • 2025</span>
        </div>
      </div>
    </div>

    <!-- Right Column: Founders / Jensen -->
    <div class="cm-card green" id="s41-right" data-layout-allow-overlap style="position:absolute;right:96px;top:148px;width:820px;height:840px;padding:32px;box-shadow:12px 12px 0 #F5C518;">
      <div style="background:#F5C518;color:#0F0F0F;border-radius:16px;padding:18px 24px;font-size:30px;font-weight:900;text-align:center;" data-var-text="${cR}">GIỮ GHẾ / TRỞ LẠI ĐỈNH CAO</div>
      <div style="display:flex;flex-direction:column;gap:20px;margin-top:26px;">
        <div class="cm-card" id="s41-r1" style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:32px;font-weight:900;">JEFF BEZOS</span>
          <span style="padding:8px 18px;border-radius:999px;background:#136636;color:#EFE9D9;font-weight:900;font-size:19px;">AMAZON • 2019</span>
        </div>
        <div class="cm-card" id="s41-r2" style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:32px;font-weight:900;">SERGEY BRIN</span>
          <span style="padding:8px 18px;border-radius:999px;background:#136636;color:#EFE9D9;font-weight:900;font-size:19px;">GOOGLE • 2013</span>
        </div>
        <div class="cm-card" id="s41-r3" style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:32px;font-weight:900;">BILL GATES</span>
          <span style="padding:8px 18px;border-radius:999px;background:#0F0F0F;color:#EFE9D9;font-weight:900;font-size:19px;">MICROSOFT • RỜI HĐQT</span>
        </div>
        <div class="cm-card yellow" id="s41-r4" style="padding:24px 28px;display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:34px;font-weight:900;">JENSEN HUANG</span>
          <span style="padding:8px 18px;border-radius:999px;background:#0F0F0F;color:#F5C518;font-weight:900;font-size:19px;">TRỞ LẠI 23/11/2026</span>
        </div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s41-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s41-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s41-left', 0.25, { x: -24 }, { x: 0 }, 0.40);
    popIn('#s41-right', 0.35, { x: 24 }, { x: 0 }, 0.40);
    popIn('#s41-l1', 1.20, { x: -24 }, { x: 0 }, 0.38);
    popIn('#s41-l2', 2.20, { x: -24 }, { x: 0 }, 0.38);
    popIn('#s41-l3', 3.20, { x: -24 }, { x: 0 }, 0.38);
    popIn('#s41-r1', 4.20, { x: 24 }, { x: 0 }, 0.38);
    popIn('#s41-r2', 5.20, { x: 24 }, { x: 0 }, 0.38);
    popIn('#s41-r3', 6.00, { x: 24 }, { x: 0 }, 0.38);
    popIn('#s41-r4', 7.00, { scale: 0.90, x: 24 }, { scale: 1, x: 0 }, 0.45);
  `;
  return wrapScene(num, "So Sánh 7 CEO Trong Hai Nhóm Quyền Lực", dur, bodyHtml, js);
}

function scene42() {
  const num = 42, start = 548.3, dur = 9.4;
  const k = regVar("s42_k", "Cảnh 42 — Quy luật cốt lõi", "QUY LUẬT TRẦN TRỤI CỦA THUNG LŨNG SILICON");
  const wL = regVar("s42_wL", "Cảnh 42 — Đĩa nhẹ", "MỨC ĐỘ NGOẠI TÌNH");
  const wR = regVar("s42_wR", "Cảnh 42 — Đĩa nặng", "\"KHÔNG THỂ THAY THẾ\" VỚI TÚI TIỀN CỔ ĐÔNG");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.4, "click");
  queueSfx(start, 5.5, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s42-k"><span data-var-text="${k}">QUY LUẬT TRẦN TRỤI CỦA THUNG LŨNG SILICON</span></div>
      <div class="cm-date-pill" id="s42-d">THƯỚC ĐO QUYỀN LỰC THỰC SỰ</div>
    </div>

    <div class="cm-card" id="s42-stage" data-layout-allow-overlap style="position:absolute;left:96px;top:144px;width:1728px;height:790px;padding:30px;box-shadow:12px 12px 0 #E85A1F;">
      <svg viewBox="0 0 1660 720" width="1660" height="720" data-layout-allow-overlap>
        <!-- Fulcrum Pillar & Base -->
        <rect x="640" y="618" width="380" height="36" rx="18" fill="#0F0F0F"/>
        <rect x="812" y="130" width="36" height="495" rx="14" fill="#0F0F0F"/>
        <circle cx="830" cy="148" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>

        <!-- Pivoting Beam + Pans grouped coherently (beam tilts right clockwise!) -->
        <g id="s42-beam" data-layout-allow-overlap>
          <rect x="290" y="138" width="1080" height="20" rx="10" fill="#0F0F0F"/>
          <!-- Left Pan (Light: moves up when beam rotates +11deg around (830,148)) -->
          <line x1="340" y1="154" x2="290" y2="330" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="340" y1="154" x2="390" y2="330" stroke="#0F0F0F" stroke-width="5"/>
          <g id="s42-pan-l" data-layout-allow-overlap>
            <rect x="130" y="330" width="420" height="128" rx="20" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
            <text x="340" y="384" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="25">MỨC ĐỘ NGOẠI TÌNH</text>
            <text x="340" y="422" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="18">KHÔNG PHẢI YẾU TỐ QUYẾT ĐỊNH</text>
          </g>

          <!-- Right Pan (Heavy: sinks down lower!) -->
          <line x1="1320" y1="154" x2="1270" y2="330" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="1320" y1="154" x2="1370" y2="330" stroke="#0F0F0F" stroke-width="5"/>
          <g id="s42-pan-r" data-layout-allow-overlap>
            <rect x="1040" y="330" width="560" height="162" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
            <text x="1320" y="395" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="27">"KHÔNG THỂ THAY THẾ"</text>
            <text x="1320" y="442" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="22">ĐỐI VỚI TÚI TIỀN CỦA CỔ ĐÔNG</text>
          </g>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card pink" id="s42-bl" style="flex:1;padding:14px 22px;text-align:center;">
        <div style="font-size:24px;font-weight:900;" data-var-text="${wL}">MỨC ĐỘ NGOẠI TÌNH</div>
      </div>
      <div class="cm-card green" id="s42-br" style="flex:1.6;padding:14px 22px;text-align:center;">
        <div style="font-size:24px;font-weight:900;color:#F5C518;" data-var-text="${wR}">"KHÔNG THỂ THAY THẾ" VỚI TÚI TIỀN CỔ ĐÔNG</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s42-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s42-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s42-stage', 0.22, { scale: 0.96 }, { scale: 1 }, 0.42);
    popIn('#s42-pan-l', 3.40, { y: 20 }, { y: 0 }, 0.38);
    popIn('#s42-bl', 3.40, { y: 18 }, { y: 0 }, 0.38);
    popIn('#s42-pan-r', 5.40, { y: -18 }, { y: 0 }, 0.42);
    popIn('#s42-br', 5.50, { y: 18 }, { y: 0 }, 0.42);
    // Tilt beam right (+11deg clockwise around fulcrum (830, 148)) while counter-tilting pans level!
    tl.to(q('#s42-beam'), { rotation: 11, svgOrigin: '830 148', duration: 1.4, ease: 'power3.out' }, 5.55);
    tl.to(q('#s42-pan-l'), { rotation: -11, svgOrigin: '340 330', duration: 1.4, ease: 'power3.out' }, 5.55);
    tl.to(q('#s42-pan-r'), { rotation: -11, svgOrigin: '1320 330', duration: 1.4, ease: 'power3.out' }, 5.55);
  `;
  return wrapScene(num, "Bàn Cân Quy Luật Không Thể Thay Thế", dur, bodyHtml, js);
}

function scene43() {
  const num = 43, start = 557.7, dur = 12.12;
  const k = regVar("s43_k", "Cảnh 43 — CEO đi làm thuê", "CEO ĐI LÀM THUÊ: HĐQT GẠCH TÊN TRONG 72 GIỜ");
  const st = regVar("s43_st", "Cảnh 43 — Dấu mộc 72h", "✕ GẠCH TÊN TRONG 72H • BẢO VỆ HÌNH ẢNH");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.4, "click");
  queueSfx(start, 5.2, "notify");
  queueSfx(start, 8.8, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s43-k">${ICONS.gavel}<span data-var-text="${k}">CEO ĐI LÀM THUÊ: HĐQT GẠCH TÊN TRONG 72 GIỜ</span></div>
      <div class="cm-date-pill" id="s43-d">HURD • KRZANICH • BYRON</div>
    </div>

    <div class="cm-card" id="s43-stage" data-layout-allow-overlap style="position:absolute;left:96px;top:148px;width:1728px;height:760px;padding:30px;box-shadow:12px 12px 0 #0F0F0F;">
      <svg viewBox="0 0 1660 690" width="1660" height="690" data-layout-allow-overlap>
        <!-- Conveyor track -->
        <rect x="60" y="510" width="1540" height="54" rx="27" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>

        <!-- 3 CEO Tags on track (stop neatly with breathing room before the 660 gate) -->
        <g id="s43-cards" data-layout-allow-overlap>
          <rect x="90" y="250" width="330" height="80" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="255" y="299" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="25">MARK HURD</text>

          <rect x="90" y="344" width="330" height="80" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/>
          <text x="255" y="393" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="25">BRIAN KRZANICH</text>

          <rect x="90" y="438" width="330" height="72" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
          <text x="255" y="483" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="25">ANDY BYRON</text>
        </g>

        <!-- Central 72H Clock & Board Gate -->
        <rect x="660" y="76" width="340" height="456" rx="28" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="5" data-layout-allow-overlap/>
        <circle cx="830" cy="245" r="110" fill="#EFE9D9" stroke="#F5C518" stroke-width="8"/>
        <line x1="830" y1="152" x2="830" y2="168" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="922" y1="245" x2="906" y2="245" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="830" y1="338" x2="830" y2="322" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="738" y1="245" x2="754" y2="245" stroke="#0F0F0F" stroke-width="5"/>
        <!-- Rotating Clock Hands -->
        <line id="s43-hand-h" x1="830" y1="245" x2="830" y2="190" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
        <line id="s43-hand-m" x1="830" y1="245" x2="885" y2="245" stroke="#B83B0B" stroke-width="6" stroke-linecap="round"/>
        <circle cx="830" cy="245" r="10" fill="#0F0F0F"/>
        <text x="830" y="422" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="48">72 GIỜ</text>
        <text x="830" y="472" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="21">HỘI ĐỒNG QUẢN TRỊ</text>
      </svg>

      <div class="cm-stamp" id="s43-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="right:88px;top:240px;width:500px;text-align:center;font-size:32px;padding:28px;background:#E85A1F;color:#0F0F0F;border-color:#0F0F0F;">
        <span data-var-text="${st}">✕ GẠCH TÊN TRONG 72H • BẢO VỆ HÌNH ẢNH</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s43-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s43-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s43-stage', 0.22, { scale: 0.96 }, { scale: 1 }, 0.42);
    tl.fromTo(q('#s43-cards'), { x: 0 }, { x: 180, duration: 3.4, ease: 'power2.inOut' }, 1.4);
    tl.fromTo(q('#s43-hand-m'), { rotation: 0 }, { rotation: 360 * 3, svgOrigin: '830 245', duration: 4.0, ease: 'power1.inOut' }, 5.0);
    tl.fromTo(q('#s43-hand-h'), { rotation: 0 }, { rotation: 240, svgOrigin: '830 245', duration: 4.0, ease: 'power1.inOut' }, 5.0);
    popIn('#s43-stamp', 8.80, { scale: 1.45, rotation: -12 }, { scale: 1, rotation: -5 }, 0.36, 'back.out(2)');
  `;
  return wrapScene(num, "Băng Chuyền 72 Giờ & HĐQT Gạch Tên", dur, bodyHtml, js);
}

function scene44() {
  const num = 44, start = 569.82, dur = 14.73;
  const k = regVar("s44_k", "Cảnh 44 — Siêu biểu quyết & Vốn hóa", "NHÀ SÁNG LẬP SIÊU BIỂU QUYẾT & KHIÊN $1.000 TỶ");
  const sh = regVar("s44_sh", "Cảnh 44 — Brin & Bezos", "SERGEY BRIN & JEFF BEZOS");
  const dn = regVar("s44_dn", "Cảnh 44 — Đe dọa đi", "-$1.800 TỶ ĐE DỌA");
  const up = regVar("s44_up", "Cảnh 44 — Quay lại", "+$1.000 TỶ / 1 PHIÊN");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.2, "click");
  queueSfx(start, 7.2, "warn");
  queueSfx(start, 11.2, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s44-k">${ICONS.shield}<span data-var-text="${k}">NHÀ SÁNG LẬP SIÊU BIỂU QUYẾT & KHIÊN $1.000 TỶ</span></div>
      <div class="cm-date-pill" id="s44-d">QUYỀN LỰC TUYỆT ĐỐI</div>
    </div>

    <!-- Left Shield Card -->
    <div class="cm-card yellow" id="s44-left" data-layout-allow-overlap style="position:absolute;left:96px;top:150px;width:540px;height:830px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #136636;">
      <svg viewBox="0 0 460 320" width="460" height="320">
        <path d="M230 22 L410 74 V166 C410 248 330 296 230 314 C130 296 50 248 50 166 V74 Z" fill="#136636" stroke="#0F0F0F" stroke-width="6" stroke-linejoin="round"/>
        <text x="230" y="155" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="38">SIÊU</text>
        <text x="230" y="208" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34">BIỂU QUYẾT</text>
      </svg>
      <div>
        <div style="font-size:34px;font-weight:900;line-height:1.2;" data-var-text="${sh}">SERGEY BRIN & JEFF BEZOS</div>
        <div class="cm-sub" style="margin-top:10px;font-size:21px;">Nắm giữ cổ phần kiểm soát tuyệt đối tập đoàn</div>
      </div>
    </div>

    <!-- Right V-Shape Nvidia Market Cap Chart -->
    <div class="cm-card" id="s44-right" data-layout-allow-overlap style="position:absolute;right:96px;top:150px;width:1130px;height:830px;padding:32px;box-shadow:12px 12px 0 #E85A1F;">
      <div style="font-size:28px;font-weight:900;margin-bottom:10px;">HIỆU ỨNG JENSEN HUANG TRÊN THỊ TRƯỜNG CHỨNG KHOÁN</div>
      <svg viewBox="0 0 1060 660" width="1060" height="660" data-layout-allow-overlap>
        <g stroke="#E4DCC4" stroke-width="2.5">
          <line x1="90" y1="120" x2="1000" y2="120"/><line x1="90" y1="300" x2="1000" y2="300"/><line x1="90" y1="480" x2="1000" y2="480"/>
        </g>
        <line x1="90" y1="540" x2="1000" y2="540" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>
        <line x1="90" y1="70" x2="90" y2="540" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>

        <!-- Step Out Drop -->
        <path id="s44-dn-line" d="M 130 190 L 470 465" fill="none" stroke="#E85A1F" stroke-width="14" stroke-linecap="round" stroke-dasharray="600" data-layout-allow-overlap/>
        <circle id="s44-dot-bot" cx="470" cy="465" r="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5" data-layout-allow-overlap/>

        <!-- Step Back Surge (cleanly visible arrowhead below the upper green badge) -->
        <path id="s44-up-line" d="M 470 465 L 895 215" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round" stroke-dasharray="700" data-layout-allow-overlap/>
        <polygon id="s44-up-tip" points="878,196 932,192 908,242" fill="#136636" data-layout-allow-overlap/>
      </svg>

      <div class="cm-card orange" id="s44-badge-dn" data-layout-allow-overlap style="position:absolute;left:220px;bottom:64px;padding:14px 26px;">
        <div style="font-size:32px;font-weight:900;" data-var-text="${dn}">-$1.800 TỶ ĐE DỌA</div>
        <div class="cm-sub">Khi bước ra khỏi cửa</div>
      </div>

      <div class="cm-card green" id="s44-badge-up" data-layout-allow-overlap style="position:absolute;right:56px;top:90px;padding:16px 28px;box-shadow:8px 8px 0 #F5C518;">
        <div style="font-size:34px;font-weight:900;color:#F5C518;" data-var-text="${up}">+$1.000 TỶ / 1 PHIÊN</div>
        <div class="cm-sub">Khi bước ngược trở lại</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s44-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s44-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s44-left', 3.20, { x: -28 }, { x: 0 }, 0.45);
    popIn('#s44-right', 6.40, { x: 28 }, { x: 0 }, 0.45);
    tl.fromTo(q('#s44-dn-line'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 2.2, ease: 'power2.inOut' }, 7.2);
    popIn('#s44-dot-bot', 9.2, { scale: 0.4 }, { scale: 1 }, 0.3);
    popIn('#s44-badge-dn', 7.80, { y: 18 }, { y: 0 }, 0.40);
    tl.fromTo(q('#s44-up-line'), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: 2.0, ease: 'power2.out' }, 11.2);
    popIn('#s44-up-tip', 13.0, { scale: 0.5 }, { scale: 1 }, 0.28);
    popIn('#s44-badge-up', 11.60, { y: -16 }, { y: 0 }, 0.42);
  `;
  return wrapScene(num, "Khiên Siêu Biểu Quyết & Đồ Thị Chữ V $1.000 Tỷ", dur, bodyHtml, js);
}

function scene45() {
  return buildWayBScene({
    num: 45,
    title: "Hậu Thuẫn Tổng Thống Mỹ & Cơ Hội Thứ Hai",
    start: 584.55,
    dur: 7.3,
    broll: "shot-45.mp4",
    kicker: "HẬU THUẪN TRỰC TIẾP TỪ TỔNG THỐNG MỸ",
    flags: ["US"],
    kickerStyle: "yellow",
    datePill: "AIR FORCE ONE",
    shadow: "orange",
    bottomCards: [
      { t: 3.2, sfx: "ping", variant: "green", icon: "shield", fontSize: 27, title: "NGUYÊN TẮC QUẢN TRỊ KHẮT KHE BỊ BẺ CONG → CƠ HỘI THỨ HAI" },
    ],
  });
}

function scene46() {
  const num = 46, start = 591.85, dur = 10.75;
  const k = regVar("s46_k", "Cảnh 46 — Câu hỏi kết luận", "QUAN ĐIỂM CỦA BẠN VỀ CÚ QUAY XE SAU 11 NGÀY?");
  const lB = regVar("s46_lB", "Cảnh 46 — Luồng ý kiến 1", "QUYẾT ĐỊNH THỰC DỤNG SÁNG SUỐT ĐỂ CỨU THỊ TRƯỜNG?");
  const rB = regVar("s46_rB", "Cảnh 46 — Luồng ý kiến 2", "HAY LÀ MỘT TIỀN LỆ NGUY HIỂM CHO DOANH NGHIỆP?");
  const cta = regVar("s46_cta", "Cảnh 46 — Kêu gọi bình luận", "HÃY ĐỂ LẠI Ý KIẾN CỦA BẠN DƯỚI PHẦN BÌNH LUẬN ↓");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.4, "pop");
  queueSfx(start, 6.3, "warn");
  queueSfx(start, 8.5, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s46-k"><span data-var-text="${k}">QUAN ĐIỂM CỦA BẠN VỀ CÚ QUAY XE SAU 11 NGÀY?</span></div>
      <div class="cm-date-pill" id="s46-d">THẢO LUẬN CỘNG ĐỒNG</div>
    </div>

    <div class="cm-card green" id="s46-b1" data-layout-allow-overlap style="position:absolute;left:110px;top:178px;width:980px;padding:38px 44px;border-radius:30px;box-shadow:12px 12px 0 #F5C518;">
      <div style="font-size:20px;font-weight:800;color:#F5C518;">GÓC NHÌN THỊ TRƯỜNG</div>
      <div style="font-size:40px;font-weight:900;color:#EFE9D9;line-height:1.22;margin-top:12px;" data-var-text="${lB}">QUYẾT ĐỊNH THỰC DỤNG SÁNG SUỐT ĐỂ CỨU THỊ TRƯỜNG?</div>
    </div>

    <div class="cm-card orange" id="s46-b2" data-layout-allow-overlap style="position:absolute;right:110px;top:490px;width:980px;padding:38px 44px;border-radius:30px;box-shadow:12px 12px 0 #0F0F0F;">
      <div style="font-size:20px;font-weight:900;">GÓC NHÌN QUẢN TRỊ</div>
      <div style="font-size:40px;font-weight:900;line-height:1.22;margin-top:12px;" data-var-text="${rB}">HAY LÀ MỘT TIỀN LỆ NGUY HIỂM CHO DOANH NGHIỆP?</div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s46-cta" style="flex:1;max-width:1280px;padding:22px 36px;text-align:center;border-radius:999px;box-shadow:10px 10px 0 #136636;">
        <span style="font-size:32px;font-weight:900;" data-var-text="${cta}">HÃY ĐỂ LẠI Ý KIẾN CỦA BẠN DƯỚI PHẦN BÌNH LUẬN ↓</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s46-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s46-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s46-b1', 3.40, { x: -40, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    popIn('#s46-b2', 6.30, { x: 40, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    popIn('#s46-cta', 8.50, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Bong Bóng Tranh Luận Thực Dụng vs Tiền Lệ", dur, bodyHtml, js);
}

function scene47() {
  const num = 47, start = 602.6, dur = 7.35;
  const k = regVar("s47_k", "Cảnh 47 — Lời cảm ơn", "CẢM ƠN BẠN ĐÃ XEM HẾT VIDEO!");
  const sub = regVar("s47_sub", "Cảnh 47 — Nút đăng ký", "ĐĂNG KÝ KÊNH");
  const yr = regVar("s47_yr", "Cảnh 47 — Hẹn gặp lại", "TẠM BIỆT & HẸN GẶP LẠI Ở VIDEO LẦN SAU");

  queueSfx(start, 0.25, "ding");
  queueSfx(start, 2.5, "sparkle");
  queueSfx(start, 4.6, "pop");

  const bodyHtml = `
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:42px;padding:80px;" data-layout-allow-overlap>
      <div id="s47-thanks" style="font-size:74px;font-weight:900;color:#EFE9D9;text-align:center;line-height:1.18;" data-var-text="${k}">CẢM ƠN BẠN ĐÃ XEM HẾT VIDEO!</div>

      <div id="s47-cta" class="cm-card yellow" style="padding:28px 68px;border-radius:999px;border:5px solid #0F0F0F;box-shadow:12px 12px 0 #0F0F0F;display:inline-flex;align-items:center;gap:22px;">
        <svg viewBox="0 0 40 40" width="46" height="46"><circle cx="20" cy="20" r="18" fill="#DC2626" stroke="#0F0F0F" stroke-width="3"/><polygon points="16,12 29,20 16,28" fill="#FFFFFF"/></svg>
        <span style="font-size:44px;font-weight:900;color:#0F0F0F;" data-var-text="${sub}">ĐĂNG KÝ KÊNH</span>
      </div>

      <div id="s47-end" style="padding:16px 40px;border-radius:18px;border:4px solid #EFE9D9;color:#EFE9D9;font-size:32px;font-weight:900;text-align:center;" data-var-text="${yr}">TẠM BIỆT & HẸN GẶP LẠI Ở VIDEO LẦN SAU</div>
    </div>

    <div class="cm-card pink" id="s47-tag" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;top:96px;padding:16px 32px;border-radius:18px;box-shadow:8px 8px 0 #0F0F0F;font-size:26px;font-weight:900;">
      SILICON VALLEY • 2026
    </div>
  `;

  const js = `
    popIn('#s47-thanks', 0.20, { y: 20 }, { y: 0 }, 0.45, 'power3.out');
    popIn('#s47-cta', 2.50, { scale: 0.84 }, { scale: 1 }, 0.48, 'back.out(1.7)');
    popIn('#s47-tag', 4.10, { scale: 1.25, rotation: -12 }, { scale: 1, rotation: -6 }, 0.40);
    popIn('#s47-end', 4.60, { y: 16 }, { y: 0 }, 0.45);
  `;
  return wrapScene(num, "Closing Plate — Cảm Ơn & Đăng Ký Kênh", dur, bodyHtml, js, "", "cm-outro");
}

// =========================================================================
// ASSEMBLY & VALIDATION
// =========================================================================
const SCENE_BUILDERS = [
  scene01, scene02, scene03, scene04, scene05, scene06, scene07, scene08,
  scene09, scene10, scene11, scene12, scene13, scene14,
  scene15, scene16, scene17, scene18, scene19,
  scene20, scene21, scene22, scene23,
  scene24, scene25, scene26, scene27, scene28,
  scene29, scene30, scene31, scene32, scene33,
  scene34, scene35, scene36, scene37, scene38, scene39, scene40,
  scene41, scene42, scene43, scene44, scene45, scene46, scene47,
];

const TIMELINE_META = [
  [1, 0.0, 9.26, "01 — Jensen Huang Nộp Đơn Từ Chức (12/11/2026)"],
  [2, 9.26, 17.64, "02 — Alice Huang (Megaspeed) & Kimberly Powell"],
  [3, 17.64, 28.97, "03 — Sau 11 Ngày (23/11): HĐQT Tái Bổ Nhiệm"],
  [4, 28.97, 37.13, "04 — Nhà Trắng, 115K Chữ Ký & Phố Wall"],
  [5, 37.13, 47.42, "05 — Santa Clara: Tôi Sẽ Là CEO Tốt Hơn"],
  [6, 47.42, 60.36, "06 — Cổ Phiếu +31,5% & +$1.000 Tỷ Vốn Hóa"],
  [7, 60.36, 76.76, "07 — Câu Hỏi: Các CEO Khác Ra Sao? (~$40B)"],
  [8, 76.76, 102.6, "08 — Tổng Hợp Đa Nguồn & YouTube Shopping"],
  [9, 102.6, 115.7, "09 — Ch.2: Andy Byron (Astronomer 07/2025)"],
  [10, 115.7, 130.52, "10 — Jumbotron Coldplay & Chế Ảnh Toàn Cầu"],
  [11, 130.52, 143.4, "11 — Kiss Cam Ôm Ấp Kristin Cabot (HR)"],
  [12, 143.4, 154.5, "12 — Hoảng Loạn Né Kính (>90M Views TikTok)"],
  [13, 154.5, 165.66, "13 — Domino: +3 Ngày Từ Chức & +1 Tuần Ly Hôn"],
  [14, 165.66, 177.5, "14 — Bán Nhà $5,8M & Hindustan Times 11/2026"],
  [15, 177.5, 190.5, "15 — Ch.3: Brian Krzanich (CEO Intel 06/2018)"],
  [16, 190.5, 200.0, "16 — 36 Năm Intel: Kỹ Sư 1982 → CEO 2013"],
  [17, 200.0, 215.0, "17 — Doanh Thu Kỷ Lục & Tố Giác Quá Khứ"],
  [18, 215.0, 229.5, "18 — Máy Quét Chính Sách & Từ Chức 21/06/2018"],
  [19, 229.5, 239.44, "19 — Intel Trượt Dài Trước TSMC & Nvidia"],
  [20, 239.44, 256.0, "20 — Ch.4: Mark Hurd (CEO HP 08/2010)"],
  [21, 256.0, 272.8, "21 — Đơn Jodi Fisher & Lỗi Che Giấu Quan Hệ"],
  [22, 272.8, 290.5, "22 — Kê Khống Hóa Đơn Bữa Tối & Từ Chức 06/08"],
  [23, 290.5, 301.59, "23 — Oracle Trải Thảm Đỏ 09/2010 & Khủng Hoảng HP"],
  [24, 301.59, 318.06, "24 — Ch.5: Bill Gates & Hình Tượng Từ Thiện"],
  [25, 318.06, 326.0, "25 — Hình Tượng Nứt Vỡ: Ly Hôn 05/2021 (27 Năm)"],
  [26, 326.0, 342.35, "26 — WSJ & NYT: Điều Tra 2019 & Kỹ Sư 2000"],
  [27, 342.35, 354.3, "27 — 03/2020: Rút Khỏi HĐQT (The Guardian)"],
  [28, 354.3, 373.56, "28 — 02/2026: Họp Quỹ Gates & 2 Phụ Nữ Nga"],
  [29, 373.56, 387.0, "29 — Ch.6: Jeff Bezos & Bài Học Giữ Ghế CEO"],
  [30, 387.0, 403.4, "30 — Tweet Ly Hôn 09/01/2019 & National Enquirer"],
  [31, 403.4, 423.1, "31 — Ván Bài Medium 'No Thank You, Mr. Pecker'"],
  [32, 423.1, 440.2, "32 — Sankey: 75% Giữ Quyền & $38 Tỷ MacKenzie"],
  [33, 440.2, 459.98, "33 — Đám Cưới Venice 06/2025 (Happy Ending)"],
  [34, 459.98, 472.2, "34 — Ch.7: Sergey Brin & Drama Google 2013"],
  [35, 472.2, 483.0, "35 — Hôn Nhân 6 Năm Với Anne Wojcicki"],
  [36, 483.0, 491.0, "36 — Amanda Rosenberg (Tiếp Thị Google Glass)"],
  [37, 491.0, 503.3, "37 — Bảng Điều Tra: Cú Twist Hugo Barra (VP Android)"],
  [38, 503.3, 513.9, "38 — 08/2013: Hugo Barra Sang Xiaomi Trung Quốc"],
  [39, 513.9, 525.34, "39 — Ly Hôn 2015 & Khiên Siêu Biểu Quyết Google"],
  [40, 525.34, 538.24, "40 — Bùng Binh YouTube / Android / Google Glass"],
  [41, 538.24, 548.3, "41 — Ch.8: Đặt Cạnh 7 Câu Chuyện CEO"],
  [42, 548.3, 557.7, "42 — Bàn Cân: Không Thể Thay Thế Với Cổ Đông"],
  [43, 557.7, 569.82, "43 — CEO Làm Thuê: HĐQT Gạch Tên Trong 72H"],
  [44, 569.82, 584.55, "44 — Siêu Biểu Quyết & Đồ Thị V ±$1.000 Tỷ Nvidia"],
  [45, 584.55, 591.85, "45 — Hậu Thuẫn Tổng Thống & Cơ Hội Thứ Hai"],
  [46, 591.85, 602.6, "46 — Tranh Luận: Thực Dụng vs Tiền Lệ Nguy Hiểm"],
  [47, 602.6, 609.95, "47 — Cảm Ơn & Đăng Ký Kênh (Closing Plate)"],
];

if (SCENE_BUILDERS.length !== 47 || TIMELINE_META.length !== 47) {
  throw new Error(`Expected 47 scenes, got builders=${SCENE_BUILDERS.length}, meta=${TIMELINE_META.length}`);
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
  return `  <div id="slot-scene-${numStr}" class="clip" data-Common-Name="${name}" data-composition-id="scene-${numStr}" data-composition-src="compositions/scene-${numStr}.html" data-start="${st.toFixed(2)}" data-duration="${dur}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
}).join("\n");

const sfxClipsHtml = PACKED_SFX.map((ev, idx) => {
  const id = `sfx-beat-${String(idx + 1).padStart(3, "0")}`;
  return `  <audio id="${id}" class="clip" src="assets/sfx/${ev.file}" data-Common-Name="${ev.label}" data-start="${ev.start.toFixed(2)}" data-duration="${ev.dur.toFixed(2)}" data-track-index="${ev.track}" data-volume="${ev.vol}"></audio>`;
}).join("\n");

const varsJsonAttr = JSON.stringify(COMP_VARS).replace(/'/g, "&#39;");

const INDEX_HTML = `<!DOCTYPE html>
<html lang="vi" data-composition-variables='${varsJsonAttr}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>Khi "Đế Vương" Silicon Ngã Ngựa Vì Tình — Documentary (1920x1080 @ 60fps)</title>
<link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@500;600;700;800;900&display=swap" rel="stylesheet" />
<style>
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
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voiceover Master (Giữ nguyên 100%)" data-start="0.00" data-duration="609.94" data-track-index="1" data-volume="1.00"></audio>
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

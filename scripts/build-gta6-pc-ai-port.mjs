import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/gta6-pc-ai-port");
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
const TOTAL_DUR = 572.62;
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
  if (start + spec.dur > TOTAL_DUR - 0.02) return;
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
  VN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Vietnam Flag"><rect width="60" height="40" rx="5" fill="#DA251D" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="30,9 33.4,19.2 44.2,19.2 35.4,25.6 38.8,35.8 30,29.4 21.2,35.8 24.6,25.6 15.8,19.2 26.6,19.2" fill="#FFCD00"/></svg>`,
  US: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="US Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><g fill="#B91C1C"><rect y="2" width="60" height="3.2"/><rect y="8.4" width="60" height="3.2"/><rect y="14.8" width="60" height="3.2"/><rect y="21.2" width="60" height="3.2"/><rect y="27.6" width="60" height="3.2"/><rect y="34" width="60" height="3.2"/></g><rect width="27" height="21.5" rx="3" fill="#1E3A8A" stroke="#0F0F0F" stroke-width="2"/><g fill="#FFFFFF"><circle cx="6.5" cy="5.5" r="1.3"/><circle cx="13.5" cy="5.5" r="1.3"/><circle cx="20.5" cy="5.5" r="1.3"/><circle cx="10" cy="10.7" r="1.3"/><circle cx="17" cy="10.7" r="1.3"/><circle cx="6.5" cy="16" r="1.3"/><circle cx="13.5" cy="16" r="1.3"/><circle cx="20.5" cy="16" r="1.3"/></g></svg>`,
};

const ICONS = {
  alert: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 30,28 2,28" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="11" x2="16" y2="19" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="#0F0F0F"/></svg>`,
  shield: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 L27 7 V15 C27 22.5 22 27.5 16 29.5 C10 27.5 5 22.5 5 15 V7 Z" fill="#136636" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 16 L14.5 19.5 L21.5 12" fill="none" stroke="#EFE9D9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cpu: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="7" y="7" width="18" height="18" rx="3" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11.5" y="11.5" width="9" height="9" rx="1.5" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/><path d="M11 3 V7 M16 3 V7 M21 3 V7 M11 25 V29 M16 25 V29 M21 25 V29 M3 11 H7 M3 16 H7 M3 21 H7 M25 11 H29 M25 16 H29 M25 21 H29" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  gavel: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="4" y="24" width="24" height="5" rx="2" fill="#0F0F0F"/><rect x="11" y="5" width="12" height="8" rx="2" transform="rotate(-35 17 9)" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.4"/><line x1="17" y1="12" x2="26" y2="22" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round"/></svg>`,
  doc: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M7 3 H20 L26 9 V29 H7 Z" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 3 V10 H26" fill="none" stroke="#0F0F0F" stroke-width="2.4"/><line x1="11" y1="15" x2="22" y2="15" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/><line x1="11" y1="21" x2="19" y2="21" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  dollar: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="13" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.8"/><path d="M16 7 V25 M20 11.5 C20 9.5 18 8.5 16 8.5 C13.5 8.5 12 9.8 12 11.5 C12 15.5 20.5 14.5 20.5 19.5 C20.5 21.5 18.5 23 16 23 C13 23 11.5 21.5 11.5 19.5" fill="none" stroke="#0F0F0F" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  broken: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.6"/><path d="M11 11 L21 21 M21 11 L11 21" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><path d="M10 16.5 L14.2 20.5 L22 12" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  code: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="5" width="26" height="22" rx="5" fill="#0F0F0F"/><path d="M12 12 L7 16 L12 20 M20 12 L25 16 L20 20" fill="none" stroke="#F5C518" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  gauge: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M5 22 A12 12 0 0 1 27 22" fill="none" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round"/><line x1="16" y1="22" x2="23" y2="12" stroke="#E85A1F" stroke-width="3.2" stroke-linecap="round"/><circle cx="16" cy="22" r="3" fill="#0F0F0F"/></svg>`,
  chat: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M4 6 H28 V21 H14 L8 27 V21 H4 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/></svg>`,
  star: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 20,11 29,12 22.5,18.2 24,27 16,22.8 8,27 9.5,18.2 3,12 12,11" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
};

// --- Shared CSS (100% Be Vietnam Pro, Soft-Rounded Creative Mode, #root 100%) ---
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
  .cm-canvas.cm-waya { background: #0F0F0F; color: #EFE9D9; }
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
    z-index: 5;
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

  .cm-sub {
    font-size: 18px;
    font-weight: 700;
    line-height: 1.24;
    color: #262626;
  }
  .cm-card.green .cm-sub, .cm-card.dark .cm-sub { color: #E4DCC4; }
  .cm-card.pink .cm-sub, .cm-card.orange .cm-sub, .cm-card.yellow .cm-sub { color: #0F0F0F; }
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
    padding: 18px 24px;
    z-index: 8;
  }
  .cm-masthead {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 10px;
    margin-bottom: 10px;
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
    if (t <= 0.16) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };`;

function wrapScene(num, title, dur, bodyHtml, jsBody, extraCss = "", rootClass = "", hideDecor = false) {
  const numStr = String(num).padStart(2, "0");
  const decorHtml = hideDecor
    ? ""
    : `<div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>`;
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
    ${decorHtml}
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

// --- Way B Builder (66%–74% B-Roll hero window centered on cream paper) ---
function buildWayBScene(spec) {
  const {
    num,
    title,
    start,
    dur,
    broll,
    kicker,
    kickerT = 0.06,
    kickerStyle = "yellow",
    datePill,
    dateT = 0.14,
    flags = [],
    shadow = "orange",
    // 1440x810 at left 240, top 108 occupies ~56.3%; 1560x878 at left 180, top 100 occupies 65.9%
    winRect = { left: 180, top: 100, width: 1560, height: 878 },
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
  const kickerKey = regVar(`${prefix}_kicker`, `Cảnh ${numStr} — Tiêu đề`, kicker);
  const dateKey = regVar(`${prefix}_date`, `Cảnh ${numStr} — Nhãn phụ`, datePill);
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
      const bKey = regVar(`${prefix}_cb${idx + 1}`, `Cảnh ${numStr} — Nhãn nổi ${idx + 1}`, b.text);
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
    `popIn('#${prefix}-kicker', ${kickerT.toFixed(2)}, { y: -14, scale: 0.96 }, { y: 0, scale: 1 }, 0.36, 'power2.out');`,
    `popIn('#${prefix}-date', ${dateT.toFixed(2)}, { y: -14, scale: 0.96 }, { y: 0, scale: 1 }, 0.36, 'power2.out');`,
  ];

  cornerBadges.forEach((b, idx) => {
    const tCue = Math.min(dur - 0.65, Math.max(0.24, b.t ?? 0.6 + idx * 1.4));
    queueSfx(start, tCue, b.sfx || "pop");
    animLines.push(
      `popIn('#${prefix}-cb-${idx}', ${tCue.toFixed(2)}, { scale: 0.84, y: 14 }, { scale: 1, y: 0 }, 0.38, 'back.out(1.6)');`
    );
  });

  sideCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.65, Math.max(0.28, c.t ?? 1.2 + idx * 1.8));
    queueSfx(start, tCue, c.sfx || "ping");
    const dx = c.left !== undefined ? -28 : 28;
    animLines.push(
      `popIn('#${prefix}-sc-${idx}', ${tCue.toFixed(2)}, { x: ${dx} }, { x: 0 }, 0.40, 'power3.out');`
    );
  });

  bottomCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.65, Math.max(0.32, c.t ?? 1.5 + idx * 2.2));
    queueSfx(start, tCue, c.sfx || (idx === bottomCards.length - 1 ? "ping" : "click"));
    animLines.push(
      `popIn('#${prefix}-bc-${idx}', ${tCue.toFixed(2)}, { y: 24 }, { y: 0 }, 0.40, 'power3.out');`
    );
  });

  if (miniClip) {
    const tCue = Math.min(dur - 0.85, Math.max(0.45, miniClip.t ?? 2.2));
    queueSfx(start, tCue, "notify");
    animLines.push(
      `popIn('#${prefix}-mini', ${tCue.toFixed(2)}, { y: -18, rotation: -3 }, { y: 0, rotation: 1.5 }, 0.44, 'back.out(1.4)');`
    );
  }

  if (stamp) {
    const tCue = Math.min(dur - 0.65, Math.max(0.45, stamp.t ?? dur * 0.55));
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
// CHƯƠNG 1 — CÚ BÓC PHỐT CLIP 4K 120 FPS & MỤC LỤC (00:00.00 – 02:13.28)
// =========================================================================

// #01 (00:00.00 – 00:07.60 | Cách B | shot-01.mp4 | A1)
function scene01() {
  return buildWayBScene({
    num: 1,
    title: "Lướt Facebook Gặp Clip GTA 6 PC 4K 120 FPS",
    start: 0.0,
    dur: 7.6,
    broll: "shot-01.mp4",
    kicker: "LƯỚT FACEBOOK SÁNG NAY",
    kickerT: 0.55,
    kickerStyle: "yellow",
    datePill: "CLIP GÂY BÃO MẠNG",
    dateT: 1.9,
    shadow: "orange",
    bottomCards: [
      {
        t: 4.45,
        sfx: "ping",
        variant: "yellow",
        icon: "code",
        fontSize: 28,
        title: "GTA 6 PC • ĐỘ PHÂN GIẢI 4K 120 FPS?",
        sub: "Video lan truyền chóng mặt kèm dòng lệnh như thật",
      },
    ],
  });
}

// #02 (00:07.60 – 00:22.00 | Cách B | shot-02.mp4 | A7)
function scene02() {
  return buildWayBScene({
    num: 2,
    title: "Nguồn Gốc Trên Reddit r/FitGirlRepack",
    start: 7.6,
    dur: 14.4,
    broll: "shot-02.mp4",
    kicker: "REDDIT • r/FITGIRLREPACK",
    kickerT: 2.35,
    kickerStyle: "dark",
    datePill: "NGUỒN GỐC BÀI ĐĂNG",
    dateT: 3.7,
    shadow: "pink",
    miniClip: {
      t: 9.0,
      source: "TIÊU ĐỀ BÀI ĐĂNG REDDIT",
      date: "r/FitGirlRepack",
      headline: "Vá lỗi bởi CLAUDE OPUS 5.5 & FABLE 5.2",
      top: 150,
      right: 84,
      width: 500,
    },
    stamp: {
      t: 13.1,
      text: "ROCKSTAR TOANG RỒI?",
      top: 790,
      left: 110,
      rot: -5,
      color: "#B83B0B",
      sfx: "slam",
    },
    bottomCards: [
      {
        t: 5.5,
        sfx: "click",
        variant: "yellow",
        icon: "doc",
        title: "\"GTA 6 PC CHẠY 4K 120 FPS NHỜ AI VÁ LỖI\"",
        sub: "Ảnh chụp terminal đính kèm tên Claude Opus 5.5 & Fable 5.2",
      },
    ],
  });
}

// #03 (00:22.00 – 00:34.26 | Cách A Full-Bleed | shot-03.mp4)
function scene03() {
  const num = 3, start = 22.0, dur = 12.26;
  const k = regVar("s03_k", "Cảnh 03 — Nhãn mô tô", "NHÂN VẬT PHÓNG MÔ TÔ XUYÊN MÀN ĐÊM");
  const hud = regVar("s03_hud", "Cảnh 03 — Thanh thông số", "THÔNG SỐ HIỆU NĂNG 4K · 120HZ NHẢY LIÊN TỤC");
  const term = regVar("s03_term", "Cảnh 03 — Cửa sổ dòng lệnh", "CỬA SỔ DÒNG LỆNH GIỐNG HACKER");

  queueSfx(start, 2.5, "pop");
  queueSfx(start, 6.9, "notify");
  queueSfx(start, 9.0, "click");

  const bodyHtml = `
    <video id="vid_wa_03" class="clip" data-layout-allow-overlap src="../assets/broll/shot-03.mp4" data-start="0" data-duration="${dur.toFixed(2)}" muted playsinline style="position:absolute;inset:0;width:1920px;height:1080px;object-fit:cover;z-index:1;"></video>

    <!-- Target callouts positioned ONLY on open right/bottom highway sky without covering top-left terminal or cyclist -->
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap style="position:absolute;inset:0;z-index:4;pointer-events:none;">
      <rect id="s03-box-hud" x="28" y="370" width="760" height="44" rx="12" fill="none" stroke="#F5C518" stroke-width="5" data-layout-allow-overlap/>
      <path id="s03-arr-hud" d="M 1050 225 C 940 225, 860 360, 795 388" fill="none" stroke="#F5C518" stroke-width="6" stroke-linecap="round" stroke-dasharray="600" data-layout-allow-overlap/>
      <polygon id="s03-tip-hud" points="810,366 780,394 820,404" fill="#F5C518" data-layout-allow-overlap/>

      <rect id="s03-box-term" x="24" y="28" width="768" height="332" rx="18" fill="none" stroke="#E85A1F" stroke-width="6" stroke-dasharray="18 10" data-layout-allow-overlap/>
      <path id="s03-arr-term" d="M 1050 510 C 890 510, 620 470, 520 370" fill="none" stroke="#E85A1F" stroke-width="6" stroke-linecap="round" stroke-dasharray="700" data-layout-allow-overlap/>
      <polygon id="s03-tip-term" points="502,388 518,354 544,376" fill="#E85A1F" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card yellow" id="s03-b-hud" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1060px;top:172px;max-width:740px;padding:18px 26px;z-index:8;box-shadow:8px 8px 0 #0F0F0F;">
      <div style="display:flex;align-items:center;gap:12px;font-size:25px;font-weight:900;">
        ${ICONS.gauge}<span data-var-text="${hud}">THÔNG SỐ HIỆU NĂNG 4K · 120HZ NHẢY LIÊN TỤC</span>
      </div>
    </div>

    <div class="cm-card orange" id="s03-b-term" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1060px;top:456px;max-width:740px;padding:18px 26px;z-index:8;box-shadow:8px 8px 0 #0F0F0F;">
      <div style="display:flex;align-items:center;gap:12px;font-size:26px;font-weight:900;">
        ${ICONS.code}<span data-var-text="${term}">CỬA SỔ DÒNG LỆNH GIỐNG HACKER</span>
      </div>
      <div class="cm-sub" style="margin-top:6px;">Hiển thị log chạy nối tiếp ở góc trên bên trái khung hình</div>
    </div>

    <div class="cm-card dark" id="s03-b-moto" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:72px;bottom:48px;padding:16px 26px;z-index:8;box-shadow:8px 8px 0 #F5C518;">
      <div style="font-size:25px;font-weight:900;color:#F5C518;" data-var-text="${k}">NHÂN VẬT PHÓNG MÔ TÔ XUYÊN MÀN ĐÊM</div>
    </div>
  `;

  const js = `
    popIn('#s03-b-moto', 2.50, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.40);
    popIn('#s03-box-hud', 6.85, { scale: 0.96 }, { scale: 1 }, 0.35);
    tl.fromTo(q('#s03-arr-hud'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, 6.90);
    popIn('#s03-tip-hud', 7.40, { scale: 0.5 }, { scale: 1 }, 0.25);
    popIn('#s03-b-hud', 6.95, { x: 24 }, { x: 0 }, 0.40);

    popIn('#s03-box-term', 8.95, { scale: 0.96 }, { scale: 1 }, 0.38);
    tl.fromTo(q('#s03-arr-term'), { strokeDashoffset: 700 }, { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, 9.05);
    popIn('#s03-tip-term', 9.55, { scale: 0.5 }, { scale: 1 }, 0.25);
    popIn('#s03-b-term', 9.10, { x: 24 }, { x: 0 }, 0.42);
  `;
  return wrapScene(num, "Soi Góc Terminal & Thông Số 4K 120Hz", dur, bodyHtml, js, "", "cm-waya", true);
}

// #04 (00:34.26 – 00:48.56 | 100% Full Motion | #29 ticker-takeover-collision)
function scene04() {
  const num = 4, start = 34.26, dur = 14.3;
  const k = regVar("s04_k", "Cảnh 04 — Nhãn sự thật", "SỰ THẬT: CLIP 4K 120 FPS LÀ HÀNG FAKE 100%");
  const title = regVar("s04_ttl", "Cảnh 04 — Tiêu đề bài Reddit", "GTA 6 PC CHẠY 4K 120 FPS?");
  const stamp = regVar("s04_st", "Cảnh 04 — Con dấu bóc phốt", "FAKE 100%");
  const pts = regVar("s04_pts", "Cảnh 04 — Điểm downvote", "TỤT VỀ 0 ĐIỂM");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 4.9, "pop");
  queueSfx(start, 9.6, "warn");
  queueSfx(start, 10.2, "slam");
  queueSfx(start, 12.8, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s04-k">${ICONS.alert}<span data-var-text="${k}">SỰ THẬT: CLIP 4K 120 FPS LÀ HÀNG FAKE 100%</span></div>
      <div class="cm-date-pill" id="s04-d">BÓC PHỐT REDDIT</div>
    </div>

    <div data-layout-allow-overlap style="position:absolute;left:110px;top:148px;width:1700px;height:840px;">
      <svg viewBox="0 0 1700 840" width="1700" height="840" data-layout-allow-overlap>
        <!-- Reddit Card -->
        <g id="s04-card" data-layout-allow-overlap>
          <rect x="60" y="70" width="1040" height="620" rx="28" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="108" y="114" width="320" height="52" rx="26" ry="26" fill="#0F0F0F"/>
          <text x="268" y="148" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="22">r/FitGirlRepack</text>
          <rect x="454" y="114" width="290" height="52" rx="26" ry="26" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="599" y="148" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="22">4K · 120 FPS?</text>

          <rect x="108" y="210" width="944" height="170" rx="22" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4"/>
          <text x="150" y="286" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="44" data-var-text="${title}">GTA 6 PC CHẠY 4K 120 FPS?</text>
          <text x="150" y="340" fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="26">Cộng đồng phần cứng Reddit kiểm chứng chéo khung hình</text>

          <!-- Vote Meter Bar -->
          <text x="108" y="452" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">ĐỘ TIN CẬY CỘNG ĐỒNG</text>
          <rect x="108" y="476" width="944" height="62" rx="18" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4"/>
          <rect id="s04-meter" x="114" y="482" width="932" height="50" rx="14" fill="#136636" data-layout-allow-overlap/>

          <rect x="108" y="574" width="380" height="68" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="298" y="618" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26">▼ HÀNG LOẠT DOWNVOTE</text>
        </g>

        <!-- Downvote Arrows Showering on the Right Meter -->
        <g id="s04-arrows" data-layout-allow-overlap>
          <path d="M 1340 40 V 450 M 1275 380 L 1340 460 L 1405 380" fill="none" stroke="#E85A1F" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 1490 90 V 390 M 1445 340 L 1490 398 L 1535 340" fill="none" stroke="#B83B0B" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M 1210 110 V 350 M 1170 305 L 1210 358 L 1250 305" fill="none" stroke="#F06CA8" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>
        </g>

        <!-- 0 DIEM Badge -->
        <g id="s04-zero" data-layout-allow-overlap>
          <rect x="1150" y="510" width="460" height="170" rx="26" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="5"/>
          <text x="1380" y="614" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="52" data-var-text="${pts}">TỤT VỀ 0 ĐIỂM</text>
        </g>

        <!-- Slammed FAKE 100% Stamp -->
        <g id="s04-stamp" data-layout-allow-overlap>
          <g transform="translate(830,450) rotate(-7)">
            <rect x="-250" y="-74" width="500" height="148" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
            <text x="0" y="20" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="68" data-var-text="${stamp}">FAKE 100%</text>
          </g>
        </g>
      </svg>
    </div>
  `;

  const js = `
    popIn('#s04-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s04-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s04-card', 0.35, { y: 24, scale: 0.96 }, { y: 0, scale: 1 }, 0.45);
    tl.fromTo(q('#s04-meter'), { scaleX: 0.85, transformOrigin: 'left center' }, { scaleX: 0.85, duration: 0.2 }, 0);
    popIn('#s04-stamp', 9.70, { scale: 1.45, rotation: -14 }, { scale: 1, rotation: 0 }, 0.38, 'back.out(2)');
    popIn('#s04-arrows', 11.75, { y: -120, scale: 0.9 }, { y: 0, scale: 1 }, 0.55, 'power3.in');
    tl.to(q('#s04-meter'), { scaleX: 0.03, fill: '#B83B0B', duration: 0.9, ease: 'power3.in' }, 12.1);
    popIn('#s04-zero', 12.85, { scale: 0.8, y: 20 }, { scale: 1, y: 0 }, 0.42, 'back.out(1.8)');
  `;
  return wrapScene(num, "Cộng Đồng Reddit Bóc Phốt Fake 100% Về 0 Điểm", dur, bodyHtml, js);
}

// #05 (00:48.56 – 01:06.82 | Cách B | shot-05.mp4 | STRICT A2: NO RTX 50 series / NO 4K upscaler passthrough)
function scene05() {
  return buildWayBScene({
    num: 5,
    title: "Điểm Bất Thường #1 — PS5 Qua Capture Card + DLSS Frame Gen",
    start: 48.56,
    dur: 18.26,
    broll: "shot-05.mp4",
    kicker: "#1 ĐIỂM BẤT THƯỜNG • DÂN CHƠI PHẦN CỨNG",
    kickerT: 0.25,
    kickerStyle: "orange",
    datePill: "GIẢI MÃ 120 FPS GIẢ",
    dateT: 2.45,
    shadow: "orange",
    winRect: { left: 220, top: 102, width: 1480, height: 832 },
    bottomCards: [
      { t: 6.4, sfx: "click", variant: "yellow", icon: "cpu", flex: 0.9, fontSize: 22, title: "1. GAMEPLAY PS5 GỐC" },
      { t: 9.15, sfx: "click", variant: "orange-shadow", flex: 0.85, fontSize: 22, title: "2. CAPTURE CARD" },
      { t: 10.0, sfx: "click", variant: "green-shadow", flex: 0.8, fontSize: 22, title: "3. PC GAMING" },
      { t: 12.5, sfx: "warn", variant: "pink", icon: "alert", flex: 1.45, fontSize: 22, title: "4. DLSS FRAME GEN → 120 FPS GIẢ" },
    ],
  });
}

// #06 (01:06.82 – 01:18.64 | Cách B | shot-06.mp4)
function scene06() {
  return buildWayBScene({
    num: 6,
    title: "Điểm Bất Thường #2 Log AI & #3 FPS Lặp Lại",
    start: 66.82,
    dur: 11.82,
    broll: "shot-06.mp4",
    kicker: "HAI DẤU HIỆU TỐ CÁO VIDEO FAKE",
    kickerT: 0.1,
    kickerStyle: "dark",
    datePill: "SOI ĐÈN TERMINAL & FPS",
    dateT: 0.2,
    shadow: "pink",
    cornerBadges: [
      { t: 0.35, sfx: "warn", bg: "#E85A1F", icon: "code", text: "#2 LOG AI GIẢ VỜ DỊCH MÃ", top: 146, left: 100 },
    ],
    bottomCards: [
      {
        t: 7.45,
        sfx: "ping",
        variant: "pink",
        icon: "gauge",
        fontSize: 28,
        title: "#3 CHỈ SỐ FPS LẶP LẠI Y HỆT: 120.9 · 121.3 · 122.7 FPS",
        sub: "Chuỗi số liệu chạy vòng lặp thay vì render thời gian thực",
      },
    ],
  });
}

// #07 (01:18.64 – 01:39.80 | Cách B | shot-07.mp4)
function scene07() {
  return buildWayBScene({
    num: 7,
    title: "Cú Twist: Bản Port AI Thật Đã Chạy Được Trên PC",
    start: 78.64,
    dur: 21.16,
    broll: "shot-07.mp4",
    kicker: "CÚ TWIST KHIẾN ROCKSTAR ĐỨNG NGỒI KHÔNG YÊN",
    kickerT: 1.0,
    kickerStyle: "pink",
    datePill: "BIẾN CỐ 48 GIỜ QUA",
    dateT: 14.5,
    shadow: "orange",
    stamp: {
      t: 14.6,
      text: "48 GIỜ BIẾN CỐ",
      top: 148,
      right: 110,
      rot: 4,
      color: "#B83B0B",
      sfx: "slam",
    },
    bottomCards: [
      {
        t: 8.5,
        sfx: "ding",
        variant: "yellow",
        icon: "alert",
        fontSize: 27,
        title: "CÚ TWIST: BẢN PORT GTA 6 BẰNG DỊCH NGƯỢC AI ĐÃ CHẠY THẬT TRÊN PC",
        sub: "Vẫn thô sơ (~3 FPS, lỗi đổ bóng đen) nhưng chứng minh mã game đã khởi chạy được",
      },
    ],
  });
}

// #08 (01:39.80 – 02:02.94 | 100% Full Motion | #12 constellation-flowchart — Ad-lib B1a)
function scene08() {
  const num = 8, start = 99.8, dur = 23.14;
  const k = regVar("s08_k", "Cảnh 08 — Tiêu đề mục lục", "TOÀN CẢNH NỘI DUNG VIDEO HÔM NAY");
  const hub = regVar("s08_hub", "Cảnh 08 — Tâm bản đồ", "GTA 6 TRÊN PC");
  const c1 = regVar("s08_c1", "Cảnh 08 — Mục 1", "1. TÌNH HÌNH BIÊN DỊCH NGƯỢC AI");
  const c2 = regVar("s08_c2", "Cảnh 08 — Mục 2", "2. HIỆN NAY ĐÃ LÀM ĐƯỢC NHỮNG GÌ?");
  const c3 = regVar("s08_c3", "Cảnh 08 — Mục 3", "3. CHƠI BẢN LẬU HAY CHỜ ROCKSTAR?");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.8, "pop");
  queueSfx(start, 5.0, "click");
  queueSfx(start, 8.5, "click");
  queueSfx(start, 13.4, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s08-k">${ICONS.doc}<span data-var-text="${k}">TOÀN CẢNH NỘI DUNG VIDEO HÔM NAY</span></div>
      <div class="cm-date-pill" id="s08-d">3 TRỤC PHÂN TÍCH</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap style="position:absolute;inset:0;z-index:3;">
      <path id="s08-cable-1" d="M 650 540 C 780 540, 810 270, 950 270" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-dasharray="16 10" stroke-linecap="round" data-layout-allow-overlap/>
      <path id="s08-cable-2" d="M 650 540 L 950 540" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-dasharray="16 10" stroke-linecap="round" data-layout-allow-overlap/>
      <path id="s08-cable-3" d="M 650 540 C 780 540, 810 810, 950 810" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-dasharray="16 10" stroke-linecap="round" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card dark" id="s08-hub" data-layout-allow-overlap style="position:absolute;left:130px;top:390px;width:520px;height:300px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:14px 14px 0 #E85A1F;z-index:6;">
      <div style="font-size:20px;font-weight:800;color:#F5C518;letter-spacing:0.05em;">BẢN CẬP NHẬT NÓNG</div>
      <div style="font-size:48px;font-weight:900;color:#EFE9D9;margin-top:10px;" data-var-text="${hub}">GTA 6 TRÊN PC</div>
      <div class="cm-sub" style="margin-top:12px;">Tổng quan kỹ thuật · Pháp lý · Tranh luận</div>
    </div>

    <div class="cm-card green" id="s08-n1" data-layout-allow-overlap style="position:absolute;left:950px;top:178px;width:820px;height:184px;display:flex;align-items:center;gap:22px;padding:26px 34px;box-shadow:10px 10px 0 #0F0F0F;z-index:6;">
      ${ICONS.code}
      <div>
        <div style="font-size:32px;font-weight:900;color:#F5C518;" data-var-text="${c1}">1. TÌNH HÌNH BIÊN DỊCH NGƯỢC AI</div>
        <div class="cm-sub" style="margin-top:8px;font-size:20px;">Cách cộng đồng đưa mã nguồn game console sang Windows</div>
      </div>
    </div>

    <div class="cm-card yellow" id="s08-n2" data-layout-allow-overlap style="position:absolute;left:950px;top:448px;width:820px;height:184px;display:flex;align-items:center;gap:22px;padding:26px 34px;box-shadow:10px 10px 0 #E85A1F;z-index:6;">
      ${ICONS.gauge}
      <div>
        <div style="font-size:32px;font-weight:900;" data-var-text="${c2}">2. HIỆN NAY ĐÃ LÀM ĐƯỢC NHỮNG GÌ?</div>
        <div class="cm-sub" style="margin-top:8px;font-size:20px;">Tốc độ FPS thực tế, dung lượng VRAM &amp; các giới hạn</div>
      </div>
    </div>

    <div class="cm-card pink" id="s08-n3" data-layout-allow-overlap style="position:absolute;left:950px;top:718px;width:820px;height:184px;display:flex;align-items:center;gap:22px;padding:26px 34px;box-shadow:10px 10px 0 #0F0F0F;z-index:6;">
      ${ICONS.chat}
      <div>
        <div style="font-size:32px;font-weight:900;" data-var-text="${c3}">3. CHƠI BẢN LẬU HAY CHỜ ROCKSTAR?</div>
        <div class="cm-sub" style="margin-top:8px;font-size:20px;">Hai luồng quan điểm đối lập &amp; lời khuyên an toàn</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s08-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s08-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s08-hub', 1.75, { scale: 0.90, x: -24 }, { scale: 1, x: 0 }, 0.48, 'back.out(1.5)');
    tl.fromTo(q('#s08-cable-1'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.85 }, 4.6);
    popIn('#s08-n1', 5.05, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    tl.fromTo(q('#s08-cable-2'), { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 0.7 }, 8.1);
    popIn('#s08-n2', 8.55, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    tl.fromTo(q('#s08-cable-3'), { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 0.85 }, 12.9);
    popIn('#s08-n3', 13.45, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Mục Lục 3 Trục Nội Dung (Ad-lib B1a)", dur, bodyHtml, js);
}

// #09 (02:02.94 – 02:13.28 | 100% Full Motion | #18 evidence-clipping-receipt — Ad-lib B1b)
function scene09() {
  const num = 9, start = 122.94, dur = 10.34;
  const k = regVar("s09_k", "Cảnh 09 — Nguồn tin", "TỔNG HỢP TỪ NHIỀU NGUỒN ĐỐI CHIẾU");
  const title = regVar("s09_ttl", "Cảnh 09 — Tiêu đề hộp", "CÓ GÌ SAI SÓT HAY CẦN ĐÍNH CHÍNH");
  const cta = regVar("s09_cta", "Cảnh 09 — Kêu gọi comment", "MỜI CÁC BẠN COMMENT GÓP Ý BÊN DƯỚI ↓");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 2.5, "click");
  queueSfx(start, 5.1, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s09-k">${ICONS.doc}<span data-var-text="${k}">TỔNG HỢP TỪ NHIỀU NGUỒN ĐỐI CHIẾU</span></div>
      <div class="cm-date-pill" id="s09-d">LƯU Ý TRƯỚC KHI XEM</div>
    </div>

    <div data-layout-allow-overlap style="position:absolute;left:200px;top:145px;width:1520px;height:660px;">
      <svg viewBox="0 0 1520 660" width="1520" height="660" data-layout-allow-overlap>
        <g id="s09-doc1" data-layout-allow-overlap>
          <rect x="110" y="60" width="760" height="440" rx="28" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
          <text x="160" y="130" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="24">BÁO CHÍ CÔNG NGHỆ</text>
          <line x1="160" y1="165" x2="620" y2="165" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
          <line x1="160" y1="205" x2="540" y2="205" stroke="#262626" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g id="s09-doc2" data-layout-allow-overlap>
          <rect x="650" y="60" width="760" height="440" rx="28" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <text x="1360" y="130" text-anchor="end" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="24">DIỄN ĐÀN &amp; KHO MÃ</text>
          <line x1="880" y1="165" x2="1360" y2="165" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
          <line x1="940" y1="205" x2="1360" y2="205" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>
        </g>
        <g id="s09-doc3" data-layout-allow-overlap>
          <rect x="300" y="120" width="920" height="480" rx="30" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="520" y="170" width="480" height="58" rx="29" ry="29" fill="#0F0F0F"/>
          <text x="760" y="207" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">TỔNG HỢP TỪ NHIỀU NGUỒN</text>
          <text x="760" y="328" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="44" data-var-text="${title}">CÓ GÌ SAI SÓT HAY CẦN ĐÍNH CHÍNH</text>
          <text x="760" y="388" text-anchor="middle" fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="26">Mọi số liệu và mốc sự kiện đều mở cho cộng đồng kiểm chứng</text>
          <rect x="420" y="454" width="680" height="84" rx="42" ry="42" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <text x="760" y="506" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="28" data-var-text="${cta}">MỜI CÁC BẠN COMMENT GÓP Ý BÊN DƯỚI ↓</text>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card green" id="s09-go" style="max-width:680px;padding:16px 34px;text-align:center;">
        <span style="font-size:28px;font-weight:900;color:#F5C518;">CÒN BÂY GIỜ THÌ BẮT ĐẦU VÀO VIDEO THÔI!</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s09-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s09-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    tl.fromTo(q('#s09-doc1'), { rotation: 0, x: 40 }, { rotation: -5, x: -30, duration: 0.7, ease: 'power2.out' }, 2.5);
    tl.fromTo(q('#s09-doc2'), { rotation: 0, x: -40 }, { rotation: 5, x: 30, duration: 0.7, ease: 'power2.out' }, 2.7);
    popIn('#s09-doc3', 4.9, { scale: 0.92, y: 20 }, { scale: 1, y: 0 }, 0.45);
    popIn('#s09-go', 7.8, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.40);
  `;
  return wrapScene(num, "Disclaimer Tổng Hợp Nhiều Nguồn (Ad-lib B1b)", dur, bodyHtml, js);
}

// =========================================================================
// CHƯƠNG 2 — TOP 3 NHÓM & DỰ ÁN PORT GTA 6 LÊN PC (02:13.28 – 04:46.76)
// =========================================================================

// #10 (02:13.28 – 02:25.54 | 100% Full Motion | #10 svg-dataviz-chart | C1: NO 19/11/2026)
function scene10() {
  const num = 10, start = 133.28, dur = 12.26;
  const k = regVar("s10_k", "Cảnh 10 — Nhãn tốc độ", "TỐC ĐỘ TIẾN TRIỂN THỰC TẾ TRONG 8 NGÀY");
  const tag = regVar("s10_tag", "Cảnh 10 — Thẻ 8 ngày", "ĐÚNG 8 NGÀY SAU MỞ BÁN");
  const res = regVar("s10_res", "Cảnh 10 — Kết luận biểu đồ", "CHƯA TỪNG CÓ TIỀN LỆ");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 4.1, "click");
  queueSfx(start, 7.0, "ping");
  queueSfx(start, 10.6, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker green" style="background:#136636;color:#EFE9D9;" id="s10-k">${ICONS.gauge}<span data-var-text="${k}">TỐC ĐỘ TIẾN TRIỂN THỰC TẾ TRONG 8 NGÀY</span></div>
      <div class="cm-date-pill" id="s10-d">KHÔNG PHẢI CLIP LỪA ĐẢO</div>
    </div>

    <div class="cm-card" id="s10-stage" data-layout-allow-overlap style="position:absolute;left:110px;top:145px;width:1700px;height:845px;padding:28px;box-shadow:14px 14px 0 #136636;">
      <svg viewBox="0 0 1640 780" width="1640" height="780" data-layout-allow-overlap>
        <g stroke="#E4DCC4" stroke-width="3">
          <line x1="140" y1="160" x2="1520" y2="160"/>
          <line x1="140" y1="320" x2="1520" y2="320"/>
          <line x1="140" y1="480" x2="1520" y2="480"/>
        </g>
        <line x1="140" y1="640" x2="1520" y2="640" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
        <line x1="140" y1="80" x2="140" y2="640" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>

        <!-- 8 day ticks -->
        <g fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="22" text-anchor="middle">
          <text x="200" y="690">NGÀY 1</text>
          <text x="380" y="690">NGÀY 2</text>
          <text x="560" y="690">NGÀY 3</text>
          <text x="740" y="690">NGÀY 4</text>
          <text x="920" y="690">NGÀY 5</text>
          <text x="1100" y="690">NGÀY 6</text>
          <text x="1280" y="690">NGÀY 7</text>
          <text x="1460" y="690">NGÀY 8</text>
        </g>

        <!-- Steep Ascending Curve -->
        <path id="s10-curve" d="M 200 600 Q 760 580, 1080 410 T 1460 120" fill="none" stroke="#1F8A4C" stroke-width="18" stroke-linecap="round" stroke-dasharray="1700" data-layout-allow-overlap/>
        <circle id="s10-tip" cx="1460" cy="120" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="6" data-layout-allow-overlap/>

        <!-- Widened Yellow Tag (generous padding around text!) -->
        <g id="s10-b1" data-layout-allow-overlap>
          <rect x="220" y="105" width="760" height="114" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <text x="600" y="176" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="38" data-var-text="${tag}">ĐÚNG 8 NGÀY SAU MỞ BÁN</text>
        </g>

        <g id="s10-b2" data-layout-allow-overlap>
          <rect x="860" y="470" width="630" height="114" rx="22" fill="#0F0F0F"/>
          <text x="1175" y="540" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="36" data-var-text="${res}">CHƯA TỪNG CÓ TIỀN LỆ</text>
        </g>
      </svg>
    </div>
  `;

  const js = `
    popIn('#s10-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s10-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s10-stage', 4.00, { scale: 0.96 }, { scale: 1 }, 0.45);
    tl.fromTo(q('#s10-curve'), { strokeDashoffset: 1700 }, { strokeDashoffset: 0, duration: 2.8, ease: 'power2.inOut' }, 6.80);
    popIn('#s10-tip', 9.45, { scale: 0.4 }, { scale: 1 }, 0.35, 'back.out(2)');
    popIn('#s10-b1', 7.05, { y: -18 }, { y: 0 }, 0.45);
    popIn('#s10-b2', 10.60, { y: 20, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Đồ Thị Tiến Triển Thần Tốc Trong 8 Ngày", dur, bodyHtml, js);
}

// #11 (02:25.54 – 02:45.20 | Cách B + Evidence | shot-11.mp4 | Tom's Hardware 200 OK)
function scene11() {
  return buildWayBScene({
    num: 11,
    title: "Cyberleek Rò Rỉ Xbox & Project Leonida (Dev 15 Tuổi)",
    start: 145.54,
    dur: 19.66,
    broll: "shot-11.mp4",
    kicker: "CYBERLEEK → PROJECT LEONIDA",
    kickerT: 3.35,
    kickerStyle: "yellow",
    datePill: "DEV 15 TUỔI • DISCORD 180K",
    dateT: 8.8,
    shadow: "orange",
    miniClip: {
      t: 9.8,
      source: "TOM'S HARDWARE",
      date: "2026-11",
      headline: "Rockstar nukes 15-year-old's GTA 6 recompilation project: 180k Discord members",
      top: 148,
      left: 84,
      width: 520,
    },
    stamp: {
      t: 17.35,
      text: "BỊ ĐÁNH SẬP 24/11",
      top: 150,
      right: 92,
      rot: 5,
      color: "#B83B0B",
      sfx: "slam",
    },
    bottomCards: [
      { t: 3.4, sfx: "click", variant: "yellow", flex: 1, title: "CYBERLEEK TUNG BẢN CÀI XBOX SERIES X" },
      { t: 14.2, sfx: "ping", variant: "dark", flex: 1, title: "180.000 THÀNH VIÊN DISCORD → ĐÁNH SẬP 24/11" },
    ],
  });
}

// #12 (02:45.20 – 02:54.32 | 100% Full Motion | #32 acquisition-tree-merge)
function scene12() {
  const num = 12, start = 165.2, dur = 9.12;
  const k = regVar("s12_k", "Cảnh 12 — Nhãn Top 3", "3 MŨI NHỌN VƯƠN LÊN SAU KHI LEONIDA SẬP");
  const r1 = regVar("s12_r1", "Cảnh 12 — Hạng 1", "#1 VICTORY / CGBJ");
  const r2 = regVar("s12_r2", "Cảnh 12 — Hạng 2", "#2 BELOBUG PORT");
  const r3 = regVar("s12_r3", "Cảnh 12 — Hạng 3", "#3 ANYPS5 + KYTYPS5");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 2.2, "click");
  queueSfx(start, 3.6, "pop");
  queueSfx(start, 4.9, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker pink" id="s12-k">${ICONS.star}<span data-var-text="${k}">3 MŨI NHỌN VƯƠN LÊN SAU KHI LEONIDA SẬP</span></div>
      <div class="cm-date-pill" id="s12-d">BẢNG XẾP HẠNG TIẾN TRIỂN</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap style="position:absolute;inset:0;z-index:3;">
      <path id="s12-b1" d="M 960 315 V 405 H 360 V 490" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-dasharray="1000" stroke-linecap="round" data-layout-allow-overlap/>
      <path id="s12-b2" d="M 960 315 V 490" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-dasharray="400" stroke-linecap="round" data-layout-allow-overlap/>
      <path id="s12-b3" d="M 960 315 V 405 H 1560 V 490" fill="none" stroke="#0F0F0F" stroke-width="8" stroke-dasharray="1000" stroke-linecap="round" data-layout-allow-overlap/>
    </svg>

    <div class="cm-card orange" id="s12-root" data-layout-allow-overlap style="position:absolute;left:640px;top:165px;width:640px;height:150px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:10px 10px 0 #0F0F0F;z-index:6;">
      <div style="font-size:34px;font-weight:900;">PROJECT LEONIDA NGÃ XUỐNG</div>
      <div class="cm-sub" style="margin-top:6px;">Nhường đường cho 3 hướng phát triển mới</div>
    </div>

    <div class="cm-card green" id="s12-c1" data-layout-allow-overlap style="position:absolute;left:140px;top:495px;width:440px;height:440px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:6;">
      <div style="font-size:74px;font-weight:900;color:#F5C518;">#1</div>
      <div>
        <div style="font-size:36px;font-weight:900;color:#EFE9D9;" data-var-text="${r1}">#1 VICTORY / CGBJ</div>
        <div class="cm-sub" style="margin-top:10px;font-size:21px;">Biên dịch ngược Xbox chạy gốc trên Windows</div>
      </div>
    </div>

    <div class="cm-card yellow" id="s12-c2" data-layout-allow-overlap style="position:absolute;left:740px;top:495px;width:440px;height:440px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #E85A1F;z-index:6;">
      <div style="font-size:74px;font-weight:900;">#2</div>
      <div>
        <div style="font-size:36px;font-weight:900;" data-var-text="${r2}">#2 BELOBUG PORT</div>
        <div class="cm-sub" style="margin-top:10px;font-size:21px;">Nhánh tối ưu từ VIctory giảm mạnh bộ nhớ VRAM</div>
      </div>
    </div>

    <div class="cm-card pink" id="s12-c3" data-layout-allow-overlap style="position:absolute;left:1340px;top:495px;width:440px;height:440px;display:flex;flex-direction:column;justify-content:space-between;padding:34px;box-shadow:12px 12px 0 #0F0F0F;z-index:6;">
      <div style="font-size:74px;font-weight:900;">#3</div>
      <div>
        <div style="font-size:34px;font-weight:900;" data-var-text="${r3}">#3 ANYPS5 + KYTYPS5</div>
        <div class="cm-sub" style="margin-top:10px;font-size:21px;">Liên minh dịch mã trực tiếp từ PS5 sang .exe</div>
      </div>
    </div>
  `;

  const js = `
    popIn('#s12-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s12-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s12-root', 0.45, { scale: 0.9, y: -16 }, { scale: 1, y: 0 }, 0.42);
    tl.fromTo(q('#s12-b1'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.65 }, 2.0);
    tl.fromTo(q('#s12-b2'), { strokeDashoffset: 400 }, { strokeDashoffset: 0, duration: 0.55 }, 2.2);
    tl.fromTo(q('#s12-b3'), { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.65 }, 2.4);
    popIn('#s12-c1', 2.45, { y: 28, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s12-c2', 3.70, { y: 28, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s12-c3', 4.95, { y: 28, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Top 3 Mũi Nhọn Thay Thế Project Leonida", dur, bodyHtml, js);
}

// #13 (02:54.32 – 03:09.28 | Cách B + Evidence | shot-13.mp4 | TechPowerUp 200 OK)
function scene13() {
  return buildWayBScene({
    num: 13,
    title: "Hạng #1 Dự Án Mã Nguồn Mở VIctory",
    start: 174.32,
    dur: 14.96,
    broll: "shot-13.mp4",
    kicker: "#1 DỰ ÁN VICTORY • MÃ NGUỒN MỞ DẪN ĐẦU",
    kickerT: 1.5,
    kickerStyle: "dark",
    datePill: "TOP 1 CUỘC ĐUA",
    dateT: 0.3,
    shadow: "green",
    miniClip: {
      t: 5.05,
      source: "TECHPOWERUP",
      date: "2026-11",
      headline: "GTA 6 Fan Ports Climb to 20 FPS on PC, Still Rough Around the Edges",
      top: 146,
      left: 84,
      width: 520,
    },
    bottomCards: [
      { t: 10.7, sfx: "click", variant: "yellow", icon: "code", title: "CHẠY GỐC MÃ XBOX SERIES TRÊN WINDOWS" },
      { t: 13.3, sfx: "ping", variant: "green", icon: "doc", title: "NGƯỜI CHƠI TỰ CUNG CẤP FILE GAME GỐC" },
    ],
  });
}

// #14 (03:09.28 – 03:29.40 | Cách B | shot-14.mp4)
function scene14() {
  return buildWayBScene({
    num: 14,
    title: "CGBJ Build Vào Thẳng Gameplay (30 → 19-23 → 10 FPS)",
    start: 189.28,
    dur: 20.12,
    broll: "shot-14.mp4",
    kicker: "CGBJ BUILD (AZRAGE • CLIP 2 PHÚT TRÊN X)",
    kickerT: 1.4,
    kickerStyle: "yellow",
    datePill: "VÀO THẲNG GAMEPLAY THỰC TẾ",
    dateT: 9.0,
    shadow: "orange",
    bottomCards: [
      { t: 10.4, sfx: "pop", variant: "green", flex: 0.9, title: "MENU: 30 FPS", sub: "Giao diện mượt" },
      { t: 12.35, sfx: "click", variant: "yellow", flex: 1.2, title: "MÔ TÔ NƯỚC / BỜ BIỂN: 19–23 FPS", sub: "Chơi được ngoài biển" },
      { t: 17.65, sfx: "warn", variant: "pink", flex: 1.1, title: "TRUNG TÂM ĐÔNG ĐÚC: ~10 FPS", sub: "Tụt khi nhiều vật thể" },
    ],
  });
}

// #15 (03:29.40 – 03:36.20 | 100% Full Motion | #24 odometer-slot-ticker)
function scene15() {
  const num = 15, start = 209.4, dur = 6.8;
  const k = regVar("s15_k", "Cảnh 15 — Nhãn kỷ lục", "KHO MÃ CGBJ BỊ ĐÁNH SẬP CÙNG NGÀY");
  const stamp = regVar("s15_st", "Cảnh 15 — Dấu đánh sập", "GITHUB BỊ ĐÁNH SẬP");
  const win = regVar("s15_win", "Cảnh 15 — Mốc kỷ lục", "CỘT MỐC NHANH NHẤT TỪNG THẤY");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 2.3, "slam");
  queueSfx(start, 4.7, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s15-k">${ICONS.gavel}<span data-var-text="${k}">KHO MÃ CGBJ BỊ ĐÁNH SẬP CÙNG NGÀY</span></div>
      <div class="cm-date-pill" id="s15-d">CGBJ BUILD</div>
    </div>

    <div class="cm-card" id="s15-board" data-layout-allow-overlap style="position:absolute;left:220px;top:165px;width:1480px;height:800px;padding:38px;box-shadow:14px 14px 0 #136636;">
      <svg viewBox="0 0 1400 720" width="1400" height="720" data-layout-allow-overlap>
        <!-- Speedometer Arc -->
        <path d="M 350 430 A 350 350 0 0 1 1050 430" fill="none" stroke="#E4DCC4" stroke-width="48" stroke-linecap="round"/>
        <path id="s15-arc" d="M 350 430 A 350 350 0 0 1 1050 430" fill="none" stroke="#1F8A4C" stroke-width="48" stroke-dasharray="1100" stroke-linecap="round"/>
        <text x="700" y="340" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="84">19 – 23 FPS</text>
        <text x="700" y="400" text-anchor="middle" fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="28">CGBJ BUILD • GAMEPLAY WINDOWS</text>

        <!-- Rim Pointer Indicator rotating cleanly around arc center (700, 430) -->
        <g id="s15-needle" transform="rotate(-72 700 430)" data-layout-allow-overlap>
          <polygon points="676,120 700,66 724,120" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>

        <!-- Rotated GITHUB BI DANH SAP group -->
        <g id="s15-stamp" data-layout-allow-overlap>
          <g transform="translate(270,130) rotate(-6)">
            <rect x="-210" y="-44" width="420" height="88" rx="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
            <text x="0" y="12" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="30" data-var-text="${stamp}">GITHUB BỊ ĐÁNH SẬP</text>
          </g>
        </g>

        <!-- Bottom Record Pill -->
        <g id="s15-pill" data-layout-allow-overlap>
          <rect x="260" y="555" width="880" height="96" rx="48" ry="48" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <text x="700" y="616" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34" data-var-text="${win}">CỘT MỐC NHANH NHẤT TỪNG THẤY</text>
        </g>
      </svg>
    </div>
  `;

  const js = `
    popIn('#s15-k', 0.06, { y: -14 }, { y: 0 }, 0.32);
    popIn('#s15-d', 0.12, { y: -14 }, { y: 0 }, 0.32);
    popIn('#s15-board', 0.25, { scale: 0.95 }, { scale: 1 }, 0.40);
    popIn('#s15-stamp', 2.25, { scale: 1.4, rotation: -12 }, { scale: 1, rotation: 0 }, 0.36, 'back.out(2)');
    tl.fromTo(q('#s15-arc'), { strokeDashoffset: 1100 }, { strokeDashoffset: 120, duration: 2.0, ease: 'power2.out' }, 2.6);
    tl.fromTo(q('#s15-needle'), { attr: { transform: 'rotate(-72 700 430)' } }, { attr: { transform: 'rotate(60 700 430)' }, duration: 2.0, ease: 'back.out(1.4)' }, 2.6);
    popIn('#s15-pill', 4.70, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.40);
  `;
  return wrapScene(num, "Đồng Hồ Kỷ Lục CGBJ Build", dur, bodyHtml, js);
}

// #16 (03:36.20 – 04:07.56 | Cách B | shot-16.mp4 | Animated VRAM gauge shrinking to 12 GB!)
function scene16() {
  return buildWayBScene({
    num: 16,
    title: "Hạng #2 Belobug Port & Bước Nhảy 12 GB VRAM",
    start: 216.2,
    dur: 31.36,
    broll: "shot-16.mp4",
    kicker: "#2 BELOBUG PORT • NỔI LÊN TRÊN r/PCMASTERRACE",
    kickerT: 1.35,
    kickerStyle: "yellow",
    datePill: "TRONG 24 GIỜ QUA",
    dateT: 7.4,
    shadow: "green",
    winRect: { left: 220, top: 104, width: 1480, height: 810 },
    bottomCards: [
      {
        t: 13.45,
        sfx: "warn",
        variant: "orange",
        icon: "alert",
        flex: 1,
        title: "TỬ HUYỆT CŨ: NGỐN CẤU HÌNH · TRÀN BỘ NHỚ (RTX 5090)",
        sub: "Đòi hỏi phần cứng cực đắt ở các bản thử nghiệm đầu",
      },
      {
        t: 22.55,
        sfx: "ding",
        variant: "green",
        icon: "check",
        flex: 1.1,
        title: "CẢI TIẾN BELOBUG: CHỈ 12 GB VRAM",
        sub: "Chất lượng tương đương CGBJ · mở hy vọng cho card rời phổ thông",
      },
    ],
  });
}

// #17 (04:07.56 – 04:30.00 | 100% Full Motion | #7 svg-pipeline-machine)
function scene17() {
  const num = 17, start = 247.56, dur = 22.44;
  const k = regVar("s17_k", "Cảnh 17 — Nhãn AnyPS5", "#3 LIÊN MINH ANYPS5 & KYTYPS5 (TỪ PS5)");
  const ps5 = regVar("s17_ps5", "Cảnh 17 — Đầu vào PS5", "MÃ x86-64 BẢN PS5");
  const core = regVar("s17_core", "Cảnh 17 — Lõi dịch Vulkan", "ANYPS5 + VULKAN KYTYPS5");
  const exe = regVar("s17_exe", "Cảnh 17 — Kết quả .EXE", "FILE .EXE CHẠY GỐC WINDOWS");
  const noEmu = regVar("s17_noemu", "Cảnh 17 — Không giả lập", "✕ KHÔNG CẦN GIẢ LẬP TRUYỀN THỐNG");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.3, "pop");
  queueSfx(start, 6.2, "click");
  queueSfx(start, 12.1, "click");
  queueSfx(start, 18.5, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker pink" id="s17-k">${ICONS.cpu}<span data-var-text="${k}">#3 LIÊN MINH ANYPS5 &amp; KYTYPS5 (TỪ PS5)</span></div>
      <div class="cm-date-pill" id="s17-d">DỊCH MÃ TRỰC TIẾP</div>
    </div>

    <div data-layout-allow-overlap style="position:absolute;left:110px;top:145px;width:1700px;height:850px;">
      <svg viewBox="0 0 1700 850" width="1700" height="850" data-layout-allow-overlap>
        <!-- Top Dimmed Xbox Track -->
        <g id="s17-xbox" opacity="0.72" data-layout-allow-overlap>
          <rect x="80" y="34" width="1540" height="140" rx="24" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4"/>
          <text x="850" y="116" text-anchor="middle" fill="#262626" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="30">HẠNG 1–2: VICTORY &amp; BELOBUG — BÁM VÀO PHIÊN BẢN XBOX</text>
        </g>

        <!-- Active Lower Conveyor Line -->
        <line x1="260" y1="450" x2="1440" y2="450" stroke="#0F0F0F" stroke-width="14" stroke-linecap="round"/>

        <!-- Step 1: x86-64 PS5 -->
        <g id="s17-n1" data-layout-allow-overlap>
          <rect x="60" y="290" width="420" height="300" rx="28" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
          <text x="270" y="420" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34" data-var-text="${ps5}">MÃ x86-64 BẢN PS5</text>
          <text x="270" y="476" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="22">Mã thực thi PlayStation 5</text>
        </g>

        <!-- Step 2: AnyPS5 + KytyPS5 Vulkan Core with Animated Gear -->
        <g id="s17-n2" data-layout-allow-overlap>
          <rect x="560" y="250" width="560" height="380" rx="30" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="6"/>
          <g id="s17-gear" data-layout-allow-overlap>
            <circle cx="840" cy="360" r="46" fill="none" stroke="#F5C518" stroke-width="12" stroke-dasharray="24 14"/>
            <circle cx="840" cy="360" r="18" fill="#E85A1F"/>
          </g>
          <text x="840" y="468" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="30" data-var-text="${core}">ANYPS5 + VULKAN KYTYPS5</text>
          <text x="840" y="520" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="22">Tích hợp thẳng lõi dịch đồ họa Vulkan</text>
        </g>

        <!-- Step 3: Native Windows .EXE -->
        <g id="s17-n3" data-layout-allow-overlap>
          <rect x="1190" y="290" width="450" height="300" rx="28" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
          <text x="1415" y="406" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="52">.EXE</text>
          <text x="1415" y="472" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="23" data-var-text="${exe}">FILE .EXE CHẠY GỐC WINDOWS</text>
        </g>

        <!-- Bottom Crossed Traditional Emulator Pill -->
        <g id="s17-noemu" data-layout-allow-overlap>
          <rect x="420" y="690" width="860" height="90" rx="45" ry="45" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <text x="850" y="747" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="30" data-var-text="${noEmu}">✕ KHÔNG CẦN GIẢ LẬP TRUYỀN THỐNG</text>
        </g>
      </svg>
    </div>
  `;

  const js = `
    popIn('#s17-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s17-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s17-n1', 1.25, { x: -30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    popIn('#s17-xbox', 6.20, { y: -16 }, { y: 0 }, 0.42);
    popIn('#s17-n2', 12.10, { scale: 0.9, y: 20 }, { scale: 1, y: 0 }, 0.48);
    tl.fromTo(q('#s17-gear'), { rotation: 0 }, { rotation: 360, svgOrigin: '850 360', duration: 9.0, ease: 'none' }, 12.2);
    popIn('#s17-n3', 18.45, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.48);
    popIn('#s17-noemu', 20.50, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
  `;
  return wrapScene(num, "Băng Tải Dịch Mã Trực Tiếp AnyPS5 + KytyPS5", dur, bodyHtml, js);
}

// #18 (04:30.00 – 04:46.76 | Cách B | shot-18.mp4)
function scene18() {
  return buildWayBScene({
    num: 18,
    title: "Chứng Minh Sức Mạnh AnyPS5 & Kháng Đòn DMCA",
    start: 270.0,
    dur: 16.76,
    broll: "shot-18.mp4",
    kicker: "CHỨNG MINH THỰC TẾ TRÊN PC",
    kickerT: 0.4,
    kickerStyle: "dark",
    datePill: "github.com/boykopovar/AnyPS5",
    dateT: 1.5,
    shadow: "green",
    bottomCards: [
      { t: 2.05, sfx: "pop", variant: "yellow", flex: 0.9, title: "GTA 5 (PS5): 60 FPS", sub: "Chạy mượt qua lớp dịch" },
      { t: 4.3, sfx: "pop", variant: "pink", flex: 1.0, title: "ASTRO BOT: 120 FPS (DLSS FG)", sub: "Bằng chứng công cụ thực" },
      { t: 11.9, sfx: "ding", variant: "green", icon: "shield", flex: 1.25, title: "KHÔNG CHỨA FILE ROCKSTAR • KHÁNG DMCA", sub: "Lớp dịch mã đa năng cực khó bị gỡ" },
    ],
  });
}

// =========================================================================
// CHƯƠNG 3 — CUỘC CHIẾN DMCA & CÚ VẠ MIỆNG GITHUB (04:46.76 – 06:04.70)
// =========================================================================

// #19 (04:46.76 – 05:05.88 | Cách B | shot-19.mp4)
function scene19() {
  return buildWayBScene({
    num: 19,
    title: "Chiến Dịch Càn Quét DMCA Hơn 3.000 Kho Mã Trên GitHub",
    start: 286.76,
    dur: 19.12,
    broll: "shot-19.mp4",
    kicker: "TAKE-TWO INTERACTIVE & ROCKSTAR • CÀN QUÉT DMCA",
    kickerT: 1.3,
    kickerStyle: "orange",
    datePill: "CHIẾN DỊCH BẢN QUYỀN",
    dateT: 7.8,
    shadow: "orange",
    stamp: {
      t: 7.85,
      text: "CÀN QUÉT DMCA",
      top: 152,
      right: 92,
      rot: 4,
      color: "#B83B0B",
      sfx: "slam",
    },
    bottomCards: [
      {
        t: 12.55,
        sfx: "warn",
        variant: "dark",
        icon: "gavel",
        fontSize: 30,
        title: "XÓA SỔ > 3.000 KHO MÃ NGUỒN GTA 6 PC TRÊN GITHUB",
        sub: "Đơn DMCA thực tế từ đội ngũ pháp lý Take-Two gửi GitHub",
      },
    ],
  });
}

// #20 (05:05.88 – 05:21.16 | 100% Full Motion | #13 ui-cursor-simulator + MakeTechEasier | A7 PA1)
function scene20() {
  const num = 20, start = 305.88, dur = 15.28;
  const k = regVar("s20_k", "Cảnh 20 — Nhãn CGBJ 404", "NGÀY 26/11 • CGBJ LÊN GITHUB ĐƯỢC VÀI PHÚT");
  const st404 = regVar("s20_404", "Cảnh 20 — Thông báo 404 (PA1)", "GITHUB CGBJ: LỖI 404 SAU VÀI PHÚT");
  const f5 = regVar("s20_f5", "Cảnh 20 — Nút F5", "LUẬT SƯ ROCKSTAR BẤM F5 TRỰC CHIẾN?");
  const ev = regVar("s20_ev", "Cảnh 20 — Trích dẫn MakeTechEasier", "MakeTechEasier (27/11): \"The unofficial GTA 6 PC port CGBJ posted a Windows launcher on 26 November and its GitHub repository now returns 404\"");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 0.6, "click");
  queueSfx(start, 8.1, "warn");
  queueSfx(start, 11.8, "key");
  queueSfx(start, 12.4, "key");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s20-k">${ICONS.gavel}<span data-var-text="${k}">NGÀY 26/11 • CGBJ LÊN GITHUB ĐƯỢC VÀI PHÚT</span></div>
      <div class="cm-date-pill" id="s20-d">NGÀY 26 THÁNG 11</div>
    </div>

    <div class="cm-card" id="s20-browser" data-layout-allow-overlap style="position:absolute;left:130px;top:145px;width:1660px;height:845px;padding:0;overflow:hidden;box-shadow:14px 14px 0 #E85A1F;">
      <svg viewBox="0 0 1660 845" width="1660" height="845" data-layout-allow-overlap>
        <!-- Browser Top Bar -->
        <rect x="0" y="0" width="1660" height="96" fill="#0F0F0F"/>
        <circle cx="56" cy="48" r="14" fill="#E85A1F"/>
        <circle cx="102" cy="48" r="14" fill="#F5C518"/>
        <circle cx="148" cy="48" r="14" fill="#1F8A4C"/>
        <rect x="210" y="20" width="1200" height="56" rx="14" fill="#262626"/>
        <text x="246" y="56" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="24">github.com / CGBJ-Windows-Launcher • 26/11/2026</text>

        <!-- Main 404 Block -->
        <g id="s20-404" data-layout-allow-overlap>
          <rect x="90" y="160" width="960" height="330" rx="28" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
          <text x="570" y="340" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="140">404</text>
          <text x="570" y="430" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34" data-var-text="${st404}">GITHUB CGBJ: LỖI 404 SAU VÀI PHÚT</text>
        </g>

        <!-- F5 Key Button + Ripple -->
        <g id="s20-f5box" data-layout-allow-overlap>
          <rect x="1090" y="160" width="490" height="330" rx="28" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="1215" y="198" width="240" height="146" rx="24" fill="#0F0F0F"/>
          <text x="1335" y="294" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="68">F5</text>
          <text x="1335" y="408" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="21" data-var-text="${f5}">LUẬT SƯ ROCKSTAR BẤM F5 TRỰC CHIẾN?</text>
        </g>

        <circle id="s20-ripple" cx="1340" cy="285" r="70" fill="none" stroke="#E85A1F" stroke-width="8" data-layout-allow-overlap/>

        <!-- Bottom MakeTechEasier Evidence Strip -->
        <g id="s20-ev" data-layout-allow-overlap>
          <rect x="90" y="555" width="1480" height="210" rx="24" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
          <text x="135" y="618" fill="#136636" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="24">BÁO CHÍ ĐỐI CHIẾU • MAKETECHEASIER</text>
          <text x="135" y="676" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="24">The unofficial GTA 6 PC port CGBJ posted a Windows launcher on 26 Nov</text>
          <text x="135" y="720" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26">and its GitHub repository now returns 404.</text>
        </g>

        <!-- Vector Cursor -->
        <g id="s20-cursor" data-layout-allow-overlap>
          <polygon points="0,0 0,68 20,52 34,80 48,72 34,46 58,42" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
        </g>
      </svg>
    </div>
  `;

  const js = `
    popIn('#s20-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s20-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s20-browser', 0.45, { scale: 0.95 }, { scale: 1 }, 0.45);
    popIn('#s20-404', 8.10, { scale: 0.88 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    popIn('#s20-ev', 8.80, { y: 20 }, { y: 0 }, 0.42);
    tl.set(q('#s20-ripple'), { autoAlpha: 0, scale: 0.5, svgOrigin: '1340 285' }, 0);
    tl.fromTo(q('#s20-cursor'), { x: 750, y: 420, autoAlpha: 1 }, { x: 1330, y: 285, duration: 1.8, ease: 'power2.inOut' }, 10.0);
    tl.to(q('#s20-f5box'), { scale: 0.94, svgOrigin: '1340 325', duration: 0.12, yoyo: true, repeat: 3 }, 11.8);
    tl.fromTo(q('#s20-ripple'), { autoAlpha: 1, scale: 0.6 }, { autoAlpha: 0, scale: 1.9, duration: 0.6 }, 11.85);
  `;
  return wrapScene(num, "CGBJ Lên GitHub Bay Màu Lỗi 404 Sau Vài Phút", dur, bodyHtml, js);
}

// #21 (05:21.16 – 05:31.88 | Cách B | shot-21.mp4)
function scene21() {
  return buildWayBScene({
    num: 21,
    title: "Bất Lực Trước Internet: Hàng Ngàn Bản Fork & Nhóm Kín",
    start: 321.16,
    dur: 10.72,
    broll: "shot-21.mp4",
    kicker: "MÈO VỜN CHUỘT BẤT LỰC TRƯỚC INTERNET",
    kickerT: 0.35,
    kickerStyle: "dark",
    datePill: "PHÁT TÁN TỨC THÌ",
    dateT: 1.2,
    shadow: "green",
    bottomCards: [
      { t: 4.7, sfx: "click", variant: "yellow", icon: "code", title: "1 REPO GỐC → HÀNG NGÀN BẢN FORK & TẢI VỀ" },
      { t: 8.85, sfx: "ping", variant: "green", icon: "shield", title: "NHIỀU NHÓM KÍN TIẾP TỤC PHÁT TRIỂN NGẦM" },
    ],
  });
}

// #22 (05:31.88 – 05:54.44 | Cách B | shot-22.mp4 | A3 & A4 exact)
function scene22() {
  return buildWayBScene({
    num: 22,
    title: "Sáng 27/11/2026: GitHub Bất Ngờ Đăng Tweet \"Happy GTA VImas!\"",
    start: 331.88,
    dur: 22.56,
    broll: "shot-22.mp4",
    kicker: "27/11/2026 • GITHUB (THUỘC SỞ HỮU MICROSOFT)",
    kickerT: 3.65,
    kickerStyle: "yellow",
    datePill: "TÌNH TIẾT HÀI HƯỚC NHẤT TUẦN",
    dateT: 0.8,
    shadow: "pink",
    cornerBadges: [
      { t: 8.8, sfx: "click", bg: "#0F0F0F", icon: "gavel", text: "VỪA XÓA SẠCH 3.000 REPO GTA 6", top: 148, left: 100 },
      { t: 14.65, sfx: "ding", bg: "#F5C518", icon: "star", text: "CHÚC MỪNG ANYPS5 VƯỢT 58.000 ★", top: 148, right: 100 },
    ],
    bottomCards: [
      {
        t: 20.95,
        sfx: "pop",
        variant: "pink",
        fontSize: 32,
        title: "CÂU ĐÙA GÂY SỐC CỦA @GITHUB: \"HAPPY GTA VIMAS!\"",
        sub: "Đăng trực tiếp trên tài khoản X chính thức sáng 27/11/2026",
      },
    ],
  });
}

// #23 (05:54.44 – 06:04.70 | Cách B + Evidence | shot-23.mp4 | IGN 200 OK)
function scene23() {
  return buildWayBScene({
    num: 23,
    title: "Phản Ứng Dữ Dội — GitHub Cuống Cuồng Xóa Bài",
    start: 354.44,
    dur: 10.26,
    broll: "shot-23.mp4",
    kicker: "ÔNG CHỦ XBOX CỔ VŨ BẺ KHÓA PS5 TRÊN PC?",
    kickerT: 3.85,
    kickerStyle: "orange",
    datePill: "LÀN SÓNG PHẢN ỨNG DỮ DỘI",
    dateT: 1.0,
    shadow: "orange",
    miniClip: {
      t: 1.0,
      source: "IGN",
      date: "26–27/11/2026",
      headline: "'Happy GTA VImas!' — Microsoft-Owned GitHub Stuns Followers in Now-Deleted Tweet",
      top: 150,
      left: 84,
      width: 500,
    },
    stamp: {
      t: 8.55,
      text: "ĐÃ CUỐNG CUỒNG XÓA BÀI",
      top: 162,
      right: 88,
      rot: 5,
      color: "#B83B0B",
      sfx: "slam",
    },
    bottomCards: [
      {
        t: 4.5,
        sfx: "warn",
        variant: "dark",
        icon: "alert",
        title: "MICROSOFT SỞ HỮU CẢ XBOX LẪN GITHUB → TRÒ ĐÙA PHẢN TÁC DỤNG",
      },
    ],
  });
}

// =========================================================================
// CHƯƠNG 4 — CUỘC TRANH CÃI HAI PHE & DOANH THU $3,79 TỶ (06:04.70 – 07:53.48)
// =========================================================================

// #24 (06:04.70 – 06:13.72 | 100% Full Motion | #11 balance-scale-vs)
function scene24() {
  const num = 24, start = 364.7, dur = 9.02;
  const k = regVar("s24_k", "Cảnh 24 — Nhãn chia hai phe", "CỘNG ĐỒNG GAME THỦ PC CHIA LÀM HAI PHE");
  const p1 = regVar("s24_p1", "Cảnh 24 — Phe ủng hộ", "PHE ỦNG HỘ: CHƠI BẢN PORT AI");
  const p2 = regVar("s24_p2", "Cảnh 24 — Phe phản đối", "PHE PHẢN ĐỐI: CHỜ BẢN CHÍNH CHỦ");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.8, "click");
  queueSfx(start, 5.3, "pop");
  queueSfx(start, 7.2, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s24-k">${ICONS.chat}<span data-var-text="${k}">CỘNG ĐỒNG GAME THỦ PC CHIA LÀM HAI PHE</span></div>
      <div class="cm-date-pill" id="s24-d">REDDIT • X • FACEBOOK</div>
    </div>

    <div id="s24-chips" data-layout-allow-overlap style="position:absolute;left:510px;top:138px;width:900px;display:flex;justify-content:center;gap:24px;z-index:6;">
      <div class="cm-card yellow" style="padding:10px 26px;font-weight:900;font-size:24px;">CGBJ BUILD</div>
      <div class="cm-card pink" style="padding:10px 26px;font-weight:900;font-size:24px;">BELOBUG PORT</div>
      <div class="cm-card green" style="padding:10px 26px;font-weight:900;font-size:24px;">ANYPS5</div>
    </div>

    <div class="cm-card green" id="s24-left" data-layout-allow-overlap style="position:absolute;left:110px;top:255px;width:770px;height:700px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:48px;box-shadow:14px 14px 0 #0F0F0F;">
      <div style="font-size:24px;font-weight:800;color:#F5C518;">LUỒNG Ý KIẾN #1</div>
      <div style="font-size:48px;font-weight:900;color:#EFE9D9;margin-top:18px;line-height:1.2;" data-var-text="${p1}">PHE ỦNG HỘ: CHƠI BẢN PORT AI</div>
      <div class="cm-sub" style="margin-top:24px;font-size:24px;">Phá vỡ độc quyền console · Không chịu ép mua hai lần</div>
    </div>

    <div class="cm-card orange" id="s24-right" data-layout-allow-overlap style="position:absolute;right:110px;top:255px;width:770px;height:700px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:48px;box-shadow:14px 14px 0 #0F0F0F;">
      <div style="font-size:24px;font-weight:900;">LUỒNG Ý KIẾN #2</div>
      <div style="font-size:48px;font-weight:900;margin-top:18px;line-height:1.2;" data-var-text="${p2}">PHE PHẢN ĐỐI: CHỜ BẢN CHÍNH CHỦ</div>
      <div class="cm-sub" style="margin-top:24px;font-size:24px;">Giữ trọn trải nghiệm siêu phẩm 99/100 · Online · FiveM</div>
    </div>

    <div id="s24-vs" data-layout-allow-overlap style="position:absolute;left:860px;top:510px;width:200px;height:200px;border-radius:999px;background:#F5C518;border:7px solid #0F0F0F;display:flex;align-items:center;justify-content:center;font-size:66px;font-weight:900;box-shadow:8px 8px 0 #0F0F0F;z-index:9;">
      VS
    </div>
  `;

  const js = `
    popIn('#s24-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s24-d', 5.30, { y: -14, scale: 0.92 }, { y: 0, scale: 1 }, 0.38);
    popIn('#s24-chips', 1.75, { y: -18 }, { y: 0 }, 0.42);
    popIn('#s24-left', 7.05, { x: -45, scale: 0.95 }, { x: 0, scale: 1 }, 0.48);
    popIn('#s24-right', 7.20, { x: 45, scale: 0.95 }, { x: 0, scale: 1 }, 0.48);
    popIn('#s24-vs', 7.45, { scale: 0.4, rotation: -15 }, { scale: 1, rotation: 0 }, 0.45, 'back.out(2)');
  `;
  return wrapScene(num, "Sàn Đấu Hai Phe Tranh Cãi Gay Gắt", dur, bodyHtml, js);
}

// #25 (06:13.72 – 06:26.20 | 100% Full Motion | #22 funnel-sankey-flow | STRICT A5: NO double-dipping / NO slogan)
function scene25() {
  const num = 25, start = 373.72, dur = 12.48;
  const k = regVar("s25_k", "Cảnh 25 — Nhãn phe ủng hộ", "PHE ỦNG HỘ: BỨC XÚC CHIẾN THUẬT \"THU TIỀN HAI LẦN\"");
  const n1 = regVar("s25_n1", "Cảnh 25 — Ví game thủ", "VÍ GAME THỦ PC");
  const n2 = regVar("s25_n2", "Cảnh 25 — Lần mua 1", "LẦN 1: MUA PS5 / XBOX");
  const n3 = regVar("s25_n3", "Cảnh 25 — Lần mua 2", "LẦN 2: MUA LẠI TRÊN STEAM");
  const btm = regVar("s25_btm", "Cảnh 25 — Chốt A5", "CỐ TÌNH ÉM BẢN PC SUỐT CẢ NĂM TRỜI");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.45, "warn");
  queueSfx(start, 7.7, "click");
  queueSfx(start, 10.4, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s25-k">${ICONS.dollar}<span data-var-text="${k}">PHE ỦNG HỘ: BỨC XÚC CHIẾN THUẬT "THU TIỀN HAI LẦN"</span></div>
      <div class="cm-date-pill" id="s25-d">CHIẾN THUẬT TAKE-TWO</div>
    </div>

    <div class="cm-card" id="s25-stage" data-layout-allow-overlap style="position:absolute;left:110px;top:155px;width:1700px;height:730px;padding:30px;box-shadow:14px 14px 0 #E85A1F;">
      <svg viewBox="0 0 1640 670" width="1640" height="670" data-layout-allow-overlap>
        <!-- Flow Paths -->
        <path id="s25-f1" d="M 420 320 C 500 320, 520 320, 575 320" fill="none" stroke="#E85A1F" stroke-width="18" stroke-linecap="round" stroke-dasharray="300" data-layout-allow-overlap/>
        <path id="s25-f2" d="M 1035 320 C 1090 320, 1110 320, 1165 320" fill="none" stroke="#F06CA8" stroke-width="18" stroke-linecap="round" stroke-dasharray="300" data-layout-allow-overlap/>

        <!-- Node 1: PC Wallet -->
        <g id="s25-n1" data-layout-allow-overlap>
          <rect x="50" y="160" width="370" height="320" rx="28" fill="#0F0F0F"/>
          <text x="235" y="295" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34" data-var-text="${n1}">VÍ GAME THỦ PC</text>
          <text x="235" y="365" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="23">Bị chặn cửa năm đầu</text>
        </g>

        <!-- Node 2: Buy PS5 / Xbox -->
        <g id="s25-n2" data-layout-allow-overlap>
          <rect x="575" y="160" width="460" height="320" rx="28" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <text x="805" y="295" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="30" data-var-text="${n2}">LẦN 1: MUA PS5 / XBOX</text>
          <text x="805" y="365" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="22">Ép mua console + game trước</text>
        </g>

        <!-- Node 3: Buy Again on Steam -->
        <g id="s25-n3" data-layout-allow-overlap>
          <rect x="1165" y="160" width="445" height="320" rx="28" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
          <text x="1387" y="295" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="27" data-var-text="${n3}">LẦN 2: MUA LẠI TRÊN STEAM</text>
          <text x="1387" y="365" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="22">Rút ví thêm một lần nữa</text>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card dark" id="s25-btm" style="max-width:960px;padding:18px 36px;text-align:center;">
        <span style="font-size:28px;font-weight:900;color:#F5C518;" data-var-text="${btm}">CỐ TÌNH ÉM BẢN PC SUỐT CẢ NĂM TRỜI</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s25-k', 3.45, { y: -14 }, { y: 0 }, 0.38);
    popIn('#s25-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s25-stage', 0.25, { scale: 0.96 }, { scale: 1 }, 0.42);
    popIn('#s25-n1', 1.60, { x: -24 }, { x: 0 }, 0.40);
    popIn('#s25-btm', 5.80, { y: 20 }, { y: 0 }, 0.42);
    tl.fromTo(q('#s25-f1'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.65 }, 7.5);
    popIn('#s25-n2', 7.75, { scale: 0.9 }, { scale: 1 }, 0.45);
    tl.fromTo(q('#s25-f2'), { strokeDashoffset: 300 }, { strokeDashoffset: 0, duration: 0.65 }, 10.2);
    popIn('#s25-n3', 10.45, { scale: 0.9 }, { scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Sơ Đồ Dòng Tiền Chiến Thuật Thu Tiền Hai Lần", dur, bodyHtml, js);
}

// #26 (06:26.20 – 06:38.52 | Cách B | shot-26.mp4)
function scene26() {
  return buildWayBScene({
    num: 26,
    title: "Xbox One Hơn 10 Năm Chơi Ngay Ngày Đầu vs PC Khóa Cửa",
    start: 386.2,
    dur: 12.32,
    broll: "shot-26.mp4",
    kicker: "CẢM GIÁC BỊ RA RÌA ĐẨY LÊN ĐỈNH ĐIỂM",
    kickerT: 0.3,
    kickerStyle: "yellow",
    datePill: "XBOX CLOUD GAMING",
    dateT: 7.5,
    shadow: "green",
    bottomCards: [
      { t: 3.1, sfx: "ping", variant: "green", icon: "check", flex: 1.15, title: "XBOX ONE (>10 NĂM): CHƠI NGAY NGÀY ĐẦU", sub: "Thông qua Xbox Cloud Gaming" },
      { t: 9.85, sfx: "warn", variant: "dark", icon: "broken", flex: 1.0, title: "DÀN PC HÀNG NGHÌN ĐÔ: BỊ KHÓA CỬA", sub: "Chờ đợi không có ngày hẹn" },
    ],
  });
}

// #27 (06:38.52 – 06:56.48 | 100% Full Motion | #16 physics-stress-test)
function scene27() {
  const num = 27, start = 398.52, dur = 17.96;
  const k = regVar("s27_k", "Cảnh 27 — Trớ trêu thời đại AI", "SỰ TRỚ TRÊU CỦA THỜI ĐẠI AI");
  const corp = regVar("s27_corp", "Cảnh 27 — Tập đoàn dùng AI", "TẬP ĐOÀN DÙNG AI CẮT GIẢM");
  const wall = regVar("s27_wall", "Cảnh 27 — Tường độc quyền", "ĐỘC QUYỀN CONSOLE");
  const goal = regVar("s27_goal", "Cảnh 27 — Áp lực PC 2027", "ÉP RA BẢN PC ĐẦU NĂM 2027?");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.1, "click");
  queueSfx(start, 6.6, "slam");
  queueSfx(start, 14.9, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker pink" id="s27-k">${ICONS.alert}<span data-var-text="${k}">SỰ TRỚ TRÊU CỦA THỜI ĐẠI AI</span></div>
      <div class="cm-date-pill" id="s27-d">CON DAO AI QUAY NGƯỢC</div>
    </div>

    <div class="cm-card" id="s27-stage" data-layout-allow-overlap style="position:absolute;left:110px;top:150px;width:1700px;height:840px;padding:30px;box-shadow:14px 14px 0 #136636;">
      <svg viewBox="0 0 1640 780" width="1640" height="780" data-layout-allow-overlap>
        <!-- Corporate AI Left Block -->
        <g id="s27-corp" data-layout-allow-overlap>
          <rect x="35" y="180" width="470" height="400" rx="28" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
          <g id="s27-gear" data-layout-allow-overlap>
            <circle cx="270" cy="306" r="62" fill="none" stroke="#0F0F0F" stroke-width="18" stroke-dasharray="28 16"/>
            <circle cx="270" cy="306" r="24" fill="#B83B0B"/>
          </g>
          <text x="270" y="452" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26" data-var-text="${corp}">TẬP ĐOÀN DÙNG AI CẮT GIẢM</text>
          <text x="270" y="502" text-anchor="middle" fill="#B83B0B" font-family="'Be Vietnam Pro', sans-serif" font-weight="800" font-size="22">Tối ưu lợi nhuận &amp; nhân sự</text>
        </g>

        <!-- AI Wedge flips around while keeping AI label upright! -->
        <g id="s27-blade" data-layout-allow-overlap>
          <polygon id="s27-wedge" points="780,380 560,295 560,465" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6" stroke-linejoin="round"/>
          <text x="645" y="392" text-anchor="middle" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="34">AI</text>
        </g>

        <!-- Console Wall Blocks -->
        <g id="s27-wall" data-layout-allow-overlap>
          <rect id="s27-b1" x="840" y="100" width="220" height="175" rx="16" fill="#0F0F0F" stroke="#F5C518" stroke-width="4" data-layout-allow-overlap/>
          <rect id="s27-b2" x="840" y="292" width="220" height="175" rx="16" fill="#0F0F0F" stroke="#E85A1F" stroke-width="4" data-layout-allow-overlap/>
          <rect id="s27-b3" x="840" y="484" width="220" height="175" rx="16" fill="#0F0F0F" stroke="#F5C518" stroke-width="4" data-layout-allow-overlap/>
          <text id="s27-wall-lbl" x="950" y="392" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="28" transform="rotate(-90 950 392)" data-var-text="${wall}">ĐỘC QUYỀN CONSOLE</text>
        </g>

        <!-- Outcome Arrow + Green Target -->
        <path id="s27-arr" d="M 1030 380 H 1125" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round" stroke-dasharray="150" data-layout-allow-overlap/>
        <g id="s27-goal" data-layout-allow-overlap>
          <rect x="1135" y="210" width="470" height="340" rx="28" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
          <text x="1370" y="336" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="38">PC CHÍNH CHỦ</text>
          <text x="1370" y="408" text-anchor="middle" fill="#EFE9D9" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="26" data-var-text="${goal}">ÉP RA BẢN PC ĐẦU NĂM 2027?</text>
          <text x="1370" y="474" text-anchor="middle" fill="#E4DCC4" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="22">Áp lực từ các bản port fan làm</text>
        </g>
      </svg>
    </div>
  `;

  const js = `
    popIn('#s27-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s27-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s27-stage', 0.25, { scale: 0.96 }, { scale: 1 }, 0.42);
    popIn('#s27-corp', 3.10, { x: -24 }, { x: 0 }, 0.45);
    tl.fromTo(q('#s27-gear'), { rotation: 0 }, { rotation: 360, svgOrigin: '270 306', duration: 5.5, ease: 'none' }, 3.2);
    popIn('#s27-blade', 5.80, { scale: 0.8 }, { scale: 1 }, 0.35);
    tl.fromTo(q('#s27-blade'), { x: 0 }, { x: 110, duration: 0.95, ease: 'back.out(1.7)' }, 6.60);
    tl.to(q('#s27-b1'), { y: -38, x: 18, rotation: -8, svgOrigin: '950 188', duration: 0.65, ease: 'power3.out' }, 8.0);
    tl.to(q('#s27-b2'), { x: 40, autoAlpha: 0, duration: 0.45, ease: 'power2.in' }, 8.0);
    tl.to(q('#s27-wall-lbl'), { autoAlpha: 0, duration: 0.35, ease: 'power2.in' }, 8.0);
    tl.to(q('#s27-b3'), { y: 38, x: 18, rotation: 8, svgOrigin: '950 572', duration: 0.65, ease: 'power3.out' }, 8.0);
    tl.fromTo(q('#s27-arr'), { strokeDashoffset: 150 }, { strokeDashoffset: 0, duration: 0.5 }, 14.5);
    popIn('#s27-goal', 14.95, { scale: 0.9, x: 24 }, { scale: 1, x: 0 }, 0.48, 'back.out(1.5)');
  `;
  return wrapScene(num, "Con Dao AI Quay Ngược Phá Tường Độc Quyền Console", dur, bodyHtml, js);
}

// #28 (06:56.48 – 07:15.76 | Cách B | shot-28.mp4)
function scene28() {
  return buildWayBScene({
    num: 28,
    title: "Phe Phản Đối #1 — Phá Hỏng Siêu Phẩm 99/100 Metacritic",
    start: 416.48,
    dur: 19.28,
    broll: "shot-28.mp4",
    kicker: "PHE PHẢN ĐỐI & KHUYÊN CHỜ BẢN CHÍNH CHỦ",
    kickerT: 0.35,
    kickerStyle: "dark",
    datePill: "LẬP LUẬN SẮC LẠNH #1",
    dateT: 2.0,
    shadow: "pink",
    cornerBadges: [
      { t: 7.2, sfx: "pop", bg: "#F5C518", icon: "star", text: "SIÊU PHẨM 99/100 METACRITIC • CHỜ 13 NĂM", top: 146, left: 96 },
    ],
    bottomCards: [
      { t: 10.9, sfx: "warn", variant: "pink", flex: 1, title: "10–20 FPS GIẬT LAG" },
      { t: 12.5, sfx: "warn", variant: "orange", flex: 1.15, title: "LỖI ĐỔ BÓNG · VĂNG GAME" },
      { t: 14.2, sfx: "warn", variant: "dark", flex: 1, title: "ĐIỀU KHIỂN CHẮP VÁ" },
    ],
  });
}

// #29 (07:15.76 – 07:27.04 | Cách B | shot-29.mp4)
function scene29() {
  return buildWayBScene({
    num: 29,
    title: "Phe Phản Đối #2 — GTA 6 Online & FiveM Roleplay 2027",
    start: 435.76,
    dur: 11.28,
    broll: "shot-29.mp4",
    kicker: "LẬP LUẬN #2 • SỨC SỐNG LÂU DÀI CỦA GTA 6",
    kickerT: 0.4,
    kickerStyle: "green",
    datePill: "BÙNG NỔ NĂM 2027",
    dateT: 6.5,
    shadow: "green",
    bottomCards: [
      { t: 3.05, sfx: "ping", variant: "green", icon: "check", flex: 1.15, title: "GTA 6 ONLINE & FIVEM ROLEPLAY (2027)" },
      { t: 8.8, sfx: "warn", variant: "dark", icon: "broken", flex: 1.0, title: "BẢN PORT LẬU VÔ PHƯƠNG TRUY CẬP" },
    ],
  });
}

// #30 (07:27.04 – 07:45.00 | Cách B | shot-30.mp4 | C2 exact: > 32,5 TRIỆU BẢN)
function scene30() {
  return buildWayBScene({
    num: 30,
    title: "Phe Phản Đối #3 — Doanh Thu $3,79 Tỷ & > 32,5 Triệu Bản",
    start: 447.04,
    dur: 17.96,
    broll: "shot-30.mp4",
    kicker: "LẬP LUẬN #3 • ĐỪNG ẢO TƯỞNG ROCKSTAR SẮP TOANG",
    kickerT: 5.5,
    kickerStyle: "yellow",
    datePill: "DOANH THU NGÀY ĐẦU CONSOLE",
    dateT: 8.0,
    shadow: "green",
    winRect: { left: 160, top: 102, width: 1580, height: 830 },
    bottomCards: [
      { t: 12.4, sfx: "ding", variant: "yellow", icon: "dollar", flex: 1, fontSize: 30, title: "$3,79 TỶ USD NGÀY ĐẦU MỞ BÁN", sub: "Chảy ngập két sắt Rockstar ngay trên console" },
      { t: 14.65, sfx: "ping", variant: "green", icon: "check", flex: 1, fontSize: 30, title: "> 32,5 TRIỆU BẢN ĐẶT TRƯỚC", sub: "Sức mua khổng lồ chưa từng có" },
    ],
  });
}

// #31 (07:45.00 – 07:53.48 | Cách B | shot-31.mp4)
function scene31() {
  return buildWayBScene({
    num: 31,
    title: "Phần Đông Game Thủ PC Vẫn Sẽ Mua Bản Chính Chủ Hoàn Hảo",
    start: 465.0,
    dur: 8.48,
    broll: "shot-31.mp4",
    kicker: "XU HƯỚNG PHẦN ĐÔNG GAME THỦ PC",
    kickerT: 0.45,
    kickerStyle: "dark",
    datePill: "TRẢI NGHIỆM TRỌN VẸN",
    dateT: 1.5,
    shadow: "yellow",
    bottomCards: [
      { t: 4.05, sfx: "ping", variant: "green", icon: "check", flex: 1, title: "SẴN SÀNG MUA BẢN CHÍNH CHỦ HOÀN HẢO" },
      { t: 5.25, sfx: "sparkle", variant: "yellow", icon: "gauge", flex: 1, title: "CHẠY 60 – 120 FPS MƯỢT MÀ KHI RA MẮT" },
    ],
  });
}

// =========================================================================
// CHƯƠNG 5 — CHỐT LỊCH BẢN PC, CẢNH BÁO MÃ ĐỘC & OUTRO (07:53.48 – 09:32.62)
// =========================================================================

// #32 (07:53.48 – 08:06.06 | 100% Full Motion | #17 overwhelm-to-clarity | C1: NO "sáng")
function scene32() {
  const num = 32, start = 473.48, dur = 12.58;
  const k = regVar("s32_k", "Cảnh 32 — Thời điểm hiện tại", "TÍNH ĐẾN NGÀY 27/11/2026");
  const st = regVar("s32_st", "Cảnh 32 — Chốt sự thật", "ROCKSTAR & TAKE-TWO CHƯA CÔNG BỐ NGÀY PHÁT HÀNH PC");
  const c1 = regVar("s32_c1", "Cảnh 32 — Luồng 1", "LUỒNG 1: PHE LẠC QUAN");
  const c2 = regVar("s32_c2", "Cảnh 32 — Luồng 2", "LUỒNG 2: PHE THẬN TRỌNG");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.05, "pop");
  queueSfx(start, 6.8, "slam");
  queueSfx(start, 10.8, "ping");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s32-k">${ICONS.doc}<span data-var-text="${k}">TÍNH ĐẾN NGÀY 27/11/2026</span></div>
      <div class="cm-date-pill" id="s32-d">27/11/2026</div>
    </div>

    <!-- Rumor Clutter Chips sweeping out -->
    <div id="s32-rumor-l" class="cm-card pink" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;left:130px;top:170px;padding:14px 24px;font-weight:900;z-index:4;">TIN ĐỒN LEAK TRÔI NỔI?</div>
    <div id="s32-rumor-r" class="cm-card yellow" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;right:130px;top:170px;padding:14px 24px;font-weight:900;z-index:4;">NGÀY RA MẮT ẢO?</div>

    <!-- Center Clarity Fact Banner -->
    <div class="cm-card orange" id="s32-fact" data-layout-allow-overlap style="position:absolute;left:140px;top:245px;width:1640px;padding:34px 48px;display:flex;align-items:center;justify-content:space-between;gap:28px;box-shadow:14px 14px 0 #0F0F0F;z-index:7;">
      <div style="background:#0F0F0F;color:#F5C518;padding:20px 34px;border-radius:18px;font-size:46px;font-weight:900;white-space:nowrap;">27/11/2026</div>
      <div style="font-size:40px;font-weight:900;line-height:1.2;" data-var-text="${st}">ROCKSTAR &amp; TAKE-TWO CHƯA CÔNG BỐ NGÀY PHÁT HÀNH PC</div>
    </div>

    <!-- Split 2 Prediction Camps -->
    <div class="cm-card green" id="s32-p1" data-layout-allow-overlap style="position:absolute;left:140px;top:520px;width:790px;height:420px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:40px;box-shadow:12px 12px 0 #0F0F0F;z-index:6;">
      <div style="font-size:24px;font-weight:800;color:#F5C518;">DỰ ĐOÁN THỊ TRƯỜNG #1</div>
      <div style="font-size:46px;font-weight:900;color:#EFE9D9;margin-top:16px;" data-var-text="${c1}">LUỒNG 1: PHE LẠC QUAN</div>
      <div class="cm-sub" style="margin-top:16px;font-size:24px;">Tin vào báo cáo rò rỉ sớm vì áp lực từ các bản port AI</div>
    </div>

    <div class="cm-card yellow" id="s32-p2" data-layout-allow-overlap style="position:absolute;right:140px;top:520px;width:790px;height:420px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;padding:40px;box-shadow:12px 12px 0 #E85A1F;z-index:6;">
      <div style="font-size:24px;font-weight:800;color:#B83B0B;">DỰ ĐOÁN THỊ TRƯỜNG #2</div>
      <div style="font-size:46px;font-weight:900;margin-top:16px;" data-var-text="${c2}">LUỒNG 2: PHE THẬN TRỌNG</div>
      <div class="cm-sub" style="margin-top:16px;font-size:24px;">Giữ nguyên lộ trình quen thuộc nhiều tháng sau console</div>
    </div>
  `;

  const js = `
    popIn('#s32-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s32-d', 1.05, { y: -14, scale: 0.92 }, { y: 0, scale: 1 }, 0.38);
    popIn('#s32-rumor-l', 0.45, { scale: 0.9 }, { scale: 1 }, 0.35);
    popIn('#s32-rumor-r', 0.60, { scale: 0.9 }, { scale: 1 }, 0.35);
    tl.to(q('#s32-rumor-l'), { x: -450, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, 3.2);
    tl.to(q('#s32-rumor-r'), { x: 450, autoAlpha: 0, duration: 0.7, ease: 'power2.in' }, 3.2);
    popIn('#s32-fact', 6.80, { scale: 0.92, y: -16 }, { scale: 1, y: 0 }, 0.48, 'back.out(1.4)');
    popIn('#s32-p1', 10.10, { x: -30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    popIn('#s32-p2', 10.45, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Chốt Hiện Trạng 27/11 & Hai Luồng Dự Đoán", dur, bodyHtml, js);
}

// #33 (08:06.06 – 08:27.26 | 100% Full Motion | #14 spatial-timeline-domino + GamesBeat 200 OK)
function scene33() {
  const num = 33, start = 486.06, dur = 21.2;
  const k = regVar("s33_k", "Cảnh 33 — Mốc lịch 2027", "HAI KỊCH BẢN PHÁT HÀNH GTA 6 BẢN PC NĂM 2027");
  const opt = regVar("s33_opt", "Cảnh 33 — Nhánh lạc quan", "QUÝ 1 / 2027 (THÁNG 2/2027)");
  const spd = regVar("s33_spd", "Cảnh 33 — Tốc độ AI port", "PORT AI: 1 → 25 FPS CHỈ TRONG 1 TUẦN");
  const con = regVar("s33_con", "Cảnh 33 — Nhánh thận trọng", "6 – 12 THÁNG SAU CONSOLE (GIỮA – CUỐI 2027)");
  const gto = regVar("s33_gto", "Cảnh 33 — Đi cùng Online", "ĐI CÙNG ĐỢT RA MẮT GTA 6 ONLINE");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 2.0, "notify");
  queueSfx(start, 4.65, "ping");
  queueSfx(start, 11.4, "click");
  queueSfx(start, 15.3, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s33-k">${ICONS.gauge}<span data-var-text="${k}">HAI KỊCH BẢN PHÁT HÀNH GTA 6 BẢN PC NĂM 2027</span></div>
      <div class="cm-date-pill" id="s33-d">TRỤC THỜI GIAN 2027</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap style="position:absolute;inset:0;z-index:3;">
      <line id="s33-spine" x1="120" y1="540" x2="1800" y2="540" stroke="#0F0F0F" stroke-width="14" stroke-linecap="round" stroke-dasharray="1700" data-layout-allow-overlap/>
      <circle cx="220" cy="540" r="22" fill="#0F0F0F"/>
      <circle cx="720" cy="540" r="24" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
      <circle cx="1440" cy="540" r="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
    </svg>

    <!-- Upper Branch: Optimistic Q1 2027 + GamesBeat -->
    <div class="cm-card green" id="s33-top" data-layout-allow-overlap style="position:absolute;left:130px;top:165px;width:980px;height:310px;padding:32px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:12px 12px 0 #0F0F0F;z-index:6;">
      <div style="font-size:22px;font-weight:800;color:#F5C518;">PHE LẠC QUAN • TIN RÒ RỈ</div>
      <div style="font-size:44px;font-weight:900;color:#EFE9D9;" data-var-text="${opt}">QUÝ 1 / 2027 (THÁNG 2/2027)</div>
      <div style="background:#0F0F0F;color:#F5C518;padding:12px 22px;border-radius:14px;font-size:24px;font-weight:900;align-self:flex-start;" data-var-text="${spd}">PORT AI: 1 → 25 FPS CHỈ TRONG 1 TUẦN</div>
    </div>

    <div class="cm-evidence-paper" id="s33-gb" data-layout-allow-overlap style="position:absolute;right:130px;top:175px;width:620px;">
      <div class="cm-masthead"><span>GAMESBEAT (BÁO CÁO RÒ RỈ)</span><span>2026</span></div>
      <div style="font-size:26px;font-weight:900;line-height:1.25;">
        <span class="cm-hl-yellow">"Grand Theft Auto VI's PC release is slated for Q1 2027"</span>
      </div>
    </div>

    <!-- Lower Branch: Conservative 6-12 Months + GTA 6 Online -->
    <div class="cm-card orange" id="s33-bot" data-layout-allow-overlap style="position:absolute;left:540px;top:605px;width:1240px;height:320px;padding:34px 42px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:12px 12px 0 #0F0F0F;z-index:6;">
      <div style="font-size:22px;font-weight:900;">PHE THẬN TRỌNG • LỘ TRÌNH TRUYỀN THỐNG</div>
      <div style="font-size:44px;font-weight:900;" data-var-text="${con}">6 – 12 THÁNG SAU CONSOLE (GIỮA – CUỐI 2027)</div>
      <div style="background:#0F0F0F;color:#EFE9D9;padding:12px 24px;border-radius:14px;font-size:25px;font-weight:900;align-self:flex-start;" data-var-text="${gto}">ĐI CÙNG ĐỢT RA MẮT GTA 6 ONLINE</div>
    </div>
  `;

  const js = `
    popIn('#s33-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s33-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    tl.fromTo(q('#s33-spine'), { strokeDashoffset: 1700 }, { strokeDashoffset: 0, duration: 1.4, ease: 'power2.out' }, 0.45);
    popIn('#s33-gb', 1.90, { y: -18, rotation: -3 }, { y: 0, rotation: 1.5 }, 0.45);
    popIn('#s33-top', 4.65, { y: -26, scale: 0.94 }, { y: 0, scale: 1 }, 0.48);
    popIn('#s33-bot', 15.30, { y: 26, scale: 0.94 }, { y: 0, scale: 1 }, 0.48);
  `;
  return wrapScene(num, "Trục Thời Gian Hai Kịch Bản PC 2027", dur, bodyHtml, js);
}

// #34 (08:27.26 – 08:44.00 | Cách B + Evidence | shot-34.mp4 | Inline SVG VN Flag)
function scene34() {
  return buildWayBScene({
    num: 34,
    title: "Cảnh Báo Game Thủ PC Việt Nam Trước Clip & Link Giả Mạo",
    start: 507.26,
    dur: 16.74,
    broll: "shot-34.mp4",
    kicker: "LỜI KHUYÊN CHO GAME THỦ PC VIỆT NAM",
    flags: ["VN"],
    kickerT: 2.2,
    kickerStyle: "orange",
    datePill: "CẢNH BÁO ĐỎ MÃ ĐỘC",
    dateT: 0.6,
    shadow: "orange",
    miniClip: {
      t: 6.5,
      source: "TECHPOWERUP SECURITY PSA",
      date: "2026-11",
      headline: "Fake KytyPS5 and AnyPS5 Repos on GitHub Are Spreading Malware",
      top: 152,
      right: 88,
      width: 500,
    },
    bottomCards: [
      {
        t: 12.6,
        sfx: "warn",
        variant: "dark",
        icon: "alert",
        fontSize: 28,
        title: "TRÀN NGẬP CLIP GIẢ \"GTA 6 PC 4K 120 FPS\" + LINK .EXE · REPACK · GIẢ DANH FITGIRL",
      },
    ],
  });
}

// #35 (08:44.00 – 09:04.26 | 100% Full Motion | #9 svg-cross-section X-Ray | STRICT A6: NO .co/.cc/.to/.net)
function scene35() {
  const num = 35, start = 524.0, dur = 20.26;
  const k = regVar("s35_k", "Cảnh 35 — Nhãn X-Ray mã độc", "BÊN TRONG FILE CÀI ĐẶT TRÔI NỔI CHỨA GÌ?");
  const t1 = regVar("s35_t1", "Cảnh 35 — Mối nguy 1", "1. VIRUS PHÁ HOẠI HỆ THỐNG");
  const t2 = regVar("s35_t2", "Cảnh 35 — Mối nguy 2", "2. MÃ ĐỘC ĐÀO BITCOIN NGẦM");
  const t3 = regVar("s35_t3", "Cảnh 35 — Mối nguy 3", "3. CHIẾM QUYỀN KIỂM SOÁT MÁY");
  const btm = regVar("s35_btm", "Cảnh 35 — Khuyên bảo vệ tài khoản", "✕ KHÔNG TẢI & CHẠY • BẢO VỆ NGÂN HÀNG & VÍ ĐIỆN TỬ");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 3.15, "click");
  queueSfx(start, 5.15, "warn");
  queueSfx(start, 6.2, "warn");
  queueSfx(start, 8.9, "warn");
  queueSfx(start, 12.1, "slam");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s35-k">${ICONS.alert}<span data-var-text="${k}">BÊN TRONG FILE CÀI ĐẶT TRÔI NỔI CHỨA GÌ?</span></div>
      <div class="cm-date-pill" id="s35-d">CẢNH BÁO AN NINH MẠNG</div>
    </div>

    <div class="cm-card" id="s35-stage" data-layout-allow-overlap style="position:absolute;left:110px;top:148px;width:1700px;height:735px;padding:30px;box-shadow:14px 14px 0 #E85A1F;">
      <svg viewBox="0 0 1640 675" width="1640" height="675" data-layout-allow-overlap>
        <!-- Left Executable Package under X-Ray -->
        <g id="s35-file" data-layout-allow-overlap>
          <rect x="60" y="70" width="520" height="535" rx="30" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="6"/>
          <path d="M 180 140 H 390 L 450 200 V 390 H 180 Z" fill="#161618" stroke="#F5C518" stroke-width="6" stroke-linejoin="round"/>
          <text x="315" y="290" text-anchor="middle" fill="#F5C518" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="38">GTA6_PC.EXE</text>
          <text x="315" y="485" text-anchor="middle" fill="#E85A1F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="30">SOI X-RAY LÕI TỆP TIN</text>
          <text x="315" y="535" text-anchor="middle" fill="#E4DCC4" font-family="'Be Vietnam Pro', sans-serif" font-weight="700" font-size="22">Chứa bẫy nguy hiểm ẩn bên trong</text>
        </g>

        <!-- Animated X-Ray Scanner Beam across file -->
        <rect id="s35-beam" x="80" y="130" width="480" height="16" rx="8" fill="#1F8A4C" data-layout-allow-overlap/>

        <!-- 3 Malware Hazard Bars on Right (NO .co/.cc/.to/.net!) -->
        <g id="s35-h1" data-layout-allow-overlap>
          <rect x="650" y="75" width="930" height="150" rx="26" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
          <text x="695" y="162" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="36" data-var-text="${t1}">1. VIRUS PHÁ HOẠI HỆ THỐNG</text>
        </g>

        <g id="s35-h2" data-layout-allow-overlap>
          <rect x="650" y="262" width="930" height="150" rx="26" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <text x="695" y="349" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="36" data-var-text="${t2}">2. MÃ ĐỘC ĐÀO BITCOIN NGẦM</text>
        </g>

        <g id="s35-h3" data-layout-allow-overlap>
          <rect x="650" y="449" width="930" height="150" rx="26" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
          <text x="695" y="536" fill="#0F0F0F" font-family="'Be Vietnam Pro', sans-serif" font-weight="900" font-size="36" data-var-text="${t3}">3. CHIẾM QUYỀN KIỂM SOÁT MÁY</text>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card dark" id="s35-btm" style="max-width:1280px;padding:18px 40px;display:flex;align-items:center;gap:18px;box-shadow:10px 10px 0 #136636;">
        ${ICONS.shield}
        <span style="font-size:29px;font-weight:900;color:#F5C518;" data-var-text="${btm}">✕ KHÔNG TẢI &amp; CHẠY • BẢO VỆ NGÂN HÀNG &amp; VÍ ĐIỆN TỬ</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s35-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s35-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s35-stage', 0.25, { scale: 0.96 }, { scale: 1 }, 0.42);
    popIn('#s35-file', 1.20, { x: -24 }, { x: 0 }, 0.45);
    tl.fromTo(q('#s35-beam'), { y: 0, autoAlpha: 1 }, { y: 290, duration: 2.2, repeat: 2, yoyo: true, ease: 'sine.inOut' }, 3.15);
    popIn('#s35-h1', 5.15, { x: 35, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
    popIn('#s35-h2', 6.20, { x: 35, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
    popIn('#s35-h3', 8.90, { x: 35, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
    popIn('#s35-btm', 12.10, { y: 22, scale: 0.94 }, { y: 0, scale: 1 }, 0.48, 'back.out(1.4)');
  `;
  return wrapScene(num, "Soi X-Ray 3 Mối Nguy Mã Độc Tuyệt Đối Không Chạy", dur, bodyHtml, js);
}

// #36 (09:04.26 – 09:25.26 | 100% Full Motion | #34 chat-debate-thread — Ad-lib B2a)
function scene36() {
  const num = 36, start = 544.26, dur = 21.0;
  const k = regVar("s36_k", "Cảnh 36 — Nhãn câu hỏi cộng đồng", "CÒN ANH EM NGHĨ SAO VỀ CUỘC ĐUA NÀY?");
  const q1 = regVar("s36_q1", "Cảnh 36 — Câu hỏi 1", "ANYPS5 + BẢN PORT 25 FPS CÓ ÉP ĐƯỢC ROCKSTAR CÔNG BỐ PC ĐẦU NĂM 2027 KHÔNG?");
  const q2 = regVar("s36_q2", "Cảnh 36 — Câu hỏi 2", "CÓ ANH EM NÀO DÁM CHƠI THỬ NHỮNG BẢN SHARE TRÊN MẠNG SAU NÀY KHÔNG?");
  const cta = regVar("s36_cta", "Cảnh 36 — Lời mời comment", "ĐỂ LẠI Ý KIẾN CỦA BẠN DƯỚI PHẦN COMMENT NHÉ ↓");

  queueSfx(start, 0.1, "whoosh");
  queueSfx(start, 1.4, "pop");
  queueSfx(start, 10.55, "pop");
  queueSfx(start, 17.55, "ding");

  const bodyHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker dark" id="s36-k">${ICONS.chat}<span data-var-text="${k}">CÒN ANH EM NGHĨ SAO VỀ CUỘC ĐUA NÀY?</span></div>
      <div class="cm-date-pill" id="s36-d">THẢO LUẬN CỘNG ĐỒNG</div>
    </div>

    <div class="cm-card yellow" id="s36-b1" data-layout-allow-overlap style="position:absolute;left:110px;top:178px;width:1180px;padding:38px 46px;border-radius:30px;box-shadow:12px 12px 0 #0F0F0F;">
      <div style="font-size:20px;font-weight:900;color:#B83B0B;">CÂU HỎI THẢO LUẬN #1</div>
      <div style="font-size:38px;font-weight:900;line-height:1.22;margin-top:12px;" data-var-text="${q1}">ANYPS5 + BẢN PORT 25 FPS CÓ ÉP ĐƯỢC ROCKSTAR CÔNG BỐ PC ĐẦU NĂM 2027 KHÔNG?</div>
    </div>

    <div class="cm-card pink" id="s36-b2" data-layout-allow-overlap style="position:absolute;right:110px;top:510px;width:1180px;padding:38px 46px;border-radius:30px;box-shadow:12px 12px 0 #0F0F0F;">
      <div style="font-size:20px;font-weight:900;">CÂU HỎI THẢO LUẬN #2</div>
      <div style="font-size:38px;font-weight:900;line-height:1.22;margin-top:12px;" data-var-text="${q2}">CÓ ANH EM NÀO DÁM CHƠI THỬ NHỮNG BẢN SHARE TRÊN MẠNG SAU NÀY KHÔNG?</div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card green" id="s36-cta" style="flex:1;max-width:1180px;padding:22px 36px;text-align:center;border-radius:999px;box-shadow:10px 10px 0 #E85A1F;">
        <span style="font-size:32px;font-weight:900;color:#F5C518;" data-var-text="${cta}">ĐỂ LẠI Ý KIẾN CỦA BẠN DƯỚI PHẦN COMMENT NHÉ ↓</span>
      </div>
    </div>
  `;

  const js = `
    popIn('#s36-k', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s36-d', 0.14, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s36-b1', 1.40, { x: -40, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    popIn('#s36-b2', 10.55, { x: 40, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
    popIn('#s36-cta', 17.55, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  `;
  return wrapScene(num, "Bong Bóng Câu Hỏi Thảo Luận (Ad-lib B2a)", dur, bodyHtml, js);
}

// #37 (09:25.26 – 09:32.62 | 100% Full Motion | #4 Closing Plate on #136636 — Ad-lib B2b)
function scene37() {
  const num = 37, start = 565.26, dur = 7.36;
  const k = regVar("s37_k", "Cảnh 37 — Lời cảm ơn", "CẢM ƠN TẤT CẢ CÁC BẠN ĐÃ XEM ĐẾN GIÂY PHÚT NÀY!");
  const sub = regVar("s37_sub", "Cảnh 37 — Nút đăng ký", "ĐĂNG KÝ KÊNH");
  const yr = regVar("s37_yr", "Cảnh 37 — Hẹn gặp lại", "TẠM BIỆT & HẸN GẶP LẠI Ở NHỮNG VIDEO LẦN SAU!");

  queueSfx(start, 0.25, "ding");
  queueSfx(start, 2.5, "sparkle");
  queueSfx(start, 4.4, "pop");

  const bodyHtml = `
    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:42px;padding:80px;" data-layout-allow-overlap>
      <div id="s37-thanks" style="font-size:64px;font-weight:900;color:#EFE9D9;text-align:center;line-height:1.18;max-width:1520px;" data-var-text="${k}">CẢM ƠN TẤT CẢ CÁC BẠN ĐÃ XEM ĐẾN GIÂY PHÚT NÀY!</div>

      <div id="s37-cta" class="cm-card yellow" style="padding:28px 68px;border-radius:999px;border:5px solid #0F0F0F;box-shadow:12px 12px 0 #0F0F0F;display:inline-flex;align-items:center;gap:22px;">
        <svg viewBox="0 0 40 40" width="46" height="46"><circle cx="20" cy="20" r="18" fill="#DC2626" stroke="#0F0F0F" stroke-width="3"/><polygon points="16,12 29,20 16,28" fill="#FFFFFF"/></svg>
        <span style="font-size:44px;font-weight:900;color:#0F0F0F;" data-var-text="${sub}">ĐĂNG KÝ KÊNH</span>
      </div>

      <div id="s37-end" style="padding:16px 40px;border-radius:18px;border:4px solid #EFE9D9;color:#EFE9D9;font-size:32px;font-weight:900;text-align:center;" data-var-text="${yr}">TẠM BIỆT &amp; HẸN GẶP LẠI Ở NHỮNG VIDEO LẦN SAU!</div>
    </div>

    <div class="cm-card pink" id="s37-tag" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;top:96px;padding:16px 32px;border-radius:18px;box-shadow:8px 8px 0 #0F0F0F;font-size:26px;font-weight:900;">
      27/11/2026
    </div>
  `;

  const js = `
    popIn('#s37-thanks', 0.18, { y: 20 }, { y: 0 }, 0.45, 'power3.out');
    popIn('#s37-cta', 2.45, { scale: 0.84 }, { scale: 1 }, 0.48, 'back.out(1.7)');
    popIn('#s37-tag', 3.90, { scale: 1.25, rotation: -12 }, { scale: 1, rotation: -6 }, 0.40);
    popIn('#s37-end', 4.40, { y: 16 }, { y: 0 }, 0.45);
  `;
  return wrapScene(num, "Closing Plate — Cảm Ơn & Đăng Ký Kênh", dur, bodyHtml, js, "", "cm-outro");
}

// =========================================================================
// ASSEMBLY & VALIDATION
// =========================================================================
const SCENE_BUILDERS = [
  scene01, scene02, scene03, scene04, scene05, scene06, scene07, scene08, scene09,
  scene10, scene11, scene12, scene13, scene14, scene15, scene16, scene17, scene18,
  scene19, scene20, scene21, scene22, scene23,
  scene24, scene25, scene26, scene27, scene28, scene29, scene30, scene31,
  scene32, scene33, scene34, scene35, scene36, scene37,
];

const TIMELINE_META = [
  [1, 0.0, 7.6, "01 — Lướt Facebook Gặp Clip 4K 120 FPS"],
  [2, 7.6, 22.0, "02 — Reddit r/FitGirlRepack & Claude 5.5"],
  [3, 22.0, 34.26, "03 — Cách A: Soi Terminal & Thông Số 4K"],
  [4, 34.26, 48.56, "04 — Bóc Phốt Fake 100% Về 0 Điểm"],
  [5, 48.56, 66.82, "05 — PS5 Qua Capture Card + DLSS Frame Gen"],
  [6, 66.82, 78.64, "06 — Log AI Giả & Chỉ Số FPS Lặp Lại"],
  [7, 78.64, 99.8, "07 — Cú Twist: Bản Port AI Chạy Thật Trên PC"],
  [8, 99.8, 122.94, "08 — Mục Lục 3 Trục (Ad-lib B1a)"],
  [9, 122.94, 133.28, "09 — Tổng Hợp Nhiều Nguồn (Ad-lib B1b)"],
  [10, 133.28, 145.54, "10 — Ch.2: Đồ Thị Tiến Triển Trong 8 Ngày"],
  [11, 145.54, 165.2, "11 — Cyberleek & Project Leonida (Dev 15 Tuổi)"],
  [12, 165.2, 174.32, "12 — Sơ Đồ Top 3 Mũi Nhọn Mới"],
  [13, 174.32, 189.28, "13 — Hạng 1: Dự Án Mã Nguồn Mở VIctory"],
  [14, 189.28, 209.4, "14 — CGBJ Build Gameplay 30 → 19-23 → 10 FPS"],
  [15, 209.4, 216.2, "15 — Cột Mốc Kỷ Lục CGBJ Dù Bị Xóa GitHub"],
  [16, 216.2, 247.56, "16 — Hạng 2: Belobug Port & Bước Nhảy 12GB VRAM"],
  [17, 247.56, 270.0, "17 — Hạng 3: Băng Tải AnyPS5 + KytyPS5"],
  [18, 270.0, 286.76, "18 — GTA 5 / Astro Bot Test & Kháng DMCA"],
  [19, 286.76, 305.88, "19 — Ch.3: Càn Quét DMCA > 3.000 Repo GitHub"],
  [20, 305.88, 321.16, "20 — CGBJ Bay Màu Lỗi 404 Sau Vài Phút"],
  [21, 321.16, 331.88, "21 — Hàng Ngàn Bản Fork & Nhóm Kín Ngầm"],
  [22, 331.88, 354.44, "22 — 27/11/2026: Tweet 'Happy GTA VImas!'"],
  [23, 354.44, 364.7, "23 — Làn Sóng Phản Ứng & Cuống Cuồng Xóa Bài"],
  [24, 364.7, 373.72, "24 — Ch.4: Tranh Cãi Chia Đôi Cộng Đồng"],
  [25, 373.72, 386.2, "25 — Chiến Thuật Thu Tiền Hai Lần Take-Two"],
  [26, 386.2, 398.52, "26 — Xbox One Cloud Gaming vs PC Khóa Cửa"],
  [27, 398.52, 416.48, "27 — Con Dao AI Phá Vỡ Độc Quyền Console"],
  [28, 416.48, 435.76, "28 — Phản Đối #1: Đừng Tự Phá Siêu Phẩm 99/100"],
  [29, 435.76, 447.04, "29 — Phản Đối #2: GTA 6 Online & FiveM 2027"],
  [30, 447.04, 465.0, "30 — Phản Đối #3: $3,79 Tỷ & >32,5 Triệu Bản"],
  [31, 465.0, 473.48, "31 — Mua Bản Chính Chủ 60-120 FPS Hoàn Hảo"],
  [32, 473.48, 486.06, "32 — Ch.5: 27/11 Chưa Công Bố Ngày PC"],
  [33, 486.06, 507.26, "33 — Trục 2027: Quý 1 vs 6-12 Tháng Sau Console"],
  [34, 507.26, 524.0, "34 — Cảnh Báo Game Thủ PC Việt Nam Link Giả"],
  [35, 524.0, 544.26, "35 — Soi X-Ray 3 Mối Nguy Mã Độc Tuyệt Đối Tránh"],
  [36, 544.26, 565.26, "36 — Câu Hỏi Thảo Luận Cộng Đồng (Ad-lib B2a)"],
  [37, 565.26, 572.62, "37 — Closing Plate Cảm Ơn & Đăng Ký (Ad-lib B2b)"],
];

if (SCENE_BUILDERS.length !== 37 || TIMELINE_META.length !== 37) {
  throw new Error(`Expected 37 scenes, got builders=${SCENE_BUILDERS.length}, meta=${TIMELINE_META.length}`);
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
<title>Thực Hư Clip GTA 6 PC 4K 120 FPS Bằng AI &amp; Update Tình Hình GTA 6 Lên PC — Documentary (1920x1080 @ 60fps)</title>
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
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voiceover Master (Giữ nguyên 100%)" data-start="0.00" data-duration="572.62" data-track-index="1" data-volume="1.00"></audio>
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

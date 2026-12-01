import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/iphone-4-documentary");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const TIMELINE_JSON = "D:/cache/iphone-4-doc-phase2/timeline_master.json";

fs.mkdirSync(COMP_DIR, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
if (!fs.existsSync(VOICE_PATH)) {
  throw new Error(`Missing voice master: ${VOICE_PATH}`);
}

const TL_DATA = JSON.parse(fs.readFileSync(TIMELINE_JSON, "utf-8"));
const TOTAL_DUR = 575.91;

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
  if (!fs.existsSync(f)) throw new Error(`Missing SFX "${key}": ${f}`);
}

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
  if (start + spec.dur > TOTAL_DUR - 0.05) return;
  RAW_SFX_EVENTS.push({ start, dur: spec.dur, vol: spec.vol, file: spec.file, label: spec.label });
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Inline SVG Icons & Flags (ZERO emojis!)
const FLAGS = {
  VN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Cờ Việt Nam"><rect width="60" height="40" rx="5" fill="#DA251D" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="30,8 33.8,19.4 45.8,19.4 36.1,26.4 39.8,37.8 30,30.8 20.2,37.8 23.9,26.4 14.2,19.4 26.2,19.4" fill="#F5C518" stroke="#0F0F0F" stroke-width="1"/></svg>`,
  US: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Cờ Mỹ"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><g fill="#B91C1C"><rect y="2" width="60" height="3.2"/><rect y="8.4" width="60" height="3.2"/><rect y="14.8" width="60" height="3.2"/><rect y="21.2" width="60" height="3.2"/><rect y="27.6" width="60" height="3.2"/><rect y="34" width="60" height="3.2"/></g><rect width="27" height="21.5" rx="3" fill="#1E3A8A" stroke="#0F0F0F" stroke-width="2"/></svg>`,
};

const ICONS = {
  alert: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 30,28 2,28" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="11" x2="16" y2="19" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="#0F0F0F"/></svg>`,
  check: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><path d="M10 16.5 L14.2 20.5 L22 12" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  broken: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.6"/><path d="M11 11 L21 21 M21 11 L11 21" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`,
  cpu: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="7" y="7" width="18" height="18" rx="3" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11.5" y="11.5" width="9" height="9" rx="1.5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><path d="M11 3 V7 M16 3 V7 M21 3 V7 M11 25 V29 M16 25 V29 M21 25 V29 M3 11 H7 M3 16 H7 M3 21 H7 M25 11 H29 M25 16 H29 M25 21 H29" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  camera: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="8" width="26" height="18" rx="4" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="17" r="5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.4"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#0F0F0F"/></svg>`,
  dollar: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="13" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.8"/><path d="M16 7 V25 M20 11.5 C20 9.5 18 8.5 16 8.5 C13.5 8.5 12 9.8 12 11.5 C12 15.5 20.5 14.5 20.5 19.5 C20.5 21.5 18.5 23 16 23 C13 23 11.5 21.5 11.5 19.5" fill="none" stroke="#0F0F0F" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  doc: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M7 3 H20 L26 9 V29 H7 Z" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/><path d="M19 3 V10 H26" fill="none" stroke="#0F0F0F" stroke-width="2.4"/><line x1="11" y1="15" x2="22" y2="15" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/><line x1="11" y1="21" x2="19" y2="21" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  phone: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="9" y="3" width="14" height="26" rx="3" fill="#181818" stroke="#0F0F0F" stroke-width="2.5"/><rect x="11.5" y="6.5" width="9" height="17" rx="1" fill="#6EC1E4"/><circle cx="16" cy="26" r="1.4" fill="#EFE9D9"/></svg>`,
  rocket: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 C21 8 22 16 20 23 L12 23 C10 16 11 8 16 3 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="12" r="2.5" fill="#E85A1F" stroke="#0F0F0F" stroke-width="1.8"/><path d="M12 19 L7 24 L12 23 M20 19 L25 24 L20 23" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  signal: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="4" y="21" width="4" height="7" rx="1.5" fill="#B83B0B"/><rect x="10" y="17" width="4" height="11" rx="1.5" fill="#E85A1F"/><rect x="16" y="13" width="4" height="15" rx="1.5" fill="#D5CDB8"/><rect x="22" y="8" width="4" height="20" rx="1.5" fill="#D5CDB8"/></svg>`,
  shield: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 L27 7 V15 C27 22.5 22 27.5 16 29.5 C10 27.5 5 22.5 5 15 V7 Z" fill="#136636" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 16 L14.5 19.5 L21.5 12" fill="none" stroke="#EFE9D9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

const FONT_CSS_RAW = fs.readFileSync(path.join(ROOT, "assets/fonts/fonts-root.css"), "utf-8");
const ROOT_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('assets/fonts/");
const SUBCOMP_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('../assets/fonts/");

const BASE_CSS = `
${SUBCOMP_FONTS_CSS}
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
    font-family: 'JetBrains Mono', monospace;
    font-size: 21px;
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
  .cm-wayb-win video { width: 100%; height: 100%; object-fit: cover; display: block; }

  .cm-card {
    background: #FBF7EC;
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 20px;
    padding: 16px 24px;
    box-shadow: 7px 7px 0 #0F0F0F;
    line-height: 1.2;
  }
  .cm-card.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-card.orange { background: #E85A1F; color: #0F0F0F; }
  .cm-card.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-card.green { background: #136636; color: #EFE9D9; }
  .cm-card.dark { background: #161618; color: #EFE9D9; }
  .cm-sub { font-size: 18px; font-weight: 700; line-height: 1.24; color: #262626; }
  .cm-card.green .cm-sub, .cm-card.dark .cm-sub { color: #E4DCC4; }
  .cm-card.pink .cm-sub, .cm-card.orange .cm-sub, .cm-card.yellow .cm-sub { color: #0F0F0F; }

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
  .cm-flag { display: inline-block; vertical-align: middle; flex-shrink: 0; }
  .cm-raw-sub {
    position: absolute;
    left: 140px;
    right: 140px;
    bottom: 34px;
    background: #0F0F0F;
    color: #EFE9D9;
    border: 4px solid #F5C518;
    border-radius: 18px;
    padding: 14px 24px;
    display: flex;
    align-items: center;
    gap: 18px;
    box-shadow: 8px 8px 0 #E85A1F;
    z-index: 10;
  }
  .cm-raw-speaker {
    background: #F5C518;
    color: #0F0F0F;
    font-size: 18px;
    font-weight: 900;
    padding: 6px 14px;
    border-radius: 10px;
    white-space: nowrap;
    flex-shrink: 0;
  }
  .cm-raw-line {
    font-size: 27px;
    font-weight: 800;
    line-height: 1.24;
    color: #EFE9D9;
  }
`;

function wrapSceneHtml({ numStr, title, dur, bodyHtml, extraCss = "", scriptInner = "" }) {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>${esc(title)}</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${BASE_CSS}
${extraCss}
</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1920" data-height="1080" data-fps="60" data-duration="${dur.toFixed(3)}">
  ${bodyHtml}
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
    if (t <= 0.20) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };
  ${scriptInner}
  tl.set(scope, { opacity: 1 }, ${dur.toFixed(3)});
  window.__timelines["scene-${numStr}"] = tl;
})();
</script>
</template>
</body>
</html>`;
}

// Lookup shot object by 2-digit string
const SHOT_MAP = Object.fromEntries(TL_DATA.shots.map((s) => [s.shot, s]));

// --- Builder 1: Reusable Cách B B-Roll Scene ---
function buildBrollScene(cfg) {
  const sh = SHOT_MAP[cfg.shot];
  const st = sh.voice_in;
  const dur = sh.dur;
  const n = cfg.shot;

  queueSfx(st, 0.06, "whoosh");
  const kVar = regVar(`s${n}_kicker`, `Cảnh ${n} — Tiêu đề`, cfg.kicker);
  const dVar = regVar(`s${n}_date`, `Cảnh ${n} — Mốc thời gian`, cfg.date);

  const cardsHtml = cfg.cards.map((c, idx) => {
    const tVar = regVar(`s${n}_bc_t${idx + 1}`, `Cảnh ${n} — Thẻ ${idx + 1}`, c.title);
    const sHtml = c.sub
      ? `<div class="cm-sub" style="margin-top:4px;font-size:18px;" data-var-text="${regVar(`s${n}_bc_s${idx + 1}`, `Cảnh ${n} — Phụ đề ${idx + 1}`, c.sub)}">${esc(c.sub)}</div>`
      : "";
    queueSfx(st, c.t, c.sfx || "pop");
    return `<div class="cm-card ${c.cls || "yellow"}" id="s${n}-bc-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="flex:1;max-width:860px;padding:14px 22px;display:flex;align-items:center;gap:14px;">
      ${c.icon || ""}
      <div style="min-width:0;">
        <div style="font-size:24px;font-weight:900;line-height:1.18;" data-var-text="${tVar}">${esc(c.title)}</div>
        ${sHtml}
      </div>
    </div>`;
  }).join("");

  let floatHtml = "";
  let floatJs = "";
  if (cfg.floatBadge) {
    const fb = cfg.floatBadge;
    const fVar = regVar(`s${n}_fb`, `Cảnh ${n} — Nhãn nổi`, fb.text);
    queueSfx(st, fb.t, fb.sfx || "notify");
    floatHtml = `<div class="cm-float-badge" id="s${n}-fb" data-layout-allow-overlap data-layout-allow-occlusion style="${fb.style}">${fb.icon || ""}<span data-var-text="${fVar}">${esc(fb.text)}</span></div>`;
    floatJs = `popIn('#s${n}-fb', ${fb.t.toFixed(2)}, { x: 24, scale: 0.9 }, { x: 0, scale: 1 }, 0.36);`;
  }

  let customJs = "";
  if (cfg.shot === "33") {
    // Signal bars 5 -> 1 drop animation at t=5.0s
    floatHtml += `
    <div id="s33-sigbox" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:84px;top:128px;background:#FBF7EC;border:4px solid #0F0F0F;border-radius:18px;padding:14px 18px;box-shadow:6px 6px 0 #E85A1F;z-index:9;display:flex;align-items:center;gap:14px;">
      <svg viewBox="0 0 88 52" width="88" height="52">
        <rect x="4" y="38" width="12" height="12" rx="3" fill="#B83B0B" stroke="#0F0F0F" stroke-width="2"/>
        <rect id="s33-b2" x="21" y="30" width="12" height="20" rx="3" fill="#136636" stroke="#0F0F0F" stroke-width="2"/>
        <rect id="s33-b3" x="38" y="22" width="12" height="28" rx="3" fill="#136636" stroke="#0F0F0F" stroke-width="2"/>
        <rect id="s33-b4" x="55" y="13" width="12" height="37" rx="3" fill="#136636" stroke="#0F0F0F" stroke-width="2"/>
        <rect id="s33-b5" x="72" y="4" width="12" height="46" rx="3" fill="#136636" stroke="#0F0F0F" stroke-width="2"/>
      </svg>
      <div style="font-size:20px;font-weight:900;color:#0F0F0F;">5 → 1 VẠCH</div>
    </div>`;
    customJs = `
      popIn('#s33-sigbox', 0.40, { scale: 0.9 }, { scale: 1 }, 0.35);
      tl.to(qa('#s33-b5, #s33-b4, #s33-b3, #s33-b2'), { opacity: 0.18, duration: 0.35, stagger: 0.14 }, 4.80);
    `;
  }

  const cardJs = cfg.cards.map((c, idx) =>
    `popIn('#s${n}-bc-${idx}', ${c.t.toFixed(2)}, { y: 24 }, { y: 0 }, 0.38, 'power3.out');`
  ).join("\n  ");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker ${cfg.kickerCls || "yellow"}" id="s${n}-kicker" data-layout-allow-overlap data-layout-allow-occlusion>
        ${cfg.kickerIcon || ""}
        <span data-var-text="${kVar}">${esc(cfg.kicker)}</span>
      </div>
      <div class="cm-date-pill" id="s${n}-date" data-layout-allow-overlap data-layout-allow-occlusion>
        <span data-var-text="${dVar}">${esc(cfg.date)}</span>
      </div>
    </div>
    <div class="cm-wayb-win ${cfg.shadowCls || ""}" id="s${n}-win" data-layout-allow-overlap style="left:180px;top:102px;width:1560px;height:878px;">
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    ${floatHtml}
    <div class="cm-lower-banner" id="s${n}-lower" data-layout-allow-overlap data-layout-allow-occlusion>
      ${cardsHtml}
    </div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.96 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);
  popIn('#s${n}-kicker', 0.06, { y: -12, scale: 0.96 }, { y: 0, scale: 1 }, 0.34, 'power2.out');
  popIn('#s${n}-date', 0.14, { y: -12, scale: 0.96 }, { y: 0, scale: 1 }, 0.34, 'power2.out');
  ${floatJs}
  ${cardJs}
  ${customJs}`;

  return wrapSceneHtml({ numStr: n, title: cfg.kicker, dur, bodyHtml, scriptInner });
}

// --- Builder 2: 5 Raw Archival Scenes WITH ORIGINAL AUDIO + VI SUBTITLE ---
function buildRawArchivalScene(shotId, speakerName) {
  const sh = SHOT_MAP[shotId];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh");

  const tVar = regVar(`s${shotId}_tag`, `Raw ${shotId} — Nhãn sự kiện`, sh.tag);
  const sVar = regVar(`s${shotId}_spk`, `Raw ${shotId} — Diễn giả`, speakerName);
  const vVar = regVar(`s${shotId}_vi`, `Raw ${shotId} — Phụ đề tiếng Việt`, sh.vi);

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker orange" id="s${shotId}-tag" data-layout-allow-overlap data-layout-allow-occlusion>
        <svg viewBox="0 0 28 28" width="22" height="22"><circle cx="14" cy="14" r="10" fill="#0F0F0F"/><polygon points="11,9 21,14 11,19" fill="#F5C518"/></svg>
        <span data-var-text="${tVar}">${esc(sh.tag)}</span>
      </div>
      <div class="cm-date-pill" id="s${shotId}-spk" data-layout-allow-overlap data-layout-allow-occlusion>
        <svg viewBox="0 0 28 24" width="24" height="20"><rect x="2" y="10" width="4" height="10" rx="2" fill="#F5C518"/><rect x="10" y="4" width="4" height="16" rx="2" fill="#E85A1F"/><rect x="18" y="7" width="4" height="13" rx="2" fill="#1F8A4C"/></svg>
        <span data-var-text="${sVar}">${esc(speakerName)}</span>
      </div>
    </div>
    <div class="cm-wayb-win shadow-green" id="s${shotId}-win" data-layout-allow-overlap style="left:160px;top:98px;width:1600px;height:880px;">
      <video id="vid_raw_${shotId}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${shotId}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <div class="cm-raw-sub" id="s${shotId}-sub" data-layout-allow-overlap data-layout-allow-occlusion>
      <span class="cm-raw-speaker">${esc(speakerName)}</span>
      <span class="cm-raw-line" data-var-text="${vVar}">${esc(sh.vi)}</span>
    </div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s${shotId}-win'), { scale: 0.96 }, { scale: 1, duration: 0.35, ease: 'power3.out' }, 0);
  popIn('#s${shotId}-tag', 0.04, { y: -10 }, { y: 0 }, 0.30);
  popIn('#s${shotId}-spk', 0.08, { y: -10 }, { y: 0 }, 0.30);
  popIn('#s${shotId}-sub', 0.14, { y: 18 }, { y: 0 }, 0.35, 'power2.out');`;

  return wrapSceneHtml({ numStr: shotId, title: sh.note, dur, bodyHtml, scriptInner });
}

// --- Custom Illustrated Scenes ---
function buildScene03() {
  const sh = SHOT_MAP["03"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 0.85, "pop");
  queueSfx(st, 1.85, "pop");
  queueSfx(st, 2.95, "ping");
  queueSfx(st, 5.80, "ding");

  const vC = regVar("s03_center", "Cảnh 03 — Tâm iPhone 4", "iPHONE 4");
  const vCs = regVar("s03_sub", "Cảnh 03 — Năm cột mốc", "CỘT MỐC 2010");
  const v1 = regVar("s03_n1", "Cảnh 03 — Instagram", "KHAI SINH INSTAGRAM");
  const v2 = regVar("s03_n2", "Cảnh 03 — FaceTime", "FACETIME VIDEO WI-FI");
  const v3 = regVar("s03_n3", "Cảnh 03 — Selfie", "TRÀO LƯU SELFIE");
  const v4 = regVar("s03_n4", "Cảnh 03 — Di sản 16 năm", "KHUNG PHẲNG • 16 NĂM");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <svg id="s03-cables" viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <path id="s03-p1" d="M820 460 C660 430 600 320 510 290" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-dasharray="16 12"/>
      <path id="s03-p2" d="M1100 460 C1260 430 1320 320 1410 290" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-dasharray="16 12"/>
      <path id="s03-p3" d="M820 640 C660 670 600 760 510 790" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-dasharray="16 12"/>
      <path id="s03-p4" d="M1100 640 C1260 670 1320 760 1410 790" fill="none" stroke="#0F0F0F" stroke-width="7" stroke-dasharray="16 12"/>
    </svg>
    <!-- Center Vector iPhone 4 -->
    <div id="s03-phone" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:812px;top:240px;width:296px;height:598px;z-index:5;">
      <svg viewBox="0 0 296 598" width="296" height="598">
        <rect x="14" y="14" width="272" height="574" rx="46" fill="#E85A1F"/>
        <rect x="4" y="4" width="272" height="574" rx="46" fill="#181818" stroke="#0F0F0F" stroke-width="7"/>
        <rect x="110" y="34" width="60" height="9" rx="4.5" fill="#666"/>
        <circle cx="80" cy="38" r="6" fill="#4CA3FF"/>
        <rect x="24" y="72" width="232" height="414" rx="8" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="140" cy="532" r="24" fill="#0F0F0F" stroke="#777" stroke-width="3"/>
        <rect x="131" y="523" width="18" height="18" rx="4" fill="none" stroke="#CCC" stroke-width="2.5"/>
      </svg>
      <div style="position:absolute;left:28px;right:40px;top:220px;text-align:center;color:#EFE9D9;font-size:36px;font-weight:900;line-height:1.18;" data-var-text="${vC}">iPHONE 4</div>
      <div style="position:absolute;left:28px;right:40px;top:270px;text-align:center;color:#F5C518;font-size:26px;font-weight:900;line-height:1.18;" data-var-text="${vCs}">CỘT MỐC 2010</div>
    </div>
    <!-- 4 Rich Illustrated Satellite Cards -->
    <div class="cm-card" id="s03-c1" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:96px;top:148px;width:490px;height:240px;display:flex;align-items:center;gap:22px;box-shadow:10px 10px 0 #F06CA8;z-index:6;">
      <svg viewBox="0 0 110 110" width="106" height="106" style="flex-shrink:0;">
        <rect x="6" y="6" width="98" height="96" rx="22" fill="#F3E5C8" stroke="#0F0F0F" stroke-width="5"/>
        <rect x="6" y="6" width="98" height="34" rx="16" fill="#6E4427" stroke="#0F0F0F" stroke-width="5"/>
        <rect x="18" y="11" width="7" height="24" fill="#E85A1F"/><rect x="27" y="11" width="7" height="24" fill="#F5C518"/><rect x="36" y="11" width="7" height="24" fill="#1F8A4C"/>
        <circle cx="55" cy="64" r="24" fill="#222" stroke="#0F0F0F" stroke-width="4.5"/>
        <circle cx="55" cy="64" r="12" fill="#5FA8D3"/>
        <circle cx="84" cy="22" r="7" fill="#181818"/>
      </svg>
      <div>
        <div style="font-size:28px;font-weight:900;" data-var-text="${v1}">KHAI SINH INSTAGRAM</div>
        <div class="cm-sub" style="margin-top:6px;">App chia sẻ ảnh vuông 2010</div>
      </div>
    </div>
    <div class="cm-card yellow" id="s03-c2" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;top:148px;width:490px;height:240px;display:flex;align-items:center;gap:22px;z-index:6;">
      <svg viewBox="0 0 120 96" width="114" height="92" style="flex-shrink:0;">
        <rect x="4" y="8" width="84" height="78" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
        <circle cx="36" cy="36" r="12" fill="#EFE9D9"/><path d="M16 70 C16 54 56 54 56 70" fill="#EFE9D9"/>
        <rect x="54" y="44" width="26" height="32" rx="6" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3.5"/>
        <polygon points="88,28 114,16 114,76 88,64" fill="#136636" stroke="#0F0F0F" stroke-width="4.5" stroke-linejoin="round"/>
      </svg>
      <div>
        <div style="font-size:28px;font-weight:900;" data-var-text="${v2}">FACETIME VIDEO WI-FI</div>
        <div class="cm-sub" style="margin-top:6px;">Gọi hình trực tiếp chỉ 1 chạm</div>
      </div>
    </div>
    <div class="cm-card pink" id="s03-c3" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:96px;bottom:132px;width:490px;height:240px;display:flex;align-items:center;gap:22px;z-index:6;">
      <svg viewBox="0 0 100 120" width="96" height="114" style="flex-shrink:0;">
        <rect x="8" y="10" width="70" height="102" rx="14" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="5"/>
        <circle cx="43" cy="22" r="4" fill="#0F0F0F"/>
        <circle cx="43" cy="52" r="14" fill="#E85A1F"/>
        <path d="M22 92 C22 72 64 72 64 92" fill="#0F0F0F"/>
        <polygon points="80,6 85,18 97,23 85,28 80,40 75,28 63,23 75,18" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
      </svg>
      <div>
        <div style="font-size:28px;font-weight:900;" data-var-text="${v3}">TRÀO LƯU SELFIE</div>
        <div class="cm-sub" style="margin-top:6px;">Camera trước định hình văn hóa</div>
      </div>
    </div>
    <div class="cm-card dark" id="s03-c4" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;bottom:132px;width:490px;height:240px;display:flex;align-items:center;gap:22px;box-shadow:10px 10px 0 #136636;z-index:6;">
      <svg viewBox="0 0 116 110" width="110" height="104" style="flex-shrink:0;">
        <polygon points="16,32 78,12 104,34 42,54" fill="#6EC1E4" stroke="#EFE9D9" stroke-width="3.5"/>
        <polygon points="16,54 78,34 104,56 42,76" fill="#9E9E9E" stroke="#F5C518" stroke-width="4"/>
        <polygon points="16,76 78,56 104,78 42,98" fill="#6EC1E4" stroke="#EFE9D9" stroke-width="3.5"/>
      </svg>
      <div>
        <div style="font-size:28px;font-weight:900;color:#EFE9D9;" data-var-text="${v4}">KHUNG PHẲNG • 16 NĂM</div>
        <div class="cm-sub" style="margin-top:6px;">2 mặt kính chuẩn mực hiện đại</div>
      </div>
    </div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s03-phone'), { scale: 0.85, y: 20 }, { scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.4)' }, 0);
  popIn('#s03-c1', 0.85, { x: -40, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  popIn('#s03-c2', 1.85, { x: 40, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  popIn('#s03-c3', 2.95, { x: -40, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  popIn('#s03-c4', 5.80, { x: 40, scale: 0.9 }, { x: 0, scale: 1 }, 0.42);`;

  return wrapSceneHtml({ numStr: "03", title: "Cột Mốc iPhone 4 (2010)", dur, bodyHtml, scriptInner });
}

function buildScene05() {
  const sh = SHOT_MAP["05"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 1.40, "pop");
  queueSfx(st, 7.20, "notify");
  queueSfx(st, 11.40, "slam");
  queueSfx(st, 17.50, "click");
  queueSfx(st, 22.80, "sparkle");
  queueSfx(st, 26.80, "ping");

  const vK = regVar("s05_kicker", "Cảnh 05 — Nhãn mở đầu", "CHIA SẺ CHÂN THÀNH TRƯỚC KHI VÀO VIDEO");
  const vSrc = regVar("s05_src", "Cảnh 05 — Đa nguồn", "TỔNG HỢP TỪ NHIỀU NGUỒN");
  const vCmt = regVar("s05_cmt", "Cảnh 05 — Bình luận", "CÓ GÌ SAI MỜI BẠN COMMENT BÊN DƯỚI");
  const vNo = regVar("s05_nosp", "Cảnh 05 — Độc lập", "0% NHÀ TÀI TRỢ • ĐỘC LẬP 100%");
  const vShop = regVar("s05_shop", "Cảnh 05 — Voucher Shopee", "YOUTUBE SHOPPING × SHOPEE • VOUCHER ĐỘC QUYỀN");
  const vGo = regVar("s05_go", "Cảnh 05 — Bắt đầu", "CÙNG BẮT ĐẦU VÀO VIDEO NHA!");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker cream" id="s05-kicker" data-layout-allow-overlap data-layout-allow-occlusion>
        ${ICONS.doc}
        <span data-var-text="${vK}">CHIA SẺ CHÂN THÀNH TRƯỚC KHI VÀO VIDEO</span>
      </div>
      <div class="cm-date-pill" id="s05-nosp" data-layout-allow-overlap data-layout-allow-occlusion style="background:#136636;color:#EFE9D9;">
        <svg viewBox="0 0 28 28" width="24" height="24"><circle cx="14" cy="14" r="11" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><line x1="7" y1="21" x2="21" y2="7" stroke="#B83B0B" stroke-width="3.5" stroke-linecap="round"/></svg>
        <span data-var-text="${vNo}">0% NHÀ TÀI TRỢ • ĐỘC LẬP 100%</span>
      </div>
    </div>

    <!-- Left: Interactive YouTube Player Frame playing real Montage Footage -->
    <div class="cm-wayb-win shadow-yellow" id="s05-player" data-layout-allow-overlap style="left:82px;top:128px;width:1100px;height:660px;">
      <video id="vid_wb_05" class="clip" data-layout-allow-overlap src="../assets/broll/shot-05.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
      <div id="s05-prog-track" data-layout-allow-overlap style="position:absolute;left:0;right:0;bottom:0;height:14px;background:#0F0F0F;">
        <div id="s05-prog-fill" data-layout-allow-overlap style="width:0%;height:100%;background:#E85A1F;"></div>
      </div>
    </div>

    <!-- Right Stack: Animated Source Cards -> Live Comment Box -->
    <div class="cm-card yellow" id="s05-doccard" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1232px;top:138px;width:600px;z-index:7;">
      <div style="display:flex;align-items:center;gap:14px;">
        ${ICONS.doc}
        <div style="font-size:25px;font-weight:900;" data-var-text="${vSrc}">TỔNG HỢP TỪ NHIỀU NGUỒN</div>
      </div>
      <div style="margin-top:12px;display:flex;gap:10px;flex-wrap:wrap;">
        <span style="background:#FFFFFF;border:3px solid #0F0F0F;border-radius:10px;padding:4px 12px;font-weight:800;font-size:17px;">Apple Newsroom</span>
        <span style="background:#FFFFFF;border:3px solid #0F0F0F;border-radius:10px;padding:4px 12px;font-weight:800;font-size:17px;">TechCrunch</span>
        <span style="background:#FFFFFF;border:3px solid #0F0F0F;border-radius:10px;padding:4px 12px;font-weight:800;font-size:17px;">Consumer Reports</span>
      </div>
    </div>

    <div class="cm-card" id="s05-cmtcard" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1232px;top:338px;width:600px;z-index:7;">
      <div style="display:flex;align-items:center;gap:16px;">
        <svg viewBox="0 0 48 48" width="48" height="48"><circle cx="24" cy="24" r="22" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3.5"/><circle cx="24" cy="18" r="8" fill="#0F0F0F"/><path d="M10 40 C10 29 38 29 38 40" fill="#0F0F0F"/></svg>
        <div>
          <div style="font-size:24px;font-weight:900;" data-var-text="${vCmt}">CÓ GÌ SAI MỜI BẠN COMMENT BÊN DƯỚI</div>
          <div class="cm-sub" style="margin-top:4px;">Góp ý đính chính ngay tại phần bình luận</div>
        </div>
      </div>
    </div>

    <div class="cm-card green" id="s05-gocard" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1232px;top:548px;width:600px;z-index:7;box-shadow:8px 8px 0 #E85A1F;">
      <div style="display:flex;align-items:center;gap:14px;">
        <svg viewBox="0 0 44 44" width="44" height="44"><rect width="44" height="44" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/><polygon points="16,12 32,22 16,32" fill="#0F0F0F"/></svg>
        <div style="font-size:28px;font-weight:900;color:#EFE9D9;" data-var-text="${vGo}">CÙNG BẮT ĐẦU VÀO VIDEO NHA!</div>
      </div>
    </div>

    <!-- Bottom-left YouTube Shopping x Shopee Voucher Bar + Cursor -->
    <div id="s05-shopbar" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:82px;bottom:48px;width:1100px;background:#E85A1F;color:#0F0F0F;border:5px solid #0F0F0F;border-radius:22px;padding:20px 28px;box-shadow:10px 10px 0 #0F0F0F;display:flex;align-items:center;justify-content:space-between;z-index:8;">
      <div style="display:flex;align-items:center;gap:18px;">
        <svg viewBox="0 0 54 58" width="52" height="56">
          <path d="M16 18 C16 8 38 8 38 18" fill="none" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="4" y="18" width="46" height="36" rx="8" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="27" y="43" text-anchor="middle" fill="#B83B0B" font-size="22" font-weight="900">S</text>
        </svg>
        <div>
          <div style="font-size:27px;font-weight:900;color:#0F0F0F;" data-var-text="${vShop}">YOUTUBE SHOPPING × SHOPEE • VOUCHER ĐỘC QUYỀN</div>
          <div style="font-size:19px;font-weight:800;color:#0F0F0F;margin-top:4px;">Ghim ngay góc dưới màn hình — Ấn vào là đã ủng hộ kênh!</div>
        </div>
      </div>
      <div id="s05-ticket" data-layout-allow-overlap style="background:#F5C518;border:3.5px solid #0F0F0F;border-radius:14px;padding:10px 18px;font-size:21px;font-weight:900;">XEM NGAY</div>
    </div>

    <!-- Animated Pointer Cursor -->
    <svg id="s05-cursor" viewBox="0 0 64 64" width="64" height="64" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1340px;top:760px;z-index:12;">
      <polygon points="8,6 52,28 30,35 23,56" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="4" stroke-linejoin="round"/>
    </svg>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s05-player'), { scale: 0.96 }, { scale: 1, duration: 0.42 }, 0);
  tl.to(q('#s05-prog-fill'), { width: '100%', duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  popIn('#s05-doccard', 1.40, { x: 40 }, { x: 0 }, 0.42);
  popIn('#s05-cmtcard', 7.20, { x: 40 }, { x: 0 }, 0.42);
  popIn('#s05-nosp', 11.40, { y: -20, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s05-shopbar', 15.80, { y: 40 }, { y: 0 }, 0.45, 'back.out(1.3)');
  tl.set(q('#s05-cursor'), { autoAlpha: 0 }, 0);
  tl.fromTo(q('#s05-cursor'), { autoAlpha: 1, x: 0, y: 0 }, { autoAlpha: 1, x: -310, y: 170, duration: 1.1, ease: 'power2.inOut', immediateRender: false }, 16.50);
  tl.to(q('#s05-ticket'), { scale: 0.90, duration: 0.14 }, 17.65);
  tl.to(q('#s05-ticket'), { scale: 1.08, backgroundColor: '#FFFFFF', duration: 0.22 }, 17.80);
  popIn('#s05-gocard', 26.80, { y: 30, scale: 0.92 }, { y: 0, scale: 1 }, 0.42);`;

  return wrapSceneHtml({ numStr: "05", title: "Chia Sẻ Mở Đầu & YouTube Shopping", dur, bodyHtml, scriptInner });
}

function buildScene08() {
  const sh = SHOT_MAP["08"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 4.80, "slam");
  queueSfx(st, 5.60, "warn");

  const vFolder = regVar("s08_fold", "Cảnh 08 — Tập hồ sơ", "NGUYÊN MẪU iPHONE 4 • ĐÁNH ÚP THẾ GIỚI");
  const vBeer = regVar("s08_beer", "Cảnh 08 — Bia Đức", "LỘ TRƯỚC 2 THÁNG CHỈ VÌ... BIA ĐỨC!");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div id="s08-folder" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:170px;top:210px;width:820px;height:620px;z-index:4;">
      <svg viewBox="0 0 820 620" width="820" height="620">
        <path d="M0 44 Q0 0 44 0 L280 0 Q315 0 340 40 L776 40 Q820 40 820 84 L820 576 Q820 620 776 620 L44 620 Q0 620 0 576 Z" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="8"/>
        <rect x="58" y="96" width="280" height="456" rx="28" fill="#1E4D7B" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="86" y="136" width="224" height="330" rx="10" fill="none" stroke="#A6D8FF" stroke-width="5" stroke-dasharray="12 8"/>
        <circle cx="198" cy="506" r="18" fill="none" stroke="#A6D8FF" stroke-width="4"/>
        <rect x="380" y="150" width="380" height="110" rx="20" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
        <text x="570" y="218" text-anchor="middle" fill="#0F0F0F" font-size="46" font-weight="900">TỐI MẬT 2010</text>
      </svg>
      <div style="position:absolute;left:380px;top:310px;width:390px;font-size:34px;font-weight:900;line-height:1.25;" data-var-text="${vFolder}">NGUYÊN MẪU iPHONE 4 • ĐÁNH ÚP THẾ GIỚI</div>
    </div>

    <!-- German Beer Stein colliding from right -->
    <div id="s08-beer" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1180px;top:170px;width:540px;height:680px;z-index:6;">
      <svg viewBox="0 0 540 680" width="540" height="680">
        <rect x="370" y="220" width="110" height="250" rx="48" fill="none" stroke="#0F0F0F" stroke-width="18"/>
        <rect x="64" y="130" width="320" height="450" rx="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="10"/>
        <line x1="144" y1="220" x2="144" y2="510" stroke="#B83B0B" stroke-width="12" stroke-linecap="round"/>
        <line x1="224" y1="220" x2="224" y2="510" stroke="#B83B0B" stroke-width="12" stroke-linecap="round"/>
        <line x1="304" y1="220" x2="304" y2="510" stroke="#B83B0B" stroke-width="12" stroke-linecap="round"/>
        <path d="M48 136 Q84 44 164 66 Q224 14 298 62 Q378 44 402 136 Q390 192 346 180 Q294 214 236 174 Q174 214 122 174 Q64 196 48 136 Z" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="8"/>
        <text x="224" y="380" text-anchor="middle" fill="#0F0F0F" font-size="52" font-weight="900">BIA ĐỨC</text>
      </svg>
    </div>

    <div class="cm-stamp" id="s08-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="left:690px;bottom:92px;font-size:38px;padding:18px 34px;" data-var-text="${vBeer}">LỘ TRƯỚC 2 THÁNG CHỈ VÌ... BIA ĐỨC!</div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s08-folder'), { x: -40, scale: 0.94 }, { x: 0, scale: 1, duration: 0.45 }, 0);
  tl.set(q('#s08-beer'), { autoAlpha: 0 }, 0);
  tl.fromTo(q('#s08-beer'), { autoAlpha: 1, x: 480, rotation: 16 }, { autoAlpha: 1, x: -70, rotation: -6, duration: 0.65, ease: 'power4.out', immediateRender: false }, 4.60);
  tl.to(q('#s08-folder'), { x: -28, rotation: -4, duration: 0.25 }, 5.15);
  popIn('#s08-stamp', 5.45, { scale: 1.5 }, { scale: 1 }, 0.35, 'back.out(1.8)');`;

  return wrapSceneHtml({ numStr: "08", title: "Bí Mật Bị Lộ Vì Mấy Cốc Bia Đức", dur, bodyHtml, scriptInner });
}

function buildScene09() {
  const sh = SHOT_MAP["09"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.06, "whoosh");
  queueSfx(st, 0.90, "pop");
  queueSfx(st, 6.20, "click");
  queueSfx(st, 11.40, "ping");
  queueSfx(st, 16.50, "notify");
  queueSfx(st, 21.30, "warn");

  const v1 = regVar("s09_c1", "Cảnh 09 — Gray Powell", "GRAY POWELL (27 TUỔI) • KỸ SƯ APPLE");
  const v2 = regVar("s09_c2", "Cảnh 09 — Vỏ giả 3GS", "NGỤY TRANG TRONG VỎ iPHONE 3GS");
  const v3 = regVar("s09_c3", "Cảnh 09 — Quán bia CA", "18/03/2010 • GOURMET HAUS STAUDT (CA)");
  const v4 = regVar("s09_c4", "Cảnh 09 — Status Facebook", "\"MÌNH ĐÃ ĐÁNH GIÁ THẤP BIA CỦA ĐỨC RỒI\" → QUÊN MÁY TRÊN GHẾ");

  const bodyHtml = `<div class="cm-canvas cm-pinboard" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <path d="M460 280 L960 240 L1460 520 L680 800" fill="none" stroke="#B83B0B" stroke-width="8" stroke-linecap="round"/>
      <circle cx="460" cy="280" r="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="3"/>
      <circle cx="960" cy="240" r="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="3"/>
      <circle cx="1460" cy="520" r="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="3"/>
      <circle cx="680" cy="800" r="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="3"/>
    </svg>
    <!-- Pin 1: Apple Employee Badge -->
    <div class="cm-card" id="s09-n1" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:96px;top:110px;width:620px;display:flex;align-items:center;gap:22px;z-index:5;">
      <svg viewBox="0 0 96 96" width="90" height="90" style="flex-shrink:0;">
        <rect x="4" y="4" width="88" height="88" rx="16" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="48" cy="38" r="16" fill="#0F0F0F"/><path d="M22 80 C22 58 74 58 74 80" fill="#0F0F0F"/>
      </svg>
      <div>
        <div style="font-size:27px;font-weight:900;" data-var-text="${v1}">GRAY POWELL (27 TUỔI) • KỸ SƯ APPLE</div>
        <div class="cm-sub" style="margin-top:6px;">Thẻ nhân sự Apple đêm 18/03/2010</div>
      </div>
    </div>
    <!-- Pin 2: X-Ray Disguise 3GS shell -->
    <div class="cm-card yellow" id="s09-n2" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:810px;top:90px;width:600px;display:flex;align-items:center;gap:22px;z-index:5;">
      <svg viewBox="0 0 92 120" width="82" height="106" style="flex-shrink:0;">
        <rect x="6" y="8" width="60" height="104" rx="18" fill="#2A2A2A" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="26" y="20" width="52" height="84" rx="8" fill="#6EC1E4" stroke="#FFFFFF" stroke-width="3.5"/>
      </svg>
      <div>
        <div style="font-size:27px;font-weight:900;" data-var-text="${v2}">NGỤY TRANG TRONG VỎ iPHONE 3GS</div>
        <div class="cm-sub" style="margin-top:6px;">Vỏ nhựa giả bọc ngoài nguyên mẫu thép</div>
      </div>
    </div>
    <!-- Pin 3: California Bar Awning -->
    <div class="cm-card green" id="s09-n3" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;top:370px;width:680px;display:flex;align-items:center;gap:22px;z-index:5;">
      <svg viewBox="0 0 110 90" width="102" height="84" style="flex-shrink:0;">
        <path d="M10 14 L100 14 L106 42 L4 42 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="55" cy="64" r="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/>
      </svg>
      <div>
        <div style="font-size:27px;font-weight:900;color:#EFE9D9;" data-var-text="${v3}">18/03/2010 • GOURMET HAUS STAUDT (CA)</div>
        <div class="cm-sub" style="margin-top:6px;">Tiệc sinh nhật uống bia Đức tại California</div>
      </div>
    </div>
    <!-- Pin 4: Facebook 2010 Status + Forgotten Stool -->
    <div class="cm-card" id="s09-n4" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:130px;bottom:92px;width:1080px;z-index:6;box-shadow:10px 10px 0 #E85A1F;">
      <div style="background:#3B5998;color:#FFFFFF;padding:10px 18px;border-radius:10px;font-size:22px;font-weight:900;border:3px solid #0F0F0F;">f • CẬP NHẬT TRẠNG THÁI FACEBOOK (18/03/2010)</div>
      <div style="margin-top:16px;display:flex;align-items:center;justify-content:space-between;gap:22px;">
        <div style="font-size:28px;font-weight:900;" data-var-text="${v4}">"MÌNH ĐÃ ĐÁNH GIÁ THẤP BIA CỦA ĐỨC RỒI" → QUÊN MÁY TRÊN GHẾ</div>
        <svg viewBox="0 0 90 90" width="84" height="84" style="flex-shrink:0;">
          <line x1="16" y1="36" x2="74" y2="36" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
          <path d="M26 36 L20 82 M64 36 L70 82 M23 62 H67" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="28" y="16" width="34" height="16" rx="4" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
        </svg>
      </div>
    </div>
  </div>`;

  const scriptInner = `
  popIn('#s09-n1', 0.50, { scale: 0.88, y: 20 }, { scale: 1, y: 0 }, 0.40);
  popIn('#s09-n2', 6.10, { scale: 0.88, y: 20 }, { scale: 1, y: 0 }, 0.40);
  popIn('#s09-n3', 11.40, { scale: 0.88, y: 20 }, { scale: 1, y: 0 }, 0.40);
  popIn('#s09-n4', 16.50, { scale: 0.90, y: 30 }, { scale: 1, y: 0 }, 0.45);`;

  return wrapSceneHtml({ numStr: "09", title: "Bảng Điều Tra Gray Powell", dur, bodyHtml, scriptInner });
}

function buildScene17() {
  const sh = SHOT_MAP["17"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 3.80, "swipe");
  queueSfx(st, 9.20, "ping");

  const vL = regVar("s17_l", "Cảnh 17 — Bên trái Android 2010", "ANDROID 2010: RỖ HẠT PIXEL");
  const vR = regVar("s17_r", "Cảnh 17 — Bên phải Retina", "RETINA 326 PPI: MỊN NHƯ TẠP CHÍ");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div id="s17-split" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:110px;top:110px;width:1700px;height:860px;border-radius:28px;border:6px solid #0F0F0F;overflow:hidden;box-shadow:14px 14px 0 #E85A1F;display:flex;">
      <div style="width:50%;height:100%;background:#E4DCC4;border-right:6px solid #0F0F0F;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;">
        <div class="cm-kicker orange" style="margin-bottom:44px;"><span data-var-text="${vL}">ANDROID 2010: RỖ HẠT PIXEL</span></div>
        <svg viewBox="0 0 260 280" width="320" height="340">
          <g fill="#B83B0B">
            <rect x="104" y="20" width="26" height="26"/><rect x="132" y="20" width="26" height="26"/>
            <rect x="76" y="48" width="26" height="26"/><rect x="160" y="48" width="26" height="26"/>
            <rect x="48" y="76" width="26" height="26"/><rect x="188" y="76" width="26" height="26"/>
            <rect x="48" y="104" width="26" height="26"/><rect x="188" y="104" width="26" height="26"/>
            <rect x="48" y="132" width="26" height="26"/><rect x="76" y="132" width="26" height="26"/><rect x="104" y="132" width="26" height="26"/><rect x="132" y="132" width="26" height="26"/><rect x="160" y="132" width="26" height="26"/><rect x="188" y="132" width="26" height="26"/>
            <rect x="48" y="160" width="26" height="26"/><rect x="188" y="160" width="26" height="26"/>
            <rect x="48" y="188" width="26" height="26"/><rect x="188" y="188" width="26" height="26"/>
            <rect x="48" y="216" width="26" height="26"/><rect x="188" y="216" width="26" height="26"/>
          </g>
        </svg>
      </div>
      <div style="width:50%;height:100%;background:#FFFFFF;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px;">
        <div class="cm-kicker dark" style="margin-bottom:24px;"><span data-var-text="${vR}">RETINA 326 PPI: MỊN NHƯ TẠP CHÍ</span></div>
        <div style="font-size:360px;font-weight:900;line-height:1;color:#0F0F0F;">Aa</div>
      </div>
    </div>
    <!-- Moving Magnifying Loupe SVG -->
    <svg id="s17-loupe" viewBox="0 0 280 340" width="280" height="340" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:820px;top:380px;z-index:9;">
      <rect x="176" y="180" width="44" height="150" rx="20" fill="#B83B0B" stroke="#0F0F0F" stroke-width="8" transform="rotate(-38 198 195)"/>
      <circle cx="114" cy="114" r="96" fill="#6EC1E4" fill-opacity="0.22" stroke="#0F0F0F" stroke-width="14"/>
      <path d="M62 76 Q92 46 134 52" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>
    </svg>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s17-split'), { scale: 0.96 }, { scale: 1, duration: 0.40 }, 0);
  tl.fromTo(q('#s17-loupe'), { x: 240 }, { x: -340, duration: 4.5, ease: 'power2.inOut' }, 3.80);
  tl.to(q('#s17-loupe'), { x: 260, duration: 4.0, ease: 'power2.inOut' }, 8.80);`;

  return wrapSceneHtml({ numStr: "17", title: "Soi Kính Lúp Retina vs Rỗ Hạt", dur, bodyHtml, scriptInner });
}

function buildScene24() {
  const sh = SHOT_MAP["24"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 6.20, "pop");
  queueSfx(st, 12.60, "ding");
  queueSfx(st, 16.50, "sparkle");

  const v1 = regVar("s24_s1", "Cảnh 24 — Bậc 1", "2010 • THỜI ĐI HỌC CHỈ NGHE ĐỒN");
  const v2 = regVar("s24_s2", "Cảnh 24 — Bậc 2", "+2–3 NĂM SAU • BẠN XÁCH TAY VỀ");
  const v3 = regVar("s24_s3", "Cảnh 24 — Bậc 3", "TRÊN TAY THẬT: SANG DÃ MAN!");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker yellow" id="s24-k">${ICONS.phone}<span>KÝ ỨC THẾ HỆ 2010</span></div>
    </div>
    <!-- Step 1: School Notebook -->
    <div class="cm-card" id="s24-b1" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:96px;bottom:110px;width:520px;height:280px;display:flex;align-items:center;gap:24px;z-index:4;">
      <svg viewBox="0 0 110 130" width="106" height="124" style="flex-shrink:0;">
        <rect x="10" y="6" width="90" height="118" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="26" y1="36" x2="84" y2="36" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
        <line x1="26" y1="60" x2="84" y2="60" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
        <line x1="26" y1="84" x2="68" y2="84" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
      </svg>
      <div>
        <div style="font-size:28px;font-weight:900;" data-var-text="${v1}">2010 • THỜI ĐI HỌC CHỈ NGHE ĐỒN</div>
        <div class="cm-sub" style="margin-top:8px;">Nghe tên iPhone 4 qua bạn bè & diễn đàn</div>
      </div>
    </div>
    <!-- Step 2: Plane Tag + Calendar -->
    <div class="cm-card yellow" id="s24-b2" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:690px;top:370px;width:540px;height:280px;display:flex;align-items:center;gap:24px;z-index:5;">
      <svg viewBox="0 0 120 120" width="112" height="112" style="flex-shrink:0;">
        <polygon points="16,42 104,16 66,94 52,58" fill="#0F0F0F"/>
        <rect x="52" y="62" width="56" height="44" rx="10" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4.5"/>
        <text x="80" y="92" text-anchor="middle" fill="#B83B0B" font-size="22" font-weight="900">+3y</text>
      </svg>
      <div>
        <div style="font-size:28px;font-weight:900;" data-var-text="${v2}">+2–3 NĂM SAU • BẠN XÁCH TAY VỀ</div>
        <div class="cm-sub" style="margin-top:8px;">Lần đầu được chạm tận tay hàng xách tay</div>
      </div>
    </div>
    <!-- Step 3: Sparkling iPhone 4 -->
    <div class="cm-card green" id="s24-b3" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;top:128px;width:560px;height:310px;display:flex;align-items:center;gap:24px;box-shadow:12px 12px 0 #E85A1F;z-index:6;">
      <svg viewBox="0 0 120 150" width="116" height="144" style="flex-shrink:0;">
        <rect x="20" y="14" width="76" height="128" rx="14" fill="#181818" stroke="#F5C518" stroke-width="5"/>
        <rect x="28" y="30" width="60" height="90" rx="4" fill="#6EC1E4"/>
        <polygon points="98,4 104,18 118,24 104,30 98,44 92,30 78,24 92,18" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
      </svg>
      <div>
        <div style="font-size:32px;font-weight:900;color:#F5C518;" data-var-text="${v3}">TRÊN TAY THẬT: SANG DÃ MAN!</div>
        <div class="cm-sub" style="margin-top:8px;">Cảm giác sang xịn mịn đúng chuẩn WOW!</div>
      </div>
    </div>
  </div>`;

  const scriptInner = `
  popIn('#s24-b1', 0.40, { y: 40 }, { y: 0 }, 0.45);
  popIn('#s24-b2', 6.20, { y: 40 }, { y: 0 }, 0.45);
  popIn('#s24-b3', 12.60, { y: 40, scale: 0.9 }, { y: 0, scale: 1 }, 0.48, 'back.out(1.4)');`;

  return wrapSceneHtml({ numStr: "24", title: "Ký Ức Cầm Trên Tay iPhone 4", dur, bodyHtml, scriptInner });
}

function buildScene27() {
  const sh = SHOT_MAP["27"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 2.50, "swipe");
  queueSfx(st, 8.80, "ding");

  const vDown = regVar("s27_dn", "Cảnh 27 — Đường giảm", "MÁY ẢNH DU LỊCH GIÁ RẺ LAO DỐC");
  const vUp = regVar("s27_up", "Cảnh 27 — Đường tăng", "5MP + RETINA + MẠNG LUÔN BẬT → ĐẺ RA INSTAGRAM");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div id="s27-board" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:110px;top:96px;width:1700px;height:888px;background:#FFFFFF;border:6px solid #0F0F0F;border-radius:26px;box-shadow:14px 14px 0 #E85A1F;overflow:hidden;">
      <svg viewBox="0 0 1700 888" width="1700" height="888" data-layout-allow-overlap data-layout-allow-occlusion>
        <path id="s27-down" d="M180 260 Q680 300 1440 730" fill="none" stroke="#E85A1F" stroke-width="16" stroke-linecap="round" stroke-dasharray="1600" stroke-dashoffset="1600"/>
        <path id="s27-up" d="M180 730 Q740 620 1350 220" fill="none" stroke="#1F8A4C" stroke-width="16" stroke-linecap="round" stroke-dasharray="1600" stroke-dashoffset="1600"/>
        <!-- Falling Compact Camera -->
        <g transform="translate(150,145)">
          <rect x="0" y="0" width="144" height="96" rx="18" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
          <circle cx="76" cy="48" r="28" fill="#4E483E" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="60" y1="26" x2="90" y2="70" stroke="#E85A1F" stroke-width="7"/>
        </g>
        <!-- Rising Peak: Classic Instagram Retro Camera -->
        <g id="s27-insta" transform="translate(1330,96)">
          <rect x="0" y="0" width="180" height="176" rx="34" fill="#F3E5C8" stroke="#0F0F0F" stroke-width="7"/>
          <rect x="0" y="0" width="180" height="62" rx="24" fill="#6E4427" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="20" y="10" width="12" height="42" fill="#E85A1F"/><rect x="36" y="10" width="12" height="42" fill="#F5C518"/><rect x="52" y="10" width="12" height="42" fill="#1F8A4C"/>
          <circle cx="90" cy="114" r="42" fill="#181818" stroke="#0F0F0F" stroke-width="6"/>
          <circle cx="90" cy="114" r="20" fill="#6EC1E4"/>
        </g>
      </svg>
      <div class="cm-card orange" id="s27-ldn" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:340px;top:150px;"><div style="font-size:28px;font-weight:900;" data-var-text="${vDown}">MÁY ẢNH DU LỊCH GIÁ RẺ LAO DỐC</div></div>
      <div class="cm-card green" id="s27-lup" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:110px;top:310px;max-width:650px;"><div style="font-size:30px;font-weight:900;color:#F5C518;" data-var-text="${vUp}">5MP + RETINA + MẠNG LUÔN BẬT → ĐẺ RA INSTAGRAM</div></div>
    </div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s27-board'), { scale: 0.96 }, { scale: 1, duration: 0.40 }, 0);
  tl.to(q('#s27-down'), { strokeDashoffset: 0, duration: 5.5, ease: 'power1.inOut' }, 1.20);
  tl.to(q('#s27-up'), { strokeDashoffset: 0, duration: 5.5, ease: 'power1.inOut' }, 2.20);
  popIn('#s27-ldn', 2.40, { y: -20 }, { y: 0 }, 0.40);
  popIn('#s27-lup', 8.20, { scale: 0.88 }, { scale: 1 }, 0.45);`;

  return wrapSceneHtml({ numStr: "27", title: "Biểu Đồ Quét Sạch Máy Ảnh Du Lịch & Đẻ Ra Instagram", dur, bodyHtml, scriptInner });
}

function buildScene29() {
  const sh = SHOT_MAP["29"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 2.80, "ping");

  // Strict A1-PA1: Neutral verified TechCrunch article title + exact quote without misattributing speaker
  const vHead = regVar("s29_mh", "Cảnh 29 — Tiêu đề TechCrunch", "Instagram Launches With The Hope Of Igniting Communication Through Images");
  const vQuote = regVar("s29_q", "Cảnh 29 — Trích dẫn (A1-PA1)", "\"THE IPHONE 4 IS NOW MY PRIMARY CAMERA\"");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    <div id="s29-paper" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:220px;top:116px;width:1480px;height:848px;background:#FFFFFF;border:6px solid #0F0F0F;border-radius:26px;padding:54px 66px;box-shadow:16px 16px 0 #E85A1F;">
      <div style="display:flex;align-items:center;justify-content:space-between;border-bottom:4px solid #0F0F0F;padding-bottom:24px;">
        <div style="display:flex;align-items:center;gap:22px;">
          <div style="background:#136636;color:#EFE9D9;border:4px solid #0F0F0F;border-radius:14px;padding:12px 24px;font-size:38px;font-weight:900;">TC</div>
          <div>
            <div style="font-size:30px;font-weight:900;color:#136636;">TECHCRUNCH • 06/10/2010</div>
            <div style="font-size:20px;font-weight:700;color:#4E483E;margin-top:4px;">techcrunch.com/2010/10/06/instagram-launch/</div>
          </div>
        </div>
        ${ICONS.camera}
      </div>
      <div style="margin-top:42px;font-size:44px;font-weight:900;line-height:1.22;color:#0F0F0F;" data-var-text="${vHead}">Instagram Launches With The Hope Of Igniting Communication Through Images</div>
      <div id="s29-hl" data-layout-allow-overlap style="margin-top:52px;background:#F5C518;border:5px solid #0F0F0F;border-radius:20px;padding:34px 42px;box-shadow:8px 8px 0 #0F0F0F;">
        <div style="font-size:48px;font-weight:900;line-height:1.2;color:#0F0F0F;" data-var-text="${vQuote}">"THE IPHONE 4 IS NOW MY PRIMARY CAMERA"</div>
      </div>
      <div style="margin-top:44px;display:flex;gap:18px;">
        <div style="height:18px;width:38%;border-radius:9px;background:#E4DCC4;"></div>
        <div style="height:18px;width:46%;border-radius:9px;background:#E4DCC4;"></div>
      </div>
    </div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s29-paper'), { scale: 0.94, rotation: -3 }, { scale: 1, rotation: -1.2, duration: 0.45, ease: 'power3.out' }, 0);
  popIn('#s29-hl', 2.80, { scaleX: 0.85, y: 14 }, { scaleX: 1, y: 0 }, 0.45, 'back.out(1.3)');`;

  return wrapSceneHtml({ numStr: "29", title: "Bài Báo TechCrunch 06/10/2010", dur, bodyHtml, scriptInner });
}

function buildScene43() {
  const sh = SHOT_MAP["43"];
  const st = sh.voice_in;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 4.50, "pop");
  queueSfx(st, 10.05, "ding");
  queueSfx(st, 12.80, "sparkle");

  const vAsk = regVar("s43_ask", "Cảnh 43 — Hỏi đáp cộng đồng", "KỶ NIỆM iPHONE 4 HAY CHIẾC iPHONE ĐẦU TIÊN CỦA BẠN LÀ GÌ?");
  const vCta = regVar("s43_cta", "Cảnh 43 — Kêu gọi bình luận", "CHIA SẺ NGAY DƯỚI PHẦN BÌNH LUẬN NHÉ!");
  const vThx = regVar("s43_thx", "Cảnh 43 — Cảm ơn khán giả", "CẢM ƠN TẤT CẢ CÁC BẠN ĐÃ XEM ĐẾN GIÂY PHÚT NÀY!");
  const vSub = regVar("s43_sub", "Cảnh 43 — Đăng ký kênh", "CŨNG NHƯ ĐÃ ĐĂNG KÝ KÊNH");
  const vBye = regVar("s43_bye", "Cảnh 43 — Hẹn gặp lại", "TẠM BIỆT & HẸN GẶP LẠI Ở VIDEO LẦN SAU!");

  const bodyHtml = `<div class="cm-canvas" data-layout-allow-overlap>
    <!-- Act 1 (0 - 10.0s): Cream Comment Discussion -->
    <div id="s43-act1" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;background:#EFE9D9;">
      <div class="cm-grid-bg" data-layout-allow-overlap></div>
      <div class="cm-corner tl" data-layout-allow-overlap></div>
      <div class="cm-corner tr" data-layout-allow-overlap></div>
      <div class="cm-corner bl" data-layout-allow-overlap></div>
      <div class="cm-corner br" data-layout-allow-overlap></div>
      <div class="cm-card" id="s43-qcard" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:220px;top:220px;width:1480px;padding:48px 56px;box-shadow:14px 14px 0 #E85A1F;">
        <div style="display:flex;align-items:center;gap:28px;">
          <svg viewBox="0 0 80 80" width="80" height="80" style="flex-shrink:0;">
            <circle cx="40" cy="40" r="36" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
            <text x="40" y="54" text-anchor="middle" fill="#0F0F0F" font-size="44" font-weight="900">?</text>
          </svg>
          <div style="font-size:44px;font-weight:900;line-height:1.22;" data-var-text="${vAsk}">KỶ NIỆM iPHONE 4 HAY CHIẾC iPHONE ĐẦU TIÊN CỦA BẠN LÀ GÌ?</div>
        </div>
      </div>
      <div class="cm-card yellow" id="s43-ccard" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:360px;bottom:220px;width:1200px;padding:34px 48px;text-align:center;">
        <div style="font-size:38px;font-weight:900;" data-var-text="${vCta}">CHIA SẺ NGAY DƯỚI PHẦN BÌNH LUẬN NHÉ!</div>
      </div>
    </div>

    <!-- Act 2 (10.0s - 16.71s): Deep Green #136636 Closing Plate -->
    <div class="cm-canvas cm-outro" id="s43-outro" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:10;">
      <div class="cm-grid-bg" data-layout-allow-overlap></div>
      <div class="cm-corner tl" data-layout-allow-overlap></div>
      <div class="cm-corner tr" data-layout-allow-overlap></div>
      <div class="cm-corner bl" data-layout-allow-overlap></div>
      <div class="cm-corner br" data-layout-allow-overlap></div>
      <div id="s43-thxbox" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:160px;right:160px;top:250px;text-align:center;">
        <div style="font-size:68px;font-weight:900;line-height:1.18;color:#EFE9D9;" data-var-text="${vThx}">CẢM ƠN TẤT CẢ CÁC BẠN ĐÃ XEM ĐẾN GIÂY PHÚT NÀY!</div>
      </div>
      <div id="s43-subpill" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;margin-left:-310px;top:520px;width:620px;background:#F5C518;color:#0F0F0F;border:5px solid #0F0F0F;border-radius:999px;padding:18px 36px;display:flex;align-items:center;justify-content:center;gap:16px;box-shadow:8px 8px 0 #0F0F0F;">
        <svg viewBox="0 0 36 36" width="34" height="34"><path d="M18 4 C12 4 9 9 9 16 V24 L5 28 H31 L27 24 V16 C27 9 24 4 18 4 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/><circle cx="18" cy="31" r="3.5" fill="#0F0F0F"/></svg>
        <span style="font-size:30px;font-weight:900;" data-var-text="${vSub}">CŨNG NHƯ ĐÃ ĐĂNG KÝ KÊNH</span>
      </div>
      <div id="s43-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;margin-left:-440px;bottom:140px;width:880px;background:#E85A1F;color:#0F0F0F;border:5px solid #0F0F0F;border-radius:20px;padding:24px 36px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;">
        <div style="font-size:36px;font-weight:900;" data-var-text="${vBye}">TẠM BIỆT & HẸN GẶP LẠI Ở VIDEO LẦN SAU!</div>
      </div>
    </div>
  </div>`;

  const scriptInner = `
  popIn('#s43-qcard', 0.25, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s43-ccard', 4.50, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  tl.set(q('#s43-outro'), { autoAlpha: 0 }, 0);
  tl.fromTo(q('#s43-outro'), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.55, immediateRender: false }, 9.80);
  popIn('#s43-thxbox', 10.10, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.48);
  popIn('#s43-subpill', 12.20, { scale: 0.88 }, { scale: 1 }, 0.40);
  popIn('#s43-stamp', 13.50, { rotation: -12, scale: 1.2 }, { rotation: -5, scale: 1 }, 0.45, 'back.out(1.6)');`;

  return wrapSceneHtml({ numStr: "43", title: "Hỏi Đáp & Closing Plate", dur, bodyHtml, scriptInner });
}

// --- Define all 29 B-Roll scene configs cleanly ---
const BROLL_CONFIGS = [
  {
    shot: "01", kicker: "CÚ NỔ LỊCH SỬ CỦA iPHONE 4", kickerIcon: ICONS.phone, date: "24/06/2010",
    cards: [
      { title: "600.000 ĐẶT TRƯỚC / 24H", sub: "Sập máy chủ Apple & AT&T", cls: "yellow", icon: ICONS.alert, t: 0.40, sfx: "pop" },
      { title: "1,7 TRIỆU MÁY / 3 NGÀY", cls: "pink", icon: ICONS.check, t: 3.60, sfx: "ping" },
      { title: "ƯỚC TÍNH 90–100 TRIỆU MÁY", sub: "Trụ vững gần 4 năm", cls: "green", icon: ICONS.dollar, t: 7.80, sfx: "ding" },
    ],
  },
  {
    shot: "02", kicker: "ĐỊNH HÌNH LẠI TOÀN BỘ SMARTPHONE", kickerIcon: ICONS.phone, date: "THÁNG 06/2010", shadowCls: "shadow-green",
    cards: [
      { title: "DẤU MỐC THÁNG 06/2010", cls: "yellow", icon: ICONS.check, t: 1.50, sfx: "pop" },
      { title: "KHAI TỬ MÁY ẢNH DU LỊCH GIÁ RẺ", cls: "orange", icon: ICONS.camera, t: 6.00, sfx: "slam" },
    ],
  },
  {
    shot: "04", kicker: "CHÂN DUNG MỘT HUYỀN THOẠI TRÁI CHIỀU", kickerIcon: ICONS.alert, date: "9,3 MM vs. 2 BÊ BỐI", shadowCls: "shadow-yellow",
    cards: [
      { title: "DÀY 9,3 MM • KIỆT TÁC THỜI STEVE JOBS", cls: "green", icon: ICONS.check, t: 0.40, sfx: "pop" },
      { title: "VƯỚNG 2 VỤ BÊ BỐI ỒN ÀO NHẤT", cls: "orange", icon: ICONS.alert, t: 4.10, sfx: "warn" },
    ],
  },
  {
    shot: "07", kicker: "ÁP LỰC TỪ PHE ANDROID ĐẦU NĂM 2010", kickerIcon: ICONS.alert, date: "ĐẦU NĂM 2010",
    cards: [
      { title: "HTC EVO 4G (4,3\") • CHIP 1GHz", sub: "Cùng Motorola Droid & Nexus One", cls: "orange", icon: ICONS.phone, t: 6.50, sfx: "warn" },
      { title: "iPHONE 3GS: NHỰA BÓNG • 480×320", sub: "Bắt đầu tỏ ra lỗi thời", cls: "dark", icon: ICONS.alert, t: 16.00, sfx: "pop" },
    ],
  },
  {
    shot: "10", kicker: "GIZMODO THÁO TUNG NGUYÊN MẪU", kickerIcon: ICONS.dollar, date: "19/04/2010", kickerCls: "orange",
    cards: [
      { title: "APPLE KHÓA MÁY TỪ XA", cls: "dark", icon: ICONS.broken, t: 1.80, sfx: "warn" },
      { title: "BÁN CHO GIZMODO: $5.000 USD", sub: "19/04/2010 tháo tung lên mặt báo", cls: "yellow", icon: ICONS.dollar, t: 5.50, sfx: "ding" },
    ],
  },
  {
    shot: "11", kicker: "NGUYÊN MẪU THỨ HAI LỘ TẠI VIỆT NAM", kickerIcon: FLAGS.VN, date: "12/05/2010", shadowCls: "shadow-pink",
    cards: [
      { title: "DIỄN ĐÀN TÁO VIỆT • $4.000 USD", sub: "Lộ ngay tại Việt Nam sau 3 tuần", cls: "yellow", icon: FLAGS.VN, t: 1.50, sfx: "notify" },
      { title: "CẢNH SÁT KHÁM NHÀ BTV GIZMODO", cls: "orange", icon: ICONS.alert, t: 7.20, sfx: "slam" },
    ],
  },
  {
    shot: "12", kicker: "STEVE JOBS BƯỚC LÊN SÂN KHẤU WWDC", kickerIcon: ICONS.phone, date: "07/06/2010",
    cards: [
      { title: "\"ANH EM NHỚ CHẶN TÔI LẠI NẾU THẤY CON MÁY NÀY RỒI NHÉ\"", cls: "pink", icon: ICONS.check, t: 3.20, sfx: "pop" },
    ],
  },
  {
    shot: "14", kicker: "CUỘC CÁCH MẠNG KÍNH & THÉP KHÔNG GỈ", kickerIcon: ICONS.phone, date: "MỎNG 9,3 MM", kickerCls: "dark", shadowCls: "shadow-green",
    cards: [
      { title: "2 MẶT KÍNH ALUMINOSILICATE", cls: "yellow", icon: ICONS.shield, t: 7.50, sfx: "pop" },
      { title: "THÉP PHẲNG 9,3 MM (-24% VS 3GS)", sub: "Mỏng nhất thế giới năm 2010", cls: "green", icon: ICONS.check, t: 14.00, sfx: "ding" },
    ],
  },
  {
    shot: "15", kicker: "KHUNG THÉP XẺ RÃNH LÀM ĂNG-TEN", kickerIcon: ICONS.cpu, date: "CƠ KHÍ LEICA",
    cards: [
      { title: "ĐẸP NHƯ MÁY ẢNH LEICA CỔ", cls: "yellow", icon: ICONS.camera, t: 1.20, sfx: "pop" },
      { title: "KHUNG THÉP = ĂNG-TEN NGOÀI", cls: "pink", icon: ICONS.signal, t: 6.50, sfx: "click" },
      { title: "PIN 1.420 mAh (+40% ĐÀM THOẠI)", cls: "green", icon: ICONS.check, t: 12.20, sfx: "ding" },
    ],
  },
  {
    shot: "16", kicker: "TIÊU CHUẨN MÀN HÌNH RETINA ĐẦU TIÊN", kickerIcon: ICONS.phone, date: "326 PPI • 960×640",
    cards: [
      { title: "RETINA 326 PPI • IPS 3,5\"", cls: "green", icon: ICONS.check, t: 4.50, sfx: "ding" },
      { title: "VIP PRO PHẾT ĐẤY ANH EM Ạ!", sub: "Đẳng cấp hiển thị năm 2010", cls: "yellow", icon: ICONS.alert, t: 13.20, sfx: "sparkle" },
    ],
  },
  {
    shot: "18", kicker: "CON CHIP APPLE A4 TỰ THIẾT KẾ ĐẦU TIÊN", kickerIcon: ICONS.cpu, date: "APPLE A4 • 512MB RAM", kickerCls: "dark", shadowCls: "shadow-yellow",
    cards: [
      { title: "CHIP APPLE A4 TỰ CHỦ ĐẦU TIÊN", cls: "yellow", icon: ICONS.cpu, t: 1.50, sfx: "click" },
      { title: "512MB RAM (2× 3GS) → CHIP A & M", cls: "green", icon: ICONS.check, t: 6.50, sfx: "ding" },
    ],
  },
  {
    shot: "19", kicker: "HỆ ĐIỀU HÀNH iOS 4 ĐỘT PHÁ", kickerIcon: ICONS.phone, date: "iOS 4 (2010)",
    cards: [
      { title: "ĐA NHIỆM ĐẦU TIÊN • GOM APP THƯ MỤC", cls: "yellow", icon: ICONS.check, t: 1.50, sfx: "pop" },
    ],
  },
  {
    shot: "20", kicker: "CON QUAY HỒI CHUYỂN CHƠI GAME 6 TRỤC", kickerIcon: ICONS.cpu, date: "GYROSCOPE 3 TRỤC",
    cards: [
      { title: "GYROSCOPE 3→6 TRỤC • INFINITY BLADE", cls: "pink", icon: ICONS.cpu, t: 1.10, sfx: "sparkle" },
    ],
  },
  {
    shot: "21", kicker: "CAMERA 5MP BSI & QUAY DỰNG iMOVIE", kickerIcon: ICONS.camera, date: "5MP • HD 720P", kickerCls: "pink",
    cards: [
      { title: "5MP BSI CMOS + FLASH LED", cls: "yellow", icon: ICONS.camera, t: 3.00, sfx: "click" },
      { title: "QUAY 720P • DỰNG iMOVIE TRÊN MÁY", cls: "green", icon: ICONS.check, t: 10.20, sfx: "ding" },
    ],
  },
  {
    shot: "22", kicker: "\"ONE MORE THING\": CAMERA TRƯỚC & FACETIME", kickerIcon: ICONS.phone, date: "FACETIME WI-FI", kickerCls: "orange",
    cards: [
      { title: "GỌI VIDEO MIỄN PHÍ QUA WI-FI", cls: "yellow", icon: ICONS.check, t: 2.20, sfx: "ping" },
    ],
  },
  {
    shot: "25", kicker: "HÀNG DỰNG PHÁP SƯ TRUNG HOA 2010", kickerIcon: ICONS.phone, date: "2010 • SCIPHONE",
    cards: [
      { title: "GIAO DIỆN SIÊU LAG NHƯNG VẪN OAI", sub: "Chứng minh thiết kế iPhone 4 quá đỉnh", cls: "orange", icon: ICONS.alert, t: 2.50, sfx: "pop" },
    ],
  },
  {
    shot: "26", kicker: "THÓI QUEN CHỤP ẢNH TRƯỚC GIỮA NĂM 2010", kickerIcon: ICONS.camera, date: "TRƯỚC 06/2010", shadowCls: "shadow-green",
    cards: [
      { title: "1. MANG MÁY ẢNH CANON / SONY", cls: "yellow", icon: ICONS.camera, t: 8.20, sfx: "pop" },
      { title: "2. CẮM CÁP CHÉP PC → ĐĂNG FACEBOOK", cls: "dark", icon: ICONS.doc, t: 13.50, sfx: "click" },
    ],
  },
  {
    shot: "28", kicker: "SỰ RA ĐỜI CỦA INSTAGRAM", kickerIcon: ICONS.camera, date: "16/07/2010", kickerCls: "pink",
    cards: [
      { title: "KEVIN SYSTROM & MIKE KRIEGER (07/2010)", cls: "yellow", icon: ICONS.camera, t: 1.80, sfx: "pop" },
      { title: "BỨC ẢNH ĐẦU TIÊN CHỤP TỪ iPHONE 4", sub: "Ngày 16/07/2010 • Khung vuông 1:1", cls: "green", icon: ICONS.check, t: 7.40, sfx: "ding" },
    ],
  },
  {
    shot: "30", kicker: "BÙNG NỔ SELFIE & ĐIỆN ẢNH", kickerIcon: ICONS.camera, date: "NĂM 2011",
    cards: [
      { title: "NIGHT FISHING (2011) • PARK CHAN-WOOK", sub: "Quay rạp 100% bằng iPhone 4", cls: "dark", icon: ICONS.camera, t: 3.20, sfx: "ding" },
    ],
  },
  {
    shot: "31", kicker: "TỪ SÂN KHẤU APPLE LÊN TRẠM VŨ TRỤ ISS", kickerIcon: ICONS.rocket, date: "THÁNG 07/2011 • NASA", kickerCls: "dark",
    cards: [
      { title: "TÀU CON THOI STS-135 • 2× iPHONE 4", sub: "Làm thiết bị thí nghiệm trên trạm ISS", cls: "yellow", icon: ICONS.rocket, t: 1.50, sfx: "ping" },
    ],
  },
  {
    shot: "32", kicker: "BÊ BỐI ANTENNAGATE & BẢN TRẮNG TRỄ HẸN", kickerIcon: ICONS.alert, date: "TRỄ 10,5 THÁNG", kickerCls: "orange",
    cards: [
      { title: "BÊ BỐI \"ANTENNAGATE\" NỔI TIẾNG", cls: "orange", icon: ICONS.alert, t: 3.20, sfx: "warn" },
      { title: "BẢN TRẮNG TRỄ 10,5 THÁNG (04/2011)", sub: "Do lỗi rò sáng camera & sơn lệch màu", cls: "dark", icon: ICONS.camera, t: 8.40, sfx: "pop" },
    ],
  },
  {
    shot: "33", kicker: "\"DEATH GRIP\" — CÚ NẮM TỬ THẦN", kickerIcon: ICONS.signal, date: "24/06/2010", kickerCls: "orange",
    cards: [
      { title: "CHẠM KHE GÓC DƯỚI TRÁI → TỤT SÓNG", sub: "Báo chí gọi ngay là 'Death Grip'", cls: "orange", icon: ICONS.signal, t: 4.50, sfx: "warn" },
    ],
  },
  {
    shot: "34", kicker: "LÀN SÓNG PHẪN NỘ & CONSUMER REPORTS", kickerIcon: ICONS.alert, date: "THÁNG 07/2010",
    cards: [
      { title: "\"THẾ THÌ ĐỪNG CẦM MÁY KIỂU ĐẤY NỮA\"", sub: "Email gây bão được cho là của Steve Jobs", cls: "yellow", icon: ICONS.alert, t: 1.80, sfx: "warn" },
      { title: "CONSUMER REPORTS: ✕ KHÔNG KHUYÊN MUA", cls: "orange", icon: ICONS.broken, t: 6.80, sfx: "slam" },
    ],
  },
  {
    shot: "36", kicker: "STEVE JOBS BAY VỀ TỪ HAWAII HỌP BÁO KHẨN", kickerIcon: ICONS.alert, date: "16/07/2010", shadowCls: "shadow-green",
    cards: [
      { title: "CHỈ 0,55% NGƯỜI DÙNG GỌI APPLECARE", cls: "yellow", icon: ICONS.check, t: 5.20, sfx: "ping" },
      { title: "HÃNG KHÁC NẮM CHẶT CŨNG TỤT SÓNG", cls: "dark", icon: ICONS.signal, t: 8.60, sfx: "pop" },
    ],
  },
  {
    shot: "38", kicker: "CHI $175 TRIỆU USD DẬP LỬA KHỦNG HOẢNG", kickerIcon: ICONS.dollar, date: "LAB $100M + BUMPER", kickerCls: "dark",
    cards: [
      { title: "MỞ PHÒNG LAB $100 TRIỆU USD", cls: "yellow", icon: ICONS.cpu, t: 0.80, sfx: "pop" },
      { title: "TẶNG FREE ỐP BUMPER ($29) → TỔNG ~$175M", cls: "green", icon: ICONS.dollar, t: 4.80, sfx: "ding" },
    ],
  },
  {
    shot: "39", kicker: "CÀNG ỒN ÀO — iPHONE 4 CÀNG BÁN CHẠY KỶ LỤC", kickerIcon: ICONS.dollar, date: "2010 – 2015", shadowCls: "shadow-yellow",
    cards: [
      { title: ">600K ĐƠN/24H • 1,7 TRIỆU/3 NGÀY", cls: "yellow", icon: ICONS.check, t: 3.50, sfx: "pop" },
      { title: "VERIZON 02/2011 • 15 THÁNG FLAGSHIP", cls: "pink", icon: ICONS.phone, t: 9.80, sfx: "ping" },
      { title: "ƯỚC TÍNH 90–100 TRIỆU MÁY", sub: "Bền bỉ đến tận đầu 2015", cls: "green", icon: ICONS.dollar, t: 15.20, sfx: "ding" },
    ],
  },
  {
    shot: "40", kicker: "VÒNG ĐỜI PHẦN MỀM ĐÁNG KINH NGẠC (4 NĂM)", kickerIcon: ICONS.phone, date: "iOS 4 → iOS 7.1.2",
    cards: [
      { title: "iOS 4 (2010): SKEUOMORPHISM BÓNG BẨY", cls: "yellow", icon: ICONS.phone, t: 2.20, sfx: "pop" },
      { title: "iOS 7.1.2 (2014): PHẲNG HOÀN TOÀN", cls: "green", icon: ICONS.check, t: 7.40, sfx: "ding" },
    ],
  },
  {
    shot: "41", kicker: "KIỆT TÁC THIẾT KẾ MỚI CUỐI CÙNG CỦA STEVE JOBS", kickerIcon: ICONS.phone, date: "2010 – 2011", kickerCls: "dark",
    cards: [
      { title: "iPAD 2 & iPHONE 4S (2011)", cls: "yellow", icon: ICONS.phone, t: 1.50, sfx: "pop" },
      { title: "iPHONE 4: KIỆT TÁC CUỐI TRÊN SÂN KHẤU", cls: "green", icon: ICONS.check, t: 6.20, sfx: "ding" },
    ],
  },
  {
    shot: "42", kicker: "10 NĂM SAU: THIẾT KẾ CHẠM NGƯỠNG KINH ĐIỂN", kickerIcon: ICONS.shield, date: "2010 → 2020 → NAY",
    cards: [
      { title: "2010 iPHONE 4 → 2020 iPHONE 12 → NAY", sub: "Quay về viền vuông vức vát phẳng", cls: "green", icon: ICONS.shield, t: 2.40, sfx: "ding" },
    ],
  },
];

// Generate all 43 scene HTMLs cleanly
const SCENE_OUTS = new Map();
for (const cfg of BROLL_CONFIGS) {
  SCENE_OUTS.set(cfg.shot, buildBrollScene(cfg));
}
SCENE_OUTS.set("06", buildRawArchivalScene("06", "STEVE JOBS"));
SCENE_OUTS.set("13", buildRawArchivalScene("13", "STEVE JOBS"));
SCENE_OUTS.set("23", buildRawArchivalScene("23", "JOBS & JONY IVE"));
SCENE_OUTS.set("35", buildRawArchivalScene("35", "CONSUMER REPORTS"));
SCENE_OUTS.set("37", buildRawArchivalScene("37", "STEVE JOBS"));

SCENE_OUTS.set("03", buildScene03());
SCENE_OUTS.set("05", buildScene05());
SCENE_OUTS.set("08", buildScene08());
SCENE_OUTS.set("09", buildScene09());
SCENE_OUTS.set("17", buildScene17());
SCENE_OUTS.set("24", buildScene24());
SCENE_OUTS.set("27", buildScene27());
SCENE_OUTS.set("29", buildScene29());
SCENE_OUTS.set("43", buildScene43());

if (SCENE_OUTS.size !== 43) {
  throw new Error(`Expected 43 scenes, got ${SCENE_OUTS.size}`);
}

const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
let brollRefsVerified = 0;

for (let i = 1; i <= 43; i++) {
  const n = String(i).padStart(2, "0");
  const html = SCENE_OUTS.get(n);
  if (!html) throw new Error(`Missing builder for scene-${n}`);
  const m = html.match(/src="\.\.\/assets\/broll\/(shot-\d+\.mp4)"/);
  if (m) {
    if (!BROLL_FILES.has(m[1])) {
      throw new Error(`Missing B-roll file on disk: ${m[1]} required by scene-${n}.html`);
    }
    brollRefsVerified++;
  }
  fs.writeFileSync(path.join(COMP_DIR, `scene-${n}.html`), html, "utf-8");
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

const sceneClipsHtml = TL_DATA.shots.map((sh) => {
  const n = sh.shot;
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(sh.note)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.voice_in.toFixed(3)}" data-duration="${sh.dur.toFixed(3)}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
}).join("\n");

const sfxClipsHtml = PACKED_SFX.map((ev, idx) => {
  const id = `sfx-beat-${String(idx + 1).padStart(3, "0")}`;
  return `  <audio id="${id}" class="clip" src="assets/sfx/${ev.file}" data-Common-Name="${ev.label}" data-start="${ev.start.toFixed(3)}" data-duration="${ev.dur.toFixed(3)}" data-track-index="${ev.track}" data-volume="${ev.vol}"></audio>`;
}).join("\n");

const varsJsonAttr = JSON.stringify(COMP_VARS).replace(/'/g, "&#39;");

const INDEX_HTML = `<!doctype html>
<html lang="vi" data-composition-variables='${varsJsonAttr}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>Nhìn Lại iPhone 4: Chiếc Điện Thoại Định Nghĩa Lại Thế Giới Hiện Đại (1920x1080 @ 60fps)</title>
<style>
${ROOT_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1920px; height: 1080px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1920" data-height="1080" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneClipsHtml}
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voice + Raw Archival Master (-16 LUFS)" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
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

console.log(JSON.stringify({
  status: "ok",
  scenes: SCENE_OUTS.size,
  brollRefsVerified,
  duration: TOTAL_DUR,
  variablesCount: COMP_VARS.length,
  sfxQueued: RAW_SFX_EVENTS.length,
  sfxPacked: PACKED_SFX.length,
}, null, 2));

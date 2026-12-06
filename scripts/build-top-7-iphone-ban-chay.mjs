import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/top-7-iphone-ban-chay");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const ILL_DIR = path.join(ROOT, "assets/illustrations");
const TIMELINE_JSON = "D:/cache/top-7-iphone-ban-chay-phase2/timeline_master.json";

fs.mkdirSync(COMP_DIR, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
if (!fs.existsSync(VOICE_PATH)) {
  throw new Error(`Missing voice master: ${VOICE_PATH}`);
}

const TL_DATA = JSON.parse(fs.readFileSync(TIMELINE_JSON, "utf-8"));
const TOTAL_DUR = 549.55;
const VOICE_DUR = 549.54;

const SFX_SPEC_MAP = {
  whoosh: { file: "whoosh-short.wav", dur: 0.36, vol: 0.085, label: "Whoosh" },
  swipe:  { file: "whoosh-short.wav", dur: 0.32, vol: 0.08,  label: "Swipe" },
  pop:    { file: "pop.wav",          dur: 0.24, vol: 0.16,  label: "Pop" },
  click:  { file: "click-soft.wav",   dur: 0.20, vol: 0.16,  label: "Click" },
  key:    { file: "key-press.wav",    dur: 0.18, vol: 0.15,  label: "Key Press" },
  ding:   { file: "chime.wav",        dur: 0.50, vol: 0.22,  label: "Chime" },
  ping:   { file: "ping.wav",         dur: 0.45, vol: 0.24,  label: "Ping" },
  notify: { file: "notification.wav", dur: 0.55, vol: 0.20,  label: "Notify" },
  sparkle:{ file: "sparkle.wav",      dur: 0.60, vol: 0.18,  label: "Sparkle" },
  slam:   { file: "thump.wav",        dur: 0.24, vol: 0.075, label: "Slam" },
  warn:   { file: "error.wav",        dur: 0.36, vol: 0.16,  label: "Warning" },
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

// Inline SVG Icons (ZERO emojis, ZERO fallback glyphs)
const ICONS = {
  crown: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>`,
  star:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="10" y1="18" x2="14" y2="18"/></svg>`,
  check: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#145A32" stroke="#F7F2E8" stroke-width="1.2"/><path d="M4.5 8.2L7 10.7L11.5 5.5" stroke="#F7F2E8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#C62828" stroke="#F7F2E8" stroke-width="1.2"/><path d="M5.2 5.2L10.8 10.8M10.8 5.2L5.2 10.8" stroke="#F7F2E8" stroke-width="2.1" stroke-linecap="round"/></svg>`,
  bolt:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  chip:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  trend: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
};

const HOLLY_SVG = `<svg width="56" height="44" viewBox="0 0 36 28" fill="none" aria-hidden="true">
  <path d="M16 14C10 6 4 9 3 14c4 3 7 6 13 0z" fill="#1E7A46" stroke="#14231B" stroke-width="2.2"/>
  <path d="M18 14c5-8 12-6 14-1-4 4-8 6-14 1z" fill="#145A32" stroke="#14231B" stroke-width="2.2"/>
  <circle cx="17" cy="14" r="3.4" fill="#C62828" stroke="#14231B" stroke-width="1.8"/>
  <circle cx="13.5" cy="17.5" r="2.8" fill="#C62828" stroke="#14231B" stroke-width="1.8"/>
  <circle cx="20.5" cy="17.5" r="2.8" fill="#C62828" stroke="#14231B" stroke-width="1.8"/>
</svg>`;

function svgGearMarkup(id, cx, cy, r, fillHex) {
  let teeth = "";
  for (let a = 0; a < 360; a += 45) {
    teeth += `<rect x="${cx - 7}" y="${cy - r - 12}" width="14" height="${(r + 12) * 2}" rx="4" fill="#14231B" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  return `<g id="${id}" data-layout-allow-overlap data-layout-allow-occlusion>
    ${teeth}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillHex}" stroke="#14231B" stroke-width="4.5"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.60)}" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.max(7, Math.round(r * 0.24))}" fill="#C62828" stroke="#14231B" stroke-width="3"/>
  </g>`;
}

function snowflakeLayerHtml(isPineBg = false) {
  const flakes = [
    { x: 130, y0: 45,  drift: 165, r: 15, id: "sf-1" },
    { x: 380, y0: 140, drift: 195, r: 11, id: "sf-2" },
    { x: 690, y0: 60,  drift: 170, r: 14, id: "sf-3" },
    { x: 980, y0: 120, drift: 185, r: 10, id: "sf-4" },
    { x: 1310,y0: 55,  drift: 175, r: 15, id: "sf-5" },
    { x: 1680,y0: 135, drift: 185, r: 12, id: "sf-6" },
    { x: 240, y0: 520, drift: 175, r: 13, id: "sf-7" },
    { x: 560, y0: 660, drift: 160, r: 10, id: "sf-8" },
    { x: 920, y0: 460, drift: 180, r: 14, id: "sf-9" },
    { x: 1280,y0: 610, drift: 165, r: 11, id: "sf-10" },
    { x: 1610,y0: 510, drift: 190, r: 15, id: "sf-11" },
    { x: 1790,y0: 690, drift: 155, r: 12, id: "sf-12" },
  ];
  const stroke = isPineBg ? "#D6EAF8" : "#8BB8D9";
  const op = isPineBg ? "0.28" : "0.34";
  const inner = flakes.map((f) => {
    const d = f.r;
    const h = Math.round(d * 0.866);
    const half = Math.round(d * 0.5);
    return `<g transform="translate(${f.x},0)" data-layout-allow-overlap data-layout-allow-overflow><g id="${f.id}" data-layout-allow-overlap data-layout-allow-overflow>
      <line x1="0" y1="${-d}" x2="0" y2="${d}" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${-h}" y1="${-half}" x2="${h}" y2="${half}" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${-h}" y1="${half}" x2="${h}" y2="${-half}" stroke="${stroke}" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3" fill="#D6EAF8"/>
    </g></g>`;
  }).join("");
  return {
    html: `<svg class="noel-snow-layer" viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow style="position:absolute;inset:0;opacity:${op};pointer-events:none;z-index:1;">${inner}</svg>`,
    js: flakes.map((f) => `tl.fromTo(q('#${f.id}'), { y: ${f.y0} }, { y: ${f.y0 + f.drift}, duration: dur, ease: 'none' }, 0);`).join("\n  "),
  };
}

const FONT_CSS_RAW = fs.readFileSync(path.join(ROOT, "assets/fonts/fonts-root.css"), "utf-8");
const ROOT_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('assets/fonts/");
const SUBCOMP_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('../assets/fonts/");

const BASE_CSS = `
${SUBCOMP_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #F7F2E8; font-family: 'Be Vietnam Pro', sans-serif; }
  #root {
    position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden;
    background: #F7F2E8; color: #14231B; font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18; -webkit-font-smoothing: antialiased;
  }
  .cm-canvas {
    position: relative; width: 1920px; height: 1080px; overflow: hidden;
    background: #F7F2E8; color: #14231B; font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm-canvas.cm-outro { background: #145A32; color: #F7F2E8; }
  .cm-grid-bg {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-image:
      linear-gradient(to right, rgba(20,35,27,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(20,35,27,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image:
      linear-gradient(to right, rgba(247,242,232,0.085) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(247,242,232,0.085) 1px, transparent 1px);
  }
  .cm-corner {
    position: absolute; width: 34px; height: 34px; border-color: #14231B;
    border-style: solid; pointer-events: none; z-index: 8;
  }
  .cm-canvas.cm-outro .cm-corner { border-color: #F7F2E8; }
  .cm-corner.tl { top: 24px; left: 24px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 24px; right: 24px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { bottom: 24px; left: 24px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .cm-corner.br { bottom: 24px; right: 24px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }
  .noel-holly { position: absolute; right: 28px; top: 22px; z-index: 9; pointer-events: none; }

  .cm-wayb-win {
    position: absolute; border: 5px solid #14231B; border-radius: 22px;
    overflow: hidden; background: #14231B;
    box-shadow: 12px 12px 0 #C62828, 12px 12px 0 3px #14231B; z-index: 4;
  }
  .cm-wayb-win video { width: 100%; height: 100%; object-fit: cover; display: block; }

  .cm-hpill {
    display: inline-flex; align-items: center; gap: 12px;
    padding: 14px 26px; border-radius: 999px; border: 4px solid #14231B;
    font-size: 25px; font-weight: 900; line-height: 1.15;
    box-shadow: 6px 6px 0 #14231B; white-space: nowrap;
  }
  .cm-hpill.tl { position: absolute; left: 72px; top: 44px; z-index: 9; }
  .cm-hpill-stack {
    position: absolute; right: 72px; bottom: 44px; z-index: 9;
    display: flex; flex-direction: column; align-items: flex-end; gap: 12px;
  }
  .cm-hpill.ink     { background: #14231B; color: #F7F2E8; }
  .cm-hpill.pine    { background: #145A32; color: #F7F2E8; }
  .cm-hpill.crimson { background: #C62828; color: #F7F2E8; }
  .cm-hpill.gold    { background: #F2B705; color: #14231B; }
  .cm-hpill.ice     { background: #D6EAF8; color: #14231B; }
  .cm-hpill.cream   { background: #F7F2E8; color: #14231B; }

  .cm-card-feat {
    position: absolute; background: #F7F2E8; border: 5px solid #14231B; border-radius: 24px;
    box-shadow: 12px 12px 0 #C62828, 12px 12px 0 3px #14231B; overflow: hidden; z-index: 4;
  }
  .cm-card {
    position: absolute; background: #EAE0CF; border: 5px solid #14231B; border-radius: 24px;
    box-shadow: 10px 10px 0 #14231B; overflow: visible; z-index: 4;
  }
  .candy-strip {
    width: 100%; height: 12px;
    background: repeating-linear-gradient(-45deg, #C62828 0 14px, #F7F2E8 14px 28px);
    border-bottom: 4px solid #14231B;
  }
  .tape-strip {
    position: absolute; top: -15px; left: 50%; transform: translateX(-50%);
    width: 112px; height: 28px; border-radius: 8px; border: 3.5px solid #14231B; z-index: 8;
  }
  .ill-img {
    position: absolute; display: block; object-fit: contain; pointer-events: none;
    filter: drop-shadow(10px 14px 0 rgba(20,35,27,0.22)); z-index: 6;
  }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
`;

function wrapSceneHtml({ numStr, title, dur, bodyHtml, extraCss = "", scriptInner = "", isPineBg = false }) {
  const snow = snowflakeLayerHtml(isPineBg);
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
  <div class="cm-canvas ${isPineBg ? "cm-outro" : ""}" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    ${snow.html}
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    ${isPineBg ? "" : `<div class="noel-holly" data-layout-allow-overlap data-layout-allow-occlusion>${HOLLY_SVG}</div>`}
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
  const dur = ${dur.toFixed(3)};
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, d = 0.36, ease = 'back.out(1.45)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.18) {
      tl.fromTo(el, fromVars, { ...toVars, duration: d, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: d, ease, immediateRender: false }, t);
    }
  };
  const drawPath = (sel, t, d = 0.75, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 650;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: d, ease }, t);
  };
  const spinGear = (sel, degTotal, startT = 0) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const cx = el.getAttribute('data-cx');
    const cy = el.getAttribute('data-cy');
    const origin = (cx && cy) ? (cx + ' ' + cy) : 'center center';
    tl.to(el, { rotation: degTotal, duration: Math.max(0.5, dur - startT), ease: 'none', svgOrigin: origin }, startT);
  };
  const livingBob = (sel, startT, dy = -10, rot = 1.4, period = 3.2) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const rem = dur - startT - 0.35;
    if (rem < period) return;
    const cycles = Math.max(1, Math.floor(rem / period));
    const half = period / 2;
    for (let i = 0; i < cycles; i++) {
      const bt = startT + i * period;
      tl.to(el, { y: dy, rotation: rot, duration: half, ease: 'sine.inOut' }, bt);
      tl.to(el, { y: 0, rotation: 0, duration: half, ease: 'sine.inOut' }, bt + half);
    }
  };
  ${snow.js}
  ${scriptInner}
  tl.set(scope, { opacity: 1 }, dur);
  window.__timelines["scene-${numStr}"] = tl;
})();
</script>
</template>
</body>
</html>`;
}

const SHOT_MAP = Object.fromEntries(
  TL_DATA.shots.map((s) => [String(s.num).padStart(2, "0"), { ...s, dur: +(s.vout - s.vin).toFixed(3) }])
);

// --- 21 B-Roll Hero Scenes (Wayback Noel Rounded Window ~72%) ---
function buildBrollHeroScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.05, "whoosh");
  const tlVar = regVar(`s${n}_tl`, `Cảnh ${n} — Nhãn trên`, cfg.topLeft.text);
  queueSfx(st, cfg.topLeft.t, cfg.topLeft.sfx || "pop");

  const brHtml = cfg.botRight.map((p, idx) => {
    const pVar = regVar(`s${n}_br${idx + 1}`, `Cảnh ${n} — Nhãn phải ${idx + 1}`, p.text);
    queueSfx(st, p.t, p.sfx || "pop");
    return `<div class="cm-hpill ${p.cls}" id="s${n}-br-${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
  }).join("");

  const brJs = cfg.botRight.map((p, idx) =>
    `popIn('#s${n}-br-${idx}', ${p.t.toFixed(2)}, { x: 26, scale: 0.92 }, { x: 0, scale: 1 }, 0.36);`
  ).join("\n  ");

  const extraHtml = cfg.extraHtml || "";
  const extraJs = cfg.extraJs || "";

  const bodyHtml = `
    <div class="cm-wayb-win" id="s${n}-win" data-layout-allow-overlap style="left:168px;top:92px;width:1584px;height:892px;">
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <div class="cm-hpill tl ${cfg.topLeft.cls}" id="s${n}-tl" data-layout-allow-overlap data-layout-allow-occlusion>
      ${cfg.topLeft.icon || ""}<span data-var-text="${tlVar}">${esc(cfg.topLeft.text)}</span>
    </div>
    ${extraHtml}
    <div class="cm-hpill-stack" data-layout-allow-overlap data-layout-allow-occlusion>
      ${brHtml}
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.97 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);
  popIn('#s${n}-tl', ${cfg.topLeft.t.toFixed(2)}, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.34);
  ${brJs}
  ${extraJs}`;

  return wrapSceneHtml({ numStr: n, title: cfg.topLeft.text, dur, bodyHtml, scriptInner });
}

// 10x10 mini 67-cell USA share badge for Shot #26
function buildGrid67Html() {
  let rects = "";
  for (let i = 0; i < 100; i++) {
    const col = i % 10;
    const row = Math.floor(i / 10);
    const x = 18 + col * 16;
    const y = 18 + row * 14;
    const fill = i < 67 ? "#C62828" : "#EAE0CF";
    rects += `<rect class="g67-cell" x="${x}" y="${y}" width="12" height="10" rx="2" fill="${fill}" stroke="#14231B" stroke-width="1.3"/>`;
  }
  return `<div id="s26-grid67" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:72px;bottom:44px;width:246px;height:186px;background:#F7F2E8;border:4px solid #14231B;border-radius:18px;box-shadow:7px 7px 0 #14231B;z-index:9;overflow:hidden;">
    <svg viewBox="0 0 246 186" width="246" height="186" data-layout-allow-overlap>
      ${rects}
      <rect x="184" y="18" width="48" height="136" rx="10" fill="#14231B"/>
      <text x="208" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#F2B705">67%</text>
    </svg>
  </div>`;
}

const HERO_BROLL_CONFIGS = [
  { shot: "01", topLeft: { text: "2007 → 2026 • ~50 MẪU iPHONE", cls: "ink", icon: ICONS.phone, t: 0.40, sfx: "pop" },
    botRight: [{ text: "DOANH THU HÀNG TRĂM TỶ USD", cls: "gold", icon: ICONS.star, t: 7.20, sfx: "ding" }] },
  { shot: "04", topLeft: { text: "#1 • iPHONE 6 & 6 PLUS (2014)", cls: "gold", icon: ICONS.crown, t: 0.50, sfx: "pop" },
    botRight: [
      { text: "> 222 TRIỆU MÁY", cls: "crimson", t: 5.20, sfx: "ding" },
      { text: "ĐẾ CHẾ APPLE TOÀN CẦU", cls: "pine", t: 10.80, sfx: "ping" },
    ] },
  { shot: "05", topLeft: { text: "APPLE: BẢO THỦ 3,5\" – 4\"", cls: "ink", t: 1.20, sfx: "pop" },
    botRight: [{ text: "CHÂU Á: MÀN LỚN SAMSUNG", cls: "crimson", t: 8.20, sfx: "warn" }] },
  { shot: "06", topLeft: { text: "TIM COOK PHÁ BỎ LỜI NGUYỀN", cls: "ink", t: 0.50, sfx: "slam" },
    botRight: [
      { text: "iPHONE 6: 4,7 INCH", cls: "gold", t: 3.00, sfx: "pop" },
      { text: "6 PLUS: 5,5 INCH", cls: "pine", t: 5.10, sfx: "pop" },
    ] },
  { shot: "07", topLeft: { text: "#1 CẢM ỨNG: >222 TRIỆU", cls: "gold", icon: ICONS.crown, t: 1.80, sfx: "ding" },
    botRight: [{ text: "CHỈ SAU NOKIA 1100 & 1110", cls: "ink", t: 7.90, sfx: "pop" }] },
  { shot: "08", topLeft: { text: "PHỐT DỄ CONG BENDGATE", cls: "crimson", t: 2.60, sfx: "warn" },
    botRight: [{ text: "TÁI SẢN XUẤT NĂM 2017", cls: "pine", t: 5.80, sfx: "ping" }] },
  { shot: "09", topLeft: { text: "#2 • iPHONE 6S & 6S PLUS (2015)", cls: "pine", icon: ICONS.star, t: 0.50, sfx: "pop" },
    botRight: [
      { text: "~174 TRIỆU MÁY", cls: "gold", t: 4.80, sfx: "ding" },
      { text: "BẢN \"S\" HOÀN HẢO NHẤT", cls: "ink", t: 8.00, sfx: "pop" },
    ] },
  { shot: "10", topLeft: { text: "NHÔM SERIES 7000 CỨNG CÁP", cls: "pine", icon: ICONS.check, t: 5.40, sfx: "pop" },
    botRight: [{ text: "DẬP TẮT NỖI LO CONG MÁY", cls: "crimson", icon: ICONS.cross, t: 7.40, sfx: "slam" }] },
  { shot: "12", topLeft: { text: "#3 • iPHONE 7 & 7 PLUS (2016)", cls: "crimson", t: 0.50, sfx: "pop" },
    botRight: [
      { text: "~160 TRIỆU MÁY", cls: "pine", t: 5.00, sfx: "ding" },
      { text: "\"LÒNG DŨNG CẢM\" BỎ 3.5MM", cls: "gold", t: 13.80, sfx: "notify" },
    ] },
  { shot: "13", topLeft: { text: "NÂNG CẤP THIẾT THỰC", cls: "ink", t: 1.20, sfx: "pop" },
    botRight: [
      { text: "IP67 • LOA STEREO • HOME LỰC", cls: "pine", t: 4.20, sfx: "click" },
      { text: "CAMERA KÉP XÓA PHÔNG", cls: "gold", t: 11.00, sfx: "ping" },
    ] },
  { shot: "14", topLeft: { text: "AIRPODS • NGÀNH TỶ ĐÔ MỚI", cls: "gold", icon: ICONS.star, t: 2.80, sfx: "sparkle" },
    botRight: [{ text: "APPLE ĐI ĐẦU XU HƯỚNG", cls: "pine", t: 10.50, sfx: "ding" }] },
  { shot: "15", topLeft: { text: "#4 • iPHONE 11 SERIES (2019)", cls: "pine", icon: ICONS.star, t: 0.50, sfx: "pop" },
    botRight: [
      { text: "~159,2 TRIỆU MÁY", cls: "gold", t: 5.70, sfx: "ding" },
      { text: "\"iPHONE QUỐC DÂN\" TAI THỎ", cls: "ink", t: 7.80, sfx: "pop" },
    ] },
  { shot: "17", topLeft: { text: "#1 THẾ GIỚI 2020 • TRỤ ĐẾN 2023", cls: "gold", icon: ICONS.crown, t: 1.50, sfx: "ding" },
    botRight: [{ text: "BỀN BỈ TỚI 2026", cls: "pine", t: 14.60, sfx: "ping" }] },
  { shot: "18", topLeft: { text: "#5 • iPHONE X (2017) • ~63M", cls: "ink", t: 0.60, sfx: "pop" },
    botRight: [{ text: "KHÔNG HOME • OLED • FACE ID", cls: "gold", t: 19.10, sfx: "ding" }] },
  { shot: "19", topLeft: { text: "$999 • MẶT BẰNG NGHÌN ĐÔ", cls: "crimson", t: 1.20, sfx: "slam" },
    botRight: [
      { text: "XR/XS: 151,1 TRIỆU MÁY", cls: "pine", t: 10.50, sfx: "ding" },
      { text: "RIÊNG iPHONE XR: 77,4 TRIỆU", cls: "gold", t: 15.50, sfx: "ping" },
    ] },
  { shot: "21", topLeft: { text: "#6 • iPHONE 12 SERIES (2020)", cls: "ink", t: 0.60, sfx: "pop" },
    botRight: [
      { text: "VIỀN PHẲNG • 5G • MAGSAFE", cls: "gold", t: 14.50, sfx: "click" },
      { text: "> 100 TRIỆU MÁY", cls: "pine", t: 20.60, sfx: "ding" },
    ] },
  { shot: "22", topLeft: { text: "iPHONE 13: PIN CẢI THIỆN • 120HZ PRO", cls: "pine", t: 1.80, sfx: "pop" },
    botRight: [{ text: "CANALYS 2024: TOP #10 THẾ GIỚI", cls: "gold", icon: ICONS.crown, t: 10.20, sfx: "ding" }] },
  { shot: "24", topLeft: { text: "#7 • KỶ NGUYÊN DOANH THU (2023–2026)", cls: "ink", t: 0.80, sfx: "pop" },
    botRight: [{ text: "iPHONE 15 USB-C • #1 2024", cls: "gold", icon: ICONS.crown, t: 14.50, sfx: "ding" }] },
  { shot: "25", topLeft: { text: "QUÉT SẠCH TOP 3 THẾ GIỚI 2025", cls: "pine", icon: ICONS.crown, t: 0.80, sfx: "ding" },
    botRight: [{ text: "16 • 16 PRO MAX • 16 PRO", cls: "gold", t: 4.40, sfx: "sparkle" }] },
  { shot: "26", topLeft: { text: "iPHONE 17 SERIES: +16% QUÝ ĐẦU", cls: "pine", icon: ICONS.trend, t: 3.00, sfx: "ding" },
    botRight: [{ text: "67% THỊ PHẦN MỸ (Q4/2025)", cls: "crimson", t: 10.50, sfx: "slam" }],
    extraHtml: buildGrid67Html(),
    extraJs: `popIn('#s26-grid67', 10.50, { y: 36, scale: 0.85 }, { y: 0, scale: 1 }, 0.42);` },
  { shot: "29", topLeft: { text: "NĂM 2026 • CHIA NHỎ DANH MỤC", cls: "ink", t: 0.80, sfx: "pop" },
    botRight: [{ text: "THƯỜNG • e • AIR • PRO • PRO MAX • DUO", cls: "gold", t: 6.20, sfx: "ping" }] },
];

// =========================================================================
// 10 FULL MOTION SCENES (HYBRID 2.5D + RIGGED SVG)
// =========================================================================

// Shot #02: Trophy 222M + Mechanical Odometer Drum + Spinning Gears
function buildScene02() {
  const n = "02";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 4.60, "pop");
  queueSfx(st, 10.20, "key");
  queueSfx(st, 11.40, "ding");
  queueSfx(st, 12.30, "pop");
  queueSfx(st, 14.50, "ping");

  const vTitle = regVar("s02_title", "Cảnh 02 — Tiêu đề", "KỶ LỤC NĂM 2014");
  const vAdlib = regVar("s02_adlib", "Cảnh 02 — Điểm nhấn", "SỐ ĐẸP PHẾT NHỈ!");
  const vRank  = regVar("s02_rank",  "Cảnh 02 — Hạng", "#1 CẢM ỨNG");

  const bodyHtml = `
    <div id="s02-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s02-trophy" class="ill-img" src="../assets/illustrations/trophy_iphone_222m.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:96px;width:680px;height:900px;"/>
      <div class="cm-card-feat" id="s02-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:780px;top:126px;width:1060px;height:820px;">
        <div class="candy-strip"></div>
        <svg viewBox="0 0 1060 808" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:calc(100% - 12px);display:block;">
          <g id="s02-g1" data-cx="110" data-cy="118">${svgGearMarkup("s02-gear-l", 110, 118, 54, "#D6EAF8")}</g>
          <g id="s02-g2" data-cx="950" data-cy="118">${svgGearMarkup("s02-gear-r", 950, 118, 54, "#F2B705")}</g>
          <text id="s02-lbl" x="530" y="132" text-anchor="middle" font-size="40" font-weight="900" fill="#14231B" data-var-text="${vTitle}">KỶ LỤC NĂM 2014</text>

          <!-- Mechanical Odometer Housing -->
          <rect x="64" y="206" width="932" height="296" rx="34" fill="#14231B"/>
          <rect x="96" y="238" width="272" height="232" rx="24" fill="#F7F2E8" stroke="#F2B705" stroke-width="6"/>
          <rect x="394" y="238" width="272" height="232" rx="24" fill="#F7F2E8" stroke="#F2B705" stroke-width="6"/>
          <rect x="692" y="238" width="272" height="232" rx="24" fill="#F2B705" stroke="#F7F2E8" stroke-width="6"/>
          <text id="s02-d1" x="232" y="396" text-anchor="middle" font-family="JetBrains Mono" font-size="112" font-weight="800" fill="#14231B">000</text>
          <text id="s02-d2" x="530" y="396" text-anchor="middle" font-family="JetBrains Mono" font-size="112" font-weight="800" fill="#14231B">000</text>
          <text id="s02-d3" x="828" y="396" text-anchor="middle" font-family="JetBrains Mono" font-size="112" font-weight="800" fill="#14231B">000</text>

          <g id="s02-b1">
            <rect x="64" y="566" width="454" height="128" rx="64" fill="#C62828" stroke="#14231B" stroke-width="6"/>
            <text x="291" y="644" text-anchor="middle" font-size="36" font-weight="900" fill="#F7F2E8" data-var-text="${vAdlib}">SỐ ĐẸP PHẾT NHỈ!</text>
          </g>
          <g id="s02-b2">
            <rect x="546" y="566" width="450" height="128" rx="28" fill="#145A32" stroke="#14231B" stroke-width="6"/>
            <text x="771" y="644" text-anchor="middle" font-size="36" font-weight="900" fill="#F2B705" data-var-text="${vRank}">#1 CẢM ỨNG</text>
          </g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s02-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s02-trophy', 0.20, { x: -70, scale: 0.88 }, { x: 0, scale: 1 }, 0.55);
  livingBob('#s02-trophy', 1.0, -10, 1.4, 3.2);
  popIn('#s02-card', 0.25, { x: 60, scale: 0.94 }, { x: 0, scale: 1 }, 0.50);
  tl.set('#s02-gear-l', { attr: { 'data-cx': 110, 'data-cy': 118 } }, 0);
  tl.set('#s02-gear-r', { attr: { 'data-cx': 950, 'data-cy': 118 } }, 0);
  tl.to(q('#s02-gear-l'), { rotation: 360, duration: dur, ease: 'none', svgOrigin: '110 118' }, 0);
  tl.to(q('#s02-gear-r'), { rotation: -360, duration: dur, ease: 'none', svgOrigin: '950 118' }, 0);
  popIn('#s02-lbl', 4.60, { y: -16 }, { y: 0 }, 0.34);
  const odo = { v: 0 };
  const d1 = q('#s02-d1'), d2 = q('#s02-d2'), d3 = q('#s02-d3');
  const setOdo = (val) => {
    const k = Math.min(222, Math.round(val));
    d1.textContent = String(k).padStart(3, '0');
    d2.textContent = k === 0 ? '000' : (k >= 222 ? '000' : String((k * 17) % 1000).padStart(3, '0'));
    d3.textContent = k === 0 ? '000' : (k >= 222 ? '000' : String((k * 43) % 1000).padStart(3, '0'));
  };
  setOdo(0);
  tl.to(odo, { v: 222, duration: 1.20, ease: 'power2.out', onUpdate: () => setOdo(odo.v) }, 10.20);
  popIn('#s02-b1', 12.30, { scale: 0.78, y: 20 }, { scale: 1, y: 0 }, 0.38);
  popIn('#s02-b2', 14.50, { scale: 0.85, y: 20 }, { scale: 1, y: 0 }, 0.38);
  `;

  return wrapSceneHtml({ numStr: n, title: "Kỷ lục 222 triệu máy năm 2014", dur, bodyHtml, scriptInner });
}

// Shot #03: Editorial Red-String Detective Collage
function buildScene03() {
  const n = "03";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 2.10, "ding");
  queueSfx(st, 9.20, "pop");
  queueSfx(st, 12.20, "slam");

  const vTop = regVar("s03_top", "Cảnh 03 — Tiêu đề", "TOP 7 iPHONE LỊCH SỬ (2007–2026)");
  const vL   = regVar("s03_left", "Cảnh 03 — Hồ sơ 1", "CÔNG THỨC ĐẠI THẮNG?");
  const vR   = regVar("s03_right", "Cảnh 03 — Hồ sơ 2", "VÌ SAO 222M BẤT TỬ?");

  const bodyHtml = `
    <div id="s03-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:3;">
        <defs>
          <clipPath id="s03-clip-l"><rect id="s03-crect-l" x="960" y="0" width="0" height="1080"/></clipPath>
          <clipPath id="s03-clip-r"><rect id="s03-crect-r" x="960" y="0" width="0" height="1080"/></clipPath>
        </defs>
        <path d="M 960 520 C 740 520, 620 390, 410 470" fill="none" stroke="#C62828" stroke-width="11" stroke-dasharray="22 14" stroke-linecap="round" clip-path="url(#s03-clip-l)"/>
        <path d="M 960 520 C 1180 520, 1300 600, 1510 540" fill="none" stroke="#C62828" stroke-width="11" stroke-dasharray="22 14" stroke-linecap="round" clip-path="url(#s03-clip-r)"/>
        <circle id="s03-pin" cx="960" cy="116" r="22" fill="#C62828" stroke="#14231B" stroke-width="5"/>
      </svg>

      <div class="cm-hpill gold" id="s03-top" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;top:54px;margin-left:-410px;width:820px;justify-content:center;font-size:32px;padding:18px 34px;box-shadow:8px 8px 0 #14231B;z-index:8;">
        ${ICONS.star}<span data-var-text="${vTop}">TOP 7 iPHONE LỊCH SỬ (2007–2026)</span>
      </div>

      <div class="cm-card" id="s03-card-l" data-layout-allow-overlap data-layout-allow-occlusion style="left:76px;top:314px;width:540px;height:490px;background:#D6EAF8;padding:48px 32px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;z-index:5;">
        <div class="tape-strip" style="background:#F2B705;"></div>
        <div style="font-size:48px;font-weight:900;line-height:1.22;color:#14231B;" data-var-text="${vL}">CÔNG THỨC ĐẠI THẮNG?</div>
      </div>

      <img id="s03-detective" class="ill-img" src="../assets/illustrations/detective_iphone_case.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:648px;top:248px;width:624px;height:624px;z-index:7;"/>

      <div class="cm-card" id="s03-card-r" data-layout-allow-overlap data-layout-allow-occlusion style="right:76px;top:352px;width:540px;height:490px;background:#EAE0CF;padding:48px 32px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;z-index:5;">
        <div class="tape-strip" style="background:#C62828;"></div>
        <div style="font-size:48px;font-weight:900;line-height:1.22;color:#C62828;" data-var-text="${vR}">VÌ SAO 222M BẤT TỬ?</div>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s03-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  tl.set(q('#s03-card-l'), { rotation: -3 }, 0);
  tl.set(q('#s03-card-r'), { rotation: 3 }, 0);
  popIn('#s03-detective', 0.20, { scale: 0.82, y: 24 }, { scale: 1, y: 0 }, 0.50);
  livingBob('#s03-detective', 1.0, -10, 1.3, 3.2);
  popIn('#s03-top', 2.10, { y: -24, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s03-pin', 2.10, { scale: 0 }, { scale: 1 }, 0.30);
  tl.to(q('#s03-crect-l'), { attr: { x: 0, width: 960 }, duration: 0.85, ease: 'power2.out' }, 8.60);
  popIn('#s03-card-l', 9.20, { x: -40, scale: 0.9 }, { x: 0, scale: 1, rotation: -3 }, 0.45);
  tl.to(q('#s03-crect-r'), { attr: { x: 960, width: 960 }, duration: 0.85, ease: 'power2.out' }, 11.60);
  popIn('#s03-card-r', 12.20, { x: 40, scale: 0.9 }, { x: 0, scale: 1, rotation: 3 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: "Điều tra công thức 222M bất tử", dur, bodyHtml, scriptInner });
}

// Shot #11: Technical CAD Panel + 3.5mm Jack Illustration (ZERO "BLUEPRINT X-RAY" text!)
function buildScene11() {
  const n = "11";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.45, "pop");
  queueSfx(st, 4.80, "click");
  queueSfx(st, 7.20, "ping");
  queueSfx(st, 11.00, "whoosh");
  queueSfx(st, 14.60, "ding");

  const vHdr = regVar("s11_hdr", "Cảnh 11 — Tiêu đề hộp phần cứng", "iPHONE 6S (2015) • NÂNG CẤP PHẦN CỨNG");
  const vJack = regVar("s11_jack", "Cảnh 11 — Cổng 3.5mm", "JACK 3.5MM CUỐI CÙNG");

  const bodyHtml = `
    <div id="s11-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div id="s11-box" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:64px;top:72px;width:1104px;height:936px;border-radius:28px;border:5px solid #14231B;background:#071426;box-shadow:12px 12px 0 #14231B;overflow:hidden;z-index:4;">
        <svg viewBox="0 0 1104 936" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          <path d="M0,190 H1104 M0,380 H1104 M0,570 H1104 M0,760 H1104 M220,0 V936 M440,0 V936 M660,0 V936 M880,0 V936" stroke="#38BDF8" stroke-width="2" opacity="0.16"/>
          <text id="s11-hdr" x="56" y="88" font-family="JetBrains Mono" font-size="33" font-weight="800" fill="#38BDF8" data-var-text="${vHdr}">iPHONE 6S (2015) • NÂNG CẤP PHẦN CỨNG</text>
          <g id="s11-ram">
            <rect x="64" y="148" width="468" height="288" rx="28" fill="#0B203B" stroke="#F2B705" stroke-width="6"/>
            <text x="298" y="276" text-anchor="middle" font-size="64" font-weight="900" fill="#F2B705">RAM 2GB</text>
            <text x="298" y="348" text-anchor="middle" font-size="34" font-weight="800" fill="#BAE6FD">MƯỢT 6–7 NĂM</text>
          </g>
          <g id="s11-tid">
            <rect x="572" y="148" width="468" height="288" rx="28" fill="#0B203B" stroke="#38BDF8" stroke-width="6"/>
            <text x="806" y="276" text-anchor="middle" font-size="52" font-weight="900" fill="#F7F2E8">TOUCH ID 2</text>
            <text x="806" y="348" text-anchor="middle" font-size="34" font-weight="800" fill="#7DD3FC">SIÊU NHẠY</text>
          </g>
          <g id="s11-cam">
            <rect x="64" y="486" width="976" height="316" rx="30" fill="#0F2D4E" stroke="#38BDF8" stroke-width="6"/>
            <text x="552" y="628" text-anchor="middle" font-size="66" font-weight="900" fill="#F7F2E8">CAMERA 12MP • QUAY 4K</text>
            <text x="552" y="704" text-anchor="middle" font-size="34" font-weight="800" fill="#38BDF8">LẦN ĐẦU TRÊN iPHONE</text>
          </g>
          <rect id="s11-laser" x="32" y="460" width="1040" height="5" rx="2.5" fill="#38BDF8" opacity="0.38"/>
        </svg>
      </div>

      <img id="s11-jack-img" class="ill-img" src="../assets/illustrations/iphone6s_headphone_jack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="right:68px;top:116px;width:650px;height:650px;"/>
      <div class="cm-hpill crimson" id="s11-jack-pill" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:84px;bottom:86px;font-size:34px;padding:20px 38px;box-shadow:8px 8px 0 #14231B;z-index:9;">
        <span data-var-text="${vJack}">JACK 3.5MM CUỐI CÙNG</span>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s11-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s11-box', 0.10, { x: -40, scale: 0.95 }, { x: 0, scale: 1 }, 0.45);
  popIn('#s11-ram', 0.45, { scale: 0.86, y: 18 }, { scale: 1, y: 0 }, 0.40);
  popIn('#s11-tid', 4.80, { scale: 0.86, y: 18 }, { scale: 1, y: 0 }, 0.40);
  popIn('#s11-cam', 7.20, { scale: 0.90, y: 24 }, { scale: 1, y: 0 }, 0.45);
  for (let i = 0; i < 4; i++) {
    const bt = 0.5 + i * 4.2;
    tl.fromTo(q('#s11-laser'), { y: -320 }, { y: 400, duration: 4.0, ease: 'sine.inOut' }, bt);
  }
  popIn('#s11-jack-img', 11.00, { x: 80, scale: 0.86 }, { x: 0, scale: 1 }, 0.55);
  livingBob('#s11-jack-img', 11.80, -10, 1.5, 3.0);
  popIn('#s11-jack-pill', 14.60, { y: 24, scale: 0.86 }, { y: 0, scale: 1 }, 0.42);
  `;

  return wrapSceneHtml({ numStr: n, title: "iPhone 6s nâng cấp toàn diện & jack 3.5mm cuối", dur, bodyHtml, scriptInner });
}

// Shot #16: Gift Box + Rigged SVG Balance Scale $749 -> $699
function buildScene16() {
  const n = "16";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 6.20, "ding");
  queueSfx(st, 13.50, "slam");
  queueSfx(st, 19.40, "pop");
  queueSfx(st, 21.20, "pop");
  queueSfx(st, 23.40, "pop");
  queueSfx(st, 24.80, "sparkle");

  const v102 = regVar("s16_102", "Cảnh 16 — Nhãn 102M", "102 TRIỆU iPHONE 11 THƯỜNG");

  const bodyHtml = `
    <div id="s16-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s16-gift" class="ill-img" src="../assets/illustrations/gift_tag_scissors_iphone11.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:46px;top:110px;width:740px;height:590px;"/>
      <div class="cm-hpill pine" id="s16-102" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:76px;bottom:88px;font-size:34px;padding:20px 34px;z-index:9;">
        ${ICONS.crown}<span data-var-text="${v102}">102 TRIỆU iPHONE 11 THƯỜNG</span>
      </div>

      <div class="cm-card-feat" id="s16-card" data-layout-allow-overlap data-layout-allow-occlusion style="right:68px;top:76px;width:1010px;height:920px;">
        <div class="candy-strip"></div>
        <svg viewBox="0 0 1010 908" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:calc(100% - 12px);display:block;">
          <polygon points="505,216 456,458 554,458" fill="#14231B"/>
          <rect x="372" y="446" width="266" height="36" rx="18" fill="#14231B"/>
          <g id="s16-beam">
            <line x1="176" y1="216" x2="834" y2="216" stroke="#14231B" stroke-width="18" stroke-linecap="round"/>
            <circle cx="505" cy="216" r="24" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
            <rect x="92" y="252" width="228" height="118" rx="24" fill="#EAE0CF" stroke="#14231B" stroke-width="6"/>
            <text x="206" y="326" text-anchor="middle" font-size="42" font-weight="900" fill="#14231B" text-decoration="line-through">$749 XR</text>
            <rect x="690" y="252" width="228" height="118" rx="24" fill="#F2B705" stroke="#14231B" stroke-width="7"/>
            <text x="804" y="328" text-anchor="middle" font-size="52" font-weight="900" fill="#C62828">$699</text>
          </g>

          <g id="s16-f1">
            <rect x="64" y="534" width="420" height="126" rx="26" fill="#D6EAF8" stroke="#14231B" stroke-width="6"/>
            <text x="274" y="612" text-anchor="middle" font-size="36" font-weight="900" fill="#14231B">GÓC SIÊU RỘNG</text>
          </g>
          <g id="s16-f2">
            <rect x="526" y="534" width="420" height="126" rx="26" fill="#14231B"/>
            <text x="736" y="612" text-anchor="middle" font-size="36" font-weight="900" fill="#F2B705">NIGHT MODE</text>
          </g>
          <g id="s16-f3">
            <rect x="64" y="694" width="420" height="126" rx="26" fill="#145A32" stroke="#14231B" stroke-width="6"/>
            <text x="274" y="772" text-anchor="middle" font-size="36" font-weight="900" fill="#F7F2E8">PIN TRÂU</text>
          </g>
          <g id="s16-f4">
            <rect x="526" y="694" width="420" height="126" rx="26" fill="#C62828" stroke="#14231B" stroke-width="6"/>
            <text x="736" y="772" text-anchor="middle" font-size="36" font-weight="900" fill="#F7F2E8">MÀU PASTEL</text>
          </g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s16-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s16-gift', 0.25, { x: -60, scale: 0.88 }, { x: 0, scale: 1 }, 0.50);
  livingBob('#s16-gift', 1.0, -9, 1.4, 3.2);
  popIn('#s16-card', 0.30, { x: 50, scale: 0.94 }, { x: 0, scale: 1 }, 0.50);
  popIn('#s16-102', 6.20, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
  tl.to(q('#s16-beam'), { rotation: 11, duration: 0.95, ease: 'back.out(1.6)', svgOrigin: '505 216' }, 13.50);
  popIn('#s16-f1', 19.40, { scale: 0.85, y: 18 }, { scale: 1, y: 0 }, 0.35);
  popIn('#s16-f2', 21.20, { scale: 0.85, y: 18 }, { scale: 1, y: 0 }, 0.35);
  popIn('#s16-f3', 23.40, { scale: 0.85, y: 18 }, { scale: 1, y: 0 }, 0.35);
  popIn('#s16-f4', 24.80, { scale: 0.85, y: 18 }, { scale: 1, y: 0 }, 0.38);
  `;

  return wrapSceneHtml({ numStr: n, title: "Công thức iPhone 11 $699", dur, bodyHtml, scriptInner });
}

// Shot #20: iPhone X Cracked Halo + Rigged Pressure Gauge $1,000
function buildScene20() {
  const n = "20";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 10.00, "warn");
  queueSfx(st, 13.50, "click");
  queueSfx(st, 18.80, "slam");

  const vErr = regVar("s20_err", "Cảnh 20 — Lỗi thế hệ đầu", "OLED ĐẸP • LỖI THẾ HỆ ĐẦU");
  const vMax = regVar("s20_max", "Cảnh 20 — Ngưỡng $1.000", "$1.000 → PHÁ VỠ (2026)");

  const bodyHtml = `
    <div id="s20-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div class="cm-card" id="s20-left" data-layout-allow-overlap data-layout-allow-occlusion style="left:72px;top:84px;width:854px;height:912px;background:#D6EAF8;overflow:hidden;">
        <img id="s20-img" class="ill-img" src="../assets/illustrations/iphonex_cracked_halo.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:64px;width:726px;height:564px;"/>
        <div class="cm-hpill crimson" id="s20-err" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;bottom:54px;margin-left:-340px;width:680px;justify-content:center;font-size:32px;padding:20px 32px;">
          ${ICONS.cross}<span data-var-text="${vErr}">OLED ĐẸP • LỖI THẾ HỆ ĐẦU</span>
        </div>
      </div>

      <div class="cm-card-feat" id="s20-right" data-layout-allow-overlap data-layout-allow-occlusion style="right:72px;top:84px;width:854px;height:912px;">
        <svg viewBox="0 0 854 912" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          ${svgGearMarkup("s20-gear1", 168, 194, 58, "#D6EAF8")}
          ${svgGearMarkup("s20-gear2", 686, 566, 58, "#F2B705")}
          <circle cx="427" cy="392" r="260" fill="#F2B705" stroke="#14231B" stroke-width="10"/>
          <circle cx="427" cy="392" r="212" fill="#F7F2E8" stroke="#14231B" stroke-width="8"/>
          <path d="M282 478 A168 168 0 0 1 374 236" fill="none" stroke="#145A32" stroke-width="38"/>
          <path d="M384 230 A168 168 0 0 1 518 252" fill="none" stroke="#F2B705" stroke-width="38"/>
          <path d="M528 262 A168 168 0 0 1 572 478" fill="none" stroke="#C62828" stroke-width="40"/>
          <polygon id="s20-needle" points="415,392 427,226 439,392" fill="#C62828" stroke="#14231B" stroke-width="4"/>
          <circle cx="427" cy="392" r="28" fill="#14231B" stroke="#F2B705" stroke-width="7"/>
          <g id="s20-pill">
            <rect x="64" y="712" width="726" height="140" rx="34" fill="#14231B"/>
            <text x="427" y="798" text-anchor="middle" font-size="42" font-weight="900" fill="#F2B705" data-var-text="${vMax}">$1.000 → PHÁ VỠ (2026)</text>
          </g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s20-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s20-left', 0.25, { x: -50, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
  livingBob('#s20-img', 1.2, -10, 1.2, 3.2);
  popIn('#s20-right', 0.35, { x: 50, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
  tl.to(q('#s20-gear1'), { rotation: 360, duration: dur, ease: 'none', svgOrigin: '168 194' }, 0);
  tl.to(q('#s20-gear2'), { rotation: -360, duration: dur, ease: 'none', svgOrigin: '686 566' }, 0);
  tl.set(q('#s20-needle'), { rotation: -55, svgOrigin: '427 392' }, 0);
  popIn('#s20-err', 10.00, { y: 24, scale: 0.88 }, { y: 0, scale: 1 }, 0.38);
  tl.to(q('#s20-needle'), { rotation: 35, duration: 1.0, ease: 'power2.out', svgOrigin: '427 392' }, 13.50);
  tl.to(q('#s20-needle'), { rotation: 68, duration: 0.6, ease: 'back.out(1.7)', svgOrigin: '427 392' }, 18.80);
  popIn('#s20-pill', 18.80, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "iPhone X OLED lỗi & cột mốc $1.000", dur, bodyHtml, scriptInner });
}

// Shot #23: Overheated Battery iPhone 12 + Mini Caliper Discontinued
function buildScene23() {
  const n = "23";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 4.60, "warn");
  queueSfx(st, 10.50, "slam");
  queueSfx(st, 14.30, "pop");
  queueSfx(st, 18.40, "warn");
  queueSfx(st, 18.80, "ding");

  const bodyHtml = `
    <div id="s23-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s23-img" class="ill-img" src="../assets/illustrations/overheated_battery_mini.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:52px;top:64px;width:740px;height:910px;"/>
      <div class="cm-card-feat" id="s23-card" data-layout-allow-overlap data-layout-allow-occlusion style="right:68px;top:82px;width:990px;height:912px;">
        <svg viewBox="0 0 990 912" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          <g id="s23-therm">
            <rect x="64" y="60" width="862" height="360" rx="34" fill="#EAE0CF" stroke="#14231B" stroke-width="7"/>
            <text x="495" y="136" text-anchor="middle" font-size="38" font-weight="900" fill="#14231B">MÁY CŨ iPHONE 12</text>
            <rect x="120" y="178" width="750" height="82" rx="41" fill="#F7F2E8" stroke="#14231B" stroke-width="6"/>
            <rect id="s23-fill" x="130" y="188" width="634" height="62" rx="31" fill="#C62828"/>
            <text id="s23-10x" x="495" y="356" text-anchor="middle" font-size="44" font-weight="900" fill="#C62828">SẠC 10 LẦN/NGÀY • NÓNG</text>
          </g>

          <g id="s23-mini-box">
            <rect x="64" y="472" width="862" height="378" rx="34" fill="#D6EAF8" stroke="#14231B" stroke-width="7"/>
            <rect x="130" y="528" width="126" height="202" rx="24" fill="#F7F2E8" stroke="#C62828" stroke-width="7"/>
            <text x="193" y="644" text-anchor="middle" font-size="32" font-weight="900" fill="#C62828">MINI</text>
            <line id="s23-slash" x1="130" y1="528" x2="256" y2="730" stroke="#C62828" stroke-width="10" stroke-linecap="round"/>
            <path d="M304 630 H452" stroke="#14231B" stroke-width="9"/>
            <polygon points="474,630 434,608 434,652" fill="#14231B"/>
            <g id="s23-big">
              <rect x="504" y="510" width="368" height="236" rx="28" fill="#145A32" stroke="#14231B" stroke-width="7"/>
              <text x="688" y="614" text-anchor="middle" font-size="42" font-weight="900" fill="#F2B705">KHAI TỬ MINI</text>
              <text x="688" y="680" text-anchor="middle" font-size="32" font-weight="800" fill="#F7F2E8">MÀN TO LÊN NGÔI</text>
            </g>
          </g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s23-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s23-img', 0.25, { x: -60, scale: 0.9 }, { x: 0, scale: 1 }, 0.50);
  livingBob('#s23-img', 1.0, -9, 1.3, 3.2);
  popIn('#s23-card', 0.30, { x: 50, scale: 0.94 }, { x: 0, scale: 1 }, 0.50);
  popIn('#s23-therm', 4.60, { y: -20, scale: 0.92 }, { y: 0, scale: 1 }, 0.40);
  tl.fromTo(q('#s23-fill'), { attr: { width: 48 } }, { attr: { width: 634 }, duration: 2.80, ease: 'power2.out' }, 7.50);
  popIn('#s23-10x', 10.50, { scale: 0.85 }, { scale: 1 }, 0.35);
  popIn('#s23-mini-box', 14.30, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
  drawPath('#s23-slash', 18.40, 0.45, 'power2.out');
  popIn('#s23-big', 18.80, { scale: 0.85, x: 20 }, { scale: 1, x: 0 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Trải nghiệm pin iPhone 12 & khai tử dòng Mini", dur, bodyHtml, scriptInner });
}

// Shot #27: Money Printer Pro Max + Arcing Coins + Candy-Cane Profit Receipt
function buildScene27() {
  const n = "27";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 1.20, "click");
  queueSfx(st, 5.10, "ping");
  queueSfx(st, 9.20, "ding");

  const vTitle = regVar("s27_title", "Cảnh 27 — Hoá đơn", "BẢNG TỔNG KẾT LỢI NHUẬN");

  const bodyHtml = `
    <div id="s27-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s27-printer" class="ill-img" src="../assets/illustrations/money_printer_pro_max.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:48px;top:98px;width:740px;height:886px;"/>

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:8;pointer-events:none;">
        <path id="s27-arc" d="M 616 264 Q 795 96 924 252" fill="none" stroke="#C62828" stroke-width="9" stroke-dasharray="22 14" opacity="0.72"/>
        <g id="s27-c1"><circle cx="716" cy="186" r="34" fill="#F2B705" stroke="#14231B" stroke-width="6"/><text x="716" y="199" text-anchor="middle" font-size="36" font-weight="900" fill="#14231B">$</text></g>
        <g id="s27-c2"><circle cx="792" cy="166" r="36" fill="#F2B705" stroke="#14231B" stroke-width="6"/><text x="792" y="180" text-anchor="middle" font-size="38" font-weight="900" fill="#14231B">$</text></g>
        <g id="s27-c3"><circle cx="866" cy="196" r="32" fill="#F2B705" stroke="#14231B" stroke-width="6"/><text x="866" y="209" text-anchor="middle" font-size="34" font-weight="900" fill="#14231B">$</text></g>
      </svg>

      <div class="cm-card-feat" id="s27-rcp" data-layout-allow-overlap data-layout-allow-occlusion style="right:68px;top:120px;width:980px;height:820px;">
        <div class="candy-strip"></div>
        <div style="padding:48px 58px;">
          <div id="s27-hdr" style="font-family:'JetBrains Mono',monospace;font-weight:900;font-size:46px;border-bottom:6px solid #14231B;padding-bottom:22px;margin-bottom:28px;" data-var-text="${vTitle}">BẢNG TỔNG KẾT LỢI NHUẬN</div>
          <div id="s27-r1" style="display:flex;justify-content:space-between;align-items:baseline;font-family:'JetBrains Mono',monospace;font-size:38px;font-weight:800;padding:30px 0;border-bottom:4px dashed rgba(20,35,27,0.32);">
            <span>SẢN LƯỢNG ĐƠN LẺ</span><span style="color:#14231B;font-weight:900;">&lt; 222M</span>
          </div>
          <div id="s27-r2" style="display:flex;justify-content:space-between;align-items:baseline;font-family:'JetBrains Mono',monospace;font-size:38px;font-weight:800;padding:30px 0;border-bottom:4px dashed rgba(20,35,27,0.32);">
            <span>DÒNG PRO / PRO MAX</span><span style="color:#C62828;font-weight:900;">&gt; $1.000</span>
          </div>
          <div id="s27-res" style="margin-top:46px;padding:32px 42px;background:#145A32;color:#F7F2E8;border:6px solid #14231B;border-radius:26px;display:flex;justify-content:space-between;font-weight:900;font-size:42px;">
            <span>KẾT QUẢ:</span><span style="color:#F2B705;">IN TIỀN KỶ LỤC</span>
          </div>
        </div>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s27-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s27-printer', 0.20, { x: -60, scale: 0.9 }, { x: 0, scale: 1 }, 0.50);
  livingBob('#s27-printer', 1.0, -8, 1.2, 3.0);
  popIn('#s27-rcp', 0.25, { x: 60, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
  popIn('#s27-hdr', 0.80, { y: -14 }, { y: 0 }, 0.30);
  popIn('#s27-r1', 1.20, { x: -24 }, { x: 0 }, 0.35);
  popIn('#s27-r2', 5.10, { x: -24 }, { x: 0 }, 0.38);
  popIn('#s27-c1', 5.40, { y: 40, scale: 0.3 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s27-c2', 6.40, { y: 40, scale: 0.3 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s27-c3', 7.40, { y: 40, scale: 0.3 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s27-res', 9.20, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: "Thế hệ in tiền Pro & Pro Max", dur, bodyHtml, scriptInner });
}

// Shot #28: Perfect Storm 2014 + 3 Rigged Sankey Pipes
function buildScene28() {
  const n = "28";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.50, "pop");
  queueSfx(st, 11.20, "whoosh");
  queueSfx(st, 16.40, "slam");
  queueSfx(st, 19.20, "pop");
  queueSfx(st, 23.10, "pop");
  queueSfx(st, 26.40, "ding");

  const vTop = regVar("s28_top", "Cảnh 28 — Câu hỏi mở", "VÌ SAO KỶ LỤC 222M KHÔNG THỂ PHÁ VỠ?");
  const vEnd = regVar("s28_end", "Cảnh 28 — Chốt cơn bão", "> 222M • KHÔNG LẶP LẠI");

  const bodyHtml = `
    <div id="s28-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div class="cm-hpill gold" id="s28-top" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;top:48px;margin-left:-470px;width:940px;justify-content:center;font-size:32px;padding:18px 34px;z-index:9;">
        ${ICONS.bolt}<span data-var-text="${vTop}">VÌ SAO KỶ LỤC 222M KHÔNG THỂ PHÁ VỠ?</span>
      </div>

      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
        <path id="s28-p1" d="M 738 290 C 906 290, 924 548, 1086 548" fill="none" stroke="#C62828" stroke-width="11" stroke-linecap="round"/>
        <path id="s28-p2" d="M 738 548 L 1086 548" fill="none" stroke="#C62828" stroke-width="11" stroke-linecap="round"/>
        <path id="s28-p3" d="M 738 806 C 906 806, 924 548, 1086 548" fill="none" stroke="#C62828" stroke-width="11" stroke-linecap="round"/>

        <g id="s28-b1">
          <rect x="72" y="196" width="666" height="188" rx="34" fill="#D6EAF8" stroke="#14231B" stroke-width="7"/>
          <text x="405" y="306" text-anchor="middle" font-size="38" font-weight="900" fill="#14231B">1. CHỈ 2 MẪU (6 &amp; 6+)</text>
        </g>
        <g id="s28-b2">
          <rect x="72" y="454" width="666" height="188" rx="34" fill="#F2B705" stroke="#14231B" stroke-width="7"/>
          <text x="405" y="564" text-anchor="middle" font-size="38" font-weight="900" fill="#14231B">2. BÙNG NỔ NGƯỜI MỚI</text>
        </g>
        <g id="s28-b3">
          <rect x="72" y="712" width="666" height="188" rx="34" fill="#EAE0CF" stroke="#14231B" stroke-width="7"/>
          <text x="405" y="822" text-anchor="middle" font-size="38" font-weight="900" fill="#14231B">3. CHU KỲ ĐỔI ~2 NĂM</text>
        </g>
      </svg>

      <img id="s28-storm" class="ill-img" src="../assets/illustrations/perfect_storm_2014.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="right:96px;top:156px;width:716px;height:716px;"/>
      <div class="cm-hpill crimson" id="s28-end" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:180px;bottom:64px;font-size:34px;padding:20px 38px;z-index:9;">
        ${ICONS.crown}<span data-var-text="${vEnd}">&gt; 222M • KHÔNG LẶP LẠI</span>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s28-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s28-top', 0.50, { y: -24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s28-storm', 11.20, { scale: 0.72, rotation: -12 }, { scale: 1, rotation: 0 }, 0.65);
  livingBob('#s28-storm', 12.20, -10, 2.0, 3.0);
  popIn('#s28-end', 16.40, { y: 24, scale: 0.85 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s28-b1', 19.20, { x: -45, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  drawPath('#s28-p1', 19.50, 0.75, 'power2.out');
  popIn('#s28-b2', 23.10, { x: -45, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  drawPath('#s28-p2', 23.40, 0.75, 'power2.out');
  popIn('#s28-b3', 26.40, { x: -45, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  drawPath('#s28-p3', 26.60, 0.65, 'power2.out');
  `;

  return wrapSceneHtml({ numStr: n, title: "Cơn bão hoàn hảo 2014", dur, bodyHtml, scriptInner });
}

// Shot #30: Hourglass + Rigged Gear Lever ASP
function buildScene30() {
  const n = "30";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 3.30, "pop");
  queueSfx(st, 5.60, "click");
  queueSfx(st, 9.90, "slam");
  queueSfx(st, 11.80, "ding");

  const vCycle = regVar("s30_cycle", "Cảnh 30 — Chu kỳ đổi máy", "2 NĂM → 3–4 NĂM ĐỔI MÁY");
  const vGoal  = regVar("s30_goal",  "Cảnh 30 — Mục tiêu cuối", "PHÁ KỶ LỤC LỢI NHUẬN / KHÁCH");

  const bodyHtml = `
    <div id="s30-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s30-hg" class="ill-img" src="../assets/illustrations/hourglass_asp_lever.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:58px;top:88px;width:710px;height:756px;"/>
      <div class="cm-hpill pine" id="s30-cycle" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:98px;bottom:78px;font-size:34px;padding:20px 36px;z-index:9;">
        ${ICONS.clock}<span data-var-text="${vCycle}">2 NĂM → 3–4 NĂM ĐỔI MÁY</span>
      </div>

      <div class="cm-card-feat" id="s30-card" data-layout-allow-overlap data-layout-allow-occlusion style="right:68px;top:82px;width:1010px;height:912px;">
        <svg viewBox="0 0 1010 912" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          ${svgGearMarkup("s30-gear", 156, 118, 48, "#D6EAF8")}
          <text id="s30-hdr" x="560" y="132" text-anchor="middle" font-size="42" font-weight="900" fill="#14231B">MỤC TIÊU APPLE 2026</text>

          <polygon points="505,492 452,698 558,698" fill="#14231B"/>
          <rect x="356" y="682" width="298" height="40" rx="20" fill="#14231B"/>

          <g id="s30-lever">
            <line x1="126" y1="492" x2="884" y2="492" stroke="#14231B" stroke-width="26" stroke-linecap="round"/>
            <circle cx="505" cy="492" r="32" fill="#F2B705" stroke="#14231B" stroke-width="8"/>
            <rect x="58" y="324" width="340" height="142" rx="30" fill="#EAE0CF" stroke="#14231B" stroke-width="7"/>
            <text x="228" y="410" text-anchor="middle" font-size="36" font-weight="900" fill="#C62828">SỐ LƯỢNG ↓</text>
            <rect x="590" y="302" width="360" height="164" rx="30" fill="#F2B705" stroke="#14231B" stroke-width="8"/>
            <text x="770" y="374" text-anchor="middle" font-size="38" font-weight="900" fill="#14231B">GIÁ ASP ↑</text>
            <text x="770" y="428" text-anchor="middle" font-size="32" font-weight="900" fill="#C62828">LỢI NHUẬN ↑</text>
          </g>

          <g id="s30-foot">
            <rect x="92" y="756" width="826" height="110" rx="30" fill="#145A32"/>
            <text x="505" y="826" text-anchor="middle" font-size="38" font-weight="900" fill="#F7F2E8" data-var-text="${vGoal}">PHÁ KỶ LỤC LỢI NHUẬN / KHÁCH</text>
          </g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s30-stage'), { scale: 1 }, { scale: 1.018, duration: dur, ease: 'none' }, 0);
  popIn('#s30-hg', 0.25, { x: -50, scale: 0.9 }, { x: 0, scale: 1 }, 0.45);
  livingBob('#s30-hg', 1.0, -8, 1.2, 3.0);
  popIn('#s30-card', 0.30, { x: 50, scale: 0.94 }, { x: 0, scale: 1 }, 0.45);
  tl.to(q('#s30-gear'), { rotation: 360, duration: dur, ease: 'none', svgOrigin: '156 118' }, 0);
  popIn('#s30-cycle', 3.30, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s30-hdr', 5.60, { y: -18 }, { y: 0 }, 0.35);
  tl.to(q('#s30-lever'), { rotation: -10, duration: 0.90, ease: 'back.out(1.6)', svgOrigin: '505 492' }, 9.90);
  popIn('#s30-foot', 11.80, { y: 24, scale: 0.92 }, { y: 0, scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Đòn bẩy ASP & lợi nhuận trên khách hàng", dur, bodyHtml, scriptInner });
}

// Shot #31: Pine Closing Plate #145A32 + Comment CTA + Outro Wax Seal Stamp
function buildScene31() {
  const n = "31";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.40, "pop");
  queueSfx(st, 3.70, "ping");
  queueSfx(st, 6.50, "pop");
  queueSfx(st, 9.70, "ding");

  const vAsk  = regVar("s31_ask",  "Cảnh 31 — Câu hỏi", "CHIẾC iPHONE \"CHÂN ÁI\" CỦA BẠN LÀ MẪU NÀO?");
  const vBtn  = regVar("s31_btn",  "Cảnh 31 — Nút CTA", "CHIA SẺ NGAY DƯỚI BÌNH LUẬN");
  const vSeal = regVar("s31_seal", "Cảnh 31 — Con dấu Outro", "HẸN GẶP LẠI!");

  const bodyHtml = `
    <div id="s31-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div id="s31-sum" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:72px;top:68px;width:1130px;background:#F7F2E8;border:6px solid #14231B;border-radius:30px;padding:32px 42px;z-index:5;box-shadow:10px 10px 0 #14231B;">
        <div style="font-size:32px;font-weight:900;color:#C62828;margin-bottom:10px;">TOP 7 iPHONE HUYỀN THOẠI</div>
        <div style="font-size:34px;font-weight:900;color:#14231B;line-height:1.38;">6 (222M) • 6s (174M) • 7 (160M) • 11 (159,2M)<br/>X/XR (151,1M) • 12 &amp; 13 (&gt;100M) • 15–17 (Doanh thu)</div>
      </div>

      <div id="s31-cta" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:72px;bottom:76px;width:1130px;height:492px;background:#F2B705;border:7px solid #14231B;border-radius:36px;box-shadow:14px 14px 0 #C62828,14px 14px 0 3px #14231B;padding:48px;z-index:5;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
        <div style="font-size:54px;font-weight:900;color:#14231B;line-height:1.22;" data-var-text="${vAsk}">CHIẾC iPHONE "CHÂN ÁI" CỦA BẠN LÀ MẪU NÀO?</div>
        <div id="s31-btn" data-layout-allow-overlap style="margin-top:38px;background:#14231B;color:#F7F2E8;padding:24px 48px;border-radius:999px;font-size:34px;font-weight:900;" data-var-text="${vBtn}">CHIA SẺ NGAY DƯỚI BÌNH LUẬN</div>
      </div>

      <img id="s31-gift" class="ill-img" src="../assets/illustrations/noel_iphone_hall_of_fame.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="right:76px;top:48px;width:556px;height:660px;"/>

      <div id="s31-seal" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:120px;bottom:72px;width:460px;height:282px;background:#C62828;border:7px solid #F7F2E8;border-radius:36px;z-index:8;display:flex;flex-direction:column;justify-content:center;align-items:center;box-shadow:10px 10px 0 #14231B;">
        <div style="font-size:50px;font-weight:900;color:#F7F2E8;">CẢM ƠN</div>
        <div style="font-size:36px;font-weight:900;color:#F2B705;margin-top:8px;" data-var-text="${vSeal}">HẸN GẶP LẠI!</div>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s31-stage'), { scale: 1 }, { scale: 1.016, duration: dur, ease: 'none' }, 0);
  tl.set(q('#s31-seal'), { rotation: -6 }, 0);
  popIn('#s31-gift', 0.25, { scale: 0.78, y: 24 }, { scale: 1, y: 0 }, 0.55);
  livingBob('#s31-gift', 1.2, -10, 1.3, 3.2);
  popIn('#s31-sum', 0.40, { y: -22 }, { y: 0 }, 0.42);
  popIn('#s31-cta', 3.70, { scale: 0.9, y: 24 }, { scale: 1, y: 0 }, 0.45);
  popIn('#s31-btn', 6.50, { scale: 0.84 }, { scale: 1 }, 0.36);
  popIn('#s31-seal', 9.70, { scale: 1.28 }, { scale: 1, rotation: -6 }, 0.45, 'back.out(1.65)');
  `;

  return wrapSceneHtml({ numStr: n, title: "Tổng kết Top 7 iPhone & Hẹn gặp lại", dur, bodyHtml, scriptInner, isPineBg: true });
}

// =========================================================================
// ASSEMBLE ALL 31 SCENES & PACK SFX
// =========================================================================
const SCENE_OUTS = new Map();
for (const cfg of HERO_BROLL_CONFIGS) {
  SCENE_OUTS.set(cfg.shot, buildBrollHeroScene(cfg));
}
SCENE_OUTS.set("02", buildScene02());
SCENE_OUTS.set("03", buildScene03());
SCENE_OUTS.set("11", buildScene11());
SCENE_OUTS.set("16", buildScene16());
SCENE_OUTS.set("20", buildScene20());
SCENE_OUTS.set("23", buildScene23());
SCENE_OUTS.set("27", buildScene27());
SCENE_OUTS.set("28", buildScene28());
SCENE_OUTS.set("30", buildScene30());
SCENE_OUTS.set("31", buildScene31());

if (SCENE_OUTS.size !== 31) {
  throw new Error(`Expected 31 scenes, got ${SCENE_OUTS.size}`);
}

const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
const ILL_FILES = new Set(fs.readdirSync(ILL_DIR));
let brollRefsVerified = 0;

for (let i = 1; i <= 31; i++) {
  const n = String(i).padStart(2, "0");
  const html = SCENE_OUTS.get(n);
  if (!html) throw new Error(`Missing builder for scene-${n}`);
  for (const m of html.matchAll(/src="\.\.\/assets\/broll\/(shot-\d+\.mp4)"/g)) {
    if (!BROLL_FILES.has(m[1])) throw new Error(`Missing B-roll file: ${m[1]} in scene-${n}`);
    brollRefsVerified++;
  }
  for (const m of html.matchAll(/src="\.\.\/assets\/illustrations\/([^"]+)"/g)) {
    if (!ILL_FILES.has(m[1])) throw new Error(`Missing illustration file: ${m[1]} in scene-${n}`);
  }
  fs.writeFileSync(path.join(COMP_DIR, `scene-${n}.html`), html, "utf-8");
}

// Pack non-overlapping SFX onto Tracks 2, 3, 4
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
  const n = String(sh.num).padStart(2, "0");
  const dur = (sh.vout - sh.vin).toFixed(3);
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="Cảnh ${n}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${dur}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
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
<title>Top 7 Chiếc iPhone Thành Công Nhất Lịch Sử Apple (1920x1080 @ 60fps)</title>
<style>
${ROOT_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #F7F2E8; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #F7F2E8; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1920px; height: 1080px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1920" data-height="1080" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneClipsHtml}
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voice Gốc Master" data-start="0.00" data-duration="${VOICE_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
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

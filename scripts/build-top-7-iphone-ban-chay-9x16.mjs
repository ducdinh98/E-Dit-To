import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/top-7-iphone-ban-chay-9x16");
const COMP_DIR = path.join(ROOT, "compositions");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const TL_JSON = "D:/cache/top-7-iphone-ban-chay-phase2/timeline_master.json";
const SUBS_JSON = path.join(ROOT, "subtitles.json");

fs.mkdirSync(COMP_DIR, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master-9x16.wav");
if (!fs.existsSync(VOICE_PATH)) throw new Error(`Missing 9:16 voice: ${VOICE_PATH}`);

const TL_DATA = JSON.parse(fs.readFileSync(TL_JSON, "utf-8"));
const SUBS_DATA = JSON.parse(fs.readFileSync(SUBS_JSON, "utf-8"));
const TOTAL_DUR = 542.32;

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

for (const [k, s] of Object.entries(SFX_SPEC_MAP)) {
  const fp = path.join(SFX_DIR, s.file);
  if (!fs.existsSync(fp)) throw new Error(`Missing SFX "${k}": ${fp}`);
}

const COMP_VARS = [];
function regVar(key, label, defVal) {
  COMP_VARS.push({ id: key, type: "string", label, default: String(defVal) });
  return key;
}

const RAW_SFX = [];
function queueSfx(sceneStart, tLocal, kind) {
  const spec = SFX_SPEC_MAP[kind];
  if (!spec) throw new Error(`Unknown SFX kind: ${kind}`);
  const start = Number((sceneStart + Math.max(0.02, tLocal)).toFixed(3));
  if (start + spec.dur > TOTAL_DUR - 0.08) return;
  RAW_SFX.push({ start, dur: spec.dur, vol: spec.vol, file: spec.file, label: spec.label });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const ICONS = {
  crown: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M3 18h18v2H3v-2zm0-2l2-9 5 4 2-6 2 6 5-4 2 9H3z"/></svg>`,
  star:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 7.4L22 12l-7.4 2.6L12 22l-2.6-7.4L2 12l7.4-2.6L12 2z"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="3"/><line x1="10" y1="18" x2="14" y2="18"/></svg>`,
  check: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#145A32" stroke="#F7F2E8" stroke-width="1.2"/><path d="M4.5 8.2L7 10.7L11.5 5.5" stroke="#F7F2E8" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="#C62828" stroke="#F7F2E8" stroke-width="1.2"/><path d="M5.2 5.2L10.8 10.8M10.8 5.2L5.2 10.8" stroke="#F7F2E8" stroke-width="2.1" stroke-linecap="round"/></svg>`,
  bolt:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  trend: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
};

const HOLLY_SVG = `<svg width="52" height="42" viewBox="0 0 36 28" fill="none" aria-hidden="true">
  <path d="M16 14C10 6 4 9 3 14c4 3 7 6 13 0z" fill="#1E7A46" stroke="#14231B" stroke-width="2.2"/>
  <path d="M18 14c5-8 12-6 14-1-4 4-8 6-14 1z" fill="#145A32" stroke="#14231B" stroke-width="2.2"/>
  <circle cx="17" cy="14" r="3.4" fill="#C62828" stroke="#14231B" stroke-width="1.8"/>
  <circle cx="13.5" cy="17.5" r="2.8" fill="#C62828" stroke="#14231B" stroke-width="1.8"/>
  <circle cx="20.5" cy="17.5" r="2.8" fill="#C62828" stroke="#14231B" stroke-width="1.8"/>
</svg>`;

function svgGearMarkup(id, cx, cy, r, fillHex) {
  let teeth = "";
  for (let a = 0; a < 360; a += 45) {
    teeth += `<rect x="${cx - 6}" y="${cy - r - 10}" width="12" height="${(r + 10) * 2}" rx="3.5" fill="#14231B" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  return `<g id="${id}" data-layout-allow-overlap data-layout-allow-occlusion>
    ${teeth}
    <circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillHex}" stroke="#14231B" stroke-width="4.5"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.60)}" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
    <circle cx="${cx}" cy="${cy}" r="${Math.max(6, Math.round(r * 0.24))}" fill="#C62828" stroke="#14231B" stroke-width="3"/>
  </g>`;
}

function snowflakeLayerHtml(isPineBg = false) {
  const flakes = [
    { x: 110, y0: 210, drift: 210, r: 13, id: "sf-1" },
    { x: 350, y0: 290, drift: 230, r: 10, id: "sf-2" },
    { x: 640, y0: 225, drift: 205, r: 12, id: "sf-3" },
    { x: 880, y0: 270, drift: 220, r: 11, id: "sf-4" },
    { x: 180, y0: 690, drift: 240, r: 12, id: "sf-5" },
    { x: 520, y0: 760, drift: 220, r: 10, id: "sf-6" },
    { x: 840, y0: 660, drift: 230, r: 13, id: "sf-7" },
    { x: 260, y0: 1040,drift: 200, r: 11, id: "sf-8" },
    { x: 680, y0: 1060,drift: 195, r: 12, id: "sf-9" },
  ];
  const stroke = isPineBg ? "#D6EAF8" : "#8BB8D9";
  const op = isPineBg ? "0.26" : "0.32";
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
    html: `<svg class="noel-snow-layer" viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow style="position:absolute;inset:0;opacity:${op};pointer-events:none;z-index:1;">${inner}</svg>`,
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
    position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden;
    background: #F7F2E8; color: #14231B; font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18; -webkit-font-smoothing: antialiased;
  }
  .cm-canvas { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #F7F2E8; color: #14231B; font-family: 'Be Vietnam Pro', sans-serif; }
  .cm-canvas.cm-dark { background: #14231B; color: #F7F2E8; }
  .cm-canvas.cm-outro { background: #145A32; color: #F7F2E8; }
  .cm-grid-bg {
    position: absolute; inset: 0; pointer-events: none; z-index: 0;
    background-image: linear-gradient(to right, rgba(20,35,27,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,35,27,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image: linear-gradient(to right, rgba(247,242,232,0.085) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,242,232,0.085) 1px, transparent 1px);
  }
  .cm-corner { position: absolute; width: 32px; height: 32px; border-color: #14231B; border-style: solid; pointer-events: none; z-index: 6; }
  .cm-canvas.cm-outro .cm-corner { border-color: #F7F2E8; }
  .cm-corner.tl { top: 215px; left: 40px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 215px; right: 40px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { top: 1265px; left: 40px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .cm-corner.br { top: 1265px; right: 40px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }
  .noel-holly { position: absolute; right: 46px; top: 222px; z-index: 9; pointer-events: none; }

  .v-blur-bg { position: absolute; inset: 0; width: 1080px; height: 1920px; object-fit: cover; filter: blur(36px) brightness(0.42); transform: scale(1.12); pointer-events: none; z-index: 1; }
  .v-scrim { position: absolute; inset: 0; background: rgba(20,35,27,0.30); pointer-events: none; z-index: 2; }
  .v-big-win {
    position: absolute; left: 28px; top: 340px; width: 1024px; height: 576px;
    border-radius: 26px; border: 6px solid #14231B; box-shadow: 10px 10px 0 #C62828, 10px 10px 0 3px #14231B;
    overflow: hidden; background: #14231B; z-index: 4;
  }
  .v-big-win video { width: 100%; height: 100%; object-fit: cover; display: block; }

  .cm-hpill {
    display: inline-flex; align-items: center; gap: 12px; padding: 14px 24px;
    border-radius: 999px; border: 4px solid #14231B; font-size: 25px; font-weight: 900;
    line-height: 1.16; box-shadow: 6px 6px 0 #14231B; white-space: nowrap;
  }
  .v-top-pill { position: absolute; left: 48px; top: 244px; max-width: 840px; z-index: 9; }
  .v-bot-stack { position: absolute; left: 48px; top: 948px; max-width: 740px; display: flex; flex-direction: column; align-items: flex-start; gap: 12px; z-index: 9; }

  .cm-hpill.ink     { background: #14231B; color: #F7F2E8; border-color: #F7F2E8; }
  .cm-hpill.pine    { background: #145A32; color: #F7F2E8; }
  .cm-hpill.crimson { background: #C62828; color: #F7F2E8; }
  .cm-hpill.gold    { background: #F2B705; color: #14231B; }
  .cm-hpill.ice     { background: #D6EAF8; color: #14231B; }
  .cm-hpill.cream   { background: #F7F2E8; color: #14231B; }

  .cm-card-feat {
    position: absolute; background: #F7F2E8; border: 5px solid #14231B; border-radius: 24px;
    box-shadow: 10px 10px 0 #C62828, 10px 10px 0 3px #14231B; overflow: hidden; z-index: 4;
  }
  .cm-card {
    position: absolute; background: #EAE0CF; border: 5px solid #14231B; border-radius: 24px;
    box-shadow: 8px 8px 0 #14231B; overflow: visible; z-index: 4;
  }
  .candy-strip {
    width: 100%; height: 10px;
    background: repeating-linear-gradient(-45deg, #C62828 0 12px, #F7F2E8 12px 24px);
    border-bottom: 3.5px solid #14231B;
  }
  .ill-img { position: absolute; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(8px 12px 0 rgba(20,35,27,0.22)); z-index: 6; }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
`;

function wrapSceneHtml({ numStr, title, dur, bodyHtml, extraCss = "", scriptInner = "", dark = false, pine = false }) {
  const snow = snowflakeLayerHtml(pine);
  const cls = pine ? "cm-outro" : (dark ? "cm-dark" : "");
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>${esc(title)}</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${BASE_CSS}
${extraCss}
</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1080" data-height="1920" data-fps="60" data-duration="${dur.toFixed(3)}">
  <div class="cm-canvas ${cls}" data-layout-allow-overlap>
    ${dark ? "" : `<div class="cm-grid-bg" data-layout-allow-overlap></div>${snow.html}`}
    <div class="cm-corner tl" data-layout-allow-overlap data-layout-allow-safe-zone></div>
    <div class="cm-corner tr" data-layout-allow-overlap data-layout-allow-safe-zone></div>
    <div class="cm-corner bl" data-layout-allow-overlap data-layout-allow-safe-zone></div>
    <div class="cm-corner br" data-layout-allow-overlap data-layout-allow-safe-zone></div>
    ${(dark || pine) ? "" : `<div class="noel-holly" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>${HOLLY_SVG}</div>`}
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
  const dur = ${dur.toFixed(3)};
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, d = 0.36, ease = 'back.out(1.4)') => {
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
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 600;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: d, ease }, t);
  };
  const livingBob = (sel, startT, dy = -8, rot = 1.3, period = 3.2) => {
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
  ${dark ? "" : snow.js}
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
  TL_DATA.shots.map((s) => {
    const vout = s.num === 31 ? TOTAL_DUR : s.vout;
    return [String(s.num).padStart(2, "0"), { ...s, vout, dur: +(vout - s.vin).toFixed(3) }];
  })
);

function buildBrollHeroScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.05, "whoosh");
  const tlVar = regVar(`s${n}_tl`, `Cảnh ${n} — Nhãn trên`, cfg.topLeft.text);
  queueSfx(st, cfg.topLeft.t, cfg.topLeft.sfx || "pop");

  const brHtml = cfg.botRight.map((p, idx) => {
    const pVar = regVar(`s${n}_br${idx + 1}`, `Cảnh ${n} — Nhãn dưới ${idx + 1}`, p.text);
    queueSfx(st, p.t, p.sfx || "pop");
    return `<div class="cm-hpill ${p.cls}" id="s${n}-br-${idx}" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
  }).join("");

  const brJs = cfg.botRight.map((p, idx) =>
    `popIn('#s${n}-br-${idx}', ${p.t.toFixed(2)}, { x: -24, scale: 0.92 }, { x: 0, scale: 1 }, 0.34);`
  ).join("\n  ");

  const bodyHtml = `
    <img class="v-blur-bg" src="../assets/broll-stills/shot-${n}.jpg" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow/>
    <div class="v-scrim" data-layout-allow-overlap></div>
    <div class="v-big-win" id="s${n}-win" data-layout-allow-overlap data-layout-allow-safe-zone>
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap data-layout-allow-safe-zone src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <div class="cm-hpill v-top-pill ${cfg.topLeft.cls}" id="s${n}-tl" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>
      ${cfg.topLeft.icon || ""}<span data-var-text="${tlVar}">${esc(cfg.topLeft.text)}</span>
    </div>
    <div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>
      ${brHtml}
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.96 }, { scale: 1, duration: 0.40, ease: 'power3.out' }, 0);
  popIn('#s${n}-tl', ${cfg.topLeft.t.toFixed(2)}, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.34);
  ${brJs}`;

  return wrapSceneHtml({ numStr: n, title: cfg.topLeft.text, dur, bodyHtml, scriptInner, dark: true });
}

const BROLL_CONFIGS = [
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
      { text: "iPHONE 6: 4,7\" • 6 PLUS: 5,5\"", cls: "gold", t: 3.00, sfx: "pop" },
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
  { shot: "22", topLeft: { text: "iPHONE 13: PIN TỐT • 120HZ PRO", cls: "pine", t: 1.80, sfx: "pop" },
    botRight: [{ text: "CANALYS 2024: TOP #10 THẾ GIỚI", cls: "gold", icon: ICONS.crown, t: 10.20, sfx: "ding" }] },
  { shot: "24", topLeft: { text: "#7 • KỶ NGUYÊN DOANH THU", cls: "ink", t: 0.80, sfx: "pop" },
    botRight: [{ text: "iPHONE 15 USB-C • #1 2024", cls: "gold", icon: ICONS.crown, t: 14.50, sfx: "ding" }] },
  { shot: "25", topLeft: { text: "QUÉT SẠCH TOP 3 THẾ GIỚI 2025", cls: "pine", icon: ICONS.crown, t: 0.80, sfx: "ding" },
    botRight: [{ text: "16 • 16 PRO MAX • 16 PRO", cls: "gold", t: 4.40, sfx: "sparkle" }] },
  { shot: "26", topLeft: { text: "iPHONE 17 SERIES: +16% QUÝ ĐẦU", cls: "pine", icon: ICONS.trend, t: 3.00, sfx: "ding" },
    botRight: [{ text: "67% THỊ PHẦN MỸ (Q4/2025)", cls: "crimson", t: 10.50, sfx: "slam" }] },
  { shot: "29", topLeft: { text: "NĂM 2026 • CHIA 6 DÒNG MÁY", cls: "ink", t: 0.80, sfx: "pop" },
    botRight: [{ text: "THƯỜNG • e • AIR • PRO • PM • DUO", cls: "gold", t: 6.20, sfx: "ping" }] },
];

// =========================================================================
// 10 VERTICAL FULL MOTION SCENES (Hybrid 2.5D + Rigged SVG inside y=220..1260)
// =========================================================================

function buildScene02() {
  const n = "02", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 4.60, "pop"); queueSfx(st, 10.20, "key");
  queueSfx(st, 11.40, "ding"); queueSfx(st, 12.30, "pop"); queueSfx(st, 14.50, "ping");
  const vTitle = regVar("s02_title", "Cảnh 02 — Tiêu đề", "KỶ LỤC NĂM 2014");
  const vAdlib = regVar("s02_adlib", "Cảnh 02 — Điểm nhấn", "SỐ ĐẸP PHẾT NHỈ!");

  const bodyHtml = `
    <div id="s02-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s02-trophy" class="ill-img" src="../assets/illustrations/trophy_iphone_222m.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:295px;top:210px;width:450px;height:520px;"/>
      <div class="cm-card-feat" id="s02-card" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:58px;top:730px;width:900px;height:520px;">
        <div class="candy-strip"></div>
        <svg viewBox="0 0 900 510" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:calc(100% - 10px);display:block;">
          ${svgGearMarkup("s02-gl", 92, 82, 42, "#D6EAF8")}
          ${svgGearMarkup("s02-gr", 808, 82, 42, "#F2B705")}
          <text id="s02-lbl" x="450" y="96" text-anchor="middle" font-size="34" font-weight="900" fill="#14231B" data-var-text="${vTitle}">KỶ LỤC NĂM 2014</text>
          <rect x="48" y="152" width="804" height="202" rx="28" fill="#14231B"/>
          <rect x="74" y="176" width="234" height="154" rx="18" fill="#F7F2E8" stroke="#F2B705" stroke-width="5"/>
          <rect x="333" y="176" width="234" height="154" rx="18" fill="#F7F2E8" stroke="#F2B705" stroke-width="5"/>
          <rect x="592" y="176" width="234" height="154" rx="18" fill="#F2B705" stroke="#F7F2E8" stroke-width="5"/>
          <text id="s02-d1" x="191" y="286" text-anchor="middle" font-family="JetBrains Mono" font-size="90" font-weight="800" fill="#14231B">000</text>
          <text id="s02-d2" x="450" y="286" text-anchor="middle" font-family="JetBrains Mono" font-size="90" font-weight="800" fill="#14231B">000</text>
          <text id="s02-d3" x="709" y="286" text-anchor="middle" font-family="JetBrains Mono" font-size="90" font-weight="800" fill="#14231B">000</text>
          <g id="s02-b1">
            <rect x="48" y="382" width="388" height="92" rx="46" fill="#C62828" stroke="#14231B" stroke-width="5"/>
            <text x="242" y="440" text-anchor="middle" font-size="28" font-weight="900" fill="#F7F2E8" data-var-text="${vAdlib}">SỐ ĐẸP PHẾT NHỈ!</text>
          </g>
          <g id="s02-b2">
            <rect x="464" y="382" width="388" height="92" rx="22" fill="#145A32" stroke="#14231B" stroke-width="5"/>
            <text x="658" y="440" text-anchor="middle" font-size="30" font-weight="900" fill="#F2B705">#1 CẢM ỨNG</text>
          </g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s02-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s02-trophy', 0.20, { y: -40, scale: 0.88 }, { y: 0, scale: 1 }, 0.50);
  livingBob('#s02-trophy', 1.0, -8, 1.3, 3.2);
  popIn('#s02-card', 0.25, { y: 40, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  tl.to(q('#s02-gl'), { rotation: 360, duration: dur, ease: 'none', svgOrigin: '92 82' }, 0);
  tl.to(q('#s02-gr'), { rotation: -360, duration: dur, ease: 'none', svgOrigin: '808 82' }, 0);
  popIn('#s02-lbl', 4.60, { y: -14 }, { y: 0 }, 0.34);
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
  popIn('#s02-b1', 12.30, { scale: 0.8, y: 18 }, { scale: 1, y: 0 }, 0.38);
  popIn('#s02-b2', 14.50, { scale: 0.85, y: 18 }, { scale: 1, y: 0 }, 0.38);
  `;
  return wrapSceneHtml({ numStr: n, title: "Kỷ lục 222M", dur, bodyHtml, scriptInner });
}

function buildScene03() {
  const n = "03", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 2.10, "ding"); queueSfx(st, 9.20, "pop"); queueSfx(st, 12.20, "slam");
  const vTop = regVar("s03_top", "Cảnh 03 — Tiêu đề", "TOP 7 iPHONE LỊCH SỬ (2007–2026)");

  const bodyHtml = `
    <div id="s03-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:3;">
        <defs>
          <clipPath id="s03-cl"><rect id="s03-crl" x="0" y="640" width="1080" height="0"/></clipPath>
          <clipPath id="s03-cr"><rect id="s03-crr" x="0" y="640" width="1080" height="0"/></clipPath>
        </defs>
        <path d="M 520 640 C 340 720, 260 800, 270 910" fill="none" stroke="#C62828" stroke-width="10" stroke-dasharray="18 12" clip-path="url(#s03-cl)"/>
        <path d="M 520 640 C 680 720, 740 800, 750 910" fill="none" stroke="#C62828" stroke-width="10" stroke-dasharray="18 12" clip-path="url(#s03-cr)"/>
      </svg>
      <div class="cm-hpill gold" id="s03-top" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:48px;top:240px;width:856px;justify-content:center;font-size:28px;">
        ${ICONS.star}<span data-var-text="${vTop}">TOP 7 iPHONE LỊCH SỬ (2007–2026)</span>
      </div>
      <img id="s03-det" class="ill-img" src="../assets/illustrations/detective_iphone_case.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:250px;top:330px;width:520px;height:520px;z-index:7;"/>
      <div class="cm-card" id="s03-cl-card" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:56px;top:880px;width:420px;height:360px;background:#D6EAF8;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;z-index:5;">
        <div style="font-size:38px;font-weight:900;color:#14231B;line-height:1.2;">CÔNG THỨC<br/>ĐẠI THẮNG?</div>
      </div>
      <div class="cm-card" id="s03-cr-card" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:516px;top:900px;width:420px;height:360px;background:#EAE0CF;display:flex;align-items:center;justify-content:center;text-align:center;padding:24px;z-index:5;">
        <div style="font-size:38px;font-weight:900;color:#C62828;line-height:1.2;">VÌ SAO 222M<br/>BẤT TỬ?</div>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s03-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  tl.set(q('#s03-cl-card'), { rotation: -2.5 }, 0);
  tl.set(q('#s03-cr-card'), { rotation: 2.5 }, 0);
  popIn('#s03-det', 0.20, { scale: 0.84, y: 20 }, { scale: 1, y: 0 }, 0.45);
  livingBob('#s03-det', 1.0, -8, 1.2, 3.2);
  popIn('#s03-top', 2.10, { y: -18 }, { y: 0 }, 0.36);
  tl.to(q('#s03-crl'), { attr: { height: 340 }, duration: 0.8, ease: 'power2.out' }, 8.60);
  popIn('#s03-cl-card', 9.20, { scale: 0.88, y: 24 }, { scale: 1, y: 0, rotation: -2.5 }, 0.42);
  tl.to(q('#s03-crr'), { attr: { height: 340 }, duration: 0.8, ease: 'power2.out' }, 11.60);
  popIn('#s03-cr-card', 12.20, { scale: 0.88, y: 24 }, { scale: 1, y: 0, rotation: 2.5 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "Điều tra công thức 222M", dur, bodyHtml, scriptInner });
}

function buildScene11() {
  const n = "11", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.45, "pop"); queueSfx(st, 4.80, "click"); queueSfx(st, 7.20, "ping");
  queueSfx(st, 11.00, "whoosh"); queueSfx(st, 14.60, "ding");

  const bodyHtml = `
    <div id="s11-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div id="s11-box" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:56px;top:248px;width:900px;height:560px;position:absolute;border-radius:26px;border:5px solid #14231B;background:#071426;box-shadow:10px 10px 0 #14231B;overflow:hidden;">
        <svg viewBox="0 0 900 560" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          <path d="M0,140 H900 M0,280 H900 M0,420 H900 M180,0 V560 M360,0 V560 M540,0 V560 M720,0 V560" stroke="#38BDF8" stroke-width="2" opacity="0.16"/>
          <text x="40" y="64" font-family="JetBrains Mono" font-size="26" font-weight="800" fill="#38BDF8">iPHONE 6S (2015) • NÂNG CẤP PHẦN CỨNG</text>
          <g id="s11-ram"><rect x="44" y="102" width="388" height="190" rx="22" fill="#0B203B" stroke="#F2B705" stroke-width="5"/>
            <text x="238" y="190" text-anchor="middle" font-size="48" font-weight="900" fill="#F2B705">RAM 2GB</text>
            <text x="238" y="248" text-anchor="middle" font-size="26" font-weight="800" fill="#BAE6FD">MƯỢT 6–7 NĂM</text></g>
          <g id="s11-tid"><rect x="468" y="102" width="388" height="190" rx="22" fill="#0B203B" stroke="#38BDF8" stroke-width="5"/>
            <text x="662" y="190" text-anchor="middle" font-size="42" font-weight="900" fill="#F7F2E8">TOUCH ID 2</text>
            <text x="662" y="248" text-anchor="middle" font-size="26" font-weight="800" fill="#7DD3FC">SIÊU NHẠY</text></g>
          <g id="s11-cam"><rect x="44" y="320" width="812" height="196" rx="24" fill="#0F2D4E" stroke="#38BDF8" stroke-width="5"/>
            <text x="450" y="410" text-anchor="middle" font-size="48" font-weight="900" fill="#F7F2E8">CAMERA 12MP • QUAY 4K</text>
            <text x="450" y="466" text-anchor="middle" font-size="26" font-weight="800" fill="#38BDF8">LẦN ĐẦU TRÊN iPHONE</text></g>
          <rect id="s11-laser" x="24" y="280" width="852" height="5" rx="2.5" fill="#38BDF8" opacity="0.38"/>
        </svg>
      </div>
      <img id="s11-jack-img" class="ill-img" src="../assets/illustrations/iphone6s_headphone_jack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:265px;top:826px;width:450px;height:360px;"/>
      <div class="cm-hpill crimson" id="s11-jack-pill" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:220px;top:1192px;font-size:28px;padding:16px 32px;">
        <span>JACK 3.5MM CUỐI CÙNG</span>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s11-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s11-box', 0.10, { y: -24, scale: 0.96 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s11-ram', 0.45, { scale: 0.88 }, { scale: 1 }, 0.36);
  popIn('#s11-tid', 4.80, { scale: 0.88 }, { scale: 1 }, 0.36);
  popIn('#s11-cam', 7.20, { scale: 0.9 }, { scale: 1 }, 0.40);
  for (let i = 0; i < 4; i++) {
    tl.fromTo(q('#s11-laser'), { y: -190 }, { y: 230, duration: 4.0, ease: 'sine.inOut' }, 0.5 + i * 4.2);
  }
  popIn('#s11-jack-img', 11.00, { y: 30, scale: 0.88 }, { y: 0, scale: 1 }, 0.48);
  livingBob('#s11-jack-img', 11.80, -8, 1.3, 3.0);
  popIn('#s11-jack-pill', 14.60, { scale: 0.86 }, { scale: 1 }, 0.40);
  `;
  return wrapSceneHtml({ numStr: n, title: "iPhone 6s nâng cấp & 3.5mm", dur, bodyHtml, scriptInner });
}

function buildScene16() {
  const n = "16", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 6.20, "ding"); queueSfx(st, 13.50, "slam");
  queueSfx(st, 19.40, "pop"); queueSfx(st, 21.20, "pop"); queueSfx(st, 23.40, "pop"); queueSfx(st, 24.80, "sparkle");

  const bodyHtml = `
    <div id="s16-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s16-gift" class="ill-img" src="../assets/illustrations/gift_tag_scissors_iphone11.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:210px;top:220px;width:580px;height:390px;"/>
      <div class="cm-hpill pine" id="s16-102" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:130px;top:618px;font-size:28px;">
        ${ICONS.crown}<span>102 TRIỆU iPHONE 11 THƯỜNG</span>
      </div>
      <div class="cm-card-feat" id="s16-card" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:58px;top:706px;width:900px;height:560px;">
        <div class="candy-strip"></div>
        <svg viewBox="0 0 900 550" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:calc(100% - 10px);display:block;">
          <polygon points="450,118 416,262 484,262" fill="#14231B"/>
          <rect x="352" y="254" width="196" height="24" rx="12" fill="#14231B"/>
          <g id="s16-beam">
            <line x1="154" y1="118" x2="746" y2="118" stroke="#14231B" stroke-width="14" stroke-linecap="round"/>
            <circle cx="450" cy="118" r="18" fill="#F2B705" stroke="#14231B" stroke-width="5"/>
            <rect x="86" y="146" width="190" height="82" rx="18" fill="#EAE0CF" stroke="#14231B" stroke-width="5"/>
            <text x="181" y="199" text-anchor="middle" font-size="32" font-weight="900" fill="#14231B" text-decoration="line-through">$749 XR</text>
            <rect x="624" y="146" width="190" height="82" rx="18" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
            <text x="719" y="201" text-anchor="middle" font-size="40" font-weight="900" fill="#C62828">$699</text>
          </g>
          <g id="s16-f1"><rect x="48" y="312" width="384" height="90" rx="20" fill="#D6EAF8" stroke="#14231B" stroke-width="5"/><text x="240" y="368" text-anchor="middle" font-size="30" font-weight="900" fill="#14231B">GÓC SIÊU RỘNG</text></g>
          <g id="s16-f2"><rect x="468" y="312" width="384" height="90" rx="20" fill="#14231B"/><text x="660" y="368" text-anchor="middle" font-size="30" font-weight="900" fill="#F2B705">NIGHT MODE</text></g>
          <g id="s16-f3"><rect x="48" y="424" width="384" height="90" rx="20" fill="#145A32" stroke="#14231B" stroke-width="5"/><text x="240" y="480" text-anchor="middle" font-size="30" font-weight="900" fill="#F7F2E8">PIN TRÂU</text></g>
          <g id="s16-f4"><rect x="468" y="424" width="384" height="90" rx="20" fill="#C62828" stroke="#14231B" stroke-width="5"/><text x="660" y="480" text-anchor="middle" font-size="30" font-weight="900" fill="#F7F2E8">MÀU PASTEL</text></g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s16-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s16-gift', 0.25, { y: -30, scale: 0.9 }, { y: 0, scale: 1 }, 0.45);
  livingBob('#s16-gift', 1.0, -8, 1.3, 3.2);
  popIn('#s16-card', 0.30, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s16-102', 6.20, { scale: 0.88 }, { scale: 1 }, 0.40);
  tl.to(q('#s16-beam'), { rotation: 10, duration: 0.9, ease: 'back.out(1.6)', svgOrigin: '450 118' }, 13.50);
  popIn('#s16-f1', 19.40, { scale: 0.85 }, { scale: 1 }, 0.35);
  popIn('#s16-f2', 21.20, { scale: 0.85 }, { scale: 1 }, 0.35);
  popIn('#s16-f3', 23.40, { scale: 0.85 }, { scale: 1 }, 0.35);
  popIn('#s16-f4', 24.80, { scale: 0.85 }, { scale: 1 }, 0.35);
  `;
  return wrapSceneHtml({ numStr: n, title: "iPhone 11 giá $699", dur, bodyHtml, scriptInner });
}

function buildScene20() {
  const n = "20", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 10.00, "warn"); queueSfx(st, 13.50, "click"); queueSfx(st, 18.80, "slam");

  const bodyHtml = `
    <div id="s20-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div class="cm-card" id="s20-left" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:64px;top:248px;width:880px;height:460px;background:#D6EAF8;overflow:hidden;">
        <img id="s20-img" class="ill-img" src="../assets/illustrations/iphonex_cracked_halo.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:165px;top:16px;width:550px;height:330px;"/>
        <div class="cm-hpill crimson" id="s20-err" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:130px;bottom:24px;width:620px;justify-content:center;font-size:27px;">
          ${ICONS.cross}<span>OLED ĐẸP • LỖI THẾ HỆ ĐẦU</span>
        </div>
      </div>
      <div class="cm-card-feat" id="s20-right" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:64px;top:734px;width:880px;height:520px;">
        <svg viewBox="0 0 880 520" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          ${svgGearMarkup("s20-gear1", 150, 128, 44, "#D6EAF8")}
          ${svgGearMarkup("s20-gear2", 730, 310, 44, "#F2B705")}
          <circle cx="440" cy="222" r="168" fill="#F2B705" stroke="#14231B" stroke-width="8"/>
          <circle cx="440" cy="222" r="134" fill="#F7F2E8" stroke="#14231B" stroke-width="6"/>
          <path d="M348 276 A106 106 0 0 1 406 122" fill="none" stroke="#145A32" stroke-width="26"/>
          <path d="M414 118 A106 106 0 0 1 498 134" fill="none" stroke="#F2B705" stroke-width="26"/>
          <path d="M506 140 A106 106 0 0 1 532 276" fill="none" stroke="#C62828" stroke-width="28"/>
          <polygon id="s20-needle" points="432,222 440,114 448,222" fill="#C62828" stroke="#14231B" stroke-width="3"/>
          <circle cx="440" cy="222" r="20" fill="#14231B" stroke="#F2B705" stroke-width="5"/>
          <g id="s20-pill"><rect x="110" y="408" width="660" height="84" rx="22" fill="#14231B"/>
            <text x="440" y="463" text-anchor="middle" font-size="32" font-weight="900" fill="#F2B705">$1.000 → PHÁ VỠ (2026)</text></g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s20-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s20-left', 0.25, { y: -24 }, { y: 0 }, 0.42);
  livingBob('#s20-img', 1.2, -7, 1.1, 3.2);
  popIn('#s20-right', 0.35, { y: 24 }, { y: 0 }, 0.42);
  tl.to(q('#s20-gear1'), { rotation: 360, duration: dur, ease: 'none', svgOrigin: '150 128' }, 0);
  tl.to(q('#s20-gear2'), { rotation: -360, duration: dur, ease: 'none', svgOrigin: '730 310' }, 0);
  tl.set(q('#s20-needle'), { rotation: -55, svgOrigin: '440 222' }, 0);
  popIn('#s20-err', 10.00, { scale: 0.88 }, { scale: 1 }, 0.36);
  tl.to(q('#s20-needle'), { rotation: 35, duration: 1.0, ease: 'power2.out', svgOrigin: '440 222' }, 13.50);
  tl.to(q('#s20-needle'), { rotation: 68, duration: 0.6, ease: 'back.out(1.7)', svgOrigin: '440 222' }, 18.80);
  popIn('#s20-pill', 18.80, { y: 20, scale: 0.9 }, { y: 0, scale: 1 }, 0.38);
  `;
  return wrapSceneHtml({ numStr: n, title: "iPhone X lỗi & cột mốc $1.000", dur, bodyHtml, scriptInner });
}

function buildScene23() {
  const n = "23", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 4.60, "warn"); queueSfx(st, 10.50, "slam");
  queueSfx(st, 14.30, "pop"); queueSfx(st, 18.40, "warn"); queueSfx(st, 18.80, "ding");

  const bodyHtml = `
    <div id="s23-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s23-img" class="ill-img" src="../assets/illustrations/overheated_battery_mini.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:265px;top:220px;width:460px;height:440px;"/>
      <div class="cm-card-feat" id="s23-card" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:58px;top:686px;width:900px;height:560px;">
        <svg viewBox="0 0 900 560" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          <g id="s23-therm"><rect x="44" y="34" width="812" height="232" rx="26" fill="#EAE0CF" stroke="#14231B" stroke-width="6"/>
            <text x="450" y="88" text-anchor="middle" font-size="30" font-weight="900" fill="#14231B">MÁY CŨ iPHONE 12</text>
            <rect x="92" y="114" width="716" height="58" rx="29" fill="#F7F2E8" stroke="#14231B" stroke-width="5"/>
            <rect id="s23-fill" x="100" y="122" width="600" height="42" rx="21" fill="#C62828"/>
            <text id="s23-10x" x="450" y="232" text-anchor="middle" font-size="34" font-weight="900" fill="#C62828">SẠC 10 LẦN/NGÀY • NÓNG</text></g>
          <g id="s23-mini-box"><rect x="44" y="290" width="812" height="236" rx="26" fill="#D6EAF8" stroke="#14231B" stroke-width="6"/>
            <rect x="104" y="324" width="110" height="168" rx="18" fill="#F7F2E8" stroke="#C62828" stroke-width="6"/>
            <text x="159" y="420" text-anchor="middle" font-size="28" font-weight="900" fill="#C62828">MINI</text>
            <line id="s23-slash" x1="104" y1="324" x2="214" y2="492" stroke="#C62828" stroke-width="8" stroke-linecap="round"/>
            <path d="M254 408 H392" stroke="#14231B" stroke-width="8"/><polygon points="412,408 378,390 378,426" fill="#14231B"/>
            <g id="s23-big"><rect x="442" y="318" width="368" height="180" rx="22" fill="#145A32" stroke="#14231B" stroke-width="6"/>
              <text x="626" y="396" text-anchor="middle" font-size="36" font-weight="900" fill="#F2B705">KHAI TỬ MINI</text>
              <text x="626" y="450" text-anchor="middle" font-size="26" font-weight="800" fill="#F7F2E8">MÀN TO LÊN NGÔI</text></g></g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s23-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s23-img', 0.25, { y: -30, scale: 0.9 }, { y: 0, scale: 1 }, 0.45);
  livingBob('#s23-img', 1.0, -7, 1.2, 3.2);
  popIn('#s23-card', 0.30, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s23-therm', 4.60, { y: -16 }, { y: 0 }, 0.36);
  tl.fromTo(q('#s23-fill'), { attr: { width: 42 } }, { attr: { width: 600 }, duration: 2.80, ease: 'power2.out' }, 7.50);
  popIn('#s23-10x', 10.50, { scale: 0.85 }, { scale: 1 }, 0.34);
  popIn('#s23-mini-box', 14.30, { y: 20 }, { y: 0 }, 0.38);
  drawPath('#s23-slash', 18.40, 0.45, 'power2.out');
  popIn('#s23-big', 18.80, { scale: 0.86 }, { scale: 1 }, 0.38);
  `;
  return wrapSceneHtml({ numStr: n, title: "Pin iPhone 12 & khai tử dòng Mini", dur, bodyHtml, scriptInner });
}

function buildScene27() {
  const n = "27", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 1.20, "click"); queueSfx(st, 5.10, "ping"); queueSfx(st, 9.20, "ding");

  const bodyHtml = `
    <div id="s27-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s27-printer" class="ill-img" src="../assets/illustrations/money_printer_pro_max.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:255px;top:220px;width:460px;height:470px;"/>
      <div class="cm-card-feat" id="s27-rcp" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:58px;top:716px;width:900px;height:520px;">
        <div class="candy-strip"></div>
        <div style="padding:30px 42px;">
          <div id="s27-hdr" style="font-family:'JetBrains Mono',monospace;font-weight:900;font-size:36px;border-bottom:5px solid #14231B;padding-bottom:14px;margin-bottom:16px;">BẢNG TỔNG KẾT LỢI NHUẬN</div>
          <div id="s27-r1" style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:32px;font-weight:800;padding:22px 0;border-bottom:4px dashed rgba(20,35,27,0.3);"><span>SẢN LƯỢNG ĐƠN LẺ</span><span style="font-weight:900;">&lt; 222M</span></div>
          <div id="s27-r2" style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:32px;font-weight:800;padding:22px 0;border-bottom:4px dashed rgba(20,35,27,0.3);"><span>DÒNG PRO / PRO MAX</span><span style="color:#C62828;font-weight:900;">&gt; $1.000</span></div>
          <div id="s27-res" style="margin-top:26px;padding:22px 32px;background:#145A32;color:#F7F2E8;border:5px solid #14231B;border-radius:20px;display:flex;justify-content:space-between;font-weight:900;font-size:34px;"><span>KẾT QUẢ:</span><span style="color:#F2B705;">IN TIỀN KỶ LỤC</span></div>
        </div>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s27-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s27-printer', 0.20, { y: -30, scale: 0.9 }, { y: 0, scale: 1 }, 0.45);
  livingBob('#s27-printer', 1.0, -7, 1.1, 3.0);
  popIn('#s27-rcp', 0.25, { y: 30, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s27-hdr', 0.80, { y: -12 }, { y: 0 }, 0.30);
  popIn('#s27-r1', 1.20, { x: -20 }, { x: 0 }, 0.34);
  popIn('#s27-r2', 5.10, { x: -20 }, { x: 0 }, 0.36);
  popIn('#s27-res', 9.20, { y: 18, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "Máy in tiền Pro & Pro Max", dur, bodyHtml, scriptInner });
}

function buildScene28() {
  const n = "28", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.50, "pop"); queueSfx(st, 11.20, "whoosh"); queueSfx(st, 16.40, "slam");
  queueSfx(st, 19.20, "pop"); queueSfx(st, 23.10, "pop"); queueSfx(st, 26.40, "ding");

  const bodyHtml = `
    <div id="s28-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div class="cm-hpill gold" id="s28-top" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:48px;top:240px;width:856px;justify-content:center;font-size:27px;">
        ${ICONS.bolt}<span>VÌ SAO KỶ LỤC 222M KHÔNG THỂ PHÁ VỠ?</span>
      </div>
      <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
        <path id="s28-p1" d="M 520 510 C 520 620, 520 710, 520 800" fill="none" stroke="#C62828" stroke-width="10"/>
        <g id="s28-b1"><rect x="64" y="340" width="880" height="110" rx="24" fill="#D6EAF8" stroke="#14231B" stroke-width="6"/><text x="504" y="408" text-anchor="middle" font-size="32" font-weight="900" fill="#14231B">1. CHỈ 2 MẪU (6 &amp; 6+)</text></g>
        <g id="s28-b2"><rect x="64" y="476" width="880" height="110" rx="24" fill="#F2B705" stroke="#14231B" stroke-width="6"/><text x="504" y="544" text-anchor="middle" font-size="32" font-weight="900" fill="#14231B">2. BÙNG NỔ NGƯỜI MỚI</text></g>
        <g id="s28-b3"><rect x="64" y="612" width="880" height="110" rx="24" fill="#EAE0CF" stroke="#14231B" stroke-width="6"/><text x="504" y="680" text-anchor="middle" font-size="32" font-weight="900" fill="#14231B">3. CHU KỲ ĐỔI ~2 NĂM</text></g>
      </svg>
      <img id="s28-storm" class="ill-img" src="../assets/illustrations/perfect_storm_2014.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:295px;top:748px;width:430px;height:420px;"/>
      <div class="cm-hpill crimson" id="s28-end" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:220px;top:1178px;font-size:28px;padding:16px 34px;">
        ${ICONS.crown}<span>&gt; 222M • KHÔNG LẶP LẠI</span>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s28-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s28-top', 0.50, { y: -20 }, { y: 0 }, 0.38);
  popIn('#s28-storm', 11.20, { scale: 0.72, rotation: -10 }, { scale: 1, rotation: 0 }, 0.60);
  livingBob('#s28-storm', 12.20, -8, 1.8, 3.0);
  popIn('#s28-end', 16.40, { scale: 0.85 }, { scale: 1 }, 0.38);
  popIn('#s28-b1', 19.20, { x: -34 }, { x: 0 }, 0.38);
  popIn('#s28-b2', 23.10, { x: -34 }, { x: 0 }, 0.38);
  popIn('#s28-b3', 26.40, { x: -34 }, { x: 0 }, 0.38);
  drawPath('#s28-p1', 19.60, 0.90, 'power2.out');
  `;
  return wrapSceneHtml({ numStr: n, title: "Cơn bão hoàn hảo 2014", dur, bodyHtml, scriptInner });
}

function buildScene30() {
  const n = "30", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur;
  queueSfx(st, 0.25, "whoosh"); queueSfx(st, 3.30, "pop"); queueSfx(st, 5.60, "click");
  queueSfx(st, 9.90, "slam"); queueSfx(st, 11.80, "ding");

  const bodyHtml = `
    <div id="s30-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <img id="s30-hg" class="ill-img" src="../assets/illustrations/hourglass_asp_lever.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:270px;top:220px;width:450px;height:400px;"/>
      <div class="cm-hpill pine" id="s30-cycle" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:185px;top:630px;font-size:27px;">
        ${ICONS.clock}<span>2 NĂM → 3–4 NĂM ĐỔI MÁY</span>
      </div>
      <div class="cm-card-feat" id="s30-card" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:58px;top:716px;width:900px;height:540px;">
        <svg viewBox="0 0 900 540" data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;display:block;">
          ${svgGearMarkup("s30-gear", 120, 74, 34, "#D6EAF8")}
          <text id="s30-hdr" x="480" y="86" text-anchor="middle" font-size="34" font-weight="900" fill="#14231B">MỤC TIÊU APPLE 2026</text>
          <polygon points="450,278 412,402 488,402" fill="#14231B"/>
          <rect x="332" y="394" width="236" height="28" rx="14" fill="#14231B"/>
          <g id="s30-lever">
            <line x1="120" y1="278" x2="780" y2="278" stroke="#14231B" stroke-width="20" stroke-linecap="round"/>
            <circle cx="450" cy="278" r="24" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
            <rect x="64" y="162" width="276" height="96" rx="22" fill="#EAE0CF" stroke="#14231B" stroke-width="6"/>
            <text x="202" y="221" text-anchor="middle" font-size="30" font-weight="900" fill="#C62828">SỐ LƯỢNG ↓</text>
            <rect x="548" y="150" width="290" height="108" rx="22" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
            <text x="693" y="198" text-anchor="middle" font-size="30" font-weight="900" fill="#14231B">GIÁ ASP ↑</text>
            <text x="693" y="236" text-anchor="middle" font-size="25" font-weight="900" fill="#C62828">LỢI NHUẬN ↑</text>
          </g>
          <g id="s30-foot"><rect x="76" y="442" width="748" height="74" rx="22" fill="#145A32"/>
            <text x="450" y="490" text-anchor="middle" font-size="30" font-weight="900" fill="#F7F2E8">PHÁ KỶ LỤC LỢI NHUẬN / KHÁCH</text></g>
        </svg>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s30-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s30-hg', 0.25, { y: -24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
  livingBob('#s30-hg', 1.0, -7, 1.1, 3.0);
  popIn('#s30-card', 0.30, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.42);
  tl.to(q('#s30-gear'), { rotation: 360, duration: dur, ease: 'none', svgOrigin: '120 74' }, 0);
  popIn('#s30-cycle', 3.30, { scale: 0.9 }, { scale: 1 }, 0.36);
  popIn('#s30-hdr', 5.60, { y: -12 }, { y: 0 }, 0.34);
  tl.to(q('#s30-lever'), { rotation: -10, duration: 0.85, ease: 'back.out(1.6)', svgOrigin: '450 278' }, 9.90);
  popIn('#s30-foot', 11.80, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.38);
  `;
  return wrapSceneHtml({ numStr: n, title: "Đòn bẩy ASP & lợi nhuận", dur, bodyHtml, scriptInner });
}

function buildScene31() {
  const n = "31", sh = SHOT_MAP[n], st = sh.vin, dur = sh.dur; // 9.660s trimmed before Outro 542.32s
  queueSfx(st, 0.40, "pop"); queueSfx(st, 3.70, "ping"); queueSfx(st, 6.50, "ding");

  const vAsk = regVar("s31_ask", "Cảnh 31 — Câu hỏi", "CHIẾC iPHONE \"CHÂN ÁI\" CỦA BẠN LÀ MẪU NÀO?");
  const vBtn = regVar("s31_btn", "Cảnh 31 — Nút CTA", "CHIA SẺ NGAY DƯỚI BÌNH LUẬN");

  const bodyHtml = `
    <div id="s31-stage" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:4;">
      <div id="s31-sum" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:58px;top:248px;width:900px;background:#F7F2E8;border:5px solid #14231B;border-radius:26px;padding:24px 32px;box-shadow:8px 8px 0 #14231B;">
        <div style="font-size:25px;font-weight:900;color:#C62828;margin-bottom:8px;">TOP 7 iPHONE HUYỀN THOẠI</div>
        <div style="font-size:27px;font-weight:900;color:#14231B;line-height:1.35;">6 (222M) • 6s (174M) • 7 (160M) • 11 (159,2M)<br/>X/XR (151,1M) • 12 &amp; 13 (&gt;100M) • 15–17 (Doanh thu)</div>
      </div>
      <img id="s31-gift" class="ill-img" src="../assets/illustrations/noel_iphone_hall_of_fame.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="left:325px;top:430px;width:360px;height:380px;"/>
      <div id="s31-cta" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone style="position:absolute;left:58px;top:834px;width:900px;height:400px;background:#F2B705;border:6px solid #14231B;border-radius:30px;box-shadow:12px 12px 0 #C62828,12px 12px 0 3px #14231B;padding:34px;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;">
        <div style="font-size:44px;font-weight:900;color:#14231B;line-height:1.22;" data-var-text="${vAsk}">CHIẾC iPHONE "CHÂN ÁI" CỦA BẠN LÀ MẪU NÀO?</div>
        <div id="s31-btn" data-layout-allow-overlap style="margin-top:28px;background:#14231B;color:#F7F2E8;padding:18px 40px;border-radius:999px;font-size:28px;font-weight:900;" data-var-text="${vBtn}">CHIA SẺ NGAY DƯỚI BÌNH LUẬN</div>
      </div>
    </div>`;

  const scriptInner = `
  tl.fromTo(q('#s31-stage'), { scale: 1 }, { scale: 1.015, duration: dur, ease: 'none' }, 0);
  popIn('#s31-sum', 0.40, { y: -18 }, { y: 0 }, 0.40);
  popIn('#s31-gift', 0.25, { scale: 0.8 }, { scale: 1 }, 0.48);
  livingBob('#s31-gift', 1.0, -8, 1.3, 3.0);
  popIn('#s31-cta', 3.70, { scale: 0.9, y: 20 }, { scale: 1, y: 0 }, 0.42);
  popIn('#s31-btn', 6.50, { scale: 0.85 }, { scale: 1 }, 0.36);
  `;
  return wrapSceneHtml({ numStr: n, title: "Tổng kết & CTA Bình luận", dur, bodyHtml, scriptInner, pine: true });
}

// =========================================================================
// ASSEMBLE ALL 31 VERTICAL SCENES + CAPTIONS TRACK + SFX
// =========================================================================
const SCENES = {};
for (const cfg of BROLL_CONFIGS) SCENES[cfg.shot] = buildBrollHeroScene(cfg);
SCENES["02"] = buildScene02();
SCENES["03"] = buildScene03();
SCENES["11"] = buildScene11();
SCENES["16"] = buildScene16();
SCENES["20"] = buildScene20();
SCENES["23"] = buildScene23();
SCENES["27"] = buildScene27();
SCENES["28"] = buildScene28();
SCENES["30"] = buildScene30();
SCENES["31"] = buildScene31();

for (let i = 1; i <= 31; i++) {
  const n = String(i).padStart(2, "0");
  if (!SCENES[n]) throw new Error(`Missing 9:16 scene ${n}`);
  fs.writeFileSync(path.join(COMP_DIR, `scene-${n}.html`), SCENES[n], "utf-8");
}

const cuesCompact = SUBS_DATA.cues.map((c) => [Number(c.start.toFixed(3)), Number(c.end.toFixed(3)), c.text]);
const captionsHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Vietnamese TikTok Safe Captions</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${SUBCOMP_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body, #root { width: 1080px; height: 1920px; overflow: hidden; background: transparent; pointer-events: none; font-family: 'Be Vietnam Pro', sans-serif; }
  #sub-wrap {
    position: absolute; left: 64px; right: 170px; bottom: 425px;
    display: flex; justify-content: center; align-items: flex-end;
    pointer-events: none; z-index: 10;
  }
  #sub-box {
    font-family: 'Be Vietnam Pro', sans-serif; font-size: 38px; font-weight: 800; line-height: 1.32;
    color: #FFFFFF; text-align: center; background: rgba(20, 35, 27, 0.88);
    padding: 12px 24px; border-radius: 16px; border: 2.5px solid rgba(247, 242, 232, 0.28);
    max-width: 840px; word-break: keep-all; overflow-wrap: break-word;
    -webkit-font-smoothing: antialiased; visibility: hidden;
  }
</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
  <div id="sub-wrap" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>
    <div id="sub-box" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone></div>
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
    if (idx === -1) { subBox.style.visibility = 'hidden'; subBox.textContent = ''; }
    else { subBox.textContent = CUES[idx][2]; subBox.style.visibility = 'visible'; }
  }
  renderSub(0);
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const state = { t: 0 };
  tl.to(state, { t: ${TOTAL_DUR.toFixed(2)}, duration: ${TOTAL_DUR.toFixed(2)}, ease: 'none', onUpdate: () => renderSub(state.t) }, 0);
  window.__timelines["captions"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "captions.html"), captionsHtml, "utf-8");

RAW_SFX.sort((a, b) => a.start - b.start);
const trackEnd = { 2: 0, 3: 0, 4: 0 };
const sfxTags = [];
let sIdx = 1;
for (const s of RAW_SFX) {
  let chosen = null;
  for (const tr of [2, 3, 4]) {
    if (s.start >= trackEnd[tr] + 0.05) { chosen = tr; break; }
  }
  if (!chosen) continue;
  trackEnd[chosen] = s.start + s.dur;
  sfxTags.push(`  <audio id="sfx-${String(sIdx++).padStart(3, "0")}" class="clip" src="assets/sfx/${s.file}" data-Common-Name="${s.label}" data-start="${s.start.toFixed(3)}" data-duration="${s.dur.toFixed(3)}" data-track-index="${chosen}" data-volume="${s.vol.toFixed(2)}"></audio>`);
}

const sceneSlots = TL_DATA.shots.map((sh) => {
  const n = String(sh.num).padStart(2, "0");
  const vout = sh.num === 31 ? TOTAL_DUR : sh.vout;
  const dur = (vout - sh.vin).toFixed(3);
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(`Cảnh ${n}`)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${dur}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`;
});

const varsJsonAttr = esc(JSON.stringify(COMP_VARS));
const indexHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Top 7 iPhone Bán Chạy Nhất — 9:16 TikTok/Shorts (1080×1920 @ 60fps)</title>
<style>
${ROOT_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #F7F2E8; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #F7F2E8; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1080px; height: 1920px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}" data-composition-variables="${varsJsonAttr}">
${sceneSlots.join("\n")}
  <div id="slot-captions" class="clip" data-Common-Name="Phụ đề Tiếng Việt (TikTok Safe)" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="5" data-track-kind="captions" data-width="1080" data-height="1920" data-layout-allow-overlap data-layout-allow-safe-zone style="z-index:50;pointer-events:none;"></div>
  <audio id="voice-master" class="clip" src="assets/voice-master-9x16.wav" data-Common-Name="Voice Master 9:16" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
${sfxTags.join("\n")}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
tl.set(document.getElementById('root'), { opacity: 1 }, ${TOTAL_DUR.toFixed(2)});
window.__timelines["main"] = tl;
</script>
</body>
</html>`;

fs.writeFileSync(path.join(ROOT, "index.html"), indexHtml, "utf-8");

console.log(JSON.stringify({
  status: "ok",
  project: "top-7-iphone-ban-chay-9x16",
  scenes: 31,
  subtitleCues: cuesCompact.length,
  duration: TOTAL_DUR,
  variablesCount: COMP_VARS.length,
  sfxPacked: sfxTags.length,
}, null, 2));

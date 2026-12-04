import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/vi-sao-dien-thoai-dat-9x16");
const COMP_DIR = path.join(ROOT, "compositions");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const TL_JSON = "D:/cache/vi-sao-dien-thoai-dat-9x16/timeline_9x16.json";
const SUBS_JSON = path.join(ROOT, "subtitles.json");

fs.mkdirSync(COMP_DIR, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master-9x16.wav");
if (!fs.existsSync(VOICE_PATH)) throw new Error(`Missing 9:16 voice: ${VOICE_PATH}`);

const TL_DATA = JSON.parse(fs.readFileSync(TL_JSON, "utf-8"));
const SUBS_DATA = JSON.parse(fs.readFileSync(SUBS_JSON, "utf-8"));
const TOTAL_DUR = Number(TL_DATA.duration.toFixed(3)); // 456.34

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
  slam: { file: "thump.wav", dur: 0.24, vol: 0.08, label: "Slam" },
  warn: { file: "error.wav", dur: 0.36, vol: 0.16, label: "Warning" },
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
  tag: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
  chip: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
  server: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><circle cx="7" cy="6.5" r="1" fill="currentColor"/><circle cx="7" cy="17.5" r="1" fill="currentColor"/></svg>`,
  factory: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20V9l-6 4V9l-6 4V4H2z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V6z"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  check: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none"><circle cx="8" cy="8" r="7" fill="#136636" stroke="#EFE9D9" stroke-width="1.2"/><path d="M4.5 8.2L7 10.7L11.5 5.5" stroke="#EFE9D9" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
};

const FONT_CSS_RAW = fs.readFileSync(path.join(ROOT, "assets/fonts/fonts-root.css"), "utf-8");
const ROOT_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('assets/fonts/");
const SUBCOMP_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('../assets/fonts/");

const BASE_CSS = `
${SUBCOMP_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root {
    position: absolute; inset: 0; width: 1080px; height: 1920px; overflow: hidden;
    background: #EFE9D9; color: #0F0F0F; font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18; -webkit-font-smoothing: antialiased;
  }
  .cm-canvas { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #EFE9D9; color: #0F0F0F; font-family: 'Be Vietnam Pro', sans-serif; }
  .cm-canvas.cm-dark { background: #0B0D10; color: #EFE9D9; }
  .cm-canvas.cm-outro { background: #136636; color: #EFE9D9; }
  .cm-grid-bg {
    position: absolute; inset: 0; pointer-events: none;
    background-image: linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image: linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px);
  }
  .cm-corner { position: absolute; width: 34px; height: 34px; border-color: #0F0F0F; border-style: solid; pointer-events: none; z-index: 4; }
  .cm-canvas.cm-outro .cm-corner { border-color: #EFE9D9; }
  .cm-corner.tl { top: 235px; left: 48px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 235px; right: 48px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { top: 1255px; left: 48px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .cm-corner.br { top: 1255px; right: 48px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }

  .v-blur-bg { position: absolute; inset: 0; width: 1080px; height: 1920px; object-fit: cover; filter: blur(38px) brightness(0.42); transform: scale(1.12); pointer-events: none; z-index: 1; }
  .v-scrim { position: absolute; inset: 0; background: rgba(10,12,14,0.28); pointer-events: none; z-index: 2; }
  .v-big-win {
    position: absolute; left: 28px; top: 340px; width: 1024px; height: 576px;
    border-radius: 26px; border: 6px solid #0F0F0F; box-shadow: 10px 10px 0 #E85A1F;
    overflow: hidden; background: #0B0D10; z-index: 3;
  }
  .v-big-win video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .cm-hpill {
    display: inline-flex; align-items: center; gap: 12px; padding: 14px 26px;
    border-radius: 999px; border: 4px solid #0F0F0F; font-size: 27px; font-weight: 900;
    line-height: 1.16; box-shadow: 6px 6px 0 #0F0F0F; white-space: nowrap;
  }
  .v-top-pill { position: absolute; left: 56px; top: 248px; max-width: 820px; z-index: 9; }
  .v-bot-stack { position: absolute; left: 56px; top: 942px; max-width: 820px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; z-index: 9; }
  .cm-hpill.dark { background: #0F0F0F; color: #EFE9D9; border-color: #EFE9D9; }
  .cm-hpill.green { background: #136636; color: #EFE9D9; }
  .cm-hpill.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-hpill.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-hpill.orange { background: #B83B0B; color: #EFE9D9; }
  .ill-img { position: absolute; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(8px 12px 0 rgba(15,15,15,0.22)); z-index: 5; }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
`;

function wrapSceneHtml({ numStr, title, dur, bodyHtml, extraCss = "", scriptInner = "" }) {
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
  const drawPath = (sel, t, dur = 0.8, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 600;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: dur, ease }, t);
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

const SHOT_MAP = Object.fromEntries(TL_DATA.shots.map((s) => [String(s.num).padStart(2, "0"), s]));

function canvasCream(inner, extraClass = "") {
  return `<div class="cm-canvas ${extraClass}" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
    ${inner}
  </div>`;
}

function brollScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const dur = sh.dur;
  const st = sh.vin;

  if (st > 0.5) queueSfx(st, 0.04, "whoosh");
  queueSfx(st, cfg.topPill.t, cfg.topPill.sfx || "pop");

  const tlVar = regVar(`s9x16_${n}_tl`, `Cảnh ${n} — Nhãn trên`, cfg.topPill.text);
  const botHtml = cfg.botPills.map((b, idx) => {
    const bv = regVar(`s9x16_${n}_b${idx + 1}`, `Cảnh ${n} — Thẻ ${idx + 1}`, b.text);
    queueSfx(st, b.t, b.sfx || "pop");
    return `<div class="cm-hpill ${b.cls}" id="s${n}-b${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${b.icon || ""}<span data-var-text="${bv}">${esc(b.text)}</span></div>`;
  }).join("\n      ");

  const botJs = cfg.botPills.map((b, idx) =>
    `popIn('#s${n}-b${idx}', ${b.t.toFixed(2)}, { x: -24, scale: 0.92 }, { x: 0, scale: 1 }, 0.34);`
  ).join("\n  ");

  const bodyHtml = `<div class="cm-canvas cm-dark" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="v-blur-bg" src="../assets/broll-stills/shot-${n}.jpg" alt="" data-layout-allow-overlap data-layout-allow-overflow/>
    <div class="v-scrim" data-layout-allow-overlap></div>
    <div class="cm-hpill ${cfg.topPill.cls} v-top-pill" id="s${n}-top" data-layout-allow-overlap data-layout-allow-occlusion>${cfg.topPill.icon || ""}<span data-var-text="${tlVar}">${esc(cfg.topPill.text)}</span></div>
    <div class="v-big-win" id="s${n}-win" data-layout-allow-overlap>
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion>
      ${botHtml}
    </div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.95 }, { scale: 1, duration: 0.40, ease: 'power3.out' }, 0);
  popIn('#s${n}-top', ${cfg.topPill.t.toFixed(2)}, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.34);
  ${botJs}`;

  return wrapSceneHtml({ numStr: n, title: cfg.topPill.text, dur, bodyHtml, scriptInner });
}

const BROLL_CONFIGS = [
  { shot: "01", topPill: { text: "GIÁ 2026", cls: "dark", icon: ICONS.tag, t: 0.25 }, botPills: [
    { text: "FLAGSHIP: 35–40TR", cls: "green", t: 3.80, sfx: "pop" },
    { text: "MÁY GẬP: 50–60TR", cls: "pink", t: 6.20, sfx: "ping" },
    { text: "TẦM TRUNG: 10–12TR", cls: "yellow", t: 10.50, sfx: "pop" },
  ]},
  { shot: "06", topPill: { text: "1. SÓNG THẦN AI", cls: "pink", icon: ICONS.server, t: 0.30 }, botPills: [
    { text: "NVIDIA • OPENAI • GOOGLE", cls: "dark", t: 11.80, sfx: "notify" },
  ]},
  { shot: "07", topPill: { text: "BỘ NHỚ HBM", cls: "dark", icon: ICONS.chip, t: 0.30 }, botPills: [
    { text: "LỢI NHUẬN VƯỢT TRỘI", cls: "green", t: 6.20, sfx: "ding" },
  ]},
  { shot: "08", topPill: { text: "SK HYNIX • SAMSUNG • MICRON", cls: "dark", icon: ICONS.factory, t: 0.45 }, botPills: [
    { text: "CHUYỂN SANG HBM & RDIMM", cls: "orange", t: 5.80, sfx: "slam" },
  ]},
  { shot: "10", topPill: { text: "CHI PHÍ LINH KIỆN", cls: "orange", icon: ICONS.chip, t: 0.40 }, botPills: [
    { text: "GIÁ RẺ: BoM +70%", cls: "orange", t: 5.20, sfx: "warn" },
    { text: "DRAM > CHIP SoC", cls: "pink", t: 12.60, sfx: "slam" },
  ]},
  { shot: "11", topPill: { text: "2. ĐĨA $30.000", cls: "orange", icon: ICONS.chip, t: 0.40 }, botPills: [
    { text: "TIẾN TRÌNH 2NM", cls: "yellow", t: 6.80, sfx: "ping" },
  ]},
  { shot: "13", topPill: { text: "100 LỚP KHẮC EUV", cls: "dark", icon: ICONS.chip, t: 0.45 }, botPills: [
    { text: "APPLE A20 PRO (2NM)", cls: "dark", t: 1.20, sfx: "pop" },
    { text: "SD 8 ELITE GEN 6", cls: "pink", t: 3.40, sfx: "pop" },
  ]},
  { shot: "14", topPill: { text: "TSMC • ĐÀI LOAN", cls: "dark", icon: ICONS.factory, t: 0.40 }, botPills: [
    { text: "XẾP HÀNG ĐỘC QUYỀN", cls: "orange", t: 2.80, sfx: "slam" },
  ]},
  { shot: "16", topPill: { text: "LỰA CHỌN CỦA HÃNG", cls: "dark", icon: ICONS.bolt, t: 0.45 }, botPills: [
    { text: "ĐẨY SANG NGƯỜI MUA", cls: "orange", t: 7.40, sfx: "warn" },
    { text: "iPHONE 18 PRO: +$100", cls: "pink", t: 13.40, sfx: "ping" },
  ]},
  { shot: "20", topPill: { text: "BẬC THANG GIÁ", cls: "pink", icon: ICONS.tag, t: 0.40 }, botPills: [
    { text: "GẬP: 50TR+ (DUO / FOLD 8)", cls: "pink", t: 4.80, sfx: "pop" },
    { text: "ULTRA: 40TR", cls: "orange", t: 9.80, sfx: "pop" },
    { text: "PRO: 30TR (HỢP LÝ)", cls: "green", t: 13.50, sfx: "ding" },
  ]},
  { shot: "21", topPill: { text: "BỘ NHỚ & TRẢ GÓP", cls: "yellow", icon: ICONS.tag, t: 0.40 }, botPills: [
    { text: "512GB / 1TB: SIÊU LỢI NHUẬN", cls: "dark", t: 2.80, sfx: "pop" },
    { text: "TRẢ GÓP 0% → >2TR/THÁNG", cls: "green", t: 9.60, sfx: "ping" },
  ]},
  { shot: "23", topPill: { text: "iPHONE 4 • 3,5\" • 5MP", cls: "dark", icon: ICONS.tag, t: 0.50 }, botPills: [
    { text: "$649 (2010) → ~$1.000 (2026)", cls: "yellow", t: 8.80, sfx: "ding" },
  ]},
  { shot: "28", topPill: { text: "NƯỚC ĐI 1", cls: "green", icon: ICONS.shield, t: 0.45 }, botPills: [
    { text: "GIỮ MÁY HIỆN TẠI 3–4 NĂM", cls: "green", t: 10.60, sfx: "ding" },
  ]},
  { shot: "29", topPill: { text: "NƯỚC ĐI 2", cls: "yellow", icon: ICONS.check, t: 0.45 }, botPills: [
    { text: "FLAGSHIP CŨ / LIKENEW", cls: "yellow", t: 1.50, sfx: "pop" },
    { text: "TRÁNH THUẾ 2NM + RAM AI", cls: "orange", t: 12.80, sfx: "notify" },
  ]},
];

// Shot #24: B-Roll Hero + 3x2 Isotropic Animated SVG Device Icons
function buildScene24() {
  const n = "24";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh");
  const vTop = regVar("s9x16_24_tl", "Cảnh 24 — Nhãn trên", "6 THIẾT BỊ TRONG 1");
  const cueTimes = [4.0, 5.8, 7.6, 9.2, 10.8, 12.6];
  cueTimes.forEach((t) => queueSfx(st, t, "pop"));

  const bodyHtml = `<div class="cm-canvas cm-dark" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="v-blur-bg" src="../assets/broll-stills/shot-24.jpg" alt="" data-layout-allow-overlap data-layout-allow-overflow/>
    <div class="v-scrim" data-layout-allow-overlap></div>
    <div class="cm-hpill green v-top-pill" id="s24-top" data-layout-allow-overlap data-layout-allow-occlusion>${ICONS.bolt}<span data-var-text="${vTop}">6 THIẾT BỊ TRONG 1</span></div>
    <div class="v-big-win" id="s24-win" data-layout-allow-overlap>
      <video id="vid_wb_24" class="clip" data-layout-allow-overlap src="../assets/broll/shot-24.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <svg viewBox="0 0 840 310" width="840" height="310" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:56px;top:946px;z-index:9;">
      <g transform="translate(20,10)"><g id="s24-i1">
        <rect x="0" y="18" width="126" height="92" rx="18" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="3"/>
        <rect x="38" y="4" width="50" height="20" rx="8" fill="#136636" stroke="#EFE9D9" stroke-width="3"/>
        <circle cx="63" cy="64" r="32" fill="#F5C518" stroke="#EFE9D9" stroke-width="4"/>
        <circle cx="63" cy="64" r="14" fill="#0F0F0F"/>
      </g></g>
      <g transform="translate(300,10)"><g id="s24-i2">
        <rect x="0" y="24" width="104" height="82" rx="16" fill="#136636" stroke="#EFE9D9" stroke-width="3"/>
        <polygon points="104,44 144,28 144,102 104,86" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="38" cy="14" r="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3"/>
        <circle cx="76" cy="14" r="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3"/>
      </g></g>
      <g transform="translate(580,18)"><g id="s24-i3">
        <rect x="0" y="12" width="144" height="84" rx="42" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/>
        <path d="M32,54 h28 M46,40 v28" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
        <circle cx="102" cy="44" r="8" fill="#136636"/><circle cx="118" cy="62" r="8" fill="#F5C518"/>
      </g></g>
      <g transform="translate(36,158)"><g id="s24-i4">
        <path d="M48,112 C48,112 10,74 10,44 A38,38 0 1,1 86,44 C86,74 48,112 48,112 Z" fill="#E85A1F" stroke="#EFE9D9" stroke-width="4"/>
        <circle cx="48" cy="44" r="14" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="3"/>
      </g></g>
      <g transform="translate(300,164)"><g id="s24-i5">
        <rect x="14" y="8" width="116" height="76" rx="12" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="28" y="22" width="88" height="48" rx="6" fill="#136636"/>
        <path d="M0,90 L144,90 L130,106 L14,106 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
      </g></g>
      <g transform="translate(580,166)"><g id="s24-i6">
        <rect x="0" y="8" width="140" height="90" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <rect x="0" y="28" width="140" height="18" fill="#0F0F0F"/>
        <rect x="18" y="62" width="32" height="18" rx="4" fill="#E85A1F"/>
      </g></g>
    </svg>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s24-win'), { scale: 0.95 }, { scale: 1, duration: 0.40, ease: 'power3.out' }, 0);
  popIn('#s24-top', 0.30, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.34);
  ${cueTimes.map((t, i) => `popIn('#s24-i${i + 1}', ${t.toFixed(2)}, { scale: 0.4, y: 24 }, { scale: 1, y: 0 }, 0.32);`).join("\n  ")}
  `;

  return wrapSceneHtml({ numStr: n, title: "6 thiết bị trong 1", dur, bodyHtml, scriptInner });
}

// --- Open-Canvas Visual-First Motion Scenes ---
function buildScene02() {
  const n = "02"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 4.8, "ping"); queueSfx(st, 6.2, "sparkle"); queueSfx(st, 12.6, "pop"); queueSfx(st, 14.0, "ding");
  const vAsp = regVar("s9x16_02_asp", "Cảnh 02 — IDC ASP", "$581");
  const vPct = regVar("s9x16_02_pct", "Cảnh 02 — Tăng trưởng", "IDC +27,6%");
  const vCp = regVar("s9x16_02_cp", "Cảnh 02 — Counterpoint", "$442");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <path id="s02-curve" d="M68,1080 Q380,1010 540,690 T860,300" fill="none" stroke="#B83B0B" stroke-width="18" stroke-linecap="round" stroke-dasharray="36 20"/>
      <g transform="translate(816,256)"><g id="s02-arrow"><polygon points="74,0 0,32 58,86" fill="#B83B0B"/></g></g>
      <g transform="translate(66,296)"><g id="s02-idc">
        <rect x="0" y="0" width="404" height="246" rx="54" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
        <text x="202" y="132" text-anchor="middle" font-size="102" font-weight="900" fill="#0F0F0F" data-var-text="${vAsp}">$581</text>
        <text x="202" y="204" text-anchor="middle" font-size="36" font-weight="900" fill="#B83B0B" data-var-text="${vPct}">IDC +27,6%</text>
      </g></g>
      <line x1="72" y1="1186" x2="880" y2="1186" stroke="#0F0F0F" stroke-width="10" stroke-linecap="round"/>
      <g transform="translate(132,1022)"><g id="s02-b1">
        <rect x="0" y="0" width="252" height="164" rx="28" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="7"/>
        <text x="126" y="102" text-anchor="middle" font-size="52" font-weight="900">$348</text>
      </g></g>
      <path id="s02-up" d="M406,1054 L476,984" stroke="#136636" stroke-width="12" stroke-linecap="round"/>
      <g transform="translate(504,874)"><g id="s02-b2">
        <rect x="0" y="0" width="342" height="312" rx="40" fill="#136636" stroke="#0F0F0F" stroke-width="8"/>
        <text x="171" y="156" text-anchor="middle" font-size="78" font-weight="900" fill="#EFE9D9" data-var-text="${vCp}">$442</text>
        <text x="171" y="232" text-anchor="middle" font-size="36" font-weight="900" fill="#F5C518">+27% YoY</text>
      </g></g>
    </svg>
    <img id="s02-rocket" class="ill-img" src="../assets/illustrations/phone_rocket.png" alt="Phone Rocket" data-layout-allow-overlap data-layout-allow-occlusion style="left:410px;top:310px;width:490px;height:510px;"/>
  `);

  const scriptInner = `
  drawPath('#s02-curve', 4.6, 1.5, 'power2.out');
  popIn('#s02-arrow', 5.9, { scale: 0.4 }, { scale: 1 }, 0.28);
  popIn('#s02-rocket', 4.8, { x: -120, y: 140, scale: 0.65 }, { x: 0, y: 0, scale: 1 }, 0.65);
  popIn('#s02-idc', 6.1, { scale: 0.85, y: 20 }, { scale: 1, y: 0 }, 0.42);
  popIn('#s02-b1', 12.6, { scaleY: 0.2, y: 40 }, { scaleY: 1, y: 0 }, 0.42);
  drawPath('#s02-up', 13.4, 0.35);
  popIn('#s02-b2', 13.8, { scaleY: 0.2, y: 70 }, { scaleY: 1, y: 0 }, 0.50);
  `;
  return wrapSceneHtml({ numStr: n, title: "Kỷ lục giá 2026", dur, bodyHtml, scriptInner });
}

function buildScene03() {
  const n = "03"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 3.2, "warn"); queueSfx(st, 6.4, "pop"); queueSfx(st, 11.8, "ding");
  const vDrop = regVar("s9x16_03_drop", "Cảnh 03 — Giảm", "-16,7%");
  const vQuote = regVar("s9x16_03_q", "Cảnh 03 — Trích dẫn", "GIÁ RẺ ĐÃ CHẤM DỨT");

  const bodyHtml = canvasCream(`
    <img id="s03-crate" class="ill-img" src="../assets/illustrations/crate_falling.png" alt="Crate Falling" data-layout-allow-overlap data-layout-allow-occlusion style="left:52px;top:256px;width:410px;height:468px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
      <g transform="translate(496,330) rotate(4)"><g id="s03-drop">
        <rect x="0" y="0" width="402" height="256" rx="52" fill="#F06CA8" stroke="#0F0F0F" stroke-width="8"/>
        <text x="201" y="138" text-anchor="middle" font-size="86" font-weight="900" data-var-text="${vDrop}">-16,7%</text>
        <text x="201" y="206" text-anchor="middle" font-size="32" font-weight="900">SẢN LƯỢNG ↓</text>
      </g></g>
    </svg>
    <div id="s03-art" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:64px;top:736px;width:842px;height:482px;border-radius:34px;border:7px solid #0F0F0F;box-shadow:14px 14px 0 #E85A1F;overflow:visible;background:#FFFFFF;z-index:6;">
      <img src="../assets/articles/idc-2026.png" alt="IDC" style="width:100%;height:368px;object-fit:contain;border-radius:26px 26px 0 0;background:#FFFFFF;display:block;"/>
      <div id="s03-hl" data-layout-allow-overlap style="height:100px;background:#F5C518;border-top:6px solid #0F0F0F;border-radius:0 0 26px 26px;display:flex;align-items:center;justify-content:center;font-size:34px;font-weight:900;color:#0F0F0F;" data-var-text="${vQuote}">GIÁ RẺ ĐÃ CHẤM DỨT</div>
      <div style="position:absolute;left:398px;top:-22px;width:44px;height:44px;border-radius:50%;background:#B83B0B;border:6px solid #0F0F0F;box-shadow:3px 4px 0 #0F0F0F;"></div>
    </div>
  `);

  const scriptInner = `
  tl.set(q('#s03-art'), { rotation: -1.8 }, 0);
  popIn('#s03-crate', 0.25, { y: -60, scale: 0.86 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s03-drop', 3.20, { scale: 0.65, y: -30 }, { scale: 1, y: 0 }, 0.42);
  popIn('#s03-art', 6.40, { y: 80, scale: 0.92 }, { y: 0, scale: 1, rotation: -1.8 }, 0.48);
  popIn('#s03-hl', 11.80, { scaleX: 0.1 }, { scaleX: 1 }, 0.45);
  `;
  return wrapSceneHtml({ numStr: n, title: "IDC Giá Rẻ Chấm Dứt", dur, bodyHtml, scriptInner });
}

function buildScene04() {
  const n = "04"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 0.4, "pop"); queueSfx(st, 4.0, "ping"); queueSfx(st, 6.7, "ping");
  const v1 = regVar("s9x16_04_q1", "Cảnh 04 — Q1", "1. CƠN SỐT AI");
  const v2 = regVar("s9x16_04_q2", "Cảnh 04 — Q2", "2. RAM > CHIP");
  const v3 = regVar("s9x16_04_q3", "Cảnh 04 — Q3", "3. CHIẾN THUẬT");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <line id="s04-l1" x1="264" y1="560" x2="468" y2="820" stroke="#B83B0B" stroke-width="10" stroke-dasharray="20 14"/>
      <line id="s04-l2" x1="702" y1="560" x2="468" y2="820" stroke="#B83B0B" stroke-width="10" stroke-dasharray="20 14"/>
      <line id="s04-l3" x1="468" y1="820" x2="468" y2="1090" stroke="#B83B0B" stroke-width="10" stroke-dasharray="20 14"/>
      <g transform="translate(366,696)"><g id="s04-phone">
        <rect x="0" y="0" width="204" height="258" rx="40" fill="#0F0F0F"/>
        <rect x="18" y="24" width="168" height="210" rx="26" fill="#EFE9D9"/>
        <text x="102" y="168" text-anchor="middle" font-size="102" font-weight="900" fill="#B83B0B">?</text>
      </g></g>
      <g transform="translate(90,594)"><g id="s04-t1">
        <rect x="0" y="0" width="318" height="70" rx="35" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <text x="159" y="47" text-anchor="middle" font-size="32" font-weight="900" data-var-text="${v1}">1. CƠN SỐT AI</text>
      </g></g>
      <g transform="translate(528,594)"><g id="s04-t2">
        <rect x="0" y="0" width="366" height="70" rx="35" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <text x="183" y="47" text-anchor="middle" font-size="32" font-weight="900" data-var-text="${v2}">2. RAM &gt; CHIP</text>
      </g></g>
      <g transform="translate(258,1008)"><g id="s04-q3">
        <rect x="0" y="98" width="114" height="72" rx="14" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="144" y="56" width="114" height="114" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="288" y="12" width="126" height="158" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="12" y="186" width="396" height="70" rx="35" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <text x="210" y="233" text-anchor="middle" font-size="32" font-weight="900" fill="#F5C518" data-var-text="${v3}">3. CHIẾN THUẬT</text>
      </g></g>
    </svg>
    <img id="s04-rack" class="ill-img" src="../assets/illustrations/ai_server_rack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:102px;top:276px;width:288px;height:342px;"/>
    <img id="s04-ram" class="ill-img" src="../assets/illustrations/ram_vs_cpu.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:552px;top:288px;width:336px;height:318px;"/>
  `);

  const scriptInner = `
  popIn('#s04-phone', 0.15, { scale: 0.78 }, { scale: 1 }, 0.42);
  drawPath('#s04-l1', 0.35, 0.35);
  popIn('#s04-rack', 0.40, { y: -30, scale: 0.8 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s04-t1', 0.50, { scale: 0.85 }, { scale: 1 }, 0.36);
  drawPath('#s04-l2', 3.90, 0.35);
  popIn('#s04-ram', 4.00, { y: -30, scale: 0.8 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s04-t2', 4.10, { scale: 0.85 }, { scale: 1 }, 0.36);
  drawPath('#s04-l3', 6.60, 0.35);
  popIn('#s04-q3', 6.75, { y: 30, scale: 0.85 }, { y: 0, scale: 1 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "3 Câu hỏi điều tra", dur, bodyHtml, scriptInner });
}

function buildScene05() {
  const n = "05"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 3.2, "pop"); queueSfx(st, 6.5, "click"); queueSfx(st, 9.6, "ding");
  const vSrc = regVar("s9x16_05_src", "Cảnh 05 — Nguồn", "TỔNG HỢP NGUỒN");
  const vCmt = regVar("s9x16_05_cmt", "Cảnh 05 — Góp ý", "GÓP Ý BÊN DƯỚI");
  const vPlay = regVar("s9x16_05_go", "Cảnh 05 — Bắt đầu", "BẮT ĐẦU NGAY");

  const bodyHtml = canvasCream(`
    <img id="s05-stack" class="ill-img" src="../assets/illustrations/research_stack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:144px;top:300px;width:654px;height:654px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g transform="translate(72,972)"><g id="s05-b1">
        <rect x="0" y="0" width="402" height="96" rx="48" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="7"/>
        <text x="201" y="61" text-anchor="middle" font-size="32" font-weight="900" data-var-text="${vSrc}">TỔNG HỢP NGUỒN</text>
      </g></g>
      <g transform="translate(498,972)"><g id="s05-b2">
        <rect x="0" y="0" width="390" height="96" rx="48" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="195" y="61" text-anchor="middle" font-size="32" font-weight="900" data-var-text="${vCmt}">GÓP Ý BÊN DƯỚI</text>
      </g></g>
      <g transform="translate(156,1110)"><g id="s05-go">
        <rect x="0" y="0" width="636" height="132" rx="66" fill="#136636" stroke="#0F0F0F" stroke-width="8"/>
        <polygon points="96,39 150,66 96,93" fill="#F5C518"/>
        <text x="356" y="83" text-anchor="middle" font-size="42" font-weight="900" fill="#EFE9D9" data-var-text="${vPlay}">BẮT ĐẦU NGAY</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s05-stack', 0.20, { scale: 0.85, y: -30 }, { scale: 1, y: 0 }, 0.50);
  popIn('#s05-b1', 3.20, { y: 30, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s05-b2', 6.50, { y: 30, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s05-go', 9.60, { scale: 0.84, y: 20 }, { scale: 1, y: 0 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "Disclaimer & Bắt đầu", dur, bodyHtml, scriptInner });
}

function buildScene09() {
  const n = "09"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 3.2, "ping"); queueSfx(st, 8.8, "warn");
  const vPct = regVar("s9x16_09_pct", "Cảnh 09 — Chiếm", "51%");
  const vStk = regVar("s9x16_09_stk", "Cảnh 09 — Kho", "< 4 TUẦN KHO");

  const cells = Array.from({ length: 100 }, (_, i) => {
    const r = Math.floor(i / 10); const c = i % 10;
    const isAi = i < 51;
    return `<rect class="${isAi ? "w-ai" : "w-ph"}" x="${60 + c * 51}" y="${384 + r * 51}" width="39" height="39" rx="9" fill="${isAi ? "#E85A1F" : "#E4DCC4"}" stroke="#0F0F0F" stroke-width="3"/>`;
  }).join("");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g transform="translate(60,276)"><g id="s09-hdr">
        <rect x="0" y="0" width="570" height="78" rx="39" fill="#0F0F0F"/>
        <text x="285" y="51" text-anchor="middle" font-size="31" font-weight="900" fill="#F5C518">TRENDFORCE • DRAM 2026</text>
      </g></g>
      <g id="s09-grid">${cells}</g>
      <path id="s09-pipe" d="M576,624 L648,624" stroke="#E85A1F" stroke-width="15" stroke-dasharray="15 12" stroke-linecap="round"/>
      <polygon id="s09-head" points="666,624 630,600 630,648" fill="#E85A1F"/>
      <g transform="translate(654,840)"><g id="s09-51">
        <rect x="0" y="0" width="246" height="108" rx="36" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <text x="123" y="76" text-anchor="middle" font-size="66" font-weight="900" data-var-text="${vPct}">51%</text>
      </g></g>
      <g transform="translate(72,1008)"><g id="s09-bat">
        <rect x="0" y="0" width="822" height="174" rx="48" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="8"/>
        <rect x="42" y="36" width="192" height="102" rx="20" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="234" y="63" width="21" height="48" rx="6" fill="#0F0F0F"/>
        <rect x="57" y="51" width="48" height="72" rx="9" fill="#B83B0B"/>
        <text x="540" y="78" text-anchor="middle" font-size="32" font-weight="900" fill="#B83B0B">BÁO ĐỘNG ĐỎ</text>
        <text x="540" y="138" text-anchor="middle" font-size="45" font-weight="900" data-var-text="${vStk}">&lt; 4 TUẦN KHO</text>
      </g></g>
    </svg>
    <img id="s09-rack" class="ill-img" src="../assets/illustrations/ai_server_rack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:654px;top:306px;width:252px;height:528px;"/>
  `);

  const scriptInner = `
  popIn('#s09-hdr', 0.25, { y: -20 }, { y: 0 }, 0.36);
  tl.fromTo(qa('.w-ai, .w-ph'), { scale: 0.4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: 0.015, duration: 0.24, ease: 'back.out(1.2)' }, 0.35);
  popIn('#s09-rack', 2.80, { scale: 0.85, x: 40 }, { scale: 1, x: 0 }, 0.45);
  drawPath('#s09-pipe', 3.00, 0.40);
  popIn('#s09-head', 3.25, { scale: 0.4 }, { scale: 1 }, 0.20);
  popIn('#s09-51', 3.30, { scale: 0.7 }, { scale: 1 }, 0.40);
  popIn('#s09-bat', 8.80, { y: 30, scale: 0.9 }, { y: 0, scale: 1 }, 0.44);
  `;
  return wrapSceneHtml({ numStr: n, title: "51% DRAM cho AI Server", dur, bodyHtml, scriptInner });
}

function buildScene12() {
  const n = "12"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 5.5, "warn");
  const vTag = regVar("s9x16_12_tag", "Cảnh 12 — Nhãn", "2NM ↑");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g transform="translate(60,276)"><g id="s12-hdr">
        <rect x="0" y="0" width="702" height="84" rx="42" fill="#0F0F0F"/>
        <text x="351" y="54" text-anchor="middle" font-size="32" font-weight="900" fill="#EFE9D9">ĐỊNH LUẬT MOORE ĐẢO NGƯỢC</text>
      </g></g>
      <line x1="72" y1="1092" x2="882" y2="1092" stroke="#0F0F0F" stroke-width="10" stroke-linecap="round"/>
      <path id="s12-dn" d="M126,570 L324,804 L516,1008" fill="none" stroke="#136636" stroke-width="20" stroke-linecap="round"/>
      <path id="s12-up" d="M516,1008 L762,546" fill="none" stroke="#B83B0B" stroke-width="24" stroke-linecap="round"/>
      <g transform="translate(714,486)"><g id="s12-head"><polygon points="78,0 0,54 90,102" fill="#B83B0B"/></g></g>
      <circle id="s12-d1" cx="126" cy="570" r="24" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
      <circle id="s12-d2" cx="324" cy="804" r="24" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
      <circle id="s12-d3" cx="516" cy="1008" r="27" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
      <g transform="translate(654,990)"><g id="s12-2nm">
        <rect x="0" y="0" width="180" height="72" rx="36" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <text x="90" y="48" text-anchor="middle" font-size="32" font-weight="900" data-var-text="${vTag}">2NM ↑</text>
      </g></g>
      <text x="126" y="1164" text-anchor="middle" font-size="32" font-weight="900">14nm</text>
      <text x="324" y="1164" text-anchor="middle" font-size="32" font-weight="900">5nm</text>
      <text x="516" y="1164" text-anchor="middle" font-size="32" font-weight="900">3nm</text>
      <text x="744" y="1164" text-anchor="middle" font-size="32" font-weight="900" fill="#B83B0B">ĐẮT VỌT</text>
    </svg>
    <img id="s12-wafer" class="ill-img" src="../assets/illustrations/wafer_euv.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:564px;top:654px;width:354px;height:342px;"/>
  `);

  const scriptInner = `
  popIn('#s12-hdr', 0.25, { y: -20 }, { y: 0 }, 0.35);
  popIn('#s12-d1', 0.60, { scale: 0.2 }, { scale: 1 }, 0.25);
  drawPath('#s12-dn', 0.70, 2.20);
  popIn('#s12-d2', 1.70, { scale: 0.2 }, { scale: 1 }, 0.25);
  popIn('#s12-d3', 2.80, { scale: 0.2 }, { scale: 1 }, 0.25);
  drawPath('#s12-up', 5.40, 1.00, 'power3.out');
  popIn('#s12-head', 6.25, { scale: 0.4 }, { scale: 1 }, 0.24);
  popIn('#s12-wafer', 5.60, { scale: 0.5, y: 40 }, { scale: 1, y: 0 }, 0.48);
  popIn('#s12-2nm', 6.10, { scale: 0.8 }, { scale: 1 }, 0.36);
  `;
  return wrapSceneHtml({ numStr: n, title: "Đảo ngược Moore", dur, bodyHtml, scriptInner });
}

function buildScene15() {
  const n = "15"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 1.5, "pop"); queueSfx(st, 5.2, "ping"); queueSfx(st, 11.4, "slam");
  const v30 = regVar("s9x16_15_p30", "Cảnh 15 — 2nm", "2NM • $30.000");
  const vNo = regVar("s9x16_15_no", "Cảnh 15 — Tem", "0% CHIẾT KHẤU");
  const vCmp = regVar("s9x16_15_cmp", "Cảnh 15 — So sánh", "+45–50% VS 3NM");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g transform="translate(60,276)"><g id="s15-hdr">
        <rect x="0" y="0" width="708" height="84" rx="42" fill="#0F0F0F"/>
        <text x="354" y="54" text-anchor="middle" font-size="34" font-weight="900" fill="#F5C518">ĐĨA SILICON 12 INCH</text>
      </g></g>
      <g transform="translate(120,408)"><g id="s15-w4">
        <circle cx="120" cy="120" r="120" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="7"/>
        <text x="120" y="114" text-anchor="middle" font-size="36" font-weight="900">4NM</text>
        <text x="120" y="164" text-anchor="middle" font-size="32" font-weight="900">~$15K</text>
      </g></g>
      <g transform="translate(492,384)"><g id="s15-w3">
        <circle cx="144" cy="144" r="144" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="144" y="132" text-anchor="middle" font-size="36" font-weight="900">3NM</text>
        <text x="144" y="188" text-anchor="middle" font-size="34" font-weight="900">$18–20K</text>
      </g></g>
    </svg>
    <img id="s15-w2" class="ill-img" src="../assets/illustrations/wafer_euv.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:168px;top:654px;width:552px;height:534px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:7;">
      <g transform="translate(234,1038)"><g id="s15-tag">
        <rect x="0" y="0" width="426" height="108" rx="54" fill="#0F0F0F" stroke="#F5C518" stroke-width="7"/>
        <text x="213" y="70" text-anchor="middle" font-size="44" font-weight="900" fill="#F5C518" data-var-text="${v30}">2NM • $30.000</text>
      </g></g>
      <g transform="translate(534,726) rotate(-8)"><g id="s15-stamp">
        <rect x="0" y="0" width="354" height="78" rx="39" fill="#B83B0B" stroke="#0F0F0F" stroke-width="6"/>
        <text x="177" y="51" text-anchor="middle" font-size="30" font-weight="900" fill="#EFE9D9" data-var-text="${vNo}">0% CHIẾT KHẤU</text>
      </g></g>
      <g transform="translate(138,1176)"><g id="s15-cmp">
        <rect x="0" y="0" width="630" height="78" rx="39" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <text x="315" y="51" text-anchor="middle" font-size="32" font-weight="900" fill="#EFE9D9" data-var-text="${vCmp}">+45–50% VS 3NM</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s15-hdr', 0.25, { y: -20 }, { y: 0 }, 0.35);
  popIn('#s15-w4', 1.40, { scale: 0.7 }, { scale: 1 }, 0.36);
  popIn('#s15-w3', 2.40, { scale: 0.7 }, { scale: 1 }, 0.38);
  popIn('#s15-w2', 4.60, { scale: 0.65, y: 40 }, { scale: 1, y: 0 }, 0.48);
  popIn('#s15-tag', 5.10, { scale: 0.8 }, { scale: 1 }, 0.38);
  popIn('#s15-cmp', 6.80, { y: 30, scale: 0.88 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s15-stamp', 11.40, { scale: 1.5, y: -30 }, { scale: 1, y: 0 }, 0.35);
  `;
  return wrapSceneHtml({ numStr: n, title: "Wafer 2nm $30.000", dur, bodyHtml, scriptInner });
}

function buildScene17() {
  const n = "17"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 2.2, "pop"); queueSfx(st, 4.5, "ding");
  const vL = regVar("s9x16_17_l", "Cảnh 17 — Trái", "BÁN ÍT ↓");
  const vR = regVar("s9x16_17_r", "Cảnh 17 — Phải", "LỜI DÀY ↑");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s17-phones">
        <rect x="126" y="306" width="66" height="114" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="210" y="306" width="66" height="114" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="294" y="306" width="66" height="114" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="378" y="306" width="66" height="114" rx="12" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4" stroke-dasharray="9 6"/>
      </g>
      <path id="s17-arr" d="M486,363 L564,363" stroke="#B83B0B" stroke-width="12" stroke-linecap="round"/>
      <g transform="translate(606,318)"><g id="s17-bl">
        <rect x="0" y="0" width="270" height="96" rx="48" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <text x="135" y="61" text-anchor="middle" font-size="34" font-weight="900" data-var-text="${vL}">BÁN ÍT ↓</text>
      </g></g>
      <circle id="s17-ring" cx="468" cy="666" r="168" fill="none" stroke="#0F0F0F" stroke-width="15" stroke-dasharray="42 24"/>
      <g transform="translate(468,666)"><g id="s17-core">
        <circle cx="0" cy="0" r="132" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
        <text x="0" y="6" text-anchor="middle" font-size="72" font-weight="900" fill="#B83B0B">4</text>
        <text x="0" y="60" text-anchor="middle" font-size="33" font-weight="900">NĂM</text>
      </g></g>
      <g transform="translate(522,990)"><g id="s17-br">
        <rect x="0" y="0" width="354" height="114" rx="57" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
        <text x="177" y="72" text-anchor="middle" font-size="39" font-weight="900" fill="#F5C518" data-var-text="${vR}">LỜI DÀY ↑</text>
      </g></g>
    </svg>
    <img id="s17-coins" class="ill-img" src="../assets/illustrations/gold_coins_stack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:102px;top:828px;width:408px;height:420px;"/>
  `);

  const scriptInner = `
  popIn('#s17-phones', 0.30, { x: -30 }, { x: 0 }, 0.38);
  drawPath('#s17-arr', 1.80, 0.35);
  popIn('#s17-bl', 2.20, { scale: 0.7 }, { scale: 1 }, 0.36);
  popIn('#s17-core', 0.45, { scale: 0.6 }, { scale: 1 }, 0.42);
  tl.to(q('#s17-ring'), { rotation: 360, svgOrigin: '468 666', duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  popIn('#s17-coins', 4.30, { y: 60, scale: 0.7 }, { y: 0, scale: 1 }, 0.48);
  popIn('#s17-br', 4.70, { scale: 0.75 }, { scale: 1 }, 0.38);
  `;
  return wrapSceneHtml({ numStr: n, title: "Chu kỳ 4 năm", dur, bodyHtml, scriptInner });
}

function buildScene18() {
  const n = "18"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 1.4, "pop"); queueSfx(st, 8.2, "ding"); queueSfx(st, 15.0, "ping");
  const vOld = regVar("s9x16_18_old", "Cảnh 18 — Cũ", "1,2–2 NĂM");
  const vNew = regVar("s9x16_18_new", "Cảnh 18 — Mới", "> 4 NĂM");
  const vOs = regVar("s9x16_18_os", "Cảnh 18 — OS", "5–7 NĂM OS");

  const bodyHtml = canvasCream(`
    <img id="s18-old" class="ill-img" src="../assets/illustrations/old_cracked_phone.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:60px;top:288px;width:336px;height:426px;"/>
    <img id="s18-new" class="ill-img" src="../assets/illustrations/new_flagship_shield.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:522px;top:804px;width:366px;height:438px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g transform="translate(420,350)"><g id="s18-t1">
        <text x="228" y="48" text-anchor="middle" font-size="36" font-weight="900">10 NĂM TRƯỚC</text>
        <text x="228" y="168" text-anchor="middle" font-size="84" font-weight="900" fill="#B83B0B" data-var-text="${vOld}">1,2–2 NĂM</text>
        <rect x="24" y="210" width="408" height="72" rx="36" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
        <text x="228" y="257" text-anchor="middle" font-size="30" font-weight="900">LAG • ĐẦY BỘ NHỚ</text>
      </g></g>
      <line x1="84" y1="756" x2="864" y2="756" stroke="#0F0F0F" stroke-width="9" stroke-dasharray="24 18"/>
      <g transform="translate(468,756)"><g id="s18-mid">
        <circle cx="0" cy="0" r="42" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
        <path d="M0,-21 L0,21 M-18,3 L0,21 L18,3" stroke="#EFE9D9" stroke-width="8" stroke-linecap="round" fill="none"/>
      </g></g>
      <g transform="translate(66,874)"><g id="s18-t2">
        <text x="228" y="48" text-anchor="middle" font-size="36" font-weight="900" fill="#136636">2026 → 2027</text>
        <text x="228" y="168" text-anchor="middle" font-size="90" font-weight="900" fill="#136636" data-var-text="${vNew}">&gt; 4 NĂM</text>
        <rect x="24" y="216" width="408" height="84" rx="42" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <text x="228" y="270" text-anchor="middle" font-size="33" font-weight="900" fill="#F5C518" data-var-text="${vOs}">5–7 NĂM OS</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s18-old', 0.40, { scale: 0.75, x: -40 }, { scale: 1, x: 0 }, 0.45);
  popIn('#s18-t1', 1.35, { y: 20, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s18-mid', 7.40, { scale: 0.3 }, { scale: 1 }, 0.32);
  popIn('#s18-new', 8.10, { scale: 0.75, x: 40 }, { scale: 1, x: 0 }, 0.48);
  popIn('#s18-t2', 8.80, { y: 20, scale: 0.9 }, { y: 0, scale: 1 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "Chu kỳ 1,2 năm vs > 4 năm", dur, bodyHtml, scriptInner });
}

function buildScene19() {
  const n = "19"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 5.2, "slam"); queueSfx(st, 12.8, "ding");
  const vAsp = regVar("s9x16_19_asp", "Cảnh 19 — ASP", "ASP ↑");
  const vSh = regVar("s9x16_19_sh", "Cảnh 19 — Cổ đông", "LÃI CỔ ĐÔNG ↑");

  const bodyHtml = canvasCream(`
    <img id="s19-coins" class="ill-img" src="../assets/illustrations/gold_coins_stack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:552px;top:312px;width:320px;height:336px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g transform="translate(60,276)"><g id="s19-hdr">
        <rect x="0" y="0" width="744" height="84" rx="42" fill="#0F0F0F"/>
        <text x="372" y="54" text-anchor="middle" font-size="31" font-weight="900" fill="#EFE9D9">APPLE • SAMSUNG • OPPO</text>
      </g></g>
      <polygon points="480,858 384,1098 576,1098" fill="#E85A1F" stroke="#0F0F0F" stroke-width="9"/>
      <g transform="translate(480,858)"><g id="s19-beam">
        <line x1="-396" y1="0" x2="396" y2="0" stroke="#0F0F0F" stroke-width="24" stroke-linecap="round"/>
        <g transform="translate(-390,-210)">
          <rect x="0" y="0" width="288" height="174" rx="36" fill="#F06CA8" stroke="#0F0F0F" stroke-width="8"/>
          <text x="144" y="80" text-anchor="middle" font-size="36" font-weight="900">SẢN LƯỢNG</text>
          <text x="144" y="140" text-anchor="middle" font-size="52" font-weight="900">↓ RƠI</text>
        </g>
        <g transform="translate(72,-150)">
          <rect x="0" y="0" width="294" height="108" rx="36" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
          <text x="147" y="70" text-anchor="middle" font-size="45" font-weight="900" data-var-text="${vAsp}">ASP ↑</text>
        </g>
      </g></g>
      <g transform="translate(192,1134)"><g id="s19-sh">
        <rect x="0" y="0" width="582" height="108" rx="54" fill="#136636" stroke="#0F0F0F" stroke-width="8"/>
        <text x="291" y="70" text-anchor="middle" font-size="39" font-weight="900" fill="#F5C518" data-var-text="${vSh}">LÃI CỔ ĐÔNG ↑</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s19-hdr', 0.25, { y: -20 }, { y: 0 }, 0.35);
  tl.set(q('#s19-beam'), { rotation: 6 }, 0);
  tl.to(q('#s19-beam'), { rotation: -13, duration: 1.6, ease: 'power2.inOut' }, 5.0);
  popIn('#s19-coins', 12.6, { y: 70, scale: 0.6 }, { y: 0, scale: 1 }, 0.48);
  popIn('#s19-sh', 13.0, { scale: 0.75, y: 20 }, { scale: 1, y: 0 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "Đòn bẩy ép ASP của CEO", dur, bodyHtml, scriptInner });
}

function buildScene22() {
  const n = "22"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 5.2, "pop"); queueSfx(st, 10.6, "ding");
  const vL = regVar("s9x16_22_l", "Cảnh 22 — Trái", "LẠM PHÁT 16Y");
  const vR = regVar("s9x16_22_r", "Cảnh 22 — Phải", "GIÁ TRỊ THỰC");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g transform="translate(60,276)"><g id="s22-hdr">
        <rect x="0" y="0" width="636" height="84" rx="42" fill="#0F0F0F"/>
        <text x="318" y="54" text-anchor="middle" font-size="33" font-weight="900" fill="#F5C518">GÓC NHÌN CÔNG TÂM</text>
      </g></g>
      <polygon points="468,444 420,1188 516,1188" fill="#0F0F0F"/>
      <rect x="348" y="1176" width="240" height="42" rx="21" fill="#0F0F0F"/>
      <rect x="138" y="432" width="660" height="24" rx="12" fill="#0F0F0F"/>
      <circle cx="468" cy="444" r="30" fill="#E85A1F" stroke="#0F0F0F" stroke-width="8"/>
      <g transform="translate(216,456)"><g id="s22-left">
        <line x1="0" y1="0" x2="-114" y2="330" stroke="#0F0F0F" stroke-width="7"/>
        <line x1="0" y1="0" x2="114" y2="330" stroke="#0F0F0F" stroke-width="7"/>
        <path d="M-138,330 Q0,420 138,330 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <rect x="-108" y="192" width="216" height="114" rx="18" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <circle cx="0" cy="249" r="30" fill="#EFE9D9"/>
        <text x="0" y="264" text-anchor="middle" font-size="39" font-weight="900" fill="#136636">$</text>
        <text x="0" y="450" text-anchor="middle" font-size="33" font-weight="900" data-var-text="${vL}">LẠM PHÁT 16Y</text>
      </g></g>
      <g transform="translate(714,456)"><g id="s22-right">
        <line x1="0" y1="0" x2="-150" y2="330" stroke="#0F0F0F" stroke-width="7"/>
        <line x1="0" y1="0" x2="150" y2="330" stroke="#0F0F0F" stroke-width="7"/>
        <path d="M-168,330 Q0,420 168,330 Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <g transform="translate(-132,24) scale(2.4)">
          <rect x="8" y="14" width="38" height="28" rx="6" fill="#0F0F0F"/>
          <circle cx="27" cy="28" r="10" fill="#F5C518" stroke="#EFE9D9" stroke-width="2"/>
          <rect x="56" y="14" width="32" height="24" rx="5" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/>
          <polygon points="88,20 100,15 100,37 88,32" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
          <rect x="12" y="54" width="44" height="26" rx="13" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.2"/>
          <path d="M84,84 C84,84 72,73 72,64 A12,12 0 1,1 96,64 C96,73 84,84 84,84 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.2"/>
          <rect x="14" y="90" width="36" height="24" rx="4" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.2"/>
          <rect x="60" y="92" width="40" height="26" rx="5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.2"/>
        </g>
        <text x="0" y="450" text-anchor="middle" font-size="33" font-weight="900" fill="#136636" data-var-text="${vR}">GIÁ TRỊ THỰC</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s22-hdr', 0.25, { y: -20 }, { y: 0 }, 0.35);
  popIn('#s22-left', 5.20, { y: -30 }, { y: 0 }, 0.45);
  popIn('#s22-right', 10.60, { y: -30 }, { y: 0 }, 0.45);
  `;
  return wrapSceneHtml({ numStr: n, title: "Góc nhìn công tâm", dur, bodyHtml, scriptInner });
}

function buildScene25() {
  const n = "25"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 0.8, "pop"); queueSfx(st, 3.2, "pop"); queueSfx(st, 5.2, "ding"); queueSfx(st, 8.2, "sparkle");
  const vTot = regVar("s9x16_25_tot", "Cảnh 25 — Tổng giờ", "8.760H+");
  const vWin = regVar("s9x16_25_win", "Cảnh 25 — Kết luận", "ĐÁNG TIỀN BẬC NHẤT");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g transform="translate(60,276)"><g id="s25-hdr">
        <rect x="0" y="0" width="702" height="84" rx="42" fill="#0F0F0F"/>
        <text x="351" y="54" text-anchor="middle" font-size="31" font-weight="900" fill="#EFE9D9">CHI PHÍ TRÊN MỖI GIỜ DÙNG</text>
      </g></g>
      <g transform="translate(252,558)"><g id="s25-c1">
        <circle cx="0" cy="0" r="132" fill="#F5C518" stroke="#0F0F0F" stroke-width="9"/>
        <circle cx="0" cy="0" r="105" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
        <line x1="0" y1="0" x2="0" y2="-72" stroke="#0F0F0F" stroke-width="12" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="60" y2="30" stroke="#B83B0B" stroke-width="12" stroke-linecap="round"/>
        <rect x="-120" y="96" width="240" height="72" rx="36" fill="#0F0F0F"/>
        <text x="0" y="144" text-anchor="middle" font-size="36" font-weight="900" fill="#F5C518">5–7H/NGÀY</text>
      </g></g>
      <text x="468" y="588" text-anchor="middle" font-size="78" font-weight="900">×</text>
      <g transform="translate(546,432)"><g id="s25-c2">
        <rect x="0" y="0" width="270" height="258" rx="42" fill="#F06CA8" stroke="#0F0F0F" stroke-width="9"/>
        <rect x="0" y="0" width="270" height="72" rx="24" fill="#0F0F0F"/>
        <circle cx="66" cy="0" r="15" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="6"/>
        <circle cx="204" cy="0" r="15" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="6"/>
        <text x="135" y="186" text-anchor="middle" font-size="78" font-weight="900">4</text>
        <rect x="12" y="222" width="246" height="72" rx="36" fill="#0F0F0F"/>
        <text x="135" y="270" text-anchor="middle" font-size="36" font-weight="900" fill="#EFE9D9">4 NĂM</text>
      </g></g>
      <g transform="translate(78,792)"><g id="s25-c3">
        <rect x="0" y="0" width="780" height="240" rx="66" fill="#136636" stroke="#0F0F0F" stroke-width="9"/>
        <text x="390" y="156" text-anchor="middle" font-size="114" font-weight="900" fill="#EFE9D9" data-var-text="${vTot}">8.760H+</text>
      </g></g>
      <g transform="translate(468,1134)"><g id="s25-star">
        <polygon points="0,-84 24,-30 84,-24 36,18 51,78 0,48 -51,78 -36,18 -84,-24 -24,-30" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
      </g></g>
      <g transform="translate(132,1218)"><g id="s25-ban">
        <rect x="0" y="0" width="672" height="72" rx="36" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
        <text x="336" y="48" text-anchor="middle" font-size="32" font-weight="900" data-var-text="${vWin}">ĐÁNG TIỀN BẬC NHẤT</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s25-hdr', 0.25, { y: -20 }, { y: 0 }, 0.35);
  popIn('#s25-c1', 0.65, { scale: 0.7 }, { scale: 1 }, 0.40);
  popIn('#s25-c2', 3.00, { scale: 0.7 }, { scale: 1 }, 0.40);
  popIn('#s25-c3', 5.00, { scale: 0.75, y: 20 }, { scale: 1, y: 0 }, 0.48);
  popIn('#s25-star', 7.80, { scale: 0.2, rotation: -45 }, { scale: 1, rotation: 0 }, 0.45);
  popIn('#s25-ban', 8.10, { y: 20, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  `;
  return wrapSceneHtml({ numStr: n, title: "8.760H+ Đáng Tiền Nhất", dur, bodyHtml, scriptInner });
}

function buildScene26() {
  const n = "26"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 5.4, "slam"); queueSfx(st, 10.6, "warn");
  const vWipe = regVar("s9x16_26_wipe", "Cảnh 26 — Xóa sổ", ">230TR");

  const bodyHtml = canvasCream(`
    <img id="s26-press" class="ill-img" src="../assets/illustrations/hydraulic_press.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:174px;top:372px;width:582px;height:570px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g transform="translate(60,276)"><g id="s26-p1">
        <rect x="0" y="0" width="432" height="78" rx="39" fill="#B83B0B" stroke="#0F0F0F" stroke-width="6"/>
        <text x="216" y="51" text-anchor="middle" font-size="33" font-weight="900" fill="#EFE9D9">RAM +70%</text>
      </g></g>
      <g transform="translate(522,276)"><g id="s26-p2">
        <rect x="0" y="0" width="366" height="78" rx="39" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <text x="183" y="51" text-anchor="middle" font-size="33" font-weight="900">&lt; $200 (&lt;5TR)</text>
      </g></g>
      <g transform="translate(132,984)"><g id="s26-ghost">
        <rect x="0" y="0" width="78" height="132" rx="15" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="108" y="0" width="78" height="132" rx="15" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="216" y="0" width="78" height="132" rx="15" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
        <line id="s26-x" x1="-30" y1="6" x2="324" y2="132" stroke="#B83B0B" stroke-width="15" stroke-linecap="round"/>
      </g></g>
      <g transform="translate(474,966)"><g id="s26-wipe">
        <rect x="0" y="0" width="414" height="186" rx="48" fill="#F06CA8" stroke="#0F0F0F" stroke-width="8"/>
        <text x="207" y="102" text-anchor="middle" font-size="72" font-weight="900" data-var-text="${vWipe}">&gt;230TR</text>
        <text x="207" y="162" text-anchor="middle" font-size="32" font-weight="900" fill="#B83B0B">XÓA SỔ</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s26-p1', 0.30, { x: -30 }, { x: 0 }, 0.35);
  popIn('#s26-p2', 5.20, { scale: 0.7 }, { scale: 1 }, 0.38);
  popIn('#s26-press', 5.50, { y: -110, scale: 0.85 }, { y: 0, scale: 1 }, 0.50);
  popIn('#s26-ghost', 8.80, { scale: 0.8 }, { scale: 1 }, 0.36);
  drawPath('#s26-x', 9.60, 0.35);
  popIn('#s26-wipe', 10.40, { scale: 0.7, y: 30 }, { scale: 1, y: 0 }, 0.45);
  `;
  return wrapSceneHtml({ numStr: n, title: "Xóa sổ >230TR máy dưới $200", dur, bodyHtml, scriptInner });
}

function buildScene27() {
  const n = "27"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 2.2, "warn");
  const vSh = regVar("s9x16_27_sh", "Cảnh 27 — Giảm", "-3% → -4%");

  const bodyHtml = canvasCream(`
    <img id="s27-gauge" class="ill-img" src="../assets/illustrations/pressure_gauge.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:156px;top:288px;width:624px;height:630px;"/>
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g transform="translate(72,942)"><g id="s27-c1">
        <rect x="0" y="0" width="456" height="192" rx="48" fill="#F06CA8" stroke="#0F0F0F" stroke-width="8"/>
        <text x="228" y="72" text-anchor="middle" font-size="32" font-weight="900">APPLE &amp; SAMSUNG</text>
        <text x="228" y="150" text-anchor="middle" font-size="54" font-weight="900" data-var-text="${vSh}">-3% → -4%</text>
      </g></g>
      <g transform="translate(564,942)"><g id="s27-c2">
        <rect x="0" y="0" width="318" height="192" rx="48" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
        <text x="159" y="90" text-anchor="middle" font-size="54" font-weight="900">2027</text>
        <text x="159" y="156" text-anchor="middle" font-size="32" font-weight="900" fill="#B83B0B">KHÓ GIẢM</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s27-gauge', 0.25, { scale: 0.72 }, { scale: 1 }, 0.45);
  popIn('#s27-c1', 1.80, { y: 30, scale: 0.88 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s27-c2', 3.40, { y: 30, scale: 0.88 }, { y: 0, scale: 1 }, 0.40);
  `;
  return wrapSceneHtml({ numStr: n, title: "Apple & Samsung -3%..-4%", dur, bodyHtml, scriptInner });
}

function buildScene30() {
  const n = "30"; const sh = SHOT_MAP[n]; const st = sh.vin; const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh"); queueSfx(st, 10.6, "pop"); queueSfx(st, 12.2, "pop"); queueSfx(st, 14.0, "sparkle");
  const vQ = regVar("s9x16_30_q", "Cảnh 30 — Câu hỏi", "MỨC GIÁ TỐI ĐA BẠN CHI?");
  const vC = regVar("s9x16_30_c", "Cảnh 30 — CTA", "BÌNH LUẬN BÊN DƯỚI NHÉ!");

  const bodyHtml = canvasCream(`
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <text id="s30-q" x="468" y="318" text-anchor="middle" font-size="41" font-weight="900" fill="#EFE9D9" data-var-text="${vQ}">MỨC GIÁ TỐI ĐA BẠN CHI?</text>
      <g transform="translate(60,366)"><g id="s30-p1">
        <rect x="0" y="0" width="828" height="222" rx="54" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="8"/>
        <text x="516" y="102" text-anchor="middle" font-size="66" font-weight="900" fill="#0F0F0F">10 TRIỆU</text>
        <text x="516" y="168" text-anchor="middle" font-size="33" font-weight="700" fill="#0F0F0F">Thực dụng tiết kiệm</text>
      </g></g>
      <g transform="translate(60,612)"><g id="s30-p2">
        <rect x="0" y="0" width="828" height="222" rx="54" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
        <text x="516" y="102" text-anchor="middle" font-size="66" font-weight="900" fill="#0F0F0F">20 TRIỆU</text>
        <text x="516" y="168" text-anchor="middle" font-size="33" font-weight="700" fill="#0F0F0F">Flagship cũ / Likenew</text>
      </g></g>
      <g transform="translate(60,858)"><g id="s30-p3">
        <rect x="0" y="0" width="828" height="234" rx="54" fill="#F06CA8" stroke="#0F0F0F" stroke-width="8"/>
        <g transform="translate(18,0) scale(2.85)">
          <g transform="translate(22,2) rotate(-7)">
            <polygon points="4,22 0,4 13,13 22,0 31,13 44,4 40,22" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.2" stroke-linejoin="round"/>
            <circle cx="22" cy="15" r="2.5" fill="#F06CA8"/>
          </g>
          <g transform="translate(6,24)">
            <rect x="0" y="0" width="50" height="44" rx="7" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/>
            <rect x="4" y="4" width="20" height="36" rx="3" fill="#F06CA8"/>
            <rect x="26" y="4" width="20" height="36" rx="3" fill="#F5C518"/>
          </g>
          <g transform="translate(50,18)">
            <rect x="0" y="0" width="32" height="54" rx="7" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.2"/>
            <rect x="4" y="5" width="15" height="17" rx="4" fill="#0F0F0F"/>
            <circle cx="9" cy="10" r="2.8" fill="#E85A1F"/><circle cx="15" cy="14" r="2.8" fill="#F5C518"/><circle cx="9" cy="17" r="2.8" fill="#136636"/>
          </g>
        </g>
        <text x="534" y="102" text-anchor="middle" font-size="63" font-weight="900" fill="#0F0F0F">40–50 TRIỆU</text>
        <text x="534" y="168" text-anchor="middle" font-size="32" font-weight="800" fill="#0F0F0F">18 Pro Max • iPhone Duo</text>
      </g></g>
      <g transform="translate(102,1128)"><g id="s30-cmt">
        <rect x="0" y="0" width="744" height="120" rx="60" fill="#0F0F0F" stroke="#F5C518" stroke-width="6"/>
        <text x="372" y="75" text-anchor="middle" font-size="39" font-weight="900" fill="#F5C518" data-var-text="${vC}">BÌNH LUẬN BÊN DƯỚI NHÉ!</text>
      </g></g>
    </svg>
    <img id="s30-pig" class="ill-img" src="../assets/illustrations/piggy_bank_phone.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:84px;top:384px;width:210px;height:186px;"/>
    <img id="s30-sh" class="ill-img" src="../assets/illustrations/new_flagship_shield.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:102px;top:624px;width:174px;height:204px;"/>
  `, "cm-outro");

  const scriptInner = `
  popIn('#s30-q', 6.20, { y: -20 }, { y: 0 }, 0.36);
  popIn('#s30-p1', 10.60, { x: -40, scale: 0.9 }, { x: 0, scale: 1 }, 0.36);
  popIn('#s30-pig', 10.60, { scale: 0.6 }, { scale: 1 }, 0.40);
  popIn('#s30-p2', 12.20, { x: -40, scale: 0.9 }, { x: 0, scale: 1 }, 0.36);
  popIn('#s30-sh', 12.20, { scale: 0.6 }, { scale: 1 }, 0.40);
  popIn('#s30-p3', 14.00, { x: -40, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  popIn('#s30-cmt', 17.50, { y: 24, scale: 0.92 }, { y: 0, scale: 1 }, 0.42);
  `;
  return wrapSceneHtml({ numStr: n, title: "Khảo sát & Bình luận", dur, bodyHtml, scriptInner });
}

// Build all 30 scenes
const SCENES = {};
for (const cfg of BROLL_CONFIGS) SCENES[cfg.shot] = brollScene(cfg);
SCENES["02"] = buildScene02();
SCENES["03"] = buildScene03();
SCENES["04"] = buildScene04();
SCENES["05"] = buildScene05();
SCENES["09"] = buildScene09();
SCENES["12"] = buildScene12();
SCENES["15"] = buildScene15();
SCENES["17"] = buildScene17();
SCENES["18"] = buildScene18();
SCENES["19"] = buildScene19();
SCENES["22"] = buildScene22();
SCENES["24"] = buildScene24();
SCENES["25"] = buildScene25();
SCENES["26"] = buildScene26();
SCENES["27"] = buildScene27();
SCENES["30"] = buildScene30();

for (let i = 1; i <= 30; i++) {
  const n = String(i).padStart(2, "0");
  if (!SCENES[n]) throw new Error(`Missing 9:16 scene ${n}`);
  fs.writeFileSync(path.join(COMP_DIR, `scene-${n}.html`), SCENES[n], "utf-8");
}

// Captions composition (271 cleaned Vietnamese cues in TikTok Safe Zone)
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
    position: absolute; left: 68px; right: 164px; bottom: 425px;
    display: flex; justify-content: center; align-items: flex-end;
    pointer-events: none; z-index: 10;
  }
  #sub-box {
    font-family: 'Be Vietnam Pro', sans-serif; font-size: 38px; font-weight: 800; line-height: 1.32;
    color: #FFFFFF; text-align: center; background: rgba(15, 15, 15, 0.86);
    padding: 12px 24px; border-radius: 16px; border: 2px solid rgba(255, 255, 255, 0.16);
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

// Non-overlapping SFX assignment across tracks 2, 3, 4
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
  const vin = Number(sh.vin.toFixed(3));
  const dur = Number((sh.vout - sh.vin).toFixed(3));
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(`Shot ${n}`)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${vin.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`;
});

const varsJsonAttr = esc(JSON.stringify(COMP_VARS));
const indexHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Vì Sao Điện Thoại Ngày Càng Đắt? — 9:16 TikTok/Shorts (1080×1920 @ 60fps)</title>
<style>
${ROOT_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #EFE9D9; }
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
  project: "vi-sao-dien-thoai-dat-9x16",
  scenes: 30,
  subtitleCues: cuesCompact.length,
  duration: TOTAL_DUR,
  variablesCount: COMP_VARS.length,
  sfxPacked: sfxTags.length,
}, null, 2));

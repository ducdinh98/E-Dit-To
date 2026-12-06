import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/nhin-lai-galaxy-s24-ultra-9x16");
const COMP_DIR = path.join(ROOT, "compositions");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const TL_JSON = "D:/cache/nhin-lai-galaxy-s24-ultra-9x16/timeline_9x16.json";
const SUBS_JSON = path.join(ROOT, "subtitles.json");

fs.mkdirSync(COMP_DIR, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master-9x16.wav");
if (!fs.existsSync(VOICE_PATH)) throw new Error(`Missing 9:16 voice: ${VOICE_PATH}`);

const TL_DATA = JSON.parse(fs.readFileSync(TL_JSON, "utf8"));
const SUBS_DATA = JSON.parse(fs.readFileSync(SUBS_JSON, "utf8"));
const TOTAL_DUR = Number(TL_DATA.duration.toFixed(3)); // 595.145

const SHOT_BY_ORIG = Object.fromEntries(TL_DATA.shots.map((s) => [String(s.origNum).padStart(2, "0"), s]));

const SFX_SPEC_MAP = {
  whoosh:  { file: "whoosh-short.wav", dur: 0.36, vol: 0.08, label: "Whoosh" },
  pop:     { file: "pop.wav",          dur: 0.24, vol: 0.15, label: "Pop" },
  click:   { file: "click-soft.wav",   dur: 0.20, vol: 0.15, label: "Click" },
  ding:    { file: "chime.wav",        dur: 0.50, vol: 0.20, label: "Chime" },
  ping:    { file: "ping.wav",         dur: 0.45, vol: 0.22, label: "Ping" },
  notify:  { file: "notification.wav", dur: 0.55, vol: 0.18, label: "Notify" },
  sparkle: { file: "sparkle.wav",      dur: 0.60, vol: 0.18, label: "Sparkle" },
  slam:    { file: "thump.wav",        dur: 0.24, vol: 0.07, label: "Slam" },
  warn:    { file: "error.wav",        dur: 0.36, vol: 0.15, label: "Warning" },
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
  check: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="12" cy="12" r="10.5" fill="#145A32" stroke="#F7F2E8" stroke-width="2"/><path d="M7 12.4L10.3 15.7L17.2 8.8" stroke="#F7F2E8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none"><circle cx="12" cy="12" r="10.5" fill="#C62828" stroke="#F7F2E8" stroke-width="2"/><path d="M8.2 8.2L15.8 15.8M15.8 8.2L8.2 15.8" stroke="#F7F2E8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="24" height="24" fill="#F2B705" stroke="#14231B" stroke-width="1.8"><polygon points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  chip: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V6z"/></svg>`,
  pen: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" width="24" height="24" fill="#F2B705" stroke="#14231B" stroke-width="1.6"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z"/></svg>`,
};

function snowflakeSvg9(isDark = false) {
  const stroke = isDark ? "#38BDF8" : "#9BC4E2";
  const fill = isDark ? "#071426" : "#D6EAF8";
  const ring = isDark ? "#38BDF8" : "#14231B";
  const flakes = [
    { x: 120, y: 240, r: 14 }, { x: 890, y: 210, r: 12 }, { x: 520, y: 185, r: 15 },
    { x: 160, y: 980, r: 12 }, { x: 910, y: 920, r: 14 }, { x: 240, y: 1240, r: 11 },
  ];
  return flakes.map((f) => {
    const d = f.r;
    const h = Math.round(d * 0.866);
    const half = Math.round(d * 0.5);
    return `<g transform="translate(${f.x},${f.y})">
      <line x1="0" y1="${-d}" x2="0" y2="${d}" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round"/>
      <line x1="${-h}" y1="${-half}" x2="${h}" y2="${half}" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round"/>
      <line x1="${-h}" y1="${half}" x2="${h}" y2="${-half}" stroke="${stroke}" stroke-width="2.3" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>
    </g>`;
  }).join("\n");
}

function gearSvg(id, cx, cy, r, fillHex) {
  let out = `<g id="${id}" data-layout-allow-overlap>`;
  out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillHex}" stroke="#14231B" stroke-width="4.5"/>`;
  for (let a = 0; a < 360; a += 45) {
    out += `<rect x="${cx - 7}" y="${cy - r - 12}" width="14" height="${(r + 12) * 2}" rx="4" fill="#14231B" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.72)}" fill="#F7F2E8" stroke="#14231B" stroke-width="4.5"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="11" fill="#C62828" stroke="#14231B" stroke-width="3.5"/>`;
  out += `</g>`;
  return out;
}

const FONT_CSS_RAW = fs.readFileSync(path.join(ROOT, "assets/fonts/fonts-root.css"), "utf8");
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
  .nh-canvas { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #F7F2E8; color: #14231B; font-family: 'Be Vietnam Pro', sans-serif; }
  .nh-canvas.nh-dark { background: #0B1218; color: #F7F2E8; }
  .nh-canvas.nh-bp { background: #071426; color: #F7F2E8; }
  .nh-canvas.nh-pine { background: #145A32; color: #F7F2E8; }
  .nh-grid {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image: linear-gradient(to right, rgba(20,35,27,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,35,27,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .nh-canvas.nh-bp .nh-grid {
    background-image: linear-gradient(to right, rgba(56,189,248,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.09) 1px, transparent 1px);
  }
  .nh-canvas.nh-pine .nh-grid {
    background-image: linear-gradient(to right, rgba(247,242,232,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(247,242,232,0.09) 1px, transparent 1px);
  }
  .nh-snow { position: absolute; inset: 0; pointer-events: none; z-index: 2; opacity: 0.34; }
  .nh-corner { position: absolute; width: 32px; height: 32px; border-color: #14231B; border-style: solid; pointer-events: none; z-index: 4; }
  .nh-canvas.nh-bp .nh-corner { border-color: #38BDF8; }
  .nh-canvas.nh-pine .nh-corner { border-color: #F2B705; }
  .nh-corner.tl { top: 215px; left: 44px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .nh-corner.tr { top: 215px; right: 44px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .nh-corner.bl { top: 1265px; left: 44px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .nh-corner.br { top: 1265px; right: 44px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }

  .v-blur-bg { position: absolute; inset: 0; width: 1080px; height: 1920px; object-fit: cover; filter: blur(36px) brightness(0.42); transform: scale(1.12); pointer-events: none; z-index: 1; }
  .v-scrim { position: absolute; inset: 0; background: rgba(11,18,24,0.30); pointer-events: none; z-index: 2; }
  .v-big-win {
    position: absolute; left: 28px; top: 326px; width: 1024px; height: 576px;
    border-radius: 24px; border: 5px solid #14231B; box-shadow: 10px 10px 0 #C62828, 10px 10px 0 3px #14231B;
    overflow: hidden; background: #14231B; z-index: 3;
  }
  .v-big-win video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .nh-card-featured {
    position: absolute; background: #F7F2E8; border: 5px solid #14231B; border-radius: 20px;
    box-shadow: 9px 9px 0 #C62828, 9px 9px 0 3px #14231B; overflow: hidden; z-index: 5;
  }
  .nh-card {
    position: absolute; background: #EAE0CF; border: 4px solid #14231B; border-radius: 18px;
    box-shadow: 6px 6px 0 #14231B; overflow: hidden; z-index: 5;
  }
  .nh-candy-strip {
    width: 100%; height: 10px;
    background: repeating-linear-gradient(-45deg, #C62828 0 14px, #F7F2E8 14px 28px);
    border-bottom: 3px solid #14231B;
  }
  .nh-hpill {
    display: inline-flex; align-items: center; gap: 10px; padding: 13px 24px;
    border-radius: 999px; border: 4px solid #14231B; font-size: 25px; font-weight: 900;
    line-height: 1.18; box-shadow: 5px 5px 0 #14231B; white-space: nowrap;
  }
  .v-top-pill { position: absolute; left: 52px; top: 230px; max-width: 840px; z-index: 9; }
  .v-bot-stack { position: absolute; left: 52px; top: 932px; max-width: 780px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; z-index: 9; }
  .nh-hpill.dark { background: #14231B; color: #F7F2E8; border-color: #F7F2E8; }
  .nh-hpill.pine { background: #145A32; color: #F7F2E8; }
  .nh-hpill.crimson { background: #C62828; color: #FFFFFF; }
  .nh-hpill.gold { background: #F2B705; color: #14231B; }
  .nh-hpill.frost { background: #D6EAF8; color: #14231B; }
  .nh-hpill.cream { background: #F7F2E8; color: #14231B; }
  .nh-hpill.bp { background: #0B203B; color: #BAE6FD; border-color: #38BDF8; box-shadow: 5px 5px 0 #38BDF8; }
  .ill-img { position: absolute; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(8px 12px 0 rgba(20,35,27,0.24)); z-index: 6; }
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
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const popIn = (sel, t, fromVars = { y: 18, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.36, ease = 'back.out(1.4)') => {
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
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 500;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: dur, ease }, t);
  };
  const floatIdle = (sel, totalDur, ampY = 9) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el || totalDur < 3) return;
    const leg = Math.min(3.4, totalDur / 3);
    for (let k = 0; k * leg < totalDur - 0.6; k++) {
      tl.to(el, { y: (k % 2 === 0) ? -ampY : ampY * 0.5, duration: leg, ease: 'sine.inOut' }, k * leg);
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

function canvasNoel(inner, variant = "") {
  return `<div class="nh-canvas ${variant}" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="nh-grid" data-layout-allow-overlap></div>
    <svg class="nh-snow" viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-overflow>
      ${snowflakeSvg9(variant === "nh-bp")}
    </svg>
    <div class="nh-corner tl" data-layout-allow-overlap></div><div class="nh-corner tr" data-layout-allow-overlap></div>
    <div class="nh-corner bl" data-layout-allow-overlap></div><div class="nh-corner br" data-layout-allow-overlap></div>
    ${inner}
  </div>`;
}

function buildBrollVertical(cfg) {
  const sh = SHOT_BY_ORIG[cfg.orig];
  const n = String(sh.num).padStart(2, "0");
  const st = sh.vin;
  const dur = sh.dur;

  if (st > 0.5) queueSfx(st, 0.04, "whoosh");

  let topHtml = "";
  let topJs = "";
  if (cfg.top) {
    const tv = regVar(`s9_${n}_tl`, `Cảnh ${n} — Nhãn trên`, cfg.top.text);
    queueSfx(st, cfg.top.t, cfg.top.sfx || "pop");
    topHtml = `<div class="nh-hpill ${cfg.top.cls} v-top-pill" id="s${n}-top" data-layout-allow-overlap data-layout-allow-occlusion>${cfg.top.icon || ""}<span data-var-text="${tv}">${esc(cfg.top.text)}</span></div>`;
    topJs = `popIn('#s${n}-top', ${cfg.top.t.toFixed(2)}, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.34);`;
  }

  const botHtml = (cfg.bot || []).map((b, idx) => {
    const bv = regVar(`s9_${n}_b${idx + 1}`, `Cảnh ${n} — Thẻ ${idx + 1}`, b.text);
    queueSfx(st, b.t, b.sfx || "pop");
    return `<div class="nh-hpill ${b.cls}" id="s${n}-b${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${b.icon || ""}<span data-var-text="${bv}">${esc(b.text)}</span></div>`;
  }).join("\n      ");

  const botJs = (cfg.bot || []).map((b, idx) =>
    `popIn('#s${n}-b${idx}', ${b.t.toFixed(2)}, { x: -20, scale: 0.92 }, { x: 0, scale: 1 }, 0.34);`
  ).join("\n  ");

  const bodyHtml = `<div class="nh-canvas nh-dark" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="v-blur-bg" src="../assets/broll-stills/shot-${cfg.orig}.jpg" alt="" data-layout-allow-overlap data-layout-allow-overflow/>
    <div class="v-scrim" data-layout-allow-overlap></div>
    ${topHtml}
    <div class="v-big-win" id="s${n}-win" data-layout-allow-overlap>
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${cfg.orig}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion>${botHtml}</div>
  </div>`;

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.95 }, { scale: 1, duration: 0.40, ease: 'power3.out' }, 0);
  ${topJs}
  ${botJs}`;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

const BROLL_V_CFGS = [
  { orig: "02", top: { text: "S24 ULTRA -> S25 -> S26 -> S27", cls: "dark", t: 10.6 }, bot: [{ text: "ĐỜI ULTRA HOÀN HẢO NHẤT", cls: "gold", icon: ICONS.star, t: 16.5, sfx: "ding" }] },
  { orig: "13", top: { text: "1. GALAXY AI TIẾNG VIỆT NGAY ĐẦU", cls: "pine", icon: ICONS.spark, t: 5.8, sfx: "sparkle" }, bot: [{ text: "IPHONE: CHỜ HƠN 1 NĂM", cls: "crimson", t: 17.5, sfx: "warn" }] },
  { orig: "14", top: { text: "CONSUMER REPORTS: 87 vs 86", cls: "pine", icon: ICONS.camera, t: 5.2, sfx: "ping" }, bot: [{ text: "MÁY ẢNH QUỐC DÂN ĐU CONCERT", cls: "gold", icon: ICONS.star, t: 11.0, sfx: "ding" }] },
  { orig: "18", top: { text: "1. KỶ NGUYÊN GALAXY AI (01/2024)", cls: "pine", icon: ICONS.spark, t: 0.4, sfx: "sparkle" }, bot: [{ text: "DÙNG NGAY TỪ LÚC MỞ HỘP", cls: "gold", t: 9.0 }] },
  { orig: "20", top: { text: "2. MÀN PHẲNG 6,8\" • 2.600 NITS", cls: "gold", t: 10.4 }, bot: [{ text: "KHUNG TITANIUM CỨNG CÁP", cls: "dark", icon: ICONS.shield, t: 17.0, sfx: "slam" }] },
  { orig: "21", top: { text: "GORILLA ARMOR • GIẢM 75% LÓA", cls: "gold", icon: ICONS.shield, t: 0.3, sfx: "ping" }, bot: [{ text: "NHÌN NGOÀI NẮNG ĐỈNH NHẤT", cls: "pine", t: 9.8, sfx: "ding" }] },
  { orig: "22", top: { text: "3. 7 NĂM CẬP NHẬT -> 2031", cls: "pine", icon: ICONS.check, t: 11.8, sfx: "ding" }, bot: [] },
  { orig: "23", top: { text: "4. S25U: BO GÓC • CẮT BLUETOOTH S PEN", cls: "crimson", icon: ICONS.pen, t: 14.0, sfx: "warn" }, bot: [{ text: "CHỈ 1% DÙNG • MẤT AIR ACTIONS", cls: "dark", t: 22.8, sfx: "slam" }] },
  { orig: "24", top: null, bot: [{ text: "ULTRA TRỌN VẸN CUỐI CÙNG • S PEN 100%", cls: "gold", icon: ICONS.pen, t: 4.8, sfx: "ding" }] },
  { orig: "26", top: { text: "1. THIẾT KẾ VUÔNG VỨC ĐẦU BẢNG", cls: "gold", icon: ICONS.star, t: 1.4 }, bot: [] },
  { orig: "27", top: { text: "2. 4 CAMERA: 200MP • TELE 5X", cls: "dark", icon: ICONS.camera, t: 2.0 }, bot: [{ text: "4K / 8K • ĐU CONCERT SẮC NÉT", cls: "crimson", t: 10.2, sfx: "ping" }] },
  { orig: "28", top: { text: "3. SNAPDRAGON 8 GEN 3 • DEX", cls: "pine", icon: ICONS.chip, t: 1.1, sfx: "ding" }, bot: [] },
  { orig: "31", top: { text: "GÓI 15 TRIỆU (CUỐI 2026)", cls: "gold", icon: ICONS.star, t: 1.4 }, bot: [{ text: "TITANIUM • IP68 • 120HZ ARMOR", cls: "dark", t: 6.0, sfx: "ping" }, { text: "SD 8 GEN 3 • 12GB RAM", cls: "pine", icon: ICONS.chip, t: 14.8, sfx: "ding" }] },
  { orig: "32", top: { text: "GALAXY AI • 200MP • S PEN BLE", cls: "frost", icon: ICONS.camera, t: 0.9 }, bot: [{ text: "PIN 5.000 MAH • SẠC 45W", cls: "gold", t: 6.6, sfx: "ping" }, { text: "UPDATE ĐẾN NĂM 2031", cls: "pine", icon: ICONS.check, t: 13.0, sfx: "ding" }] },
  { orig: "34", top: { text: "16,8 TRIỆU MÁY • TOP 10 THẾ GIỚI", cls: "gold", icon: ICONS.star, t: 14.0, sfx: "ping" }, bot: [{ text: "GALAXY AI • GORILLA ARMOR", cls: "pine", t: 18.2 }, { text: "VUÔNG VỨC • S PEN BLUETOOTH", cls: "crimson", icon: ICONS.pen, t: 24.0, sfx: "ding" }] },
];

// Full-bleed contain Evidence vertical builder (#01, #07, #08, #12, #15) — ~95% width, ZERO cropped letters
function buildEvidenceVertical({ orig, badge, badgeCls, img, bgHex = "#FFFFFF", cards = [] }) {
  const sh = SHOT_BY_ORIG[orig];
  const n = String(sh.num).padStart(2, "0");
  const st = sh.vin;
  const dur = sh.dur;
  if (st > 0.5) queueSfx(st, 0.04, "whoosh");

  const vTop = regVar(`s9_${n}_b`, `Cảnh ${n} — Nguồn`, badge);
  const cardsHtml = cards.map((c, idx) => {
    const cv = regVar(`s9_${n}_c${idx + 1}`, `Cảnh ${n} — Số liệu ${idx + 1}`, c.text);
    queueSfx(st, c.t, c.sfx || "pop");
    return `<div id="s${n}-c${idx}" class="nh-hpill ${c.cls}" data-layout-allow-overlap data-layout-allow-occlusion style="font-size:26px;"><span data-var-text="${cv}">${esc(c.text)}</span></div>`;
  }).join("\n      ");
  const cardsJs = cards.map((c, idx) => `popIn('#s${n}-c${idx}', ${c.t.toFixed(2)}, { x: -20 }, { x: 0 }, 0.36);`).join("\n  ");

  const bodyHtml = canvasNoel(`
    <div id="s${n}-top" class="nh-hpill ${badgeCls}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:42px;top:218px;">
      <span data-var-text="${vTop}">${esc(badge)}</span>
    </div>
    <div id="s${n}-win" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:32px;top:308px;width:1016px;height:620px;background:${bgHex};padding:14px;">
      <img src="../assets/articles/${img}" alt="${esc(badge)}" data-layout-allow-overlap style="width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;"/>
    </div>
    <div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion style="top:960px;">
      ${cardsHtml}
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.96 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);
  popIn('#s${n}-top', 0.20, { y: -12 }, { y: 0 }, 0.34);
  ${cardsJs}
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

const EVIDENCE_V_CFGS = [
  {
    orig: "01", img: "canalys-top10-2024.jpg", badge: "CANALYS GLOBAL TOP 10 (2024)", badgeCls: "pine",
    cards: [
      { text: "1,21 TRIỆU ĐẶT TRƯỚC (1 TUẦN)", cls: "gold", t: 0.4, sfx: "pop" },
      { text: "#9 S24 ULTRA: 16,82 TRIỆU MÁY", cls: "crimson", t: 3.8, sfx: "ding" },
      { text: "ANDROID FLAGSHIP DUY NHẤT TOP 10", cls: "dark", t: 7.4, sfx: "ping" },
    ],
  },
  {
    orig: "07", img: "zdnet-s24-preorders.png", badge: "ZDNET • HÀN QUỐC (01/2024)", badgeCls: "pine",
    cards: [
      { text: "S24 SERIES: 1,21TR (S23: 1,09TR)", cls: "gold", t: 6.2, sfx: "pop" },
      { text: "S24 ULTRA CHIẾM 60% ĐẶT TRƯỚC", cls: "crimson", t: 15.0, sfx: "ding" },
    ],
  },
  {
    orig: "08", img: "9to5google-s24-37m.png", badge: "9TO5GOOGLE • CANALYS", badgeCls: "pine", bgHex: "#14231B",
    cards: [
      { text: "S24 SERIES: > 37 TRIỆU MÁY (2024)", cls: "crimson", t: 4.0, sfx: "ding" },
      { text: "CAO NHẤT TỪ GALAXY S10 (2019)", cls: "gold", t: 7.6, sfx: "ping" },
    ],
  },
  {
    orig: "12", img: "genk-s24-vn-preorders.png", badge: "GENK • THỊ TRƯỜNG VIỆT NAM", badgeCls: "pine",
    cards: [
      { text: "CELLPHONES: >2.000 ĐƠN (80% ULTRA)", cls: "frost", t: 2.8, sfx: "pop" },
      { text: "DI ĐỘNG VIỆT: 87% ULTRA (GẤP 3X)", cls: "crimson", t: 12.6, sfx: "ding" },
    ],
  },
  {
    orig: "15", img: "vneconomy-s24u-2025.png", badge: "VNECONOMY • KÉO DÀI VÒNG ĐỜI", badgeCls: "pine",
    cards: [
      { text: "2025: NGỪNG S24 THƯỜNG & S24+", cls: "dark", t: 5.0, sfx: "warn" },
      { text: "S24 ULTRA: BÁN THÊM +1 NĂM (80%)", cls: "pine", t: 12.4, sfx: "ding" },
    ],
  },
];

// Vertical Full Motion Builders (ALL fit cleanly in y=220..1240, maxWidth 760 lower-left, diverse 28-Metaphor SVG!)
function buildMotionVerticalMap11() {
  const sh = SHOT_BY_ORIG["11"];
  const n = String(sh.num).padStart(2, "0");
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.2, "whoosh");
  queueSfx(st, 6.0, "ping");
  queueSfx(st, 12.0, "ding");

  const v1 = regVar(`s9_${n}_d`, `Cảnh ${n} — Ngày`, "27/01/2024 • TẾT GIÁP THÌN");
  const v2 = regVar(`s9_${n}_r`, `Cảnh ${n} — Kỷ lục`, "KỶ LỤC ĐẶT TRƯỚC 5 NĂM");

  const bodyHtml = canvasNoel(`
    <div id="s${n}-top" class="nh-hpill dark" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:52px;top:222px;font-size:28px;">
      <span data-var-text="${v1}">27/01/2024 • TẾT GIÁP THÌN</span>
    </div>
    <svg viewBox="0 0 1080 1240" width="1080" height="1240" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:0;top:0;z-index:4;">
      <circle cx="380" cy="610" r="280" fill="none" stroke="#C62828" stroke-width="4" stroke-dasharray="14 10" opacity="0.45"/>
      <circle cx="380" cy="610" r="190" fill="none" stroke="#145A32" stroke-width="4" opacity="0.52"/>
      <rect x="64" y="324" width="112" height="74" rx="12" fill="#C62828" stroke="#14231B" stroke-width="4"/>
      <polygon points="120,339 126,356 144,356 130,366 135,383 120,373 105,383 110,366 96,356 114,356" fill="#F2B705"/>
      <!-- Quần đảo Hoàng Sa -->
      <g id="s${n}-hs">
        <circle cx="520" cy="560" r="52" fill="#D6EAF8" fill-opacity="0.7" stroke="#C62828" stroke-width="3.5" stroke-dasharray="8 6"/>
        <path d="M500,542 L512,535 L520,546 L508,554 Z" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <path d="M528,540 L542,537 L546,549 L531,554 Z" fill="#145A32" stroke="#14231B" stroke-width="3"/>
        <path d="M495,568 L510,564 L513,576 L498,579 Z" fill="#145A32" stroke="#14231B" stroke-width="3"/>
        <path d="M524,565 L540,561 L544,574 L528,578 Z" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <rect x="404" y="616" width="232" height="42" rx="12" fill="#FFFBF2" stroke="#14231B" stroke-width="3.5"/>
        <text x="520" y="644" text-anchor="middle" font-size="21" font-weight="900" fill="#14231B">Quần đảo Hoàng Sa</text>
      </g>
      <!-- Quần đảo Trường Sa -->
      <g id="s${n}-ts">
        <circle cx="556" cy="765" r="64" fill="#D6EAF8" fill-opacity="0.7" stroke="#C62828" stroke-width="3.5" stroke-dasharray="8 6"/>
        <path d="M528,740 L542,735 L546,746 L531,750 Z" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <path d="M560,738 L576,733 L580,745 L563,750 Z" fill="#145A32" stroke="#14231B" stroke-width="3"/>
        <path d="M518,765 L533,761 L536,773 L521,776 Z" fill="#145A32" stroke="#14231B" stroke-width="3"/>
        <path d="M550,762 L566,758 L570,770 L554,774 Z" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <path d="M578,764 L592,761 L594,773 L580,776 Z" fill="#C62828" stroke="#14231B" stroke-width="3"/>
        <rect x="436" y="832" width="240" height="42" rx="12" fill="#FFFBF2" stroke="#14231B" stroke-width="3.5"/>
        <text x="556" y="860" text-anchor="middle" font-size="21" font-weight="900" fill="#14231B">Quần đảo Trường Sa</text>
      </g>
    </svg>
    <img id="s${n}-map" class="ill-img" src="../assets/illustrations/vietnam_tet_s24u.png" alt="VN Map" data-layout-allow-overlap data-layout-allow-occlusion style="left:140px;top:314px;width:270px;height:574px;"/>
    <div id="s${n}-rec" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:52px;top:960px;font-size:32px;">
      ${ICONS.star}<span data-var-text="${v2}">KỶ LỤC ĐẶT TRƯỚC 5 NĂM</span>
    </div>
    <div id="s${n}-sub" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:52px;top:1058px;font-size:27px;">
      VƯỢT MỌI KỶ LỤC TỪ 2019
    </div>
  `);

  const scriptInner = `
  popIn('#s${n}-top', 5.80, { y: -12 }, { y: 0 }, 0.36);
  tl.fromTo(q('#s${n}-map'), { scale: 0.94 }, { scale: 1, duration: 0.5, ease: 'power3.out' }, 0);
  popIn('#s${n}-hs', 1.20, { scale: 0.85 }, { scale: 1 }, 0.42);
  popIn('#s${n}-ts', 1.50, { scale: 0.85 }, { scale: 1 }, 0.42);
  popIn('#s${n}-rec', 11.80, { y: 18 }, { y: 0 }, 0.42);
  popIn('#s${n}-sub', 13.60, { y: 18 }, { y: 0 }, 0.36);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

function buildMotionVerticalGauge29() {
  const sh = SHOT_BY_ORIG["29"];
  const n = String(sh.num).padStart(2, "0");
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 4.8, "warn");
  queueSfx(st, 11.5, "ding");

  const cx = 710, cy = 560, r = 136;
  const pt = (deg, rad) => {
    const rads = (deg * Math.PI) / 180;
    return [+(cx + rad * Math.cos(rads)).toFixed(2), +(cy + rad * Math.sin(rads)).toFixed(2)];
  };
  const [ax0, ay0] = pt(150, r);
  const [ax1, ay1] = pt(30, r);
  const [wx0, wy0] = pt(-90, r);
  const [wx1, wy1] = pt(-30, r);
  const [dx1, dy1] = pt(30, r);

  const vTop = regVar(`s9_${n}_t`, `Cảnh ${n} — Bão giá`, "BÃO GIÁ RAM + CHIP 2NM");
  const vNew = regVar(`s9_${n}_n`, `Cảnh ${n} — Giá mới`, "FLAGSHIP MỚI 2026: 35–40 TRIỆU");
  const vWin = regVar(`s9_${n}_w`, `Cảnh ${n} — Giá trị`, "S24 ULTRA: GIÁ TRỊ VÔ ĐỐI");

  const bodyHtml = canvasNoel(`
    <div id="s${n}-t" class="nh-hpill bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:52px;top:224px;font-size:28px;">
      <span data-var-text="${vTop}">BÃO GIÁ RAM + CHIP 2NM</span>
    </div>
    <img id="s${n}-ram" class="ill-img" src="../assets/illustrations/ram_vs_cpu.png" alt="RAM" data-layout-allow-overlap data-layout-allow-occlusion style="left:48px;top:370px;width:410px;height:410px;"/>
    <svg viewBox="0 0 1080 1240" width="1080" height="1240" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:0;top:0;z-index:5;">
      <circle cx="${cx}" cy="${cy}" r="176" fill="#0B203B" stroke="#38BDF8" stroke-width="5"/>
      <path d="M ${ax0} ${ay0} A ${r} ${r} 0 1 1 ${ax1} ${ay1}" fill="none" stroke="#1E3A5F" stroke-width="26" stroke-linecap="round"/>
      <path d="M ${wx0} ${wy0} A ${r} ${r} 0 0 1 ${wx1} ${wy1}" fill="none" stroke="#F2B705" stroke-width="26"/>
      <path d="M ${wx1} ${wy1} A ${r} ${r} 0 0 1 ${dx1} ${dy1}" fill="none" stroke="#C62828" stroke-width="26" stroke-linecap="round"/>
      <g id="s${n}-needle">
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 108}" stroke="#F2B705" stroke-width="11" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="18" fill="#F2B705" stroke="#14231B" stroke-width="4"/>
      </g>
    </svg>
    <div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion style="top:900px;">
      <div id="s${n}-c1" class="nh-hpill crimson" data-layout-allow-overlap style="font-size:28px;"><span data-var-text="${vNew}">FLAGSHIP MỚI 2026: 35–40 TRIỆU</span></div>
      <div id="s${n}-c2" class="nh-hpill gold" data-layout-allow-overlap style="font-size:30px;">${ICONS.star}<span data-var-text="${vWin}">S24 ULTRA: GIÁ TRỊ VÔ ĐỐI</span></div>
    </div>
  `, "nh-bp");

  const scriptInner = `
  floatIdle('#s${n}-ram', ${dur.toFixed(2)}, 10);
  tl.set(q('#s${n}-needle'), { rotation: -105, svgOrigin: '${cx} ${cy}' }, 0);
  popIn('#s${n}-t', 4.40, { y: -12 }, { y: 0 }, 0.36);
  tl.to(q('#s${n}-needle'), { rotation: 86, svgOrigin: '${cx} ${cy}', duration: 1.3, ease: 'back.out(1.2)' }, 4.80);
  popIn('#s${n}-c1', 7.20, { y: 18 }, { y: 0 }, 0.40);
  popIn('#s${n}-c2', 11.40, { scale: 0.92, y: 18 }, { scale: 1, y: 0 }, 0.42);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Generic Hybrid Full-Motion vertical card builder with custom illustration, metaphor SVG & safe-zone layout
function buildHybridMotionVertical({ orig, variant = "", ill, illStyle, headline, headlineCls = "dark", svgOverlay = "", extraJs = "", cards = [] }) {
  const sh = SHOT_BY_ORIG[orig];
  const n = String(sh.num).padStart(2, "0");
  const st = sh.vin;
  const dur = sh.dur;
  if (st > 0.5) queueSfx(st, 0.2, "whoosh");

  const vH = regVar(`s9_${n}_h`, `Cảnh ${n} — Tiêu đề`, headline);
  const cardsHtml = cards.map((c, idx) => {
    const cv = regVar(`s9_${n}_k${idx + 1}`, `Cảnh ${n} — Thẻ ${idx + 1}`, c.text);
    queueSfx(st, c.t, c.sfx || "pop");
    return `<div id="s${n}-k${idx}" class="nh-hpill ${c.cls}" data-layout-allow-overlap data-layout-allow-occlusion style="font-size:25px;">${c.icon || ""}<span data-var-text="${cv}">${esc(c.text)}</span></div>`;
  }).join("\n      ");
  const cardsJs = cards.map((c, idx) => `popIn('#s${n}-k${idx}', ${c.t.toFixed(2)}, { x: -18, scale: 0.94 }, { x: 0, scale: 1 }, 0.36);`).join("\n  ");

  const bodyHtml = canvasNoel(`
    <div id="s${n}-h" class="nh-hpill ${headlineCls}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:52px;top:222px;font-size:27px;max-width:960px;">
      <span data-var-text="${vH}">${esc(headline)}</span>
    </div>
    ${svgOverlay ? `<svg viewBox="0 0 1080 1240" width="1080" height="1240" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:0;top:0;z-index:4;">${svgOverlay}</svg>` : ""}
    <img id="s${n}-ill" class="ill-img" src="../assets/illustrations/${ill}" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="${illStyle}"/>
    <div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion style="top:906px;">
      ${cardsHtml}
    </div>
  `, variant);

  const scriptInner = `
  popIn('#s${n}-h', 0.25, { y: -12 }, { y: 0 }, 0.36);
  floatIdle('#s${n}-ill', ${dur.toFixed(2)}, 10);
  ${extraJs}
  ${cardsJs}
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

const HYBRID_V_CFGS = [
  {
    orig: "03", ill: "s24u_hero_titanium.png", illStyle: "left:110px;top:314px;width:360px;height:540px;",
    headline: "NHÌN LẠI GALAXY S24 ULTRA (CUỐI 2026)", headlineCls: "crimson",
    svgOverlay: `<path d="M460,420 Q600,360 720,400 M460,520 Q600,520 720,520 M460,620 Q600,680 720,640" fill="none" stroke="#C62828" stroke-width="5" stroke-dasharray="12 10"/>
                 <rect x="640" y="340" width="380" height="84" rx="16" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/><text x="830" y="392" text-anchor="middle" font-size="24" font-weight="900" fill="#14231B">1. ĐÃ LÀM ĐƯỢC GÌ?</text>
                 <rect x="640" y="468" width="380" height="84" rx="16" fill="#D6EAF8" stroke="#14231B" stroke-width="4"/><text x="830" y="520" text-anchor="middle" font-size="24" font-weight="900" fill="#14231B">2. CỘNG ĐỒNG KHEN GÌ?</text>
                 <rect x="640" y="596" width="380" height="84" rx="16" fill="#F2B705" stroke="#14231B" stroke-width="4"/><text x="830" y="648" text-anchor="middle" font-size="24" font-weight="900" fill="#14231B">3. GIÁ TRỊ CUỐI 2026?</text>`,
    cards: [
      { text: "KHÔNG PHẢI REVIEW • NHÌN LẠI DI SẢN", cls: "pine", icon: ICONS.star, t: 10.4, sfx: "ding" },
    ],
  },
  {
    orig: "04", ill: "research_stack.png", illStyle: "left:290px;top:330px;width:480px;height:540px;",
    headline: "TỔNG HỢP ĐA NGUỒN • ĐỘC LẬP 100%", headlineCls: "pine",
    cards: [
      { text: "MỜI ANH EM COMMENT ĐÍNH CHÍNH", cls: "frost", t: 5.2, sfx: "pop" },
      { text: "KHÔNG NHÀ TÀI TRỢ", cls: "crimson", icon: ICONS.shield, t: 8.6, sfx: "slam" },
      { text: "BẮT ĐẦU VÀO VIDEO NGAY!", cls: "gold", t: 11.4, sfx: "ding" },
    ],
  },
  {
    orig: "06", ill: "conveyor_gate_2023.png", illStyle: "left:120px;top:330px;width:840px;height:520px;",
    headline: "TRƯỚC Q1/2024 • TOP 10 TOÀN CẦU 2023", headlineCls: "dark",
    svgOverlay: `${gearSvg("s05-ga", 140, 390, 56, "#F2B705")}${gearSvg("s05-gb", 940, 390, 56, "#D6EAF8")}`,
    extraJs: `tl.to(q('#s05-ga'), { rotation: 220, svgOrigin: '140 390', duration: 18, ease: 'none' }, 0); tl.to(q('#s05-gb'), { rotation: -220, svgOrigin: '940 390', duration: 18, ease: 'none' }, 0);`,
    cards: [
      { text: "GALAXY A: LỌT TOP 10", cls: "pine", icon: ICONS.check, t: 11.0, sfx: "ding" },
      { text: "FLAGSHIP DÒNG S: 0 CHIẾC", cls: "crimson", icon: ICONS.cross, t: 14.4, sfx: "warn" },
    ],
  },
  {
    orig: "09", ill: "trophy_podium_s24u.png", illStyle: "left:270px;top:314px;width:460px;height:520px;",
    headline: "DOANH SỐ 2024 THEO TỪNG MẪU", headlineCls: "crimson",
    cards: [
      { text: "S24 ULTRA: 16,82 TRIỆU (#9 TOÀN CẦU)", cls: "crimson", icon: ICONS.star, t: 1.5, sfx: "ding" },
      { text: "S24: 13,20 TRIỆU • S24+: 7,14 TRIỆU", cls: "pine", t: 5.4, sfx: "pop" },
    ],
  },
  {
    orig: "10", ill: "gold_coins_stack.png", illStyle: "left:620px;top:340px;width:300px;height:300px;",
    headline: "CUỘC ĐUA FLAGSHIP NGHÌN ĐÔ", headlineCls: "dark",
    svgOverlay: `<polygon points="540,480 490,820 590,820" fill="#14231B"/><g id="s09-beam"><line x1="160" y1="480" x2="920" y2="480" stroke="#14231B" stroke-width="14" stroke-linecap="round"/><circle cx="540" cy="480" r="20" fill="#F2B705" stroke="#14231B" stroke-width="5"/><rect x="80" y="540" width="310" height="110" rx="16" fill="#D6EAF8" stroke="#14231B" stroke-width="4"/><text x="235" y="605" text-anchor="middle" font-size="23" font-weight="900" fill="#14231B">THÔNG SỐ KHỦNG</text><rect x="650" y="540" width="330" height="110" rx="16" fill="#F2B705" stroke="#14231B" stroke-width="4"/><text x="815" y="605" text-anchor="middle" font-size="22" font-weight="900" fill="#14231B">THUYẾT PHỤC SỐ ĐÔNG</text></g>`,
    extraJs: `tl.set(q('#s09-beam'), { rotation: -9, svgOrigin: '540 480' }, 0); tl.to(q('#s09-beam'), { rotation: 10, svgOrigin: '540 480', duration: 0.85, ease: 'back.out(1.4)' }, 11.0);`,
    cards: [
      { text: "XIAOMI • OPPO • VIVO • ONEPLUS", cls: "frost", t: 0.5 },
      { text: "S24 ULTRA: THUYẾT PHỤC SỐ ĐÔNG ($1.000+)", cls: "gold", icon: ICONS.star, t: 11.4, sfx: "slam" },
    ],
  },
  {
    orig: "16", ill: "gold_coins_stack.png", illStyle: "left:62px;top:500px;width:360px;height:360px;",
    headline: "HÀNH TRÌNH GIÁ TẠI VIỆT NAM", headlineCls: "pine",
    svgOverlay: `<path d="M 180 420 L 560 590 L 920 770" fill="none" stroke="#C62828" stroke-width="12" stroke-dasharray="18 12" stroke-linecap="round"/><circle cx="180" cy="420" r="18" fill="#C62828" stroke="#14231B" stroke-width="4"/><circle cx="560" cy="590" r="18" fill="#D6EAF8" stroke="#14231B" stroke-width="4"/><circle cx="920" cy="770" r="22" fill="#F2B705" stroke="#14231B" stroke-width="5"/>`,
    cards: [
      { text: "MỞ BÁN: 33,99TR (256GB) • 44,49TR (1TB)", cls: "crimson", t: 2.0 },
      { text: "CUỐI 2024: ~23 TRIỆU • MÁY CŨ 2026: <16TR", cls: "gold", icon: ICONS.star, t: 9.0, sfx: "ding" },
    ],
  },
  {
    orig: "17", variant: "nh-bp", ill: "s24u_hero_titanium.png", illStyle: "left:350px;top:324px;width:380px;height:560px;",
    headline: "4 CỘT MỐC THAY ĐỔI ANDROID", headlineCls: "gold",
    svgOverlay: `<rect x="280" y="540" width="520" height="6" rx="3" fill="#38BDF8" opacity="0.8"/>`,
    cards: [
      { text: "1. GALAXY AI • 2. GORILLA ARMOR", cls: "bp", t: 5.8, sfx: "ping" },
      { text: "3. 7 NĂM OS • 4. S PEN BLUETOOTH", cls: "bp", t: 8.4, sfx: "ding" },
    ],
  },
  {
    orig: "19", ill: "ai_sparkle_phone.png", illStyle: "left:300px;top:314px;width:460px;height:560px;",
    headline: "GALAXY AI (2024) vs ĐỐI THỦ", headlineCls: "pine",
    cards: [
      { text: "SAMSUNG 2024: LÀM THẬT • MƯỢT NGAY", cls: "pine", icon: ICONS.check, t: 0.4, sfx: "ding" },
      { text: "ĐỐI THỦ: TRÌ HOÃN 2 NĂM • KIỆN TỤNG", cls: "crimson", icon: ICONS.cross, t: 4.4, sfx: "warn" },
    ],
  },
  {
    orig: "25", ill: "community_praise_phone.png", illStyle: "left:290px;top:314px;width:480px;height:550px;",
    headline: "CỘNG ĐỒNG SAU 2–3 NĂM (2026)", headlineCls: "dark",
    cards: [
      { text: "REDDIT/YT: KHÔNG CÓ LÝ DO LÊN ĐỜI!", cls: "frost", t: 11.2, sfx: "pop" },
      { text: "ANDROID CENTRAL: \"CÓ TẤT CẢ MỌI THỨ\"", cls: "gold", icon: ICONS.star, t: 15.6, sfx: "ding" },
    ],
  },
  {
    orig: "30", ill: "piggy_bank_phone.png", illStyle: "left:280px;top:314px;width:480px;height:540px;",
    headline: "GIÁ MÁY CŨ LIKENEW TẠI VIỆT NAM", headlineCls: "crimson",
    cards: [
      { text: "14 – 16 TRIỆU (RẺ HƠN 50% GIÁ GỐC)", cls: "gold", icon: ICONS.star, t: 5.2, sfx: "ding" },
      { text: "CHỈ NGANG ĐIỆN THOẠI TẦM TRUNG MỚI", cls: "pine", t: 9.0, sfx: "ping" },
    ],
  },
  {
    orig: "33", ill: "used_phone_inspector.png", illStyle: "left:280px;top:314px;width:480px;height:540px;",
    headline: "3 LƯU Ý CHỌN MUA MÁY CŨ 2026", headlineCls: "dark",
    cards: [
      { text: "1. KIỂM TRA CHAI PIN (2–3 NĂM TUỔI)", cls: "crimson", icon: ICONS.check, t: 2.6 },
      { text: "2. MÀN ĐẸP KHÔNG ÁM • 3. NẶNG ~232G", cls: "frost", icon: ICONS.shield, t: 8.0, sfx: "ping" },
    ],
  },
  {
    orig: "35", variant: "nh-bp", ill: "s24u_hero_titanium.png", illStyle: "left:350px;top:314px;width:360px;height:540px;",
    headline: "BỀN VỮNG SUỐT NỬA THẬP KỶ", headlineCls: "gold",
    cards: [
      { text: "MÁY MỚI 2026: NGÀY CÀNG ĐẮT ĐỎ", cls: "crimson", t: 1.6, sfx: "warn" },
      { text: "S24 ULTRA: ĐỈNH CAO 2024 -> 2031", cls: "bp", icon: ICONS.star, t: 6.2, sfx: "ding" },
    ],
  },
  {
    orig: "36", variant: "nh-pine", ill: "s24u_hero_titanium.png", illStyle: "left:320px;top:314px;width:420px;height:560px;",
    headline: "CÒN ANH EM THÌ SAO?", headlineCls: "gold",
    cards: [
      { text: "DÙNG S24 ULTRA ĐẾN TẬN 2028?", cls: "cream", t: 3.4, sfx: "pop" },
      { text: "HAY SĂN MÁY CŨ ~15 TRIỆU DỊP CUỐI NĂM?", cls: "frost", t: 7.4, sfx: "pop" },
      { text: "CHIA SẺ NGAY DƯỚI COMMENT NHÁ!", cls: "crimson", icon: ICONS.star, t: 10.6, sfx: "ding" },
    ],
  },
];

// Build 35 vertical scene files
const SCENE_OUTS = new Map();
for (const cfg of BROLL_V_CFGS) {
  const html = buildBrollVertical(cfg);
  const sh = SHOT_BY_ORIG[cfg.orig];
  SCENE_OUTS.set(String(sh.num).padStart(2, "0"), html);
}
for (const cfg of EVIDENCE_V_CFGS) {
  const html = buildEvidenceVertical(cfg);
  const sh = SHOT_BY_ORIG[cfg.orig];
  SCENE_OUTS.set(String(sh.num).padStart(2, "0"), html);
}
for (const cfg of HYBRID_V_CFGS) {
  const html = buildHybridMotionVertical(cfg);
  const sh = SHOT_BY_ORIG[cfg.orig];
  SCENE_OUTS.set(String(sh.num).padStart(2, "0"), html);
}
SCENE_OUTS.set(String(SHOT_BY_ORIG["11"].num).padStart(2, "0"), buildMotionVerticalMap11());
SCENE_OUTS.set(String(SHOT_BY_ORIG["29"].num).padStart(2, "0"), buildMotionVerticalGauge29());

if (SCENE_OUTS.size !== 35) {
  throw new Error(`Expected 35 9:16 scenes, got ${SCENE_OUTS.size}`);
}
for (const [n, html] of SCENE_OUTS.entries()) {
  fs.writeFileSync(path.join(COMP_DIR, `scene-${n}.html`), html, "utf8");
}

// Captions sub-composition (ZERO effects, Be Vietnam Pro bold 38px, Safe Zone)
const cuesCompact = SUBS_DATA.map((c) => [c.s, c.e, c.text]);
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
    font-family: 'Be Vietnam Pro', sans-serif; font-size: 38px; font-weight: 800; line-height: 1.30;
    color: #FFFFFF; text-align: center; background: rgba(20, 35, 27, 0.90);
    padding: 12px 24px; border-radius: 16px; border: 2.5px solid rgba(242, 183, 5, 0.55);
    max-width: 840px; word-break: keep-all; overflow-wrap: break-word;
    -webkit-font-smoothing: antialiased; visibility: hidden;
  }
</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(3)}">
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
  tl.to(state, { t: ${TOTAL_DUR.toFixed(3)}, duration: ${TOTAL_DUR.toFixed(3)}, ease: 'none', onUpdate: () => renderSub(state.t) }, 0);
  window.__timelines["captions"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "captions.html"), captionsHtml, "utf8");

// Pack non-overlapping SFX across tracks 2, 3, 4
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
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(`Cảnh ${n}: ${sh.title}`)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${sh.dur.toFixed(3)}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`;
});

const varsJsonAttr = esc(JSON.stringify(COMP_VARS));
const indexHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Nhìn Lại Galaxy S24 Ultra — Noel 9:16 TikTok/Shorts (1080x1920 @ 60fps)</title>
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
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(3)}" data-composition-variables="${varsJsonAttr}">
${sceneSlots.join("\n")}
  <div id="slot-captions" class="clip" data-Common-Name="Phụ đề Tiếng Việt (TikTok Safe)" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0.000" data-duration="${TOTAL_DUR.toFixed(3)}" data-track-index="5" data-track-kind="captions" data-width="1080" data-height="1920" data-layout-allow-overlap data-layout-allow-safe-zone style="z-index:50;pointer-events:none;"></div>
  <audio id="voice-master" class="clip" src="assets/voice-master-9x16.wav" data-Common-Name="Voice Master 9:16" data-start="0.000" data-duration="${TOTAL_DUR.toFixed(3)}" data-track-index="1" data-volume="1.00"></audio>
${sfxTags.join("\n")}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
tl.set(document.getElementById('root'), { opacity: 1 }, ${TOTAL_DUR.toFixed(3)});
window.__timelines["main"] = tl;
</script>
</body>
</html>`;

fs.writeFileSync(path.join(ROOT, "index.html"), indexHtml, "utf8");

console.log(JSON.stringify({
  status: "ok",
  project: "nhin-lai-galaxy-s24-ultra-9x16",
  scenes: SCENE_OUTS.size,
  subtitleCues: cuesCompact.length,
  duration: TOTAL_DUR,
  variablesCount: COMP_VARS.length,
  sfxPacked: sfxTags.length,
}, null, 2));

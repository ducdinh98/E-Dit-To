import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/vi-sao-dien-thoai-dat");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const TIMELINE_JSON = "D:/cache/vi-sao-dien-thoai-dat-phase2/timeline_master.json";

fs.mkdirSync(COMP_DIR, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
if (!fs.existsSync(VOICE_PATH)) {
  throw new Error(`Missing voice master: ${VOICE_PATH}`);
}

const TL_DATA = JSON.parse(fs.readFileSync(TIMELINE_JSON, "utf-8"));
const TOTAL_DUR = 476.33;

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

// Inline SVG Icons (ZERO emojis, ZERO ✓/⚡ fallback glyphs)
const ICONS = {
  tag: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
  chip: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
  server: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="7" rx="2"/><rect x="3" y="14" width="18" height="7" rx="2"/><circle cx="7" cy="6.5" r="1" fill="currentColor"/><circle cx="7" cy="17.5" r="1" fill="currentColor"/></svg>`,
  factory: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20h20V9l-6 4V9l-6 4V4H2z"/></svg>`,
  lens: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>`,
  disc: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/></svg>`,
  bolt: `<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  anchor: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="2.5"/><path d="M12 7.5V21M5 13a7 7 0 0 0 14 0M8 10h8"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V6z"/></svg>`,
  recycle: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/></svg>`,
  check: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none"><circle cx="8" cy="8" r="7" fill="#136636" stroke="#EFE9D9" stroke-width="1.2"/><path d="M4.5 8.2L7 10.7L11.5 5.5" stroke="#EFE9D9" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 16 16" width="22" height="22" fill="none"><circle cx="8" cy="8" r="7" fill="#B83B0B"/><path d="M5.2 5.2L10.8 10.8M10.8 5.2L5.2 10.8" stroke="#EFE9D9" stroke-width="2.1" stroke-linecap="round"/></svg>`,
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
  .cm-corner.tl { top: 26px; left: 26px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 26px; right: 26px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { bottom: 26px; left: 26px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .cm-corner.br { bottom: 26px; right: 26px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }

  .cm-wayb-win {
    position: absolute;
    border: 5px solid #0F0F0F;
    border-radius: 22px;
    overflow: hidden;
    background: #0F0F0F;
    box-shadow: 12px 12px 0 #E85A1F;
    z-index: 4;
  }
  .cm-wayb-win video {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cm-hpill {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 14px 26px;
    border-radius: 999px;
    border: 4px solid #0F0F0F;
    font-size: 26px;
    font-weight: 900;
    line-height: 1.16;
    box-shadow: 6px 6px 0 #0F0F0F;
    white-space: nowrap;
  }
  .cm-hpill.tl { position: absolute; left: 72px; top: 44px; z-index: 9; }
  .cm-hpill-stack {
    position: absolute;
    right: 72px;
    bottom: 44px;
    z-index: 9;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 14px;
  }
  .cm-hpill.dark { background: #0F0F0F; color: #EFE9D9; }
  .cm-hpill.green { background: #136636; color: #EFE9D9; }
  .cm-hpill.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-hpill.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-hpill.orange { background: #B83B0B; color: #EFE9D9; }
  .cm-hpill.cream { background: #EFE9D9; color: #0F0F0F; }
  .ill-img { position: absolute; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(8px 12px 0 rgba(15,15,15,0.22)); z-index: 5; }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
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

const SHOT_MAP = Object.fromEntries(
  TL_DATA.shots.map((s) => [String(s.num).padStart(2, "0"), { ...s, dur: +(s.vout - s.vin).toFixed(3) }])
);

function canvasShell(innerHtml, extraCls = "") {
  return `<div class="cm-canvas ${extraCls}" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    ${innerHtml}
  </div>`;
}

// --- Builder 1: Hero Cách B B-Roll Scene ---
function buildBrollHeroScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.05, "whoosh");
  const tlVar = regVar(`s${n}_tl`, `Cảnh ${n} — Nhãn góc trên`, cfg.topLeft.text);
  queueSfx(st, cfg.topLeft.t, cfg.topLeft.sfx || "pop");

  const brHtml = cfg.botRight.map((p, idx) => {
    const pVar = regVar(`s${n}_br${idx + 1}`, `Cảnh ${n} — Nhãn phải ${idx + 1}`, p.text);
    queueSfx(st, p.t, p.sfx || "pop");
    return `<div class="cm-hpill ${p.cls}" id="s${n}-br-${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
  }).join("");

  const brJs = cfg.botRight.map((p, idx) =>
    `popIn('#s${n}-br-${idx}', ${p.t.toFixed(2)}, { x: 26, scale: 0.92 }, { x: 0, scale: 1 }, 0.36);`
  ).join("\n  ");

  const bodyHtml = canvasShell(`
    <div class="cm-wayb-win" id="s${n}-win" data-layout-allow-overlap style="left:168px;top:92px;width:1584px;height:892px;">
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <div class="cm-hpill tl ${cfg.topLeft.cls}" id="s${n}-tl" data-layout-allow-overlap data-layout-allow-occlusion>
      ${cfg.topLeft.icon || ""}<span data-var-text="${tlVar}">${esc(cfg.topLeft.text)}</span>
    </div>
    <div class="cm-hpill-stack" data-layout-allow-overlap>
      ${brHtml}
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.96 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);
  popIn('#s${n}-tl', ${cfg.topLeft.t.toFixed(2)}, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.34);
  ${brJs}`;

  return wrapSceneHtml({ numStr: n, title: cfg.topLeft.text, dur, bodyHtml, scriptInner });
}

const HERO_BROLL_CONFIGS = [
  {
    shot: "01",
    topLeft: { text: "GIÁ ĐIỆN THOẠI 2026", cls: "dark", icon: ICONS.tag, t: 0.20, sfx: "pop" },
    botRight: [
      { text: "FLAGSHIP: 35–40 TRIỆU", cls: "green", t: 4.10, sfx: "pop" },
      { text: "MÁY GẬP: 50–60 TRIỆU", cls: "pink", t: 6.20, sfx: "ping" },
      { text: "TẦM TRUNG: 10–12 TRIỆU", cls: "yellow", t: 10.50, sfx: "pop" },
    ],
  },
  {
    shot: "06",
    topLeft: { text: "1. SÓNG THẦN BỘ NHỚ AI", cls: "orange", icon: ICONS.server, t: 0.35, sfx: "slam" },
    botRight: [
      { text: "NVIDIA • OPENAI • GOOGLE", cls: "dark", t: 12.60, sfx: "pop" },
      { text: "TRUNG TÂM DỮ LIỆU KHỔNG LỒ", cls: "yellow", icon: ICONS.bolt, t: 10.60, sfx: "notify" },
    ],
  },
  {
    shot: "07",
    topLeft: { text: "BỘ NHỚ HBM SIÊU TỐC", cls: "yellow", icon: ICONS.chip, t: 4.20, sfx: "pop" },
    botRight: [
      { text: "LỢI NHUẬN HBM >>> RAM", cls: "green", t: 6.50, sfx: "ding" },
    ],
  },
  {
    shot: "08",
    topLeft: { text: "SK HYNIX • SAMSUNG • MICRON", cls: "pink", icon: ICONS.factory, t: 0.80, sfx: "pop" },
    botRight: [
      { text: "CHUYỂN DÂY CHUYỀN → HBM & RDIMM", cls: "yellow", t: 6.40, sfx: "ping" },
    ],
  },
  {
    shot: "10",
    topLeft: { text: "LINH KIỆN GIÁ RẺ +70%", cls: "yellow", icon: ICONS.lens, t: 5.20, sfx: "warn" },
    botRight: [
      { text: "DRAM > CHIP SoC (ĐẮT NHẤT)", cls: "pink", icon: ICONS.chip, t: 12.40, sfx: "ding" },
    ],
  },
  {
    shot: "11",
    topLeft: { text: "2. ĐĨA SILICON $30.000", cls: "orange", icon: ICONS.disc, t: 0.60, sfx: "slam" },
    botRight: [
      { text: "ĐỘC QUYỀN TSMC • 2NM", cls: "green", icon: ICONS.chip, t: 7.20, sfx: "ping" },
    ],
  },
  {
    shot: "13",
    topLeft: { text: "100 LỚP KHẮC • MÁY EUV", cls: "yellow", icon: ICONS.bolt, t: 6.20, sfx: "notify" },
    botRight: [
      { text: "APPLE A20 PRO • 8 ELITE GEN 6", cls: "dark", icon: ICONS.chip, t: 1.20, sfx: "pop" },
    ],
  },
  {
    shot: "14",
    topLeft: { text: "TSMC ĐÀI LOAN", cls: "green", icon: ICONS.factory, t: 2.60, sfx: "pop" },
    botRight: [
      { text: "CẢ THẾ GIỚI XẾP HÀNG • ĐỘC QUYỀN GIÁ", cls: "orange", t: 4.80, sfx: "slam" },
    ],
  },
  {
    shot: "16",
    topLeft: { text: "ĐẨY CHI PHÍ SANG NGƯỜI MUA", cls: "green", icon: ICONS.check, t: 7.60, sfx: "pop" },
    botRight: [
      { text: "IPHONE 18 PRO: +$100", cls: "yellow", icon: ICONS.tag, t: 13.40, sfx: "ding" },
    ],
  },
  {
    shot: "20",
    topLeft: { text: "MỎ NEO BẬC THANG GIÁ", cls: "pink", icon: ICONS.anchor, t: 2.50, sfx: "pop" },
    botRight: [
      { text: "GẬP 50TR+ → ULTRA 40TR → PRO 30TR", cls: "green", t: 5.20, sfx: "ding" },
    ],
  },
  {
    shot: "21",
    topLeft: { text: "NÂNG 512GB / 1TB (+CHỤC TRIỆU)", cls: "yellow", icon: ICONS.chip, t: 3.10, sfx: "pop" },
    botRight: [
      { text: "TRẢ GÓP 0%: 35TR → >2TR/THÁNG", cls: "dark", icon: ICONS.tag, t: 9.60, sfx: "click" },
    ],
  },
  {
    shot: "23",
    topLeft: { text: "2010 • MÀN 3,5\" • CAM 5MP", cls: "dark", t: 16.50, sfx: "pop" },
    botRight: [
      { text: "IPHONE 4: $649 → ~$1.000 (2026)", cls: "yellow", icon: ICONS.tag, t: 3.20, sfx: "ding" },
    ],
  },
  {
    shot: "28",
    topLeft: { text: "NƯỚC ĐI #1 • NGƯNG ĐUA ĐẬP HỘP", cls: "dark", icon: ICONS.shield, t: 10.60, sfx: "pop" },
    botRight: [
      { text: "DÙNG MÁY HIỆN TẠI ĐỦ 3–4 NĂM", cls: "green", icon: ICONS.check, t: 15.20, sfx: "ding" },
    ],
  },
  {
    shot: "29",
    topLeft: { text: "NƯỚC ĐI #2 • FLAGSHIP CŨ / TÂN TRANG", cls: "yellow", icon: ICONS.recycle, t: 0.80, sfx: "pop" },
    botRight: [
      { text: "TRÁNH THUẾ CHIP 2NM", cls: "cream", icon: ICONS.cross, t: 13.00, sfx: "click" },
      { text: "TRÁNH HÓA ĐƠN RAM AI", cls: "cream", icon: ICONS.cross, t: 14.50, sfx: "click" },
    ],
  },
];

// --- Shot #24: Hero B-Roll + 6 Animated Vector Device Icons ---
function buildScene24() {
  const n = "24";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");

  const devices = [
    {
      id: "d1", lbl: "ẢNH 1 INCH", t: 4.30,
      svg: `<rect x="44" y="18" width="132" height="92" rx="18" fill="#0F0F0F"/>
            <rect x="86" y="4" width="48" height="20" rx="8" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
            <circle cx="110" cy="64" r="32" fill="#F5C518" stroke="#EFE9D9" stroke-width="5"/>
            <circle cx="110" cy="64" r="14" fill="#0F0F0F"/>`
    },
    {
      id: "d2", lbl: "QUAY 4K", t: 6.10,
      svg: `<rect x="42" y="28" width="104" height="82" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
            <polygon points="146,48 186,32 186,106 146,90" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
            <circle cx="78" cy="18" r="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/>
            <circle cx="116" cy="18" r="14" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/>`
    },
    {
      id: "d3", lbl: "CHƠI GAME", t: 7.90,
      svg: `<rect x="38" y="26" width="144" height="84" rx="42" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
            <path d="M70,68 h28 M84,54 v28" stroke="#0F0F0F" stroke-width="9" stroke-linecap="round"/>
            <circle cx="140" cy="58" r="8" fill="#136636"/><circle cx="156" cy="76" r="8" fill="#F5C518"/>`
    },
    {
      id: "d4", lbl: "ĐỊNH VỊ", t: 9.40,
      svg: `<path d="M110,116 C110,116 70,76 70,46 A40,40 0 1,1 150,46 C150,76 110,116 110,116 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
            <circle cx="110" cy="46" r="15" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>`
    },
    {
      id: "d5", lbl: "LÀM VIỆC", t: 11.00,
      svg: `<rect x="52" y="18" width="116" height="76" rx="12" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
            <rect x="66" y="32" width="88" height="48" rx="6" fill="#136636"/>
            <path d="M38,100 L182,100 L168,116 L52,116 Z" fill="#0F0F0F"/>`
    },
    {
      id: "d6", lbl: "VÍ TIỀN", t: 12.80,
      svg: `<rect x="40" y="22" width="140" height="88" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
            <rect x="40" y="42" width="140" height="18" fill="#0F0F0F"/>
            <rect x="58" y="76" width="32" height="16" rx="4" fill="#E85A1F"/>`
    },
  ];

  const iconsHtml = devices.map((d, idx) => {
    const x = 140 + idx * 280;
    const vLbl = regVar(`s24_l${idx + 1}`, `Cảnh 24 — Thiết bị ${idx + 1}`, d.lbl);
    queueSfx(st, d.t, "pop");
    return `<g transform="translate(${x}, 18)" data-layout-allow-overlap data-layout-allow-occlusion><g id="s24-${d.id}" data-layout-allow-overlap data-layout-allow-occlusion>
      ${d.svg}
      <rect x="6" y="136" width="208" height="46" rx="23" fill="#0F0F0F"/>
      <text x="110" y="167" text-anchor="middle" font-size="22" font-weight="900" fill="#EFE9D9" data-var-text="${vLbl}">${esc(d.lbl)}</text>
    </g></g>`;
  }).join("\n");

  const bodyHtml = canvasShell(`
    <div class="cm-wayb-win" id="s24-win" data-layout-allow-overlap style="left:196px;top:48px;width:1528px;height:800px;">
      <video id="vid_wb_24" class="clip" data-layout-allow-overlap src="../assets/broll/shot-24.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    <svg viewBox="0 0 1920 220" width="1920" height="220" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:0;bottom:22px;z-index:9;">
      ${iconsHtml}
    </svg>
  `);

  const scriptInner = `
  tl.fromTo(q('#s24-win'), { scale: 0.96 }, { scale: 1, duration: 0.40, ease: 'power3.out' }, 0);
  ${devices.map((d) => `popIn('#s24-${d.id}', ${d.t.toFixed(2)}, { y: 30, scale: 0.8 }, { y: 0, scale: 1 }, 0.34);`).join("\n  ")}
  `;

  return wrapSceneHtml({ numStr: n, title: "Smartphone 2026 thay thế 6 thiết bị", dur, bodyHtml, scriptInner });
}

// --- Shot #02: Illustrated ASP Curve + Counterpoint Coin Bar ---
function buildScene02() {
  const n = "02";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 5.50, "ding");
  queueSfx(st, 13.50, "ping");

  const vHead = regVar("s02_head", "Cảnh 02 — Tiêu đề", "KỶ LỤC GIÁ TOÀN CẦU 2026");
  const vAsp = regVar("s02_asp", "Cảnh 02 — IDC ASP", "$581");
  const vPct = regVar("s02_pct", "Cảnh 02 — Tăng trưởng IDC", "+27,6% / NĂM");
  const vCp = regVar("s02_cp", "Cảnh 02 — Counterpoint", "$442");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s02-hdr">
        <rect x="96" y="54" width="760" height="86" rx="43" fill="#0F0F0F"/>
        <text x="476" y="109" text-anchor="middle" font-size="34" font-weight="900" fill="#F5C518" data-var-text="${vHead}">KỶ LỤC GIÁ TOÀN CẦU 2026</text>
      </g>
      <!-- Open-canvas soaring trajectory + Phone Rocket -->
      <line x1="112" y1="884" x2="1080" y2="884" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
      <path id="s02-curve" d="M132,832 Q460,784 648,596 T994,206" fill="none" stroke="#B83B0B" stroke-width="18" stroke-linecap="round" stroke-dasharray="32 18"/>
      <g transform="translate(954,164)"><g id="s02-arrow">
        <polygon points="72,0 0,32 56,82" fill="#B83B0B"/>
      </g></g>
      <g transform="translate(116,256)"><g id="s02-idc-badge">
        <rect x="0" y="0" width="440" height="214" rx="48" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="220" y="108" text-anchor="middle" font-size="94" font-weight="900" fill="#0F0F0F" data-var-text="${vAsp}">$581</text>
        <text x="220" y="176" text-anchor="middle" font-size="34" font-weight="900" fill="#B83B0B" data-var-text="${vPct}">+27,6% / NĂM</text>
      </g></g>
      <!-- Open-canvas Counterpoint Wholesale Bars on Right -->
      <line x1="1170" y1="884" x2="1804" y2="884" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
      <text x="1488" y="242" text-anchor="middle" font-size="32" font-weight="900" fill="#0F0F0F">COUNTERPOINT • GIÁ SỈ Q3/2026</text>
      <g transform="translate(1206,690)"><g id="s02-bar1">
        <rect x="0" y="0" width="224" height="194" rx="26" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="7"/>
        <text x="112" y="108" text-anchor="middle" font-size="48" font-weight="900">$348</text>
        <text x="112" y="246" text-anchor="middle" font-size="30" font-weight="800">Q3/2025</text>
      </g></g>
      <g transform="translate(1506,408)"><g id="s02-bar2">
        <rect x="0" y="0" width="268" height="476" rx="34" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
        <text x="134" y="210" text-anchor="middle" font-size="78" font-weight="900" fill="#EFE9D9" data-var-text="${vCp}">$442</text>
        <text x="134" y="294" text-anchor="middle" font-size="38" font-weight="900" fill="#F5C518">+27% YoY</text>
        <text x="134" y="528" text-anchor="middle" font-size="30" font-weight="800">Q3/2026</text>
      </g></g>
    </svg>
    <img id="s02-phone" class="ill-img" src="../assets/illustrations/phone_rocket.png" alt="Phone Rocket" data-layout-allow-overlap data-layout-allow-occlusion style="left:580px;top:248px;width:440px;height:458px;"/>
  `);

  const scriptInner = `
  popIn('#s02-hdr', 0.25, { y: -20 }, { y: 0 }, 0.35);
  drawPath('#s02-curve', 4.60, 1.40, 'power2.out');
  popIn('#s02-arrow', 5.80, { scale: 0.4 }, { scale: 1 }, 0.25);
  popIn('#s02-phone', 5.10, { x: -120, y: 120, scale: 0.65 }, { x: 0, y: 0, scale: 1 }, 0.62);
  popIn('#s02-idc-badge', 6.20, { scale: 0.88, y: 20 }, { scale: 1, y: 0 }, 0.42);
  popIn('#s02-bar1', 12.60, { scaleY: 0.2, y: 60 }, { scaleY: 1, y: 0 }, 0.45);
  popIn('#s02-bar2', 13.60, { scaleY: 0.2, y: 120 }, { scaleY: 1, y: 0 }, 0.55);
  `;

  return wrapSceneHtml({ numStr: n, title: "Kỷ lục giá smartphone 2026", dur, bodyHtml, scriptInner });
}

// --- Shot #03: Real IDC Article Clipping + Falling Shipments & AI Bill ---
function buildScene03() {
  const n = "03";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 3.30, "warn");
  queueSfx(st, 11.80, "ding");
  queueSfx(st, 14.50, "slam");

  const vDrop = regVar("s03_drop", "Cảnh 03 — Sản lượng giảm", "-16,7%");
  const vQuote = regVar("s03_quote", "Cảnh 03 — Trích dẫn IDC", "KỶ NGUYÊN ĐIỆN THOẠI GIÁ RẺ ĐÃ CHẤM DỨT");
  const vBill = regVar("s03_bill", "Cảnh 03 — Hóa đơn AI", "HÓA ĐƠN CƠN SỐT AI");

  const bodyHtml = canvasShell(`
    <img id="s03-crate-img" class="ill-img" src="../assets/illustrations/crate_falling.png" alt="Crate Falling" data-layout-allow-overlap data-layout-allow-occlusion style="left:80px;top:64px;width:360px;height:412px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
      <g transform="translate(382,250) rotate(4)"><g id="s03-crate">
        <rect x="0" y="0" width="318" height="220" rx="44" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <text x="159" y="122" text-anchor="middle" font-size="82" font-weight="900" data-var-text="${vDrop}">-16,7%</text>
        <text x="159" y="182" text-anchor="middle" font-size="28" font-weight="900">SẢN LƯỢNG ↓</text>
      </g></g>
      <g transform="translate(88,582)"><g id="s03-invoice">
        <path d="M0,34 Q0,0 34,0 L516,0 Q550,0 550,34 L550,378 L502,346 L454,378 L406,346 L358,378 L310,346 L262,378 L214,346 L166,378 L118,346 L70,378 L24,346 L0,378 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="46" y="48" width="456" height="82" rx="41" fill="#0F0F0F"/>
        <text x="274" y="102" text-anchor="middle" font-size="34" font-weight="900" fill="#F5C518" data-var-text="${vBill}">HÓA ĐƠN CƠN SỐT AI</text>
        <text x="275" y="276" text-anchor="middle" font-size="88" font-weight="900">$$$</text>
      </g></g>
    </svg>
    <div id="s03-article" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:72px;top:76px;width:1120px;height:900px;border-radius:26px;border:6px solid #0F0F0F;box-shadow:14px 14px 0 #E85A1F;overflow:visible;background:#FFFFFF;z-index:6;">
      <img src="../assets/articles/idc-2026.png" alt="IDC Report 2026" style="width:100%;height:716px;object-fit:contain;border-radius:20px 20px 0 0;background:#FFFFFF;display:block;"/>
      <div id="s03-hl" data-layout-allow-overlap style="background:#F5C518;border-top:6px solid #0F0F0F;border-radius:0 0 20px 20px;height:178px;display:flex;align-items:center;justify-content:center;padding:0 36px;text-align:center;">
        <span style="font-size:38px;font-weight:900;color:#0F0F0F;line-height:1.18;" data-var-text="${vQuote}">KỶ NGUYÊN ĐIỆN THOẠI GIÁ RẺ ĐÃ CHẤM DỨT</span>
      </div>
      <div style="position:absolute;left:538px;top:-22px;width:44px;height:44px;border-radius:50%;background:#B83B0B;border:6px solid #0F0F0F;box-shadow:3px 4px 0 #0F0F0F;"></div>
    </div>
  `);

  const scriptInner = `
  tl.set(q('#s03-article'), { rotation: -1.5 }, 0);
  popIn('#s03-crate-img', 0.25, { y: -40, scale: 0.88 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s03-crate', 2.80, { y: -40, scale: 0.8 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s03-article', 6.40, { x: 60, scale: 0.94 }, { x: 0, scale: 1, rotation: -1.5 }, 0.50);
  popIn('#s03-hl', 11.80, { scaleX: 0.1 }, { scaleX: 1 }, 0.48);
  popIn('#s03-invoice', 14.40, { y: 50, scale: 0.92 }, { y: 0, scale: 1 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: "Nghịch lý giảm bán nhưng tăng giá 2026", dur, bodyHtml, scriptInner });
}

// --- Shot #04: Investigation Red-String Board ---
function buildScene04() {
  const n = "04";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.50, "pop");
  queueSfx(st, 4.10, "ping");
  queueSfx(st, 6.80, "ping");

  const v1 = regVar("s04_q1", "Cảnh 04 — Câu hỏi 1", "1. CƠN SỐT AI?");
  const v2 = regVar("s04_q2", "Cảnh 04 — Câu hỏi 2", "2. RAM > CHIP?");
  const v3 = regVar("s04_q3", "Cảnh 04 — Câu hỏi 3", "3. CHIẾN THUẬT?");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <path id="s04-l1" d="M810,540 L460,290" fill="none" stroke="#B83B0B" stroke-width="11" stroke-dasharray="22 14" stroke-linecap="round"/>
      <path id="s04-l2" d="M810,540 L460,790" fill="none" stroke="#B83B0B" stroke-width="11" stroke-dasharray="22 14" stroke-linecap="round"/>
      <path id="s04-l3" d="M1110,540 L1380,540" fill="none" stroke="#B83B0B" stroke-width="11" stroke-dasharray="22 14" stroke-linecap="round"/>
      <g transform="translate(800,308)"><g id="s04-phone">
        <rect x="14" y="14" width="320" height="464" rx="54" fill="#E85A1F"/>
        <rect x="0" y="0" width="320" height="464" rx="54" fill="#0F0F0F"/>
        <rect x="22" y="22" width="276" height="420" rx="38" fill="#E4DCC4"/>
        <text x="160" y="302" text-anchor="middle" font-size="180" font-weight="900" fill="#B83B0B">?</text>
      </g></g>
      <g transform="translate(148,386)"><g id="s04-c1">
        <rect x="0" y="0" width="446" height="84" rx="42" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <text x="223" y="55" text-anchor="middle" font-size="36" font-weight="900" data-var-text="${v1}">1. CƠN SỐT AI?</text>
      </g></g>
      <g transform="translate(148,892)"><g id="s04-c2">
        <rect x="0" y="0" width="446" height="84" rx="42" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <text x="223" y="55" text-anchor="middle" font-size="36" font-weight="900" data-var-text="${v2}">2. RAM &gt; CHIP?</text>
      </g></g>
      <g transform="translate(1316,324)"><g id="s04-c3">
        <rect x="44" y="158" width="114" height="106" rx="16" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="194" y="94" width="114" height="170" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="344" y="20" width="124" height="244" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="14" y="302" width="484" height="88" rx="44" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <text x="256" y="360" text-anchor="middle" font-size="38" font-weight="900" fill="#F5C518" data-var-text="${v3}">3. CHIẾN THUẬT?</text>
      </g></g>
    </svg>
    <img id="s04-rack" class="ill-img" src="../assets/illustrations/ai_server_rack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:212px;top:66px;width:270px;height:316px;"/>
    <img id="s04-ram" class="ill-img" src="../assets/illustrations/ram_vs_cpu.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:192px;top:568px;width:326px;height:308px;"/>
  `);

  const scriptInner = `
  popIn('#s04-phone', 0.10, { scale: 0.88 }, { scale: 1 }, 0.38);
  drawPath('#s04-l1', 0.40, 0.55);
  popIn('#s04-rack', 0.45, { y: -30, scale: 0.8 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s04-c1', 0.55, { scale: 0.9 }, { scale: 1 }, 0.36);
  drawPath('#s04-l2', 4.00, 0.55);
  popIn('#s04-ram', 4.05, { y: 30, scale: 0.8 }, { y: 0, scale: 1 }, 0.42);
  popIn('#s04-c2', 4.15, { scale: 0.9 }, { scale: 1 }, 0.36);
  drawPath('#s04-l3', 6.70, 0.55);
  popIn('#s04-c3', 6.80, { x: 30, scale: 0.9 }, { x: 0, scale: 1 }, 0.38);
  `;

  return wrapSceneHtml({ numStr: n, title: "3 câu hỏi điều tra", dur, bodyHtml, scriptInner });
}

// --- Shot #05: YouTube Player + Shopee Bag & Cursor (B1) ---
function buildScene05() {
  const n = "05";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 3.20, "pop");
  queueSfx(st, 9.60, "click");
  queueSfx(st, 13.80, "ding");
  queueSfx(st, 21.00, "ping");

  const vCmt = regVar("s05_cmt", "Cảnh 05 — Góp ý", "GÓP Ý BÊN DƯỚI");
  const vShop = regVar("s05_shop", "Cảnh 05 — Shopee", "YOUTUBE SHOPPING × SHOPEE");
  const vNo = regVar("s05_no", "Cảnh 05 — Không tài trợ", "KHÔNG TÀI TRỢ");
  const vVou = regVar("s05_vou", "Cảnh 05 — Voucher", "VOUCHER ĐỘC QUYỀN");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s05-player">
        <rect x="76" y="94" width="1134" height="802" rx="42" fill="#0F0F0F"/>
        <rect x="114" y="132" width="1058" height="614" rx="26" fill="#E4DCC4"/>
        <circle cx="848" cy="288" r="88" fill="#B83B0B" stroke="#0F0F0F" stroke-width="6"/>
        <polygon points="822,248 822,328 898,288" fill="#EFE9D9"/>
        <g id="s05-cmt">
          <rect x="614" y="424" width="490" height="108" rx="54" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <text x="859" y="492" text-anchor="middle" font-size="34" font-weight="900" data-var-text="${vCmt}">GÓP Ý BÊN DƯỚI</text>
        </g>
        <g id="s05-bag">
          <rect x="148" y="582" width="720" height="136" rx="26" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
          <path d="M188,624 h54 l6,66 h-66 z M200,624 a14,14 0 0 1 28,0" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <text x="546" y="664" text-anchor="middle" font-size="34" font-weight="900" data-var-text="${vShop}">YOUTUBE SHOPPING × SHOPEE</text>
        </g>
      </g>
      <polygon id="s05-cursor" points="788,702 878,808 834,812 866,888 834,904 800,828 762,862" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
      <g transform="translate(1284,150)"><g id="s05-badge1">
        <rect x="0" y="0" width="560" height="312" rx="44" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <circle cx="280" cy="120" r="60" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
        <text x="280" y="138" text-anchor="middle" font-size="44" font-weight="900" fill="#136636">0%</text>
        <text x="280" y="256" text-anchor="middle" font-size="40" font-weight="900" fill="#EFE9D9" data-var-text="${vNo}">KHÔNG TÀI TRỢ</text>
      </g></g>
      <g transform="translate(1284,536)"><g id="s05-badge2">
        <rect x="0" y="0" width="560" height="290" rx="44" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <text x="280" y="126" text-anchor="middle" font-size="42" font-weight="900" data-var-text="${vVou}">VOUCHER ĐỘC QUYỀN</text>
        <text x="280" y="206" text-anchor="middle" font-size="34" font-weight="800">BẤM XEM LÀ ỦNG HỘ</text>
      </g></g>
    </svg>
    <img id="s05-folders" class="ill-img" src="../assets/illustrations/research_stack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:160px;top:162px;width:392px;height:388px;"/>
  `);

  const scriptInner = `
  tl.set(q('#s05-badge2'), { rotation: -3 }, 0);
  popIn('#s05-player', 0.20, { scale: 0.94 }, { scale: 1 }, 0.42);
  popIn('#s05-folders', 3.20, { y: 24 }, { y: 0 }, 0.36);
  popIn('#s05-cmt', 6.50, { scale: 0.88 }, { scale: 1 }, 0.36);
  popIn('#s05-bag', 9.40, { y: 24 }, { y: 0 }, 0.36);
  popIn('#s05-cursor', 9.70, { x: 140, y: 120 }, { x: 0, y: 0 }, 0.65);
  popIn('#s05-badge2', 13.70, { scale: 0.85 }, { scale: 1, rotation: -3 }, 0.40);
  popIn('#s05-badge1', 21.00, { scale: 0.85 }, { scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Tổng hợp đa nguồn & YouTube Shopping", dur, bodyHtml, scriptInner });
}

// --- Shot #09: 10x10 DRAM Chip Grid Sucked Into AI Server ---
function buildScene09() {
  const n = "09";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.30, "pop");
  queueSfx(st, 3.60, "slam");
  queueSfx(st, 8.80, "warn");

  const vTitle = regVar("s09_title", "Cảnh 09 — Tiêu đề", "TRENDFORCE • DRAM TOÀN CẦU");
  const vPct = regVar("s09_pct", "Cảnh 09 — Tỷ lệ 51%", "51%");
  const vStock = regVar("s09_stk", "Cảnh 09 — Tồn kho", "< 4 TUẦN TỒN KHO");

  let gridHtml = "";
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const idx = r * 10 + c;
      const isAi = idx < 51;
      gridHtml += `<rect id="s09-c-${idx}" x="${c * 76}" y="${r * 76}" width="60" height="60" rx="10" fill="${isAi ? "#E85A1F" : "#E4DCC4"}" stroke="#0F0F0F" stroke-width="3.5"/>`;
    }
  }

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s09-hdr">
        <rect x="76" y="48" width="760" height="84" rx="42" fill="#0F0F0F"/>
        <text x="456" y="102" text-anchor="middle" font-size="34" font-weight="900" fill="#F5C518" data-var-text="${vTitle}">TRENDFORCE • DRAM TOÀN CẦU</text>
      </g>
      <g transform="translate(76,192)">
        ${gridHtml}
      </g>
      <g id="s09-pipe">
        <path d="M854,412 L1064,412" stroke="#0F0F0F" stroke-width="34" stroke-linecap="round"/>
        <path d="M854,412 L1064,412" stroke="#E85A1F" stroke-width="14" stroke-dasharray="22 18"/>
        <polygon points="1090,412 1030,374 1030,450" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
      </g>
      <g transform="translate(1416,220)"><g id="s09-tower">
        <rect x="0" y="0" width="406" height="240" rx="52" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <text x="203" y="138" text-anchor="middle" font-size="112" font-weight="900" data-var-text="${vPct}">51%</text>
        <text x="203" y="204" text-anchor="middle" font-size="32" font-weight="900">CHO AI &amp; SERVER</text>
      </g></g>
      <g transform="translate(1112,720)"><g id="s09-bat">
        <rect x="0" y="0" width="686" height="226" rx="48" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="7"/>
        <rect x="686" y="64" width="38" height="98" rx="12" fill="#0F0F0F"/>
        <rect id="s09-bat-fill" x="42" y="38" width="128" height="150" rx="18" fill="#B83B0B" stroke="#0F0F0F" stroke-width="5"/>
        <text x="440" y="102" text-anchor="middle" font-size="34" font-weight="900" fill="#B83B0B">BÁO ĐỘNG ĐỎ</text>
        <text x="440" y="168" text-anchor="middle" font-size="44" font-weight="900" data-var-text="${vStock}">&lt; 4 TUẦN TỒN KHO</text>
      </g></g>
    </svg>
    <img id="s09-rack" class="ill-img" src="../assets/illustrations/ai_server_rack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:1106px;top:92px;width:274px;height:574px;"/>
  `);

  const scriptInner = `
  popIn('#s09-hdr', 0.25, { y: -16 }, { y: 0 }, 0.34);
  const aiCells = [];
  for (let i = 0; i < 51; i++) aiCells.push(q('#s09-c-' + i));
  tl.set(aiCells, { fill: '#E4DCC4' }, 0);
  tl.to(aiCells, { fill: '#E85A1F', duration: 0.15, stagger: 0.045 }, 3.40);
  popIn('#s09-rack', 3.40, { scale: 0.85, x: 30 }, { scale: 1, x: 0 }, 0.45);
  popIn('#s09-pipe', 3.50, { scaleX: 0.2 }, { scaleX: 1 }, 0.45);
  popIn('#s09-tower', 3.80, { scale: 0.88, y: 20 }, { scale: 1, y: 0 }, 0.45);
  popIn('#s09-bat', 8.80, { y: 30 }, { y: 0 }, 0.42);
  `;

  return wrapSceneHtml({ numStr: n, title: "TrendForce 51% DRAM bị hút cho AI", dur, bodyHtml, scriptInner });
}

// --- Shot #12: Moore's Law Curve Inversion ---
function buildScene12() {
  const n = "12";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.80, "whoosh");
  queueSfx(st, 6.40, "slam");

  const vTitle = regVar("s12_title", "Cảnh 12 — Tiêu đề", "ĐỊNH LUẬT MOORE BỊ ĐẢO NGƯỢC");
  const vWarn = regVar("s12_warn", "Cảnh 12 — Đảo ngược", "ĐẢO NGƯỢC 2026");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s12-hdr">
        <rect x="96" y="54" width="900" height="86" rx="43" fill="#0F0F0F"/>
        <text x="546" y="110" text-anchor="middle" font-size="36" font-weight="900" fill="#EFE9D9" data-var-text="${vTitle}">ĐỊNH LUẬT MOORE BỊ ĐẢO NGƯỢC</text>
      </g>
      <line x1="160" y1="864" x2="1760" y2="864" stroke="#0F0F0F" stroke-width="10" stroke-linecap="round"/>
      <path id="s12-green" d="M248,342 Q648,566 1112,738" fill="none" stroke="#136636" stroke-width="22" stroke-linecap="round"/>
      <path id="s12-red" d="M1112,738 L1534,264" fill="none" stroke="#B83B0B" stroke-width="24" stroke-linecap="round"/>
      <polygon id="s12-tip" points="1576,220 1468,266 1546,336" fill="#B83B0B"/>
      <circle cx="248" cy="342" r="24" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
      <circle cx="676" cy="548" r="24" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
      <circle cx="1112" cy="738" r="28" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
      <g transform="translate(1416,748)"><g id="s12-die">
        <rect x="0" y="0" width="236" height="82" rx="41" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <text x="118" y="53" text-anchor="middle" font-size="34" font-weight="900">2NM ↑</text>
      </g></g>
      <g id="s12-warn">
        <rect x="742" y="218" width="540" height="162" rx="36" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="1012" y="294" text-anchor="middle" font-size="40" font-weight="900" data-var-text="${vWarn}">ĐẢO NGƯỢC 2026</text>
        <text x="1012" y="348" text-anchor="middle" font-size="30" font-weight="800">Nhảy lên 2nm → Đắt vọt</text>
      </g>
      <text x="248" y="942" text-anchor="middle" font-size="38" font-weight="900">14NM</text>
      <text x="676" y="942" text-anchor="middle" font-size="38" font-weight="900">5NM</text>
      <text x="1112" y="942" text-anchor="middle" font-size="38" font-weight="900">3NM</text>
      <text x="1534" y="942" text-anchor="middle" font-size="40" font-weight="900" fill="#B83B0B">ĐẮT VỌT</text>
    </svg>
    <img id="s12-wafer" class="ill-img" src="../assets/illustrations/wafer_euv.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:1346px;top:384px;width:376px;height:364px;"/>
  `);

  const scriptInner = `
  popIn('#s12-hdr', 0.20, { y: -18 }, { y: 0 }, 0.34);
  drawPath('#s12-green', 0.80, 3.60, 'power1.inOut');
  drawPath('#s12-red', 5.80, 1.30, 'power2.out');
  popIn('#s12-tip', 6.90, { scale: 0.4 }, { scale: 1 }, 0.24);
  popIn('#s12-wafer', 6.10, { scale: 0.65, y: 30 }, { scale: 1, y: 0 }, 0.48);
  popIn('#s12-die', 6.45, { scale: 0.7 }, { scale: 1 }, 0.40);
  popIn('#s12-warn', 7.40, { y: -20, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Đảo ngược Định luật Moore", dur, bodyHtml, scriptInner });
}

// --- Shot #15: 3 Illustrated Silicon Wafers (4nm / 3nm / 2nm $30,000) ---
function buildScene15() {
  const n = "15";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.60, "pop");
  queueSfx(st, 6.20, "ping");
  queueSfx(st, 9.60, "pop");
  queueSfx(st, 12.20, "slam");

  const vTitle = regVar("s15_title", "Cảnh 15 — Tiêu đề", "GIÁ 1 TẤM ĐĨA SILICON 12 INCH");
  const v2nm = regVar("s15_2nm", "Cảnh 15 — Giá 2nm", "2NM • $30.000");
  const vStamp = regVar("s15_st", "Cảnh 15 — Con dấu", "KHÔNG CHIẾT KHẤU");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s15-hdr">
        <rect x="96" y="48" width="840" height="86" rx="43" fill="#0F0F0F"/>
        <text x="516" y="104" text-anchor="middle" font-size="36" font-weight="900" fill="#F5C518" data-var-text="${vTitle}">GIÁ 1 TẤM ĐĨA SILICON 12 INCH</text>
      </g>
      <g transform="translate(296,476)"><g id="s15-w4">
        <circle cx="0" cy="0" r="168" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="6"/>
        <path d="M-104,-104 h208 M-136,-40 h272 M-136,40 h272 M-104,104 h208 M-40,-136 v272 M40,-136 v272" stroke="#0F0F0F" stroke-opacity="0.22" stroke-width="3"/>
        <text x="0" y="-12" text-anchor="middle" font-size="42" font-weight="900">4NM</text>
        <text x="0" y="44" text-anchor="middle" font-size="40" font-weight="800">~$15K</text>
      </g></g>
      <g transform="translate(790,450)"><g id="s15-w3">
        <circle cx="0" cy="0" r="206" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <path d="M-140,-120 h280 M-176,-44 h352 M-176,44 h352 M-140,120 h280 M-50,-170 v340 M50,-170 v340" stroke="#0F0F0F" stroke-opacity="0.24" stroke-width="3"/>
        <text x="0" y="-12" text-anchor="middle" font-size="44" font-weight="900">3NM</text>
        <text x="0" y="48" text-anchor="middle" font-size="42" font-weight="900">$18K–$20K</text>
      </g></g>
      <g transform="translate(1152,728)"><g id="s15-price">
        <rect x="0" y="0" width="580" height="114" rx="57" fill="#0F0F0F" stroke="#F5C518" stroke-width="7"/>
        <text x="290" y="74" text-anchor="middle" font-size="50" font-weight="900" fill="#F5C518" data-var-text="${v2nm}">2NM • $30.000</text>
      </g></g>
      <g transform="translate(1162,870)"><g id="s15-cmp">
        <rect x="0" y="0" width="560" height="82" rx="41" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <text x="280" y="52" text-anchor="middle" font-size="32" font-weight="900" fill="#EFE9D9">+45–50% VS 3NM • 2X 4NM</text>
      </g></g>
      <g transform="translate(1246,72)"><g id="s15-stamp">
        <rect x="0" y="0" width="582" height="104" rx="52" fill="#B83B0B" stroke="#0F0F0F" stroke-width="6"/>
        <text x="291" y="68" text-anchor="middle" font-size="38" font-weight="900" fill="#EFE9D9" data-var-text="${vStamp}">KHÔNG CHIẾT KHẤU</text>
      </g></g>
    </svg>
    <img id="s15-w2" class="ill-img" src="../assets/illustrations/wafer_euv.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:1148px;top:174px;width:584px;height:564px;"/>
  `);

  const scriptInner = `
  tl.set(q('#s15-stamp'), { rotation: -6 }, 0);
  popIn('#s15-hdr', 0.15, { y: -18 }, { y: 0 }, 0.34);
  popIn('#s15-w2', 0.60, { scale: 0.72 }, { scale: 1 }, 0.50);
  popIn('#s15-price', 0.90, { scale: 0.8 }, { scale: 1 }, 0.42);
  popIn('#s15-cmp', 1.30, { y: 20, scale: 0.88 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s15-w3', 6.10, { scale: 0.8 }, { scale: 1 }, 0.45);
  popIn('#s15-w4', 9.50, { scale: 0.8 }, { scale: 1 }, 0.45);
  popIn('#s15-stamp', 12.10, { scale: 1.35 }, { scale: 1, rotation: -6 }, 0.32, 'back.out(1.6)');
  `;

  return wrapSceneHtml({ numStr: n, title: "Wafer 2nm 30.000 USD", dur, bodyHtml, scriptInner });
}

// --- Shot #17: 4-Year Cycle Gear + Coin Stacks ---
function buildScene17() {
  const n = "17";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.40, "whoosh");
  queueSfx(st, 3.60, "pop");
  queueSfx(st, 4.60, "ping");

  const vLeft = regVar("s17_left", "Cảnh 17 — Bán ít hơn", "BÁN ÍT HƠN ↓");
  const vRight = regVar("s17_right", "Cảnh 17 — Lời dày hơn", "LỜI DÀY HƠN ↑");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <g id="s17-left">
        <rect x="116" y="328" width="84" height="146" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="218" y="328" width="84" height="146" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="320" y="328" width="84" height="146" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
        <rect x="422" y="328" width="84" height="146" rx="16" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="10 8"/>
        <rect x="128" y="544" width="368" height="106" rx="53" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <text x="312" y="612" text-anchor="middle" font-size="42" font-weight="900" data-var-text="${vLeft}">BÁN ÍT HƠN ↓</text>
      </g>
      <circle id="s17-ring" cx="960" cy="540" r="300" fill="none" stroke="#0F0F0F" stroke-width="24" stroke-dasharray="68 34"/>
      <g id="s17-gear">
        <circle cx="960" cy="540" r="244" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="960" y="534" text-anchor="middle" font-size="112" font-weight="900" fill="#B83B0B">4</text>
        <text x="960" y="616" text-anchor="middle" font-size="44" font-weight="900">NĂM</text>
      </g>
      <g transform="translate(1372,692)"><g id="s17-right">
        <rect x="0" y="0" width="422" height="114" rx="57" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
        <text x="211" y="74" text-anchor="middle" font-size="44" font-weight="900" fill="#F5C518" data-var-text="${vRight}">LỜI DÀY HƠN ↑</text>
      </g></g>
    </svg>
    <img id="s17-coins" class="ill-img" src="../assets/illustrations/gold_coins_stack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:1388px;top:218px;width:392px;height:406px;"/>
  `);

  const scriptInner = `
  popIn('#s17-gear', 0.25, { scale: 0.82 }, { scale: 1 }, 0.45);
  tl.to(q('#s17-ring'), { rotation: 240, duration: ${dur.toFixed(2)}, ease: 'none', svgOrigin: '960 540' }, 0);
  popIn('#s17-left', 3.40, { x: -30 }, { x: 0 }, 0.40);
  popIn('#s17-coins', 4.30, { y: 40, scale: 0.75 }, { y: 0, scale: 1 }, 0.45);
  popIn('#s17-right', 4.65, { x: 30, scale: 0.9 }, { x: 0, scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Vòng xoáy chu kỳ 4 năm", dur, bodyHtml, scriptInner });
}

// --- Shot #18: Stretching Timeline 2016 vs 2026–2027 ---
function buildScene18() {
  const n = "18";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.70, "pop");
  queueSfx(st, 8.60, "ding");
  queueSfx(st, 17.00, "ping");

  const vOld = regVar("s18_old", "Cảnh 18 — 10 năm trước", "1,2–2 NĂM");
  const vNew = regVar("s18_new", "Cảnh 18 — 2026–2027", "> 4 NĂM");

  const bodyHtml = canvasShell(`
    <img id="s18-old-img" class="ill-img" src="../assets/illustrations/old_cracked_phone.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:196px;top:96px;width:430px;height:548px;"/>
    <img id="s18-new-img" class="ill-img" src="../assets/illustrations/new_flagship_shield.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:1236px;top:84px;width:454px;height:550px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g id="s18-old">
        <text x="412" y="700" text-anchor="middle" font-size="36" font-weight="900">10 NĂM TRƯỚC</text>
        <text x="412" y="800" text-anchor="middle" font-size="88" font-weight="900" fill="#B83B0B" data-var-text="${vOld}">1,2–2 NĂM</text>
        <rect x="212" y="828" width="400" height="68" rx="34" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
        <text x="412" y="874" text-anchor="middle" font-size="32" font-weight="900">LAG • ĐẦY BỘ NHỚ</text>
      </g>
      <g id="s18-arrow">
        <path d="M820,440 L1020,440 M978,392 L1028,440 L978,488" fill="none" stroke="#E85A1F" stroke-width="20" stroke-linecap="round"/>
      </g>
      <g id="s18-new">
        <text x="1464" y="700" text-anchor="middle" font-size="36" font-weight="900" fill="#136636">2026 → 2027</text>
        <text x="1464" y="800" text-anchor="middle" font-size="92" font-weight="900" fill="#136636" data-var-text="${vNew}">&gt; 4 NĂM</text>
        <rect x="1254" y="828" width="420" height="72" rx="36" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
        <text x="1464" y="876" text-anchor="middle" font-size="34" font-weight="900" fill="#F5C518">5–7 NĂM OS</text>
      </g>
      <line x1="110" y1="958" x2="1810" y2="958" stroke="#0F0F0F" stroke-width="8"/>
      <circle cx="412" cy="958" r="22" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
      <circle id="s18-dot2" cx="1464" cy="958" r="26" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
      <text x="1464" y="1030" text-anchor="middle" font-size="30" font-weight="900">COUNTERPOINT RESEARCH</text>
    </svg>
  `);

  const scriptInner = `
  popIn('#s18-old-img', 0.45, { scale: 0.8, x: -30 }, { scale: 1, x: 0 }, 0.45);
  popIn('#s18-old', 0.70, { y: 30 }, { y: 0 }, 0.45);
  popIn('#s18-arrow', 8.00, { scaleX: 0.2 }, { scaleX: 1 }, 0.40);
  popIn('#s18-new-img', 8.30, { scale: 0.8, x: 30 }, { scale: 1, x: 0 }, 0.48);
  popIn('#s18-new', 8.60, { y: 30 }, { y: 0 }, 0.48);
  popIn('#s18-dot2', 16.50, { x: -300, scale: 0.6 }, { x: 0, scale: 1 }, 0.60);
  `;

  return wrapSceneHtml({ numStr: n, title: "Chu kỳ nâng cấp kéo dài >4 năm", dur, bodyHtml, scriptInner });
}

// --- Shot #19: CEO Mechanical Seesaw Lever ---
function buildScene19() {
  const n = "19";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 4.80, "slam");
  queueSfx(st, 13.80, "ding");

  const vLeft = regVar("s19_left", "Cảnh 19 — Sản lượng rơi", "SẢN LƯỢNG ↓");
  const vAsp = regVar("s19_asp", "Cảnh 19 — Ép ASP", "ÉP GIÁ TRUNG BÌNH");

  const bodyHtml = canvasShell(`
    <img id="s19-coins" class="ill-img" src="../assets/illustrations/gold_coins_stack.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:1345px;top:52px;width:340px;height:353px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g id="s19-hdr">
        <rect x="112" y="54" width="800" height="86" rx="43" fill="#0F0F0F"/>
        <text x="512" y="110" text-anchor="middle" font-size="34" font-weight="900" fill="#EFE9D9">BÀI TOÁN CEO: APPLE • SAMSUNG • OPPO</text>
      </g>
      <polygon points="960,746 846,974 1074,974" fill="#E85A1F" stroke="#0F0F0F" stroke-width="8"/>
      <g transform="translate(960,746)"><g id="s19-beam">
        <line x1="-740" y1="0" x2="740" y2="0" stroke="#0F0F0F" stroke-width="30" stroke-linecap="round"/>
        <g transform="translate(-710,-280)">
          <rect x="0" y="0" width="440" height="230" rx="46" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
          <text x="220" y="106" text-anchor="middle" font-size="48" font-weight="900" data-var-text="${vLeft}">SẢN LƯỢNG ↓</text>
          <text x="220" y="176" text-anchor="middle" font-size="34" font-weight="800">RƠI TỰ DO</text>
        </g>
        <g transform="translate(260,-210)">
          <rect x="0" y="0" width="460" height="176" rx="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
          <text x="230" y="88" text-anchor="middle" font-size="68" font-weight="900">ASP ↑</text>
          <text x="230" y="144" text-anchor="middle" font-size="30" font-weight="900" data-var-text="${vAsp}">ÉP GIÁ TRUNG BÌNH</text>
        </g>
      </g></g>
      <g transform="translate(696,268)"><g id="s19-profit">
        <rect x="0" y="0" width="528" height="128" rx="64" fill="#136636" stroke="#0F0F0F" stroke-width="7"/>
        <text x="264" y="82" text-anchor="middle" font-size="42" font-weight="900" fill="#F5C518">LÃI CỔ ĐÔNG ↑</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s19-hdr', 0.20, { y: -16 }, { y: 0 }, 0.34);
  tl.set(q('#s19-beam'), { rotation: 6 }, 0);
  tl.to(q('#s19-beam'), { rotation: -9, duration: 1.8, ease: 'power2.inOut' }, 4.80);
  popIn('#s19-profit', 9.20, { scale: 0.85 }, { scale: 1 }, 0.40);
  popIn('#s19-coins', 13.50, { y: 80, scale: 0.7 }, { y: 0, scale: 1 }, 0.50);
  `;

  return wrapSceneHtml({ numStr: n, title: "Đòn bẩy ép ASP của CEO", dur, bodyHtml, scriptInner });
}

// --- Shot #22: Hanging Balance Scale ---
function buildScene22() {
  const n = "22";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.50, "whoosh");
  queueSfx(st, 10.60, "pop");
  queueSfx(st, 12.60, "ding");

  const vInf = regVar("s22_inf", "Cảnh 22 — Lạm phát", "LẠM PHÁT 16 NĂM");
  const vVal = regVar("s22_val", "Cảnh 22 — Giá trị thực", "GIÁ TRỊ THỰC TẾ");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion>
      <g id="s22-hdr">
        <rect x="534" y="48" width="852" height="86" rx="43" fill="#0F0F0F"/>
        <text x="960" y="104" text-anchor="middle" font-size="36" font-weight="900" fill="#F5C518">GÓC NHÌN CÔNG TÂM</text>
      </g>
      <polygon points="960,286 882,948 1038,948" fill="#0F0F0F"/>
      <rect x="756" y="942" width="408" height="54" rx="27" fill="#0F0F0F"/>
      <g id="s22-beam-grp">
        <line x1="346" y1="290" x2="1574" y2="290" stroke="#0F0F0F" stroke-width="22" stroke-linecap="round"/>
        <circle cx="960" cy="290" r="34" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
        <line x1="400" y1="290" x2="198" y2="638" stroke="#0F0F0F" stroke-width="7"/>
        <line x1="400" y1="290" x2="604" y2="638" stroke="#0F0F0F" stroke-width="7"/>
        <g transform="translate(400,638)">
          <path d="M-246,0 Q0,136 246,0 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
          <g id="s22-left">
            <rect x="-180" y="-176" width="360" height="142" rx="18" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
            <circle cx="0" cy="-105" r="44" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
            <text x="0" y="-88" text-anchor="middle" font-size="48" font-weight="900" fill="#136636">$</text>
            <text x="0" y="128" text-anchor="middle" font-size="42" font-weight="900" data-var-text="${vInf}">LẠM PHÁT 16 NĂM</text>
          </g>
        </g>
        <line x1="1520" y1="290" x2="1316" y2="638" stroke="#0F0F0F" stroke-width="7"/>
        <line x1="1520" y1="290" x2="1722" y2="638" stroke="#0F0F0F" stroke-width="7"/>
        <g transform="translate(1520,638)">
          <path d="M-256,0 Q0,136 256,0 Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
          <g id="s22-right">
            <g transform="translate(-156,-296) scale(2.8)">
              <rect x="8" y="8" width="38" height="28" rx="6" fill="#0F0F0F"/>
              <circle cx="27" cy="22" r="10" fill="#F5C518" stroke="#EFE9D9" stroke-width="2"/>
              <rect x="56" y="8" width="32" height="24" rx="5" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/>
              <polygon points="88,14 100,9 100,31 88,26" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
              <rect x="12" y="48" width="44" height="26" rx="13" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.2"/>
              <path d="M84,78 C84,78 72,67 72,58 A12,12 0 1,1 96,58 C96,67 84,78 84,78 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.2"/>
              <rect x="14" y="84" width="36" height="24" rx="4" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.2"/>
              <rect x="60" y="86" width="40" height="26" rx="5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.2"/>
            </g>
            <text x="0" y="128" text-anchor="middle" font-size="42" font-weight="900" fill="#136636" data-var-text="${vVal}">GIÁ TRỊ THỰC TẾ</text>
          </g>
        </g>
      </g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s22-hdr', 0.25, { y: -16 }, { y: 0 }, 0.34);
  tl.fromTo(q('#s22-beam-grp'), { rotation: -4, svgOrigin: '960 290' }, { rotation: 0, duration: 1.6, ease: 'elastic.out(1, 0.5)', svgOrigin: '960 290' }, 0.50);
  popIn('#s22-left', 10.20, { y: -26, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  popIn('#s22-right', 11.40, { y: -26, scale: 0.9 }, { y: 0, scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Góc nhìn công tâm: Lạm phát & Giá trị thực", dur, bodyHtml, scriptInner });
}

// --- Shot #25: Odometer Usage Hours ---
function buildScene25() {
  const n = "25";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.80, "pop");
  queueSfx(st, 3.80, "ping");
  queueSfx(st, 8.20, "ding");

  const vHrs = regVar("s25_hrs", "Cảnh 25 — Giờ/ngày", "5–7H / NGÀY");
  const vTot = regVar("s25_tot", "Cảnh 25 — Tổng giờ", "8.760H+");
  const vVer = regVar("s25_ver", "Cảnh 25 — Kết luận", "MÓN ĐỒ CÔNG NGHỆ ĐÁNG TIỀN NHẤT");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion>
      <g id="s25-hdr">
        <rect x="438" y="60" width="1044" height="86" rx="43" fill="#0F0F0F"/>
        <text x="960" y="116" text-anchor="middle" font-size="36" font-weight="900" fill="#EFE9D9">CHI PHÍ TRÊN TỪNG GIỜ SỬ DỤNG</text>
      </g>
      <g transform="translate(320,440)"><g id="s25-d1">
        <circle cx="0" cy="0" r="186" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
        <circle cx="0" cy="0" r="146" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="0" y1="0" x2="0" y2="-98" stroke="#0F0F0F" stroke-width="14" stroke-linecap="round"/>
        <line x1="0" y1="0" x2="84" y2="42" stroke="#B83B0B" stroke-width="14" stroke-linecap="round"/>
        <rect x="-156" y="138" width="312" height="84" rx="42" fill="#0F0F0F"/>
        <text x="0" y="194" text-anchor="middle" font-size="44" font-weight="900" fill="#F5C518" data-var-text="${vHrs}">5–7H / NGÀY</text>
      </g></g>
      <text x="584" y="476" text-anchor="middle" font-size="96" font-weight="900">×</text>
      <g transform="translate(672,262)"><g id="s25-d2">
        <rect x="0" y="0" width="340" height="330" rx="46" fill="#F06CA8" stroke="#0F0F0F" stroke-width="8"/>
        <rect x="0" y="0" width="340" height="90" rx="28" fill="#0F0F0F"/>
        <circle cx="88" cy="0" r="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="6"/>
        <circle cx="252" cy="0" r="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="6"/>
        <text x="170" y="242" text-anchor="middle" font-size="110" font-weight="900">4</text>
        <rect x="20" y="294" width="300" height="84" rx="42" fill="#0F0F0F"/>
        <text x="170" y="350" text-anchor="middle" font-size="42" font-weight="900" fill="#EFE9D9">4 NĂM</text>
      </g></g>
      <text x="1096" y="476" text-anchor="middle" font-size="96" font-weight="900">=</text>
      <g transform="translate(1176,278)"><g id="s25-d3">
        <rect x="0" y="0" width="600" height="334" rx="68" fill="#136636" stroke="#0F0F0F" stroke-width="8"/>
        <text x="300" y="182" text-anchor="middle" font-size="112" font-weight="900" fill="#EFE9D9" data-var-text="${vTot}">8.760H+</text>
        <text x="300" y="274" text-anchor="middle" font-size="38" font-weight="900" fill="#F5C518">TỔNG GIỜ SỬ DỤNG</text>
      </g></g>
      <g transform="translate(308,772)"><g id="s25-star">
        <rect x="14" y="14" width="1304" height="176" rx="88" fill="#0F0F0F"/>
        <rect x="0" y="0" width="1304" height="176" rx="88" fill="#E85A1F" stroke="#0F0F0F" stroke-width="7"/>
        <polygon points="122,42 136,74 170,74 142,96 154,128 122,108 90,128 102,96 74,74 108,74" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <text x="706" y="106" text-anchor="middle" font-size="46" font-weight="900" data-var-text="${vVer}">MÓN ĐỒ CÔNG NGHỆ ĐÁNG TIỀN NHẤT</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s25-hdr', 0.20, { y: -16 }, { y: 0 }, 0.34);
  popIn('#s25-d1', 0.70, { y: 30 }, { y: 0 }, 0.38);
  popIn('#s25-d2', 2.40, { y: 30 }, { y: 0 }, 0.38);
  popIn('#s25-d3', 3.70, { scale: 0.85 }, { scale: 1 }, 0.42);
  popIn('#s25-star', 8.10, { scale: 0.88, y: 30 }, { scale: 1, y: 0 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: "Công-tơ-mét giờ sử dụng", dur, bodyHtml, scriptInner });
}

// --- Shot #26: Hydraulic Press Crushing Sub-$200 Market ---
function buildScene26() {
  const n = "26";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 5.60, "pop");
  queueSfx(st, 10.20, "slam");
  queueSfx(st, 14.20, "warn");

  const vRam = regVar("s26_ram", "Cảnh 26 — RAM tăng", "RAM +70% ↓");
  const vWipe = regVar("s26_wipe", "Cảnh 26 — Xóa sổ", ">230TR");

  const bodyHtml = canvasShell(`
    <img id="s26-piston" class="ill-img" src="../assets/illustrations/hydraulic_press.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:112px;top:216px;width:696px;height:680px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <g id="s26-hdr">
        <rect x="96" y="72" width="372" height="90" rx="45" fill="#B83B0B" stroke="#0F0F0F" stroke-width="6"/>
        <text x="282" y="130" text-anchor="middle" font-size="38" font-weight="900" fill="#EFE9D9" data-var-text="${vRam}">RAM +70% ↓</text>
      </g>
      <g transform="translate(504,72)"><g id="s26-budget">
        <rect x="0" y="0" width="406" height="90" rx="45" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
        <text x="203" y="60" text-anchor="middle" font-size="38" font-weight="900">&lt; $200 (&lt;5TR)</text>
      </g></g>
      <g id="s26-sparks">
        <rect x="196" y="920" width="540" height="90" rx="45" fill="#0F0F0F"/>
        <text x="466" y="978" text-anchor="middle" font-size="40" font-weight="900" fill="#F5C518">BÁN LÀ LỖ VỐN</text>
      </g>
      <g transform="translate(992,116)"><g id="s26-wipe-card">
        <rect x="14" y="14" width="830" height="840" rx="48" fill="#E85A1F"/>
        <rect x="0" y="0" width="830" height="840" rx="48" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <g transform="translate(264,78)">
          <rect x="0" y="0" width="98" height="170" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="132" y="0" width="98" height="170" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="264" y="0" width="98" height="170" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="-26" y1="16" x2="390" y2="154" stroke="#B83B0B" stroke-width="15" stroke-linecap="round"/>
        </g>
        <text x="415" y="362" text-anchor="middle" font-size="38" font-weight="900">NGUY CƠ XÓA SỔ</text>
        <text x="415" y="544" text-anchor="middle" font-size="144" font-weight="900" data-var-text="${vWipe}">&gt;230TR</text>
        <text x="415" y="642" text-anchor="middle" font-size="46" font-weight="900">MÁY XUẤT XƯỞNG</text>
        <rect x="98" y="698" width="634" height="86" rx="43" fill="#0F0F0F"/>
        <text x="415" y="754" text-anchor="middle" font-size="32" font-weight="800" fill="#EFE9D9">COUNTERPOINT RESEARCH</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s26-hdr', 0.25, { x: -30 }, { x: 0 }, 0.36);
  popIn('#s26-budget', 5.40, { scale: 0.85 }, { scale: 1 }, 0.40);
  popIn('#s26-wipe-card', 10.10, { scale: 0.9, x: 40 }, { scale: 1, x: 0 }, 0.45);
  tl.fromTo(q('#s26-piston'), { y: -120 }, { y: 0, duration: 0.50, ease: 'power4.in' }, 13.80);
  popIn('#s26-sparks', 14.30, { scale: 0.6 }, { scale: 1 }, 0.30);
  `;

  return wrapSceneHtml({ numStr: n, title: "Xóa sổ >230 triệu máy dưới 200 USD", dur, bodyHtml, scriptInner });
}

// --- Shot #27: Analog Pressure Gauge + Apple/Samsung 2027 ---
function buildScene27() {
  const n = "27";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 1.10, "pop");
  queueSfx(st, 6.20, "warn");

  const vDrop = regVar("s27_drop", "Cảnh 27 — Apple & Samsung", "-3% → -4%");
  const vMax = regVar("s27_max", "Cảnh 27 — Ngưỡng chịu đựng", "CHẠM NGƯỠNG CHỊU ĐỰNG");

  const bodyHtml = canvasShell(`
    <img id="s27-gauge" class="ill-img" src="../assets/illustrations/pressure_gauge.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:160px;top:92px;width:740px;height:748px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:6;">
      <text id="s27-lbl" x="530" y="936" text-anchor="middle" font-size="48" font-weight="900" fill="#B83B0B" data-var-text="${vMax}">CHẠM NGƯỠNG CHỊU ĐỰNG</text>
      <g transform="translate(1086,154)"><g id="s27-c1">
        <rect x="0" y="0" width="728" height="340" rx="52" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <text x="364" y="120" text-anchor="middle" font-size="46" font-weight="900">APPLE &amp; SAMSUNG</text>
        <text x="364" y="242" text-anchor="middle" font-size="86" font-weight="900" data-var-text="${vDrop}">-3% → -4%</text>
      </g></g>
      <g transform="translate(1086,564)"><g id="s27-c2">
        <rect x="0" y="0" width="728" height="312" rx="52" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="364" y="132" text-anchor="middle" font-size="64" font-weight="900">NĂM 2027</text>
        <text x="364" y="224" text-anchor="middle" font-size="38" font-weight="800" fill="#B83B0B">Khó quay đầu giảm sớm</text>
      </g></g>
    </svg>
  `);

  const scriptInner = `
  popIn('#s27-gauge', 0.25, { scale: 0.72 }, { scale: 1 }, 0.50);
  popIn('#s27-c1', 1.00, { x: 30 }, { x: 0 }, 0.40);
  popIn('#s27-c2', 3.40, { x: 30 }, { x: 0 }, 0.40);
  popIn('#s27-lbl', 5.80, { scale: 0.85, y: 20 }, { scale: 1, y: 0 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: "Ngưỡng chịu đựng giá 2027", dur, bodyHtml, scriptInner });
}

// --- Shot #30: Closing Plate #136636 + Poll + Seal ---
function buildScene30() {
  const n = "30";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 10.60, "pop");
  queueSfx(st, 11.40, "pop");
  queueSfx(st, 13.80, "ping");
  queueSfx(st, 17.50, "notify");
  queueSfx(st, 20.88, "ding");

  const vAsk = regVar("s30_ask", "Cảnh 30 — Câu hỏi", "MỨC GIÁ TỐI ĐA BẠN SẴN SÀNG CHI?");
  const vSeal = regVar("s30_seal", "Cảnh 30 — Tạm biệt", "HẸN GẶP LẠI LẦN SAU!");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;">
      <text id="s30-ask" x="960" y="132" text-anchor="middle" font-size="56" font-weight="900" fill="#EFE9D9" data-var-text="${vAsk}">MỨC GIÁ TỐI ĐA BẠN SẴN SÀNG CHI?</text>
      <g transform="translate(126,204)"><g id="s30-p1">
        <rect x="0" y="0" width="504" height="472" rx="48" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="7"/>
        <text x="252" y="346" text-anchor="middle" font-size="64" font-weight="900">10 TRIỆU</text>
        <text x="252" y="410" text-anchor="middle" font-size="32" font-weight="800">Thực dụng tiết kiệm</text>
      </g></g>
      <g transform="translate(708,204)"><g id="s30-p2">
        <rect x="0" y="0" width="504" height="472" rx="48" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
        <text x="252" y="346" text-anchor="middle" font-size="64" font-weight="900">20 TRIỆU</text>
        <text x="252" y="410" text-anchor="middle" font-size="32" font-weight="800">Flagship cũ / Likenew</text>
      </g></g>
      <g transform="translate(1290,204)"><g id="s30-p3">
        <rect x="14" y="14" width="504" height="472" rx="48" fill="#E85A1F"/>
        <rect x="0" y="0" width="504" height="472" rx="48" fill="#F06CA8" stroke="#0F0F0F" stroke-width="7"/>
        <g transform="translate(114,24) scale(3.15)">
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
        <text x="252" y="346" text-anchor="middle" font-size="60" font-weight="900">40–50 TRIỆU</text>
        <text x="252" y="410" text-anchor="middle" font-size="32" font-weight="800">18 Pro Max • iPhone Duo</text>
      </g></g>
      <g transform="translate(126,752)"><g id="s30-cmt">
        <rect x="0" y="0" width="796" height="230" rx="44" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="6"/>
        <text x="398" y="104" text-anchor="middle" font-size="40" font-weight="900" fill="#F5C518">BÌNH LUẬN BÊN DƯỚI NHÉ!</text>
        <text x="398" y="174" text-anchor="middle" font-size="32" font-weight="700" fill="#EFE9D9">Cảm ơn đã xem &amp; đăng ký kênh</text>
      </g></g>
      <g transform="translate(1054,752)"><g id="s30-seal">
        <rect x="0" y="0" width="736" height="208" rx="44" fill="#E85A1F" stroke="#EFE9D9" stroke-width="7"/>
        <text x="368" y="124" text-anchor="middle" font-size="48" font-weight="900" fill="#EFE9D9" data-var-text="${vSeal}">HẸN GẶP LẠI LẦN SAU!</text>
      </g></g>
    </svg>
    <img id="s30-pig" class="ill-img" src="../assets/illustrations/piggy_bank_phone.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:252px;top:242px;width:252px;height:222px;"/>
    <img id="s30-sh" class="ill-img" src="../assets/illustrations/new_flagship_shield.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion style="left:856px;top:228px;width:208px;height:252px;"/>
  `, "cm-outro");

  const scriptInner = `
  tl.set(q('#s30-seal'), { rotation: -4 }, 0);
  popIn('#s30-ask', 5.80, { y: -20 }, { y: 0 }, 0.40);
  popIn('#s30-p1', 10.60, { scale: 0.85, y: 24 }, { scale: 1, y: 0 }, 0.36);
  popIn('#s30-pig', 10.60, { scale: 0.6 }, { scale: 1 }, 0.42);
  popIn('#s30-p2', 11.40, { scale: 0.85, y: 24 }, { scale: 1, y: 0 }, 0.36);
  popIn('#s30-sh', 11.40, { scale: 0.6 }, { scale: 1 }, 0.42);
  popIn('#s30-p3', 13.80, { scale: 0.85, y: 24 }, { scale: 1, y: 0 }, 0.42);
  popIn('#s30-cmt', 17.40, { y: 30 }, { y: 0 }, 0.40);
  popIn('#s30-seal', 20.88, { scale: 1.25 }, { scale: 1, rotation: -4 }, 0.45, 'back.out(1.6)');
  `;

  return wrapSceneHtml({ numStr: n, title: "Khảo sát & Cảm ơn kết video", dur, bodyHtml, scriptInner });
}

// Build all 30 scenes
const SCENE_OUTS = new Map();
for (const cfg of HERO_BROLL_CONFIGS) {
  SCENE_OUTS.set(cfg.shot, buildBrollHeroScene(cfg));
}
SCENE_OUTS.set("24", buildScene24());
SCENE_OUTS.set("02", buildScene02());
SCENE_OUTS.set("03", buildScene03());
SCENE_OUTS.set("04", buildScene04());
SCENE_OUTS.set("05", buildScene05());
SCENE_OUTS.set("09", buildScene09());
SCENE_OUTS.set("12", buildScene12());
SCENE_OUTS.set("15", buildScene15());
SCENE_OUTS.set("17", buildScene17());
SCENE_OUTS.set("18", buildScene18());
SCENE_OUTS.set("19", buildScene19());
SCENE_OUTS.set("22", buildScene22());
SCENE_OUTS.set("25", buildScene25());
SCENE_OUTS.set("26", buildScene26());
SCENE_OUTS.set("27", buildScene27());
SCENE_OUTS.set("30", buildScene30());

if (SCENE_OUTS.size !== 30) {
  throw new Error(`Expected 30 scenes, got ${SCENE_OUTS.size}`);
}

const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
let brollRefsVerified = 0;

for (let i = 1; i <= 30; i++) {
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
  const n = String(sh.num).padStart(2, "0");
  const dur = (sh.vout - sh.vin).toFixed(3);
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="Cảnh ${n} (${sh.metaphor})" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${dur}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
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
<title>Vì Sao Điện Thoại Ngày Càng Đắt? (1920x1080 @ 60fps)</title>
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
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voice Gốc Master" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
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

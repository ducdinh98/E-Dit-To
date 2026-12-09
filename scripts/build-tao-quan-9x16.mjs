import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/tao-quan-9x16");
const COMP_DIR = path.join(ROOT, "compositions");
const ASSETS_DIR = path.join(ROOT, "assets");
const BROLL_DIR = path.join(ASSETS_DIR, "broll");
const ART_DIR = path.join(ASSETS_DIR, "articles");
const ILL_DIR = path.join(ASSETS_DIR, "illustrations");
const SFX_DIR = path.join(ASSETS_DIR, "sfx");
const VOICE_9X16 = path.join(ASSETS_DIR, "voice-master-9x16.wav");
const SUBS_JSON = path.join(ROOT, "subtitles.json");
const HL_JSON = path.join(ART_DIR, "highlights.json");
const FONT_CSS_PATH = path.join(ASSETS_DIR, "fonts/fonts-root.css");

for (const reqFile of [VOICE_9X16, SUBS_JSON, HL_JSON, FONT_CSS_PATH]) {
  if (!fs.existsSync(reqFile)) throw new Error(`Missing required 9:16 asset: ${reqFile}`);
}

fs.mkdirSync(COMP_DIR, { recursive: true });

const HL_DATA = JSON.parse(fs.readFileSync(HL_JSON, "utf-8"));
const SUBS_DATA = JSON.parse(fs.readFileSync(SUBS_JSON, "utf-8"));
const FONT_CSS_RAW = fs.readFileSync(FONT_CSS_PATH, "utf-8");
const ROOT_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('assets/fonts/");
const SUBCOMP_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('../assets/fonts/");

const TOTAL_DUR = 715.860;

const SFX_SPEC_MAP = {
  whoosh:  { file: "whoosh-short.wav", dur: 0.36, vol: 0.080, label: "Whoosh" },
  pop:     { file: "pop.wav",          dur: 0.24, vol: 0.145, label: "Pop" },
  click:   { file: "click-soft.wav",   dur: 0.20, vol: 0.150, label: "Click" },
  ping:    { file: "ping.wav",         dur: 0.45, vol: 0.180, label: "Ping" },
  chime:   { file: "chime.wav",        dur: 0.50, vol: 0.200, label: "Chime" },
  sparkle: { file: "sparkle.wav",      dur: 0.55, vol: 0.160, label: "Sparkle" },
  thump:   { file: "thump.wav",        dur: 0.24, vol: 0.075, label: "Thump" },
  warn:    { file: "error.wav",        dur: 0.36, vol: 0.140, label: "Warning" },
};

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
  if (start + spec.dur > TOTAL_DUR - 0.08) return;
  RAW_SFX_EVENTS.push({ start, dur: spec.dur, vol: spec.vol, file: spec.file, label: spec.label });
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const ICONS = {
  clock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  news:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="13" x2="17" y2="13"/></svg>`,
  alert: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 16H3z"/><line x1="12" y1="10" x2="12" y2="14"/><circle cx="12" cy="17" r="0.9" fill="currentColor"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
  chat:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12c0 4.4-4 8-9 8-1.4 0-2.7-.3-3.9-.8L3 20l1.1-3.9C3.4 14.9 3 13.5 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"/></svg>`,
  star:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 7.2L22 12l-7.4 2.8L12 22l-2.6-7.2L2 12l7.4-2.8z"/></svg>`,
  film:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="17" y2="20"/></svg>`,
  bolt:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  tv:    `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="3"/><polyline points="8 3 12 7 16 3"/></svg>`,
  users: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/></svg>`,
};

// Shots #01..#41 (Outro #42 trimmed for 9:16 -> 715.860s)
const SHOTS = [
  { num: 1,  vin: 0.000,   vout: 9.900,   title: "Cảnh 01: Báo Lao Động — Tết 2027 Không Có Táo Quân" },
  { num: 2,  vin: 9.900,   vout: 21.200,  title: "Cảnh 02: Tết Bính Ngọ 2026 Tạm Dừng" },
  { num: 3,  vin: 21.200,  vout: 27.000,  title: "Cảnh 03: Hàng Nghìn Bình Luận Tiếc Nuối" },
  { num: 4,  vin: 27.000,  vout: 46.220,  title: "Cảnh 04: Vì Sao Không Dừng Ở Đỉnh Cao?" },
  { num: 5,  vin: 46.220,  vout: 55.500,  title: "Cảnh 05: Tổng Hợp Đa Nguồn & Bình Luận Đính Chính" },
  { num: 6,  vin: 55.500,  vout: 74.300,  title: "Cảnh 06: Hoàng Kim 2009" },
  { num: 7,  vin: 74.300,  vout: 91.000,  title: "Cảnh 07: 2019 Sau 16 Năm & Làng Vũ Đại 2020" },
  { num: 8,  vin: 91.000,  vout: 108.000, title: "Cảnh 08: Giai Đoạn Cố Đấm Ăn Xôi 2022–2023" },
  { num: 9,  vin: 108.000, vout: 122.800, title: "Cảnh 09: Báo Dân Trí 2024" },
  { num: 10, vin: 122.800, vout: 134.200, title: "Cảnh 10: Tết 2025 Mời Lại Cựu Binh" },
  { num: 11, vin: 134.200, vout: 149.500, title: "Cảnh 11: Kenh14 Quảng Trường Mùa Xuân 2026" },
  { num: 12, vin: 149.500, vout: 176.400, title: "Cảnh 12: Vòng Xoáy 2003–2020" },
  { num: 13, vin: 176.400, vout: 202.000, title: "Cảnh 13: Hào Quang Sụt Giảm 2021–2024" },
  { num: 14, vin: 202.000, vout: 228.200, title: "Cảnh 14: 2025–2027 Đối Diện Cái Kết" },
  { num: 15, vin: 228.200, vout: 244.500, title: "Cảnh 15: 4 Nguyên Nhân Cấu Trúc Thời Đại" },
  { num: 16, vin: 244.500, vout: 272.200, title: "Cảnh 16: 2003–2013 Độc Quyền Dư Luận" },
  { num: 17, vin: 272.200, vout: 301.800, title: "Cảnh 17: Nồi Canh Hâm Lại" },
  { num: 18, vin: 301.800, vout: 315.800, title: "Cảnh 18: Vòng Kim Cô Quảng Cáo 1,29 Tỷ / Phút" },
  { num: 19, vin: 315.800, vout: 325.000, title: "Cảnh 19: VietNamNet 645,5 Triệu / 30s" },
  { num: 20, vin: 325.000, vout: 350.800, title: "Cảnh 20: Áp Lực Doanh Thu & Quảng Cáo Lộ Liễu" },
  { num: 21, vin: 350.800, vout: 377.600, title: "Cảnh 21: Tập Thể Độc Bản" },
  { num: 22, vin: 377.600, vout: 392.400, title: "Cảnh 22: Báo Lao Động Cục Trưởng Xuân Bắc" },
  { num: 23, vin: 392.400, vout: 399.600, title: "Cảnh 23: Nghệ Sĩ Tuổi Ngoài 60" },
  { num: 24, vin: 399.600, vout: 410.600, title: "Cảnh 24: Báo Lao Động Đỗ Thanh Hải & Khải Anh" },
  { num: 25, vin: 410.600, vout: 424.700, title: "Cảnh 25: Bài Toán Bất Công Cho Thế Hệ Trẻ" },
  { num: 26, vin: 424.700, vout: 460.000, title: "Cảnh 26: Nghịch Lý Sóng Quốc Gia" },
  { num: 27, vin: 460.000, vout: 475.800, title: "Cảnh 27: Không Đổ Lỗi Phiến Diện" },
  { num: 28, vin: 475.800, vout: 496.200, title: "Cảnh 28: Đỗ Thanh Hải Muốn Dừng Từ Mốc 10 Năm" },
  { num: 29, vin: 496.200, vout: 519.800, title: "Cảnh 29: Kenh14 Giáo Sư Xoay" },
  { num: 30, vin: 519.800, vout: 537.000, title: "Cảnh 30: Ký Ức Đêm Giao Thừa" },
  { num: 31, vin: 537.000, vout: 552.000, title: "Cảnh 31: Bẫy Tâm Lý Chung" },
  { num: 32, vin: 552.000, vout: 564.000, title: "Cảnh 32: Quy Luật Truyền Hình Toàn Cầu" },
  { num: 33, vin: 564.000, vout: 590.700, title: "Cảnh 33: Điểm Dừng Vàng #1 Năm 2019" },
  { num: 34, vin: 590.700, vout: 602.600, title: "Cảnh 34: Điểm Dừng Vàng #2 Gala 2023" },
  { num: 35, vin: 602.600, vout: 619.340, title: "Cảnh 35: Nếu Hạ Màn Đúng Đêm Giao Thừa 2023" },
  { num: 36, vin: 619.340, vout: 638.900, title: "Cảnh 36: Cái Giá Đắt Nhất Của Sự Chần Chừ" },
  { num: 37, vin: 638.900, vout: 652.600, title: "Cảnh 37: Quảng Trường Mùa Xuân Nửa Cũ Nửa Mới" },
  { num: 38, vin: 652.600, vout: 670.700, title: "Cảnh 38: Trân Trọng Hơn 20 Năm Cống Hiến" },
  { num: 39, vin: 670.700, vout: 689.500, title: "Cảnh 39: Thế Hệ Vàng Trọn Vẹn Sứ Mệnh" },
  { num: 40, vin: 689.500, vout: 702.800, title: "Cảnh 40: Khép Lại Để Mở Ra Tương Lai" },
  { num: 41, vin: 702.800, vout: 715.860, title: "Cảnh 41: Còn Bạn Chọn Cột Mốc Nào?" },
];

const SHOT_MAP = Object.fromEntries(
  SHOTS.map((s) => [String(s.num).padStart(2, "0"), { ...s, dur: Number((s.vout - s.vin).toFixed(3)) }])
);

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
  .cm-canvas.cm-dark { background: #0F0F0F; color: #EFE9D9; }
  .cm-grid-bg {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image: linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .cm-corner { position: absolute; width: 32px; height: 32px; border-color: #0F0F0F; border-style: solid; pointer-events: none; z-index: 6; }
  .cm-corner.tl { top: 192px; left: 36px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 192px; right: 36px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { top: 1265px; left: 36px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .cm-corner.br { top: 1265px; right: 36px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }

  .v-blur-bg { position: absolute; inset: 0; width: 1080px; height: 1920px; object-fit: cover; filter: blur(36px) brightness(0.42); transform: scale(1.12); pointer-events: none; z-index: 1; }
  .v-scrim { position: absolute; inset: 0; background: rgba(15,15,15,0.34); pointer-events: none; z-index: 2; }
  .v-big-win {
    position: absolute; left: 28px; top: 345px; width: 1024px; height: 576px;
    border-radius: 26px; border: 6px solid #0F0F0F; box-shadow: 10px 10px 0 #E85A1F;
    overflow: hidden; background: #0F0F0F; z-index: 4;
  }
  .v-big-win video { width: 100%; height: 100%; object-fit: cover; display: block; }

  .cm-hpill {
    display: inline-flex; align-items: center; gap: 11px; padding: 13px 22px;
    border-radius: 999px; border: 4px solid #0F0F0F; font-size: 24px; font-weight: 900;
    line-height: 1.18; box-shadow: 6px 6px 0 #0F0F0F; white-space: nowrap; max-width: 840px;
  }
  .cm-hpill.dark   { background: #0F0F0F; color: #EFE9D9; border-color: #EFE9D9; }
  .cm-hpill.green  { background: #136636; color: #EFE9D9; }
  .cm-hpill.pink   { background: #F06CA8; color: #0F0F0F; }
  .cm-hpill.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-hpill.orange { background: #B83B0B; color: #EFE9D9; }
  .cm-hpill.cream  { background: #EFE9D9; color: #0F0F0F; }

  .v-top-pill { position: absolute; left: 48px; top: 238px; z-index: 9; }
  .v-bot-stack { position: absolute; left: 48px; top: 960px; max-width: 840px; display: flex; flex-direction: column; align-items: flex-start; gap: 14px; z-index: 9; }
  .v-pill-flow {
    position: absolute; left: 48px; top: 1048px; width: 860px;
    display: flex; flex-wrap: wrap; gap: 14px; align-items: flex-start; z-index: 9;
  }

  .stage-shadow { position: absolute; border-radius: 999px; background: rgba(15,15,15,0.16); pointer-events: none; z-index: 2; }
  .ill-img { position: absolute; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(8px 10px 0 rgba(15,15,15,0.18)); z-index: 5; }
  .cm-card { position: absolute; background: #FFFFFF; border: 5px solid #0F0F0F; border-radius: 22px; box-shadow: 8px 8px 0 #0F0F0F; z-index: 6; }
  .cm-card.featured { box-shadow: 10px 10px 0 #E85A1F; }

  .ev-card-9x16 {
    position: absolute; left: 28px; top: 315px; width: 1024px;
    background: #FFFFFF; border: 5px solid #0F0F0F; border-radius: 24px;
    box-shadow: 10px 10px 0 #E85A1F; padding: 24px 24px 20px;
    display: flex; flex-direction: column; align-items: center; gap: 18px; z-index: 5;
  }
  .press-stage { position: relative; border-radius: 14px; overflow: hidden; border: 2px solid rgba(15,15,15,0.14); background: #FFFFFF; flex-shrink: 0; }
  .press-stage img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; display: block; }
  .press-stage img.hl-overlay { z-index: 2; pointer-events: none; }
  .ev-footer {
    width: 100%; background: #F5C518; border: 4px solid #0F0F0F; border-radius: 16px;
    padding: 15px 20px; text-align: center; font-size: 25px; font-weight: 900; color: #0F0F0F; line-height: 1.24;
  }

  .fm-title-wrap {
    position: absolute; left: 36px; right: 36px; top: 212px; display: flex; justify-content: center;
    pointer-events: none; z-index: 9;
  }
  .fm-title-banner {
    display: inline-flex; align-items: center; justify-content: center; text-align: center;
    background: #0F0F0F; color: #F5C518; border: 4px solid #0F0F0F; border-radius: 26px;
    padding: 15px 30px; font-size: 31px; font-weight: 900; line-height: 1.2;
    box-shadow: 7px 7px 0 #E85A1F; max-width: 960px;
  }
  .wax-stamp {
    position: absolute; padding: 14px 28px; border-radius: 16px;
    background: #F5C518; color: #0F0F0F; border: 5px solid #0F0F0F;
    font-size: 26px; font-weight: 900; box-shadow: 6px 6px 0 #E85A1F; z-index: 10;
  }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
`;

function wrapSceneHtml({ numStr, title, dur, bodyHtml, scriptInner = "", isDark = false }) {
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
</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1080" data-height="1920" data-fps="60" data-duration="${dur.toFixed(3)}">
  <div class="cm-canvas ${isDark ? "cm-dark" : ""}" data-layout-allow-overlap data-layout-allow-occlusion>
    ${isDark ? "" : '<div class="cm-grid-bg" data-layout-allow-overlap></div><div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div><div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>'}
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

  const popIn = (sel, t, fromVars = { y: 18, scale: 0.92 }, toVars = { y: 0, scale: 1 }, d = 0.36, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const st = Math.max(0, Math.min(dur - d - 0.05, t));
    if (st <= 0.18) tl.fromTo(el, fromVars, { ...toVars, duration: d, ease }, st);
    else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: d, ease, immediateRender: false }, st);
    }
  };

  const drawPath = (sel, t, d = 0.78, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 600;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: d, ease }, Math.max(0, t));
  };

  const livingIdle = (sel, shadowSel = null, startT = 0.35, dy = -10, rot = 1.0, period = 3.6) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    const sh = shadowSel ? q(shadowSel) : null;
    if (!el) return;
    const rem = dur - startT - 0.30;
    if (rem < 2.2) return;
    const cycles = Math.max(1, Math.floor(rem / period));
    const half = period / 2;
    for (let i = 0; i < cycles; i++) {
      const bt = startT + i * period;
      tl.to(el, { y: dy, rotation: (i % 2 === 0 ? rot : -rot * 0.7), duration: half, ease: 'sine.inOut' }, bt);
      tl.to(el, { y: 0, rotation: 0, duration: half, ease: 'sine.inOut' }, bt + half);
      if (sh) {
        tl.to(sh, { scaleX: 0.93, opacity: 0.78, duration: half, ease: 'sine.inOut' }, bt);
        tl.to(sh, { scaleX: 1, opacity: 1, duration: half, ease: 'sine.inOut' }, bt + half);
      }
    }
  };

  ${scriptInner}
  tl.set(scope, { opacity: 1 }, dur);
  window.__timelines["scene-${numStr}"] = tl;
})();
</script>
</template>
</body>
</html>`;
}

// BUILDER 1: 9:16 B-Roll Hero
function buildBrollScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.04, "whoosh");

  let topHtml = "";
  let topJs = "";
  if (cfg.top) {
    const v = regVar(`v${n}_top`, `Cảnh ${n} — Nhãn trên`, cfg.top.text);
    const tLoc = Math.max(0.15, cfg.top.vTime - st);
    queueSfx(st, tLoc, cfg.top.sfx || "pop");
    topHtml = `<div class="cm-hpill v-top-pill ${cfg.top.cls}" id="v${n}-top" data-layout-allow-overlap data-layout-allow-occlusion>${cfg.top.icon || ""}<span data-var-text="${v}">${esc(cfg.top.text)}</span></div>`;
    topJs = `popIn('#v${n}-top', ${tLoc.toFixed(2)}, { y: -14, scale: 0.93 }, { y: 0, scale: 1 }, 0.36);`;
  }

  let botHtml = "";
  let botJs = "";
  if (cfg.bot && cfg.bot.length > 0) {
    botHtml = `<div class="v-bot-stack" data-layout-allow-overlap data-layout-allow-occlusion>` +
      cfg.bot.map((p, idx) => {
        const v = regVar(`v${n}_bot${idx}`, `Cảnh ${n} — Nhãn dưới ${idx + 1}`, p.text);
        const tLoc = Math.max(0.25, p.vTime - st);
        queueSfx(st, tLoc, p.sfx || "ping");
        return `<div class="cm-hpill ${p.cls}" id="v${n}-bot-${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${p.icon || ""}<span data-var-text="${v}">${esc(p.text)}</span></div>`;
      }).join("") + `</div>`;
    botJs = cfg.bot.map((p, idx) => {
      const tLoc = Math.max(0.25, p.vTime - st);
      return `popIn('#v${n}-bot-${idx}', ${tLoc.toFixed(2)}, { x: -20, scale: 0.93 }, { x: 0, scale: 1 }, 0.36);`;
    }).join("\n  ");
  }

  const bodyHtml = `
    <img class="v-blur-bg" src="../assets/broll-stills/shot-${n}.jpg" alt="" data-layout-allow-overlap data-layout-allow-overflow/>
    <div class="v-scrim" data-layout-allow-overlap></div>
    <div class="v-big-win" id="v${n}-win" data-layout-allow-overlap>
      <video id="vid_v_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    ${topHtml}
    ${botHtml}
  `;

  const scriptInner = `
    tl.fromTo(q('#v${n}-win'), { scale: 0.96 }, { scale: 1, duration: 0.40, ease: 'power3.out' }, 0);
    ${topJs}
    ${botJs}
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner, isDark: true });
}

// BUILDER 2: 9:16 Press Article (static blur bg + white card + pre-baked PIL highlight)
function buildPressScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  const info = HL_DATA[`shot${n}`];
  if (!info) throw new Error(`Missing highlights.json for shot${n}`);

  const scale = Math.min(966 / info.width, 620 / info.height);
  const stageW = Math.round(info.width * scale);
  const stageH = Math.round(info.height * scale);

  const bVar = regVar(`v${n}_badge`, `Cảnh ${n} — Nguồn báo`, cfg.badge);
  const fVar = regVar(`v${n}_foot`, `Cảnh ${n} — Tóm tắt`, cfg.footer);
  queueSfx(st, 0.04, "whoosh");
  queueSfx(st, Math.max(0.25, cfg.footVTime - st), "ping");

  const hlImgsHtml = info.hlFiles.map((hf, i) =>
    `<img id="v${n}-hl-${i}" class="hl-overlay" src="../assets/articles/${hf}" alt="" data-layout-allow-overlap data-layout-allow-occlusion/>`
  ).join("");

  const hlOrder = cfg.hlOrder || info.hlFiles.map((_, i) => ({ idx: i, vTime: st + 3.0 + i * 0.65 }));
  const hlJs = hlOrder.map((item) => {
    const r = info.rects[item.idx];
    const startR = Math.min(100, 100 - r.left + 0.5).toFixed(2);
    const endR = Math.max(0, 100 - (r.left + r.width) - 1.0).toFixed(2);
    const tLoc = Math.max(0.45, Math.min(dur - 0.85, item.vTime - st));
    queueSfx(st, tLoc, "sparkle");
    return `
      tl.set(q('#v${n}-hl-${item.idx}'), { clipPath: 'inset(0 ${startR}% 0 0)' }, 0);
      tl.to(q('#v${n}-hl-${item.idx}'), { clipPath: 'inset(0 ${endR}% 0 0)', duration: 0.65, ease: 'power2.out' }, ${tLoc.toFixed(2)});
    `;
  }).join("\n");

  const tFoot = Math.max(0.50, Math.min(dur - 0.60, cfg.footVTime - st));

  const bodyHtml = `
    <img class="v-blur-bg" src="../assets/articles/shot${n}-bg-blur.jpg" alt="" data-layout-allow-overlap data-layout-allow-overflow/>
    <div class="v-scrim" data-layout-allow-overlap></div>
    <div id="v${n}-badge" class="cm-hpill ${cfg.badgeCls}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:40px;top:222px;z-index:12;">
      ${ICONS.news}<span data-var-text="${bVar}">${esc(cfg.badge)}</span>
    </div>
    <div id="v${n}-card" class="ev-card-9x16" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="press-stage" data-layout-allow-overlap style="width:${stageW}px;height:${stageH}px;">
        <img src="../assets/articles/${info.filename}" alt="${esc(cfg.badge)}" data-layout-allow-overlap/>
        ${hlImgsHtml}
      </div>
      <div id="v${n}-foot" class="ev-footer" data-layout-allow-overlap data-layout-allow-occlusion><span data-var-text="${fVar}">${esc(cfg.footer)}</span></div>
    </div>
  `;

  const scriptInner = `
    tl.fromTo(q('#v${n}-card'), { scale: 0.96, y: 18 }, { scale: 1, y: 0, duration: 0.42, ease: 'power3.out' }, 0);
    popIn('#v${n}-badge', 0.20, { y: -12, scale: 0.93 }, { y: 0, scale: 1 }, 0.34);
    ${hlJs}
    popIn('#v${n}-foot', ${tFoot.toFixed(2)}, { y: 16, scale: 0.96 }, { y: 0, scale: 1 }, 0.36);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner, isDark: true });
}

// BUILDER 3: 9:16 Tier-2 Full Motion 2.5D (Safely bounded above TikTok caption zone bottom:425px)
function renderHero25d9x16({ shot, banner, imgFile, pills = [], svgLayer = "", extraHtml = "", extraJs = "", customImgCss = "" }) {
  const sh = SHOT_MAP[shot];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.05, "whoosh");
  const hdrVar = regVar(`v${shot}_hdr`, `Cảnh ${shot} — Tiêu đề`, banner);

  const pillsHtml = pills.map((p, idx) => {
    const pVar = regVar(`v${shot}_p${idx}`, `Cảnh ${shot} — Nhãn ${idx + 1}`, p.text);
    const tLoc = Math.max(0.25, p.vTime - st);
    queueSfx(st, tLoc, p.sfx || "pop");
    return `<div class="cm-hpill ${p.cls}" id="v${shot}-p-${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
  }).join("\n");

  const pillsJs = pills.map((p, idx) => {
    const tLoc = Math.max(0.25, p.vTime - st);
    return `popIn('#v${shot}-p-${idx}', ${tLoc.toFixed(2)}, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.36);`;
  }).join("\n  ");

  const imgStyle = customImgCss || "left:150px;top:338px;width:780px;height:660px;";

  const bodyHtml = `
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
      <circle cx="540" cy="675" r="340" fill="#F5C518" opacity="0.10"/>
      ${svgLayer}
    </svg>
    <div class="stage-shadow" id="v${shot}-sh" data-layout-allow-overlap style="left:210px;top:965px;width:660px;height:64px;"></div>
    <img class="ill-img" id="v${shot}-ill" src="../assets/illustrations/${imgFile}" alt="${esc(banner)}" data-layout-allow-overlap data-layout-allow-occlusion style="${imgStyle}"/>
    ${extraHtml}
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="v${shot}-hdr" data-layout-allow-overlap><span data-var-text="${hdrVar}">${esc(banner)}</span></div></div>
    <div class="v-pill-flow" data-layout-allow-overlap data-layout-allow-occlusion>${pillsHtml}</div>
  `;

  const scriptInner = `
    popIn('#v${shot}-hdr', 0.14, { y: -18, scale: 0.94 }, { y: 0, scale: 1 }, 0.38);
    tl.fromTo(q('#v${shot}-ill'), { y: 30, scale: 0.89, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.52, ease: 'back.out(1.3)' }, 0.16);
    tl.fromTo(q('#v${shot}-sh'), { scaleX: 0.65, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.48 }, 0.18);
    livingIdle('#v${shot}-ill', '#v${shot}-sh', 0.85, -10, 1.0, 3.6);
    ${pillsJs}
    ${extraJs}
  `;

  return wrapSceneHtml({ numStr: shot, title: sh.title, dur, bodyHtml, scriptInner });
}

const SCENES = {};

// 7 Press Scenes
SCENES["01"] = buildPressScene({ shot: "01", badge: "BÁO LAO ĐỘNG • 12/2026", badgeCls: "orange", footer: "NSƯT CHÍ TRUNG: TẾT 2027 KHÔNG CÓ TÁO QUÂN", footVTime: 1.80, hlOrder: [{ idx: 0, vTime: 5.50 }, { idx: 1, vTime: 6.10 }] });
SCENES["09"] = buildPressScene({ shot: "09", badge: "BÁO DÂN TRÍ • 02/2024", badgeCls: "pink", footer: "TẾT 2024: THAY MÁU DÀN TÁO • CHỈ GIỮ QUỐC KHÁNH", footVTime: 110.50, hlOrder: [{ idx: 0, vTime: 117.50 }, { idx: 1, vTime: 118.20 }] });
SCENES["11"] = buildPressScene({ shot: "11", badge: "KENH14 • 02/2026", badgeCls: "orange", footer: "TẾT 2026: QUẢNG TRƯỜNG MÙA XUÂN THAY THẾ", footVTime: 138.00, hlOrder: [{ idx: 0, vTime: 145.80 }, { idx: 1, vTime: 146.50 }] });
SCENES["19"] = buildPressScene({ shot: "19", badge: "VIETNAMNET • 2025", badgeCls: "yellow", footer: "645,5 TRIỆU / 30 GIÂY ≈ 1,3 TỶ ĐỒNG / PHÚT", footVTime: 318.80, hlOrder: [{ idx: 1, vTime: 320.20 }, { idx: 0, vTime: 321.90 }] });
SCENES["22"] = buildPressScene({ shot: "22", badge: "BÁO LAO ĐỘNG • 01/2025", badgeCls: "green", footer: "2021: CÔNG LÝ NGHỈ • 10/2024: XUÂN BẮC LÀM CỤC TRƯỞNG", footVTime: 380.20, hlOrder: [{ idx: 0, vTime: 386.20 }, { idx: 1, vTime: 387.00 }] });
SCENES["24"] = buildPressScene({ shot: "24", badge: "BÁO LAO ĐỘNG • 10/2026", badgeCls: "orange", footer: "KHẢI ANH (05/2025) & ĐỖ THANH HẢI (01/10/2026) RỜI VTV", footVTime: 404.20, hlOrder: [{ idx: 0, vTime: 403.60 }, { idx: 1, vTime: 404.20 }] });
SCENES["29"] = buildPressScene({ shot: "29", badge: "KENH14 • 11/2019", badgeCls: "yellow", footer: "ĐINH TIẾN DŨNG (12 NĂM BIÊN KỊCH): 02H SÁNG GỌI SỬA THOẠI", footVTime: 508.50, hlOrder: [{ idx: 0, vTime: 503.00 }, { idx: 1, vTime: 503.70 }] });

// 17 B-Roll Scenes
SCENES["02"] = buildBrollScene({ shot: "02", top: { text: "TẾT BÍNH NGỌ 2026: TẠM DỪNG", cls: "dark", icon: ICONS.clock, vTime: 11.20 }, bot: [{ text: "KHẢI ANH & ĐỖ THANH HẢI RỜI VTV", cls: "yellow", icon: ICONS.users, vTime: 15.60 }] });
SCENES["03"] = buildBrollScene({ shot: "03", bot: [{ text: "HÀNG NGHÌN BÌNH LUẬN TIẾC NUỐI", cls: "pink", icon: ICONS.chat, vTime: 22.50 }] });
SCENES["06"] = buildBrollScene({ shot: "06", top: { text: "2009 • LỤT TỪ NGÃ TƯ ĐƯỜNG PHỐ", cls: "yellow", icon: ICONS.star, vTime: 59.20 }, bot: [{ text: "VÒNG LUẨN QUẨN 7 NĂM", cls: "orange", icon: ICONS.clock, vTime: 71.80 }] });
SCENES["07"] = buildBrollScene({ shot: "07", top: { text: "2019: SAU 16 NĂM PHÁT SÓNG", cls: "dark", icon: ICONS.clock, vTime: 75.60 }, bot: [{ text: "2020: LÀNG VŨ ĐẠI • 2021 TRỞ LẠI", cls: "pink", icon: ICONS.tv, vTime: 80.50 }] });
SCENES["08"] = buildBrollScene({ shot: "08", top: { text: "2022: VẮNG XUÂN BẮC & CÔNG LÝ", cls: "orange", icon: ICONS.alert, vTime: 96.20 }, bot: [{ text: "2023: CỘT MỐC 20 NĂM • DÀI LÊ THÊ", cls: "yellow", icon: ICONS.film, vTime: 102.80 }] });
SCENES["10"] = buildBrollScene({ shot: "10", top: { text: "2025: MỜI LẠI DÀN CỰU BINH", cls: "green", icon: ICONS.users, vTime: 125.50 }, bot: [{ text: "VẪN KHUYẾT NAM TÀO – BẮC ĐẨU", cls: "dark", icon: ICONS.alert, vTime: 131.50 }] });
SCENES["16"] = buildBrollScene({ shot: "16", top: { text: "2003–2013: CHƯA CÓ TIKTOK", cls: "yellow", icon: ICONS.clock, vTime: 249.00 }, bot: [{ text: "TỔNG KẾT DƯ LUẬN ĐỘC NHẤT", cls: "green", icon: ICONS.star, vTime: 268.60 }] });
SCENES["20"] = buildBrollScene({ shot: "20", top: { text: "HÀNG CHỤC TỶ ĐỒNG / TỐI", cls: "yellow", icon: ICONS.bolt, vTime: 330.00 }, bot: [{ text: "LỒNG GHÉP QUẢNG CÁO LỘ LIỄU", cls: "orange", icon: ICONS.alert, vTime: 346.50 }] });
SCENES["21"] = buildBrollScene({ shot: "21", top: { text: "TẬP THỂ ĐỘC BẢN > 20 NĂM", cls: "green", icon: ICONS.users, vTime: 360.80 }, bot: [{ text: "QUỐC KHÁNH • XUÂN BẮC • CÔNG LÝ", cls: "yellow", icon: ICONS.star, vTime: 367.20 }, { text: "CHÍ TRUNG • TỰ LONG • QUANG THẮNG • VÂN DUNG", cls: "pink", icon: ICONS.star, vTime: 374.10 }] });
SCENES["23"] = buildBrollScene({ shot: "23", bot: [{ text: "TUỔI NGOÀI 60 • TẬP KỊCH THÂU ĐÊM", cls: "dark", icon: ICONS.clock, vTime: 394.00 }] });
SCENES["25"] = buildBrollScene({ shot: "25", top: { text: "GIỐNG CŨ → \"BẢN SAO LỖI\"", cls: "pink", icon: ICONS.cross, vTime: 419.80 }, bot: [{ text: "KHÁC ĐI → \"MẤT CHẤT\"", cls: "orange", icon: ICONS.alert, vTime: 422.30 }] });
SCENES["27"] = buildBrollScene({ shot: "27", top: { text: "KHÔNG ĐỔ LỖI PHIẾN DIỆN", cls: "green", icon: ICONS.check, vTime: 462.70 }, bot: [{ text: "CÁI GIÁ TƯỢNG ĐÀI QUÁ LÂU", cls: "yellow", icon: ICONS.clock, vTime: 472.50 }] });
SCENES["33"] = buildBrollScene({ shot: "33", top: { text: "ĐIỂM DỪNG VÀNG #1: NĂM 2019", cls: "yellow", icon: ICONS.star, vTime: 571.50 }, bot: [{ text: "SAU 16 NĂM • VẸN NGUYÊN RỰC RỠ", cls: "green", icon: ICONS.check, vTime: 587.80 }] });
SCENES["34"] = buildBrollScene({ shot: "34", top: { text: "ĐIỂM DỪNG VÀNG #2: GALA 20 NĂM (2023)", cls: "pink", icon: ICONS.star, vTime: 591.50 }, bot: [{ text: "NSND CÔNG LÝ & ĐỒNG NGHIỆP", cls: "yellow", icon: ICONS.users, vTime: 596.00 }] });
SCENES["37"] = buildBrollScene({ shot: "37", top: { text: "QUẢNG TRƯỜNG MÙA XUÂN 2026", cls: "orange", icon: ICONS.tv, vTime: 641.20 }, bot: [{ text: "NỬA CŨ NỬA MỚI", cls: "dark", icon: ICONS.alert, vTime: 649.80 }] });
SCENES["38"] = buildBrollScene({ shot: "38", top: { text: "TRÂN TRỌNG > 20 NĂM CỐNG HIẾN", cls: "green", icon: ICONS.star, vTime: 660.20 }, bot: [{ text: "KÝ ỨC ĐÊM 30 TẾT", cls: "yellow", icon: ICONS.users, vTime: 666.50 }] });
SCENES["39"] = buildBrollScene({ shot: "39", top: { text: "CÚI CHÀO TRONG TIẾNG VỖ TAY", cls: "yellow", icon: ICONS.star, vTime: 678.00 }, bot: [{ text: "TRỌN VẸN SỨ MỆNH LỊCH SỬ", cls: "green", icon: ICONS.check, vTime: 685.60 }] });

// 17 Tier-2 Full Motion 2.5D Scenes (No #42 Outro)
SCENES["04"] = renderHero25d9x16({
  shot: "04", banner: "VÌ SAO KHÔNG DỪNG Ở ĐỈNH CAO?", imgFile: "shot04_domino_stage_collapse.png",
  pills: [
    { text: "ĐỈNH CAO", cls: "green", icon: ICONS.star, vTime: 35.20, sfx: "chime" },
    { text: "CHẮP VÁ • TRANH CÃI • KIỆT SỨC", cls: "orange", icon: ICONS.alert, vTime: 39.20, sfx: "thump" },
  ],
});

SCENES["05"] = renderHero25d9x16({
  shot: "05", banner: "TỔNG HỢP TỪ NHIỀU NGUỒN", imgFile: "shot05_editorial_sources_desk.png",
  pills: [{ text: "MỜI COMMENT ĐÍNH CHÍNH", cls: "green", icon: ICONS.chat, vTime: 51.20, sfx: "ping" }],
  svgLayer: `<path id="v05-a1" d="M 140 620 Q 300 440 420 510" fill="none" stroke="#136636" stroke-width="6" stroke-dasharray="14 10"/>`,
  extraJs: `drawPath('#v05-a1', 0.90, 0.90);`,
});

SCENES["12"] = renderHero25d9x16({
  shot: "12", banner: "VÒNG XOÁY: 2003 – 2020", imgFile: "shot12_golden_stage_pause_gate.png",
  pills: [
    { text: "2003 – 2016 • HOÀNG KIM", cls: "yellow", icon: ICONS.star, vTime: 153.50, sfx: "chime" },
    { text: "2020 • TẠM DỪNG SAU 16 NĂM", cls: "pink", icon: ICONS.clock, vTime: 167.00, sfx: "ping" },
  ],
});

SCENES["13"] = renderHero25d9x16({
  shot: "13", banner: "HÀO QUANG SỤT GIẢM (2021–2024)", imgFile: "shot13_fading_applause_meter.png",
  pills: [
    { text: "2021–2023 • DÀI DÒNG", cls: "cream", icon: ICONS.clock, vTime: 180.00 },
    { text: "2024 • THAY MÁU BỊ CHÊ", cls: "orange", icon: ICONS.alert, vTime: 191.50, sfx: "warn" },
  ],
});

SCENES["14"] = renderHero25d9x16({
  shot: "14", banner: "2025 – 2027: ĐỐI DIỆN CÁI KẾT", imgFile: "shot14_final_clapper_broadcast.png",
  pills: [{ text: "2025 CỨU VÃN • 2026–2027 DỪNG", cls: "yellow", icon: ICONS.tv, vTime: 202.80 }],
  extraHtml: `<div id="v14-stamp" class="wax-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="right:175px;top:985px;">KHÉP LẠI?</div>`,
  extraJs: `
    tl.set(q('#v14-stamp'), { rotation: -6, autoAlpha: 0 }, 0);
    tl.fromTo(q('#v14-stamp'), { autoAlpha: 0, scale: 1.3 }, { autoAlpha: 1, scale: 1, duration: 0.40, ease: 'back.out(1.5)' }, 22.00);
  `,
});
queueSfx(SHOT_MAP["14"].vin, 22.00, "thump");

SCENES["15"] = renderHero25d9x16({
  shot: "15", banner: "4 NGUYÊN NHÂN CẤU TRÚC THỜI ĐẠI", imgFile: "retro_crt_tv_stage.png",
  customImgCss: "left:260px;top:410px;width:560px;height:480px;",
  pills: [
    { text: "1. MẠNG XÃ HỘI", cls: "yellow", vTime: 239.40 },
    { text: "2. QUẢNG CÁO", cls: "pink", vTime: 239.90 },
    { text: "3. NHÂN SỰ ĐỘC BẢN", cls: "green", vTime: 240.40 },
    { text: "4. SÓNG QUỐC GIA", cls: "orange", vTime: 240.90, sfx: "ping" },
  ],
  svgLayer: `
    <path id="v15-w1" d="M 540 650 L 180 1045" fill="none" stroke="#E85A1F" stroke-width="6" stroke-dasharray="14 10"/>
    <path id="v15-w2" d="M 540 650 L 650 1045" fill="none" stroke="#E85A1F" stroke-width="6" stroke-dasharray="14 10"/>
  `,
  extraJs: `drawPath('#v15-w1', 11.10, 0.55); drawPath('#v15-w2', 11.60, 0.55);`,
});

// #17 SVG Speed Chart above + Pot below
{
  const s17 = SHOT_MAP["17"];
  const n = "17";
  const st = s17.vin;
  const dur = s17.dur;
  const hdrVar = regVar("v17_hdr", "Cảnh 17 — Tiêu đề", "CHẬM NHỊP TRUYỀN HÌNH: NỒI CANH HÂM LẠI");
  const p1Var = regVar("v17_p1", "Cảnh 17 — Tốc độ MXH", "MXH: < 12 GIỜ");
  const p2Var = regVar("v17_p2", "Cảnh 17 — Giao thừa", "GIAO THỪA: 365 NGÀY");
  const p3Var = regVar("v17_p3", "Cảnh 17 — Kết luận", "TREND ĐÃ NGUỘI LẠNH");
  queueSfx(st, 0.05, "whoosh"); queueSfx(st, 3.90, "pop"); queueSfx(st, 15.10, "pop"); queueSfx(st, 22.30, "warn");

  const bodyHtml = `
    <svg viewBox="0 0 1080 1920" width="1080" height="1920" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
      <g stroke="#0F0F0F" stroke-width="6" stroke-linecap="round">
        <line x1="110" y1="670" x2="960" y2="670"/><line x1="110" y1="360" x2="110" y2="670"/>
      </g>
      <path id="v17-fast" d="M 125 645 Q 250 400 390 385 T 930 375" fill="none" stroke="#F06CA8" stroke-width="10" stroke-linecap="round"/>
      <path id="v17-slow" d="M 125 658 L 760 652 L 930 535" fill="none" stroke="#136636" stroke-width="8" stroke-dasharray="16 12" stroke-linecap="round"/>
    </svg>
    <div class="cm-hpill pink" id="v17-p1" data-layout-allow-overlap style="position:absolute;left:145px;top:375px;z-index:8;">${ICONS.bolt}<span data-var-text="${p1Var}">MXH: &lt; 12 GIỜ</span></div>
    <div class="cm-hpill cream" id="v17-p2" data-layout-allow-overlap style="position:absolute;left:145px;top:565px;z-index:8;">${ICONS.clock}<span data-var-text="${p2Var}">GIAO THỪA: 365 NGÀY</span></div>
    <div class="stage-shadow" id="v17-sh" data-layout-allow-overlap style="left:280px;top:1110px;width:520px;height:62px;"></div>
    <img class="ill-img" id="v17-ill" src="../assets/illustrations/reheated_soup_pot.png" alt="Nồi Canh Hâm Lại" data-layout-allow-overlap style="left:280px;top:695px;width:520px;height:460px;"/>
    <div class="cm-hpill orange" id="v17-p3" data-layout-allow-overlap style="position:absolute;left:48px;top:1165px;z-index:9;">${ICONS.alert}<span data-var-text="${p3Var}">TREND ĐÃ NGUỘI LẠNH</span></div>
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="v17-hdr"><span data-var-text="${hdrVar}">CHẬM NHỊP TRUYỀN HÌNH: NỒI CANH HÂM LẠI</span></div></div>
  `;
  const scriptInner = `
    popIn('#v17-hdr', 0.14, { y: -18 }, { y: 0 }, 0.38);
    drawPath('#v17-fast', 3.90, 1.25);
    popIn('#v17-p1', 3.90, { y: -12 }, { y: 0 }, 0.36);
    drawPath('#v17-slow', 15.10, 1.45);
    popIn('#v17-p2', 15.10, { y: 12 }, { y: 0 }, 0.36);
    livingIdle('#v17-ill', '#v17-sh', 0.80, -10, 1.0, 3.5);
    popIn('#v17-p3', 22.30, { y: 16 }, { y: 0 }, 0.36);
  `;
  SCENES[n] = wrapSceneHtml({ numStr: n, title: s17.title, dur, bodyHtml, scriptInner });
}

// #18 Piggy + Odometer
{
  const s18 = SHOT_MAP["18"];
  const n = "18";
  const st = s18.vin;
  const dur = s18.dur;
  const hdrVar = regVar("v18_hdr", "Cảnh 18 — Tiêu đề", "VÒNG KIM CÔ MANG TÊN QUẢNG CÁO");
  const c1Var = regVar("v18_c1", "Cảnh 18 — Thẻ vàng", "CON GÀ ĐẺ TRỨNG VÀNG");
  queueSfx(st, 0.05, "whoosh"); queueSfx(st, 4.50, "ping"); queueSfx(st, 9.70, "chime");

  const bodyHtml = `
    <div class="stage-shadow" id="v18-sh" data-layout-allow-overlap style="left:250px;top:815px;width:580px;height:66px;"></div>
    <img class="ill-img" id="v18-ill" src="../assets/illustrations/golden_piggy_ring.png" alt="Heo Vàng Quảng Cáo" data-layout-allow-overlap style="left:240px;top:330px;width:600px;height:520px;"/>
    <div id="v18-odo" class="cm-card" data-layout-allow-overlap style="left:56px;top:860px;width:850px;padding:28px 34px;background:#0F0F0F;color:#F5C518;">
      <div style="font-size:21px;font-weight:800;color:#EFE9D9;margin-bottom:8px;">DOANH THU QUẢNG CÁO / PHÚT</div>
      <div id="v18-odo-val" style="font-family:'JetBrains Mono',monospace;font-size:66px;font-weight:800;color:#F5C518;">0,00 TỶ / PHÚT</div>
    </div>
    <div id="v18-top" class="cm-card featured" data-layout-allow-overlap style="left:56px;top:1065px;width:850px;padding:26px 34px;background:#F5C518;">
      <div style="display:flex;align-items:center;gap:14px;font-size:32px;font-weight:900;color:#0F0F0F;">${ICONS.star}<span data-var-text="${c1Var}">CON GÀ ĐẺ TRỨNG VÀNG</span></div>
    </div>
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="v18-hdr"><span data-var-text="${hdrVar}">VÒNG KIM CÔ MANG TÊN QUẢNG CÁO</span></div></div>
  `;
  const scriptInner = `
    popIn('#v18-hdr', 0.14, { y: -18 }, { y: 0 }, 0.38);
    livingIdle('#v18-ill', '#v18-sh', 0.80, -12, 1.2, 3.4);
    popIn('#v18-odo', 4.30, { y: 18 }, { y: 0 }, 0.38);
    const ctr = { v: 0 };
    const odoEl = q('#v18-odo-val');
    tl.to(ctr, { v: 1.29, duration: 2.1, ease: 'power2.out', onUpdate: () => { if (odoEl) odoEl.textContent = ctr.v.toFixed(2).replace('.', ',') + ' TỶ / PHÚT'; } }, 4.65);
    popIn('#v18-top', 9.70, { y: 18 }, { y: 0 }, 0.38);
  `;
  SCENES[n] = wrapSceneHtml({ numStr: n, title: s18.title, dur, bodyHtml, scriptInner });
}

SCENES["26"] = renderHero25d9x16({
  shot: "26", banner: "NGHỊCH LÝ SÓNG QUỐC GIA", imgFile: "shot26_industrial_vise_script.png",
  pills: [
    { text: "ĐÒI GAI GÓC", cls: "orange", icon: ICONS.bolt, vTime: 431.00 },
    { text: "ĐÒI AN TOÀN", cls: "green", icon: ICONS.check, vTime: 437.50 },
    { text: "LƯNG CHỪNG • KHÓ GIỮ GEN Z", cls: "dark", icon: ICONS.alert, vTime: 455.00, sfx: "warn" },
  ],
});

SCENES["28"] = renderHero25d9x16({
  shot: "28", banner: "ĐỖ THANH HẢI: MUỐN DỪNG TỪ MỐC 10 NĂM", imgFile: "shot28_director_chair_stretched_reel.png",
  pills: [
    { text: "5 SỐ → 10 NĂM", cls: "green", icon: ICONS.film, vTime: 481.00 },
    { text: "ÁP LỰC HÀNG CHỤC TRIỆU KHÁN GIẢ", cls: "dark", icon: ICONS.users, vTime: 488.80, sfx: "ping" },
    { text: "KÉO THÊM +5 → +5 NĂM", cls: "pink", icon: ICONS.clock, vTime: 492.60 },
  ],
});

// #30 Quote Card top + Lamp below
{
  const s30 = SHOT_MAP["30"];
  const n = "30";
  const st = s30.vin;
  const dur = s30.dur;
  const qbVar = regVar("v30_qb", "Cảnh 30 — Tác giả", "PGS.TS NGUYỄN THỊ MINH THÁI • KARL MARX");
  const pVar = regVar("v30_p", "Cảnh 30 — Nhãn đèn ấm", "KÝ ỨC ĐÊM GIAO THỪA");
  queueSfx(st, 0.05, "whoosh"); queueSfx(st, 6.20, "sparkle"); queueSfx(st, 13.20, "chime");

  const bodyHtml = `
    <div id="v30-qcard" class="cm-card featured" data-layout-allow-overlap style="left:48px;top:220px;width:984px;padding:34px 38px;">
      <div style="font-size:21px;font-weight:900;color:#136636;margin-bottom:16px;" data-var-text="${qbVar}">PGS.TS NGUYỄN THỊ MINH THÁI • KARL MARX</div>
      <div style="font-size:36px;font-weight:900;line-height:1.38;color:#0F0F0F;">
        “Người ta chỉ có thể <span id="v30-qhl" style="background:linear-gradient(#F5C518,#F5C518) left center / 0% 100% no-repeat;padding:3px 8px;border-radius:8px;-webkit-box-decoration-break:clone;box-decoration-break:clone;">giã từ quá khứ một cách vui vẻ bằng tiếng cười</span>”
      </div>
    </div>
    <div class="stage-shadow" id="v30-sh" data-layout-allow-overlap style="left:240px;top:1110px;width:540px;height:64px;"></div>
    <img class="ill-img" id="v30-ill" src="../assets/illustrations/warm_tet_lamp.png" alt="Ngọn đèn ấm" data-layout-allow-overlap style="left:230px;top:635px;width:560px;height:500px;"/>
    <div class="cm-hpill green" id="v30-p" data-layout-allow-overlap style="position:absolute;left:48px;top:1165px;z-index:9;">${ICONS.star}<span data-var-text="${pVar}">KÝ ỨC ĐÊM GIAO THỪA</span></div>
  `;
  const scriptInner = `
    popIn('#v30-qcard', 0.22, { y: 18 }, { y: 0 }, 0.44);
    livingIdle('#v30-ill', '#v30-sh', 0.80, -10, 0.8, 3.8);
    tl.to(q('#v30-qhl'), { backgroundSize: '100% 100%', duration: 1.25, ease: 'power2.out' }, 6.20);
    popIn('#v30-p', 13.20, { y: 16 }, { y: 0 }, 0.36);
  `;
  SCENES[n] = wrapSceneHtml({ numStr: n, title: s30.title, dur, bodyHtml, scriptInner });
}

SCENES["31"] = renderHero25d9x16({
  shot: "31", banner: "BẪY TÂM LÝ CHUNG", imgFile: "shot31_interlocked_trap_gears.png",
  pills: [
    { text: "KHÁN GIẢ: CHÊ ↔ NHỚ", cls: "pink", icon: ICONS.users, vTime: 542.00 },
    { text: "NHÀ ĐÀI: SỢ MẤT RATING", cls: "yellow", icon: ICONS.tv, vTime: 546.20, sfx: "warn" },
  ],
});

// #32 Curtain + Global Law cards
{
  const s32 = SHOT_MAP["32"];
  const n = "32";
  const st = s32.vin;
  const dur = s32.dur;
  const hdrVar = regVar("v32_hdr", "Cảnh 32 — Tiêu đề", "QUY LUẬT TRUYỀN HÌNH TOÀN CẦU");
  const c1Var = regVar("v32_c1", "Cảnh 32 — Đúng", "HẠ MÀN KHI CÒN MUỐN XEM THÊM");
  const c2Var = regVar("v32_c2", "Cảnh 32 — Sai", "ĐỪNG ĐỢI KHÁN GIẢ TỰ TẮT TV");
  queueSfx(st, 0.05, "whoosh"); queueSfx(st, 7.50, "chime"); queueSfx(st, 9.50, "warn");

  const bodyHtml = `
    <div class="stage-shadow" id="v32-sh" data-layout-allow-overlap style="left:250px;top:820px;width:580px;height:62px;"></div>
    <img class="ill-img" id="v32-ill" src="../assets/illustrations/velvet_stage_curtain_remote.png" alt="Màn Nhung" data-layout-allow-overlap style="left:240px;top:330px;width:600px;height:520px;"/>
    <div id="v32-c1" class="cm-card featured" data-layout-allow-overlap style="left:52px;top:885px;width:856px;padding:26px 30px;background:#136636;color:#EFE9D9;">
      <div style="display:flex;align-items:center;gap:14px;font-size:29px;font-weight:900;">${ICONS.check}<span data-var-text="${c1Var}">HẠ MÀN KHI CÒN MUỐN XEM THÊM</span></div>
    </div>
    <div id="v32-c2" class="cm-card" data-layout-allow-overlap style="left:52px;top:1045px;width:856px;padding:26px 30px;background:#F7EFE0;color:#0F0F0F;">
      <div style="display:flex;align-items:center;gap:14px;font-size:29px;font-weight:900;">${ICONS.cross}<span data-var-text="${c2Var}">ĐỪNG ĐỢI KHÁN GIẢ TỰ TẮT TV</span></div>
    </div>
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="v32-hdr"><span data-var-text="${hdrVar}">QUY LUẬT TRUYỀN HÌNH TOÀN CẦU</span></div></div>
  `;
  const scriptInner = `
    popIn('#v32-hdr', 0.14, { y: -18 }, { y: 0 }, 0.38);
    livingIdle('#v32-ill', '#v32-sh', 0.80, -10, 0.9, 3.5);
    popIn('#v32-c1', 7.50, { y: 18 }, { y: 0 }, 0.38);
    popIn('#v32-c2', 9.50, { y: 18 }, { y: 0 }, 0.38);
  `;
  SCENES[n] = wrapSceneHtml({ numStr: n, title: s32.title, dur, bodyHtml, scriptInner });
}

SCENES["35"] = renderHero25d9x16({
  shot: "35", banner: "NẾU HẠ MÀN ĐÚNG ĐÊM GIAO THỪA 2023", imgFile: "shot35_railway_switch_lever.png",
  pills: [
    { text: "2023: LỜI CHÀO TRANG TRỌNG", cls: "green", icon: ICONS.check, vTime: 603.20, sfx: "chime" },
    { text: "TRÁNH TRƯỢT DÀI 2024–2026", cls: "orange", icon: ICONS.cross, vTime: 608.00, sfx: "warn" },
  ],
});

SCENES["36"] = renderHero25d9x16({
  shot: "36", banner: "CÁI GIÁ ĐẮT NHẤT CỦA SỰ CHẦN CHỪ", imgFile: "shot36_iceberg_legacy_cutaway.png",
  pills: [
    { text: "MÒN DI SẢN CŨ", cls: "yellow", icon: ICONS.alert, vTime: 623.00 },
    { text: "TÊ LIỆT SÁNG TẠO FORMAT MỚI", cls: "green", icon: ICONS.bolt, vTime: 625.00, sfx: "warn" },
  ],
});

SCENES["40"] = renderHero25d9x16({
  shot: "40", banner: "KHÉP LẠI ĐỂ MỞ RA TƯƠNG LAI", imgFile: "open_future_stage_book.png",
  pills: [{ text: "KHÔNG GIAN CHO BIỂU TƯỢNG GIAO THỪA MỚI", cls: "dark", icon: ICONS.star, vTime: 697.80, sfx: "chime" }],
});

SCENES["41"] = renderHero25d9x16({
  shot: "41", banner: "CÒN BẠN CHỌN CỘT MỐC NÀO?", imgFile: "shot41_three_stage_doors_vote.png",
  customImgCss: "left:190px;top:335px;width:700px;height:620px;",
  pills: [
    { text: "2019 • SAU 16 NĂM", cls: "yellow", icon: ICONS.star, vTime: 706.80 },
    { text: "2023 • TRÒN 20 NĂM", cls: "pink", icon: ICONS.star, vTime: 708.50 },
    { text: "HỒI SINH DIỆN MẠO MỚI?", cls: "green", icon: ICONS.bolt, vTime: 711.20, sfx: "ping" },
    { text: "BÌNH LUẬN BÊN DƯỚI", cls: "orange", icon: ICONS.chat, vTime: 713.20, sfx: "chime" },
  ],
});

// Write all 41 scene HTML files
for (let i = 1; i <= 41; i++) {
  const n = String(i).padStart(2, "0");
  if (!SCENES[n]) throw new Error(`Missing 9:16 scene ${n}`);
  fs.writeFileSync(path.join(COMP_DIR, `scene-${n}.html`), SCENES[n], "utf-8");
}

// Write captions.html (Plain readable Vietnamese captions in TikTok Safe Zone: bottom 425px, right 170px, <=2 lines, zero effects)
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
    color: #FFFFFF; text-align: center; background: rgba(15, 15, 15, 0.88);
    padding: 12px 24px; border-radius: 16px; border: 2.5px solid rgba(239, 233, 217, 0.28);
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
fs.writeFileSync(path.join(COMP_DIR, "captions.html"), captionsHtml, "utf-8");

// Pack non-overlapping SFX onto Tracks 2, 3, 4
RAW_SFX_EVENTS.sort((a, b) => a.start - b.start);
const trackEnd = { 2: -1, 3: -1, 4: -1 };
const sfxTags = [];
let sIdx = 1;
for (const s of RAW_SFX_EVENTS) {
  let chosen = null;
  for (const tr of [2, 3, 4]) {
    if (s.start >= trackEnd[tr] + 0.06) { chosen = tr; break; }
  }
  if (!chosen) continue;
  trackEnd[chosen] = s.start + s.dur;
  sfxTags.push(`  <audio id="sfx-${String(sIdx++).padStart(3, "0")}" class="clip" src="assets/sfx/${s.file}" data-Common-Name="${s.label}" data-start="${s.start.toFixed(3)}" data-duration="${s.dur.toFixed(3)}" data-track-index="${chosen}" data-volume="${s.vol.toFixed(2)}"></audio>`);
}

const sceneSlots = SHOTS.map((sh) => {
  const n = String(sh.num).padStart(2, "0");
  const dur = (sh.vout - sh.vin).toFixed(3);
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(sh.title)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${dur}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`;
}).join("\n");

const varsJsonAttr = JSON.stringify(COMP_VARS).replace(/'/g, "&#39;");
const indexHtml = `<!doctype html>
<html lang="vi" data-composition-variables='${varsJsonAttr}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Vì Sao Táo Quân Nên Kết Thúc Từ Lâu? — 9:16 TikTok/Shorts (1080×1920 @ 60fps)</title>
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
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(3)}">
${sceneSlots}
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

fs.writeFileSync(path.join(ROOT, "index.html"), indexHtml, "utf-8");

console.log(JSON.stringify({
  status: "ok",
  project: "tao-quan-9x16",
  scenes: 41,
  subtitleCues: cuesCompact.length,
  duration: TOTAL_DUR,
  variablesCount: COMP_VARS.length,
  sfxPacked: sfxTags.length,
}, null, 2));

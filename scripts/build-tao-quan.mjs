import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/tao-quan");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const ART_DIR = path.join(ROOT, "assets/articles");
const ILL_DIR = path.join(ROOT, "assets/illustrations");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
const GSAP_PATH = path.join(ROOT, "assets/vendor/gsap.min.js");
const HL_JSON_PATH = path.join(ART_DIR, "highlights.json");
const FONT_CSS_PATH = path.join(ROOT, "assets/fonts/fonts-root.css");

for (const reqFile of [VOICE_PATH, GSAP_PATH, HL_JSON_PATH, FONT_CSS_PATH]) {
  if (!fs.existsSync(reqFile)) {
    throw new Error(`Missing required asset: ${reqFile}`);
  }
}

fs.mkdirSync(COMP_DIR, { recursive: true });

const HL_DATA = JSON.parse(fs.readFileSync(HL_JSON_PATH, "utf-8"));
const FONT_CSS_RAW = fs.readFileSync(FONT_CSS_PATH, "utf-8");
const ROOT_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('assets/fonts/");
const SUBCOMP_FONTS_CSS = FONT_CSS_RAW.replace(/url\('\.\//g, "url('../assets/fonts/");

const TOTAL_DUR = 722.430;
const VOICE_DUR = 722.430;

// Soft leveled SFX palette (subtle documentary support, never louder than voice)
const SFX_SPEC_MAP = {
  whoosh:  { file: "whoosh-short.wav", dur: 0.36, vol: 0.080, label: "Whoosh" },
  pop:     { file: "pop.wav",          dur: 0.24, vol: 0.145, label: "Pop" },
  click:   { file: "click-soft.wav",   dur: 0.20, vol: 0.150, label: "Click" },
  ping:    { file: "ping.wav",         dur: 0.45, vol: 0.180, label: "Ping" },
  chime:   { file: "chime.wav",        dur: 0.50, vol: 0.200, label: "Chime" },
  sparkle: { file: "sparkle.wav",      dur: 0.55, vol: 0.160, label: "Sparkle" },
  thump:   { file: "thump.wav",        dur: 0.24, vol: 0.075, label: "Thump" },
  warn:    { file: "error.wav",        dur: 0.36, vol: 0.140, label: "Warning" },
  notify:  { file: "notification.wav", dur: 0.50, vol: 0.175, label: "Notify" },
};

for (const [key, spec] of Object.entries(SFX_SPEC_MAP)) {
  const fp = path.join(SFX_DIR, spec.file);
  if (!fs.existsSync(fp)) throw new Error(`Missing SFX "${key}": ${fp}`);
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

// Inline SVG icons (Zero Unicode emojis)
const ICONS = {
  tag:    `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><circle cx="7" cy="7" r="1.5" fill="currentColor"/></svg>`,
  clock:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
  news:   `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><line x1="7" y1="9" x2="17" y2="9"/><line x1="7" y1="13" x2="17" y2="13"/><line x1="7" y1="17" x2="12" y2="17"/></svg>`,
  alert:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l9 16H3z"/><line x1="12" y1="10" x2="12" y2="14"/><circle cx="12" cy="17" r="0.9" fill="currentColor"/></svg>`,
  check:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  cross:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><line x1="6" y1="6" x2="18" y2="18"/><line x1="18" y1="6" x2="6" y2="18"/></svg>`,
  chat:   `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12c0 4.4-4 8-9 8-1.4 0-2.7-.3-3.9-.8L3 20l1.1-3.9C3.4 14.9 3 13.5 3 12c0-4.4 4-8 9-8s9 3.6 9 8z"/></svg>`,
  star:   `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M12 2l2.6 7.2L22 12l-7.4 2.8L12 22l-2.6-7.2L2 12l7.4-2.8z"/></svg>`,
  film:   `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><line x1="7" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="17" y2="20"/></svg>`,
  bolt:   `<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  tv:     `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="3"/><polyline points="8 3 12 7 16 3"/></svg>`,
  users:  `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M3 19c0-3 2.7-5 6-5s6 2 6 5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.2c2.5.4 4.5 2 4.5 4.8"/></svg>`,
};

// Exact 42 shots matching videos/tao-quan/B_ROLL_SHEET.md (0.000 -> 722.430)
const SHOTS = [
  { num: 1,  vin: 0.000,   vout: 9.900,   title: "Cảnh 01: Báo Lao Động — Tết 2027 Không Có Táo Quân" },
  { num: 2,  vin: 9.900,   vout: 21.200,  title: "Cảnh 02: Tết Bính Ngọ 2026 Tạm Dừng & Hai Thuyền Trưởng Rời VTV" },
  { num: 3,  vin: 21.200,  vout: 27.000,  title: "Cảnh 03: Hàng Nghìn Bình Luận Tiếc Nuối Đêm Giao Thừa" },
  { num: 4,  vin: 27.000,  vout: 46.220,  title: "Cảnh 04: Vì Sao Không Dừng Ở Đỉnh Cao?" },
  { num: 5,  vin: 46.220,  vout: 55.500,  title: "Cảnh 05: Tổng Hợp Đa Nguồn & Mời Comment Đính Chính" },
  { num: 6,  vin: 55.500,  vout: 74.300,  title: "Cảnh 06: Hoàng Kim 2009 — Lụt Từ Ngã Tư Đường Phố" },
  { num: 7,  vin: 74.300,  vout: 91.000,  title: "Cảnh 07: 2019 Sau 16 Năm & Làng Vũ Đại 2020" },
  { num: 8,  vin: 91.000,  vout: 108.000, title: "Cảnh 08: Giai Đoạn Cố Đấm Ăn Xôi 2022 – 2023" },
  { num: 9,  vin: 108.000, vout: 122.800, title: "Cảnh 09: Báo Dân Trí — Táo Quân 2024 Thay Máu & Bị Chê" },
  { num: 10, vin: 122.800, vout: 134.200, title: "Cảnh 10: Tết 2025 — Mời Lại Dàn Cựu Binh" },
  { num: 11, vin: 134.200, vout: 149.500, title: "Cảnh 11: Kenh14 — Quảng Trường Mùa Xuân 2026" },
  { num: 12, vin: 149.500, vout: 176.400, title: "Cảnh 12: Vòng Xoáy 2003 – 2020" },
  { num: 13, vin: 176.400, vout: 202.000, title: "Cảnh 13: Hào Quang Sụt Giảm 2021 – 2024" },
  { num: 14, vin: 202.000, vout: 228.200, title: "Cảnh 14: 2025 – 2027 Đối Diện Cái Kết" },
  { num: 15, vin: 228.200, vout: 244.500, title: "Cảnh 15: 4 Nguyên Nhân Cấu Trúc Thời Đại" },
  { num: 16, vin: 244.500, vout: 272.200, title: "Cảnh 16: 2003–2013 Độc Quyền Dư Luận Trước Thời TikTok" },
  { num: 17, vin: 272.200, vout: 301.800, title: "Cảnh 17: Chậm Nhịp Truyền Hình — Nồi Canh Hâm Lại" },
  { num: 18, vin: 301.800, vout: 315.800, title: "Cảnh 18: Vòng Kim Cô Quảng Cáo 1,29 Tỷ / Phút" },
  { num: 19, vin: 315.800, vout: 325.000, title: "Cảnh 19: VietNamNet — Báo Giá 645,5 Triệu / 30 Giây" },
  { num: 20, vin: 325.000, vout: 350.800, title: "Cảnh 20: Áp Lực Doanh Thu & Lồng Ghép Quảng Cáo Lộ Liễu" },
  { num: 21, vin: 350.800, vout: 377.600, title: "Cảnh 21: Tập Thể Độc Bản Không Thể Thay Thế" },
  { num: 22, vin: 377.600, vout: 392.400, title: "Cảnh 22: Báo Lao Động — Cục Trưởng Xuân Bắc Dừng Táo Quân" },
  { num: 23, vin: 392.400, vout: 399.600, title: "Cảnh 23: Nghệ Sĩ Tuổi Ngoài 60 Tập Kịch Thâu Đêm" },
  { num: 24, vin: 399.600, vout: 410.600, title: "Cảnh 24: Báo Lao Động — Đỗ Thanh Hải & Khải Anh Rời VTV" },
  { num: 25, vin: 410.600, vout: 424.700, title: "Cảnh 25: Bài Toán Bất Công Cho Thế Hệ Trẻ" },
  { num: 26, vin: 424.700, vout: 460.000, title: "Cảnh 26: Nghịch Lý Sóng Quốc Gia & Kẹp Ê-Tô Kịch Bản" },
  { num: 27, vin: 460.000, vout: 475.800, title: "Cảnh 27: Không Đổ Lỗi Phiến Diện Cho Ê-Kíp" },
  { num: 28, vin: 475.800, vout: 496.200, title: "Cảnh 28: Đỗ Thanh Hải — Muốn Dừng Từ Mốc 10 Năm" },
  { num: 29, vin: 496.200, vout: 519.800, title: "Cảnh 29: Kenh14 — Giáo Sư Xoay 12 Năm Chắp Bút" },
  { num: 30, vin: 519.800, vout: 537.000, title: "Cảnh 30: PGS.TS Nguyễn Thị Minh Thái — Ký Ức Đêm Giao Thừa" },
  { num: 31, vin: 537.000, vout: 552.000, title: "Cảnh 31: Bẫy Tâm Lý Chung — Khán Giả & Nhà Đài" },
  { num: 32, vin: 552.000, vout: 564.000, title: "Cảnh 32: Quy Luật Truyền Hình Toàn Cầu" },
  { num: 33, vin: 564.000, vout: 590.700, title: "Cảnh 33: Điểm Dừng Vàng #1 — Năm 2019 Sau 16 Năm" },
  { num: 34, vin: 590.700, vout: 602.600, title: "Cảnh 34: Điểm Dừng Vàng #2 — Gala 20 Năm 2023" },
  { num: 35, vin: 602.600, vout: 619.340, title: "Cảnh 35: Nếu Hạ Màn Đúng Đêm Giao Thừa 2023" },
  { num: 36, vin: 619.340, vout: 638.900, title: "Cảnh 36: Cái Giá Đắt Nhất Của Sự Chần Chừ" },
  { num: 37, vin: 638.900, vout: 652.600, title: "Cảnh 37: Bằng Chứng 2026 — Quảng Trường Mùa Xuân Nửa Cũ Nửa Mới" },
  { num: 38, vin: 652.600, vout: 670.700, title: "Cảnh 38: Trân Trọng Hơn 20 Năm Ký Ức Đêm 30 Tết" },
  { num: 39, vin: 670.700, vout: 689.500, title: "Cảnh 39: Thế Hệ Vàng Trọn Vẹn Sứ Mệnh Lịch Sử" },
  { num: 40, vin: 689.500, vout: 702.800, title: "Cảnh 40: Khép Lại Để Mở Ra Tương Lai" },
  { num: 41, vin: 702.800, vout: 715.860, title: "Cảnh 41: Còn Bạn Chọn Cột Mốc Nào?" },
  { num: 42, vin: 715.860, vout: 722.430, title: "Cảnh 42: Cảm Ơn & Hẹn Gặp Lại" },
];

const SHOT_MAP = Object.fromEntries(
  SHOTS.map((s) => [
    String(s.num).padStart(2, "0"),
    { ...s, dur: Number((s.vout - s.vin).toFixed(3)) },
  ])
);

const BASE_CSS = `
${SUBCOMP_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root {
    position: absolute; inset: 0; width: 100%; height: 100%; overflow: hidden;
    background: #EFE9D9; color: #0F0F0F; font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18; -webkit-font-smoothing: antialiased;
  }
  .cm-canvas {
    position: relative; width: 1920px; height: 1080px; overflow: hidden;
    background: #EFE9D9; color: #0F0F0F; font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm-canvas.cm-outro { background: #136636; color: #EFE9D9; }
  .cm-grid-bg {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image:
      linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px);
  }
  .cm-corner {
    position: absolute; width: 34px; height: 34px; border-color: #0F0F0F;
    border-style: solid; pointer-events: none; z-index: 3;
  }
  .cm-canvas.cm-outro .cm-corner { border-color: #EFE9D9; }
  .cm-corner.tl { top: 26px; left: 26px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 26px; right: 26px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { bottom: 26px; left: 26px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .cm-corner.br { bottom: 26px; right: 26px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }

  .cm-wayb-win {
    position: absolute; border: 5px solid #0F0F0F; border-radius: 22px; overflow: hidden;
    background: #0F0F0F; box-shadow: 12px 12px 0 #E85A1F; z-index: 4;
  }
  .cm-wayb-win video { width: 100%; height: 100%; object-fit: cover; display: block; }

  .cm-hpill {
    display: inline-flex; align-items: center; gap: 12px; padding: 14px 26px;
    border-radius: 999px; border: 4px solid #0F0F0F; font-size: 26px; font-weight: 900;
    line-height: 1.18; box-shadow: 6px 6px 0 #0F0F0F; white-space: nowrap;
  }
  .cm-hpill.tl { position: absolute; left: 72px; top: 44px; z-index: 9; }
  .cm-hpill-stack {
    position: absolute; right: 72px; bottom: 44px; z-index: 9;
    display: flex; flex-direction: column; align-items: flex-end; gap: 14px;
  }
  .cm-hpill.dark   { background: #0F0F0F; color: #EFE9D9; }
  .cm-hpill.green  { background: #136636; color: #EFE9D9; }
  .cm-hpill.pink   { background: #F06CA8; color: #0F0F0F; }
  .cm-hpill.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-hpill.orange { background: #B83B0B; color: #EFE9D9; }
  .cm-hpill.cream  { background: #EFE9D9; color: #0F0F0F; }

  .cm-card {
    position: absolute; background: #FFFFFF; border: 5px solid #0F0F0F; border-radius: 22px;
    box-shadow: 8px 8px 0 #0F0F0F; z-index: 6;
  }
  .cm-card.featured { box-shadow: 10px 10px 0 #E85A1F; }

  .stage-shadow {
    position: absolute; border-radius: 999px;
    background: rgba(15, 15, 15, 0.16);
    pointer-events: none; z-index: 2;
  }
  .ill-img {
    position: absolute; display: block; object-fit: contain; pointer-events: none;
    filter: drop-shadow(8px 12px 0 rgba(15, 15, 15, 0.18)); z-index: 5;
  }

  .ev-hero-card {
    position: absolute; left: 88px; right: 88px; top: 96px; bottom: 44px;
    background: #FFFFFF; border: 5px solid #0F0F0F; border-radius: 24px;
    box-shadow: 12px 12px 0 #E85A1F;
    padding: 24px 36px 118px; display: flex; align-items: center; justify-content: center; z-index: 4;
  }
  .press-stage {
    position: relative; border-radius: 14px; overflow: hidden;
    border: 2px solid rgba(15, 15, 15, 0.14); background: #FFFFFF;
    flex-shrink: 0;
  }
  .press-stage img {
    position: absolute; inset: 0; width: 100%; height: 100%;
    object-fit: contain; display: block;
  }
  .press-stage img.hl-overlay {
    z-index: 2; pointer-events: none;
  }
  .ev-footer {
    position: absolute; left: 28px; right: 28px; bottom: 18px; height: 78px;
    background: #F5C518; border: 4px solid #0F0F0F; border-radius: 18px;
    display: flex; align-items: center; justify-content: center;
    font-size: 28px; font-weight: 900; color: #0F0F0F; white-space: nowrap; padding: 0 24px;
  }

  .fm-title-wrap {
    position: absolute; left: 0; right: 0; top: 42px; display: flex; justify-content: center;
    pointer-events: none; z-index: 9;
  }
  .fm-title-banner {
    display: inline-flex; align-items: center; gap: 16px;
    background: #0F0F0F; color: #F5C518; border: 4px solid #0F0F0F; border-radius: 999px;
    padding: 15px 38px; font-size: 34px; font-weight: 900; line-height: 1.15; white-space: nowrap;
    box-shadow: 8px 8px 0 #E85A1F;
  }
  .cm-center-bot {
    position: absolute; left: 0; right: 0; bottom: 44px; display: flex; justify-content: center;
    pointer-events: none; z-index: 9;
  }
  .wax-stamp {
    position: absolute; padding: 16px 34px; border-radius: 18px;
    background: #F5C518; color: #0F0F0F; border: 5px solid #0F0F0F;
    font-size: 28px; font-weight: 900; letter-spacing: 0.04em;
    box-shadow: 6px 6px 0 #E85A1F; z-index: 9;
  }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
`;

function wrapSceneHtml({ numStr, title, dur, bodyHtml, extraCss = "", scriptInner = "", isPineBg = false }) {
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
  <div class="cm-canvas ${isPineBg ? "cm-outro" : ""}" data-layout-allow-overlap data-layout-allow-occlusion>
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
  const dur = ${dur.toFixed(3)};
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });

  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, d = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const st = Math.max(0, Math.min(dur - d - 0.05, t));
    if (st <= 0.18) {
      tl.fromTo(el, fromVars, { ...toVars, duration: d, ease }, st);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: d, ease, immediateRender: false }, st);
    }
  };

  const drawPath = (sel, t, d = 0.78, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 700;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: d, ease }, Math.max(0, t));
  };

  const spinSvg = (sel, degTotal, originStr, startT = 0) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    tl.to(el, { rotation: degTotal, duration: Math.max(0.4, dur - startT), ease: 'none', svgOrigin: originStr }, startT);
  };

  const livingIdle = (sel, shadowSel = null, startT = 0.35, dy = -12, rot = 1.1, period = 3.6) => {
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
        tl.to(sh, { scaleX: 0.93, scaleY: 0.93, opacity: 0.78, duration: half, ease: 'sine.inOut' }, bt);
        tl.to(sh, { scaleX: 1, scaleY: 1, opacity: 1, duration: half, ease: 'sine.inOut' }, bt + half);
      }
    }
  };

  const camDrift = (sel = '#s${numStr}-cam', scaleTo = 1.032, panX = 0, panY = -6) => {
    const el = q(sel);
    if (!el) return;
    tl.fromTo(el, { scale: 1, x: 0, y: 0 }, { scale: scaleTo, x: panX, y: panY, duration: dur, ease: 'none' }, 0);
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

// -----------------------------------------------------------------------------
// BUILDER 1: Tier-1 B-Roll Hero Window (`Cách B`, 74%, rounded 22px, 1-2 corner pills)
// -----------------------------------------------------------------------------
function buildBrollScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.04, "whoosh");

  let tlHtml = "";
  let tlJs = "";
  if (cfg.topLeft) {
    const tlVar = regVar(`s${n}_tl`, `Cảnh ${n} — Nhãn trên`, cfg.topLeft.text);
    const tLoc = Math.max(0.15, cfg.topLeft.vTime - st);
    queueSfx(st, tLoc, cfg.topLeft.sfx || "pop");
    tlHtml = `<div class="cm-hpill tl ${cfg.topLeft.cls}" id="s${n}-tl" data-layout-allow-overlap data-layout-allow-occlusion>${cfg.topLeft.icon || ""}<span data-var-text="${tlVar}">${esc(cfg.topLeft.text)}</span></div>`;
    tlJs = `popIn('#s${n}-tl', ${tLoc.toFixed(2)}, { y: -16, scale: 0.93 }, { y: 0, scale: 1 }, 0.36);`;
  }

  let blHtml = "";
  let blJs = "";
  if (cfg.botLeft) {
    const blVar = regVar(`s${n}_bl`, `Cảnh ${n} — Nhãn dưới trái`, cfg.botLeft.text);
    const tLoc = Math.max(0.20, cfg.botLeft.vTime - st);
    queueSfx(st, tLoc, cfg.botLeft.sfx || "pop");
    blHtml = `<div class="cm-hpill ${cfg.botLeft.cls}" id="s${n}-bl" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:72px;bottom:44px;z-index:9;">${cfg.botLeft.icon || ""}<span data-var-text="${blVar}">${esc(cfg.botLeft.text)}</span></div>`;
    blJs = `popIn('#s${n}-bl', ${tLoc.toFixed(2)}, { x: -24, scale: 0.93 }, { x: 0, scale: 1 }, 0.36);`;
  }

  let brHtml = "";
  let brJs = "";
  if (cfg.botRight && cfg.botRight.length > 0) {
    brHtml = `<div class="cm-hpill-stack" data-layout-allow-overlap data-layout-allow-occlusion>` +
      cfg.botRight.map((p, idx) => {
        const pVar = regVar(`s${n}_br${idx}`, `Cảnh ${n} — Nhãn phải ${idx + 1}`, p.text);
        const tLoc = Math.max(0.25, p.vTime - st);
        queueSfx(st, tLoc, p.sfx || "ping");
        return `<div class="cm-hpill ${p.cls}" id="s${n}-br-${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
      }).join("") +
      `</div>`;
    brJs = cfg.botRight.map((p, idx) => {
      const tLoc = Math.max(0.25, p.vTime - st);
      return `popIn('#s${n}-br-${idx}', ${tLoc.toFixed(2)}, { x: 26, scale: 0.93 }, { x: 0, scale: 1 }, 0.38);`;
    }).join("\n  ");
  }

  // Optional sequential character swap pill at bottom center/right (used cleanly on #21)
  let seqHtml = "";
  let seqJs = "";
  if (cfg.seqPills && cfg.seqPills.length > 0) {
    seqHtml = cfg.seqPills.map((p, idx) => {
      const pVar = regVar(`s${n}_seq${idx}`, `Cảnh ${n} — Nhân vật ${idx + 1}`, p.text);
      const tLoc = Math.max(0.4, p.vTime - st);
      queueSfx(st, tLoc, "pop");
      return `<div class="cm-hpill ${p.cls}" id="s${n}-seq-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:72px;bottom:44px;z-index:10;">${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
    }).join("");
    seqJs = cfg.seqPills.map((p, idx) => {
      const tIn = Math.max(0.4, p.vTime - st);
      const nextP = cfg.seqPills[idx + 1];
      let j = `popIn('#s${n}-seq-${idx}', ${tIn.toFixed(2)}, { y: 18, scale: 0.93 }, { y: 0, scale: 1 }, 0.34);`;
      if (nextP) {
        const tOut = Math.max(tIn + 0.6, nextP.vTime - st - 0.14);
        j += `\n  tl.to(q('#s${n}-seq-${idx}'), { autoAlpha: 0, y: -12, duration: 0.22, ease: 'power2.in' }, ${tOut.toFixed(2)});`;
      }
      return j;
    }).join("\n  ");
  }

  const bodyHtml = `
    <div class="cm-wayb-win" id="s${n}-win" data-layout-allow-overlap style="left:168px;top:92px;width:1584px;height:892px;">
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    ${tlHtml}
    ${blHtml}
    ${brHtml}
    ${seqHtml}
  `;

  const scriptInner = `
    tl.fromTo(q('#s${n}-win'), { scale: 0.965 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);
    ${tlJs}
    ${blJs}
    ${brJs}
    ${seqJs}
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// -----------------------------------------------------------------------------
// BUILDER 2: Tier-1 Press Article (`object-fit: contain` + Pre-Baked PIL Highlights)
// -----------------------------------------------------------------------------
function buildPressScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  const info = HL_DATA[`shot${n}`];
  if (!info) throw new Error(`Missing highlights.json entry for shot${n}`);

  const scale = Math.min(1656 / info.width, 788 / info.height);
  const stageW = Math.round(info.width * scale);
  const stageH = Math.round(info.height * scale);

  const badgeVar = regVar(`s${n}_badge`, `Cảnh ${n} — Nguồn báo`, cfg.badge);
  const footVar = regVar(`s${n}_foot`, `Cảnh ${n} — Tóm tắt`, cfg.footer);

  queueSfx(st, 0.04, "whoosh");
  queueSfx(st, Math.max(0.25, cfg.footVTime - st), "ping");

  // Map highlight layers in custom or default order using exact percentage rects from highlights.json
  const hlOrder = cfg.hlOrder || info.hlFiles.map((_, i) => ({ idx: i, vTime: st + 3.2 + i * 0.65 }));
  const hlImgsHtml = info.hlFiles.map((hf, i) =>
    `<img id="s${n}-hl-${i}" class="hl-overlay" src="../assets/articles/${hf}" alt="" data-layout-allow-overlap data-layout-allow-occlusion/>`
  ).join("");

  const hlJs = hlOrder.map((item) => {
    const r = info.rects[item.idx];
    const startR = Math.min(100, 100 - r.left + 0.5).toFixed(2);
    const endR = Math.max(0, 100 - (r.left + r.width) - 1.0).toFixed(2);
    const tLoc = Math.max(0.45, Math.min(dur - 0.85, item.vTime - st));
    queueSfx(st, tLoc, "sparkle");
    return `
      tl.set(q('#s${n}-hl-${item.idx}'), { clipPath: 'inset(0 ${startR}% 0 0)' }, 0);
      tl.to(q('#s${n}-hl-${item.idx}'), { clipPath: 'inset(0 ${endR}% 0 0)', duration: 0.68, ease: 'power2.out' }, ${tLoc.toFixed(2)});
    `;
  }).join("\n");

  const tFoot = Math.max(0.50, Math.min(dur - 0.60, cfg.footVTime - st));

  const bodyHtml = `
    <div id="s${n}-card" class="ev-hero-card" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="press-stage" data-layout-allow-overlap style="width:${stageW}px;height:${stageH}px;">
        <img src="../assets/articles/${info.filename}" alt="${esc(cfg.badge)}" data-layout-allow-overlap/>
        ${hlImgsHtml}
      </div>
      <div id="s${n}-foot" class="ev-footer" data-layout-allow-overlap data-layout-allow-occlusion><span data-var-text="${footVar}">${esc(cfg.footer)}</span></div>
    </div>
    <div id="s${n}-badge" class="cm-hpill ${cfg.badgeCls}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:72px;top:38px;z-index:12;">
      ${ICONS.news}<span data-var-text="${badgeVar}">${esc(cfg.badge)}</span>
    </div>
  `;

  const scriptInner = `
    tl.fromTo(q('#s${n}-card'), { scale: 0.96, y: 18 }, { scale: 1, y: 0, duration: 0.44, ease: 'power3.out' }, 0);
    popIn('#s${n}-badge', 0.22, { y: -14, scale: 0.93 }, { y: 0, scale: 1 }, 0.36);
    ${hlJs}
    popIn('#s${n}-foot', ${tFoot.toFixed(2)}, { y: 20, scale: 0.96 }, { y: 0, scale: 1 }, 0.38);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// -----------------------------------------------------------------------------
// BUILDER 3: Tier-2 Full Motion 2.5D Cel-Shaded + 5-Layer Stage + Interactive SVG
// -----------------------------------------------------------------------------
function renderStandard25dScene({
  shot, banner, imgFile, imgBox, shadowBox, pills = [], svgLayer = "", extraHtml = "", extraJs = "", camDriftCfg = {}
}) {
  const sh = SHOT_MAP[shot];
  const st = sh.vin;
  const dur = sh.dur;

  queueSfx(st, 0.05, "whoosh");
  const hdrVar = regVar(`s${shot}_hdr`, `Cảnh ${shot} — Tiêu đề`, banner);

  const pillsHtml = pills.map((p, idx) => {
    const pVar = regVar(`s${shot}_p${idx}`, `Cảnh ${shot} — Nhãn ${idx + 1}`, p.text);
    const tLoc = Math.max(0.25, p.vTime - st);
    queueSfx(st, tLoc, p.sfx || "pop");
    return `<div class="cm-hpill ${p.cls}" id="s${shot}-p-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;${p.pos};z-index:9;">${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
  }).join("\n");

  const pillsJs = pills.map((p, idx) => {
    const tLoc = Math.max(0.25, p.vTime - st);
    const fromV = p.from || { y: 18, scale: 0.92 };
    return `popIn('#s${shot}-p-${idx}', ${tLoc.toFixed(2)}, ${JSON.stringify(fromV)}, { x: 0, y: 0, scale: 1 }, 0.38);`;
  }).join("\n  ");

  const bodyHtml = `
    <div id="s${shot}-cam" data-layout-allow-overlap style="position:absolute;inset:0;z-index:4;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
        <circle cx="960" cy="540" r="390" fill="#F5C518" opacity="0.09"/>
        ${svgLayer}
      </svg>
      <div class="stage-shadow" id="s${shot}-sh" data-layout-allow-overlap style="${shadowBox}"></div>
      <img class="ill-img" id="s${shot}-ill" src="../assets/illustrations/${imgFile}" alt="${esc(banner)}" data-layout-allow-overlap data-layout-allow-occlusion style="${imgBox}"/>
      ${extraHtml}
    </div>
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="s${shot}-hdr" data-layout-allow-overlap><span data-var-text="${hdrVar}">${esc(banner)}</span></div></div>
    ${pillsHtml}
  `;

  const camScale = camDriftCfg.scale ?? 1.032;
  const camX = camDriftCfg.x ?? 0;
  const camY = camDriftCfg.y ?? -6;

  const scriptInner = `
    camDrift('#s${shot}-cam', ${camScale}, ${camX}, ${camY});
    popIn('#s${shot}-hdr', 0.14, { y: -22, scale: 0.93 }, { y: 0, scale: 1 }, 0.40);
    tl.fromTo(q('#s${shot}-ill'), { y: 34, scale: 0.88, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.56, ease: 'back.out(1.3)' }, 0.16);
    tl.fromTo(q('#s${shot}-sh'), { scaleX: 0.65, autoAlpha: 0 }, { scaleX: 1, autoAlpha: 1, duration: 0.52, ease: 'power2.out' }, 0.18);
    livingIdle('#s${shot}-ill', '#s${shot}-sh', 0.85, ${camDriftCfg.bobY ?? -12}, ${camDriftCfg.bobRot ?? 1.1}, 3.6);
    ${pillsJs}
    ${extraJs}
  `;

  return wrapSceneHtml({ numStr: shot, title: sh.title, dur, bodyHtml, scriptInner });
}

// -----------------------------------------------------------------------------
// BUILD ALL 42 SCENES
// -----------------------------------------------------------------------------
const SCENE_HTMLS = new Map();

// Tier-1 Press Scenes (7)
SCENE_HTMLS.set("01", buildPressScene({
  shot: "01", badge: "BÁO LAO ĐỘNG • 12/2026", badgeCls: "orange",
  footer: "NSƯT CHÍ TRUNG: TẾT 2027 KHÔNG CÓ TÁO QUÂN", footVTime: 1.80,
  hlOrder: [{ idx: 0, vTime: 5.50 }, { idx: 1, vTime: 6.10 }],
}));

SCENE_HTMLS.set("09", buildPressScene({
  shot: "09", badge: "BÁO DÂN TRÍ • 02/2024", badgeCls: "pink",
  footer: "TẾT 2024: THAY MÁU DÀN TÁO • CHỈ GIỮ QUỐC KHÁNH", footVTime: 110.50,
  hlOrder: [{ idx: 0, vTime: 117.50 }, { idx: 1, vTime: 118.20 }],
}));

SCENE_HTMLS.set("11", buildPressScene({
  shot: "11", badge: "KENH14 • 02/2026", badgeCls: "orange",
  footer: "TẾT 2026: QUẢNG TRƯỜNG MÙA XUÂN THAY THẾ", footVTime: 138.00,
  hlOrder: [{ idx: 0, vTime: 145.80 }, { idx: 1, vTime: 146.50 }],
}));

SCENE_HTMLS.set("19", buildPressScene({
  shot: "19", badge: "VIETNAMNET • 2025", badgeCls: "yellow",
  footer: "645,5 TRIỆU / 30 GIÂY ≈ 1,3 TỶ ĐỒNG / PHÚT", footVTime: 318.80,
  // Voice speaks "645,5 triệu" (hl-1) around 320.2s then "gần 1,3 tỷ đồng" (hl-0) around 321.9s
  hlOrder: [{ idx: 1, vTime: 320.20 }, { idx: 0, vTime: 321.90 }],
}));

SCENE_HTMLS.set("22", buildPressScene({
  shot: "22", badge: "BÁO LAO ĐỘNG • 01/2025", badgeCls: "green",
  footer: "2021: CÔNG LÝ NGHỈ SỨC KHỎE • 10/2024: XUÂN BẮC LÀM CỤC TRƯỞNG", footVTime: 380.20,
  hlOrder: [{ idx: 0, vTime: 386.20 }, { idx: 1, vTime: 387.00 }],
}));

SCENE_HTMLS.set("24", buildPressScene({
  shot: "24", badge: "BÁO LAO ĐỘNG • 10/2026", badgeCls: "orange",
  footer: "KHẢI ANH (05/2025) & ĐỖ THANH HẢI (01/10/2026) RỜI VTV", footVTime: 404.20,
  hlOrder: [{ idx: 0, vTime: 403.60 }, { idx: 1, vTime: 404.20 }],
}));

SCENE_HTMLS.set("29", buildPressScene({
  shot: "29", badge: "KENH14 • 11/2019", badgeCls: "yellow",
  footer: "ĐINH TIẾN DŨNG (12 NĂM BIÊN KỊCH): 02:00 SÁNG GỌI SỬA THOẠI", footVTime: 508.50,
  hlOrder: [{ idx: 0, vTime: 503.00 }, { idx: 1, vTime: 503.70 }],
}));

// Tier-1 B-Roll Hero Scenes (17)
SCENE_HTMLS.set("02", buildBrollScene({
  shot: "02",
  topLeft: { text: "TẾT BÍNH NGỌ 2026: TẠM DỪNG", cls: "dark", icon: ICONS.clock, vTime: 11.20, sfx: "pop" },
  botRight: [{ text: "KHẢI ANH & ĐỖ THANH HẢI RỜI VTV", cls: "yellow", icon: ICONS.users, vTime: 15.60, sfx: "ping" }],
}));

SCENE_HTMLS.set("03", buildBrollScene({
  shot: "03",
  botLeft: { text: "HÀNG NGHÌN BÌNH LUẬN TIẾC NUỐI", cls: "pink", icon: ICONS.chat, vTime: 22.50, sfx: "ping" },
}));

SCENE_HTMLS.set("06", buildBrollScene({
  shot: "06",
  topLeft: { text: "2009 • LỤT TỪ NGÃ TƯ ĐƯỜNG PHỐ", cls: "yellow", icon: ICONS.star, vTime: 59.20, sfx: "pop" },
  botRight: [{ text: "VÒNG LUẨN QUẨN 7 NĂM", cls: "orange", icon: ICONS.clock, vTime: 71.80, sfx: "ping" }],
}));

SCENE_HTMLS.set("07", buildBrollScene({
  shot: "07",
  topLeft: { text: "2019: SAU 16 NĂM PHÁT SÓNG", cls: "dark", icon: ICONS.clock, vTime: 75.60, sfx: "pop" },
  botRight: [
    { text: "2020: LÀNG VŨ ĐẠI THỜI HỘI NHẬP", cls: "pink", icon: ICONS.tv, vTime: 80.50, sfx: "pop" },
    { text: "2021: VỘI VÃ ĐƯA TRỞ LẠI", cls: "yellow", icon: ICONS.bolt, vTime: 88.40, sfx: "ping" },
  ],
}));

SCENE_HTMLS.set("08", buildBrollScene({
  shot: "08",
  topLeft: { text: "2022: VẮNG XUÂN BẮC & CÔNG LÝ", cls: "orange", icon: ICONS.alert, vTime: 96.20, sfx: "pop" },
  botRight: [{ text: "2023: CỘT MỐC 20 NĂM • DÀI LÊ THÊ", cls: "yellow", icon: ICONS.film, vTime: 102.80, sfx: "ping" }],
}));

SCENE_HTMLS.set("10", buildBrollScene({
  shot: "10",
  topLeft: { text: "2025: MỜI LẠI DÀN CỰU BINH", cls: "green", icon: ICONS.users, vTime: 125.50, sfx: "pop" },
  botRight: [{ text: "VẪN KHUYẾT NAM TÀO – BẮC ĐẨU", cls: "dark", icon: ICONS.alert, vTime: 131.50, sfx: "warn" }],
}));

SCENE_HTMLS.set("16", buildBrollScene({
  shot: "16",
  topLeft: { text: "2003–2013: CHƯA CÓ TIKTOK", cls: "yellow", icon: ICONS.clock, vTime: 249.00, sfx: "pop" },
  botRight: [{ text: "TỔNG KẾT DƯ LUẬN ĐỘC NHẤT", cls: "green", icon: ICONS.star, vTime: 268.60, sfx: "chime" }],
}));

SCENE_HTMLS.set("20", buildBrollScene({
  shot: "20",
  topLeft: { text: "HÀNG CHỤC TỶ ĐỒNG / TỐI", cls: "yellow", icon: ICONS.bolt, vTime: 330.00, sfx: "pop" },
  botRight: [{ text: "LỒNG GHÉP QUẢNG CÁO LỘ LIỄU", cls: "orange", icon: ICONS.alert, vTime: 346.50, sfx: "warn" }],
}));

SCENE_HTMLS.set("21", buildBrollScene({
  shot: "21",
  topLeft: { text: "TẬP THỂ ĐỘC BẢN > 20 NĂM", cls: "green", icon: ICONS.users, vTime: 360.80, sfx: "pop" },
  seqPills: [
    { text: "NGỌC HOÀNG QUỐC KHÁNH", cls: "yellow", icon: ICONS.star, vTime: 367.20 },
    { text: "NAM TÀO XUÂN BẮC • BẮC ĐẨU CÔNG LÝ", cls: "pink", icon: ICONS.star, vTime: 369.80 },
    { text: "CHÍ TRUNG • TỰ LONG • QUANG THẮNG • VÂN DUNG", cls: "green", icon: ICONS.users, vTime: 374.10 },
  ],
}));

SCENE_HTMLS.set("23", buildBrollScene({
  shot: "23",
  botLeft: { text: "TUỔI NGOÀI 60 • TẬP KỊCH THÂU ĐÊM", cls: "dark", icon: ICONS.clock, vTime: 394.00, sfx: "ping" },
}));

SCENE_HTMLS.set("25", buildBrollScene({
  shot: "25",
  topLeft: { text: "GIỐNG CŨ → \"BẢN SAO LỖI\"", cls: "pink", icon: ICONS.cross, vTime: 419.80, sfx: "pop" },
  botRight: [{ text: "KHÁC ĐI → \"MẤT CHẤT\"", cls: "orange", icon: ICONS.alert, vTime: 422.30, sfx: "warn" }],
}));

SCENE_HTMLS.set("27", buildBrollScene({
  shot: "27",
  topLeft: { text: "KHÔNG ĐỔ LỖI PHIẾN DIỆN", cls: "green", icon: ICONS.check, vTime: 462.70, sfx: "pop" },
  botRight: [{ text: "CÁI GIÁ TƯỢNG ĐÀI QUÁ LÂU", cls: "yellow", icon: ICONS.clock, vTime: 472.50, sfx: "ping" }],
}));

SCENE_HTMLS.set("33", buildBrollScene({
  shot: "33",
  topLeft: { text: "ĐIỂM DỪNG VÀNG #1: NĂM 2019", cls: "yellow", icon: ICONS.star, vTime: 571.50, sfx: "chime" },
  botRight: [
    { text: "SAU 16 NĂM PHÁT SÓNG", cls: "dark", icon: ICONS.clock, vTime: 573.40, sfx: "pop" },
    { text: "KÝ ỨC VẸN NGUYÊN RỰC RỠ", cls: "green", icon: ICONS.check, vTime: 587.80, sfx: "ping" },
  ],
}));

SCENE_HTMLS.set("34", buildBrollScene({
  shot: "34",
  topLeft: { text: "ĐIỂM DỪNG VÀNG #2: GALA 20 NĂM (2023)", cls: "pink", icon: ICONS.star, vTime: 591.50, sfx: "chime" },
  botRight: [{ text: "NSND CÔNG LÝ & ĐỒNG NGHIỆP", cls: "yellow", icon: ICONS.users, vTime: 596.00, sfx: "ping" }],
}));

SCENE_HTMLS.set("37", buildBrollScene({
  shot: "37",
  topLeft: { text: "QUẢNG TRƯỜNG MÙA XUÂN 2026", cls: "orange", icon: ICONS.tv, vTime: 641.20, sfx: "pop" },
  botRight: [{ text: "NỬA CŨ NỬA MỚI", cls: "dark", icon: ICONS.alert, vTime: 649.80, sfx: "ping" }],
}));

SCENE_HTMLS.set("38", buildBrollScene({
  shot: "38",
  topLeft: { text: "TRÂN TRỌNG > 20 NĂM CỐNG HIẾN", cls: "green", icon: ICONS.star, vTime: 660.20, sfx: "chime" },
  botRight: [{ text: "KÝ ỨC ĐÊM 30 TẾT", cls: "yellow", icon: ICONS.users, vTime: 666.50, sfx: "ping" }],
}));

SCENE_HTMLS.set("39", buildBrollScene({
  shot: "39",
  topLeft: { text: "CÚI CHÀO TRONG TIẾNG VỖ TAY", cls: "yellow", icon: ICONS.star, vTime: 678.00, sfx: "chime" },
  botRight: [{ text: "TRỌN VẸN SỨ MỆNH LỊCH SỬ", cls: "green", icon: ICONS.check, vTime: 685.60, sfx: "ping" }],
}));

// Tier-2 Full Motion 2.5D Scenes (18)

// #04 Domino Stage Collapse
SCENE_HTMLS.set("04", renderStandard25dScene({
  shot: "04",
  banner: "VÌ SAO KHÔNG DỪNG Ở ĐỈNH CAO?",
  imgFile: "shot04_domino_stage_collapse.png",
  imgBox: "left:430px;top:148px;width:1060px;height:740px;",
  shadowBox: "left:490px;bottom:142px;width:940px;height:82px;",
  pills: [
    { text: "ĐỈNH CAO", cls: "green", icon: ICONS.star, pos: "left:84px;top:210px;", vTime: 35.20, sfx: "chime", from: { x: -24, scale: 0.9 } },
    { text: "CHẮP VÁ • TRANH CÃI • KIỆT SỨC", cls: "orange", icon: ICONS.alert, pos: "right:84px;bottom:48px;", vTime: 39.20, sfx: "thump", from: { x: 26, scale: 0.92 } },
  ],
  svgLayer: `
    <g id="s04-rays" stroke="#F5C518" stroke-width="5" stroke-linecap="round" opacity="0.55">
      <line x1="780" y1="165" x2="730" y2="120"/>
      <line x1="900" y1="145" x2="900" y2="100"/>
      <line x1="1020" y1="165" x2="1070" y2="120"/>
    </g>
    <circle id="s04-shock" cx="1220" cy="680" r="60" fill="none" stroke="#B83B0B" stroke-width="6" stroke-dasharray="14 10" opacity="0"/>
  `,
  extraJs: `
    tl.to(q('#s04-shock'), { attr: { r: 210 }, opacity: 0.48, duration: 0.75, ease: 'power2.out' }, 12.20);
    tl.to(q('#s04-shock'), { opacity: 0, duration: 0.45 }, 13.00);
    for (let k = 0; k < 5; k++) {
      tl.to(q('#s04-rays'), { opacity: 0.25, duration: 1.5, ease: 'sine.inOut' }, 0.6 + k * 3.0);
      tl.to(q('#s04-rays'), { opacity: 0.75, duration: 1.5, ease: 'sine.inOut' }, 2.1 + k * 3.0);
    }
  `,
}));

// #05 Editorial Sources Desk
SCENE_HTMLS.set("05", renderStandard25dScene({
  shot: "05",
  banner: "TỔNG HỢP TỪ NHIỀU NGUỒN",
  imgFile: "shot05_editorial_sources_desk.png",
  imgBox: "left:440px;top:144px;width:1040px;height:820px;",
  shadowBox: "left:510px;bottom:84px;width:900px;height:86px;",
  pills: [
    { text: "MỜI COMMENT ĐÍNH CHÍNH", cls: "green", icon: ICONS.chat, pos: "right:84px;bottom:48px;", vTime: 51.20, sfx: "ping", from: { y: 20, scale: 0.92 } },
  ],
  svgLayer: `
    <path id="s05-arc1" d="M 320 520 Q 520 350 720 430" fill="none" stroke="#136636" stroke-width="6" stroke-dasharray="14 10"/>
    <path id="s05-arc2" d="M 1600 440 Q 1420 290 1220 390" fill="none" stroke="#B83B0B" stroke-width="6" stroke-dasharray="14 10"/>
    <circle cx="1125" cy="740" r="18" fill="#F5C518" id="s05-ping" opacity="0.5"/>
  `,
  extraJs: `
    drawPath('#s05-arc1', 0.90, 0.90);
    drawPath('#s05-arc2', 1.40, 0.90);
    tl.to(q('#s05-ping'), { scale: 2.8, opacity: 0, svgOrigin: '1125 740', duration: 1.4, ease: 'power2.out', repeat: 4, repeatDelay: 0.4 }, 1.2);
  `,
}));

// #12 Golden Stage & Pause Gate (2003-2016 + 2020) — A1=PA1 & A2=PA1
SCENE_HTMLS.set("12", renderStandard25dScene({
  shot: "12",
  banner: "VÒNG XOÁY: 2003 – 2020",
  imgFile: "shot12_golden_stage_pause_gate.png",
  imgBox: "left:390px;top:148px;width:1140px;height:820px;",
  shadowBox: "left:450px;bottom:82px;width:1020px;height:88px;",
  camDriftCfg: { scale: 1.045, x: -32, y: -4, bobY: -10, bobRot: 0.8 },
  pills: [
    { text: "2003 – 2016 • HOÀNG KIM", cls: "yellow", icon: ICONS.star, pos: "left:76px;top:184px;", vTime: 153.50, sfx: "chime", from: { x: -24, scale: 0.92 } },
    { text: "2020 • TẠM DỪNG SAU 16 NĂM", cls: "pink", icon: ICONS.clock, pos: "right:76px;bottom:48px;", vTime: 167.00, sfx: "ping", from: { x: 24, scale: 0.92 } },
  ],
  svgLayer: `
    <polygon id="s12-beam" points="560,260 440,680 860,680" fill="#F5C518" opacity="0.14"/>
    <path id="s12-bridge" d="M 860 660 L 1140 730" fill="none" stroke="#136636" stroke-width="7" stroke-dasharray="16 10"/>
  `,
  extraJs: `
    drawPath('#s12-bridge', 11.50, 1.10);
  `,
}));

// #13 Fading Applause Meter (2021-2024)
SCENE_HTMLS.set("13", renderStandard25dScene({
  shot: "13",
  banner: "HÀO QUANG SỤT GIẢM (2021 – 2024)",
  imgFile: "shot13_fading_applause_meter.png",
  imgBox: "left:475px;top:150px;width:970px;height:815px;",
  shadowBox: "left:540px;bottom:84px;width:840px;height:84px;",
  pills: [
    { text: "2021–2023 • DÀI DÒNG", cls: "cream", icon: ICONS.clock, pos: "left:78px;bottom:48px;", vTime: 180.00, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "2024 • THAY MÁU BỊ CHÊ", cls: "orange", icon: ICONS.alert, pos: "right:78px;bottom:48px;", vTime: 191.50, sfx: "warn", from: { x: 24, scale: 0.92 } },
  ],
  svgLayer: `
    <g id="s13-needle" stroke="#B83B0B" stroke-width="9" stroke-linecap="round">
      <line x1="895" y1="435" x2="835" y2="335"/>
    </g>
    <circle cx="1195" cy="645" r="56" fill="none" stroke="#F06CA8" stroke-width="5" stroke-dasharray="10 8" id="s13-crackring" opacity="0"/>
  `,
  extraJs: `
    tl.to(q('#s13-needle'), { rotation: 62, duration: 2.4, ease: 'power2.inOut', svgOrigin: '895 435' }, 14.50);
    tl.to(q('#s13-crackring'), { opacity: 0.72, scale: 1.35, svgOrigin: '1195 645', duration: 0.7, ease: 'power2.out' }, 15.10);
  `,
}));

// #14 Final Clapper Broadcast (2025-2027)
SCENE_HTMLS.set("14", renderStandard25dScene({
  shot: "14",
  banner: "2025 – 2027: ĐỐI DIỆN CÁI KẾT",
  imgFile: "shot14_final_clapper_broadcast.png",
  imgBox: "left:525px;top:148px;width:870px;height:820px;",
  shadowBox: "left:565px;bottom:84px;width:790px;height:84px;",
  pills: [
    { text: "2025 CỨU VÃN • 2026–2027 DỪNG", cls: "yellow", icon: ICONS.tv, pos: "left:78px;bottom:48px;", vTime: 202.80, sfx: "pop", from: { x: -24, scale: 0.92 } },
  ],
  svgLayer: `
    <g id="s14-rec">
      <circle cx="510" cy="245" r="14" fill="#B83B0B"/>
      <text x="536" y="255" font-size="28" font-weight="900" fill="#B83B0B">ON AIR</text>
    </g>
  `,
  extraHtml: `
    <div id="s14-stamp" class="wax-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="right:88px;bottom:48px;">KHÉP LẠI?</div>
  `,
  extraJs: `
    tl.set(q('#s14-stamp'), { rotation: -6, autoAlpha: 0 }, 0);
    tl.fromTo(q('#s14-stamp'), { autoAlpha: 0, scale: 1.35, rotation: -12 }, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.42, ease: 'back.out(1.6)' }, 22.00);
    for (let k = 0; k < 10; k++) {
      tl.to(q('#s14-rec'), { opacity: 0.25, duration: 0.7 }, k * 2.4);
      tl.to(q('#s14-rec'), { opacity: 1.0, duration: 0.7 }, k * 2.4 + 0.7);
    }
  `,
}));
queueSfx(SHOT_MAP["14"].vin, 22.00, "thump");

// #15 Detective Board: 4 Nguyên Nhân Cấu Trúc Thời Đại
SCENE_HTMLS.set("15", renderStandard25dScene({
  shot: "15",
  banner: "4 NGUYÊN NHÂN CẤU TRÚC THỜI ĐẠI",
  imgFile: "retro_crt_tv_stage.png",
  imgBox: "left:655px;top:280px;width:610px;height:560px;",
  shadowBox: "left:680px;top:805px;width:560px;height:66px;",
  pills: [
    { text: "1. MẠNG XÃ HỘI", cls: "yellow", pos: "left:90px;top:210px;", vTime: 239.40, sfx: "pop", from: { x: -24, scale: 0.9 } },
    { text: "2. QUẢNG CÁO", cls: "pink", pos: "right:90px;top:210px;", vTime: 239.90, sfx: "pop", from: { x: 24, scale: 0.9 } },
    { text: "3. NHÂN SỰ ĐỘC BẢN", cls: "green", pos: "left:90px;bottom:92px;", vTime: 240.40, sfx: "pop", from: { x: -24, scale: 0.9 } },
    { text: "4. SÓNG QUỐC GIA", cls: "orange", pos: "right:90px;bottom:92px;", vTime: 240.90, sfx: "ping", from: { x: 24, scale: 0.9 } },
  ],
  svgLayer: `
    <path id="s15-w1" d="M 760 510 L 390 265" fill="none" stroke="#E85A1F" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round"/>
    <path id="s15-w2" d="M 1160 510 L 1540 265" fill="none" stroke="#E85A1F" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round"/>
    <path id="s15-w3" d="M 760 660 L 420 920" fill="none" stroke="#E85A1F" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round"/>
    <path id="s15-w4" d="M 1160 660 L 1500 920" fill="none" stroke="#E85A1F" stroke-width="7" stroke-dasharray="14 10" stroke-linecap="round"/>
    <circle cx="390" cy="265" r="10" fill="#B83B0B"/><circle cx="1540" cy="265" r="10" fill="#B83B0B"/>
    <circle cx="420" cy="920" r="10" fill="#B83B0B"/><circle cx="1500" cy="920" r="10" fill="#B83B0B"/>
  `,
  extraJs: `
    drawPath('#s15-w1', 11.10, 0.55);
    drawPath('#s15-w2', 11.60, 0.55);
    drawPath('#s15-w3', 12.10, 0.55);
    drawPath('#s15-w4', 12.60, 0.55);
  `,
}));

// #17 SVG DataViz Chart + Nồi Canh Hâm Lại
SCENE_HTMLS.set("17", renderStandard25dScene({
  shot: "17",
  banner: "CHẬM NHỊP TRUYỀN HÌNH: NỒI CANH HÂM LẠI",
  imgFile: "reheated_soup_pot.png",
  imgBox: "right:88px;top:175px;width:680px;height:735px;",
  shadowBox: "right:126px;bottom:130px;width:600px;height:76px;",
  pills: [
    { text: "MXH: < 12 GIỜ", cls: "pink", icon: ICONS.bolt, pos: "left:195px;top:215px;", vTime: 276.10, sfx: "pop", from: { y: -16, scale: 0.9 } },
    { text: "GIAO THỪA: 365 NGÀY", cls: "cream", icon: ICONS.clock, pos: "left:195px;bottom:235px;", vTime: 287.30, sfx: "pop", from: { y: 16, scale: 0.9 } },
    { text: "TREND ĐÃ NGUỘI LẠNH", cls: "orange", icon: ICONS.alert, pos: "right:172px;bottom:48px;", vTime: 294.50, sfx: "warn", from: { y: 18, scale: 0.92 } },
  ],
  svgLayer: `
    <g stroke="#0F0F0F" stroke-width="7" stroke-linecap="round">
      <line x1="145" y1="880" x2="1080" y2="880"/>
      <line x1="145" y1="210" x2="145" y2="880"/>
    </g>
    <path id="s17-fast" d="M 165 830 Q 320 300 490 278 T 1030 260" fill="none" stroke="#F06CA8" stroke-width="11" stroke-linecap="round"/>
    <path id="s17-slow" d="M 165 855 L 870 848 L 1030 630" fill="none" stroke="#136636" stroke-width="9" stroke-dasharray="18 14" stroke-linecap="round"/>
  `,
  extraJs: `
    drawPath('#s17-fast', 3.90, 1.35);
    drawPath('#s17-slow', 15.10, 1.65);
  `,
}));

// #18 Golden Piggy Bank + Live Odometer (1,29 TỶ / PHÚT)
{
  const s18 = SHOT_MAP["18"];
  const n = "18";
  const st = s18.vin;
  const dur = s18.dur;
  const hdrVar = regVar("s18_hdr", "Cảnh 18 — Tiêu đề", "VÒNG KIM CÔ MANG TÊN QUẢNG CÁO");
  const cardVar = regVar("s18_c1", "Cảnh 18 — Thẻ vàng", "CON GÀ ĐẺ TRỨNG VÀNG");
  const odoLblVar = regVar("s18_odo_lbl", "Cảnh 18 — Nhãn số", "DOANH THU QUẢNG CÁO / PHÚT");
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 4.50, "ping");
  queueSfx(st, 9.70, "chime");

  const bodyHtml = `
    <div id="s18-cam" data-layout-allow-overlap style="position:absolute;inset:0;z-index:4;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
        <circle cx="515" cy="570" r="360" fill="#F5C518" opacity="0.12"/>
        <g id="s18-orbit">
          <circle cx="205" cy="360" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="845" cy="330" r="20" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="810" cy="790" r="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
        </g>
      </svg>
      <div class="stage-shadow" id="s18-sh" data-layout-allow-overlap style="left:135px;bottom:108px;width:740px;height:82px;"></div>
      <img class="ill-img" id="s18-ill" src="../assets/illustrations/golden_piggy_ring.png" alt="Heo Vàng Quảng Cáo" data-layout-allow-overlap data-layout-allow-occlusion style="left:115px;top:170px;width:790px;height:780px;"/>
      <div id="s18-card-top" class="cm-card featured" data-layout-allow-overlap data-layout-allow-occlusion style="right:100px;top:290px;width:820px;padding:34px 40px;background:#F5C518;">
        <div style="display:flex;align-items:center;gap:18px;font-size:40px;font-weight:900;color:#0F0F0F;">${ICONS.star}<span data-var-text="${cardVar}">CON GÀ ĐẺ TRỨNG VÀNG</span></div>
      </div>
      <div id="s18-card-odo" class="cm-card" data-layout-allow-overlap data-layout-allow-occlusion style="right:100px;top:520px;width:820px;padding:38px 44px;background:#0F0F0F;color:#F5C518;">
        <div style="font-size:24px;font-weight:800;color:#EFE9D9;letter-spacing:0.05em;margin-bottom:14px;" data-var-text="${odoLblVar}">DOANH THU QUẢNG CÁO / PHÚT</div>
        <div id="s18-odo-val" style="font-family:'JetBrains Mono',monospace;font-size:78px;font-weight:800;line-height:1.05;color:#F5C518;">0,00 TỶ / PHÚT</div>
      </div>
    </div>
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="s18-hdr" data-layout-allow-overlap><span data-var-text="${hdrVar}">VÒNG KIM CÔ MANG TÊN QUẢNG CÁO</span></div></div>
  `;

  const scriptInner = `
    camDrift('#s18-cam', 1.03, 0, -6);
    popIn('#s18-hdr', 0.14, { y: -22, scale: 0.93 }, { y: 0, scale: 1 }, 0.40);
    tl.fromTo(q('#s18-ill'), { y: 36, scale: 0.88, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.56, ease: 'back.out(1.3)' }, 0.16);
    livingIdle('#s18-ill', '#s18-sh', 0.85, -14, 1.3, 3.4);
    spinSvg('#s18-orbit', 110, '515 570', 0);
    popIn('#s18-card-odo', 4.30, { x: 28, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
    const ctr = { v: 0 };
    const odoEl = q('#s18-odo-val');
    tl.to(ctr, {
      v: 1.29, duration: 2.2, ease: 'power2.out',
      onUpdate: () => { if (odoEl) odoEl.textContent = ctr.v.toFixed(2).replace('.', ',') + ' TỶ / PHÚT'; }
    }, 4.70);
    popIn('#s18-card-top', 9.70, { x: 28, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
  `;

  SCENE_HTMLS.set(n, wrapSceneHtml({ numStr: n, title: s18.title, dur, bodyHtml, scriptInner }));
}

// #26 Industrial Vise Clamping Script
SCENE_HTMLS.set("26", renderStandard25dScene({
  shot: "26",
  banner: "NGHỊCH LÝ SÓNG QUỐC GIA",
  imgFile: "shot26_industrial_vise_script.png",
  imgBox: "left:525px;top:144px;width:870px;height:820px;",
  shadowBox: "left:595px;bottom:84px;width:730px;height:84px;",
  pills: [
    { text: "ĐÒI GAI GÓC", cls: "orange", icon: ICONS.bolt, pos: "left:78px;top:310px;", vTime: 431.00, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "ĐÒI AN TOÀN", cls: "green", icon: ICONS.check, pos: "right:78px;top:310px;", vTime: 437.50, sfx: "pop", from: { x: 24, scale: 0.92 } },
    { text: "LƯNG CHỪNG • KHÓ GIỮ GEN Z", cls: "dark", icon: ICONS.alert, pos: "left:620px;bottom:44px;", vTime: 455.00, sfx: "warn", from: { y: 20, scale: 0.92 } },
  ],
  svgLayer: `
    <g id="s26-pressL" stroke="#B83B0B" stroke-width="8" stroke-linecap="round" fill="none">
      <line x1="360" y1="530" x2="540" y2="530"/><polyline points="512,504 540,530 512,556"/>
    </g>
    <g id="s26-pressR" stroke="#136636" stroke-width="8" stroke-linecap="round" fill="none">
      <line x1="1560" y1="530" x2="1380" y2="530"/><polyline points="1408,504 1380,530 1408,556"/>
    </g>
  `,
  extraJs: `
    for (let k = 0; k < 6; k++) {
      const bt = 6.5 + k * 4.2;
      tl.to(q('#s26-pressL'), { x: 30, duration: 1.2, ease: 'power2.inOut' }, bt);
      tl.to(q('#s26-pressL'), { x: 0, duration: 1.2, ease: 'sine.out' }, bt + 1.2);
      tl.to(q('#s26-pressR'), { x: -30, duration: 1.2, ease: 'power2.inOut' }, bt);
      tl.to(q('#s26-pressR'), { x: 0, duration: 1.2, ease: 'sine.out' }, bt + 1.2);
    }
  `,
}));

// #28 Director Chair & Stretched Reel
SCENE_HTMLS.set("28", renderStandard25dScene({
  shot: "28",
  banner: "ĐỖ THANH HẢI: MUỐN DỪNG TỪ MỐC 10 NĂM",
  imgFile: "shot28_director_chair_stretched_reel.png",
  imgBox: "left:525px;top:146px;width:870px;height:820px;",
  shadowBox: "left:595px;bottom:84px;width:730px;height:84px;",
  pills: [
    { text: "5 SỐ → 10 NĂM", cls: "green", icon: ICONS.film, pos: "left:78px;top:245px;", vTime: 481.00, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "ÁP LỰC HÀNG CHỤC TRIỆU KHÁN GIẢ", cls: "dark", icon: ICONS.users, pos: "right:78px;bottom:48px;", vTime: 488.80, sfx: "ping", from: { y: 20, scale: 0.92 } },
    { text: "KÉO THÊM +5 → +5 NĂM", cls: "pink", icon: ICONS.clock, pos: "right:78px;top:245px;", vTime: 492.60, sfx: "warn", from: { x: 24, scale: 0.92 } },
  ],
  svgLayer: `
    <path id="s28-line" d="M 380 285 L 550 285 M 1370 285 L 1540 285" fill="none" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="10 8" opacity="0.5"/>
  `,
  extraJs: `drawPath('#s28-line', 5.20, 0.9);`,
}));

// #30 PGS.TS Nguyễn Thị Minh Thái Quote + Warm Tet Lamp
{
  const s30 = SHOT_MAP["30"];
  const n = "30";
  const st = s30.vin;
  const dur = s30.dur;
  const qBadgeVar = regVar("s30_qb", "Cảnh 30 — Tác giả trích dẫn", "PGS.TS NGUYỄN THỊ MINH THÁI • KARL MARX");
  const qFootVar = regVar("s30_qf", "Cảnh 30 — Ghi chú trích dẫn", "Kết nối nhiều thế hệ gia đình Việt suốt hơn 20 năm.");
  const pillVar = regVar("s30_p", "Cảnh 30 — Nhãn đèn ấm", "KÝ ỨC ĐÊM GIAO THỪA");
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 6.20, "sparkle");
  queueSfx(st, 13.20, "chime");

  const bodyHtml = `
    <div id="s30-cam" data-layout-allow-overlap style="position:absolute;inset:0;z-index:4;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
        <circle cx="1450" cy="480" r="340" fill="#F5C518" opacity="0.16" id="s30-glow"/>
      </svg>
      <div class="stage-shadow" id="s30-sh" data-layout-allow-overlap style="right:108px;bottom:146px;width:690px;height:78px;"></div>
      <img class="ill-img" id="s30-ill" src="../assets/illustrations/warm_tet_lamp.png" alt="Ngọn đèn ấm đêm Giao thừa" data-layout-allow-overlap data-layout-allow-occlusion style="right:74px;top:145px;width:760px;height:710px;"/>
      <div id="s30-qcard" class="cm-card featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:90px;top:215px;width:960px;padding:54px 58px;">
        <div style="font-size:26px;font-weight:900;color:#136636;letter-spacing:0.03em;margin-bottom:28px;" data-var-text="${qBadgeVar}">PGS.TS NGUYỄN THỊ MINH THÁI • KARL MARX</div>
        <div style="font-size:48px;font-weight:900;line-height:1.38;color:#0F0F0F;">
          “Người ta chỉ có thể
          <span id="s30-qhl" style="background:linear-gradient(#F5C518,#F5C518) left center / 0% 100% no-repeat;padding:4px 10px;border-radius:10px;-webkit-box-decoration-break:clone;box-decoration-break:clone;">giã từ quá khứ một cách vui vẻ bằng tiếng cười</span>”
        </div>
        <div style="margin-top:34px;padding-top:26px;border-top:3px dashed rgba(15,15,15,0.22);font-size:28px;font-weight:800;color:#2A2A2A;" data-var-text="${qFootVar}">Kết nối nhiều thế hệ gia đình Việt suốt hơn 20 năm.</div>
      </div>
    </div>
    <div class="cm-hpill green" id="s30-p" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:112px;bottom:48px;z-index:9;">${ICONS.star}<span data-var-text="${pillVar}">KÝ ỨC ĐÊM GIAO THỪA</span></div>
  `;

  const scriptInner = `
    camDrift('#s30-cam', 1.028, 0, -4);
    popIn('#s30-qcard', 0.25, { y: 24, scale: 0.95 }, { y: 0, scale: 1 }, 0.48);
    tl.fromTo(q('#s30-ill'), { y: 30, scale: 0.9, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.56, ease: 'back.out(1.25)' }, 0.20);
    livingIdle('#s30-ill', '#s30-sh', 0.90, -10, 0.8, 3.8);
    tl.to(q('#s30-qhl'), { backgroundSize: '100% 100%', duration: 1.25, ease: 'power2.out' }, 6.20);
    popIn('#s30-p', 13.20, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.38);
    for (let k = 0; k < 4; k++) {
      tl.to(q('#s30-glow'), { opacity: 0.24, duration: 1.8, ease: 'sine.inOut' }, 1 + k * 3.6);
      tl.to(q('#s30-glow'), { opacity: 0.12, duration: 1.8, ease: 'sine.inOut' }, 2.8 + k * 3.6);
    }
  `;

  SCENE_HTMLS.set(n, wrapSceneHtml({ numStr: n, title: s30.title, dur, bodyHtml, scriptInner }));
}

// #31 Interlocked Trap Gears
SCENE_HTMLS.set("31", renderStandard25dScene({
  shot: "31",
  banner: "BẪY TÂM LÝ CHUNG",
  imgFile: "shot31_interlocked_trap_gears.png",
  imgBox: "left:430px;top:152px;width:1060px;height:795px;",
  shadowBox: "left:510px;bottom:84px;width:900px;height:88px;",
  camDriftCfg: { bobY: -6, bobRot: 0.7 },
  pills: [
    { text: "KHÁN GIẢ: CHÊ ↔ NHỚ", cls: "pink", icon: ICONS.users, pos: "left:78px;bottom:48px;", vTime: 542.00, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "NHÀ ĐÀI: SỢ MẤT RATING", cls: "yellow", icon: ICONS.tv, pos: "right:78px;bottom:48px;", vTime: 546.20, sfx: "warn", from: { x: 24, scale: 0.92 } },
  ],
  svgLayer: `
    <path id="s31-cycle1" d="M 380 420 A 210 210 0 0 1 560 225" fill="none" stroke="#F06CA8" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
    <path id="s31-cycle2" d="M 1540 420 A 210 210 0 0 0 1360 225" fill="none" stroke="#136636" stroke-width="8" stroke-dasharray="14 10" stroke-linecap="round"/>
  `,
  extraJs: `
    drawPath('#s31-cycle1', 4.60, 0.9);
    drawPath('#s31-cycle2', 8.80, 0.9);
  `,
}));

// #32 Velvet Stage Curtain & Remote (Global TV Law)
{
  const s32 = SHOT_MAP["32"];
  const n = "32";
  const st = s32.vin;
  const dur = s32.dur;
  const hdrVar = regVar("s32_hdr", "Cảnh 32 — Tiêu đề", "QUY LUẬT TRUYỀN HÌNH TOÀN CẦU");
  const c1Var = regVar("s32_c1", "Cảnh 32 — Quy luật đúng", "HẠ MÀN KHI CÒN MUỐN XEM THÊM");
  const c2Var = regVar("s32_c2", "Cảnh 32 — Cảnh báo tắt TV", "ĐỪNG ĐỢI KHÁN GIẢ TỰ TẮT TV");
  queueSfx(st, 0.05, "whoosh");
  queueSfx(st, 7.50, "chime");
  queueSfx(st, 9.50, "warn");

  const bodyHtml = `
    <div id="s32-cam" data-layout-allow-overlap style="position:absolute;inset:0;z-index:4;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
        <circle cx="510" cy="540" r="340" fill="#F5C518" opacity="0.11"/>
        <path id="s32-ir1" d="M 450 425 Q 510 385 570 425" fill="none" stroke="#136636" stroke-width="7" stroke-linecap="round" opacity="0"/>
        <path id="s32-ir2" d="M 420 385 Q 510 330 600 385" fill="none" stroke="#136636" stroke-width="6" stroke-linecap="round" opacity="0"/>
      </svg>
      <div class="stage-shadow" id="s32-sh" data-layout-allow-overlap style="left:135px;bottom:116px;width:710px;height:78px;"></div>
      <img class="ill-img" id="s32-ill" src="../assets/illustrations/velvet_stage_curtain_remote.png" alt="Màn Nhung Sân Khấu" data-layout-allow-overlap data-layout-allow-occlusion style="left:110px;top:172px;width:765px;height:760px;"/>
      <div id="s32-card1" class="cm-card featured" data-layout-allow-overlap data-layout-allow-occlusion style="right:96px;top:290px;width:855px;padding:38px 42px;background:#136636;color:#EFE9D9;">
        <div style="display:flex;align-items:center;gap:18px;font-size:36px;font-weight:900;line-height:1.22;">${ICONS.check}<span data-var-text="${c1Var}">HẠ MÀN KHI CÒN MUỐN XEM THÊM</span></div>
      </div>
      <div id="s32-card2" class="cm-card" data-layout-allow-overlap data-layout-allow-occlusion style="right:96px;top:525px;width:855px;padding:38px 42px;background:#F7EFE0;color:#0F0F0F;">
        <div style="display:flex;align-items:center;gap:18px;font-size:36px;font-weight:900;line-height:1.22;">${ICONS.cross}<span data-var-text="${c2Var}">ĐỪNG ĐỢI KHÁN GIẢ TỰ TẮT TV</span></div>
      </div>
    </div>
    <div class="fm-title-wrap" data-layout-allow-overlap><div class="fm-title-banner" id="s32-hdr" data-layout-allow-overlap><span data-var-text="${hdrVar}">QUY LUẬT TRUYỀN HÌNH TOÀN CẦU</span></div></div>
  `;

  const scriptInner = `
    camDrift('#s32-cam', 1.03, 0, -5);
    popIn('#s32-hdr', 0.14, { y: -22, scale: 0.93 }, { y: 0, scale: 1 }, 0.40);
    tl.fromTo(q('#s32-ill'), { y: 34, scale: 0.89, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.54, ease: 'back.out(1.3)' }, 0.16);
    livingIdle('#s32-ill', '#s32-sh', 0.85, -10, 0.9, 3.5);
    popIn('#s32-card1', 7.50, { x: 28, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
    popIn('#s32-card2', 9.50, { x: 28, scale: 0.94 }, { x: 0, scale: 1 }, 0.40);
    tl.to(q('#s32-ir1'), { opacity: 0.9, duration: 0.5 }, 7.60);
    tl.to(q('#s32-ir2'), { opacity: 0.8, duration: 0.5 }, 7.85);
  `;

  SCENE_HTMLS.set(n, wrapSceneHtml({ numStr: n, title: s32.title, dur, bodyHtml, scriptInner }));
}

// #35 Railway Switch Lever (2023 vs 2024-2026)
SCENE_HTMLS.set("35", renderStandard25dScene({
  shot: "35",
  banner: "NẾU HẠ MÀN ĐÚNG ĐÊM GIAO THỪA 2023",
  imgFile: "shot35_railway_switch_lever.png",
  imgBox: "left:435px;top:148px;width:1050px;height:815px;",
  shadowBox: "left:510px;bottom:84px;width:900px;height:86px;",
  pills: [
    { text: "2023: LỜI CHÀO TRANG TRỌNG", cls: "green", icon: ICONS.check, pos: "right:76px;top:195px;", vTime: 603.20, sfx: "chime", from: { x: 24, scale: 0.92 } },
    { text: "TRÁNH TRƯỢT DÀI 2024–2026", cls: "orange", icon: ICONS.cross, pos: "right:76px;bottom:48px;", vTime: 608.00, sfx: "warn", from: { x: 24, scale: 0.92 } },
  ],
  svgLayer: `
    <circle cx="1115" cy="405" r="14" fill="#136636" id="s35-gdot" opacity="0.2"/>
    <circle cx="1290" cy="790" r="14" fill="#B83B0B" id="s35-rdot" opacity="0.2"/>
  `,
  extraJs: `
    tl.to(q('#s35-gdot'), { opacity: 0.95, scale: 1.5, svgOrigin: '1115 405', duration: 0.6 }, 0.7);
    tl.to(q('#s35-rdot'), { opacity: 0.95, scale: 1.5, svgOrigin: '1290 790', duration: 0.6 }, 5.4);
  `,
}));

// #36 Iceberg Cutaway (Mòn Di Sản vs Tê Liệt Format Mới)
SCENE_HTMLS.set("36", renderStandard25dScene({
  shot: "36",
  banner: "CÁI GIÁ ĐẮT NHẤT CỦA SỰ CHẦN CHỪ",
  imgFile: "shot36_iceberg_legacy_cutaway.png",
  imgBox: "left:555px;top:142px;width:810px;height:860px;",
  shadowBox: "left:635px;bottom:62px;width:650px;height:68px;",
  pills: [
    { text: "MÒN DI SẢN CŨ", cls: "yellow", icon: ICONS.alert, pos: "left:84px;top:240px;", vTime: 623.00, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "TÊ LIỆT SÁNG TẠO FORMAT MỚI", cls: "green", icon: ICONS.bolt, pos: "right:76px;bottom:48px;", vTime: 625.00, sfx: "warn", from: { x: 24, scale: 0.92 } },
  ],
  svgLayer: `
    <path id="s36-wave" d="M 380 450 Q 520 420 660 450 T 940 450 T 1220 450 T 1540 450" fill="none" stroke="#136636" stroke-width="6" stroke-dasharray="18 12" opacity="0.45"/>
  `,
  extraJs: `
    tl.fromTo(q('#s36-wave'), { x: -40 }, { x: 40, duration: 9.0, ease: 'sine.inOut' }, 0);
    tl.to(q('#s36-wave'), { x: -20, duration: 9.0, ease: 'sine.inOut' }, 9.0);
  `,
}));

// #40 Open Future Stage Book (Zoom-out Reveal)
SCENE_HTMLS.set("40", renderStandard25dScene({
  shot: "40",
  banner: "KHÉP LẠI ĐỂ MỞ RA TƯƠNG LAI",
  imgFile: "open_future_stage_book.png",
  imgBox: "left:560px;top:175px;width:800px;height:690px;",
  shadowBox: "left:620px;bottom:145px;width:680px;height:78px;",
  camDriftCfg: { scale: 1.0, x: 0, y: 0, bobY: -12, bobRot: 0.9 },
  pills: [
    { text: "KHÔNG GIAN CHO BIỂU TƯỢNG GIAO THỪA MỚI", cls: "dark", icon: ICONS.star, pos: "left:470px;bottom:44px;", vTime: 697.80, sfx: "chime", from: { y: 20, scale: 0.93 } },
  ],
  svgLayer: `
    <g id="s40-stars" fill="#F5C518" stroke="#0F0F0F" stroke-width="3">
      <polygon points="960,180 972,212 1004,224 972,236 960,268 948,236 916,224 948,212"/>
      <circle cx="510" cy="390" r="14" fill="#F06CA8"/>
      <circle cx="1410" cy="390" r="14" fill="#136636"/>
    </g>
  `,
  extraJs: `
    tl.fromTo(q('#s40-cam'), { scale: 1.10 }, { scale: 1.0, duration: 2.2, ease: 'power2.out' }, 0);
    spinSvg('#s40-stars', 18, '960 440', 0);
  `,
}));

// #41 Three Stage Doors Vote
SCENE_HTMLS.set("41", renderStandard25dScene({
  shot: "41",
  banner: "CÒN BẠN CHỌN CỘT MỐC NÀO?",
  imgFile: "shot41_three_stage_doors_vote.png",
  imgBox: "left:525px;top:138px;width:870px;height:775px;",
  shadowBox: "left:575px;bottom:112px;width:770px;height:80px;",
  pills: [
    { text: "2019 • SAU 16 NĂM", cls: "yellow", icon: ICONS.star, pos: "left:76px;top:240px;", vTime: 706.80, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "2023 • TRÒN 20 NĂM", cls: "pink", icon: ICONS.star, pos: "left:76px;bottom:195px;", vTime: 708.50, sfx: "pop", from: { x: -24, scale: 0.92 } },
    { text: "HỒI SINH DIỆN MẠO MỚI?", cls: "green", icon: ICONS.bolt, pos: "right:76px;top:240px;", vTime: 711.20, sfx: "ping", from: { x: 24, scale: 0.92 } },
    { text: "BÌNH LUẬN BÊN DƯỚI", cls: "orange", icon: ICONS.chat, pos: "left:760px;bottom:42px;", vTime: 713.20, sfx: "chime", from: { y: 18, scale: 0.92 } },
  ],
}));

// #42 Closing Plate (Nền Xanh Đậm #136636 + Mũ Táo Quân + Tem Xoay -6deg)
{
  const s42 = SHOT_MAP["42"];
  const n = "42";
  const st = s42.vin;
  const dur = s42.dur;
  const hVar = regVar("s42_h", "Cảnh 42 — Cảm ơn", "CẢM ƠN CÁC BẠN ĐÃ THEO DÕI!");
  const ctaVar = regVar("s42_cta", "Cảnh 42 — Nút Đăng Ký", "ĐĂNG KÝ KÊNH ĐỂ ĐÓN XEM TẬP MỚI");
  const stampVar = regVar("s42_st", "Cảnh 42 — Con dấu", "HẸN GẶP LẠI VIDEO SAU");
  queueSfx(st, 0.06, "whoosh");
  queueSfx(st, 1.20, "chime");
  queueSfx(st, 3.20, "ping");

  const bodyHtml = `
    <div id="s42-cam" data-layout-allow-overlap style="position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;align-items:center;justify-content:center;padding-bottom:36px;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:2;pointer-events:none;">
        <circle cx="960" cy="410" r="320" fill="#F5C518" opacity="0.14"/>
      </svg>
      <img class="ill-img" id="s42-ill" src="../assets/illustrations/tao_quan_hat.png" alt="Mũ Táo Quân" data-layout-allow-overlap data-layout-allow-occlusion style="position:relative;width:360px;height:255px;margin-bottom:26px;"/>
      <div id="s42-title" data-layout-allow-overlap style="font-size:84px;font-weight:900;color:#EFE9D9;text-align:center;line-height:1.12;letter-spacing:-0.01em;text-shadow:8px 8px 0 #0F0F0F;z-index:6;" data-var-text="${hVar}">CẢM ƠN CÁC BẠN ĐÃ THEO DÕI!</div>
      <div id="s42-cta" class="cm-hpill dark" data-layout-allow-overlap data-layout-allow-occlusion style="margin-top:42px;font-size:30px;padding:18px 36px;box-shadow:8px 8px 0 #E85A1F;z-index:7;">${ICONS.star}<span data-var-text="${ctaVar}">ĐĂNG KÝ KÊNH ĐỂ ĐÓN XEM TẬP MỚI</span></div>
    </div>
    <div id="s42-stamp" class="wax-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="right:88px;bottom:64px;" data-var-text="${stampVar}">HẸN GẶP LẠI VIDEO SAU</div>
  `;

  const scriptInner = `
    camDrift('#s42-cam', 1.025, 0, -4);
    tl.fromTo(q('#s42-ill'), { y: -24, scale: 0.85, autoAlpha: 0 }, { y: 0, scale: 1, autoAlpha: 1, duration: 0.50, ease: 'back.out(1.4)' }, 0.10);
    livingIdle('#s42-ill', null, 0.80, -10, 1.4, 3.0);
    popIn('#s42-title', 0.25, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s42-cta', 1.20, { y: 22, scale: 0.92 }, { y: 0, scale: 1 }, 0.40);
    tl.set(q('#s42-stamp'), { rotation: -6, autoAlpha: 0 }, 0);
    tl.fromTo(q('#s42-stamp'), { autoAlpha: 0, scale: 1.32, rotation: -12 }, { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.44, ease: 'back.out(1.6)' }, 3.20);
  `;

  SCENE_HTMLS.set(n, wrapSceneHtml({ numStr: n, title: s42.title, dur, bodyHtml, scriptInner, isPineBg: true }));
}

// Verify all 42 scenes & referenced media files
if (SCENE_HTMLS.size !== 42) {
  throw new Error(`Expected 42 scenes, got ${SCENE_HTMLS.size}`);
}

const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
const ILL_FILES = new Set(fs.readdirSync(ILL_DIR));
const ART_FILES = new Set(fs.readdirSync(ART_DIR));
let brollRefsVerified = 0;
let illRefsVerified = 0;
let pressRefsVerified = 0;

for (let i = 1; i <= 42; i++) {
  const n = String(i).padStart(2, "0");
  const html = SCENE_HTMLS.get(n);
  if (!html) throw new Error(`Missing builder for scene-${n}`);
  for (const m of html.matchAll(/src="\.\.\/assets\/broll\/(shot-\d+\.mp4)"/g)) {
    if (!BROLL_FILES.has(m[1])) throw new Error(`Missing B-roll file: ${m[1]} in scene-${n}`);
    brollRefsVerified++;
  }
  for (const m of html.matchAll(/src="\.\.\/assets\/illustrations\/([^"]+)"/g)) {
    if (!ILL_FILES.has(m[1])) throw new Error(`Missing illustration file: ${m[1]} in scene-${n}`);
    illRefsVerified++;
  }
  for (const m of html.matchAll(/src="\.\.\/assets\/articles\/([^"]+)"/g)) {
    if (!ART_FILES.has(m[1])) throw new Error(`Missing article asset: ${m[1]} in scene-${n}`);
    pressRefsVerified++;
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

const sceneClipsHtml = SHOTS.map((sh) => {
  const n = String(sh.num).padStart(2, "0");
  const dur = (sh.vout - sh.vin).toFixed(3);
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(sh.title)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${dur}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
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
<title>Vì Sao Táo Quân Nên Kết Thúc Từ Lâu Chứ Không Phải Bây Giờ? (16:9 @ 60fps)</title>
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
<div id="root" data-composition-id="main" data-width="1920" data-height="1080" data-fps="60" data-duration="${TOTAL_DUR.toFixed(3)}">
${sceneClipsHtml}
  <audio id="voice-master" class="clip" src="assets/voice-master.wav" data-Common-Name="Voice Gốc Master" data-start="0.000" data-duration="${VOICE_DUR.toFixed(3)}" data-track-index="1" data-volume="1.00"></audio>
${sfxClipsHtml}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
tl.set(document.getElementById('root'), { opacity: 1 }, ${TOTAL_DUR.toFixed(3)});
window.__timelines["main"] = tl;
</script>
</body>
</html>
`;

fs.writeFileSync(path.join(ROOT, "index.html"), INDEX_HTML, "utf-8");

console.log(JSON.stringify({
  status: "ok",
  scenes: SCENE_HTMLS.size,
  brollRefsVerified,
  illRefsVerified,
  pressRefsVerified,
  duration: TOTAL_DUR,
  variablesCount: COMP_VARS.length,
  sfxQueued: RAW_SFX_EVENTS.length,
  sfxPacked: PACKED_SFX.length,
}, null, 2));

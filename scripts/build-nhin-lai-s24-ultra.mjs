import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve("videos/nhin-lai-galaxy-s24-ultra");
const COMP_DIR = path.join(ROOT, "compositions");
const BROLL_DIR = path.join(ROOT, "assets/broll");
const SFX_DIR = path.join(ROOT, "assets/sfx");
const CACHE_PHASE2 = "D:/cache/nhin-lai-galaxy-s24-ultra-phase2";

fs.mkdirSync(COMP_DIR, { recursive: true });
fs.mkdirSync(CACHE_PHASE2, { recursive: true });

const VOICE_PATH = path.join(ROOT, "assets/voice-master.wav");
if (!fs.existsSync(VOICE_PATH)) {
  throw new Error(`Missing voice master: ${VOICE_PATH}`);
}

const TOTAL_DUR = 613.65;

// Exact 36-shot gapless timeline synchronized with NhinLai_Galaxy_S24_Ultra_FINAL_CUT.wav
const SHOTS = [
  { num: 1,  vin: 0.00,   vout: 15.68,  title: "Canalys Top 10 Toàn Cầu 2024", kind: "evidence" },
  { num: 2,  vin: 15.68,  vout: 36.12,  title: "Galaxy S24 Ultra — Đời Ultra Hoàn Hảo Nhất", kind: "broll" },
  { num: 3,  vin: 36.12,  vout: 57.74,  title: "Hành Trình Nhìn Lại — Bảng Ghim Điều Tra", kind: "motion" },
  { num: 4,  vin: 57.74,  vout: 69.32,  title: "Hồ Sơ Đa Nguồn & Không Nhà Tài Trợ", kind: "motion" },
  { num: 5,  vin: 69.32,  vout: 83.46,  title: "YouTube Shopping x Shopee", kind: "motion" },
  { num: 6,  vin: 83.46,  vout: 101.60, title: "Trước Q1/2024 — Cổng Kiểm Duyệt Top 10 2023", kind: "motion" },
  { num: 7,  vin: 101.60, vout: 121.40, title: "ZDNET — Kỷ Lục 1,21 Triệu Đơn Hàn Quốc", kind: "evidence" },
  { num: 8,  vin: 121.40, vout: 131.58, title: "9to5Google — S24 Series Vượt 37 Triệu Máy", kind: "evidence" },
  { num: 9,  vin: 131.58, vout: 144.62, title: "Doanh Số 2024 — S24 Ultra 16,82 Triệu (#9)", kind: "motion" },
  { num: 10, vin: 144.62, vout: 159.32, title: "Cán Cân Thông Số vs Thuyết Phục Số Đông", kind: "motion" },
  { num: 11, vin: 159.32, vout: 176.44, title: "Bản Đồ Việt Nam (Hoàng Sa & Trường Sa) — Tết Giáp Thìn", kind: "motion" },
  { num: 12, vin: 176.44, vout: 195.50, title: "GenK — Kỷ Lục Đặt Trước Việt Nam 80%-87%", kind: "evidence" },
  { num: 13, vin: 195.50, vout: 216.02, title: "Lý Do 1 — Galaxy AI Tiếng Việt Ngay Ngày Đầu", kind: "broll" },
  { num: 14, vin: 216.02, vout: 232.88, title: "Lý Do 2 — Consumer Reports 87 vs 86 & Concert 5x", kind: "broll" },
  { num: 15, vin: 232.88, vout: 252.98, title: "VnEconomy — Bán Thêm 1 Năm & Chiếm 80%", kind: "evidence" },
  { num: 16, vin: 252.98, vout: 269.16, title: "Hành Trình Giá 33,99Tr -> ~23Tr -> <16Tr", kind: "motion" },
  { num: 17, vin: 269.16, vout: 281.54, title: "Blueprint X-Ray — 4 Cột Mốc Thay Đổi Android", kind: "motion" },
  { num: 18, vin: 281.54, vout: 305.46, title: "Thành Tựu 1 — Khai Sinh Kỷ Nguyên Galaxy AI", kind: "broll" },
  { num: 19, vin: 305.46, vout: 317.10, title: "Làm Thật Chạy Mượt Ngay vs Trì Hoãn 2 Năm", kind: "motion" },
  { num: 20, vin: 317.10, vout: 337.62, title: "Thành Tựu 2 — Màn Phẳng 6,8 Inch 2.600 Nits Titanium", kind: "broll" },
  { num: 21, vin: 337.62, vout: 352.80, title: "Kính Chống Lóa Corning Gorilla Armor", kind: "broll" },
  { num: 22, vin: 352.80, vout: 372.82, title: "Thành Tựu 3 — Cam Kết 7 Năm Cập Nhật Đến 2031", kind: "broll" },
  { num: 23, vin: 372.82, vout: 400.20, title: "Thành Tựu 4 — Chiếc Ultra Vuông & S Pen Bluetooth Cuối", kind: "broll" },
  { num: 24, vin: 400.20, vout: 412.90, title: "Đặc Quyền S Pen 100% Bluetooth", kind: "broll" },
  { num: 25, vin: 412.90, vout: 437.98, title: "Cộng Đồng Reddit / Android Central 2026", kind: "motion" },
  { num: 26, vin: 437.98, vout: 447.64, title: "Điểm Bền 1 — Thiết Kế Vuông Vức Sang Trọng", kind: "broll" },
  { num: 27, vin: 447.64, vout: 461.18, title: "Điểm Bền 2 — 4 Camera 200MP & Tele 5x 4K", kind: "broll" },
  { num: 28, vin: 461.18, vout: 470.24, title: "Điểm Bền 3 — Snapdragon 8 Gen 3 & Samsung DeX", kind: "broll" },
  { num: 29, vin: 470.24, vout: 485.22, title: "Blueprint X-Ray — Bão Giá RAM & Chip 2nm 35-40Tr", kind: "motion" },
  { num: 30, vin: 485.22, vout: 499.48, title: "Máy Cũ Likenew 14-16 Triệu — Ngang Tầm Trung", kind: "motion" },
  { num: 31, vin: 499.48, vout: 520.40, title: "Gói 15 Triệu Cuối 2026 — Titanium IP68 Gorilla Armor", kind: "broll" },
  { num: 32, vin: 520.40, vout: 537.24, title: "Galaxy AI • 200MP • Pin 5.000mAh 45W • Update 2031", kind: "broll" },
  { num: 33, vin: 537.24, vout: 551.16, title: "3 Lưu Ý Kiểm Tra Máy Cũ — Pin, Màn Hình, 232g", kind: "motion" },
  { num: 34, vin: 551.16, vout: 579.60, title: "Di Sản Tượng Đài Smartphone", kind: "broll" },
  { num: 35, vin: 579.60, vout: 591.88, title: "Blueprint X-Ray — Giữ Giá Trị Nửa Thập Kỷ", kind: "motion" },
  { num: 36, vin: 591.88, vout: 613.65, title: "Khảo Sát 2028 / 15 Triệu & Outro Noel", kind: "closing" },
];

fs.writeFileSync(
  path.join(CACHE_PHASE2, "timeline_16x9.json"),
  JSON.stringify({ totalDuration: TOTAL_DUR, shots: SHOTS }, null, 2),
  "utf-8"
);

const SHOT_MAP = Object.fromEntries(
  SHOTS.map((s) => [String(s.num).padStart(2, "0"), { ...s, dur: +(s.vout - s.vin).toFixed(3) }])
);

const SFX_SPEC_MAP = {
  whoosh:  { file: "whoosh-short.wav", dur: 0.36, vol: 0.08, label: "Whoosh" },
  pop:     { file: "pop.wav",          dur: 0.24, vol: 0.15, label: "Pop" },
  click:   { file: "click-soft.wav",   dur: 0.20, vol: 0.15, label: "Click" },
  key:     { file: "key-press.wav",    dur: 0.18, vol: 0.14, label: "Key Press" },
  ding:    { file: "chime.wav",        dur: 0.50, vol: 0.20, label: "Chime" },
  ping:    { file: "ping.wav",         dur: 0.45, vol: 0.22, label: "Ping" },
  notify:  { file: "notification.wav", dur: 0.55, vol: 0.18, label: "Notify" },
  sparkle: { file: "sparkle.wav",      dur: 0.60, vol: 0.18, label: "Sparkle" },
  slam:    { file: "thump.wav",        dur: 0.24, vol: 0.07, label: "Slam" },
  warn:    { file: "error.wav",        dur: 0.36, vol: 0.15, label: "Warning" },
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
  if (start + spec.dur > TOTAL_DUR - 0.08) return;
  RAW_SFX_EVENTS.push({ start, dur: spec.dur, vol: spec.vol, file: spec.file, label: spec.label });
}

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Inline SVG Icons (ZERO emojis, ZERO unsupported Unicode fallback glyphs)
const ICONS = {
  check: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none"><circle cx="12" cy="12" r="10.5" fill="#145A32" stroke="#F7F2E8" stroke-width="2"/><path d="M7 12.4L10.3 15.7L17.2 8.8" stroke="#F7F2E8" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cross: `<svg viewBox="0 0 24 24" width="26" height="26" fill="none"><circle cx="12" cy="12" r="10.5" fill="#C62828" stroke="#F7F2E8" stroke-width="2"/><path d="M8.2 8.2L15.8 15.8M15.8 8.2L8.2 15.8" stroke="#F7F2E8" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="24" height="24" fill="#F2B705" stroke="#14231B" stroke-width="1.8"><polygon points="12,2 14.9,8.6 22,9.3 16.6,14 18.2,21 12,17.3 5.8,21 7.4,14 2,9.3 9.1,8.6"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  chip: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l8 4v6c0 5.5-3.5 9.5-8 11-4.5-1.5-8-5.5-8-11V6z"/></svg>`,
  pen: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  spark: `<svg viewBox="0 0 24 24" width="24" height="24" fill="#F2B705" stroke="#14231B" stroke-width="1.6"><path d="M12 2L14.5 9.5L22 12L14.5 14.5L12 22L9.5 14.5L2 12L9.5 9.5Z"/></svg>`,
};

function snowflakeSvg(isDark = false) {
  const stroke = isDark ? "#38BDF8" : "#9BC4E2";
  const centerFill = isDark ? "#071426" : "#D6EAF8";
  const ringStroke = isDark ? "#38BDF8" : "#14231B";
  const flakes = [
    { x: 110, y: 120, r: 16 }, { x: 420, y: 210, r: 12 }, { x: 760, y: 95, r: 14 },
    { x: 1120, y: 165, r: 11 }, { x: 1480, y: 115, r: 15 }, { x: 1810, y: 220, r: 13 },
    { x: 190, y: 590, r: 13 }, { x: 580, y: 890, r: 11 }, { x: 980, y: 490, r: 14 },
    { x: 1340, y: 780, r: 12 }, { x: 1710, y: 610, r: 15 }, { x: 1820, y: 920, r: 12 },
  ];
  return flakes.map((f, i) => {
    const d = f.r;
    const h = Math.round(d * 0.866);
    const half = Math.round(d * 0.5);
    return `<g id="sf-${i}" transform="translate(${f.x},${f.y})">
      <line x1="0" y1="${-d}" x2="0" y2="${d}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${-h}" y1="${-half}" x2="${h}" y2="${half}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>
      <line x1="${-h}" y1="${half}" x2="${h}" y2="${-half}" stroke="${stroke}" stroke-width="2.4" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3" fill="${centerFill}" stroke="${ringStroke}" stroke-width="1.4"/>
    </g>`;
  }).join("\n");
}

function hollySvg(cx, cy, scale = 1) {
  return `<g transform="translate(${cx},${cy}) scale(${scale})">
    <path d="M0,0 C-18,-22 -42,-14 -44,6 C-26,8 -10,12 0,0 Z" fill="#1E7A46" stroke="#14231B" stroke-width="3" stroke-linejoin="round"/>
    <path d="M0,0 C18,-22 42,-14 44,6 C26,8 10,12 0,0 Z" fill="#145A32" stroke="#14231B" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="-6" cy="5" r="7" fill="#C62828" stroke="#14231B" stroke-width="2.6"/>
    <circle cx="7" cy="5" r="7" fill="#C62828" stroke="#14231B" stroke-width="2.6"/>
    <circle cx="0" cy="-4" r="7.5" fill="#C62828" stroke="#14231B" stroke-width="2.6"/>
  </g>`;
}

function gearSvg(id, cx, cy, r, fillHex) {
  let out = `<g id="${id}" data-layout-allow-overlap>`;
  out += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillHex}" stroke="#14231B" stroke-width="5"/>`;
  for (let a = 0; a < 360; a += 45) {
    out += `<rect x="${cx - 9}" y="${cy - r - 16}" width="18" height="${(r + 16) * 2}" rx="5" fill="#14231B" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.72)}" fill="#F7F2E8" stroke="#14231B" stroke-width="5"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="14" fill="#C62828" stroke="#14231B" stroke-width="4"/>`;
  out += `</g>`;
  return out;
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
  .nh-canvas {
    position: relative; width: 1920px; height: 1080px; overflow: hidden;
    background: #F7F2E8; color: #14231B; font-family: 'Be Vietnam Pro', sans-serif;
  }
  .nh-canvas.nh-bp { background: #071426; color: #F7F2E8; }
  .nh-canvas.nh-pine { background: #145A32; color: #F7F2E8; }
  .nh-grid {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(to right, rgba(20,35,27,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(20,35,27,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .nh-canvas.nh-bp .nh-grid {
    background-image:
      linear-gradient(to right, rgba(56,189,248,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56,189,248,0.09) 1px, transparent 1px);
  }
  .nh-canvas.nh-pine .nh-grid {
    background-image:
      linear-gradient(to right, rgba(247,242,232,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(247,242,232,0.09) 1px, transparent 1px);
  }
  .nh-snow { position: absolute; inset: 0; pointer-events: none; z-index: 2; opacity: 0.34; }
  .nh-corner {
    position: absolute; width: 34px; height: 34px; border-color: #14231B; border-style: solid; pointer-events: none; z-index: 3;
  }
  .nh-canvas.nh-bp .nh-corner { border-color: #38BDF8; }
  .nh-canvas.nh-pine .nh-corner { border-color: #F2B705; }
  .nh-corner.tl { top: 26px; left: 26px; border-width: 4px 0 0 4px; border-top-left-radius: 14px; }
  .nh-corner.tr { top: 26px; right: 26px; border-width: 4px 4px 0 0; border-top-right-radius: 14px; }
  .nh-corner.bl { bottom: 26px; left: 26px; border-width: 0 0 4px 4px; border-bottom-left-radius: 14px; }
  .nh-corner.br { bottom: 26px; right: 26px; border-width: 0 4px 4px 0; border-bottom-right-radius: 14px; }

  .nh-broll-win {
    position: absolute; border: 5px solid #14231B; border-radius: 22px; overflow: hidden;
    background: #14231B; box-shadow: 12px 12px 0 #C62828, 12px 12px 0 3px #14231B; z-index: 4;
  }
  .nh-broll-win video { width: 100%; height: 100%; object-fit: cover; display: block; }
  .nh-card-featured {
    position: absolute; background: #F7F2E8; border: 5px solid #14231B; border-radius: 20px;
    box-shadow: 10px 10px 0 #C62828, 10px 10px 0 3px #14231B; overflow: hidden; z-index: 5;
  }
  .nh-card {
    position: absolute; background: #EAE0CF; border: 4px solid #14231B; border-radius: 18px;
    box-shadow: 7px 7px 0 #14231B; overflow: hidden; z-index: 5;
  }
  .nh-candy-strip {
    width: 100%; height: 12px;
    background: repeating-linear-gradient(-45deg, #C62828 0 14px, #F7F2E8 14px 28px);
    border-bottom: 3px solid #14231B;
  }
  .nh-hpill {
    display: inline-flex; align-items: center; gap: 12px; padding: 14px 26px;
    border-radius: 999px; border: 4px solid #14231B; font-size: 26px; font-weight: 900;
    line-height: 1.18; box-shadow: 6px 6px 0 #14231B; white-space: nowrap;
  }
  .nh-hpill.tl { position: absolute; left: 72px; top: 44px; z-index: 9; }
  .nh-hpill-stack {
    position: absolute; right: 72px; bottom: 44px; z-index: 9;
    display: flex; flex-direction: column; align-items: flex-end; gap: 14px;
  }
  .nh-hpill.dark { background: #14231B; color: #F7F2E8; }
  .nh-hpill.pine { background: #145A32; color: #F7F2E8; }
  .nh-hpill.crimson { background: #C62828; color: #FFFFFF; }
  .nh-hpill.gold { background: #F2B705; color: #14231B; }
  .nh-hpill.frost { background: #D6EAF8; color: #14231B; }
  .nh-hpill.cream { background: #F7F2E8; color: #14231B; }
  .nh-hpill.bp { background: #0B203B; color: #BAE6FD; border-color: #38BDF8; box-shadow: 6px 6px 0 #38BDF8; }
  .nh-pin {
    position: absolute; width: 26px; height: 26px; border-radius: 50%;
    background: #C62828; border: 3px solid #14231B; box-shadow: 2px 4px 0 #14231B; z-index: 20; pointer-events: none;
  }
  .nh-tape {
    position: absolute; width: 132px; height: 30px; border-radius: 8px;
    border: 3px solid #14231B; background: rgba(242,183,5,0.86); z-index: 20; pointer-events: none;
  }
  .ill-img { position: absolute; display: block; object-fit: contain; pointer-events: none; filter: drop-shadow(8px 12px 0 rgba(20,35,27,0.24)); z-index: 6; }
  .nh-rcp-row {
    display: flex; justify-content: space-between; align-items: baseline;
    font-family: 'JetBrains Mono', monospace; font-size: 25px; font-weight: 800;
    padding: 15px 0; border-bottom: 3px dashed rgba(20,35,27,0.32); color: #14231B;
  }
  .nh-rcp-row span:last-child { color: #C62828; font-weight: 900; }
  svg text { font-family: 'Be Vietnam Pro', sans-serif; }
`;

function canvasShell(innerHtml, variant = "") {
  const isDark = variant === "nh-bp" || variant === "nh-pine";
  return `<div class="nh-canvas ${variant}" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="nh-grid" data-layout-allow-overlap></div>
    <svg class="nh-snow" viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-overflow>
      ${snowflakeSvg(variant === "nh-bp")}
    </svg>
    <div class="nh-corner tl" data-layout-allow-overlap></div>
    <div class="nh-corner tr" data-layout-allow-overlap></div>
    <div class="nh-corner bl" data-layout-allow-overlap></div>
    <div class="nh-corner br" data-layout-allow-overlap></div>
    ${innerHtml}
  </div>`;
}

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
  const drawPath = (sel, t, dur = 0.85, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    const len = typeof el.getTotalLength === 'function' ? el.getTotalLength() : 650;
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: dur, ease }, t);
  };
  const floatIdle = (sel, totalDur, ampY = 10) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el || totalDur < 3) return;
    const leg = Math.min(3.4, totalDur / 3);
    for (let k = 0; k * leg < totalDur - 0.6; k++) {
      const target = (k % 2 === 0) ? -ampY : ampY * 0.5;
      tl.to(el, { y: target, duration: leg, ease: 'sine.inOut' }, k * leg);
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

// --- Builder: Cách B B-Roll Hero Scene ---
function buildBrollHeroScene(cfg) {
  const n = cfg.shot;
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;

  if (st > 0.5) queueSfx(st, 0.05, "whoosh");

  let tlHtml = "";
  let tlJs = "";
  if (cfg.topLeft) {
    const tlVar = regVar(`s${n}_tl`, `Cảnh ${n} — Nhãn trên`, cfg.topLeft.text);
    queueSfx(st, cfg.topLeft.t, cfg.topLeft.sfx || "pop");
    tlHtml = `<div class="nh-hpill tl ${cfg.topLeft.cls}" id="s${n}-tl" data-layout-allow-overlap data-layout-allow-occlusion>
      ${cfg.topLeft.icon || ""}<span data-var-text="${tlVar}">${esc(cfg.topLeft.text)}</span>
    </div>`;
    tlJs = `popIn('#s${n}-tl', ${cfg.topLeft.t.toFixed(2)}, { y: -16, scale: 0.94 }, { y: 0, scale: 1 }, 0.36);`;
  }

  const brHtml = (cfg.botRight || []).map((p, idx) => {
    const pVar = regVar(`s${n}_br${idx + 1}`, `Cảnh ${n} — Nhãn dưới ${idx + 1}`, p.text);
    queueSfx(st, p.t, p.sfx || "pop");
    return `<div class="nh-hpill ${p.cls}" id="s${n}-br-${idx}" data-layout-allow-overlap data-layout-allow-occlusion>${p.icon || ""}<span data-var-text="${pVar}">${esc(p.text)}</span></div>`;
  }).join("\n      ");

  const brJs = (cfg.botRight || []).map((p, idx) =>
    `popIn('#s${n}-br-${idx}', ${p.t.toFixed(2)}, { x: 26, scale: 0.92 }, { x: 0, scale: 1 }, 0.36);`
  ).join("\n  ");

  const bodyHtml = canvasShell(`
    <div class="nh-broll-win" id="s${n}-win" data-layout-allow-overlap style="left:168px;top:92px;width:1584px;height:892px;">
      <video id="vid_wb_${n}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${n}.mp4" data-start="0" data-duration="${dur.toFixed(3)}" muted playsinline></video>
    </div>
    ${tlHtml}
    <div class="nh-hpill-stack" data-layout-allow-overlap>
      ${brHtml}
    </div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:12;pointer-events:none;">
      ${hollySvg(1748, 86, 0.95)}
    </svg>
  `);

  const scriptInner = `
  tl.fromTo(q('#s${n}-win'), { scale: 0.96 }, { scale: 1, duration: 0.44, ease: 'power3.out' }, 0);
  ${tlJs}
  ${brJs}`;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

const BROLL_CONFIGS = [
  {
    shot: "02",
    topLeft: { text: "S24 ULTRA (2024) -> S25 -> S26 -> S27", cls: "dark", t: 10.80, sfx: "pop" },
    botRight: [
      { text: "ĐỜI ULTRA HOÀN HẢO NHẤT", cls: "gold", icon: ICONS.star, t: 16.80, sfx: "ding" },
    ],
  },
  {
    shot: "13",
    topLeft: { text: "1. GALAXY AI TIẾNG VIỆT NGAY ĐẦU", cls: "pine", icon: ICONS.spark, t: 6.00, sfx: "sparkle" },
    botRight: [
      { text: "IPHONE: CHỜ HƠN 1 NĂM", cls: "crimson", t: 17.80, sfx: "warn" },
    ],
  },
  {
    shot: "14",
    topLeft: { text: "CONSUMER REPORTS: S24 ULTRA 87 vs 15 PRO MAX 86", cls: "pine", icon: ICONS.camera, t: 5.50, sfx: "ping" },
    botRight: [
      { text: "MÁY ẢNH QUỐC DÂN ĐU CONCERT", cls: "gold", icon: ICONS.star, t: 11.20, sfx: "ding" },
    ],
  },
  {
    shot: "18",
    topLeft: { text: "1. KỶ NGUYÊN GALAXY AI (01/2024)", cls: "pine", icon: ICONS.spark, t: 0.40, sfx: "sparkle" },
    botRight: [
      { text: "DÙNG NGAY TỪ LÚC MỞ HỘP", cls: "gold", t: 9.20, sfx: "pop" },
    ],
  },
  {
    shot: "20",
    topLeft: { text: "2. MÀN PHẲNG 6,8\" AMOLED • 2.600 NITS", cls: "gold", t: 10.60, sfx: "pop" },
    botRight: [
      { text: "KHUNG TITANIUM CỨNG CÁP", cls: "dark", icon: ICONS.shield, t: 17.40, sfx: "slam" },
    ],
  },
  {
    shot: "21",
    topLeft: { text: "CORNING GORILLA ARMOR • GIẢM 75% LÓA", cls: "gold", icon: ICONS.shield, t: 0.30, sfx: "ping" },
    botRight: [
      { text: "DỄ NHÌN NGOÀI NẮNG NHẤT (2026)", cls: "pine", t: 10.00, sfx: "ding" },
    ],
  },
  {
    shot: "22",
    topLeft: { text: "3. 7 NĂM CẬP NHẬT ANDROID -> 2031", cls: "pine", icon: ICONS.check, t: 12.00, sfx: "ding" },
    botRight: [],
  },
  {
    shot: "23",
    topLeft: { text: "4. S25 ULTRA: BO GÓC • CẮT BLUETOOTH S PEN (1%)", cls: "crimson", icon: ICONS.pen, t: 14.50, sfx: "warn" },
    botRight: [
      { text: "MẤT CHỤP TỪ XA & AIR ACTIONS", cls: "dark", t: 23.80, sfx: "slam" },
    ],
  },
  {
    shot: "24",
    topLeft: null,
    botRight: [
      { text: "CHIẾC ULTRA TRỌN VẸN CUỐI CÙNG • S PEN 100%", cls: "gold", icon: ICONS.pen, t: 5.00, sfx: "ding" },
    ],
  },
  {
    shot: "26",
    topLeft: { text: "1. THIẾT KẾ VUÔNG VỨC ĐẦU BẢNG", cls: "gold", icon: ICONS.star, t: 1.50, sfx: "pop" },
    botRight: [],
  },
  {
    shot: "27",
    topLeft: { text: "2. 4 CAMERA: 200MP • TELE 5X 50MP • 3X", cls: "dark", icon: ICONS.camera, t: 2.20, sfx: "pop" },
    botRight: [
      { text: "4K / 8K • ĐU CONCERT SẮC NÉT", cls: "crimson", t: 10.40, sfx: "ping" },
    ],
  },
  {
    shot: "28",
    topLeft: { text: "3. SNAPDRAGON 8 GEN 3 • SAMSUNG DEX", cls: "pine", icon: ICONS.chip, t: 1.20, sfx: "ding" },
    botRight: [],
  },
  {
    shot: "31",
    topLeft: { text: "GÓI 15 TRIỆU (CUỐI 2026)", cls: "gold", icon: ICONS.star, t: 1.50, sfx: "pop" },
    botRight: [
      { text: "TITANIUM • IP68 • GORILLA ARMOR 120HZ", cls: "dark", t: 6.20, sfx: "ping" },
      { text: "SNAPDRAGON 8 GEN 3 • 12GB RAM", cls: "pine", icon: ICONS.chip, t: 15.20, sfx: "ding" },
    ],
  },
  {
    shot: "32",
    topLeft: { text: "GALAXY AI • 4 CAMERA 200MP • S PEN BLE", cls: "frost", icon: ICONS.camera, t: 1.00, sfx: "pop" },
    botRight: [
      { text: "PIN 5.000 MAH • SẠC NHANH 45W", cls: "gold", t: 6.80, sfx: "ping" },
      { text: "CẬP NHẬT CHÍNH HÃNG ĐẾN 2031", cls: "pine", icon: ICONS.check, t: 13.40, sfx: "ding" },
    ],
  },
  {
    shot: "34",
    topLeft: { text: "16,8 TRIỆU MÁY • TOP 10 THẾ GIỚI", cls: "gold", icon: ICONS.star, t: 14.40, sfx: "ping" },
    botRight: [
      { text: "GALAXY AI • GORILLA ARMOR", cls: "pine", t: 18.60, sfx: "pop" },
      { text: "VUÔNG VỨC • S PEN BLUETOOTH", cls: "crimson", icon: ICONS.pen, t: 24.40, sfx: "ding" },
    ],
  },
];

// =========================================================================
// TẦNG 1: 5 REAL EVIDENCE / ARTICLE SCENES (object-fit: contain, NO crop)
// =========================================================================

// Shot #01: Real Canalys Global Top 10 Chart + Gold Footer
function buildScene01() {
  const n = "01";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.15, "whoosh");
  queueSfx(st, 3.80, "ding");
  queueSfx(st, 8.60, "ping");

  const vTop = regVar("s01_top", "Cảnh 01 — Tiêu đề Canalys", "CANALYS GLOBAL TOP 10 (2024 vs 2023)");
  const vFoot = regVar("s01_foot", "Cảnh 01 — Tổng kết Canalys", "#9 GALAXY S24 ULTRA: 16,82 TRIỆU • 1,21TR ĐẶT TRƯỚC • ANDROID FLAGSHIP DUY NHẤT");

  const bodyHtml = canvasShell(`
    <div id="s01-card" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:168px;top:64px;width:1584px;height:952px;background:#FFFFFF;padding:24px 30px 104px 30px;overflow:visible;">
      <img src="../assets/articles/canalys-top10-2024.jpg" alt="Canalys Top 10" data-layout-allow-overlap data-layout-allow-occlusion style="display:block;width:100%;height:100%;object-fit:contain;background:#FFFFFF;border-radius:12px;"/>
      <div id="s01-foot" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:28px;right:28px;bottom:18px;height:68px;background:#F2B705;border:4px solid #14231B;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:27px;font-weight:900;color:#14231B;white-space:nowrap;">
        <span data-var-text="${vFoot}">#9 GALAXY S24 ULTRA: 16,82 TRIỆU • 1,21TR ĐẶT TRƯỚC • ANDROID FLAGSHIP DUY NHẤT</span>
      </div>
    </div>
    <div id="s01-pill" class="nh-hpill pine" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:132px;top:36px;z-index:12;">
      ${ICONS.star}<span data-var-text="${vTop}">CANALYS GLOBAL TOP 10 (2024 vs 2023)</span>
    </div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:14;pointer-events:none;">
      ${hollySvg(1748, 66, 1.1)}
    </svg>
  `);

  const scriptInner = `
  tl.fromTo(q('#s01-card'), { scale: 0.95, y: 18 }, { scale: 1, y: 0, duration: 0.55, ease: 'power3.out' }, 0);
  popIn('#s01-pill', 0.20, { y: -16 }, { y: 0 }, 0.36);
  popIn('#s01-foot', 3.60, { y: 18, scale: 0.96 }, { y: 0, scale: 1 }, 0.42);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #07: Real ZDNET Article + Rigged Comparison Bars (1.09M -> 1.21M, 60% Ultra)
function buildScene07() {
  const n = "07";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.15, "whoosh");
  queueSfx(st, 8.20, "ding");
  queueSfx(st, 15.80, "ping");

  const vBadge = regVar("s07_badge", "Cảnh 07 — Nguồn ZDNET", "ZDNET • HÀN QUỐC (01/2024)");
  const vS23 = regVar("s07_s23", "Cảnh 07 — S23", "S23 SERIES: 1,09 TRIỆU");
  const vS24 = regVar("s07_s24", "Cảnh 07 — S24", "S24 SERIES: 1,21 TRIỆU");
  const vUlt = regVar("s07_ult", "Cảnh 07 — S24 Ultra", "RIÊNG S24 ULTRA: 60% ĐẶT TRƯỚC");

  const bodyHtml = canvasShell(`
    <div id="s07-art" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:92px;width:960px;height:892px;background:#FFFFFF;padding:18px;">
      <img src="../assets/articles/zdnet-s24-preorders.png" alt="ZDNET" data-layout-allow-overlap style="width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;"/>
    </div>
    <div id="s07-b0" class="nh-hpill pine" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1080px;top:92px;font-size:25px;">
      <span data-var-text="${vBadge}">ZDNET • HÀN QUỐC (01/2024)</span>
    </div>
    <svg viewBox="0 0 820 740" width="820" height="740" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1056px;top:185px;z-index:8;">
      <rect x="24" y="18" width="760" height="690" rx="22" fill="#EAE0CF" stroke="#14231B" stroke-width="5"/>
      <text x="64" y="88" font-size="30" font-weight="900" fill="#14231B">ĐẶT HÀNG TRƯỚC 1 TUẦN</text>
      <!-- S23 Bar -->
      <rect x="64" y="136" width="680" height="84" rx="16" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
      <rect id="s07-bar23" x="68" y="140" width="520" height="76" rx="13" fill="#D6EAF8" stroke="#14231B" stroke-width="3"/>
      <text x="92" y="188" font-size="28" font-weight="900" fill="#14231B" data-var-text="${vS23}">S23 SERIES: 1,09 TRIỆU</text>
      <!-- S24 Bar -->
      <rect x="64" y="256" width="680" height="92" rx="16" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
      <rect id="s07-bar24" x="68" y="260" width="668" height="84" rx="13" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
      <text x="92" y="313" font-size="30" font-weight="900" fill="#14231B" data-var-text="${vS24}">S24 SERIES: 1,21 TRIỆU</text>
      <!-- S24 Ultra 60% Card -->
      <g id="s07-ultra-box">
        <rect x="64" y="408" width="680" height="236" rx="20" fill="#C62828" stroke="#14231B" stroke-width="5"/>
        <text x="404" y="494" text-anchor="middle" font-size="76" font-weight="900" fill="#F2B705">60%</text>
        <text x="404" y="566" text-anchor="middle" font-size="30" font-weight="900" fill="#FFFFFF" data-var-text="${vUlt}">RIÊNG S24 ULTRA: 60% ĐẶT TRƯỚC</text>
        <text x="404" y="614" text-anchor="middle" font-size="22" font-weight="700" fill="#F7F2E8">ÁP ĐẢO TOÀN BỘ ĐẶT HÀNG TRƯỚC</text>
      </g>
    </svg>
  `);

  const scriptInner = `
  tl.fromTo(q('#s07-art'), { scale: 0.96, x: -20 }, { scale: 1, x: 0, duration: 0.45, ease: 'power3.out' }, 0);
  popIn('#s07-b0', 0.25, { y: -14 }, { y: 0 }, 0.36);
  tl.fromTo(q('#s07-bar23'), { scaleX: 0.05, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.65, ease: 'power2.out' }, 9.80);
  tl.fromTo(q('#s07-bar24'), { scaleX: 0.05, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.70, ease: 'back.out(1.2)' }, 6.00);
  popIn('#s07-ultra-box', 15.20, { scale: 0.86, y: 24 }, { scale: 1, y: 0 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #08: Real 9to5Google Article + Mechanical Odometer (> 37M)
function buildScene08() {
  const n = "08";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.15, "whoosh");
  queueSfx(st, 4.40, "ping");
  queueSfx(st, 7.90, "ding");

  const vSrc = regVar("s08_src", "Cảnh 08 — Nguồn", "CANALYS • HANA SECURITIES");
  const vNum = regVar("s08_num", "Cảnh 08 — Doanh số", "> 37 TRIỆU MÁY");
  const vHigh = regVar("s08_high", "Cảnh 08 — Kỷ lục", "CAO NHẤT TỪ GALAXY S10 (2019)");

  const bodyHtml = canvasShell(`
    <div id="s08-art" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:92px;width:960px;height:892px;background:#14231B;padding:18px;">
      <img src="../assets/articles/9to5google-s24-37m.png" alt="9to5Google" data-layout-allow-overlap style="width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;"/>
    </div>
    <div id="s08-b0" class="nh-hpill pine" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1080px;top:92px;">
      <span data-var-text="${vSrc}">CANALYS • HANA SECURITIES</span>
    </div>
    <div id="s08-odo" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:1080px;top:216px;width:768px;padding:42px 36px;background:#14231B;color:#F7F2E8;">
      <div style="font-size:26px;font-weight:800;color:#D6EAF8;margin-bottom:18px;">TỔNG DOANH SỐ S24 SERIES (2024)</div>
      <div style="background:#071426;border:4px solid #38BDF8;border-radius:16px;padding:34px 20px;text-align:center;">
        <span id="s08-val" data-var-text="${vNum}" style="font-family:'JetBrains Mono',monospace;font-size:74px;font-weight:900;color:#F2B705;">&gt; 37 TRIỆU MÁY</span>
      </div>
    </div>
    <div id="s08-s10" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1080px;top:568px;font-size:30px;">
      ${ICONS.star}<span data-var-text="${vHigh}">CAO NHẤT TỪ GALAXY S10 (2019)</span>
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s08-art'), { scale: 0.96, x: -20 }, { scale: 1, x: 0, duration: 0.45, ease: 'power3.out' }, 0);
  popIn('#s08-b0', 1.80, { y: -14 }, { y: 0 }, 0.36);
  popIn('#s08-odo', 4.30, { scale: 0.88, y: 24 }, { scale: 1, y: 0 }, 0.48);
  popIn('#s08-s10', 7.80, { x: 24, scale: 0.92 }, { x: 0, scale: 1 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #12: Real GenK Article + Waffle Proportion Grid (87% vs 60%)
function buildScene12() {
  const n = "12";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.15, "whoosh");
  queueSfx(st, 3.00, "pop");
  queueSfx(st, 13.00, "ding");

  const vCps = regVar("s12_cps", "Cảnh 12 — CellphoneS", "CELLPHONES: >2.000 ĐƠN (80% ULTRA)");
  const vDdv = regVar("s12_ddv", "Cảnh 12 — Di Động Việt", "DI ĐỘNG VIỆT: 87% ULTRA (GẤP 3X)");
  const vKr = regVar("s12_kr", "Cảnh 12 — Hàn Quốc", "HÀN QUỐC: 60% ULTRA");

  // Build 10x10 SVG waffle grid (87 crimson squares out of 100)
  const cells = [];
  for (let row = 0; row < 10; row++) {
    for (let col = 0; col < 10; col++) {
      const idx = row * 10 + col;
      const fill = idx < 87 ? "#C62828" : "#D6EAF8";
      cells.push(`<rect x="${42 + col * 36}" y="${150 + row * 28}" width="28" height="22" rx="5" fill="${fill}" stroke="#14231B" stroke-width="2"/>`);
    }
  }

  const bodyHtml = canvasShell(`
    <div id="s12-art" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:92px;width:930px;height:892px;background:#FFFFFF;padding:18px;">
      <img src="../assets/articles/genk-s24-vn-preorders.png" alt="GenK Vietnam" data-layout-allow-overlap style="width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;"/>
    </div>
    <div id="s12-pill-cps" class="nh-hpill frost" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1048px;top:96px;font-size:27px;">
      <span data-var-text="${vCps}">CELLPHONES: &gt;2.000 ĐƠN (80% ULTRA)</span>
    </div>
    <svg viewBox="0 0 820 560" width="820" height="560" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1040px;top:216px;z-index:8;">
      <rect x="16" y="16" width="788" height="528" rx="22" fill="#EAE0CF" stroke="#14231B" stroke-width="5"/>
      <text x="44" y="84" font-size="32" font-weight="900" fill="#C62828" data-var-text="${vDdv}">DI ĐỘNG VIỆT: 87% ULTRA (GẤP 3X)</text>
      <text x="44" y="124" font-size="22" font-weight="800" fill="#14231B">LƯỚI TỶ LỆ 100 ĐƠN HÀNG TẠI VIỆT NAM</text>
      <g id="s12-grid">${cells.join("")}</g>
      <g id="s12-badge-kr">
        <rect x="438" y="168" width="332" height="236" rx="18" fill="#F2B705" stroke="#14231B" stroke-width="4.5"/>
        <text x="604" y="252" text-anchor="middle" font-size="68" font-weight="900" fill="#14231B">87%</text>
        <text x="604" y="308" text-anchor="middle" font-size="26" font-weight="900" fill="#C62828">VS</text>
        <text x="604" y="362" text-anchor="middle" font-size="25" font-weight="900" fill="#14231B" data-var-text="${vKr}">HÀN QUỐC: 60% ULTRA</text>
      </g>
    </svg>
    <div id="s12-b-note" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1056px;bottom:108px;">
      TỶ LỆ CHỐT ULTRA CAO HƠN QUÊ NHÀ HÀN QUỐC
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s12-art'), { scale: 0.96, x: -20 }, { scale: 1, x: 0, duration: 0.45, ease: 'power3.out' }, 0);
  popIn('#s12-pill-cps', 2.60, { y: -16 }, { y: 0 }, 0.40);
  popIn('#s12-grid', 9.00, { scale: 0.92 }, { scale: 1 }, 0.45);
  popIn('#s12-badge-kr', 13.00, { scale: 0.85, x: 20 }, { scale: 1, x: 0 }, 0.45);
  popIn('#s12-b-note', 16.50, { y: 20 }, { y: 0 }, 0.36);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #15: Real VnEconomy Article + 2025 Domino Timeline
function buildScene15() {
  const n = "15";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.15, "whoosh");
  queueSfx(st, 5.20, "warn");
  queueSfx(st, 12.60, "ding");

  const vStop = regVar("s15_stop", "Cảnh 15 — Ngừng SX", "S24 THƯỜNG & S24+: NGỪNG SẢN XUẤT");
  const vKeep = regVar("s15_keep", "Cảnh 15 — Tiếp tục bán", "S24 ULTRA: BÁN THÊM +1 NĂM");
  const vShare = regVar("s15_share", "Cảnh 15 — Tỷ lệ", "GIỮ NGUYÊN 80% DOANH SỐ DÒNG S24");

  const bodyHtml = canvasShell(`
    <div id="s15-art" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:92px;width:930px;height:892px;background:#FFFFFF;padding:18px;">
      <img src="../assets/articles/vneconomy-s24u-2025.png" alt="VnEconomy" data-layout-allow-overlap style="width:100%;height:100%;object-fit:contain;display:block;border-radius:10px;"/>
    </div>
    <div id="s15-yr" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1050px;top:96px;">
      NĂM 2025 • KHI GALAXY S25 RA MẮT
    </div>
    <div id="s15-c1" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:1050px;top:248px;width:780px;padding:30px 32px;background:#EAE0CF;">
      <div style="display:flex;align-items:center;gap:16px;font-size:28px;font-weight:900;color:#C62828;">
        ${ICONS.cross}<span data-var-text="${vStop}">S24 THƯỜNG &amp; S24+: NGỪNG SẢN XUẤT</span>
      </div>
    </div>
    <div id="s15-c2" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:1050px;top:418px;width:780px;padding:38px 34px;background:#145A32;color:#F7F2E8;">
      <div style="display:flex;align-items:center;gap:16px;font-size:32px;font-weight:900;color:#F2B705;margin-bottom:16px;">
        ${ICONS.check}<span data-var-text="${vKeep}">S24 ULTRA: BÁN THÊM +1 NĂM</span>
      </div>
      <div style="font-size:27px;font-weight:900;color:#FFFFFF;" data-var-text="${vShare}">GIỮ NGUYÊN 80% DOANH SỐ DÒNG S24</div>
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s15-art'), { scale: 0.96, x: -20 }, { scale: 1, x: 0, duration: 0.45, ease: 'power3.out' }, 0);
  popIn('#s15-yr', 2.40, { y: -14 }, { y: 0 }, 0.36);
  popIn('#s15-c1', 5.20, { x: 24 }, { x: 0 }, 0.40);
  popIn('#s15-c2', 12.60, { scale: 0.9, y: 24 }, { scale: 1, y: 0 }, 0.48);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// =========================================================================
// TẦNG 2: 16 FULL 100% MOTION SCENES (HYBRID 2.5D + RIGGED SVG + CUTOUT PNG)
// =========================================================================

// Shot #03: Detective Evidence Board + Red Strings + s24u_hero_titanium.png
function buildScene03() {
  const n = "03";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 1.40, "pop");
  queueSfx(st, 3.10, "pop");
  queueSfx(st, 5.10, "ping");
  queueSfx(st, 10.40, "warn");
  queueSfx(st, 15.00, "ding");

  const vQ1 = regVar("s03_q1", "Cảnh 03 — Câu hỏi 1", "1. ĐÃ LÀM ĐƯỢC THÀNH TỰU GÌ?");
  const vQ2 = regVar("s03_q2", "Cảnh 03 — Câu hỏi 2", "2. NGƯỜI DÙNG KHEN NGỢI RA SAO?");
  const vQ3 = regVar("s03_q3", "Cảnh 03 — Câu hỏi 3", "3. GIÁ TRỊ CUỐI 2026 CÒN NGON?");
  const vTag = regVar("s03_tag", "Cảnh 03 — Định vị", "KHÔNG REVIEW • NHÌN LẠI HUYỀN THOẠI");

  const bodyHtml = canvasShell(`
    <div id="s03-cam" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:6;">
      <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;pointer-events:none;">
        <path id="s03-l1" d="M 550 380 Q 740 240 940 218" fill="none" stroke="#C62828" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>
        <path id="s03-l2" d="M 550 470 Q 745 450 940 460" fill="none" stroke="#C62828" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>
        <path id="s03-l3" d="M 550 560 Q 740 660 940 704" fill="none" stroke="#C62828" stroke-width="6" stroke-dasharray="16 12" stroke-linecap="round"/>
      </svg>
      <div class="nh-pin" data-layout-allow-overlap style="left:536px;top:368px;"></div>
      <div class="nh-pin" data-layout-allow-overlap style="left:536px;top:456px;"></div>
      <div class="nh-pin" data-layout-allow-overlap style="left:536px;top:548px;"></div>
      <div class="nh-tape" data-layout-allow-overlap style="left:210px;top:110px;transform:rotate(-8deg);"></div>
      <img id="s03-hero" class="ill-img" src="../assets/illustrations/s24u_hero_titanium.png" alt="S24 Ultra" data-layout-allow-overlap data-layout-allow-occlusion style="left:110px;top:140px;width:540px;height:780px;"/>

      <div id="s03-c1" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:940px;top:150px;width:820px;padding:34px 40px;background:#F7F2E8;">
        <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vQ1}">1. ĐÃ LÀM ĐƯỢC THÀNH TỰU GÌ?</div>
      </div>
      <div id="s03-c2" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:940px;top:392px;width:820px;padding:34px 40px;background:#D6EAF8;">
        <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vQ2}">2. NGƯỜI DÙNG KHEN NGỢI RA SAO?</div>
      </div>
      <div id="s03-c3" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:940px;top:634px;width:820px;padding:34px 40px;background:#F2B705;">
        <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vQ3}">3. GIÁ TRỊ CUỐI 2026 CÒN NGON?</div>
      </div>

      <div id="s03-notrev" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:940px;top:856px;">
        ${ICONS.cross}<span>KHÔNG PHẢI VIDEO REVIEW 2026</span>
      </div>
      <div id="s03-seal" class="nh-hpill pine" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:940px;top:856px;font-size:30px;">
        ${ICONS.star}<span data-var-text="${vTag}">KHÔNG REVIEW • NHÌN LẠI HUYỀN THOẠI</span>
      </div>
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s03-cam'), { scale: 1 }, { scale: 1.018, duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  floatIdle('#s03-hero', ${dur.toFixed(2)}, 12);
  drawPath('#s03-l1', 1.20, 0.55);
  popIn('#s03-c1', 1.35, { x: 26 }, { x: 0 }, 0.38);
  drawPath('#s03-l2', 2.85, 0.55);
  popIn('#s03-c2', 3.00, { x: 26 }, { x: 0 }, 0.38);
  drawPath('#s03-l3', 4.90, 0.55);
  popIn('#s03-c3', 5.05, { x: 26 }, { x: 0 }, 0.38);
  popIn('#s03-notrev', 10.20, { scale: 0.9 }, { scale: 1 }, 0.34);
  tl.to(q('#s03-notrev'), { autoAlpha: 0, duration: 0.25 }, 14.70);
  popIn('#s03-seal', 14.95, { scale: 0.88 }, { scale: 1 }, 0.44);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #04: Living Idle PNG (research_stack.png) + Noel Receipt + Crimson Wax Seal
function buildScene04() {
  const n = "04";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 5.40, "pop");
  queueSfx(st, 8.60, "slam");

  const vSeal = regVar("s04_seal", "Cảnh 04 — Con dấu", "KHÔNG NHÀ TÀI TRỢ");

  const bodyHtml = canvasShell(`
    <img id="s04-img" class="ill-img" src="../assets/illustrations/research_stack.png" alt="Research Stack" data-layout-allow-overlap data-layout-allow-occlusion style="left:96px;top:160px;width:660px;height:750px;"/>
    <div id="s04-rcp" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:820px;top:148px;width:960px;background:#F7F2E8;">
      <div class="nh-candy-strip" data-layout-allow-overlap></div>
      <div style="padding:36px 46px 44px 46px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #14231B;padding-bottom:18px;margin-bottom:12px;">
          <div style="font-family:'JetBrains Mono',monospace;font-weight:900;font-size:36px;color:#14231B;">HỒ SƠ ĐA NGUỒN</div>
          <div style="background:#D6EAF8;border:3px solid #14231B;border-radius:12px;padding:6px 18px;font-family:'JetBrains Mono',monospace;font-weight:900;font-size:22px;color:#14231B;">2024–2026</div>
        </div>
        <div id="s04-r1" class="nh-rcp-row"><span>01. SỐ LIỆU BÁO CHÍ QUỐC TẾ</span><span>XÁC MINH</span></div>
        <div id="s04-r2" class="nh-rcp-row"><span>02. PHẢN HỒI CỘNG ĐỒNG</span><span>THỰC TẾ</span></div>
        <div id="s04-r3" class="nh-rcp-row"><span>03. GÓP Ý / CẦN ĐÍNH CHÍNH</span><span>COMMENT</span></div>
        <div id="s04-tot" style="margin-top:26px;padding:20px 26px;background:#145A32;color:#F7F2E8;border:4px solid #14231B;border-radius:16px;display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:28px;">
          <span>CHẾ ĐỘ ĐỘC LẬP:</span>
          <span style="color:#F2B705;">100% KHÁCH QUAN</span>
        </div>
      </div>
    </div>
    <div id="s04-seal" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:120px;bottom:86px;font-size:32px;z-index:22;">
      ${ICONS.shield}<span data-var-text="${vSeal}">KHÔNG NHÀ TÀI TRỢ</span>
    </div>
  `);

  const scriptInner = `
  tl.set(q('#s04-seal'), { rotation: -6 }, 0);
  floatIdle('#s04-img', ${dur.toFixed(2)}, 12);
  popIn('#s04-rcp', 0.25, { x: 28 }, { x: 0 }, 0.42);
  popIn('#s04-r2', 3.40, { x: -16 }, { x: 0 }, 0.34);
  popIn('#s04-r3', 5.40, { x: -16 }, { x: 0 }, 0.34);
  popIn('#s04-tot', 8.00, { scale: 0.94 }, { scale: 1 }, 0.36);
  popIn('#s04-seal', 8.60, { scale: 1.3 }, { scale: 1, rotation: -6 }, 0.44, 'back.out(1.6)');
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #05: YouTube Shopping x Shopee UI Simulator + SVG Cursor + Gift Bag
function buildScene05() {
  const n = "05";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 4.90, "click");
  queueSfx(st, 5.60, "ding");

  const vCard = regVar("s05_card", "Cảnh 05 — Thẻ Shopping", "YOUTUBE SHOPPING x SHOPEE • VOUCHER ĐỘC QUYỀN");
  const vPill = regVar("s05_pill", "Cảnh 05 — Pill", "ẤN ĐỂ ỦNG HỘ KÊNH");

  const bodyHtml = canvasShell(`
    <!-- Mock Dark Player Window -->
    <div id="s05-player" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:84px;top:118px;width:1100px;height:760px;background:#14231B;overflow:visible;">
      <!-- YouTube SVG Play Icon center -->
      <svg viewBox="0 0 1100 760" width="1100" height="760" data-layout-allow-overlap>
        <rect x="466" y="294" width="168" height="114" rx="28" fill="#C62828" stroke="#F7F2E8" stroke-width="4"/>
        <polygon points="530,322 530,382 586,352" fill="#FFFFFF"/>
        <rect x="42" y="688" width="1016" height="14" rx="7" fill="#0B203B"/>
        <rect x="42" y="688" width="420" height="14" rx="7" fill="#C62828"/>
      </svg>
      <!-- Bottom-left Shopping Tag Popup -->
      <div id="s05-tag" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:36px;bottom:86px;width:680px;background:#F7F2E8;padding:22px 26px;">
        <div style="font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:900;color:#145A32;margin-bottom:6px;">SẢN PHẨM GẮN GÓC DƯỚI</div>
        <div style="font-size:28px;font-weight:900;color:#C62828;" data-var-text="${vCard}">YOUTUBE SHOPPING x SHOPEE • VOUCHER ĐỘC QUYỀN</div>
      </div>
      <!-- Animated SVG Cursor -->
      <svg id="s05-cursor" viewBox="0 0 48 48" width="64" height="64" data-layout-allow-overlap style="position:absolute;left:580px;top:280px;z-index:25;pointer-events:none;">
        <polygon points="8,4 8,40 18,30 28,44 34,40 24,26 38,26" fill="#F2B705" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
      </svg>
    </div>
    <img id="s05-gift" class="ill-img" src="../assets/illustrations/youtube_shopping_gift.png" alt="YouTube Shopping Gift" data-layout-allow-overlap data-layout-allow-occlusion style="left:1220px;top:148px;width:620px;height:680px;"/>
    <div id="s05-cta" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:96px;bottom:88px;font-size:32px;">
      ${ICONS.star}<span data-var-text="${vPill}">ẤN ĐỂ ỦNG HỘ KÊNH</span>
    </div>
  `);

  const scriptInner = `
  floatIdle('#s05-gift', ${dur.toFixed(2)}, 12);
  tl.fromTo(q('#s05-player'), { scale: 0.95 }, { scale: 1, duration: 0.45, ease: 'power3.out' }, 0);
  tl.to(q('#s05-cursor'), { x: -160, y: 270, duration: 1.4, ease: 'power2.inOut' }, 3.20);
  tl.to(q('#s05-cursor'), { scale: 0.84, duration: 0.14 }, 4.85);
  tl.to(q('#s05-cursor'), { scale: 1, duration: 0.18 }, 5.02);
  popIn('#s05-tag', 5.10, { scale: 0.88, y: 18 }, { scale: 1, y: 0 }, 0.40);
  popIn('#s05-cta', 8.40, { scale: 0.9, y: 18 }, { scale: 1, y: 0 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #06: Mechanical Pipeline Machine (conveyor_gate_2023.png + Rigged Spinning Gears)
function buildScene06() {
  const n = "06";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 5.40, "pop");
  queueSfx(st, 11.40, "ding");
  queueSfx(st, 14.80, "warn");

  const vTop = regVar("s06_top", "Cảnh 06 — Thời điểm", "TRƯỚC Q1/2024 • TOP 10 TOÀN CẦU 2023");
  const vGalA = regVar("s06_a", "Cảnh 06 — Galaxy A", "GALAXY A: LỌT TOP 10");
  const vGalS = regVar("s06_s", "Cảnh 06 — Dòng S", "FLAGSHIP DÒNG S: 0 CHIẾC");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
      ${gearSvg("s06-g1", 260, 260, 118, "#F2B705")}
      ${gearSvg("s06-g2", 1660, 260, 118, "#D6EAF8")}
    </svg>
    <div id="s06-hdr" class="nh-hpill dark" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;top:64px;transform:translateX(-50%);font-size:34px;">
      <span data-var-text="${vTop}">TRƯỚC Q1/2024 • TOP 10 TOÀN CẦU 2023</span>
    </div>
    <img id="s06-conv" class="ill-img" src="../assets/illustrations/conveyor_gate_2023.png" alt="Conveyor Gate" data-layout-allow-overlap data-layout-allow-occlusion style="left:410px;top:170px;width:1100px;height:700px;"/>
    <div id="s06-pa" class="nh-hpill pine" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:132px;bottom:76px;font-size:32px;">
      ${ICONS.check}<span data-var-text="${vGalA}">GALAXY A: LỌT TOP 10</span>
    </div>
    <div id="s06-ps" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:132px;bottom:76px;font-size:32px;">
      ${ICONS.cross}<span data-var-text="${vGalS}">FLAGSHIP DÒNG S: 0 CHIẾC</span>
    </div>
  `);

  const scriptInner = `
  tl.to(q('#s06-g1'), { rotation: 240, svgOrigin: '260 260', duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  tl.to(q('#s06-g2'), { rotation: -240, svgOrigin: '1660 260', duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  floatIdle('#s06-conv', ${dur.toFixed(2)}, 8);
  popIn('#s06-hdr', 5.20, { y: -20 }, { y: 0 }, 0.40);
  popIn('#s06-pa', 11.20, { x: -30 }, { x: 0 }, 0.42);
  popIn('#s06-ps', 14.60, { scale: 1.18, x: 30 }, { scale: 1, x: 0 }, 0.44);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #09: Trophy Podium + Rigged Horizontal Growth Bars (16.82M vs 13.2M vs 7.14M)
function buildScene09() {
  const n = "09";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 1.50, "ding");
  queueSfx(st, 5.40, "pop");
  queueSfx(st, 7.80, "pop");
  queueSfx(st, 10.20, "sparkle");

  const vUlt = regVar("s09_ult", "Cảnh 09 — Ultra", "S24 ULTRA: 16,82 TRIỆU");
  const vS24 = regVar("s09_s24", "Cảnh 09 — S24", "S24: 13,20 TRIỆU");
  const vPls = regVar("s09_pls", "Cảnh 09 — Plus", "S24+: 7,14 TRIỆU");
  const vMed = regVar("s09_med", "Cảnh 09 — Hạng", "HẠNG #9 TOÀN CẦU");

  const bodyHtml = canvasShell(`
    <img id="s09-cup" class="ill-img" src="../assets/illustrations/trophy_podium_s24u.png" alt="Trophy S24 Ultra" data-layout-allow-overlap data-layout-allow-occlusion style="left:80px;top:150px;width:690px;height:780px;"/>
    <svg viewBox="0 0 1080 780" width="1080" height="780" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:780px;top:145px;z-index:8;">
      <rect x="16" y="16" width="1048" height="748" rx="24" fill="#EAE0CF" stroke="#14231B" stroke-width="5"/>
      <text x="64" y="96" font-size="38" font-weight="900" fill="#14231B">DOANH SỐ 2024 THEO TỪNG MẪU</text>
      <!-- S24 Ultra -->
      <rect x="64" y="160" width="940" height="114" rx="18" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
      <rect id="s09-b1" x="70" y="166" width="910" height="102" rx="14" fill="#C62828" stroke="#14231B" stroke-width="3"/>
      <text x="104" y="229" font-size="36" font-weight="900" fill="#FFFFFF" data-var-text="${vUlt}">S24 ULTRA: 16,82 TRIỆU</text>
      <!-- S24 -->
      <rect x="64" y="322" width="940" height="108" rx="18" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
      <rect id="s09-b2" x="70" y="328" width="710" height="96" rx="14" fill="#145A32" stroke="#14231B" stroke-width="3"/>
      <text x="104" y="388" font-size="32" font-weight="900" fill="#F7F2E8" data-var-text="${vS24}">S24: 13,20 TRIỆU</text>
      <!-- S24+ -->
      <rect x="64" y="478" width="940" height="104" rx="18" fill="#F7F2E8" stroke="#14231B" stroke-width="4"/>
      <rect id="s09-b3" x="70" y="484" width="430" height="92" rx="14" fill="#D6EAF8" stroke="#14231B" stroke-width="3"/>
      <text x="104" y="542" font-size="30" font-weight="900" fill="#14231B" data-var-text="${vPls}">S24+: 7,14 TRIỆU</text>
    </svg>
    <div id="s09-medal" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:124px;bottom:140px;font-size:34px;z-index:12;">
      ${ICONS.star}<span data-var-text="${vMed}">HẠNG #9 TOÀN CẦU</span>
    </div>
  `);

  const scriptInner = `
  floatIdle('#s09-cup', ${dur.toFixed(2)}, 10);
  tl.fromTo(q('#s09-b1'), { scaleX: 0.05, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.85, ease: 'back.out(1.2)' }, 1.50);
  tl.fromTo(q('#s09-b2'), { scaleX: 0.05, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.70, ease: 'power2.out' }, 5.30);
  tl.fromTo(q('#s09-b3'), { scaleX: 0.05, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.65, ease: 'power2.out' }, 7.80);
  popIn('#s09-medal', 10.10, { scale: 0.8, y: 20 }, { scale: 1, y: 0 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #10: Mechanical Balance Scale (Strict svgOrigin Fulcrum Pivot) + gold_coins_stack.png
function buildScene10() {
  const n = "10";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 3.60, "pop");
  queueSfx(st, 11.40, "slam");

  const vTop = regVar("s10_top", "Cảnh 10 — Chủ đề", "CUỘC ĐUA FLAGSHIP NGHÌN ĐÔ");
  const vLeft = regVar("s10_left", "Cảnh 10 — Đối thủ", "XIAOMI • OPPO • VIVO • ONEPLUS");
  const vRight = regVar("s10_right", "Cảnh 10 — Thuyết phục", "THUYẾT PHỤC SỐ ĐÔNG ($1.000+)");

  const bodyHtml = canvasShell(`
    <div id="s10-hdr" class="nh-hpill dark" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;top:58px;transform:translateX(-50%);font-size:34px;">
      <span data-var-text="${vTop}">CUỘC ĐUA FLAGSHIP NGHÌN ĐÔ</span>
    </div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:5;">
      <!-- Central Static Fulcrum Stand at (960, 440) -->
      <polygon points="960,440 886,870 1034,870" fill="#14231B"/>
      <rect x="760" y="852" width="400" height="44" rx="18" fill="#14231B"/>
      <!-- Rotating Balance Beam centered directly at (960, 440) -->
      <g id="s10-beam">
        <line x1="360" y1="440" x2="1560" y2="440" stroke="#14231B" stroke-width="20" stroke-linecap="round"/>
        <circle cx="960" cy="440" r="28" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
        <!-- Left Pan -->
        <line x1="420" y1="440" x2="350" y2="570" stroke="#14231B" stroke-width="6"/>
        <line x1="420" y1="440" x2="490" y2="570" stroke="#14231B" stroke-width="6"/>
        <rect x="180" y="566" width="480" height="176" rx="22" fill="#D6EAF8" stroke="#14231B" stroke-width="6"/>
        <text x="420" y="640" text-anchor="middle" font-size="25" font-weight="900" fill="#14231B" data-var-text="${vLeft}">XIAOMI • OPPO • VIVO • ONEPLUS</text>
        <text x="420" y="694" text-anchor="middle" font-size="28" font-weight="900" fill="#C62828">THÔNG SỐ CẤU HÌNH KHỦNG</text>
        <!-- Right Heavy Pan -->
        <line x1="1500" y1="440" x2="1430" y2="570" stroke="#14231B" stroke-width="6"/>
        <line x1="1500" y1="440" x2="1570" y2="570" stroke="#14231B" stroke-width="6"/>
        <rect x="1230" y="566" width="540" height="176" rx="22" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
        <text x="1500" y="644" text-anchor="middle" font-size="28" font-weight="900" fill="#14231B" data-var-text="${vRight}">THUYẾT PHỤC SỐ ĐÔNG ($1.000+)</text>
        <text x="1500" y="696" text-anchor="middle" font-size="26" font-weight="900" fill="#145A32">16,82 TRIỆU MÁY S24 ULTRA</text>
      </g>
    </svg>
    <img id="s10-coins" class="ill-img" src="../assets/illustrations/gold_coins_stack.png" alt="Gold Coins" data-layout-allow-overlap data-layout-allow-occlusion style="left:1340px;top:178px;width:320px;height:320px;"/>
  `);

  const scriptInner = `
  popIn('#s10-hdr', 0.25, { y: -16 }, { y: 0 }, 0.36);
  tl.set(q('#s10-beam'), { rotation: -9, svgOrigin: '960 440' }, 0);
  popIn('#s10-coins', 11.10, { y: -120, scale: 0.7 }, { y: 0, scale: 1 }, 0.50);
  tl.to(q('#s10-beam'), { rotation: 11, svgOrigin: '960 440', duration: 0.85, ease: 'back.out(1.5)' }, 11.40);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #11: Hybrid Vietnam Map WITH Explicit Hoang Sa & Truong Sa Archipelagos + Rigged Radar
function buildScene11() {
  const n = "11";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 6.20, "ping");
  queueSfx(st, 12.20, "ding");

  const vDate = regVar("s11_date", "Cảnh 11 — Ngày mở bán", "TỐI 27/01/2024 • SÁT TẾT GIÁP THÌN");
  const vRec = regVar("s11_rec", "Cảnh 11 — Kỷ lục VN", "KỶ LỤC ĐẶT TRƯỚC 5 NĂM");
  const vSub = regVar("s11_sub", "Cảnh 11 — Chú thích", "VƯỢT MỌI KỶ LỤC DÒNG S TỪ 2019");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
      <!-- Expanding Concentric Radar Rings -->
      <circle cx="480" cy="540" r="390" fill="none" stroke="#C62828" stroke-width="5" stroke-dasharray="16 12" opacity="0.45"/>
      <circle cx="480" cy="540" r="260" fill="none" stroke="#145A32" stroke-width="5" opacity="0.52"/>
      <circle id="s11-pulse" cx="480" cy="540" r="140" fill="none" stroke="#F2B705" stroke-width="6"/>
      <!-- Vietnam Red Flag SVG -->
      <rect x="74" y="84" width="144" height="96" rx="14" fill="#C62828" stroke="#14231B" stroke-width="5"/>
      <polygon points="146,104 153,125 175,125 157,138 164,159 146,146 128,159 135,138 117,125 139,125" fill="#F2B705"/>
      <!-- Quần đảo Hoàng Sa (East of Central Vietnam) -->
      <g id="s11-hs" data-layout-allow-overlap data-layout-allow-occlusion>
        <circle cx="670" cy="500" r="64" fill="#D6EAF8" fill-opacity="0.65" stroke="#C62828" stroke-width="4" stroke-dasharray="9 6"/>
        <path d="M645,478 L660,470 L670,482 L656,492 Z" fill="#F2B705" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M678,476 L696,472 L702,486 L683,492 Z" fill="#145A32" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M636,506 L652,500 L656,515 L639,518 Z" fill="#145A32" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M672,504 L690,499 L694,515 L676,520 Z" fill="#F2B705" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="705" cy="508" r="6" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <circle cx="660" cy="526" r="6" fill="#C62828" stroke="#14231B" stroke-width="3"/>
        <rect x="556" y="566" width="234" height="46" rx="14" fill="#FFFBF2" stroke="#14231B" stroke-width="4"/>
        <text x="673" y="597" text-anchor="middle" font-size="22" font-weight="900" fill="#14231B">Quần đảo Hoàng Sa</text>
      </g>
      <!-- Quần đảo Trường Sa (East of South-Central Vietnam) -->
      <g id="s11-ts" data-layout-allow-overlap data-layout-allow-occlusion>
        <circle cx="728" cy="766" r="82" fill="#D6EAF8" fill-opacity="0.65" stroke="#C62828" stroke-width="4" stroke-dasharray="9 6"/>
        <path d="M690,730 L706,725 L712,738 L694,743 Z" fill="#F2B705" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M732,728 L752,722 L757,737 L736,743 Z" fill="#145A32" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M676,762 L693,757 L697,771 L679,776 Z" fill="#145A32" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M715,758 L735,752 L739,768 L718,773 Z" fill="#F2B705" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M754,758 L774,754 L777,770 L758,774 Z" fill="#145A32" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M699,791 L716,785 L720,800 L702,804 Z" fill="#C62828" stroke="#14231B" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="745" cy="798" r="7" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <circle cx="722" cy="712" r="6" fill="#F2B705" stroke="#14231B" stroke-width="3"/>
        <rect x="610" y="848" width="242" height="46" rx="14" fill="#FFFBF2" stroke="#14231B" stroke-width="4"/>
        <text x="731" y="879" text-anchor="middle" font-size="22" font-weight="900" fill="#14231B">Quần đảo Trường Sa</text>
      </g>
    </svg>
    <!-- Mainland Vietnam Cutout (374x795 locked aspect = 0.4704 -> 394x838) -->
    <img id="s11-map" class="ill-img" src="../assets/illustrations/vietnam_tet_s24u.png" alt="Bản đồ Việt Nam" data-layout-allow-overlap data-layout-allow-occlusion style="left:168px;top:116px;width:394px;height:838px;"/>
    <!-- Right Cards strictly x >= 940 so ZERO collision with Hoang Sa / Truong Sa -->
    <div id="s11-c1" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:960px;top:186px;width:856px;padding:38px 42px;background:#F7F2E8;">
      <div style="font-size:36px;font-weight:900;color:#14231B;" data-var-text="${vDate}">TỐI 27/01/2024 • SÁT TẾT GIÁP THÌN</div>
    </div>
    <div id="s11-c2" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:960px;top:372px;width:856px;padding:48px 42px;background:#F2B705;">
      <div style="font-size:48px;font-weight:900;color:#14231B;margin-bottom:14px;" data-var-text="${vRec}">KỶ LỤC ĐẶT TRƯỚC 5 NĂM</div>
      <div style="font-size:28px;font-weight:800;color:#145A32;">ÁP ĐẢO TOÀN DÒNG GALAXY S TẠI VIỆT NAM</div>
    </div>
    <div id="s11-pill" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:960px;top:670px;font-size:32px;">
      ${ICONS.star}<span data-var-text="${vSub}">VƯỢT MỌI KỶ LỤC DÒNG S TỪ 2019</span>
    </div>
  `);

  const scriptInner = `
  tl.fromTo(q('#s11-map'), { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: 'power3.out' }, 0);
  popIn('#s11-hs', 1.40, { scale: 0.85 }, { scale: 1 }, 0.45);
  popIn('#s11-ts', 1.70, { scale: 0.85 }, { scale: 1 }, 0.45);
  tl.fromTo(q('#s11-pulse'), { scale: 0.6, opacity: 0.9, svgOrigin: '480 540' }, { scale: 2.6, opacity: 0, svgOrigin: '480 540', duration: 2.2, ease: 'power1.out' }, 2.00);
  popIn('#s11-c1', 6.10, { x: 26 }, { x: 0 }, 0.42);
  popIn('#s11-c2', 12.10, { scale: 0.9, y: 24 }, { scale: 1, y: 0 }, 0.46);
  popIn('#s11-pill', 13.80, { y: 18 }, { y: 0 }, 0.36);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #16: Price Trajectory Curve + gold_coins_stack.png (33.99M / 44.49M -> ~23M -> <16M)
function buildScene16() {
  const n = "16";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "whoosh");
  queueSfx(st, 2.20, "pop");
  queueSfx(st, 9.20, "ping");
  queueSfx(st, 13.40, "ding");

  const vP1 = regVar("s16_p1", "Cảnh 16 — Giá mở bán", "MỞ BÁN: 33,99TR (256GB) • 44,49TR (1TB)");
  const vP2 = regVar("s16_p2", "Cảnh 16 — Cuối 2024", "~23 TRIỆU (CUỐI 2024)");
  const vP3 = regVar("s16_p3", "Cảnh 16 — Cuối 2026", "< 16 TRIỆU (MÁY CŨ 2026)");

  const bodyHtml = canvasShell(`
    <img id="s16-coins" class="ill-img" src="../assets/illustrations/gold_coins_stack.png" alt="Gold Coins" data-layout-allow-overlap data-layout-allow-occlusion style="left:82px;top:490px;width:440px;height:440px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:5;">
      <path id="s16-line" d="M 380 280 L 980 510 L 1460 760" fill="none" stroke="#C62828" stroke-width="14" stroke-dasharray="22 14" stroke-linecap="round"/>
      <circle id="s16-d1" cx="380" cy="280" r="24" fill="#C62828" stroke="#14231B" stroke-width="5"/>
      <circle id="s16-d2" cx="980" cy="510" r="24" fill="#D6EAF8" stroke="#14231B" stroke-width="5"/>
      <circle id="s16-d3" cx="1460" cy="760" r="28" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
    </svg>
    <div id="s16-b1" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:140px;top:148px;font-size:32px;">
      <span data-var-text="${vP1}">MỞ BÁN: 33,99TR (256GB) • 44,49TR (1TB)</span>
    </div>
    <div id="s16-b2" class="nh-hpill frost" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:760px;top:374px;font-size:34px;">
      <span data-var-text="${vP2}">~23 TRIỆU (CUỐI 2024)</span>
    </div>
    <div id="s16-b3" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:120px;bottom:140px;font-size:38px;">
      ${ICONS.star}<span data-var-text="${vP3}">&lt; 16 TRIỆU (MÁY CŨ 2026)</span>
    </div>
  `);

  const scriptInner = `
  floatIdle('#s16-coins', ${dur.toFixed(2)}, 12);
  popIn('#s16-d1', 2.00, { scale: 0.4 }, { scale: 1 }, 0.34);
  popIn('#s16-b1', 2.20, { y: -16 }, { y: 0 }, 0.40);
  drawPath('#s16-line', 2.60, 11.20, 'none');
  popIn('#s16-d2', 9.00, { scale: 0.4 }, { scale: 1 }, 0.34);
  popIn('#s16-b2', 9.20, { y: -16 }, { y: 0 }, 0.40);
  popIn('#s16-d3', 13.20, { scale: 0.4 }, { scale: 1 }, 0.38);
  popIn('#s16-b3', 13.40, { scale: 0.88, y: 18 }, { scale: 1, y: 0 }, 0.46);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #17: Blueprint X-Ray CAD (#071426) + s24u_hero_titanium.png + 4 Pillars
function buildScene17() {
  const n = "17";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 6.20, "sparkle");
  queueSfx(st, 8.80, "ping");

  const vC = regVar("s17_center", "Cảnh 17 — Tâm", "4 CỘT MỐC PHẦN CỨNG & PHẦN MỀM");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
      <path id="s17-t1" d="M 790 420 L 580 280" stroke="#38BDF8" stroke-width="5" stroke-dasharray="10 8"/>
      <path id="s17-t2" d="M 1130 420 L 1340 280" stroke="#38BDF8" stroke-width="5" stroke-dasharray="10 8"/>
      <path id="s17-t3" d="M 790 660 L 580 780" stroke="#38BDF8" stroke-width="5" stroke-dasharray="10 8"/>
      <path id="s17-t4" d="M 1130 660 L 1340 780" stroke="#38BDF8" stroke-width="5" stroke-dasharray="10 8"/>
      <g id="s17-scan"><rect x="640" y="180" width="640" height="6" rx="3" fill="#38BDF8" opacity="0.85"/></g>
    </svg>
    <div id="s17-hdr" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:50%;top:56px;transform:translateX(-50%);font-size:34px;">
      ${ICONS.star}<span data-var-text="${vC}">4 CỘT MỐC PHẦN CỨNG &amp; PHẦN MỀM</span>
    </div>
    <img id="s17-hero" class="ill-img" src="../assets/illustrations/s24u_hero_titanium.png" alt="S24U XRay" data-layout-allow-overlap data-layout-allow-occlusion style="left:750px;top:210px;width:420px;height:630px;"/>
    <div id="s17-n1" class="nh-hpill bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:130px;top:224px;font-size:30px;">1. GALAXY AI</div>
    <div id="s17-n2" class="nh-hpill bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:130px;top:224px;font-size:30px;">2. GORILLA ARMOR</div>
    <div id="s17-n3" class="nh-hpill bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:130px;bottom:200px;font-size:30px;">3. 7 NĂM CẬP NHẬT</div>
    <div id="s17-n4" class="nh-hpill bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:130px;bottom:200px;font-size:30px;">4. S PEN BLUETOOTH</div>
  `, "nh-bp");

  const scriptInner = `
  popIn('#s17-hdr', 0.25, { y: -16 }, { y: 0 }, 0.36);
  floatIdle('#s17-hero', ${dur.toFixed(2)}, 10);
  tl.to(q('#s17-scan'), { y: 650, duration: 2.8, ease: 'sine.inOut' }, 1.20);
  tl.to(q('#s17-scan'), { y: 0, duration: 2.8, ease: 'sine.inOut' }, 4.20);
  drawPath('#s17-t1', 6.10, 0.40); popIn('#s17-n1', 6.20, { scale: 0.85 }, { scale: 1 }, 0.36);
  drawPath('#s17-t2', 6.90, 0.40); popIn('#s17-n2', 7.00, { scale: 0.85 }, { scale: 1 }, 0.36);
  drawPath('#s17-t3', 7.70, 0.40); popIn('#s17-n3', 7.80, { scale: 0.85 }, { scale: 1 }, 0.36);
  drawPath('#s17-t4', 8.50, 0.40); popIn('#s17-n4', 8.60, { scale: 0.85 }, { scale: 1 }, 0.36);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #19: Dual-Lane Card Sorter + ai_sparkle_phone.png + Rotating Gears
function buildScene19() {
  const n = "19";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.20, "ding");
  queueSfx(st, 4.40, "warn");
  queueSfx(st, 8.80, "ping");

  const vL = regVar("s19_left", "Cảnh 19 — Samsung", "SAMSUNG 2024: LÀM THẬT • MƯỢT NGAY");
  const vR = regVar("s19_right", "Cảnh 19 — Đối thủ", "ĐỐI THỦ: TRÌ HOÃN 2 NĂM • KIỆN TỤNG");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;">
      ${gearSvg("s19-g1", 330, 860, 82, "#F2B705")}
      ${gearSvg("s19-g2", 1590, 860, 82, "#D6EAF8")}
    </svg>
    <div id="s19-c1" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:84px;top:164px;width:540px;height:520px;background:#145A32;color:#F7F2E8;padding:42px;display:flex;flex-direction:column;justify-content:center;gap:24px;">
      <div>${ICONS.check}</div>
      <div style="font-size:40px;font-weight:900;color:#F2B705;" data-var-text="${vL}">SAMSUNG 2024: LÀM THẬT • MƯỢT NGAY</div>
      <div style="font-size:26px;font-weight:700;color:#F7F2E8;">TÍNH NĂNG DÙNG NGAY LẬP TỨC KHI MỞ HỘP</div>
    </div>
    <img id="s19-ai" class="ill-img" src="../assets/illustrations/ai_sparkle_phone.png" alt="Galaxy AI" data-layout-allow-overlap data-layout-allow-occlusion style="left:690px;top:156px;width:540px;height:690px;"/>
    <div id="s19-c2" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="right:84px;top:164px;width:540px;height:520px;background:#C62828;color:#FFFFFF;padding:42px;display:flex;flex-direction:column;justify-content:center;gap:24px;">
      <div>${ICONS.cross}</div>
      <div style="font-size:40px;font-weight:900;color:#F2B705;" data-var-text="${vR}">ĐỐI THỦ: TRÌ HOÃN 2 NĂM • KIỆN TỤNG</div>
      <div style="font-size:26px;font-weight:700;color:#FFFFFF;">QUẢNG CÁO SỚM NHƯNG CHƯA HOÀN THIỆN</div>
    </div>
  `);

  const scriptInner = `
  tl.to(q('#s19-g1'), { rotation: 180, svgOrigin: '330 860', duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  tl.to(q('#s19-g2'), { rotation: -180, svgOrigin: '1590 860', duration: ${dur.toFixed(2)}, ease: 'none' }, 0);
  floatIdle('#s19-ai', ${dur.toFixed(2)}, 12);
  popIn('#s19-c1', 0.25, { x: -30 }, { x: 0 }, 0.42);
  popIn('#s19-c2', 4.30, { x: 30 }, { x: 0 }, 0.42);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #25: Editorial Collage Reddit / Android Central (PA1!) + community_praise_phone.png
function buildScene25() {
  const n = "25";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 11.40, "pop");
  queueSfx(st, 15.80, "ding");
  queueSfx(st, 22.00, "sparkle");

  const vRed = regVar("s25_red", "Cảnh 25 — Reddit/YT", "REDDIT & YOUTUBE 2026: KHÔNG CÓ LÝ DO ĐỂ LÊN ĐỜI MÁY MỚI!");
  const vAc = regVar("s25_ac", "Cảnh 25 — Android Central", "ANDROID CENTRAL (TỔNG HỢP): \"CÓ TẤT CẢ MỌI THỨ VÀ HƠN THẾ NỮA\"");
  const vBot = regVar("s25_bot", "Cảnh 25 — Tổng kết", "3 ĐIỂM BỀN BỈ THEO THỜI GIAN");

  const bodyHtml = canvasShell(`
    <div class="nh-pin" data-layout-allow-overlap style="left:108px;top:148px;"></div>
    <img id="s25-comm" class="ill-img" src="../assets/illustrations/community_praise_phone.png" alt="Community Praise" data-layout-allow-overlap data-layout-allow-occlusion style="left:82px;top:150px;width:660px;height:760px;"/>
    <div id="s25-c1" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:810px;top:148px;width:980px;padding:42px 46px;background:#D6EAF8;">
      <div style="font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:900;color:#145A32;margin-bottom:12px;">CỘNG ĐỒNG SAU 2–3 NĂM SỬ DỤNG</div>
      <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vRed}">REDDIT &amp; YOUTUBE 2026: KHÔNG CÓ LÝ DO ĐỂ LÊN ĐỜI MÁY MỚI!</div>
    </div>
    <div id="s25-c2" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:810px;top:430px;width:980px;padding:46px 46px;background:#F2B705;">
      <div style="font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:900;color:#C62828;margin-bottom:12px;">ĐÁNH GIÁ TỔNG HỢP CHUYÊN TRANG 2025–2026</div>
      <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vAc}">ANDROID CENTRAL (TỔNG HỢP): &quot;CÓ TẤT CẢ MỌI THỨ VÀ HƠN THẾ NỮA&quot;</div>
    </div>
    <div id="s25-pill" class="nh-hpill pine" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:810px;bottom:140px;font-size:34px;">
      ${ICONS.star}<span data-var-text="${vBot}">3 ĐIỂM BỀN BỈ THEO THỜI GIAN</span>
    </div>
  `);

  const scriptInner = `
  floatIdle('#s25-comm', ${dur.toFixed(2)}, 12);
  popIn('#s25-c1', 11.20, { x: 26 }, { x: 0 }, 0.44);
  popIn('#s25-c2', 15.60, { scale: 0.9, y: 24 }, { scale: 1, y: 0 }, 0.46);
  popIn('#s25-pill', 22.00, { y: 18 }, { y: 0 }, 0.40);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #29: Blueprint X-Ray (#071426) + 100% CONCENTRIC Pressure Gauge + ram_vs_cpu.png
function buildScene29() {
  const n = "29";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 4.80, "warn");
  queueSfx(st, 7.60, "slam");
  queueSfx(st, 12.20, "ding");

  const vStorm = regVar("s29_storm", "Cảnh 29 — Bão giá", "BÃO GIÁ RAM + CHIP TIẾN TRÌNH 2NM");
  const vNew = regVar("s29_new", "Cảnh 29 — Giá flagship 2026", "FLAGSHIP MỚI 2026: 35–40 TRIỆU");
  const vWin = regVar("s29_win", "Cảnh 29 — Kết luận", "S24 ULTRA: GIÁ TRỊ SỬ DỤNG VÔ ĐỐI");

  // Exact single concentric polar center (cx=1340, cy=560), r=180, bezel=226
  const cx = 1340, cy = 560, r = 180;
  const pt = (deg, rad) => {
    const rads = (deg * Math.PI) / 180;
    return [+(cx + rad * Math.cos(rads)).toFixed(2), +(cy + rad * Math.sin(rads)).toFixed(2)];
  };
  const [ax0, ay0] = pt(150, r);
  const [ax1, ay1] = pt(30, r);
  const [wx0, wy0] = pt(-90, r);
  const [wx1, wy1] = pt(-30, r);
  const [dx1, dy1] = pt(30, r);
  const ticks = [];
  for (let d = 150; d <= 390; d += 30) {
    const [tx0, ty0] = pt(d, r - 42);
    const [tx1, ty1] = pt(d, r - 24);
    ticks.push(`<line x1="${tx0}" y1="${ty0}" x2="${tx1}" y2="${ty1}"/>`);
  }

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:5;">
      <circle cx="${cx}" cy="${cy}" r="228" fill="#0B203B" stroke="#38BDF8" stroke-width="6"/>
      <path d="M ${ax0} ${ay0} A ${r} ${r} 0 1 1 ${ax1} ${ay1}" fill="none" stroke="#1E3A5F" stroke-width="34" stroke-linecap="round"/>
      <path d="M ${wx0} ${wy0} A ${r} ${r} 0 0 1 ${wx1} ${wy1}" fill="none" stroke="#F2B705" stroke-width="34"/>
      <path d="M ${wx1} ${wy1} A ${r} ${r} 0 0 1 ${dx1} ${dy1}" fill="none" stroke="#C62828" stroke-width="34" stroke-linecap="round"/>
      <g stroke="#BAE6FD" stroke-width="4" stroke-linecap="round" opacity="0.82">${ticks.join("")}</g>
      <!-- Needle strictly anchored around (1340, 560) rotated cleanly via svgOrigin -->
      <g id="s29-needle">
        <line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy - 142}" stroke="#F2B705" stroke-width="14" stroke-linecap="round"/>
        <circle cx="${cx}" cy="${cy}" r="22" fill="#F2B705" stroke="#14231B" stroke-width="5"/>
      </g>
    </svg>
    <img id="s29-ram" class="ill-img" src="../assets/illustrations/ram_vs_cpu.png" alt="RAM vs CPU" data-layout-allow-overlap data-layout-allow-occlusion style="left:112px;top:196px;width:620px;height:620px;"/>
    <div id="s29-n1" class="nh-hpill bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:996px;top:148px;font-size:30px;">
      <span data-var-text="${vStorm}">BÃO GIÁ RAM + CHIP TIẾN TRÌNH 2NM</span>
    </div>
    <div id="s29-n2" class="nh-hpill crimson" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:1020px;bottom:148px;font-size:32px;">
      <span data-var-text="${vNew}">FLAGSHIP MỚI 2026: 35–40 TRIỆU</span>
    </div>
    <div id="s29-win" class="nh-hpill gold" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:112px;bottom:92px;font-size:32px;">
      ${ICONS.star}<span data-var-text="${vWin}">S24 ULTRA: GIÁ TRỊ SỬ DỤNG VÔ ĐỐI</span>
    </div>
  `, "nh-bp");

  const scriptInner = `
  floatIdle('#s29-ram', ${dur.toFixed(2)}, 12);
  tl.set(q('#s29-needle'), { rotation: -105, svgOrigin: '1340 560' }, 0);
  popIn('#s29-n1', 4.60, { y: -18 }, { y: 0 }, 0.40);
  tl.to(q('#s29-needle'), { rotation: 88, svgOrigin: '1340 560', duration: 1.4, ease: 'back.out(1.2)' }, 5.00);
  popIn('#s29-n2', 7.40, { scale: 0.9 }, { scale: 1 }, 0.40);
  popIn('#s29-win', 11.80, { y: 18 }, { y: 0 }, 0.44);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #30: Piggy Bank Likenew 14-16M + Parabolic Coins + Candy Receipt
function buildScene30() {
  const n = "30";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 5.20, "ding");
  queueSfx(st, 9.20, "ping");

  const vOld = regVar("s30_old", "Cảnh 30 — Máy cũ", "14 – 16 TRIỆU (LIKENEW)");
  const vHalf = regVar("s30_half", "Cảnh 30 — So sánh", "RẺ HƠN 50% • NGANG TẦM TRUNG MỚI");

  const bodyHtml = canvasShell(`
    <img id="s30-pig" class="ill-img" src="../assets/illustrations/piggy_bank_phone.png" alt="Piggy Bank" data-layout-allow-overlap data-layout-allow-occlusion style="left:108px;top:174px;width:620px;height:660px;"/>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:8;pointer-events:none;">
      <path d="M 480 280 Q 740 120 960 280" fill="none" stroke="#C62828" stroke-width="5" stroke-dasharray="14 10" opacity="0.55"/>
      <g id="s30-c1"><circle cx="480" cy="280" r="34" fill="#F2B705" stroke="#14231B" stroke-width="5"/><text x="480" y="292" text-anchor="middle" font-size="32" font-weight="900" fill="#14231B">$</text></g>
      <g id="s30-c2"><circle cx="480" cy="280" r="30" fill="#F2B705" stroke="#14231B" stroke-width="5"/><text x="480" y="291" text-anchor="middle" font-size="28" font-weight="900" fill="#14231B">$</text></g>
    </svg>
    <div id="s30-rcp" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:850px;top:180px;width:960px;background:#F7F2E8;">
      <div class="nh-candy-strip" data-layout-allow-overlap></div>
      <div style="padding:40px 48px 46px 48px;">
        <div class="nh-rcp-row"><span>GIÁ NIÊM YẾT MỞ BÁN (2024)</span><span style="text-decoration:line-through;color:#7A6A55;">33,99 TRIỆU</span></div>
        <div class="nh-rcp-row" style="font-size:34px;border-bottom:none;padding-top:26px;">
          <span>MÁY CŨ LIKENEW (2026)</span>
          <span style="color:#C62828;font-size:40px;" data-var-text="${vOld}">14 – 16 TRIỆU (LIKENEW)</span>
        </div>
        <div id="s30-tag" style="margin-top:28px;padding:22px 28px;background:#145A32;color:#F7F2E8;border:4px solid #14231B;border-radius:16px;text-align:center;font-weight:900;font-size:30px;">
          <span style="color:#F2B705;" data-var-text="${vHalf}">RẺ HƠN 50% • NGANG TẦM TRUNG MỚI</span>
        </div>
      </div>
    </div>
  `);

  const scriptInner = `
  floatIdle('#s30-pig', ${dur.toFixed(2)}, 12);
  popIn('#s30-rcp', 0.30, { x: 26 }, { x: 0 }, 0.42);
  tl.fromTo(q('#s30-c1'), { x: 0, y: 0 }, { x: 420, y: -40, duration: 1.8, ease: 'power1.inOut' }, 5.00);
  tl.fromTo(q('#s30-c2'), { x: 0, y: 0 }, { x: 350, y: 20, duration: 1.6, ease: 'power1.inOut' }, 5.60);
  popIn('#s30-tag', 8.80, { scale: 0.92 }, { scale: 1 }, 0.44);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #33: Used Phone Inspector (3 Checks: Battery, Screen, 232g)
function buildScene33() {
  const n = "33";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 2.80, "pop");
  queueSfx(st, 8.20, "pop");
  queueSfx(st, 11.40, "ping");

  const v1 = regVar("s33_1", "Cảnh 33 — Mục 1", "1. KIỂM TRA ĐỘ CHAI PIN (MÁY 2–3 NĂM TUỔI)");
  const v2 = regVar("s33_2", "Cảnh 33 — Mục 2", "2. CHỌN MÀN ĐẸP KHÔNG ÁM Ố");
  const v3 = regVar("s33_3", "Cảnh 33 — Mục 3", "3. TRỌNG LƯỢNG ~232 GRAM (HƠI NẶNG)");

  const bodyHtml = canvasShell(`
    <img id="s33-insp" class="ill-img" src="../assets/illustrations/used_phone_inspector.png" alt="Inspector" data-layout-allow-overlap data-layout-allow-occlusion style="left:82px;top:150px;width:680px;height:760px;"/>
    <div id="s33-hdr" class="nh-hpill dark" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:840px;top:92px;font-size:32px;">
      3 LƯU Ý KHI CHỌN MUA S24 ULTRA CŨ
    </div>
    <div id="s33-c1" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:840px;top:220px;width:960px;padding:34px 40px;background:#F7F2E8;">
      <div style="display:flex;align-items:center;gap:18px;font-size:32px;font-weight:900;color:#C62828;">
        ${ICONS.check}<span data-var-text="${v1}">1. KIỂM TRA ĐỘ CHAI PIN (MÁY 2–3 NĂM TUỔI)</span>
      </div>
    </div>
    <div id="s33-c2" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:840px;top:430px;width:960px;padding:34px 40px;background:#D6EAF8;">
      <div style="display:flex;align-items:center;gap:18px;font-size:32px;font-weight:900;color:#14231B;">
        ${ICONS.check}<span data-var-text="${v2}">2. CHỌN MÀN ĐẸP KHÔNG ÁM Ố</span>
      </div>
    </div>
    <div id="s33-c3" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:840px;top:636px;width:960px;padding:34px 40px;background:#F2B705;">
      <div style="display:flex;align-items:center;gap:18px;font-size:32px;font-weight:900;color:#14231B;">
        ${ICONS.shield}<span data-var-text="${v3}">3. TRỌNG LƯỢNG ~232 GRAM (HƠI NẶNG)</span>
      </div>
    </div>
  `);

  const scriptInner = `
  floatIdle('#s33-insp', ${dur.toFixed(2)}, 12);
  popIn('#s33-hdr', 0.25, { y: -14 }, { y: 0 }, 0.36);
  popIn('#s33-c1', 2.70, { x: 28 }, { x: 0 }, 0.42);
  popIn('#s33-c2', 8.10, { x: 28 }, { x: 0 }, 0.42);
  popIn('#s33-c3', 11.20, { x: 28 }, { x: 0 }, 0.42);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #35: Blueprint X-Ray (#071426) — Half-Decade Value vs Expensive Flagships
function buildScene35() {
  const n = "35";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 2.20, "warn");
  queueSfx(st, 8.80, "ding");

  const vNew = regVar("s35_new", "Cảnh 35 — Giá mới", "MÁY MỚI 2026: NGÀY CÀNG ĐẮT ĐỎ");
  const vVal = regVar("s35_val", "Cảnh 35 — Giá trị S24U", "GIỮ NGUYÊN ĐỈNH CAO NỬA THẬP KỶ (2024–2031)");

  const bodyHtml = canvasShell(`
    <img id="s35-hero" class="ill-img" src="../assets/illustrations/s24u_hero_titanium.png" alt="S24 Ultra Half Decade" data-layout-allow-overlap data-layout-allow-occlusion style="left:110px;top:170px;width:450px;height:680px;"/>
    <svg viewBox="0 0 1200 760" width="1200" height="760" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:640px;top:150px;z-index:8;">
      <rect x="16" y="16" width="1168" height="728" rx="24" fill="#0B203B" stroke="#38BDF8" stroke-width="5"/>
      <text x="64" y="88" font-size="32" font-weight="900" fill="#BAE6FD">ĐỒ THỊ GIÁ TRỊ SỬ DỤNG 2024 -> 2031</text>
      <path id="s35-redline" d="M 96 420 Q 520 340 1080 170" fill="none" stroke="#C62828" stroke-width="14" stroke-linecap="round"/>
      <rect x="640" y="128" width="460" height="60" rx="14" fill="#C62828" stroke="#FFFFFF" stroke-width="3"/>
      <text x="870" y="167" text-anchor="middle" font-size="22" font-weight="900" fill="#FFFFFF" data-var-text="${vNew}">MÁY MỚI 2026: NGÀY CÀNG ĐẮT ĐỎ</text>

      <line id="s35-goldline" x1="96" y1="530" x2="1080" y2="530" stroke="#F2B705" stroke-width="18" stroke-linecap="round"/>
      <rect id="s35-pillval" x="96" y="592" width="984" height="84" rx="42" fill="#F2B705" stroke="#14231B" stroke-width="4"/>
      <text x="588" y="644" text-anchor="middle" font-size="30" font-weight="900" fill="#14231B" data-var-text="${vVal}">GIỮ NGUYÊN ĐỈNH CAO NỬA THẬP KỶ (2024–2031)</text>
    </svg>
  `, "nh-bp");

  const scriptInner = `
  floatIdle('#s35-hero', ${dur.toFixed(2)}, 12);
  drawPath('#s35-redline', 1.60, 2.20);
  drawPath('#s35-goldline', 5.40, 2.60);
  popIn('#s35-pillval', 8.60, { scale: 0.92, y: 18 }, { scale: 1, y: 0 }, 0.45);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Shot #36: Closing Plate Evergreen Pine (#145A32) — Poll + 16:9 Outro Seal
function buildScene36() {
  const n = "36";
  const sh = SHOT_MAP[n];
  const st = sh.vin;
  const dur = sh.dur;
  queueSfx(st, 0.25, "whoosh");
  queueSfx(st, 4.40, "pop");
  queueSfx(st, 8.20, "pop");
  queueSfx(st, 11.60, "ding");
  queueSfx(st, 14.80, "sparkle");

  const vAsk = regVar("s36_ask", "Cảnh 36 — Câu hỏi", "CÒN ANH EM THÌ SAO?");
  const vO1 = regVar("s36_o1", "Cảnh 36 — Phương án 1", "TIẾP TỤC DÙNG S24 ULTRA ĐẾN 2028?");
  const vO2 = regVar("s36_o2", "Cảnh 36 — Phương án 2", "SĂN MÁY CŨ TẦM GIÁ 15 TRIỆU?");
  const vCmt = regVar("s36_cmt", "Cảnh 36 — Comment", "CHIA SẺ NGAY DƯỚI COMMENT!");
  const vOut = regVar("s36_out", "Cảnh 36 — Outro", "CẢM ƠN ĐÃ THEO DÕI • HẸN GẶP LẠI");

  const bodyHtml = canvasShell(`
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:4;pointer-events:none;">
      ${hollySvg(108, 92, 1.3)}
      ${hollySvg(1812, 92, 1.3)}
    </svg>
    <img id="s36-hero" class="ill-img" src="../assets/illustrations/s24u_hero_titanium.png" alt="S24 Ultra Closing" data-layout-allow-overlap data-layout-allow-occlusion style="left:110px;top:164px;width:480px;height:720px;"/>
    <div id="s36-poll-wrap" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:700px;top:148px;width:1090px;z-index:8;">
      <div id="s36-ask" class="nh-hpill gold" data-layout-allow-overlap style="font-size:40px;margin-bottom:38px;">
        ${ICONS.star}<span data-var-text="${vAsk}">CÒN ANH EM THÌ SAO?</span>
      </div>
      <div id="s36-p1" class="nh-card-featured" data-layout-allow-overlap style="position:relative;left:0;top:0;width:100%;padding:34px 40px;background:#F7F2E8;margin-bottom:28px;">
        <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vO1}">TIẾP TỤC DÙNG S24 ULTRA ĐẾN 2028?</div>
      </div>
      <div id="s36-p2" class="nh-card-featured" data-layout-allow-overlap style="position:relative;left:0;top:0;width:100%;padding:34px 40px;background:#D6EAF8;margin-bottom:34px;">
        <div style="font-size:34px;font-weight:900;color:#14231B;" data-var-text="${vO2}">SĂN MÁY CŨ TẦM GIÁ 15 TRIỆU?</div>
      </div>
      <div id="s36-cmt" class="nh-hpill crimson" data-layout-allow-overlap style="font-size:34px;">
        <span data-var-text="${vCmt}">CHIA SẺ NGAY DƯỚI COMMENT!</span>
      </div>
    </div>
    <!-- Final Outro Banner appearing cleanly at 606.60s (tLocal = 14.72s) -->
    <div id="s36-outro" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:700px;top:300px;width:1060px;padding:64px 56px;background:#F7F2E8;opacity:0;z-index:12;">
      <div style="font-size:46px;font-weight:900;color:#145A32;margin-bottom:24px;" data-var-text="${vOut}">CẢM ƠN ĐÃ THEO DÕI • HẸN GẶP LẠI</div>
      <div style="font-size:28px;font-weight:800;color:#14231B;margin-bottom:36px;">NHỚ ĐĂNG KÝ KÊNH ĐỂ KHÔNG BỎ LỠ CÁC VIDEO SAU</div>
      <div id="s36-seal" class="nh-hpill crimson" data-layout-allow-overlap style="font-size:30px;">
        ${ICONS.star}<span>CHÚC GIÁNG SINH AN LÀNH</span>
      </div>
    </div>
  `, "nh-pine");

  const scriptInner = `
  tl.set(q('#s36-seal'), { rotation: -6 }, 0);
  floatIdle('#s36-hero', ${dur.toFixed(2)}, 12);
  popIn('#s36-ask', 0.30, { y: -18 }, { y: 0 }, 0.38);
  popIn('#s36-p1', 4.30, { x: 26 }, { x: 0 }, 0.40);
  popIn('#s36-p2', 8.10, { x: 26 }, { x: 0 }, 0.40);
  popIn('#s36-cmt', 11.40, { scale: 0.9 }, { scale: 1 }, 0.40);
  tl.to(q('#s36-poll-wrap'), { autoAlpha: 0, duration: 0.35 }, 14.40);
  popIn('#s36-outro', 14.72, { scale: 0.9, y: 20 }, { scale: 1, y: 0 }, 0.50);
  `;

  return wrapSceneHtml({ numStr: n, title: sh.title, dur, bodyHtml, scriptInner });
}

// Assemble all 36 scenes
const SCENE_OUTS = new Map();
for (const cfg of BROLL_CONFIGS) {
  SCENE_OUTS.set(cfg.shot, buildBrollHeroScene(cfg));
}
SCENE_OUTS.set("01", buildScene01());
SCENE_OUTS.set("03", buildScene03());
SCENE_OUTS.set("04", buildScene04());
SCENE_OUTS.set("05", buildScene05());
SCENE_OUTS.set("06", buildScene06());
SCENE_OUTS.set("07", buildScene07());
SCENE_OUTS.set("08", buildScene08());
SCENE_OUTS.set("09", buildScene09());
SCENE_OUTS.set("10", buildScene10());
SCENE_OUTS.set("11", buildScene11());
SCENE_OUTS.set("12", buildScene12());
SCENE_OUTS.set("15", buildScene15());
SCENE_OUTS.set("16", buildScene16());
SCENE_OUTS.set("17", buildScene17());
SCENE_OUTS.set("19", buildScene19());
SCENE_OUTS.set("25", buildScene25());
SCENE_OUTS.set("29", buildScene29());
SCENE_OUTS.set("30", buildScene30());
SCENE_OUTS.set("33", buildScene33());
SCENE_OUTS.set("35", buildScene35());
SCENE_OUTS.set("36", buildScene36());

if (SCENE_OUTS.size !== 36) {
  throw new Error(`Expected 36 scenes, got ${SCENE_OUTS.size}`);
}

const BROLL_FILES = new Set(fs.readdirSync(BROLL_DIR));
let brollRefsVerified = 0;

for (let i = 1; i <= 36; i++) {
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

// Pack SFX non-overlapping onto tracks 2, 3, 4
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
  return `  <div id="slot-scene-${n}" class="clip" data-Common-Name="${esc(`Cảnh ${n}: ${sh.title}`)}" data-composition-id="scene-${n}" data-composition-src="compositions/scene-${n}.html" data-start="${sh.vin.toFixed(3)}" data-duration="${dur}" data-track-index="0" data-width="1920" data-height="1080"></div>`;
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
<title>Nhìn Lại Galaxy S24 Ultra (Cuối 2026) — Noel 16:9 @ 60fps</title>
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

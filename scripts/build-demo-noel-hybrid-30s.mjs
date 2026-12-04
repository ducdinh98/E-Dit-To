import fs from "fs";
import path from "path";

const PROJ = "f:\\App nha lam\\motion-video-demo\\videos\\demo-noel-hybrid-30s";
const COMP_DIR = path.join(PROJ, "compositions");
fs.mkdirSync(COMP_DIR, { recursive: true });

const DURATION = 30.65;
const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 60;

const SFX_SPEC = {
  whoosh: { src: "assets/sfx/whoosh-short.wav", dur: 0.36, vol: 0.24, name: "Whoosh" },
  pop:    { src: "assets/sfx/pop.wav",          dur: 0.24, vol: 0.28, name: "Pop" },
  ping:   { src: "assets/sfx/ping.wav",         dur: 0.45, vol: 0.30, name: "Ping" },
  chime:  { src: "assets/sfx/chime.wav",        dur: 0.50, vol: 0.28, name: "Chime" },
  slam:   { src: "assets/sfx/thump.wav",        dur: 0.24, vol: 0.26, name: "Slam" },
  click:  { src: "assets/sfx/click-soft.wav",   dur: 0.20, vol: 0.26, name: "Click" },
  notify: { src: "assets/sfx/notification.wav", dur: 0.55, vol: 0.28, name: "Notify" },
  error:  { src: "assets/sfx/error.wav",        dur: 0.36, vol: 0.26, name: "Warning" },
  spark:  { src: "assets/sfx/sparkle.wav",      dur: 0.45, vol: 0.28, name: "Sparkle" },
  key:    { src: "assets/sfx/key-press.wav",    dur: 0.16, vol: 0.24, name: "Key" },
};

const rawSfx = [];
function qSfx(t, kind) {
  const sp = SFX_SPEC[kind];
  if (!sp || t < 0 || t + sp.dur > DURATION) return;
  rawSfx.push({ start: +t.toFixed(3), end: +(t + sp.dur).toFixed(3), ...sp });
}

// Precisely timed SFX matching voice beats & mechanical actions
qSfx(0.20, "whoosh");
qSfx(2.70, "pop");
qSfx(4.70, "whoosh");
qSfx(6.30, "ping");
qSfx(10.35, "whoosh");
qSfx(11.60, "spark");
qSfx(13.20, "click");
qSfx(14.30, "click");
qSfx(15.60, "ping");
qSfx(17.75, "whoosh");
qSfx(19.40, "pop");
qSfx(22.10, "slam");
qSfx(25.20, "error");
qSfx(27.80, "chime");

function fontCss(relPrefix) {
  const blocks = [];
  for (const w of [600, 700, 800, 900]) {
    for (const [sub, range] of [
      ["vietnamese", "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB"],
      ["latin", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
    ]) {
      blocks.push(`@font-face { font-family:'Be Vietnam Pro'; font-style:normal; font-weight:${w}; font-display:block; src:url('${relPrefix}fonts/be-vietnam-pro-${w}-${sub}.woff2') format('woff2'); unicode-range:${range}; }`);
    }
  }
  for (const w of [700, 800]) {
    for (const [sub, range] of [
      ["vietnamese", "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB"],
      ["latin", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
    ]) {
      blocks.push(`@font-face { font-family:'JetBrains Mono'; font-style:normal; font-weight:${w}; font-display:block; src:url('${relPrefix}fonts/jetbrains-mono-${w}-${sub}.woff2') format('woff2'); unicode-range:${range}; }`);
    }
  }
  return blocks.join("\n");
}

function snowflakeGroup() {
  const flakes = [
    { x: 140, y: 120, r: 16, id: "sf-1" }, { x: 420, y: 260, r: 11, id: "sf-2" },
    { x: 760, y: 95, r: 14, id: "sf-3" },  { x: 1080, y: 210, r: 10, id: "sf-4" },
    { x: 1420, y: 115, r: 15, id: "sf-5" }, { x: 1760, y: 240, r: 12, id: "sf-6" },
    { x: 260, y: 580, r: 13, id: "sf-7" },  { x: 630, y: 740, r: 10, id: "sf-8" },
    { x: 960, y: 490, r: 14, id: "sf-9" },  { x: 1290, y: 690, r: 11, id: "sf-10" },
    { x: 1640, y: 560, r: 15, id: "sf-11" },{ x: 1820, y: 840, r: 12, id: "sf-12" },
    { x: 180, y: 840, r: 10, id: "sf-13" }, { x: 1120, y: 810, r: 13, id: "sf-14" },
  ];
  return flakes.map((f) => {
    const d = f.r;
    const h = Math.round(d * 0.866);
    const half = Math.round(d * 0.5);
    return `<g id="${f.id}" transform="translate(${f.x},${f.y})">
      <line x1="0" y1="${-d}" x2="0" y2="${d}" stroke="#9BC4E2" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${-h}" y1="${-half}" x2="${h}" y2="${half}" stroke="#9BC4E2" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="${-h}" y1="${half}" x2="${h}" y2="${-half}" stroke="#9BC4E2" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="0" cy="0" r="3" fill="#D6EAF8" stroke="#14231B" stroke-width="1.5"/>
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

function gearSvg(cx, cy, r, fillHex) {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fillHex}" stroke="#14231B" stroke-width="5"/>`;
  for (let a = 0; a < 360; a += 45) {
    out += `<rect x="${cx - 7}" y="${cy - r - 13}" width="14" height="${(r + 13) * 2}" rx="4" fill="#14231B" transform="rotate(${a} ${cx} ${cy})"/>`;
  }
  out += `<circle cx="${cx}" cy="${cy}" r="${Math.round(r * 0.72)}" fill="#F7F2E8" stroke="#14231B" stroke-width="5"/>`;
  out += `<circle cx="${cx}" cy="${cy}" r="13" fill="#C62828" stroke="#14231B" stroke-width="4"/>`;
  return out;
}

const subHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>Creative Mode Noel × Hybrid 2.5D + Rigged SVG</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  #root {
    position: absolute; inset: 0; overflow: hidden;
    background: #F7F2E8;
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #14231B;
  }
  .nh-grid {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(to right, rgba(20,35,27,0.05) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(20,35,27,0.05) 1px, transparent 1px);
    background-size: 64px 64px;
  }
  .nh-snow {
    position: absolute; inset: 0; pointer-events: none; z-index: 2; opacity: 0.36;
  }
  .nh-cam {
    position: absolute; inset: 0; z-index: 6;
  }
  .nh-card-featured {
    position: absolute; background: #F7F2E8;
    border: 5px solid #14231B; border-radius: 20px;
    box-shadow: 10px 10px 0 #C62828, 10px 10px 0 3px #14231B;
    overflow: hidden;
  }
  .nh-card {
    position: absolute; background: #EAE0CF;
    border: 4px solid #14231B; border-radius: 18px;
    box-shadow: 6px 6px 0 #14231B;
    overflow: hidden;
  }
  .nh-candy-strip {
    width: 100%; height: 10px;
    background: repeating-linear-gradient(-45deg, #C62828 0 14px, #F7F2E8 14px 28px);
    border-bottom: 3px solid #14231B;
  }
  .nh-tape {
    position: absolute; width: 136px; height: 32px; border-radius: 8px;
    border: 3px solid #14231B; z-index: 28; pointer-events: none;
  }
  .nh-pin {
    position: absolute; width: 26px; height: 26px; border-radius: 50%;
    background: #C62828; border: 3px solid #14231B;
    box-shadow: 2px 4px 0 #14231B; z-index: 30; pointer-events: none;
  }
  .nh-pill {
    display: inline-flex; align-items: center; justify-content: center;
    border-radius: 999px; border: 4px solid #14231B;
    font-weight: 900; padding: 12px 26px;
  }
  .nh-ill {
    position: absolute; display: block; object-fit: contain; pointer-events: none;
  }
  .nh-rcp-row {
    display: flex; justify-content: space-between; align-items: baseline;
    font-family: 'JetBrains Mono', monospace; font-size: 26px; font-weight: 800;
    padding: 16px 0; border-bottom: 3px dashed rgba(20,35,27,0.32);
    color: #14231B;
  }
  .nh-rcp-row span:last-child { color: #C62828; font-weight: 900; }
</style>

<div id="root" data-composition-id="noel-hybrid-main" data-width="${WIDTH}" data-height="${HEIGHT}">
  <div class="nh-grid" data-layout-allow-overlap></div>
  <svg class="nh-snow" viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-overflow>
    ${snowflakeGroup()}
  </svg>

  <!-- ======================================================================= -->
  <!-- ACT 1A (0.0 -> 4.8s): Clean Hero B-Roll Video (~74% frame, Zero Clutter) -->
  <!-- ======================================================================= -->
  <div id="nh-act-1a" class="nh-cam" data-layout-allow-overlap data-layout-allow-overflow>
    <div id="nh-broll-win" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:168px;top:92px;width:1584px;height:892px;background:#14231B;z-index:10;">
      <video id="nh-vid-01" class="clip" src="../assets/broll/shot-01.mp4" data-start="0.00" data-duration="4.80" data-media-start="0.60" muted playsinline data-layout-allow-overlap data-layout-allow-occlusion style="width:100%;height:100%;object-fit:cover;display:block;"></video>
    </div>

    <div id="nh-1a-tl" class="nh-pill" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:132px;top:52px;z-index:22;background:#14231B;color:#F7F2E8;border-color:#F7F2E8;font-family:'JetBrains Mono',monospace;font-size:24px;letter-spacing:0.06em;box-shadow:5px 5px 0 #14231B;">
      SẢN LƯỢNG TOÀN CẦU 2026
    </div>

    <div id="nh-1a-br" class="nh-pill" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;right:132px;bottom:52px;z-index:22;background:#F2B705;color:#14231B;border-color:#14231B;font-size:32px;box-shadow:6px 6px 0 #14231B;">
      <span>SỤT GIẢM KỶ LỤC:&nbsp;</span><span style="color:#C62828;">-16,7% ↓</span>
    </div>
  </div>

  <!-- ======================================================================= -->
  <!-- ACT 1B (4.8 -> 10.5s): Uncropped Hero Article (~80% frame, Zero Overlap) -->
  <!-- ======================================================================= -->
  <div id="nh-act-1b" class="nh-cam" data-layout-allow-overlap data-layout-allow-overflow style="opacity:0;">
    <div id="nh-idc-card" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:170px;top:54px;width:1580px;height:972px;padding:18px 24px 102px 24px;background:#FFFFFF;z-index:10;overflow:visible;">
      <img src="../assets/articles/idc-2026.png" alt="IDC Report" data-layout-allow-overlap data-layout-allow-occlusion style="display:block;width:100%;height:100%;object-fit:contain;background:#FFFFFF;border-radius:10px;"/>
      <div id="nh-hl-end" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:24px;right:24px;bottom:16px;height:68px;background:#F2B705;border:4px solid #14231B;border-radius:14px;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:30px;color:#14231B;">
        KỶ NGUYÊN ĐIỆN THOẠI GIÁ RẺ ĐÃ CHẤM DỨT
      </div>
    </div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:28;pointer-events:none;">
      ${hollySvg(1745, 58, 1.0)}
    </svg>
  </div>

  <!-- ======================================================================= -->
  <!-- ACT 2 (10.5 -> 17.8s): Piggy Bank Living Idle + Arcing Coins + Receipt  -->
  <!-- ======================================================================= -->
  <div id="nh-act-2" class="nh-cam" data-layout-allow-overlap data-layout-allow-overflow style="opacity:0;">
    <div id="nh-piggy-wrap" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:96px;top:170px;width:720px;height:720px;z-index:12;">
      <img id="nh-piggy-img" class="nh-ill" src="../assets/illustrations/piggy_bank_phone.png" alt="Piggy Bank" data-layout-allow-overlap data-layout-allow-occlusion style="left:45px;top:85px;width:610px;height:610px;"/>
    </div>

    <!-- Rigged SVG Coins Arcing Out from Piggy Bank -> Receipt -->
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:22;pointer-events:none;">
      <path d="M 480 280 Q 760 90 1020 330" fill="none" stroke="#C62828" stroke-width="5" stroke-dasharray="14 12" opacity="0.55"/>
      <g transform="translate(460,260)"><g id="nh-coin-1"><circle r="34" fill="#F2B705" stroke="#14231B" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-size="32" font-weight="900" fill="#14231B">$</text></g></g>
      <g transform="translate(460,260)"><g id="nh-coin-2"><circle r="32" fill="#F2B705" stroke="#14231B" stroke-width="5"/><text x="0" y="11" text-anchor="middle" font-size="30" font-weight="900" fill="#14231B">$</text></g></g>
      <g transform="translate(460,260)"><g id="nh-coin-3"><circle r="36" fill="#F2B705" stroke="#14231B" stroke-width="5"/><text x="0" y="12" text-anchor="middle" font-size="34" font-weight="900" fill="#14231B">$</text></g></g>
      <g transform="translate(460,260)"><g id="nh-coin-4"><circle r="30" fill="#F2B705" stroke="#14231B" stroke-width="5"/><text x="0" y="11" text-anchor="middle" font-size="28" font-weight="900" fill="#14231B">$</text></g></g>
    </svg>

    <!-- Featured Creative Mode Noel Receipt Card (Candy-Cane strip + Holly + Hard Crimson Shadow) -->
    <div id="nh-receipt" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:910px;top:150px;width:890px;background:#F7F2E8;z-index:16;">
      <div class="nh-candy-strip" data-layout-allow-overlap></div>
      <div style="padding:36px 46px 44px 46px;">
        <div style="display:flex;justify-content:space-between;align-items:center;border-bottom:4px solid #14231B;padding-bottom:18px;margin-bottom:12px;">
          <div style="font-family:'JetBrains Mono',monospace;font-weight:900;font-size:34px;color:#14231B;">HÓA ĐƠN CƠN SỐT AI</div>
          <div style="background:#D6EAF8;border:3px solid #14231B;border-radius:12px;padding:6px 16px;font-family:'JetBrains Mono',monospace;font-weight:800;font-size:20px;color:#14231B;">2026</div>
        </div>
        <div id="nh-r-1" class="nh-rcp-row"><span>01. BỘ NHỚ RAM / HBM</span><span>+70% CHI PHÍ</span></div>
        <div id="nh-r-2" class="nh-rcp-row"><span>02. ĐĨA SILICON 2NM</span><span>$30.000 / ĐĨA</span></div>
        <div id="nh-r-3" class="nh-rcp-row"><span>03. GIÁ BÁN TRUNG BÌNH</span><span>+27,6% → $581</span></div>
        <div id="nh-r-tot" style="margin-top:26px;padding:20px 26px;background:#145A32;color:#F7F2E8;border:4px solid #14231B;border-radius:16px;display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:28px;">
          <span>NGƯỜI THANH TOÁN:</span>
          <span style="color:#F2B705;">NGƯỜI TIÊU DÙNG</span>
        </div>
      </div>
    </div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:29;pointer-events:none;">
      ${hollySvg(1785, 162, 1.15)}
    </svg>
  </div>

  <!-- ======================================================================= -->
  <!-- ACT 3 (17.8 -> 30.65s): Hybrid Server + Blueprint X-Ray + Rigged Gauge  -->
  <!-- ======================================================================= -->
  <div id="nh-act-3" class="nh-cam" data-layout-allow-overlap data-layout-allow-overflow style="opacity:0;">
    <!-- PANEL 1 (LEFT): Hybrid PNG + Rigged SVG Server + Blinking Rack LEDs + Crimson Ribbon Flow -->
    <div id="nh-p1" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:64px;top:120px;width:500px;height:735px;background:#EAE0CF;z-index:10;">
      <img id="nh-srv-img" class="nh-ill" src="../assets/illustrations/ai_server_rack.png" alt="AI Server" data-layout-allow-overlap data-layout-allow-occlusion style="left:62px;top:40px;width:376px;height:520px;"/>
      <svg viewBox="0 0 500 735" width="500" height="735" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:14;">
        <!-- Overlaid SVG Blinking Rack LEDs aligned cleanly over front bays -->
        <circle id="nh-led-1" cx="195" cy="185" r="7" fill="#1E7A46" stroke="#14231B" stroke-width="2.5"/>
        <circle id="nh-led-2" cx="220" cy="196" r="7" fill="#F2B705" stroke="#14231B" stroke-width="2.5"/>
        <circle id="nh-led-3" cx="195" cy="272" r="7" fill="#C62828" stroke="#14231B" stroke-width="2.5"/>
        <circle id="nh-led-4" cx="220" cy="283" r="7" fill="#1E7A46" stroke="#14231B" stroke-width="2.5"/>
        <circle id="nh-led-5" cx="195" cy="360" r="7" fill="#F2B705" stroke="#14231B" stroke-width="2.5"/>
        <rect x="42" y="594" width="416" height="92" rx="16" fill="#C62828" stroke="#14231B" stroke-width="4.5"/>
        <text x="250" y="652" text-anchor="middle" font-size="34" font-weight="900" fill="#F7F2E8">1. CƠN SỐT AI?</text>
      </svg>
    </div>

    <!-- PANEL 2 (CENTER): Blueprint X-Ray Phone Inset + Rigged Mechanical Balance Scale -->
    <div id="nh-p2" class="nh-card-featured" data-layout-allow-overlap data-layout-allow-occlusion style="left:624px;top:120px;width:672px;height:735px;background:#F7F2E8;z-index:14;">
      <!-- Top half: Technical Blueprint X-Ray Inset -->
      <div data-layout-allow-overlap style="margin:18px 18px 0 18px;height:305px;border-radius:16px;border:4px solid #14231B;background:#071426;position:relative;overflow:hidden;">
        <svg viewBox="0 0 628 305" width="628" height="305" data-layout-allow-overlap data-layout-allow-occlusion>
          <!-- Faint cyan CAD grid -->
          <path d="M0,60 H628 M0,120 H628 M0,180 H628 M0,240 H628 M90,0 V305 M180,0 V305 M270,0 V305 M360,0 V305 M450,0 V305 M540,0 V305" stroke="#38BDF8" stroke-width="1" opacity="0.16"/>
          <text x="24" y="34" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#38BDF8">BLUEPRINT X-RAY // LINH KIỆN BÊN TRONG</text>
          <!-- Wireframe Phone Cutaway -->
          <rect x="64" y="64" width="500" height="212" rx="22" fill="#0B203B" stroke="#38BDF8" stroke-width="3.5"/>
          <!-- PCB traces -->
          <path d="M 140 170 H 255 M 370 170 H 485" stroke="#38BDF8" stroke-width="3" stroke-dasharray="8 6"/>
          <rect x="115" y="102" width="150" height="134" rx="12" fill="#2A1010" stroke="#F2B705" stroke-width="3.5"/>
          <text x="190" y="160" text-anchor="middle" font-family="JetBrains Mono" font-size="28" font-weight="900" fill="#F2B705">RAM</text>
          <text x="190" y="198" text-anchor="middle" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#F7F2E8">ĐẮT NHẤT ↑</text>
          <rect x="352" y="110" width="174" height="118" rx="12" fill="#0F2D4E" stroke="#38BDF8" stroke-width="3"/>
          <text x="439" y="162" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="900" fill="#BAE6FD">CHIP SoC</text>
          <text x="439" y="196" text-anchor="middle" font-family="JetBrains Mono" font-size="16" font-weight="700" fill="#7DD3FC">TIẾN TRÌNH 2NM</text>
          <!-- Live cyan X-Ray scan beam -->
          <g id="nh-xray-scan"><rect x="64" y="70" width="500" height="6" fill="#38BDF8"/></g>
        </svg>
      </div>

      <!-- Bottom half: Rigged Mechanical Balance Scale (pinned at root SVG center 336, 175!) -->
      <svg viewBox="0 0 672 410" width="672" height="410" data-layout-allow-overlap data-layout-allow-occlusion>
        <!-- Fulcrum Pillar -->
        <polygon points="336,122 308,274 364,274" fill="#14231B"/>
        <rect x="260" y="266" width="152" height="22" rx="11" fill="#14231B"/>
        <!-- Rotating Beam + Hanging Weights centered at (336, 122) with svgOrigin: '336 122' -->
        <g id="nh-scale-beam">
          <line x1="126" y1="122" x2="546" y2="122" stroke="#14231B" stroke-width="12" stroke-linecap="round"/>
          <circle cx="336" cy="122" r="16" fill="#F2B705" stroke="#14231B" stroke-width="4"/>
          <!-- Left heavy RAM pan -->
          <line x1="146" y1="122" x2="112" y2="195" stroke="#14231B" stroke-width="4"/>
          <line x1="146" y1="122" x2="180" y2="195" stroke="#14231B" stroke-width="4"/>
          <rect x="86" y="140" width="120" height="58" rx="12" fill="#C62828" stroke="#14231B" stroke-width="4"/>
          <text x="146" y="179" text-anchor="middle" font-size="26" font-weight="900" fill="#F7F2E8">RAM</text>
          <!-- Right lighter CHIP pan -->
          <line x1="526" y1="122" x2="492" y2="195" stroke="#14231B" stroke-width="4"/>
          <line x1="526" y1="122" x2="560" y2="195" stroke="#14231B" stroke-width="4"/>
          <rect x="466" y="146" width="120" height="52" rx="12" fill="#D6EAF8" stroke="#14231B" stroke-width="4"/>
          <text x="526" y="181" text-anchor="middle" font-size="24" font-weight="900" fill="#14231B">CHIP</text>
        </g>
        <rect x="116" y="295" width="440" height="82" rx="16" fill="#145A32" stroke="#14231B" stroke-width="4.5"/>
        <text x="336" y="349" text-anchor="middle" font-size="34" font-weight="900" fill="#F7F2E8">2. RAM &gt; CHIP XỬ LÝ?</text>
      </svg>
    </div>

    <!-- PANEL 3 (RIGHT): Fully Rigged Gears + Noel Pressure Gauge + Steam Puffs -->
    <div id="nh-p3" class="nh-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:1356px;top:120px;width:500px;height:735px;background:#EAE0CF;z-index:10;">
      <svg viewBox="0 0 500 735" width="500" height="735" data-layout-allow-overlap data-layout-allow-occlusion>
        <!-- Spinning Gears centered directly at SVG coordinates! -->
        <g id="nh-gear-1">${gearSvg(102, 165, 42, "#D6EAF8")}</g>
        <g id="nh-gear-2">${gearSvg(398, 435, 38, "#F2B705")}</g>

        <!-- Pressure Gauge Dial centered at (250, 310) -->
        <g id="nh-gauge-body">
          <circle cx="250" cy="310" r="172" fill="#F2B705" stroke="#14231B" stroke-width="6"/>
          <circle cx="250" cy="310" r="142" fill="#F7F2E8" stroke="#14231B" stroke-width="5"/>
          <!-- Pine -> Gold -> Crimson arcs centered around (250, 310) r=108 -->
          <path d="M 156 364 A 108 108 0 0 1 218 206" fill="none" stroke="#145A32" stroke-width="24"/>
          <path d="M 224 205 A 108 108 0 0 1 308 219" fill="none" stroke="#F2B705" stroke-width="24"/>
          <path d="M 314 224 A 108 108 0 0 1 344 364" fill="none" stroke="#C62828" stroke-width="26"/>
        </g>

        <!-- Steam puffs shooting off valves -->
        <g id="nh-steam-1" opacity="0">
          <path d="M 390 150 Q 422 115 452 138 Q 478 122 480 156 Q 452 184 410 172 Z" fill="#D6EAF8" stroke="#14231B" stroke-width="4"/>
        </g>
        <g id="nh-steam-2" opacity="0">
          <path d="M 96 452 Q 52 438 36 468 Q 14 488 46 510 Q 82 504 106 472 Z" fill="#D6EAF8" stroke="#14231B" stroke-width="4"/>
        </g>

        <!-- Needle centered strictly at (250, 310) -> svgOrigin: '250 310' -->
        <g id="nh-needle">
          <polygon points="240,326 250,192 260,326" fill="#C62828" stroke="#14231B" stroke-width="4" stroke-linejoin="round"/>
          <circle cx="250" cy="310" r="18" fill="#14231B"/>
          <circle cx="250" cy="310" r="7" fill="#F2B705"/>
        </g>

        <rect x="42" y="594" width="416" height="92" rx="16" fill="#14231B"/>
        <text x="250" y="652" text-anchor="middle" font-size="31" font-weight="900" fill="#F2B705">3. CHIẾN THUẬT ÉP GIÁ?</text>
      </svg>
    </div>

    <!-- Animated Glowing Crimson Connectors from Server -> Blueprint/Scale -> Gauge -->
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:26;pointer-events:none;">
      <path id="nh-wire-1" d="M 564 475 H 624" fill="none" stroke="#C62828" stroke-width="10" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="80"/>
      <path id="nh-wire-2" d="M 1296 475 H 1356" fill="none" stroke="#C62828" stroke-width="10" stroke-linecap="round" stroke-dasharray="80" stroke-dashoffset="80"/>
      ${hollySvg(1830, 128, 1.05)}
    </svg>

    <!-- Bottom Evergreen Verdict Pill -->
    <div id="nh-cta-pill" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;left:460px;bottom:52px;width:1000px;height:94px;border-radius:999px;background:#145A32;border:5px solid #14231B;box-shadow:8px 8px 0 #14231B;display:flex;align-items:center;justify-content:center;gap:18px;z-index:28;">
      <svg width="34" height="34" viewBox="0 0 40 40"><path d="M20,2 L25,15 L38,20 L25,25 L20,38 L15,25 L2,20 L15,15 Z" fill="#F2B705" stroke="#14231B" stroke-width="3"/></svg>
      <span style="font-size:31px;font-weight:900;color:#F7F2E8;white-space:nowrap;">3 MẮT XÍCH ĐẨY GIÁ ĐIỆN THOẠI 2026</span>
      <svg width="34" height="34" viewBox="0 0 40 40"><path d="M20,2 L25,15 L38,20 L25,25 L20,38 L15,25 L2,20 L15,15 Z" fill="#F2B705" stroke="#14231B" stroke-width="3"/></svg>
    </div>
  </div>
</div>

<script>
(() => {
  const rootEl = document.querySelector('[data-composition-id="noel-hybrid-main"]') || document.getElementById('root');
  const q = (sel) => rootEl.querySelector(sel);
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });

  // Deterministic Snowfall Drift (finite across 30.65s, zero repeat:-1)
  for (let i = 1; i <= 14; i++) {
    const sf = q('#sf-' + i);
    const driftY = 110 + (i % 4) * 35;
    const driftX = (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 10);
    tl.to(sf, { y: '+=' + driftY, x: '+=' + driftX, rotation: (i % 2 === 0 ? 90 : -90), duration: 30.6, ease: 'none' }, 0);
  }

  // ===== ACT 1A (0.0 -> 4.8s): Clean Hero B-Roll Window + Corner Pills =====
  tl.fromTo(q('#nh-broll-win'), { scale: 0.96, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'power3.out' }, 0.05);
  tl.fromTo(q('#nh-1a-tl'), { x: -30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'back.out(1.4)' }, 0.25);
  tl.fromTo(q('#nh-1a-br'), { x: 30, scale: 0.9, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'back.out(1.6)' }, 2.65);

  // ===== ACT 1B (4.8 -> 10.5s): Clean Uncropped Hero Article + Dedicated Bottom Footer =====
  tl.to(q('#nh-act-1a'), { x: -1940, opacity: 0, duration: 0.45, ease: 'power3.inOut' }, 4.65);
  tl.fromTo(q('#nh-act-1b'), { x: 1940, opacity: 0, scale: 1.0 }, { x: 0, opacity: 1, scale: 1.0, duration: 0.45, ease: 'power3.out' }, 4.75);
  tl.to(q('#nh-act-1b'), { scale: 1.018, duration: 5.3, ease: 'sine.inOut' }, 5.2);
  tl.fromTo(q('#nh-hl-end'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 1.0, ease: 'power2.out' }, 6.1);

  // ===== ACT 1B -> ACT 2 (10.5 -> 17.8s): Piggy Bank Living Idle + Coins Arcing =====
  tl.to(q('#nh-act-1b'), { x: -1940, opacity: 0, duration: 0.5, ease: 'power3.inOut' }, 10.25);
  tl.fromTo(q('#nh-act-2'), { x: 1940, opacity: 0, scale: 1.0 }, { x: 0, opacity: 1, scale: 1.03, duration: 0.55, ease: 'power3.out' }, 10.4);
  tl.to(q('#nh-act-2'), { scale: 1.045, duration: 7.0, ease: 'sine.inOut' }, 11.0);

  // Piggy bank shake + bounce Living Idle
  tl.fromTo(q('#nh-piggy-wrap'), { scale: 0.82, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(1.6)' }, 10.6);
  tl.to(q('#nh-piggy-img'), { rotation: -3.5, y: -10, duration: 0.36, yoyo: true, repeat: 16, ease: 'sine.inOut' }, 11.3);

  // 4 Gold Coins leaping along parabolic trajectory -> receipt
  [
    { sel: '#nh-coin-1', st: 11.4, ex: 510, ey: 40 },
    { sel: '#nh-coin-2', st: 12.1, ex: 490, ey: 90 },
    { sel: '#nh-coin-3', st: 12.8, ex: 500, ey: 145 },
    { sel: '#nh-coin-4', st: 13.5, ex: 480, ey: 205 },
  ].forEach((c) => {
    tl.fromTo(q(c.sel), { x: 0, y: 80, scale: 0.3, opacity: 0, rotation: 0 }, { x: c.ex * 0.5, y: -140, scale: 1.1, opacity: 1, rotation: 180, duration: 0.45, ease: 'power2.out' }, c.st);
    tl.to(q(c.sel), { x: c.ex, y: c.ey, scale: 0.9, opacity: 0, rotation: 360, duration: 0.48, ease: 'power2.in' }, c.st + 0.45);
  });

  tl.fromTo(q('#nh-receipt'), { clipPath: 'inset(0 0 90% 0)', y: -20 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1.15, ease: 'power2.out' }, 11.5);
  tl.fromTo(q('#nh-r-1'), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 12.9);
  tl.fromTo(q('#nh-r-2'), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 14.0);
  tl.fromTo(q('#nh-r-3'), { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35 }, 15.1);
  tl.fromTo(q('#nh-r-tot'), { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.6)' }, 15.8);

  // ===== ACT 2 -> ACT 3 (17.8 -> 30.65s): Hybrid Server + Blueprint + Rigged Scale + Rigged Gauge =====
  tl.to(q('#nh-act-2'), { y: -1100, opacity: 0, duration: 0.5, ease: 'power3.inOut' }, 17.55);
  tl.fromTo(q('#nh-act-3'), { y: 120, opacity: 0, scale: 0.985 }, { y: 0, opacity: 1, scale: 1.0, duration: 0.5, ease: 'power3.out' }, 17.75);
  tl.to(q('#nh-act-3'), { scale: 1.022, duration: 12.6, ease: 'sine.inOut' }, 18.3);

  // Panel 1: AI Server Living Idle + Blinking SVG LEDs
  tl.fromTo(q('#nh-p1'), { x: -70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.4)' }, 18.0);
  tl.to(q('#nh-srv-img'), { y: -8, duration: 1.4, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 18.6);
  for (let i = 1; i <= 5; i++) {
    tl.to(q('#nh-led-' + i), { opacity: 0.18, duration: 0.28, yoyo: true, repeat: 36, ease: 'steps(1)' }, 18.2 + i * 0.08);
  }
  tl.to(q('#nh-wire-1'), { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 20.0);

  // Panel 2: Blueprint X-Ray Scan + Rigged Balance Scale Tipping
  tl.fromTo(q('#nh-p2'), { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.4)' }, 19.8);
  tl.fromTo(q('#nh-xray-scan'), { y: 0 }, { y: 195, duration: 1.3, yoyo: true, repeat: 7, ease: 'sine.inOut' }, 20.1);
  // Balance Scale tipping heavy onto RAM left side! Pinned strictly at svgOrigin '336 122'
  tl.fromTo(q('#nh-scale-beam'), { rotation: 6, svgOrigin: '336 122' }, { rotation: -12, svgOrigin: '336 122', duration: 0.9, ease: 'elastic.out(1, 0.45)' }, 22.0);
  tl.to(q('#nh-wire-2'), { strokeDashoffset: 0, duration: 0.4, ease: 'power2.out' }, 24.4);

  // Panel 3: Spinning Gears + Rigged Pressure Gauge + Steam Puffs
  tl.fromTo(q('#nh-p3'), { x: 70, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'back.out(1.4)' }, 24.5);
  tl.to(q('#nh-gear-1'), { rotation: 360, svgOrigin: '102 165', duration: 5.8, ease: 'none' }, 24.7);
  tl.to(q('#nh-gear-2'), { rotation: -360, svgOrigin: '398 435', duration: 5.8, ease: 'none' }, 24.7);
  tl.fromTo(q('#nh-needle'), { rotation: -116, svgOrigin: '250 310' }, { rotation: 112, svgOrigin: '250 310', duration: 1.5, ease: 'power2.inOut' }, 24.7);
  tl.to(q('#nh-needle'), { rotation: 103, svgOrigin: '250 310', duration: 0.14, yoyo: true, repeat: 26, ease: 'sine.inOut' }, 26.25);
  tl.to(q('#nh-gauge-body'), { x: 3, duration: 0.07, yoyo: true, repeat: 32 }, 26.3);
  tl.fromTo(q('#nh-steam-1'), { scale: 0.4, x: -16, y: 18, opacity: 0 }, { scale: 1.1, x: 18, y: -24, opacity: 1, duration: 0.85, yoyo: true, repeat: 3 }, 26.0);
  tl.fromTo(q('#nh-steam-2'), { scale: 0.4, x: 16, y: -14, opacity: 0 }, { scale: 1.1, x: -18, y: 20, opacity: 1, duration: 0.85, yoyo: true, repeat: 3 }, 26.4);

  tl.fromTo(q('#nh-cta-pill'), { y: 40, scale: 0.88, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.6)' }, 27.7);
  tl.set(rootEl, { opacity: 1 }, ${DURATION});

  window.__timelines["noel-hybrid-main"] = tl;
})();
</script>
</template>
</body>
</html>`;

fs.writeFileSync(path.join(COMP_DIR, "noel-hybrid-main.html"), subHtml, "utf8");

// Pack SFX non-overlapping across tracks 2, 3, 4
rawSfx.sort((a, b) => a.start - b.start);
const trackEnds = [0, 0, 0];
const packedSfx = rawSfx.map((item, idx) => {
  let tr = 0;
  for (let i = 0; i < trackEnds.length; i++) {
    if (trackEnds[i] <= item.start + 0.005) { tr = i; break; }
    if (i === trackEnds.length - 1) tr = i;
  }
  trackEnds[tr] = item.end + 0.01;
  return { ...item, id: `sfx-${String(idx + 1).padStart(2, "0")}`, track: tr + 2 };
});

const sfxTags = packedSfx.map((s) =>
  `  <audio id="${s.id}" class="clip" src="${s.src}" data-Common-Name="${s.name}" data-start="${s.start.toFixed(3)}" data-duration="${s.dur.toFixed(3)}" data-track-index="${s.track}" data-volume="${s.vol}"></audio>`
).join("\n");

const indexHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=${WIDTH}, height=${HEIGHT}" />
<title>Creative Mode Noel × Hybrid 2.5D + Rigged SVG (30s Demo)</title>
<style>
${fontCss("assets/")}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #F7F2E8; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #F7F2E8; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: ${WIDTH}px; height: ${HEIGHT}px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="${DURATION}">
  <div id="slot-main" class="clip" data-Common-Name="Noel Hybrid 2.5D + Rigged SVG" data-composition-id="noel-hybrid-main" data-composition-src="compositions/noel-hybrid-main.html" data-start="0.00" data-duration="${DURATION.toFixed(2)}" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <audio id="voice-noel" class="clip" src="audio/voice-noel-30s.wav" data-Common-Name="Voice Gốc 30s" data-start="0.00" data-duration="${DURATION.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
${sfxTags}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
tl.set(document.getElementById('root'), { opacity: 1 }, ${DURATION});
window.__timelines["main"] = tl;
</script>
</body>
</html>`;

fs.writeFileSync(path.join(PROJ, "index.html"), indexHtml, "utf8");
console.log(JSON.stringify({ status: "ok", duration: DURATION, sfxCount: packedSfx.length }, null, 2));

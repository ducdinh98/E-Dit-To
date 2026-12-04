import fs from "fs";
import path from "path";

const PROJ = "f:\\App nha lam\\motion-video-demo\\videos\\demo-4-phong-cach";
const COMP_DIR = path.join(PROJ, "compositions");
fs.mkdirSync(COMP_DIR, { recursive: true });

const DURATION = 120.5;
const WIDTH = 1920;
const HEIGHT = 1080;
const FPS = 60;

// Sequential voice segments (matching real cuts from voice-master.wav)
const SLOTS = [
  { id: "style-01-collage", file: "compositions/style-01-collage.html", name: "Style 01: Editorial Paper Collage", start: 0.0, dur: 30.65, voice: "audio/voice-style-01.wav" },
  { id: "style-02-blueprint", file: "compositions/style-02-blueprint.html", name: "Style 02: Technical Blueprint CAD", start: 30.65, dur: 29.0, voice: "audio/voice-style-02.wav" },
  { id: "style-03-3d-matte", file: "compositions/style-03-3d-matte.html", name: "Style 03: 3D Stylized Matte Three.js", start: 59.65, dur: 31.85, voice: "audio/voice-style-03.wav" },
  { id: "style-04-sketch-rigged", file: "compositions/style-04-sketch-rigged.html", name: "Style 04: Kinetic Sketch + Rigged", start: 91.5, dur: 29.0, voice: "audio/voice-style-04.wav" },
];

const SFX_SPEC = {
  whoosh: { src: "assets/sfx/whoosh-short.wav", dur: 0.36, vol: 0.24, name: "Whoosh" },
  pop:    { src: "assets/sfx/pop.wav",          dur: 0.24, vol: 0.28, name: "Pop" },
  ping:   { src: "assets/sfx/ping.wav",         dur: 0.45, vol: 0.30, name: "Ping" },
  chime:  { src: "assets/sfx/chime.wav",        dur: 0.50, vol: 0.28, name: "Chime" },
  slam:   { src: "assets/sfx/thump.wav",        dur: 0.24, vol: 0.26, name: "Slam" },
  click:  { src: "assets/sfx/click-soft.wav",   dur: 0.20, vol: 0.26, name: "Click" },
  notify: { src: "assets/sfx/notification.wav", dur: 0.55, vol: 0.28, name: "Notify" },
  error:  { src: "assets/sfx/error.wav",        dur: 0.36, vol: 0.28, name: "Warning" },
  spark:  { src: "assets/sfx/sparkle.wav",      dur: 0.45, vol: 0.28, name: "Sparkle" },
  key:    { src: "assets/sfx/key-press.wav",    dur: 0.16, vol: 0.24, name: "Key" },
};

const rawSfx = [];
function qSfx(baseStart, localT, kind) {
  const sp = SFX_SPEC[kind];
  if (!sp) return;
  const start = +(baseStart + localT).toFixed(3);
  if (start < 0 || start + sp.dur > DURATION) return;
  rawSfx.push({ start, end: +(start + sp.dur).toFixed(3), ...sp });
}

function fontCss(relPrefix) {
  const weights = [500, 600, 700, 800, 900];
  const blocks = [];
  for (const w of weights) {
    for (const [sub, range] of [
      ["vietnamese", "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB"],
      ["latin-ext", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF"],
      ["latin", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
    ]) {
      blocks.push(`@font-face {
  font-family: 'Be Vietnam Pro';
  font-style: normal;
  font-weight: ${w};
  font-display: block;
  src: url('${relPrefix}fonts/be-vietnam-pro-${w}-${sub}.woff2') format('woff2');
  unicode-range: ${range};
}`);
    }
  }
  for (const w of [700, 800]) {
    for (const [sub, range] of [
      ["vietnamese", "U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+0300-0301, U+0303-0304, U+0308-0309, U+0323, U+0329, U+1EA0-1EF9, U+20AB"],
      ["latin-ext", "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF"],
      ["latin", "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD"],
    ]) {
      blocks.push(`@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: ${w};
  font-display: block;
  src: url('${relPrefix}fonts/jetbrains-mono-${w}-${sub}.woff2') format('woff2');
  unicode-range: ${range};
}`);
    }
  }
  return blocks.join("\n");
}

function wrapSubComp({ compId, title, styles, markup, script, templateHead = "" }) {
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>${title}</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
${templateHead}<style>
${fontCss("../assets/")}
${styles}
</style>
<div id="root" data-composition-id="${compId}" data-width="${WIDTH}" data-height="${HEIGHT}">
${markup}
</div>
<script>
(() => {
  const rootEl = document.querySelector('[data-composition-id="${compId}"]') || document.getElementById('root');
  const q = (sel) => rootEl.querySelector(sel);
  const qa = (sel) => Array.from(rootEl.querySelectorAll(sel));
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
${script}
  window.__timelines["${compId}"] = tl;
})();
</script>
</template>
</body>
</html>`;
}

// ============================================================================
// STYLE 01: EDITORIAL PAPER COLLAGE (Vox / Johnny Harris) — 0.00s -> 30.65s
// ============================================================================
function buildStyle01() {
  const st = SLOTS[0].start;
  const dur = SLOTS[0].dur;
  qSfx(st, 0.25, "whoosh");
  qSfx(st, 2.80, "pop");
  qSfx(st, 6.20, "slam");
  qSfx(st, 11.40, "whoosh");
  qSfx(st, 13.80, "click");
  qSfx(st, 17.60, "whoosh");
  qSfx(st, 20.10, "pop");
  qSfx(st, 23.20, "pop");
  qSfx(st, 26.60, "chime");

  const styles = `
  #root {
    position: absolute; inset: 0; overflow: hidden;
    background: #E8DFCA;
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #1A1816;
  }
  .s1-grain {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(to right, rgba(95,78,52,0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(95,78,52,0.08) 1px, transparent 1px);
    background-size: 48px 48px;
  }
  .s1-badge {
    position: absolute; top: 34px; right: 44px; z-index: 40;
    background: #1A1816; color: #F7E866;
    font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 800;
    padding: 10px 22px; border-radius: 10px;
    border: 3px solid #F7E866; letter-spacing: 0.04em;
    box-shadow: 5px 5px 0 rgba(26,24,22,0.35);
  }
  .s1-tape {
    position: absolute; height: 34px; width: 142px;
    background: rgba(242, 217, 138, 0.88);
    border-left: 2px dashed rgba(95,78,52,0.35);
    border-right: 2px dashed rgba(95,78,52,0.35);
    box-shadow: 0 3px 6px rgba(0,0,0,0.16);
    pointer-events: none; z-index: 25;
  }
  .s1-pin {
    position: absolute; width: 28px; height: 28px; border-radius: 50%;
    background: radial-gradient(circle at 35% 32%, #FF6B5B 0%, #C62828 65%, #7F1D1D 100%);
    border: 3px solid #1A1816;
    box-shadow: 3px 5px 0 rgba(26,24,22,0.35);
    z-index: 30;
  }
  .s1-polaroid {
    position: absolute; background: #FFFDF7; padding: 16px 16px 52px 16px;
    border: 4px solid #1A1816; border-radius: 6px;
    box-shadow: 10px 14px 0 rgba(26,24,22,0.22);
    overflow: visible;
  }
  .s1-polaroid video {
    display: block; width: 100%; height: 100%; object-fit: cover;
    border: 2px solid #1A1816; border-radius: 4px;
  }
  .s1-caption {
    position: absolute; left: 16px; right: 16px; bottom: 10px;
    font-family: 'JetBrains Mono', monospace; font-weight: 800;
    font-size: 21px; color: #1A1816; text-align: center; letter-spacing: 0.03em;
  }
  .s1-article-wrap {
    position: absolute; left: 90px; top: 104px; width: 920px;
    background: #FFFDF7; border: 4px solid #1A1816; border-radius: 8px;
    padding: 18px 18px 92px 18px;
    box-shadow: 14px 16px 0 rgba(26,24,22,0.25);
    z-index: 10;
  }
  .s1-article-wrap img {
    display: block; width: 100%; height: 590px; object-fit: cover; object-position: top;
    border: 2px solid rgba(26,24,22,0.25);
  }
  .s1-hl-bar {
    position: absolute; left: 32px; right: 32px; bottom: 18px; height: 58px;
    background: #FFE548; border-radius: 8px; z-index: 12;
    display: flex; align-items: center; justify-content: center;
    font-weight: 900; font-size: 28px; color: #1A1816;
    border: 3px solid #1A1816;
  }
  .s1-stamp {
    position: absolute; left: 660px; top: 470px; z-index: 32;
    padding: 12px 26px; border: 6px solid #C62828; border-radius: 12px;
    color: #C62828; background: rgba(255,253,247,0.92);
    font-weight: 900; font-size: 38px; letter-spacing: 0.04em;
    transform: rotate(-8deg);
  }
  .s1-tag-note {
    position: absolute; background: #FFF2A6; border: 3px solid #1A1816;
    border-radius: 6px; padding: 14px 22px; font-weight: 900;
    box-shadow: 7px 9px 0 rgba(26,24,22,0.22); z-index: 22;
  }
  .s1-receipt {
    position: absolute; left: 104px; top: 120px; width: 700px;
    background: #FFFDF9; border: 4px solid #1A1816; border-radius: 6px;
    padding: 36px 40px; box-shadow: 12px 14px 0 rgba(26,24,22,0.24);
    z-index: 16;
  }
  .s1-rcp-row {
    display: flex; justify-content: space-between; align-items: baseline;
    font-family: 'JetBrains Mono', monospace; font-size: 27px; font-weight: 800;
    padding: 18px 0; border-bottom: 2px dashed rgba(26,24,22,0.35);
    color: #1A1816;
  }
  .s1-rcp-row span:last-child { color: #C62828; font-weight: 900; }
  .s1-rcp-total {
    margin-top: 24px; padding: 18px 22px; background: #1A1816; color: #FFE548;
    border-radius: 8px; display: flex; justify-content: space-between; align-items: center;
    font-size: 28px; font-weight: 900;
  }
  .s1-card {
    position: absolute; width: 470px; background: #FFFDF7;
    border: 4px solid #1A1816; border-radius: 10px;
    padding: 16px 16px 20px 16px;
    box-shadow: 10px 12px 0 rgba(26,24,22,0.24);
    z-index: 18;
  }
  .s1-card-title {
    margin-top: 12px; padding: 10px 16px; border-radius: 8px;
    background: #1A1816; color: #FFFDF7; font-weight: 900; font-size: 26px;
    text-align: center;
  }
  .s1-hub {
    position: absolute; left: 730px; top: 122px; width: 460px;
    background: #FFE548; border: 5px solid #1A1816; border-radius: 14px;
    padding: 20px 26px; text-align: center; font-weight: 900; font-size: 30px;
    color: #1A1816; box-shadow: 10px 10px 0 #1A1816; z-index: 24;
  }
  `;

  const markup = `
  <div class="s1-grain" data-layout-allow-overlap></div>
  <div class="s1-badge" data-layout-allow-overlap data-layout-allow-occlusion>STYLE 01 • EDITORIAL PAPER COLLAGE</div>

  <!-- BEAT 1 (0 -> 11.4s): Torn IDC clipping + polaroid shot-01 + marker highlight + stamp -->
  <div id="s1-beat1" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:10;">
    <div id="s1-art" class="s1-article-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="s1-tape" style="left:90px;top:-16px;transform:rotate(-8deg);" data-layout-allow-overlap></div>
      <div class="s1-tape" style="right:90px;top:-16px;transform:rotate(7deg);" data-layout-allow-overlap></div>
      <img src="../assets/articles/idc-2026.png" alt="IDC 2026 Report" data-layout-allow-overlap data-layout-allow-occlusion />
      <div id="s1-hl" class="s1-hl-bar" data-layout-allow-overlap data-layout-allow-occlusion>KỶ NGUYÊN ĐIỆN THOẠI GIÁ RẺ ĐÃ CHẤM DỨT</div>
    </div>

    <div id="s1-drop-note" class="s1-tag-note" data-layout-allow-overlap data-layout-allow-occlusion style="left:820px;top:140px;width:300px;text-align:center;">
      <div style="font-size:20px;letter-spacing:0.06em;color:#554838;">SẢN LƯỢNG 2026</div>
      <div style="font-size:64px;color:#C62828;line-height:1.05;">-16,7%</div>
      <div style="font-size:20px;color:#1A1816;">GIẢM KỶ LỤC</div>
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:26;pointer-events:none;">
      <ellipse id="s1-red-circle" cx="970" cy="222" rx="158" ry="86" fill="none" stroke="#C62828" stroke-width="8" stroke-linecap="round" stroke-dasharray="900" stroke-dashoffset="900" transform="rotate(-5 970 222)" />
    </svg>

    <div id="s1-pol-1" class="s1-polaroid" data-layout-allow-overlap data-layout-allow-occlusion style="left:1088px;top:248px;width:720px;height:520px;transform-origin:50% 18px;">
      <div class="s1-pin" style="left:344px;top:-14px;" data-layout-allow-overlap></div>
      <video id="s1-vid-01" class="clip" src="../assets/broll/shot-01.mp4" data-start="0.00" data-duration="11.40" data-media-start="0.50" muted playsinline data-layout-allow-overlap data-layout-allow-occlusion></video>
      <div class="s1-caption" data-layout-allow-overlap>GIÁ CỬA HÀNG TĂNG PHI MÃ ↑</div>
    </div>

    <div id="s1-stamp" class="s1-stamp" data-layout-allow-overlap data-layout-allow-occlusion>KHÔNG GIẢM • TĂNG MẠNH ↑</div>
  </div>

  <!-- BEAT 2 (11.4 -> 18.0s): Thermal Receipt Unrolling + B-roll shot-06 -->
  <div id="s1-beat2" data-layout-allow-overlap style="position:absolute;inset:0;z-index:12;opacity:0;">
    <div id="s1-rcp" class="s1-receipt" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="s1-pin" style="left:336px;top:-14px;" data-layout-allow-overlap></div>
      <div style="text-align:center;font-family:'JetBrains Mono',monospace;font-weight:900;font-size:34px;border-bottom:4px solid #1A1816;padding-bottom:18px;margin-bottom:12px;">
        HÓA ĐƠN CƠN SỐT AI • 2026
      </div>
      <div class="s1-rcp-row"><span>01. BỘ NHỚ RAM / HBM</span><span>+70%</span></div>
      <div class="s1-rcp-row"><span>02. ĐĨA SILICON 2NM</span><span>$30.000</span></div>
      <div class="s1-rcp-row"><span>03. CHIẾN THUẬT MỎ NEO</span><span>+27,6% ASP</span></div>
      <div class="s1-rcp-total">
        <span>NGƯỜI THANH TOÁN:</span>
        <span>NGƯỜI TIÊU DÙNG</span>
      </div>
    </div>

    <div id="s1-pol-2" class="s1-polaroid" data-layout-allow-overlap data-layout-allow-occlusion style="left:900px;top:210px;width:890px;height:590px;transform-origin:50% 18px;">
      <div class="s1-tape" style="left:90px;top:-16px;transform:rotate(-6deg);" data-layout-allow-overlap></div>
      <div class="s1-tape" style="right:90px;top:-16px;transform:rotate(8deg);" data-layout-allow-overlap></div>
      <video id="s1-vid-06" class="clip" src="../assets/broll/shot-06.mp4" data-start="11.40" data-hf-media-start-basis="local" data-duration="6.60" data-media-start="1.00" muted playsinline data-layout-allow-overlap data-layout-allow-occlusion></video>
      <div class="s1-caption" data-layout-allow-overlap>TRUNG TÂM DỮ LIỆU AI NUỐT CHỌN NGUỒN CUNG</div>
    </div>
  </div>

  <!-- BEAT 3 (18.0 -> 30.65s): Detective Corkboard with live Red Yarn paths + 3 swinging evidence cards -->
  <div id="s1-beat3" data-layout-allow-overlap style="position:absolute;inset:0;z-index:14;opacity:0;">
    <div id="s1-hub" class="s1-hub" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="s1-pin" style="left:216px;top:-16px;" data-layout-allow-overlap></div>
      CHIẾC ĐIỆN THOẠI TRONG TÚI BẠN
    </div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:16;pointer-events:none;">
      <path id="s1-yarn-1" d="M 780 218 Q 520 270 355 415" fill="none" stroke="#C62828" stroke-width="6" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="700"/>
      <path id="s1-yarn-2" d="M 960 228 Q 960 320 960 415" fill="none" stroke="#C62828" stroke-width="6" stroke-linecap="round" stroke-dasharray="400" stroke-dashoffset="400"/>
      <path id="s1-yarn-3" d="M 1140 218 Q 1400 270 1565 415" fill="none" stroke="#C62828" stroke-width="6" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="700"/>
    </svg>

    <div id="s1-card-1" class="s1-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:120px;top:410px;height:490px;transform-origin:50% 14px;">
      <div class="s1-pin" style="left:221px;top:-14px;" data-layout-allow-overlap></div>
      <div style="height:375px;background:#EFE9D9;border:2px solid #1A1816;border-radius:6px;display:flex;align-items:center;justify-content:center;padding:12px;">
        <img src="../assets/illustrations/ai_server_rack.png" alt="AI Server" style="max-height:340px;max-width:100%;object-fit:contain;" data-layout-allow-overlap data-layout-allow-occlusion />
      </div>
      <div class="s1-card-title" style="background:#C62828;">1. CƠN SỐT AI?</div>
    </div>

    <div id="s1-card-2" class="s1-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:725px;top:410px;height:490px;transform-origin:50% 14px;">
      <div class="s1-pin" style="left:221px;top:-14px;" data-layout-allow-overlap></div>
      <video id="s1-vid-10" class="clip" src="../assets/broll/shot-10.mp4" data-start="18.00" data-hf-media-start-basis="local" data-duration="12.65" data-media-start="1.00" muted playsinline style="width:100%;height:375px;object-fit:cover;border:2px solid #1A1816;border-radius:6px;" data-layout-allow-overlap data-layout-allow-occlusion></video>
      <div class="s1-card-title" style="background:#136636;">2. RAM &gt; CHIP XỬ LÝ?</div>
    </div>

    <div id="s1-card-3" class="s1-card" data-layout-allow-overlap data-layout-allow-occlusion style="left:1330px;top:410px;height:490px;transform-origin:50% 14px;">
      <div class="s1-pin" style="left:221px;top:-14px;" data-layout-allow-overlap></div>
      <video id="s1-vid-20" class="clip" src="../assets/broll/shot-20.mp4" data-start="18.00" data-hf-media-start-basis="local" data-duration="12.65" data-media-start="0.50" muted playsinline style="width:100%;height:375px;object-fit:cover;border:2px solid #1A1816;border-radius:6px;" data-layout-allow-overlap data-layout-allow-occlusion></video>
      <div class="s1-card-title" style="background:#1A1816;color:#FFE548;">3. CHIẾN THUẬT ÉP GIÁ?</div>
    </div>
  </div>
  `;

  const script = `
  tl.set([q('#s1-art'), q('#s1-drop-note'), q('#s1-pol-1'), q('#s1-stamp')], { opacity: 0 }, 0);
  tl.fromTo(q('#s1-art'), { y: 40, rotation: -4, opacity: 0 }, { y: 0, rotation: -1.8, opacity: 1, duration: 0.65, ease: 'back.out(1.4)' }, 0.25);
  tl.fromTo(q('#s1-hl'), { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power2.out' }, 1.0);
  tl.fromTo(q('#s1-drop-note'), { scale: 0.7, rotation: 8, opacity: 0 }, { scale: 1, rotation: 3.5, opacity: 1, duration: 0.5, ease: 'back.out(1.6)' }, 2.6);
  tl.to(q('#s1-red-circle'), { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 3.2);
  tl.fromTo(q('#s1-pol-1'), { y: -60, rotation: 6, opacity: 0 }, { y: 0, rotation: 2.2, opacity: 1, duration: 0.65, ease: 'power3.out' }, 1.2);
  // Subtle pendulum swing while holding
  tl.to(q('#s1-pol-1'), { rotation: -1.5, duration: 4.5, ease: 'sine.inOut' }, 2.0);
  tl.to(q('#s1-pol-1'), { rotation: 1.8, duration: 4.5, ease: 'sine.inOut' }, 6.5);
  tl.fromTo(q('#s1-stamp'), { scale: 2.0, rotation: -16, opacity: 0 }, { scale: 1, rotation: -8, opacity: 1, duration: 0.28, ease: 'power4.out' }, 6.2);
  tl.to(q('#s1-beat1'), { x: 6, duration: 0.06, yoyo: true, repeat: 3 }, 6.48);

  // Beat 1 -> Beat 2 cross-slide
  tl.to(q('#s1-beat1'), { x: -1940, opacity: 0, duration: 0.55, ease: 'power3.inOut' }, 11.2);
  tl.fromTo(q('#s1-beat2'), { x: 1940, opacity: 0 }, { x: 0, opacity: 1, duration: 0.55, ease: 'power3.out' }, 11.35);
  tl.fromTo(q('#s1-rcp'), { clipPath: 'inset(0 0 92% 0)' }, { clipPath: 'inset(0 0 0% 0)', duration: 1.6, ease: 'power2.out' }, 12.0);
  tl.fromTo(q('#s1-pol-2'), { rotation: 4, y: 40 }, { rotation: 1.8, y: 0, duration: 0.7, ease: 'power2.out' }, 11.7);
  tl.to(q('#s1-pol-2'), { rotation: -1.2, duration: 5.5, ease: 'sine.inOut' }, 12.4);

  // Beat 2 -> Beat 3 detective corkboard
  tl.to(q('#s1-beat2'), { y: -1100, opacity: 0, duration: 0.55, ease: 'power3.inOut' }, 17.7);
  tl.fromTo(q('#s1-beat3'), { y: 120, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'power3.out' }, 17.85);
  tl.fromTo(q('#s1-hub'), { scale: 0.8, y: -30 }, { scale: 1, y: 0, duration: 0.45, ease: 'back.out(1.6)' }, 18.0);
  tl.to(q('#s1-yarn-1'), { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, 19.6);
  tl.fromTo(q('#s1-card-1'), { y: 50, rotation: -4, opacity: 0 }, { y: 0, rotation: -1.8, opacity: 1, duration: 0.5, ease: 'back.out(1.4)' }, 20.0);
  tl.to(q('#s1-yarn-2'), { strokeDashoffset: 0, duration: 0.55, ease: 'power2.out' }, 22.8);
  tl.fromTo(q('#s1-card-2'), { y: 50, rotation: 3, opacity: 0 }, { y: 0, rotation: 0.8, opacity: 1, duration: 0.5, ease: 'back.out(1.4)' }, 23.1);
  tl.to(q('#s1-yarn-3'), { strokeDashoffset: 0, duration: 0.65, ease: 'power2.out' }, 26.2);
  tl.fromTo(q('#s1-card-3'), { y: 50, rotation: 4, opacity: 0 }, { y: 0, rotation: 1.8, opacity: 1, duration: 0.5, ease: 'back.out(1.4)' }, 26.5);
  // Gentle pendulum on all 3 cards until end
  tl.to(q('#s1-card-1'), { rotation: 1.4, duration: 4.2, ease: 'sine.inOut' }, 21.0);
  tl.to(q('#s1-card-2'), { rotation: -1.4, duration: 4.2, ease: 'sine.inOut' }, 23.8);
  tl.to(q('#s1-card-3'), { rotation: -1.6, duration: 3.4, ease: 'sine.inOut' }, 27.1);
  tl.set(rootEl, { opacity: 1 }, ${dur});
  `;

  return wrapSubComp({ compId: SLOTS[0].id, title: SLOTS[0].name, styles, markup, script });
}

// ============================================================================
// STYLE 02: TECHNICAL BLUEPRINT / CAD X-RAY — 30.65s -> 59.65s (29.00s)
// ============================================================================
function buildStyle02() {
  const st = SLOTS[1].start;
  const dur = SLOTS[1].dur;
  qSfx(st, 0.25, "whoosh");
  qSfx(st, 2.75, "error");
  qSfx(st, 5.75, "whoosh");
  qSfx(st, 8.20, "spark");
  qSfx(st, 15.80, "whoosh");
  qSfx(st, 20.50, "ping");
  qSfx(st, 24.40, "slam");

  const styles = `
  #root {
    position: absolute; inset: 0; overflow: hidden;
    background: #071426;
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #E6F4FF;
  }
  .s2-grid {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(to right, rgba(56,189,248,0.10) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56,189,248,0.10) 1px, transparent 1px),
      linear-gradient(to right, rgba(56,189,248,0.22) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56,189,248,0.22) 1px, transparent 1px);
    background-size: 32px 32px, 32px 32px, 160px 160px, 160px 160px;
  }
  .s2-scanline {
    position: absolute; left: 0; right: 0; height: 4px; top: 0; z-index: 2; pointer-events: none;
    background: linear-gradient(to right, transparent, rgba(56,189,248,0.55), transparent);
  }
  .s2-badge {
    position: absolute; top: 34px; right: 44px; z-index: 40;
    background: #0B203B; color: #38BDF8;
    font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 800;
    padding: 10px 22px; border-radius: 10px;
    border: 2px solid #38BDF8; letter-spacing: 0.05em;
  }
  .s2-hdr {
    position: absolute; left: 68px; top: 38px; z-index: 30;
    font-family: 'JetBrains Mono', monospace; font-size: 26px; font-weight: 800;
    color: #38BDF8; border-left: 5px solid #FF9F1C; padding-left: 18px;
    letter-spacing: 0.04em;
  }
  .s2-panel {
    position: absolute; border: 2px solid rgba(56,189,248,0.48);
    background: rgba(11,32,59,0.72); border-radius: 12px;
  }
  `;

  const markup = `
  <div class="s2-grid" data-layout-allow-overlap></div>
  <div id="s2-scanline" class="s2-scanline" data-layout-allow-overlap></div>
  <div class="s2-badge" data-layout-allow-overlap data-layout-allow-occlusion>STYLE 02 • TECHNICAL BLUEPRINT / CAD</div>

  <!-- PHASE A (0 -> 5.8s): Reversed Moore's Law CAD Wireframe Graph -->
  <div id="s2-phase-a" data-layout-allow-overlap style="position:absolute;inset:0;z-index:10;">
    <div class="s2-hdr" data-layout-allow-overlap>DOC #02 // ĐỊNH LUẬT MOORE BỊ ĐẢO NGƯỢC (2026)</div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion>
      <line x1="200" y1="840" x2="1720" y2="840" stroke="#38BDF8" stroke-width="3" opacity="0.7"/>
      <line x1="200" y1="220" x2="200" y2="840" stroke="#38BDF8" stroke-width="3" opacity="0.7"/>
      <!-- Reference dashed cost floor -->
      <line x1="200" y1="710" x2="1720" y2="710" stroke="#38BDF8" stroke-width="2" stroke-dasharray="10 10" opacity="0.45"/>

      <path id="s2-moore-cyan" d="M 320 340 L 740 520 L 1160 695" fill="none" stroke="#38BDF8" stroke-width="10" stroke-linecap="round" stroke-dasharray="1200" stroke-dashoffset="1200"/>
      <path id="s2-moore-amber" d="M 1160 695 L 1580 265" fill="none" stroke="#FF9F1C" stroke-width="12" stroke-linecap="round" stroke-dasharray="700" stroke-dashoffset="700"/>

      <g transform="translate(320,340)"><circle r="18" fill="#071426" stroke="#38BDF8" stroke-width="5"/><text x="0" y="-34" text-anchor="middle" font-family="JetBrains Mono" font-size="28" font-weight="800" fill="#BAE6FD">14NM</text></g>
      <g transform="translate(740,520)"><circle r="18" fill="#071426" stroke="#38BDF8" stroke-width="5"/><text x="0" y="-34" text-anchor="middle" font-family="JetBrains Mono" font-size="28" font-weight="800" fill="#BAE6FD">5NM</text></g>
      <g transform="translate(1160,695)"><circle r="20" fill="#071426" stroke="#38BDF8" stroke-width="5"/><text x="0" y="54" text-anchor="middle" font-family="JetBrains Mono" font-size="30" font-weight="800" fill="#38BDF8">3NM</text></g>

      <g transform="translate(1580,265)"><g id="s2-node-2nm">
        <circle r="28" fill="#FF9F1C" stroke="#FFFFFF" stroke-width="5"/>
        <circle r="48" fill="none" stroke="#FF9F1C" stroke-width="3" stroke-dasharray="8 8"/>
        <text x="0" y="-68" text-anchor="middle" font-family="JetBrains Mono" font-size="34" font-weight="900" fill="#FF9F1C">2NM (2026) ▲</text>
      </g></g>

      <g transform="translate(1180,430)"><g id="s2-warn-box">
        <rect x="0" y="0" width="540" height="108" rx="12" fill="#1C1508" stroke="#FF9F1C" stroke-width="3"/>
        <text x="270" y="48" text-anchor="middle" font-size="28" font-weight="900" fill="#FF9F1C">CHI PHÍ ĐẢO CHIỀU TĂNG VỌT</text>
        <text x="270" y="86" text-anchor="middle" font-family="JetBrains Mono" font-size="22" font-weight="700" fill="#FFE8C2">A20 PRO • SNAPDRAGON 8 ELITE GEN 6</text>
      </g></g>
    </svg>
  </div>

  <!-- PHASE B (5.8 -> 16.0s): Exploded 4-Layer CAD SoC + Sweeping EUV Laser + Live EUV Video -->
  <div id="s2-phase-b" data-layout-allow-overlap style="position:absolute;inset:0;z-index:12;opacity:0;">
    <div class="s2-hdr" data-layout-allow-overlap>CAD X-RAY // CẤU TRÚC CHIP 2NM • 100 LỚP KHẮC QUANG HỌC EUV</div>

    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;inset:0;z-index:14;">
      <!-- Isometric Exploded 4 Layers (left) -->
      <line x1="570" y1="220" x2="570" y2="870" stroke="#38BDF8" stroke-width="2" stroke-dasharray="8 8" opacity="0.5"/>

      <g transform="translate(570,760)"><g id="s2-lyr-4">
        <polygon points="0,-60 250,25 0,110 -250,25" fill="#0B203B" stroke="#38BDF8" stroke-width="4"/>
        <text x="-270" y="34" text-anchor="end" font-family="JetBrains Mono" font-size="22" font-weight="800" fill="#7DD3FC">SUBSTRATE</text>
      </g></g>

      <g transform="translate(570,620)"><g id="s2-lyr-3">
        <polygon points="0,-60 250,25 0,110 -250,25" fill="#0F2D4E" stroke="#38BDF8" stroke-width="4"/>
        <line x1="-120" y1="25" x2="120" y2="25" stroke="#38BDF8" stroke-width="2" opacity="0.6"/>
        <line x1="0" y1="-20" x2="0" y2="70" stroke="#38BDF8" stroke-width="2" opacity="0.6"/>
        <text x="-270" y="34" text-anchor="end" font-family="JetBrains Mono" font-size="22" font-weight="800" fill="#7DD3FC">100 LỚP EUV</text>
      </g></g>

      <g transform="translate(570,480)"><g id="s2-lyr-2">
        <polygon points="0,-60 250,25 0,110 -250,25" fill="#2A1704" stroke="#FF9F1C" stroke-width="4"/>
        <polygon points="0,-24 96,12 0,48 -96,12" fill="none" stroke="#FF9F1C" stroke-width="3"/>
        <text x="-270" y="34" text-anchor="end" font-family="JetBrains Mono" font-size="24" font-weight="900" fill="#FF9F1C">DIE CHIP 2NM</text>
      </g></g>

      <g transform="translate(570,340)"><g id="s2-lyr-1">
        <polygon points="0,-60 250,25 0,110 -250,25" fill="#091D36" stroke="#38BDF8" stroke-width="4"/>
        <text x="-270" y="34" text-anchor="end" font-family="JetBrains Mono" font-size="22" font-weight="800" fill="#BAE6FD">PACKAGE</text>
      </g></g>

      <!-- Live Sweeping EUV Laser Beam -->
      <g transform="translate(570,170)"><g id="s2-euv-laser">
        <polygon points="-16,0 16,0 5,450 -5,450" fill="rgba(167,139,250,0.45)" stroke="#A78BFA" stroke-width="2"/>
        <circle cx="0" cy="450" r="14" fill="#FFFFFF" stroke="#A78BFA" stroke-width="4"/>
      </g></g>

      <!-- Telemetry Counter Bar -->
      <rect x="140" y="920" width="680" height="78" rx="10" fill="#0B203B" stroke="#38BDF8" stroke-width="3"/>
      <text x="172" y="970" font-family="JetBrains Mono" font-size="28" font-weight="800" fill="#38BDF8">LỚP KHẮC QUANG HỌC:</text>
      <text id="s2-euv-num" x="780" y="970" text-anchor="end" font-family="JetBrains Mono" font-size="34" font-weight="900" fill="#FF9F1C">001 / 100</text>
    </svg>

    <!-- Right side: CAD Monitor displaying Real EUV B-roll shot-13 -->
    <div class="s2-panel" data-layout-allow-overlap data-layout-allow-occlusion style="left:870px;top:170px;width:970px;height:690px;padding:18px;border:3px solid #38BDF8;">
      <div style="display:flex;justify-content:space-between;font-family:'JetBrains Mono',monospace;font-size:20px;font-weight:800;color:#38BDF8;margin-bottom:12px;">
        <span>CAM-02 // MÁY QUANG KHẮC EUV ($100M+)</span>
        <span style="color:#FF9F1C;">● ĐANG QUÉT</span>
      </div>
      <div style="position:relative;width:100%;height:540px;border:2px solid #38BDF8;border-radius:8px;overflow:hidden;">
        <video id="s2-vid-13" class="clip" src="../assets/broll/shot-13.mp4" data-start="5.80" data-hf-media-start-basis="local" data-duration="10.20" data-media-start="0.50" muted playsinline style="width:100%;height:100%;object-fit:cover;" data-layout-allow-overlap data-layout-allow-occlusion></video>
      </div>
      <div style="margin-top:14px;font-family:'JetBrains Mono',monospace;font-size:22px;font-weight:800;color:#BAE6FD;text-align:center;">
        APPLE A20 PRO • SNAPDRAGON 8 ELITE GEN 6 → CHỜ DUY NHẤT TẠI TSMC
      </div>
    </div>
  </div>

  <!-- PHASE C (16.0 -> 29.0s): TSMC Choke-Point Funnel + Rotating CAD 12" Wafer + $30,000 -->
  <div id="s2-phase-c" data-layout-allow-overlap data-layout-allow-overflow style="position:absolute;inset:0;z-index:16;opacity:0;">
    <div class="s2-hdr" data-layout-allow-overlap>ĐỘC QUYỀN ĐÚC CHIP // 1 TẤM ĐĨA SILICON 12 INCH TẠI TSMC</div>
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion>
      <!-- Left: Choke-point Funnel Diagram -->
      <rect x="110" y="210" width="230" height="74" rx="10" fill="#0B203B" stroke="#38BDF8" stroke-width="3"/>
      <text x="225" y="257" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="800" fill="#E6F4FF">APPLE</text>
      <rect x="110" y="340" width="230" height="74" rx="10" fill="#0B203B" stroke="#38BDF8" stroke-width="3"/>
      <text x="225" y="387" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="800" fill="#E6F4FF">QUALCOMM</text>
      <rect x="110" y="470" width="230" height="74" rx="10" fill="#0B203B" stroke="#38BDF8" stroke-width="3"/>
      <text x="225" y="517" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="800" fill="#E6F4FF">MEDIATEK</text>

      <path d="M 340 247 L 540 377" stroke="#38BDF8" stroke-width="4" stroke-dasharray="10 8"/>
      <path d="M 340 377 L 540 377" stroke="#38BDF8" stroke-width="4" stroke-dasharray="10 8"/>
      <path d="M 340 507 L 540 377" stroke="#38BDF8" stroke-width="4" stroke-dasharray="10 8"/>

      <g transform="translate(540,300)"><g id="s2-tsmc-box">
        <rect x="0" y="0" width="320" height="154" rx="14" fill="#1C1508" stroke="#FF9F1C" stroke-width="4"/>
        <text x="160" y="68" text-anchor="middle" font-size="38" font-weight="900" fill="#FF9F1C">TSMC</text>
        <text x="160" y="114" text-anchor="middle" font-family="JetBrains Mono" font-size="22" font-weight="800" fill="#FFE8C2">ĐỘC QUYỀN ĐÀI LOAN</text>
      </g></g>

      <!-- Price step bars left-bottom -->
      <g transform="translate(110,680)">
        <rect x="0" y="130" width="210" height="120" rx="8" fill="#0B203B" stroke="#38BDF8" stroke-width="3"/>
        <text x="105" y="184" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="800" fill="#7DD3FC">4NM</text>
        <text x="105" y="224" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="800" fill="#E6F4FF">~$15K</text>

        <rect x="250" y="80" width="210" height="170" rx="8" fill="#0B203B" stroke="#38BDF8" stroke-width="3"/>
        <text x="355" y="148" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="800" fill="#38BDF8">3NM</text>
        <text x="355" y="192" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="800" fill="#E6F4FF">$18–20K</text>

        <rect x="500" y="0" width="250" height="250" rx="10" fill="#2A1704" stroke="#FF9F1C" stroke-width="4"/>
        <text x="625" y="84" text-anchor="middle" font-family="JetBrains Mono" font-size="32" font-weight="900" fill="#FF9F1C">2NM</text>
        <text x="625" y="146" text-anchor="middle" font-family="JetBrains Mono" font-size="40" font-weight="900" fill="#FFFFFF">$30.000</text>
        <text x="625" y="206" text-anchor="middle" font-size="22" font-weight="800" fill="#FF9F1C">KHÔNG CHIẾT KHẤU</text>
      </g>

      <!-- Right: Rotating CAD 12" Silicon Wafer -->
      <line x1="1160" y1="205" x2="1720" y2="205" stroke="#38BDF8" stroke-width="3"/>
      <text x="1440" y="186" text-anchor="middle" font-family="JetBrains Mono" font-size="26" font-weight="800" fill="#38BDF8">Ø 300MM • ĐĨA SILICON 12 INCH</text>

      <g id="s2-wafer-spin">
        <circle cx="1440" cy="520" r="245" fill="#0B203B" stroke="#38BDF8" stroke-width="6"/>
        <circle cx="1440" cy="520" r="222" fill="none" stroke="#38BDF8" stroke-width="2" stroke-dasharray="14 10" opacity="0.65"/>
        <line x1="1240" y1="420" x2="1640" y2="420" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1220" y1="485" x2="1660" y2="485" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1220" y1="555" x2="1660" y2="555" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1240" y1="620" x2="1640" y2="620" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1340" y1="320" x2="1340" y2="720" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1405" y1="300" x2="1405" y2="740" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1475" y1="300" x2="1475" y2="740" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <line x1="1540" y1="320" x2="1540" y2="720" stroke="#38BDF8" stroke-width="2" opacity="0.45"/>
        <rect x="1370" y="450" width="70" height="70" fill="rgba(255,159,28,0.28)" stroke="#FF9F1C" stroke-width="3"/>
        <rect x="1440" y="520" width="70" height="70" fill="rgba(56,189,248,0.25)" stroke="#38BDF8" stroke-width="3"/>
      </g>

      <rect x="1190" y="838" width="500" height="72" rx="36" fill="#FF9F1C"/>
      <text x="1440" y="886" text-anchor="middle" font-size="30" font-weight="900" fill="#071426">2NM: $28.000 – $30.000 USD</text>
    </svg>
  </div>
  `;

  const script = `
  tl.fromTo(q('#s2-scanline'), { y: 0 }, { y: 1080, duration: 7.25, ease: 'none', repeat: 3 }, 0);

  // Phase A (0 -> 5.8s)
  tl.to(q('#s2-moore-cyan'), { strokeDashoffset: 0, duration: 2.1, ease: 'power2.inOut' }, 0.25);
  tl.to(q('#s2-moore-amber'), { strokeDashoffset: 0, duration: 0.95, ease: 'power3.out' }, 2.35);
  tl.fromTo(q('#s2-node-2nm'), { scale: 0.2, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.8)' }, 2.85);
  tl.fromTo(q('#s2-warn-box'), { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power3.out' }, 3.05);

  // Phase A -> Phase B (5.8 -> 16.0s)
  tl.to(q('#s2-phase-a'), { opacity: 0, x: -80, duration: 0.4, ease: 'power2.in' }, 5.55);
  tl.fromTo(q('#s2-phase-b'), { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 5.75);
  // Physical Z-axis layer separation
  tl.fromTo(q('#s2-lyr-4'), { y: -120 }, { y: 0, duration: 1.1, ease: 'power3.out' }, 6.0);
  tl.fromTo(q('#s2-lyr-3'), { y: -40 }, { y: 0, duration: 1.1, ease: 'power3.out' }, 6.0);
  tl.fromTo(q('#s2-lyr-2'), { y: 40 }, { y: 0, duration: 1.1, ease: 'power3.out' }, 6.0);
  tl.fromTo(q('#s2-lyr-1'), { y: 120 }, { y: 0, duration: 1.1, ease: 'power3.out' }, 6.0);
  // Laser sweep across die
  tl.fromTo(q('#s2-euv-laser'), { x: -120 }, { x: 120, duration: 1.8, ease: 'sine.inOut', yoyo: true, repeat: 4 }, 6.8);
  const cnt = { v: 1 };
  tl.to(cnt, {
    v: 100, duration: 6.5, ease: 'none',
    onUpdate: () => { const el = q('#s2-euv-num'); if (el) el.textContent = String(Math.round(cnt.v)).padStart(3,'0') + ' / 100'; }
  }, 6.8);

  // Phase B -> Phase C (16.0 -> 29.0s)
  tl.to(q('#s2-phase-b'), { opacity: 0, x: -80, duration: 0.4, ease: 'power2.in' }, 15.75);
  tl.fromTo(q('#s2-phase-c'), { opacity: 0, x: 80 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 15.95);
  tl.fromTo(q('#s2-tsmc-box'), { scale: 0.85 }, { scale: 1, duration: 0.5, ease: 'back.out(1.5)' }, 16.5);
  tl.to(q('#s2-wafer-spin'), { rotation: 85, svgOrigin: '1440 520', duration: 12.8, ease: 'none' }, 16.1);
  tl.set(rootEl, { opacity: 1 }, ${dur});
  `;

  return wrapSubComp({ compId: SLOTS[1].id, title: SLOTS[1].name, styles, markup, script });
}

// ============================================================================
// STYLE 03: 3D STYLIZED MATTE (THREE.JS WEBGL) — 59.65s -> 91.50s (31.85s)
// ============================================================================
function buildStyle03() {
  const st = SLOTS[2].start;
  const dur = SLOTS[2].dur;
  qSfx(st, 0.20, "whoosh");
  qSfx(st, 4.80, "ping");
  qSfx(st, 10.60, "whoosh");
  qSfx(st, 12.80, "slam");
  qSfx(st, 20.60, "whoosh");
  qSfx(st, 24.50, "error");
  qSfx(st, 28.50, "notify");

  const styles = `
  #root {
    position: absolute; inset: 0; overflow: hidden;
    background: #131C26;
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #F4F7FB;
  }
  #s3-webgl {
    position: absolute; inset: 0; width: 100%; height: 100%; display: block; z-index: 1;
  }
  .s3-badge {
    position: absolute; top: 34px; right: 44px; z-index: 40;
    background: rgba(15,23,34,0.90); color: #2CE59B;
    font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 800;
    padding: 10px 22px; border-radius: 10px;
    border: 2px solid #2CE59B; letter-spacing: 0.04em;
  }
  .s3-hud-top {
    position: absolute; left: 64px; top: 38px; z-index: 30;
    background: rgba(15,23,34,0.88); border: 2px solid rgba(255,255,255,0.22);
    border-radius: 14px; padding: 14px 26px;
  }
  .s3-hud-bot {
    position: absolute; left: 64px; bottom: 56px; z-index: 30;
    display: flex; gap: 18px;
  }
  .s3-card {
    background: rgba(15,23,34,0.90); border: 2px solid rgba(255,255,255,0.20);
    border-radius: 14px; padding: 18px 26px;
  }
  `;

  const markup = `
  <canvas id="s3-webgl" width="${WIDTH}" height="${HEIGHT}" data-layout-allow-overlap data-layout-allow-overflow></canvas>
  <div class="s3-badge" data-layout-allow-overlap data-layout-allow-occlusion>STYLE 03 • 3D STYLIZED MATTE (THREE.JS)</div>

  <div id="s3-hud-a" data-layout-allow-overlap style="position:absolute;inset:0;z-index:20;">
    <div class="s3-hud-top" data-layout-allow-overlap data-layout-allow-occlusion>
      <div style="font-family:'JetBrains Mono',monospace;font-size:18px;color:#2CE59B;font-weight:800;">ACT 01 // KIẾN TRÚC BỘ NHỚ SIÊU TỐC</div>
      <div style="font-size:32px;font-weight:900;color:#FFFFFF;margin-top:4px;">BỘ NHỚ HBM • BIÊN LỢI NHUẬN ÁP ĐẢO</div>
    </div>
    <div class="s3-hud-bot" data-layout-allow-overlap>
      <div class="s3-card" style="border-color:#2CE59B;" data-layout-allow-overlap data-layout-allow-occlusion>
        <div style="font-size:20px;color:#A7F3D0;font-weight:700;">XẾP CHỒNG 8 TẦNG HBM</div>
        <div style="font-size:34px;color:#2CE59B;font-weight:900;">LỢI NHUẬN BÉO BỞ</div>
      </div>
      <div class="s3-card" data-layout-allow-overlap data-layout-allow-occlusion>
        <div style="font-size:20px;color:#CBD5E1;font-weight:700;">DRAM ĐIỆN THOẠI</div>
        <div style="font-size:34px;color:#F8FAFC;font-weight:900;">BỊ CẮT GIẢM CUNG</div>
      </div>
    </div>
  </div>

  <div id="s3-hud-b" data-layout-allow-overlap style="position:absolute;inset:0;z-index:20;opacity:0;">
    <div class="s3-hud-top" data-layout-allow-overlap data-layout-allow-occlusion>
      <div style="font-family:'JetBrains Mono',monospace;font-size:18px;color:#FBBF24;font-weight:800;">ACT 02 // 3 ÔNG TRÙM CHUYỂN HƯỚNG DÂY CHUYỀN</div>
      <div style="font-size:32px;font-weight:900;color:#FFFFFF;margin-top:4px;">SK HYNIX • SAMSUNG • MICRON → AI SERVER</div>
    </div>
    <div class="s3-hud-bot" data-layout-allow-overlap>
      <div class="s3-card" style="border-color:#FBBF24;" data-layout-allow-overlap data-layout-allow-occlusion>
        <div style="font-size:20px;color:#FDE68A;font-weight:700;">GẠT CẦN PHÂN LUỒNG</div>
        <div style="font-size:34px;color:#FBBF24;font-weight:900;">ĐỔ DỒN VỀ HBM & RDIMM</div>
      </div>
    </div>
  </div>

  <div id="s3-hud-c" data-layout-allow-overlap style="position:absolute;inset:0;z-index:20;opacity:0;">
    <div class="s3-hud-top" data-layout-allow-overlap data-layout-allow-occlusion>
      <div style="font-family:'JetBrains Mono',monospace;font-size:18px;color:#FF7B47;font-weight:800;">ACT 03 // TRENDFORCE THÁNG 8/2026</div>
      <div style="font-size:32px;font-weight:900;color:#FFFFFF;margin-top:4px;">51% DRAM TOÀN CẦU CHẢY VÀO AI</div>
    </div>
    <div class="s3-hud-bot" data-layout-allow-overlap>
      <div class="s3-card" style="border-color:#FF7B47;" data-layout-allow-overlap data-layout-allow-occlusion>
        <div style="font-size:20px;color:#FED7AA;font-weight:700;">THỊ PHẦN AI & SERVER</div>
        <div style="font-size:40px;color:#FF7B47;font-weight:900;">51% NGUỒN CUNG</div>
      </div>
      <div class="s3-card" style="border-color:#EF4444;background:rgba(69,10,10,0.92);" data-layout-allow-overlap data-layout-allow-occlusion>
        <div style="font-size:20px;color:#FECACA;font-weight:700;">KHO LƯU TRỮ HÃNG SMARTPHONE</div>
        <div style="font-size:40px;color:#FCA5A5;font-weight:900;">BÁO ĐỘNG ĐỎ &lt; 4 TUẦN</div>
      </div>
    </div>
  </div>
  `;

  const script = `
  const canvas = q('#s3-webgl');
  const THREE = window.THREE;
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: false, antialias: true, preserveDrawingBuffer: true });
  renderer.setSize(${WIDTH}, ${HEIGHT}, false);
  renderer.setPixelRatio(1);
  renderer.outputEncoding = THREE.sRGBEncoding;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131C26);
  scene.fog = new THREE.Fog(0x131C26, 20, 48);

  const camera = new THREE.PerspectiveCamera(40, ${WIDTH} / ${HEIGHT}, 0.1, 100);

  // Studio Lights (strong hemisphere bounce + warm key + coral rim so zero unlit black cutouts)
  const hemi = new THREE.HemisphereLight(0xf2f7ff, 0x243447, 1.35);
  scene.add(hemi);
  const keyLight = new THREE.DirectionalLight(0xfff4e2, 1.25);
  keyLight.position.set(10, 16, 12);
  scene.add(keyLight);
  const rimLight = new THREE.PointLight(0xff7b47, 1.4, 42);
  rimLight.position.set(-10, 8, -8);
  scene.add(rimLight);

  const grid = new THREE.GridHelper(48, 48, 0x2f4863, 0x1e2e40);
  grid.position.y = -0.02;
  scene.add(grid);

  // Shared materials
  const matSlate = new THREE.MeshStandardMaterial({ color: 0x33475b, roughness: 0.46, metalness: 0.18 });
  const matEmerald = new THREE.MeshStandardMaterial({ color: 0x2ce59b, emissive: 0x0b4f34, emissiveIntensity: 0.75, roughness: 0.35 });
  const matAmber = new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x7a4800, emissiveIntensity: 0.65, roughness: 0.35 });
  const matCoral = new THREE.MeshStandardMaterial({ color: 0xff6b35, emissive: 0x6b2005, emissiveIntensity: 0.65, roughness: 0.38 });
  const matCool = new THREE.MeshStandardMaterial({ color: 0x3b4d63, roughness: 0.55, metalness: 0.12 });
  const matCyan = new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0c4a6e, emissiveIntensity: 0.85, roughness: 0.3 });
  const matRed = new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, emissiveIntensity: 0.85, roughness: 0.35 });

  // --- ACT A GROUP (0 -> 10.6s): HBM 8-Tier Exploding Stack + LPDDR contrast ---
  const actA = new THREE.Group();
  scene.add(actA);
  const hbmTiers = [];
  for (let i = 0; i < 8; i++) {
    const die = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.28, 3.2), i % 2 === 0 ? matSlate : matEmerald);
    die.position.y = 0.25 + i * 0.44;
    actA.add(die);
    hbmTiers.push(die);
  }
  const phoneDie = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.32, 3.8), matCool);
  phoneDie.position.set(-4.6, 0.22, 0.4);
  actA.add(phoneDie);
  const marginBarHBM = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 1.1), matEmerald);
  marginBarHBM.position.set(4.5, 0.5, 0.2);
  actA.add(marginBarHBM);
  const marginBarMob = new THREE.Mesh(new THREE.BoxGeometry(1.1, 1.0, 1.1), matCool);
  marginBarMob.position.set(6.2, 0.5, 0.2);
  actA.add(marginBarMob);

  // --- ACT B GROUP (10.6 -> 20.6s): 3 Factories -> Diverter Arm -> 6 AI Server Racks ---
  const actB = new THREE.Group();
  scene.add(actB);
  for (let i = 0; i < 3; i++) {
    const fac = new THREE.Mesh(new THREE.BoxGeometry(2.2, 2.0, 2.4), matSlate);
    fac.position.set(-7.5, 1.0, -3.4 + i * 3.4);
    actB.add(fac);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.25, 2.0), matAmber);
    roof.position.set(-7.5, 2.12, -3.4 + i * 3.4);
    actB.add(roof);
  }
  const track = new THREE.Mesh(new THREE.BoxGeometry(11.0, 0.14, 2.4), matSlate);
  track.position.set(-1.5, 0.08, 0);
  actB.add(track);
  const diverter = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.65, 0.32), matCoral);
  diverter.position.set(0.2, 0.42, 0);
  actB.add(diverter);

  const flowCubes = [];
  for (let i = 0; i < 24; i++) {
    const c = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.55), matAmber);
    actB.add(c);
    flowCubes.push(c);
  }

  const srvRacks = [];
  for (let r = 0; r < 6; r++) {
    const col = r % 2;
    const row = Math.floor(r / 2);
    const rack = new THREE.Mesh(new THREE.BoxGeometry(1.6, 5.2, 1.6), matSlate);
    rack.position.set(5.4 + col * 2.4, 2.6, -2.6 + row * 2.6);
    actB.add(rack);
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.18, 4.4, 1.2), matCyan);
    strip.position.set(5.4 + col * 2.4 - 0.78, 2.6, -2.6 + row * 2.6);
    actB.add(strip);
    srvRacks.push(strip);
  }

  // --- ACT C GROUP (20.6 -> 31.85s): 10x10 3D Waffle Matrix (51% Coral AI + Red Alert Vault) ---
  const actC = new THREE.Group();
  scene.add(actC);
  const waffleCubes = [];
  for (let i = 0; i < 100; i++) {
    const row = Math.floor(i / 10);
    const col = i % 10;
    const isAi = i < 51;
    const cube = new THREE.Mesh(new THREE.BoxGeometry(0.88, 1.0, 0.88), isAi ? matCoral : matSlate);
    cube.position.set(-4.5 + col * 1.02, 0.5, -4.5 + row * 1.02);
    actC.add(cube);
    waffleCubes.push({ mesh: cube, isAi, idx: i });
  }
  const vault = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.8, 4.4), matRed);
  vault.position.set(-7.6, 0.9, 1.0);
  actC.add(vault);

  const CUT_B = 10.6;
  const CUT_C = 20.6;
  const clamp01 = (v) => Math.max(0, Math.min(1, v));

  function renderAt(t) {
    actA.visible = t < CUT_B;
    actB.visible = t >= CUT_B && t < CUT_C;
    actC.visible = t >= CUT_C;

    if (t < CUT_B) {
      const p = clamp01(t / 10.6);
      const ang = -0.55 + p * 1.15;
      camera.position.set(Math.sin(ang) * 14.5, 5.8 - p * 1.0, Math.cos(ang) * 14.5);
      camera.lookAt(0.4, 2.2, 0);
      const sep = clamp01((t - 1.2) / 3.5);
      for (let i = 0; i < hbmTiers.length; i++) {
        hbmTiers[i].position.y = 0.25 + i * (0.42 + sep * 0.42);
        hbmTiers[i].rotation.y = p * 0.8 + i * 0.05 * sep;
      }
      const hBar = 0.4 + clamp01((t - 3.5) / 2.2) * 5.2;
      marginBarHBM.scale.y = hBar;
      marginBarHBM.position.y = hBar * 0.5;
      marginBarMob.scale.y = 0.8;
      marginBarMob.position.y = 0.4;
    } else if (t < CUT_C) {
      const lt = t - CUT_B;
      const p = clamp01(lt / 10.0);
      camera.position.set(-2.5 + p * 3.8, 10.5 - p * 2.2, 16.5 - p * 2.5);
      camera.lookAt(0.8, 1.8, 0);
      const gate = clamp01((lt - 1.6) / 1.2);
      diverter.rotation.y = gate * 0.72;
      for (let i = 0; i < flowCubes.length; i++) {
        const u = ((lt * 0.28 + i / flowCubes.length) % 1);
        const x = -5.8 + u * 11.4;
        const z = x > 0 ? (x / 5.6) * ((i % 3) - 1) * 1.4 * gate : 0;
        flowCubes[i].position.set(x, 0.55 + Math.sin(u * Math.PI * 4) * 0.15, z);
        flowCubes[i].rotation.y = lt * 1.5 + i;
      }
    } else {
      const lt = t - CUT_C;
      const p = clamp01(lt / 11.25);
      camera.position.set(-1.5 + p * 3.5, 9.2 - p * 1.8, 15.8 - p * 3.2);
      camera.lookAt(0, 1.4, 0);
      for (let i = 0; i < waffleCubes.length; i++) {
        const it = waffleCubes[i];
        const rise = it.isAi ? (0.8 + clamp01((lt - 0.6 - it.idx * 0.04) / 0.9) * 2.4) : 0.45;
        it.mesh.scale.y = rise;
        it.mesh.position.y = rise * 0.5;
      }
      const pulse = 0.65 + 0.35 * Math.sin(lt * 6.0);
      matRed.emissiveIntensity = pulse;
    }

    renderer.render(scene, camera);
  }

  const clock = { t: 0 };
  tl.to(clock, {
    t: ${dur}, duration: ${dur}, ease: 'none',
    onUpdate: () => renderAt(clock.t)
  }, 0);

  // Sync HUD overlays deterministically on timeline
  tl.set([q('#s3-hud-b'), q('#s3-hud-c')], { opacity: 0 }, 0);
  tl.to(q('#s3-hud-a'), { opacity: 0, duration: 0.35 }, 10.35);
  tl.to(q('#s3-hud-b'), { opacity: 1, duration: 0.4 }, 10.6);
  tl.to(q('#s3-hud-b'), { opacity: 0, duration: 0.35 }, 20.35);
  tl.to(q('#s3-hud-c'), { opacity: 1, duration: 0.4 }, 20.6);

  renderAt(0);
  `;

  return wrapSubComp({ compId: SLOTS[2].id, title: SLOTS[2].name, styles, markup, script, templateHead: `<script src="../vendor/three.min.js"></script>\n` });
}

// ============================================================================
// STYLE 04: KINETIC INK SKETCH + FULL RIGGED MOTION — 91.50s -> 120.50s (29.00s)
// ============================================================================
function buildStyle04() {
  const st = SLOTS[3].start;
  const dur = SLOTS[3].dur;
  qSfx(st, 0.25, "whoosh");
  qSfx(st, 4.35, "slam");
  qSfx(st, 8.35, "slam");
  qSfx(st, 13.40, "whoosh");
  qSfx(st, 15.20, "slam");
  qSfx(st, 18.60, "error");
  qSfx(st, 21.40, "whoosh");
  qSfx(st, 25.00, "error");

  const styles = `
  #root {
    position: absolute; inset: 0; overflow: hidden;
    background: #FAF4E6;
    font-family: 'Be Vietnam Pro', sans-serif;
    color: #1A1816;
  }
  .s4-paper {
    position: absolute; inset: 0; pointer-events: none; z-index: 1;
    background-image:
      linear-gradient(to bottom, rgba(35,75,140,0.06) 1px, transparent 1px);
    background-size: 100% 42px;
  }
  .s4-badge {
    position: absolute; top: 34px; right: 44px; z-index: 40;
    background: #1A1816; color: #FAF4E6;
    font-family: 'JetBrains Mono', monospace; font-size: 20px; font-weight: 800;
    padding: 10px 22px; border-radius: 10px;
    border: 3px solid #D9381E; letter-spacing: 0.04em;
  }
  `;

  function gearSpokes(cx, cy, r) {
    let s = `<circle cx="0" cy="0" r="${r}" fill="#D9C89E" stroke="#1A1816" stroke-width="5"/>`;
    for (let a = 0; a < 360; a += 45) {
      s += `<rect x="-7" y="${-r - 12}" width="14" height="${(r + 12) * 2}" rx="3" fill="#1A1816" transform="rotate(${a})"/>`;
    }
    s += `<circle cx="0" cy="0" r="${Math.round(r * 0.72)}" fill="#E7D8B1" stroke="#1A1816" stroke-width="5"/>`;
    s += `<circle cx="0" cy="0" r="12" fill="#D9381E" stroke="#1A1816" stroke-width="4"/>`;
    return s;
  }

  const markup = `
  <div class="s4-paper" data-layout-allow-overlap></div>
  <div class="s4-badge" data-layout-allow-overlap data-layout-allow-occlusion>STYLE 04 • KINETIC SKETCH + RIGGED MOTION</div>

  <!-- PART 1 (0 -> 13.5s): Rigged Hydraulic Press physically squashing <$200 phone + Slash >230M -->
  <div id="s4-part1" data-layout-allow-overlap style="position:absolute;inset:0;z-index:10;">
    <svg id="s4-sketch-svg1" viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-overflow>
      <!-- Top marker pill -->
      <rect x="86" y="48" width="640" height="72" rx="36" fill="#FFE548" stroke="#1A1816" stroke-width="5"/>
      <text x="406" y="95" text-anchor="middle" font-size="30" font-weight="900" fill="#1A1816">PHÂN KHÚC GIÁ RẺ &lt; $200 (&lt; 5TR)</text>

      <!-- Spinning Side Gears behind press -->
      <g transform="translate(205,430)"><g id="s4-gear-1">${gearSpokes(0, 0, 56)}</g></g>
      <g transform="translate(815,630)"><g id="s4-gear-2">${gearSpokes(0, 0, 48)}</g></g>

      <!-- Hydraulic Press Ink Frame -->
      <g id="s4-press-frame">
        <path d="M 220 210 L 800 210 L 800 845 L 725 845 L 725 280 L 295 280 L 295 845 L 220 845 Z" fill="#2A6B4E" stroke="#1A1816" stroke-width="6" stroke-linejoin="round"/>
        <rect x="176" y="842" width="668" height="58" rx="10" fill="#1A1816"/>
        <!-- Lower Anvil -->
        <rect x="330" y="756" width="360" height="86" rx="8" fill="#E7D8B1" stroke="#1A1816" stroke-width="6"/>
        <path d="M 350 756 L 390 806 M 430 756 L 470 806 M 510 756 L 550 806 M 590 756 L 630 806" stroke="#1A1816" stroke-width="8"/>
      </g>

      <!-- Sketched Budget Phone on Anvil (squashes physically on impact!) -->
      <g transform="translate(510,750)"><g id="s4-crush-phone">
        <rect x="-118" y="-110" width="236" height="106" rx="18" fill="#F06CA8" stroke="#1A1816" stroke-width="6"/>
        <rect x="-92" y="-92" width="184" height="68" rx="10" fill="#FFFDF7" stroke="#1A1816" stroke-width="4"/>
        <text x="0" y="-48" text-anchor="middle" font-size="28" font-weight="900" fill="#1A1816">&lt; $200</text>
        <path id="s4-crack" d="M -30 -92 L 4 -60 L -18 -24 M 28 -92 L 6 -58 L 36 -24" fill="none" stroke="#D9381E" stroke-width="5" stroke-linecap="round" stroke-dasharray="160" stroke-dashoffset="160"/>
      </g></g>

      <!-- Moving Hydraulic Piston Ram -->
      <g transform="translate(510,280)"><g id="s4-ram">
        <rect x="-56" y="0" width="112" height="230" fill="#D9C89E" stroke="#1A1816" stroke-width="6"/>
        <rect x="-175" y="210" width="350" height="72" rx="10" fill="#FFE548" stroke="#1A1816" stroke-width="6"/>
        <path d="M -145 210 L -105 282 M -70 210 L -30 282 M 5 210 L 45 282 M 80 210 L 120 282" stroke="#1A1816" stroke-width="9"/>
      </g></g>

      <!-- 6 Ink Impact Sparks bursting on crush -->
      <g transform="translate(510,700)"><g id="s4-sparks" opacity="0">
        <path d="M -135 -10 L -215 -42 M -145 16 L -225 32 M -120 -35 L -175 -85" stroke="#D9381E" stroke-width="7" stroke-linecap="round"/>
        <path d="M 135 -10 L 215 -42 M 145 16 L 225 32 M 120 -35 L 175 -85" stroke="#FFE548" stroke-width="7" stroke-linecap="round"/>
      </g></g>

      <!-- Right Side: Sketch Card + 5 Mini Phones Slashed + >230M Wiped Out -->
      <g transform="translate(990,210)">
        <rect x="0" y="0" width="830" height="690" rx="22" fill="#FFFDF7" stroke="#1A1816" stroke-width="6"/>
        <!-- 5 mini sketched phones -->
        <g id="s4-mini-phones">
          <rect x="85" y="75" width="110" height="175" rx="18" fill="#E7D8B1" stroke="#1A1816" stroke-width="5"/>
          <rect x="225" y="75" width="110" height="175" rx="18" fill="#E7D8B1" stroke="#1A1816" stroke-width="5"/>
          <rect x="365" y="75" width="110" height="175" rx="18" fill="#E7D8B1" stroke="#1A1816" stroke-width="5"/>
          <rect x="505" y="75" width="110" height="175" rx="18" fill="#E7D8B1" stroke="#1A1816" stroke-width="5"/>
          <rect x="645" y="75" width="110" height="175" rx="18" fill="#E7D8B1" stroke="#1A1816" stroke-width="5"/>
        </g>
        <!-- Red marker slash stroke -->
        <path id="s4-slash" d="M 55 215 L 780 95" fill="none" stroke="#D9381E" stroke-width="18" stroke-linecap="round" stroke-dasharray="800" stroke-dashoffset="800"/>

        <rect x="115" y="340" width="600" height="150" rx="16" fill="#FFE548" stroke="#1A1816" stroke-width="5"/>
        <text x="415" y="440" text-anchor="middle" font-size="94" font-weight="900" fill="#D9381E">&gt; 230 TRIỆU</text>
        <text x="415" y="560" text-anchor="middle" font-size="40" font-weight="900" fill="#1A1816">MÁY GIÁ RẺ NGUY CƠ XÓA SỔ</text>
        <text x="415" y="625" text-anchor="middle" font-family="JetBrains Mono" font-size="24" font-weight="800" fill="#52493D">COUNTERPOINT RESEARCH WARNING</text>
      </g>
    </svg>
  </div>

  <!-- PART 2 (13.5 -> 21.5s): RAM +70% Weight Drop + Selling at a Loss -->
  <div id="s4-part2" data-layout-allow-overlap style="position:absolute;inset:0;z-index:12;opacity:0;">
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion>
      <rect x="86" y="48" width="520" height="72" rx="36" fill="#1A1816"/>
      <text x="346" y="95" text-anchor="middle" font-size="30" font-weight="900" fill="#FFE548">BÀI TOÁN BÁN LÀ LỖ VỐN</text>

      <!-- Left: Cost Bar vs Price Ceiling + Dropping RAM Weight -->
      <line x1="160" y1="840" x2="900" y2="840" stroke="#1A1816" stroke-width="7" stroke-linecap="round"/>
      <line x1="160" y1="450" x2="900" y2="450" stroke="#D9381E" stroke-width="5" stroke-dasharray="16 12"/>
      <text x="200" y="425" font-size="26" font-weight="900" fill="#D9381E">TRẦN GIÁ BÁN &lt; 5 TRIỆU</text>

      <rect x="260" y="540" width="210" height="300" rx="12" fill="#2A6B4E" stroke="#1A1816" stroke-width="6"/>
      <text x="365" y="705" text-anchor="middle" font-size="32" font-weight="900" fill="#FFFFFF">GIÁ VỐN</text>

      <g transform="translate(560,840)"><g id="s4-ram-bar">
        <rect x="0" y="-510" width="230" height="510" rx="12" fill="#D9381E" stroke="#1A1816" stroke-width="6"/>
        <text x="115" y="-250" text-anchor="middle" font-size="44" font-weight="900" fill="#FFFFFF">+70%</text>
        <text x="115" y="-195" text-anchor="middle" font-size="28" font-weight="800" fill="#FFE548">CHI PHÍ RAM</text>
      </g></g>

      <g transform="translate(675,250)"><g id="s4-ram-weight">
        <rect x="-165" y="-65" width="330" height="120" rx="14" fill="#1A1816" stroke="#FFE548" stroke-width="5"/>
        <text x="0" y="8" text-anchor="middle" font-size="42" font-weight="900" fill="#FFE548">RAM +70% ↓</text>
      </g></g>

      <!-- Right: Tumbled Coins + Red Loss Stamp -->
      <g transform="translate(1050,240)">
        <rect x="0" y="0" width="760" height="590" rx="22" fill="#FFFDF7" stroke="#1A1816" stroke-width="6"/>
        <text x="380" y="130" text-anchor="middle" font-size="48" font-weight="900" fill="#1A1816">CÁC HÃNG MÁY GIÁ RẺ</text>
        <g id="s4-loss-stamp">
          <rect x="110" y="210" width="540" height="145" rx="18" fill="#D9381E" stroke="#1A1816" stroke-width="6"/>
          <text x="380" y="302" text-anchor="middle" font-size="56" font-weight="900" fill="#FFFFFF">BÁN LÀ LỖ VỐN</text>
        </g>
        <g transform="translate(380,475)"><g id="s4-coins-drop">
          <circle cx="-180" cy="0" r="34" fill="#FFE548" stroke="#1A1816" stroke-width="5"/><text x="-180" y="12" text-anchor="middle" font-size="32" font-weight="900">$</text>
          <circle cx="-60" cy="14" r="34" fill="#FFE548" stroke="#1A1816" stroke-width="5"/><text x="-60" y="26" text-anchor="middle" font-size="32" font-weight="900">$</text>
          <circle cx="60" cy="-6" r="34" fill="#FFE548" stroke="#1A1816" stroke-width="5"/><text x="60" y="6" text-anchor="middle" font-size="32" font-weight="900">$</text>
          <circle cx="180" cy="18" r="34" fill="#FFE548" stroke="#1A1816" stroke-width="5"/><text x="180" y="30" text-anchor="middle" font-size="32" font-weight="900">$</text>
        </g></g>
      </g>
    </svg>
  </div>

  <!-- PART 3 (21.5 -> 29.0s): Rigged Pressure Gauge Redline + Apple & Samsung -3% -> -4% -->
  <div id="s4-part3" data-layout-allow-overlap style="position:absolute;inset:0;z-index:14;opacity:0;">
    <svg viewBox="0 0 1920 1080" width="1920" height="1080" data-layout-allow-overlap data-layout-allow-occlusion>
      <!-- Left: Rigged Sketch Pressure Gauge -->
      <g transform="translate(500,520)"><g id="s4-gauge-dial">
        <circle r="310" fill="#FFE548" stroke="#1A1816" stroke-width="8"/>
        <circle r="260" fill="#FFFDF7" stroke="#1A1816" stroke-width="6"/>
        <!-- Gauge color arcs (Green -> Amber -> Red) -->
        <path d="M -180 110 A 210 210 0 0 1 -65 -198" fill="none" stroke="#2A6B4E" stroke-width="34" stroke-linecap="butt"/>
        <path d="M -55 -202 A 210 210 0 0 1 115 -175" fill="none" stroke="#F59E0B" stroke-width="34" stroke-linecap="butt"/>
        <path d="M 122 -168 A 210 210 0 0 1 182 110" fill="none" stroke="#D9381E" stroke-width="38" stroke-linecap="butt"/>
        <!-- Ticks -->
        <line x1="-185" y1="115" x2="-145" y2="90" stroke="#1A1816" stroke-width="6"/>
        <line x1="0" y1="-215" x2="0" y2="-172" stroke="#1A1816" stroke-width="6"/>
        <line x1="185" y1="115" x2="145" y2="90" stroke="#1A1816" stroke-width="6"/>
        <!-- Rigged Steam Puffs shooting from valves -->
        <g id="s4-steam-1" opacity="0">
          <path d="M 275 -210 Q 325 -260 365 -225 Q 405 -255 415 -205 Q 375 -165 320 -180 Z" fill="#EFE4C8" stroke="#1A1816" stroke-width="5"/>
        </g>
        <g id="s4-steam-2" opacity="0">
          <path d="M -275 180 Q -345 160 -365 210 Q -400 240 -350 275 Q -295 265 -265 215 Z" fill="#EFE4C8" stroke="#1A1816" stroke-width="5"/>
        </g>
      </g></g>

      <!-- Needle drawn directly at SVG (500, 520) so svgOrigin: '500 520' pins pivot strictly centered! -->
      <g id="s4-needle">
        <polygon points="486,544 500,302 514,544" fill="#D9381E" stroke="#1A1816" stroke-width="5" stroke-linejoin="round"/>
        <circle cx="500" cy="520" r="26" fill="#1A1816"/>
        <circle cx="500" cy="520" r="10" fill="#FFE548"/>
      </g>

      <rect x="200" y="885" width="600" height="78" rx="39" fill="#D9381E" stroke="#1A1816" stroke-width="6"/>
      <text x="500" y="936" text-anchor="middle" font-size="34" font-weight="900" fill="#FFFFFF">CHẠM NGƯỠNG CHỊU ĐỰNG</text>

      <!-- Right Side: Sketch Stat Cards -->
      <g transform="translate(980,220)"><g id="s4-p3-card1">
        <rect x="0" y="0" width="840" height="270" rx="22" fill="#F06CA8" stroke="#1A1816" stroke-width="6"/>
        <text x="420" y="92" text-anchor="middle" font-size="34" font-weight="900" fill="#1A1816">APPLE &amp; SAMSUNG</text>
        <text x="420" y="206" text-anchor="middle" font-size="98" font-weight="900" fill="#1A1816">-3% → -4%</text>
      </g></g>

      <g transform="translate(980,550)"><g id="s4-p3-card2">
        <rect x="0" y="0" width="840" height="250" rx="22" fill="#FFE548" stroke="#1A1816" stroke-width="6"/>
        <text x="420" y="108" text-anchor="middle" font-size="60" font-weight="900" fill="#1A1816">DỰ BÁO NĂM 2027</text>
        <text x="420" y="184" text-anchor="middle" font-size="34" font-weight="800" fill="#7C1D0C">SẢN LƯỢNG TIẾP TỤC SUY GIẢM</text>
      </g></g>
    </svg>
  </div>
  `;

  const script = `
  // Stepped organic line-boil wiggle (no Math.random — deterministic stepped rotation)
  tl.to(q('#s4-sketch-svg1'), { rotation: 0.25, duration: 0.22, ease: 'steps(1)', yoyo: true, repeat: 54 }, 0);

  // PART 1: Rigged Hydraulic Press (0 -> 13.5s)
  tl.to(q('#s4-gear-1'), { rotation: 720, duration: 13.0, ease: 'none' }, 0.2);
  tl.to(q('#s4-gear-2'), { rotation: -720, duration: 13.0, ease: 'none' }, 0.2);

  // Press #1 at 4.0 -> 5.6s
  tl.to(q('#s4-ram'), { y: 158, duration: 0.45, ease: 'power3.in' }, 3.9);
  tl.to(q('#s4-crush-phone'), { scaleY: 0.36, scaleX: 1.22, duration: 0.25, ease: 'power2.out' }, 4.32);
  tl.to(q('#s4-crack'), { strokeDashoffset: 0, duration: 0.2, ease: 'none' }, 4.35);
  tl.fromTo(q('#s4-sparks'), { scale: 0.4, opacity: 1 }, { scale: 1.25, opacity: 0, duration: 0.45, ease: 'power2.out' }, 4.35);
  tl.to(q('#s4-part1'), { y: 7, duration: 0.05, yoyo: true, repeat: 5 }, 4.35);
  tl.to(q('#s4-ram'), { y: 40, duration: 0.85, ease: 'power2.out' }, 4.85);

  // Press #2 at 8.1s
  tl.to(q('#s4-ram'), { y: 168, duration: 0.35, ease: 'power4.in' }, 8.0);
  tl.to(q('#s4-crush-phone'), { scaleY: 0.28, scaleX: 1.28, duration: 0.2 }, 8.32);
  tl.fromTo(q('#s4-sparks'), { scale: 0.5, opacity: 1 }, { scale: 1.35, opacity: 0, duration: 0.45 }, 8.35);
  tl.to(q('#s4-part1'), { y: 8, duration: 0.05, yoyo: true, repeat: 5 }, 8.35);

  // Slash 5 mini phones
  tl.to(q('#s4-slash'), { strokeDashoffset: 0, duration: 0.75, ease: 'power3.out' }, 6.6);

  // PART 1 -> PART 2 (13.5 -> 21.5s)
  tl.to(q('#s4-part1'), { opacity: 0, x: -90, duration: 0.4, ease: 'power2.in' }, 13.2);
  tl.fromTo(q('#s4-part2'), { opacity: 0, x: 90 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 13.4);
  tl.fromTo(q('#s4-ram-weight'), { y: -320, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: 'bounce.out' }, 14.3);
  tl.fromTo(q('#s4-ram-bar'), { scaleY: 0.35 }, { scaleY: 1, duration: 0.55, ease: 'back.out(1.4)' }, 14.6);
  tl.fromTo(q('#s4-loss-stamp'), { scale: 1.8, rotation: 8, opacity: 0 }, { scale: 1, rotation: -3, opacity: 1, duration: 0.35, ease: 'power4.out' }, 15.6);
  tl.fromTo(q('#s4-coins-drop'), { y: -90, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, ease: 'bounce.out' }, 15.9);

  // PART 2 -> PART 3 (21.5 -> 29.0s): Rigged Gauge Needle + Steam
  tl.to(q('#s4-part2'), { opacity: 0, x: -90, duration: 0.4, ease: 'power2.in' }, 21.2);
  tl.fromTo(q('#s4-part3'), { opacity: 0, x: 90 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power2.out' }, 21.4);
  tl.fromTo(q('#s4-needle'), { rotation: -118, svgOrigin: '500 520' }, { rotation: 112, svgOrigin: '500 520', duration: 2.2, ease: 'power2.inOut' }, 21.7);
  tl.to(q('#s4-needle'), { rotation: 103, svgOrigin: '500 520', duration: 0.14, yoyo: true, repeat: 28, ease: 'sine.inOut' }, 24.0);
  tl.to(q('#s4-gauge-dial'), { x: 4, duration: 0.08, yoyo: true, repeat: 40 }, 24.8);
  tl.fromTo(q('#s4-steam-1'), { scale: 0.4, x: -20, y: 20, opacity: 0 }, { scale: 1.15, x: 35, y: -35, opacity: 1, duration: 0.9, repeat: 3, yoyo: true }, 24.4);
  tl.fromTo(q('#s4-steam-2'), { scale: 0.4, x: 20, y: -15, opacity: 0 }, { scale: 1.15, x: -35, y: 25, opacity: 1, duration: 0.9, repeat: 3, yoyo: true }, 24.9);
  tl.fromTo(q('#s4-p3-card1'), { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.4)' }, 22.1);
  tl.fromTo(q('#s4-p3-card2'), { x: 60, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: 'back.out(1.4)' }, 25.0);
  tl.set(rootEl, { opacity: 1 }, ${dur});
  `;

  return wrapSubComp({ compId: SLOTS[3].id, title: SLOTS[3].name, styles, markup, script });
}

// Generate all 4 sub-compositions
fs.writeFileSync(path.join(COMP_DIR, "style-01-collage.html"), buildStyle01(), "utf8");
fs.writeFileSync(path.join(COMP_DIR, "style-02-blueprint.html"), buildStyle02(), "utf8");
fs.writeFileSync(path.join(COMP_DIR, "style-03-3d-matte.html"), buildStyle03(), "utf8");
fs.writeFileSync(path.join(COMP_DIR, "style-04-sketch-rigged.html"), buildStyle04(), "utf8");

// Greedy track packer for SFX (tracks 2, 3, 4)
rawSfx.sort((a, b) => a.start - b.start);
const trackEnds = [0, 0, 0];
const packedSfx = rawSfx.map((item, idx) => {
  let tr = 0;
  for (let i = 0; i < trackEnds.length; i++) {
    if (trackEnds[i] <= item.start + 0.005) { tr = i; break; }
    if (i === trackEnds.length - 1) tr = i;
  }
  trackEnds[tr] = item.end + 0.01;
  return { ...item, id: `sfx-${String(idx + 1).padStart(3, "0")}`, track: tr + 2 };
});

const slotHtml = SLOTS.map((s) =>
  `  <div id="slot-${s.id}" class="clip" data-Common-Name="${s.name}" data-composition-id="${s.id}" data-composition-src="${s.file}" data-start="${s.start.toFixed(2)}" data-duration="${s.dur.toFixed(2)}" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>`
).join("\n");

const voiceHtml = SLOTS.map((s, idx) =>
  `  <audio id="voice-s${idx + 1}" class="clip" src="${s.voice}" data-Common-Name="Voice ${s.name}" data-start="${s.start.toFixed(2)}" data-duration="${s.dur.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>`
).join("\n");

const sfxHtml = packedSfx.map((s) =>
  `  <audio id="${s.id}" class="clip" src="${s.src}" data-Common-Name="${s.name}" data-start="${s.start.toFixed(3)}" data-duration="${s.dur.toFixed(3)}" data-track-index="${s.track}" data-volume="${s.vol}"></audio>`
).join("\n");

const indexHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=${WIDTH}, height=${HEIGHT}" />
<title>Demo 4 Phong Cách Motion (~30s/phong cách)</title>
<style>
${fontCss("assets/")}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #111; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #111; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: ${WIDTH}px; height: ${HEIGHT}px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="${DURATION}">
${slotHtml}
${voiceHtml}
${sfxHtml}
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
console.log(JSON.stringify({ status: "ok", duration: DURATION, slots: SLOTS.length, sfxCount: packedSfx.length }, null, 2));

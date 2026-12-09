import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const work = 'f:/App nha lam/motion-video-demo/videos/ban-nang-ha';
const compDir = join(work, 'compositions');
mkdirSync(compDir, { recursive: true });

// Embed @font-face directly into every sub-comp <template><style> so fonts work identically
// in HyperFrames Studio Preview, hyperframes check, AND export_premiere_alpha.mjs
const fontsCssRaw = readFileSync(join(work, 'assets/fonts/fonts-subcomp.css'), 'utf8');
const FONTS_CSS = fontsCssRaw.replace(/url\('\.\//g, "url('../assets/fonts/");

const COMMON_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg_cream: #EFE9D9;
    --ink: #0F0F0F;
    --accent_green: #136636;
    --accent_emerald: #1F8A4C;
    --accent_pink: #F06CA8;
    --accent_orange: #E85A1F;
    --accent_yellow: #F5C518;
    --xray_bg: #071426;
    --xray_cyan: #38BDF8;
  }
  #root {
    position: absolute;
    inset: 0;
    width: 1920px;
    height: 1080px;
    overflow: hidden;
    font-family: "Be Vietnam Pro", sans-serif;
    color: #0F0F0F;
    background: transparent;
  }
  .ground-cream {
    position: absolute;
    inset: 0;
    background: var(--bg_cream);
    background-image:
      linear-gradient(to right, rgba(15, 15, 15, 0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15, 15, 15, 0.055) 1px, transparent 1px);
    background-size: 64px 64px;
    z-index: 0;
  }
  .ground-green {
    position: absolute;
    inset: 0;
    background: var(--accent_green);
    background-image:
      linear-gradient(to right, rgba(239, 233, 217, 0.075) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239, 233, 217, 0.075) 1px, transparent 1px);
    background-size: 64px 64px;
    z-index: 0;
  }
  .cm-stage { position: absolute; inset: 0; z-index: 2; }
  .rail-right {
    position: absolute; top: 56px; right: 48px; width: 430px;
    display: flex; flex-direction: column; gap: 16px;
  }
  .rail-left {
    position: absolute; top: 56px; left: 52px; width: 430px;
    display: flex; flex-direction: column; gap: 16px;
  }
  .tl-corner {
    position: absolute; top: 56px; left: 56px;
    display: flex; flex-direction: column; gap: 12px; align-items: flex-start;
  }
  .tr-corner {
    position: absolute; top: 56px; right: 56px;
    display: flex; flex-direction: column; gap: 12px; align-items: flex-end;
  }
  .bl-corner {
    position: absolute; bottom: 58px; left: 56px;
    display: flex; flex-direction: column; gap: 12px; align-items: flex-start;
  }
  .cm-card {
    background: #FFFFFF; color: #0F0F0F;
    border: 4.5px solid #0F0F0F; border-radius: 18px;
    box-shadow: 6px 6px 0 #0F0F0F; padding: 18px 22px;
    display: flex; flex-direction: column; gap: 8px;
  }
  .cm-card-cream {
    background: #EFE9D9; color: #0F0F0F;
    border: 4.5px solid #0F0F0F; border-radius: 18px;
    box-shadow: 6px 6px 0 #0F0F0F; padding: 18px 22px;
    display: flex; flex-direction: column; gap: 8px;
  }
  .cm-card-yellow {
    background: #F5C518; color: #0F0F0F;
    border: 4.5px solid #0F0F0F; border-radius: 18px;
    box-shadow: 6px 6px 0 #0F0F0F; padding: 18px 22px;
    display: flex; flex-direction: column; gap: 8px;
  }
  .cm-card-pink {
    background: #F06CA8; color: #0F0F0F;
    border: 4.5px solid #0F0F0F; border-radius: 18px;
    box-shadow: 6px 6px 0 #0F0F0F; padding: 18px 22px;
    display: flex; flex-direction: column; gap: 8px;
  }
  .cm-card-green {
    background: #136636; color: #EFE9D9;
    border: 4.5px solid #0F0F0F; border-radius: 18px;
    box-shadow: 6px 6px 0 #0F0F0F; padding: 18px 22px;
    display: flex; flex-direction: column; gap: 8px;
  }
  .cm-featured {
    border: 5px solid #0F0F0F; border-radius: 20px;
    box-shadow: 9px 9px 0 #E85A1F, 9px 9px 0 3px #0F0F0F;
  }
  .cm-pill {
    display: inline-flex; align-items: center; gap: 11px; align-self: flex-start;
    background: #F5C518; color: #0F0F0F;
    border: 4px solid #0F0F0F; border-radius: 999px; box-shadow: 5px 5px 0 #0F0F0F;
    font-family: "Be Vietnam Pro", sans-serif; font-size: 24px; font-weight: 900;
    line-height: 1.16; letter-spacing: -0.01em; text-transform: uppercase;
    padding: 12px 24px; white-space: nowrap;
  }
  .cm-pill-white { background: #FFFFFF; color: #0F0F0F; }
  .cm-pill-cream { background: #EFE9D9; color: #0F0F0F; }
  .cm-pill-dark { background: #0F0F0F; color: #EFE9D9; }
  .cm-pill-green { background: #136636; color: #EFE9D9; }
  .cm-pill-emerald { background: #1F8A4C; color: #FFFFFF; }
  .cm-pill-pink { background: #F06CA8; color: #0F0F0F; }
  .cm-mono {
    font-family: "JetBrains Mono", monospace; font-size: 16px; font-weight: 800;
    letter-spacing: 0.05em; text-transform: uppercase; line-height: 1.25;
  }
  .cm-head {
    font-family: "Be Vietnam Pro", sans-serif; font-weight: 900;
    text-transform: uppercase; line-height: 1.16; letter-spacing: -0.02em;
  }
  .cm-sub {
    font-family: "Be Vietnam Pro", sans-serif; font-weight: 700;
    font-size: 21px; line-height: 1.28;
  }
`;

// Crisp inline SVG icons (0 emoji anywhere!)
const SVG_PISTON = `<svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect x="10" y="3" width="8" height="10" rx="2" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.5"/><rect x="7" y="13" width="14" height="10" rx="3" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/><path d="M14 23V26M9 26H19" stroke="#0F0F0F" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const SVG_TAG = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M4 13V4H13L22 13L13 22L4 13Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><circle cx="9.5" cy="9.5" r="2" fill="#0F0F0F"/></svg>`;
const SVG_STAND = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M13 4V22M8 9L13 4L18 9M8 17L13 22L18 17" stroke="#0F0F0F" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_RULER_ICON = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="7" y="3" width="12" height="20" rx="3" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><path d="M7 9H13M7 13H11M7 17H13" stroke="#0F0F0F" stroke-width="2.3" stroke-linecap="round"/></svg>`;
const SVG_COFFEE = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M5 10H18V17C18 19.8 15.8 22 13 22H10C7.2 22 5 19.8 5 17V10Z" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><path d="M18 12H20.5C21.9 12 23 13.1 23 14.5C23 15.9 21.9 17 20.5 17H18" stroke="#0F0F0F" stroke-width="2.5"/><path d="M9 4V7M13 3V7" stroke="#0F0F0F" stroke-width="2.3" stroke-linecap="round"/></svg>`;
const SVG_PLUG_OFF = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M9 5V10M17 5V10M6 10H20V14C20 17.5 17 20 13 20C9 20 6 17.5 6 14V10Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5"/><path d="M4 22L22 4" stroke="#E85A1F" stroke-width="3" stroke-linecap="round"/></svg>`;
const SVG_WOOD = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="3" y="7" width="20" height="12" rx="3" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5"/><path d="M6 11C9 10 12 12 16 11C18 10.5 19 11 20 11" stroke="#0F0F0F" stroke-width="2" stroke-linecap="round"/><path d="M6 15C10 16 14 14 20 15" stroke="#0F0F0F" stroke-width="2" stroke-linecap="round"/></svg>`;
const SVG_CALIPER = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M4 8H22M4 18H22M13 4V22M9 11L13 8L17 11M9 15L13 18L17 15" stroke="#0F0F0F" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_CUP = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M6 7H20L18.5 22H7.5L6 7Z" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 3L14.5 7" stroke="#0F0F0F" stroke-width="2.3" stroke-linecap="round"/></svg>`;
const SVG_TILT = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M4 16L20 7L22 10L6 19L4 16Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M13 15V23M8 23H18" stroke="#0F0F0F" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const SVG_SHIELD = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><path d="M13 3L22 6.5V13C22 18.2 18 21.8 13 23.5C8 21.8 4 18.2 4 13V6.5L13 3Z" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M9 13L12 16L17.5 10.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_WHEEL = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><circle cx="13" cy="14" r="7" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><circle cx="13" cy="14" r="2.5" fill="#0F0F0F"/><path d="M13 4V7" stroke="#0F0F0F" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const SVG_SOFA = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="4" y="10" width="18" height="8" rx="3" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5"/><path d="M6 18V22M20 18V22" stroke="#0F0F0F" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const SVG_LAPTOP = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="5" y="5" width="16" height="11" rx="2" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><path d="M2 19H24" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/></svg>`;
const SVG_NEWS = `<svg width="26" height="26" viewBox="0 0 26 26" fill="none"><rect x="4" y="4" width="18" height="18" rx="3" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><path d="M8 9H18M8 13H18M8 17H14" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`;
const SVG_CHECK = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.5"/><path d="M7.5 12.5L10.8 15.5L16.5 9.5" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

function wrapScene(id, extraCss, bodyHtml, scriptJs) {
  return `<!doctype html>
<html lang="vi">
  <head><meta charset="UTF-8" /></head>
  <body>
    <template>
      <style>
${FONTS_CSS}
${COMMON_CSS}
${extraCss}
      </style>
      <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">
        <span aria-hidden="true" style="position:absolute;top:0;left:0;font-family:'JetBrains Mono',monospace;font-weight:800;font-size:1px;opacity:0;pointer-events:none;">0</span>
${bodyHtml}
      </div>
      <script>
        window.__timelines = window.__timelines || {};
        const tl = gsap.timeline({ paused: true });
${scriptJs}
        window.__timelines["${id}"] = tl;
      </script>
    </template>
  </body>
</html>
`;
}

const scenes = [];

// ── S01: 12.6 - 18.4 (dur 5.8) · Tier 1 · A-Roll Rail-Right
scenes.push({
  id: 'scene-01', start: 12.6, dur: 5.8, label: 'S01 Intro Brand & Hook',
  html: wrapScene('scene-01', `
    .brand-title { font-size: 38px; color: #0F0F0F; line-height: 1.15; font-weight: 900; text-transform: uppercase; }
  `, `
    <div class="cm-stage">
      <div class="rail-right">
        <div id="s01_c1" class="cm-card-yellow cm-featured">
          <div style="display:flex;align-items:center;gap:10px;">
            ${SVG_PISTON}
            <span class="cm-mono" style="color:#0F0F0F;">THƯƠNG HIỆU</span>
          </div>
          <div class="brand-title">THE MANSON<br/>STANDGO</div>
        </div>
        <div id="s01_c2" class="cm-card">
          <span class="cm-mono" style="color:#136636;">CƠ CHẾ HOẠT ĐỘNG</span>
          <div style="font-size:26px;font-weight:900;line-height:1.18;color:#0F0F0F;">NÂNG HẠ KHÍ NÉN</div>
          <div class="cm-sub" style="color:#24221E;">Chạy bằng cơ • Không cắm điện</div>
        </div>
      </div>
    </div>
  `, `
    gsap.set(["#s01_c1", "#s01_c2"], { autoAlpha: 0, x: 48, scale: 0.94 });
    tl.to("#s01_c1", { autoAlpha: 1, x: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 0.20)
      .to("#s01_c2", { autoAlpha: 1, x: 0, scale: 1, duration: 0.45, ease: "back.out(1.5)" }, 1.40)
      .to("#s01_c1", { y: -5, duration: 1.4, yoyo: true, repeat: 2, ease: "sine.inOut" }, 2.00);
  `)
});

// ── S02: 18.8 - 31.6 (dur 12.8) · Tier 2 · Full Motion #5/#43
scenes.push({
  id: 'scene-02', start: 18.8, dur: 12.8, label: 'S02 So Sánh Giá Full Motion',
  html: wrapScene('scene-02', `
    .s02-stage { position: absolute; inset: 48px 72px; }
    .s02-hdr { position: absolute; top: 0; left: 0; right: 0; display: flex; justify-content: center; }
    .s02-beam-svg { position: absolute; left: 0; top: 100px; width: 1776px; height: 840px; pointer-events: none; }
    .s02-left-box {
      position: absolute; left: 120px; top: 155px; width: 580px; height: 565px;
      display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
    }
    .s02-right-box {
      position: absolute; right: 120px; top: 155px; width: 580px; height: 565px;
      display: flex; flex-direction: column; align-items: center; justify-content: flex-end;
    }
    .s02-illo { max-height: 410px; max-width: 100%; object-fit: contain; display: block; }
    .s02-badge {
      position: absolute; bottom: 0; padding: 14px 28px; border: 4.5px solid #0F0F0F;
      border-radius: 18px; box-shadow: 6px 6px 0 #0F0F0F; text-align: center;
    }
    .s02-name { font-size: 24px; font-weight: 900; text-transform: uppercase; line-height: 1.15; }
    .s02-price { font-size: 38px; font-weight: 900; line-height: 1.12; margin-top: 4px; }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="s02-stage">
        <div class="s02-hdr">
          <div id="s02_hdr" class="cm-pill cm-pill-dark">GIÁ BÀN NÂNG HẠ</div>
        </div>

        <svg class="s02-beam-svg" viewBox="0 0 1776 840" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
          <!-- Fulcrum base -->
          <path d="M888 670L800 810H976L888 670Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6" stroke-linejoin="round"/>
          <rect x="740" y="810" width="296" height="24" rx="10" fill="#0F0F0F"/>
          <!-- Pivoting lever arm around (888, 670) -->
          <g id="s02_lever">
            <rect x="210" y="648" width="1356" height="28" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="5.5"/>
            <rect x="220" y="620" width="380" height="28" rx="10" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4.5"/>
            <rect x="1176" y="620" width="380" height="28" rx="10" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4.5"/>
          </g>
          <circle cx="888" cy="662" r="24" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="5.5"/>
          <circle cx="888" cy="662" r="9" fill="#0F0F0F"/>
        </svg>

        <div id="s02_left" class="s02-left-box" data-layout-allow-overlap data-layout-allow-occlusion>
          <img class="s02-illo" src="../assets/illustrations/electric_desk_heavy.png" alt="Bàn điện nặng" />
        </div>

        <div id="s02_right" class="s02-right-box" data-layout-allow-overlap data-layout-allow-occlusion>
          <img id="s02_hero_img" class="s02-illo" src="../assets/illustrations/standgo_hero.png" alt="StandGo khí nén" />
        </div>

        <div id="s02_badge_l" class="s02-badge" style="left:160px;background:#EFE9D9;color:#0F0F0F;">
          <div class="s02-name" style="color:#B83B0B;">BÀN ĐIỆN</div>
          <div class="s02-price" data-var-text="s02_electric_price">2,5 – 4 TRIỆU</div>
        </div>
        <div id="s02_badge_r" class="s02-badge cm-featured" style="right:160px;background:#F5C518;color:#0F0F0F;">
          <div class="s02-name" style="color:#136636;">STANDGO</div>
          <div class="s02-price" data-var-text="s02_standgo_price">&gt;1 TRIỆU</div>
        </div>
      </div>
    </div>
  `, `
    gsap.set("#s02_hdr", { autoAlpha: 0, y: -24 });
    gsap.set(["#s02_left", "#s02_right"], { autoAlpha: 0, y: 40 });
    gsap.set(["#s02_badge_l", "#s02_badge_r"], { autoAlpha: 0, scale: 0.8 });
    gsap.set("#s02_lever", { rotation: 0, svgOrigin: "888 662" });

    tl.to("#s02_hdr", { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(1.4)" }, 0.15)
      .to("#s02_left", { autoAlpha: 1, y: 0, duration: 0.38, ease: "power3.out" }, 0.70)
      .to("#s02_lever", { rotation: -4.2, duration: 0.55, ease: "back.out(1.8)", svgOrigin: "888 662" }, 1.10)
      .to("#s02_left", { y: 24, duration: 0.55, ease: "back.out(1.8)" }, 1.10)
      .to("#s02_badge_l", { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 5.80)
      .to("#s02_right", { autoAlpha: 1, y: -12, duration: 0.38, ease: "back.out(1.6)" }, 8.80)
      .to("#s02_lever", { rotation: 1.5, duration: 0.6, ease: "elastic.out(1, 0.6)", svgOrigin: "888 662" }, 9.20)
      .to("#s02_left", { y: -8, duration: 0.6, ease: "elastic.out(1, 0.6)" }, 9.20)
      .to("#s02_right", { y: 10, duration: 0.6, ease: "elastic.out(1, 0.6)" }, 9.20)
      .to("#s02_badge_r", { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.8)" }, 9.45)
      .to("#s02_hero_img", { y: -8, duration: 1.1, yoyo: true, repeat: 2, ease: "sine.inOut" }, 9.90);
  `)
});

// ── S03: 32.2 - 48.8 (dur 16.6) · Tier 1 · A-Roll Top-Right Rail
scenes.push({
  id: 'scene-03', start: 32.2, dur: 16.6, label: 'S03 Shopee 12.12 Voucher',
  html: wrapScene('scene-03', `
    .s03-vch { font-size: 32px; font-weight: 900; line-height: 1.16; color: #0F0F0F; }
  `, `
    <div class="cm-stage">
      <div class="rail-right">
        <div id="s03_c1" class="cm-card cm-featured" style="background:#FFFFFF;">
          <div style="display:flex;align-items:center;gap:10px;">
            ${SVG_TAG}
            <span class="cm-mono" style="color:#B83B0B;">CHIẾN DỊCH 12.12</span>
          </div>
          <div class="s03-vch" data-var-text="s03_promo_label">YOUTUBE SHOPPING × SHOPEE</div>
        </div>
        <div id="s03_c2" class="cm-card-yellow">
          <div style="display:flex;align-items:center;gap:10px;">
            ${SVG_CHECK}
            <div style="font-size:24px;font-weight:900;color:#0F0F0F;">VOUCHER ĐỘC QUYỀN</div>
          </div>
          <div class="cm-sub" style="color:#0F0F0F;">Gắn sẵn tại giỏ hàng góc trái màn hình</div>
        </div>
      </div>
    </div>
  `, `
    gsap.set(["#s03_c1", "#s03_c2"], { autoAlpha: 0, x: 48 });
    tl.to("#s03_c1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.30)
      .to("#s03_c2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 6.80)
      .to("#s03_c2", { y: -4, duration: 1.5, yoyo: true, repeat: 4, ease: "sine.inOut" }, 7.50);
  `)
});

// ── S04: 66.3 - 73.5 (dur 7.2) · Tier 1 · B-Roll Pill
scenes.push({
  id: 'scene-04', start: 66.3, dur: 7.2, label: 'S04 Đứng Làm Việc Đổi Tư Thế',
  html: wrapScene('scene-04', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s04_p1" class="cm-pill">${SVG_STAND}<span>ĐỨNG LÀM VIỆC • ĐỔI TƯ THẾ</span></div>
    </div></div>
  `, `
    gsap.set("#s04_p1", { autoAlpha: 0, x: -36 });
    tl.to("#s04_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
  `)
});

// ── S05: 86.3 - 95.2 (dur 8.9) · Tier 1 · B-Roll + M#26 Calibrated Height Ruler
scenes.push({
  id: 'scene-05', start: 86.3, dur: 8.9, label: 'S05 Chiều Cao Tối Đa 103cm (M#26)',
  html: wrapScene('scene-05', `
    .m26-wrap {
      position: absolute; right: 56px; top: 150px;
      display: flex; flex-direction: column; align-items: flex-end; gap: 16px;
    }
  `, `
    <div class="cm-stage">
      <div class="tr-corner">
        <div id="s05_p1" class="cm-pill">${SVG_RULER_ICON}<span data-var-text="s05_max_height">TỐI ĐA 103 CM</span></div>
      </div>
      <div id="s05_ruler" class="m26-wrap">
        <svg width="172" height="720" viewBox="0 0 172 720" fill="none">
          <rect x="64" y="20" width="94" height="680" rx="20" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="64" y="20" width="94" height="680" rx="20" fill="none" stroke="#0F0F0F" stroke-width="5"/>
          <!-- Scale ticks -->
          <path d="M64 110H104M64 210H92M64 310H104M64 410H92M64 510H104M64 610H104" stroke="#0F0F0F" stroke-width="4" stroke-linecap="round"/>
          <text x="112" y="117" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#0F0F0F">103</text>
          <text x="112" y="317" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#0F0F0F">85</text>
          <text x="112" y="617" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#0F0F0F">67,5</text>
          <!-- Active green track bar -->
          <rect id="m26_bar" x="78" y="108" width="14" height="504" rx="7" fill="#1F8A4C"/>
          <!-- Moving indicator arrow from bottom 612 to top 108 -->
          <g id="m26_knob">
            <rect x="6" y="582" width="76" height="56" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
            <path d="M58 610H72L64 602M72 610L64 618" stroke="#0F0F0F" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="34" y="617" text-anchor="middle" font-family="JetBrains Mono" font-size="17" font-weight="800" fill="#0F0F0F">CM</text>
          </g>
        </svg>
      </div>
    </div>
  `, `
    gsap.set(["#s05_p1", "#s05_ruler"], { autoAlpha: 0, x: 40 });
    gsap.set("#m26_knob", { y: 0 });
    gsap.set("#m26_bar", { scaleY: 0.12, transformOrigin: "bottom center" });
    tl.to("#s05_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s05_ruler", { autoAlpha: 1, x: 0, duration: 0.5, ease: "power3.out" }, 0.40)
      .to("#m26_knob", { y: -500, duration: 3.4, ease: "power2.inOut" }, 1.20)
      .to("#m26_bar", { scaleY: 1, duration: 3.4, ease: "power2.inOut" }, 1.20);
  `)
});

// ── S06: 109.3 - 116.2 (dur 6.9) · Tier 1 · B-Roll Pill
scenes.push({
  id: 'scene-06', start: 109.3, dur: 6.9, label: 'S06 Ban Công Pha Cà Phê',
  html: wrapScene('scene-06', ``, `
    <div class="cm-stage"><div class="bl-corner">
      <div id="s06_p1" class="cm-pill cm-pill-cream">${SVG_COFFEE}<span>BAN CÔNG CHILL • PHA CÀ PHÊ</span></div>
    </div></div>
  `, `
    gsap.set("#s06_p1", { autoAlpha: 0, y: 28 });
    tl.to("#s06_p1", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
  `)
});

// ── S07: 135.1 - 146.5 (dur 11.4) · Tier 1 · B-Roll Pill (67,5cm)
scenes.push({
  id: 'scene-07', start: 135.1, dur: 11.4, label: 'S07 Hạ Thấp 67,5cm Học Tập',
  html: wrapScene('scene-07', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s07_p1" class="cm-pill">${SVG_RULER_ICON}<span data-var-text="s07_min_height">HẠ THẤP 67,5 CM</span></div>
      <div id="s07_p2" class="cm-pill cm-pill-white"><span>HỌC TẬP &amp; LÀM VIỆC</span></div>
    </div></div>
  `, `
    gsap.set(["#s07_p1", "#s07_p2"], { autoAlpha: 0, x: -36 });
    tl.to("#s07_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s07_p2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 4.60);
  `)
});

// ── S08: 159.5 - 169.0 (dur 9.5) · Tier 1 · A-Roll -> Ext LED Handoff
scenes.push({
  id: 'scene-08', start: 159.5, dur: 9.5, label: 'S08 Chạy Bằng Cơ vs Bàn Điện',
  html: wrapScene('scene-08', ``, `
    <div class="cm-stage">
      <div class="rail-right">
        <div id="s08_c1" class="cm-card-yellow">
          <div style="display:flex;align-items:center;gap:10px;">
            ${SVG_PLUG_OFF}
            <span class="cm-mono">KHÔNG ĐỘNG CƠ ĐIỆN</span>
          </div>
          <div style="font-size:28px;font-weight:900;color:#0F0F0F;line-height:1.16;">CHẠY BẰNG CƠ</div>
          <div class="cm-sub" style="color:#0F0F0F;">Gạt lẫy nhẹ • Dùng mọi vị trí</div>
        </div>
      </div>
      <div class="tl-corner">
        <div id="s08_p2" class="cm-pill cm-pill-green">${SVG_TAG}<span>TIẾT KIỆM HƠN BÀN ĐIỆN</span></div>
      </div>
    </div>
  `, `
    gsap.set("#s08_c1", { autoAlpha: 0, x: 44 });
    gsap.set("#s08_p2", { autoAlpha: 0, x: -36 });
    tl.to("#s08_c1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.20)
      .to("#s08_c1", { autoAlpha: 0, x: 30, duration: 0.28, ease: "power2.in" }, 4.25)
      .to("#s08_p2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 4.55);
  `)
});

// ── S09: 176.5 - 191.5 (dur 15.0) · Tier 1 · B-Roll MDF 40x70 + 16mm
scenes.push({
  id: 'scene-09', start: 176.5, dur: 15.0, label: 'S09 Mặt Bàn MDF 40x70 Dày 16mm',
  html: wrapScene('scene-09', ``, `
    <div class="cm-stage"><div class="bl-corner">
      <div id="s09_p1" class="cm-pill">${SVG_WOOD}<span data-var-text="s09_size">GỖ MDF 40×70 CM</span></div>
      <div id="s09_p2" class="cm-pill cm-pill-white">${SVG_CALIPER}<span data-var-text="s09_thick">ĐỘ DÀY 16 MM</span></div>
    </div></div>
  `, `
    gsap.set(["#s09_p1", "#s09_p2"], { autoAlpha: 0, y: 28 });
    tl.to("#s09_p1", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s09_p2", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 6.30);
  `)
});

// ── S10: 200.5 - 207.8 (dur 7.3) · Tier 1 · B-Roll Cup Holder
scenes.push({
  id: 'scene-10', start: 200.5, dur: 7.3, label: 'S10 Tặng Sẵn Khay Để Cốc',
  html: wrapScene('scene-10', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s10_p1" class="cm-pill">${SVG_CUP}<span>TẶNG SẴN KHAY ĐỂ CỐC</span></div>
    </div></div>
  `, `
    gsap.set("#s10_p1", { autoAlpha: 0, x: -36 });
    tl.to("#s10_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
  `)
});

// ── S11: 220.2 - 233.5 (dur 13.3) · Tier 1 · Ext B-Roll Tilt Version
scenes.push({
  id: 'scene-11', start: 220.2, dur: 13.3, label: 'S11 Bản Mặt Nghiêng Vẽ & iPad',
  html: wrapScene('scene-11', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s11_p1" class="cm-pill cm-pill-pink">${SVG_TILT}<span>BẢN MẶT NGHIÊNG</span></div>
      <div id="s11_p2" class="cm-pill cm-pill-white"><span>VẼ &amp; ĐỌC IPAD TIỆN LỢI</span></div>
    </div></div>
  `, `
    gsap.set(["#s11_p1", "#s11_p2"], { autoAlpha: 0, x: -36 });
    tl.to("#s11_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s11_p2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 6.60);
  `)
});

// ── S12: 238.5 - 251.6 (dur 13.1) · Tier 2 · Full Motion #71 Studio Finish Swatch Wheel
scenes.push({
  id: 'scene-12', start: 238.5, dur: 13.1, label: 'S12 4 Màu Mặt Bàn Studio',
  html: wrapScene('scene-12', `
    .s12-wrap { position: absolute; inset: 56px 72px; display: flex; flex-direction: column; gap: 28px; }
    .s12-hdr { display: flex; justify-content: center; }
    .s12-grid {
      flex: 1; min-height: 0;
      display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 28px; align-items: center;
    }
    .swatch-card {
      background: #FFFFFF; color: #0F0F0F;
      border: 5px solid #0F0F0F; border-radius: 22px; box-shadow: 7px 7px 0 #0F0F0F;
      padding: 22px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 20px;
    }
    .swatch-photo {
      width: 100%; aspect-ratio: 1 / 1; border-radius: 16px; border: 3.5px solid #0F0F0F;
      overflow: hidden; background: #FFFFFF; display: flex; align-items: center; justify-content: center;
    }
    .swatch-photo img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .swatch-bot { display: flex; align-items: center; gap: 12px; }
    .swatch-dot { width: 24px; height: 24px; border-radius: 999px; border: 3px solid #0F0F0F; flex-shrink: 0; }
    .swatch-name { font-size: 28px; font-weight: 900; text-transform: uppercase; line-height: 1.15; }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="s12-wrap">
        <div class="s12-hdr">
          <div id="s12_hdr" class="cm-pill cm-pill-dark">4 MÀU MẶT BÀN</div>
        </div>
        <div class="s12-grid">
          <div id="s12_c1" class="swatch-card">
            <div class="swatch-photo"><img src="../assets/colors/standgo_light_wood.jpg" alt="Gỗ sáng" /></div>
            <div class="swatch-bot"><span class="swatch-dot" style="background:#D9B382;"></span><span class="swatch-name">GỖ SÁNG</span></div>
          </div>
          <div id="s12_c2" class="swatch-card">
            <div class="swatch-photo"><img src="../assets/colors/standgo_black.jpg" alt="Đen" /></div>
            <div class="swatch-bot"><span class="swatch-dot" style="background:#1A1A1A;"></span><span class="swatch-name">ĐEN</span></div>
          </div>
          <div id="s12_c3" class="swatch-card">
            <div class="swatch-photo"><img src="../assets/colors/standgo_white.jpg" alt="Trắng" /></div>
            <div class="swatch-bot"><span class="swatch-dot" style="background:#F7F7F5;"></span><span class="swatch-name">TRẮNG</span></div>
          </div>
          <div id="s12_c4" class="swatch-card">
            <div class="swatch-photo"><img src="../assets/colors/standgo_dark_oak.jpg" alt="Sồi đậm" /></div>
            <div class="swatch-bot"><span class="swatch-dot" style="background:#7A5130;"></span><span class="swatch-name">SỒI ĐẬM</span></div>
          </div>
        </div>
      </div>
    </div>
  `, `
    const cards = ["#s12_c1", "#s12_c2", "#s12_c3", "#s12_c4"];
    gsap.set("#s12_hdr", { autoAlpha: 0, y: -24 });
    gsap.set(cards, { autoAlpha: 0, y: 36, scale: 0.94 });

    tl.to("#s12_hdr", { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.15)
      .to(cards, { autoAlpha: 0.85, y: 0, scale: 0.96, duration: 0.45, stagger: 0.1, ease: "power2.out" }, 0.60)
      // Voice cue 3.4s: gỗ sáng bình thường
      .to("#s12_c1", { autoAlpha: 1, scale: 1.04, y: -10, boxShadow: "10px 10px 0 #E85A1F, 10px 10px 0 3px #0F0F0F", duration: 0.4, ease: "back.out(1.6)" }, 3.40)
      .to("#s12_c1", { scale: 0.96, y: 0, boxShadow: "7px 7px 0 #0F0F0F", duration: 0.35 }, 6.10)
      // Voice cue 6.3s: màu đen, màu trắng
      .to("#s12_c2", { autoAlpha: 1, scale: 1.04, y: -10, boxShadow: "10px 10px 0 #E85A1F, 10px 10px 0 3px #0F0F0F", duration: 0.38, ease: "back.out(1.6)" }, 6.30)
      .to("#s12_c3", { autoAlpha: 1, scale: 1.04, y: -10, boxShadow: "10px 10px 0 #E85A1F, 10px 10px 0 3px #0F0F0F", duration: 0.38, ease: "back.out(1.6)" }, 7.35)
      .to(["#s12_c2", "#s12_c3"], { scale: 0.96, y: 0, boxShadow: "7px 7px 0 #0F0F0F", duration: 0.35 }, 8.75)
      // Voice cue 9.0s: gỗ sồi đậm hơn
      .to("#s12_c4", { autoAlpha: 1, scale: 1.05, y: -12, boxShadow: "10px 10px 0 #F5C518, 10px 10px 0 3px #0F0F0F", duration: 0.42, ease: "back.out(1.7)" }, 9.00)
      // Equalize cleanly at end
      .to(cards, { autoAlpha: 1, scale: 1, y: 0, duration: 0.45, ease: "power2.out" }, 11.40);
  `)
});

// ── S13: 262.3 - 279.5 (dur 17.2) · Tier 1 · B-Roll Carbon Steel 1.5mm
scenes.push({
  id: 'scene-13', start: 262.3, dur: 17.2, label: 'S13 Thép Carbon 1,5mm Bền Chống Tróc',
  html: wrapScene('scene-13', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s13_p1" class="cm-pill">${SVG_SHIELD}<span data-var-text="s13_steel">THÉP CARBON 1,5 MM</span></div>
      <div id="s13_p2" class="cm-pill cm-pill-white"><span>SƠN TĨNH ĐIỆN BỀN ĐẸP</span></div>
    </div></div>
  `, `
    gsap.set(["#s13_p1", "#s13_p2"], { autoAlpha: 0, x: -36 });
    tl.to("#s13_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s13_p2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 7.70);
  `)
});

// ── S14: 300.2 - 314.8 (dur 14.6) · Tier 1 · A-Roll Rail-Right Piston 1 Chạm
scenes.push({
  id: 'scene-14', start: 300.2, dur: 14.6, label: 'S14 Piston Khí Nén 1 Chạm',
  html: wrapScene('scene-14', ``, `
    <div class="cm-stage">
      <div class="rail-right">
        <div id="s14_c1" class="cm-card-yellow">
          <div style="display:flex;align-items:center;gap:10px;">
            ${SVG_PISTON}
            <span class="cm-mono">TRỤC NÂNG KHÍ NÉN</span>
          </div>
          <div style="font-size:30px;font-weight:900;color:#0F0F0F;line-height:1.15;">PISTON 1 CHẠM</div>
        </div>
        <div id="s14_c2" class="cm-card">
          <span class="cm-mono" style="color:#136636;">NGUYÊN LÝ TƯƠNG TỰ</span>
          <div class="cm-sub" style="color:#0F0F0F;">Cơ chế giống piston ghế công thái học</div>
        </div>
      </div>
    </div>
  `, `
    gsap.set(["#s14_c1", "#s14_c2"], { autoAlpha: 0, x: 44 });
    tl.to("#s14_c1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s14_c2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 5.20);
  `)
});

// ── S15: 315.7 - 328.8 (dur 13.1) · Tier 2 · Full Motion #68 Piston X-Ray Blueprint
scenes.push({
  id: 'scene-15', start: 315.7, dur: 13.1, label: 'S15 Piston X-Ray 7kg -> 15kg',
  html: wrapScene('scene-15', `
    .s15-chamber {
      position: absolute; inset: 48px 72px;
      background: #071426;
      background-image:
        linear-gradient(to right, rgba(56, 189, 248, 0.12) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.12) 1px, transparent 1px);
      background-size: 48px 48px;
      border: 5px solid #0F0F0F; border-radius: 26px; box-shadow: 10px 10px 0 #0F0F0F;
      padding: 36px 56px;
      display: grid; grid-template-columns: 0.95fr 1.05fr; gap: 40px; align-items: center;
      overflow: hidden;
    }
    .s15-left { position: relative; height: 100%; display: flex; align-items: center; justify-content: center; }
    .s15-piston { height: 760px; max-width: 100%; object-fit: contain; display: block; z-index: 2; }
    .s15-scan {
      position: absolute; left: 90px; right: 90px; height: 5px; top: 140px;
      background: #38BDF8; box-shadow: 0 0 18px #38BDF8; border-radius: 4px; z-index: 4;
    }
    .s15-right { display: flex; flex-direction: column; align-items: flex-start; gap: 26px; }
    .s15-badge-row { display: flex; flex-direction: column; gap: 18px; width: 100%; }
    .s15-stat {
      background: rgba(255,255,255,0.08); border: 4px solid #38BDF8; border-radius: 20px;
      padding: 20px 28px; color: #EFE9D9; display: flex; align-items: center; justify-content: space-between;
    }
    .s15-stat.win {
      background: #F5C518; border: 4.5px solid #0F0F0F; color: #0F0F0F;
      box-shadow: 7px 7px 0 #1F8A4C;
    }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="s15-chamber">
        <div class="s15-left">
          <svg style="position:absolute;inset:0;width:100%;height:100%;" viewBox="0 0 700 880" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
            <circle cx="350" cy="440" r="290" stroke="#38BDF8" stroke-width="2" stroke-dasharray="10 10" opacity="0.5"/>
            <line x1="120" y1="160" x2="210" y2="160" stroke="#38BDF8" stroke-width="2.5"/>
            <line x1="120" y1="720" x2="210" y2="720" stroke="#38BDF8" stroke-width="2.5"/>
          </svg>
          <img id="s15_img" class="s15-piston" src="../assets/illustrations/piston_cutaway_unit.png" alt="Piston khí nén cắt lớp" data-layout-allow-overlap data-layout-allow-occlusion />
          <div id="s15_scan" class="s15-scan" data-layout-allow-overlap data-layout-allow-occlusion></div>
        </div>

        <div class="s15-right">
          <div id="s15_hdr" class="cm-pill" style="background:#38BDF8;color:#0F0F0F;">PISTON KHÍ NÉN</div>
          <!-- Dial Gauge SVG centered at (220, 210) -->
          <svg width="460" height="250" viewBox="0 0 460 250" fill="none">
            <path d="M50 210 A170 170 0 0 1 390 210" stroke="#1E3A5F" stroke-width="28" stroke-linecap="round"/>
            <path id="s15_arc_green" d="M50 210 A170 170 0 0 1 250 43" stroke="#1F8A4C" stroke-width="28" stroke-linecap="round"/>
            <path id="s15_arc_amber" d="M262 46 A170 170 0 0 1 390 210" stroke="#F5C518" stroke-width="28" stroke-linecap="round"/>
            <text x="64" y="242" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#EFE9D9">0 KG</text>
            <text x="200" y="28" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#38BDF8">7 KG</text>
            <text x="355" y="242" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#F5C518">15 KG</text>
            <g id="s15_needle">
              <line x1="220" y1="210" x2="88" y2="210" stroke="#F5C518" stroke-width="8" stroke-linecap="round"/>
              <circle cx="220" cy="210" r="16" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4"/>
            </g>
          </svg>
          <div class="s15-badge-row">
            <div id="s15_b1" class="s15-stat">
              <span style="font-size:28px;font-weight:900;text-transform:uppercase;" data-var-text="s15_spec_load">CHUẨN 7 KG</span>
              <span class="cm-mono" style="color:#38BDF8;">NHÀ SẢN XUẤT</span>
            </div>
            <div id="s15_b2" class="s15-stat win">
              <span style="font-size:32px;font-weight:900;text-transform:uppercase;color:#0F0F0F;" data-var-text="s15_max_load">CHỊU 10–15 KG</span>
              ${SVG_CHECK}
            </div>
          </div>
        </div>
      </div>
    </div>
  `, `
    gsap.set(["#s15_hdr", "#s15_img", "#s15_scan"], { autoAlpha: 0 });
    gsap.set(["#s15_b1", "#s15_b2"], { autoAlpha: 0, x: 36 });
    gsap.set("#s15_needle", { rotation: 0, svgOrigin: "220 210" });

    tl.to(["#s15_hdr", "#s15_img"], { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0.15)
      .to("#s15_scan", { autoAlpha: 1, duration: 0.2 }, 0.50)
      .to("#s15_scan", { y: 580, duration: 2.2, yoyo: true, repeat: 4, ease: "sine.inOut" }, 0.60)
      // 2.85s: 7kg standard load
      .to("#s15_needle", { rotation: 96, duration: 0.9, ease: "back.out(1.4)", svgOrigin: "220 210" }, 2.85)
      .to("#s15_b1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 2.95)
      // 10.75s: 10-15kg tested
      .to("#s15_needle", { rotation: 162, duration: 0.85, ease: "back.out(1.5)", svgOrigin: "220 210" }, 10.65)
      .to("#s15_b2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.8)" }, 10.80);
  `)
});

// ── S16: 329.3 - 338.2 (dur 8.9) · Tier 1 · B-Roll Sitting Load Test
scenes.push({
  id: 'scene-16', start: 329.3, dur: 8.9, label: 'S16 Ngồi Lên Hạ Êm An Toàn',
  html: wrapScene('scene-16', ``, `
    <div class="cm-stage"><div class="bl-corner">
      <div id="s16_p1" class="cm-pill">${SVG_PISTON}<span>NGỒI THỬ QUÁ TẢI</span></div>
      <div id="s16_p2" class="cm-pill cm-pill-emerald"><span>HẠ ÊM • AN TOÀN</span></div>
    </div></div>
  `, `
    gsap.set(["#s16_p1", "#s16_p2"], { autoAlpha: 0, y: 28 });
    tl.to("#s16_p1", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s16_p2", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 3.60);
  `)
});

// ── S17: 351.8 - 359.2 (dur 7.4) · Tier 1 · B-Roll Hidden Caster Base
scenes.push({
  id: 'scene-17', start: 351.8, dur: 7.4, label: 'S17 Chân Thép Carbon 4 Bánh Xe Ẩn',
  html: wrapScene('scene-17', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s17_p1" class="cm-pill">${SVG_WHEEL}<span>CHÂN THÉP CARBON • 4 BÁNH XE ẨN</span></div>
    </div></div>
  `, `
    gsap.set("#s17_p1", { autoAlpha: 0, x: -36 });
    tl.to("#s17_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
  `)
});

// ── S18: 384.8 - 396.5 (dur 11.7) · Tier 1 · B-Roll + M#27 360° Orbital Caster Arc
scenes.push({
  id: 'scene-18', start: 384.8, dur: 11.7, label: 'S18 Bánh Xe Đa Năng Xoay 360° (M#27)',
  html: wrapScene('scene-18', `
    .m27-box { position: absolute; right: 56px; bottom: 56px; width: 260px; height: 260px; }
  `, `
    <div class="cm-stage">
      <div class="tl-corner">
        <div id="s18_p1" class="cm-pill">${SVG_WHEEL}<span>BÁNH XE ĐA NĂNG • XOAY 360°</span></div>
      </div>
      <div id="s18_orb" class="m27-box">
        <svg width="260" height="260" viewBox="0 0 260 260" fill="none">
          <circle cx="130" cy="130" r="108" fill="#EFE9D9" fill-opacity="0.92" stroke="#0F0F0F" stroke-width="5"/>
          <circle id="m27_arc" cx="130" cy="130" r="82" stroke="#1F8A4C" stroke-width="10" stroke-linecap="round" stroke-dasharray="515" stroke-dashoffset="515"/>
          <g id="m27_rotor">
            <circle cx="130" cy="48" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <path d="M126 42L138 48L126 54" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
          </g>
          <text x="130" y="138" text-anchor="middle" font-family="Be Vietnam Pro" font-size="36" font-weight="900" fill="#0F0F0F">360°</text>
        </svg>
      </div>
    </div>
  `, `
    gsap.set("#s18_p1", { autoAlpha: 0, x: -36 });
    gsap.set("#s18_orb", { autoAlpha: 0, scale: 0.8 });
    gsap.set("#m27_rotor", { rotation: 0, svgOrigin: "130 130" });
    tl.to("#s18_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s18_orb", { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.5)" }, 0.55)
      .to("#m27_arc", { strokeDashoffset: 0, duration: 2.0, ease: "power2.inOut" }, 0.85)
      .to("#m27_rotor", { rotation: 360, duration: 3.0, ease: "none", repeat: 2, svgOrigin: "130 130" }, 0.85);
  `)
});

// ── S19: 397.2 - 404.2 (dur 7.0) · Tier 1 · A-Roll Rail-Right 3cm Base
scenes.push({
  id: 'scene-19', start: 397.2, dur: 7.0, label: 'S19 Gầm Chân Mỏng 3cm',
  html: wrapScene('scene-19', ``, `
    <div class="cm-stage"><div class="rail-right">
      <div id="s19_c1" class="cm-card-yellow cm-featured">
        <div style="display:flex;align-items:center;gap:10px;">
          ${SVG_CALIPER}
          <span class="cm-mono">ĐỘ DÀY CHÂN ĐẾ</span>
        </div>
        <div style="font-size:48px;font-weight:900;color:#0F0F0F;line-height:1.1;" data-var-text="s19_clearance">MỎNG 3 CM</div>
        <div class="cm-sub" style="color:#0F0F0F;">Dễ dàng lùa gầm nội thất</div>
      </div>
    </div></div>
  `, `
    gsap.set("#s19_c1", { autoAlpha: 0, x: 44 });
    tl.to("#s19_c1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.20)
      .to("#s19_c1", { y: -4, duration: 1.4, yoyo: true, repeat: 2, ease: "sine.inOut" }, 1.20);
  `)
});

// ── S20: 404.8 - 416.5 (dur 11.7) · Tier 1 · Ext B-Roll Sofa & Bed Slide
scenes.push({
  id: 'scene-20', start: 404.8, dur: 11.7, label: 'S20 Luồn Gọn Gầm Sofa & Giường',
  html: wrapScene('scene-20', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s20_p1" class="cm-pill">${SVG_SOFA}<span>LUỒN GỌN GẦM SOFA</span></div>
      <div id="s20_p2" class="cm-pill cm-pill-white"><span>&amp; GẦM GIƯỜNG NGỦ</span></div>
    </div></div>
  `, `
    gsap.set(["#s20_p1", "#s20_p2"], { autoAlpha: 0, x: -36 });
    tl.to("#s20_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s20_p2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 5.70);
  `)
});

// ── S21: 427.8 - 439.8 (dur 12.0) · Tier 2 · Full Motion #70 Cantilever C-Leg Physics
scenes.push({
  id: 'scene-21', start: 427.8, dur: 12.0, label: 'S21 Vật Lý Chân Chữ C (Đòn Bẩy)',
  html: wrapScene('scene-21', `
    .s21-wrap { position: absolute; inset: 56px 72px; display: flex; flex-direction: column; gap: 26px; }
    .s21-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: center; }
    .s21-stage {
      height: 100%; background: #FFFFFF; border: 5px solid #0F0F0F; border-radius: 26px;
      box-shadow: 9px 9px 0 #0F0F0F; position: relative;
      display: flex; align-items: center; justify-content: center; padding: 32px; overflow: hidden;
    }
    .s21-desk { max-height: 610px; max-width: 100%; object-fit: contain; display: block; }
    .s21-cards { display: flex; flex-direction: column; gap: 24px; }
    .s21-card {
      border: 5px solid #0F0F0F; border-radius: 22px; box-shadow: 8px 8px 0 #0F0F0F;
      padding: 28px 32px; display: flex; flex-direction: column; gap: 10px;
    }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="s21-wrap">
        <div style="display:flex;justify-content:center;">
          <div id="s21_hdr" class="cm-pill cm-pill-dark">CHÂN CHỮ C</div>
        </div>
        <div class="s21-grid">
          <div class="s21-stage">
            <img id="s21_desk" class="s21-desk" src="../assets/illustrations/cantilever_c_desk.png" alt="Bàn chân chữ C" data-layout-allow-overlap data-layout-allow-occlusion />
            <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;" viewBox="0 0 940 760" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
              <!-- Force arrow pressing down on overhanging wooden tabletop edge -->
              <g id="s21_force">
                <path d="M355 155V250M330 225L355 255L380 225" stroke="#E85A1F" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
                <circle cx="355" cy="285" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
              </g>
            </svg>
          </div>
          <div class="s21-cards">
            <div id="s21_c1" class="s21-card" style="background:#FFFFFF;color:#0F0F0F;">
              <div style="display:flex;align-items:center;gap:12px;">
                ${SVG_CHECK}
                <span style="font-size:32px;font-weight:900;text-transform:uppercase;">LUỒN SÂU 3 CM</span>
              </div>
            </div>
            <div id="s21_c2" class="s21-card cm-featured" style="background:#F5C518;color:#0F0F0F;">
              <div style="display:flex;align-items:center;gap:12px;">
                ${SVG_CALIPER}
                <span style="font-size:32px;font-weight:900;text-transform:uppercase;">ẤN MÉP LẮC NHẸ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `, `
    gsap.set("#s21_hdr", { autoAlpha: 0, y: -24 });
    gsap.set("#s21_desk", { autoAlpha: 0, scale: 0.94, transformOrigin: "26% 86%" });
    gsap.set("#s21_force", { autoAlpha: 0, y: -18 });
    gsap.set(["#s21_c1", "#s21_c2"], { autoAlpha: 0, x: 40 });

    tl.to("#s21_hdr", { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.15)
      .to("#s21_desk", { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, 0.40)
      .to("#s21_c1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 1.20)
      // 4.6s voice cue: press edge flexes lightly around C-leg pivot
      .to("#s21_c2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 4.60)
      .to("#s21_force", { autoAlpha: 1, y: 8, duration: 0.3, ease: "power2.out" }, 4.80)
      .to("#s21_desk", { rotation: 2.2, duration: 0.45, yoyo: true, repeat: 4, ease: "sine.inOut", transformOrigin: "26% 86%" }, 5.15)
      .to("#s21_force", { y: 18, duration: 0.45, yoyo: true, repeat: 4, ease: "sine.inOut" }, 5.15);
  `)
});

// ── S22: 461.8 - 475.0 (dur 13.2) · Tier 1 · B-Roll Typing Stability
scenes.push({
  id: 'scene-22', start: 461.8, dur: 13.2, label: 'S22 Gõ Phím Laptop Ổn Định',
  html: wrapScene('scene-22', ``, `
    <div class="cm-stage"><div class="tl-corner">
      <div id="s22_p1" class="cm-pill">${SVG_LAPTOP}<span>GÕ PHÍM &amp; LAPTOP ỔN ĐỊNH</span></div>
    </div></div>
  `, `
    gsap.set("#s22_p1", { autoAlpha: 0, x: -36 });
    tl.to("#s22_p1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25);
  `)
});

// ── S23: 478.5 - 500.8 (dur 22.3) · Tier 1 · A-Roll Rail-Right Final Price & Sale
scenes.push({
  id: 'scene-23', start: 478.5, dur: 22.3, label: 'S23 Giá ~1,2TR & Săn Sale 1–1,1TR',
  html: wrapScene('scene-23', ``, `
    <div class="cm-stage"><div class="rail-right">
      <div id="s23_c1" class="cm-card">
        <span class="cm-mono" style="color:#B83B0B;">GIÁ NIÊM YẾT</span>
        <div style="font-size:40px;font-weight:900;color:#0F0F0F;line-height:1.12;" data-var-text="s23_list_price">~1,2 TRIỆU</div>
      </div>
      <div id="s23_c2" class="cm-card-yellow cm-featured">
        <div style="display:flex;align-items:center;gap:10px;">
          ${SVG_TAG}
          <span class="cm-mono" style="color:#0F0F0F;">SALE SHOPEE 12.12</span>
        </div>
        <div style="font-size:42px;font-weight:900;color:#136636;line-height:1.12;" data-var-text="s23_sale_price">1 – 1,1 TRIỆU</div>
        <div class="cm-sub" style="color:#0F0F0F;">Rẻ bằng 1/3 bàn nâng hạ điện</div>
      </div>
    </div></div>
  `, `
    gsap.set(["#s23_c1", "#s23_c2"], { autoAlpha: 0, x: 48 });
    tl.to("#s23_c1", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 0.25)
      .to("#s23_c2", { autoAlpha: 1, x: 0, duration: 0.5, ease: "back.out(1.7)" }, 8.00)
      .to("#s23_c2", { y: -5, duration: 1.4, yoyo: true, repeat: 5, ease: "sine.inOut" }, 8.80);
  `)
});

// ── S24: 512.3 - 524.2 (dur 11.9) · Tier 1 · Báo Chí VnExpress (object-fit contain + clipPath HL reveal)
scenes.push({
  id: 'scene-24', start: 512.3, dur: 11.9, label: 'S24 Báo Chí VnExpress Sức Khoẻ',
  html: wrapScene('scene-24', `
    .s24-wrap { position: absolute; inset: 48px 72px; display: flex; flex-direction: column; gap: 20px; }
    .s24-hdr { display: flex; justify-content: space-between; align-items: center; }
    .s24-grid { flex: 1; min-height: 0; display: grid; grid-template-columns: 1fr 1fr; gap: 32px; }
    .press-card {
      position: relative; background: #FFFFFF; border: 5px solid #0F0F0F; border-radius: 22px;
      box-shadow: 8px 8px 0 #0F0F0F; padding: 14px; overflow: hidden;
    }
    .press-img-box { position: relative; width: 100%; height: 100%; }
    .press-img {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain; display: block;
    }
    .s24-ftr { display: flex; justify-content: center; }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="s24-wrap">
        <div class="s24-hdr">
          <div id="s24_h1" class="cm-pill cm-pill-dark">${SVG_NEWS}<span>BÁO VNEXPRESS • SỨC KHOẺ</span></div>
          <div id="s24_h2" class="cm-pill cm-pill-white"><span>TÁC HẠI NGỒI LÂU 1 CHỖ</span></div>
        </div>
        <div class="s24-grid">
          <div id="s24_c1" class="press-card">
            <div class="press-img-box">
              <img class="press-img" src="../assets/press/vnexpress_tri_clean.png" alt="VnExpress Trĩ" />
              <img id="s24_hl1" class="press-img" src="../assets/press/vnexpress_tri_hl.png" alt="VnExpress Trĩ Highlight" data-layout-allow-overlap data-layout-allow-occlusion />
            </div>
          </div>
          <div id="s24_c2" class="press-card">
            <div class="press-img-box">
              <img class="press-img" src="../assets/press/vnexpress_dia_dem_clean.png" alt="VnExpress Đĩa đệm" />
              <img id="s24_hl2" class="press-img" src="../assets/press/vnexpress_dia_dem_hl.png" alt="VnExpress Đĩa đệm Highlight" data-layout-allow-overlap data-layout-allow-occlusion />
            </div>
          </div>
        </div>
        <div class="s24-ftr">
          <div id="s24_ftr" class="cm-pill"><span>CẦN THAY ĐỔI TƯ THẾ ĐỨNG – NGỒI LUÂN PHIÊN</span></div>
        </div>
      </div>
    </div>
  `, `
    gsap.set(["#s24_h1", "#s24_h2"], { autoAlpha: 0, y: -20 });
    gsap.set(["#s24_c1", "#s24_c2"], { autoAlpha: 0, y: 36, scale: 0.96 });
    gsap.set(["#s24_hl1", "#s24_hl2"], { clipPath: "inset(0 100% 0 0)" });
    gsap.set("#s24_ftr", { autoAlpha: 0, y: 24 });

    tl.to(["#s24_h1", "#s24_h2"], { autoAlpha: 1, y: 0, duration: 0.4, stagger: 0.1, ease: "back.out(1.5)" }, 0.15)
      .to("#s24_c1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: "back.out(1.4)" }, 0.45)
      .to("#s24_c2", { autoAlpha: 1, y: 0, scale: 1, duration: 0.48, ease: "back.out(1.4)" }, 0.85)
      // Yellow marker sweeps left->right matched to speech ("bị trĩ" 4.6s, "thoát vị đĩa đệm" 6.2s)
      .to("#s24_hl1", { clipPath: "inset(0 0% 0 0)", duration: 0.85, ease: "power2.inOut" }, 4.55)
      .to("#s24_hl2", { clipPath: "inset(0 0% 0 0)", duration: 0.85, ease: "power2.inOut" }, 6.25)
      .to("#s24_ftr", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 8.20);
  `)
});

// ── S25: 524.7 - 535.8 (dur 11.1) · Tier 2 · Full Motion #69 Ergonomics Posture & 60-Min Flow
scenes.push({
  id: 'scene-25', start: 524.7, dur: 11.1, label: 'S25 Công Thái Học 60 Phút Lưu Thông Máu',
  html: wrapScene('scene-25', `
    .s25-wrap { position: absolute; inset: 48px 72px; display: flex; flex-direction: column; gap: 20px; }
    .s25-stage {
      flex: 1; min-height: 0; display: grid; grid-template-columns: 0.9fr 1.15fr 0.95fr; gap: 28px; align-items: center;
    }
    .s25-card {
      background: #FFFFFF; color: #0F0F0F; border: 5px solid #0F0F0F; border-radius: 24px;
      box-shadow: 8px 8px 0 #0F0F0F; padding: 28px; display: flex; flex-direction: column; align-items: center; gap: 18px;
    }
    .s25-hero { position: relative; height: 100%; display: flex; align-items: center; justify-content: center; }
    .s25-img { max-height: 760px; max-width: 100%; object-fit: contain; display: block; z-index: 2; }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="s25-wrap">
        <div style="display:flex;justify-content:center;">
          <div id="s25_hdr" class="cm-pill cm-pill-dark">ĐỔI TƯ THẾ ĐỨNG</div>
        </div>
        <div class="s25-stage">
          <div id="s25_left" class="s25-card">
            <svg width="200" height="200" viewBox="0 0 200 200" fill="none">
              <circle cx="100" cy="100" r="82" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
              <circle id="s25_ring" cx="100" cy="100" r="66" stroke="#F5C518" stroke-width="14" stroke-linecap="round" stroke-dasharray="415" stroke-dashoffset="415"/>
              <g id="s25_hand">
                <line x1="100" y1="100" x2="100" y2="48" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>
                <circle cx="100" cy="100" r="10" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
              </g>
            </svg>
            <div style="font-size:32px;font-weight:900;text-transform:uppercase;text-align:center;" data-var-text="s25_interval">MỖI 60 PHÚT</div>
          </div>

          <div class="s25-hero">
            <svg style="position:absolute;inset:0;width:100%;height:100%;z-index:1;" viewBox="0 0 560 760" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
              <circle cx="280" cy="380" r="245" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="5"/>
              <!-- Upward emerald circulation flow pulses framed outside body silhouette -->
              <g id="s25_flow">
                <circle cx="72" cy="480" r="11" fill="#1F8A4C"/>
                <circle cx="488" cy="480" r="11" fill="#1F8A4C"/>
                <circle cx="92" cy="270" r="9" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
                <circle cx="468" cy="270" r="9" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
              </g>
            </svg>
            <img id="s25_person" class="s25-img" src="../assets/illustrations/ergo_standing_person.png" alt="Đứng làm việc công thái học" data-layout-allow-overlap data-layout-allow-occlusion />
          </div>

          <div id="s25_right" class="s25-card cm-featured" style="background:#F5C518;">
            ${SVG_CHECK}
            <div style="font-size:32px;font-weight:900;text-transform:uppercase;text-align:center;line-height:1.2;">LƯU THÔNG<br/>MÁU TỐT HƠN</div>
          </div>
        </div>
      </div>
    </div>
  `, `
    gsap.set("#s25_hdr", { autoAlpha: 0, y: -24 });
    gsap.set(["#s25_left", "#s25_right", "#s25_person"], { autoAlpha: 0, y: 36 });
    gsap.set("#s25_flow", { autoAlpha: 0, y: 24 });
    gsap.set("#s25_hand", { rotation: 0, svgOrigin: "100 100" });

    tl.to("#s25_hdr", { autoAlpha: 1, y: 0, duration: 0.4, ease: "back.out(1.5)" }, 0.15)
      .to("#s25_person", { autoAlpha: 1, y: 0, duration: 0.5, ease: "back.out(1.5)" }, 0.45)
      .to("#s25_left", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.6)" }, 1.60)
      .to("#s25_ring", { strokeDashoffset: 0, duration: 1.8, ease: "power2.inOut" }, 1.80)
      .to("#s25_hand", { rotation: 360, duration: 1.8, ease: "power2.inOut", svgOrigin: "100 100" }, 1.80)
      .to("#s25_right", { autoAlpha: 1, y: 0, duration: 0.48, ease: "back.out(1.7)" }, 5.65)
      .to("#s25_flow", { autoAlpha: 1, y: -36, duration: 1.4, yoyo: true, repeat: 2, ease: "sine.inOut" }, 5.75)
      .to("#s25_person", { y: -8, duration: 1.3, yoyo: true, repeat: 3, ease: "sine.inOut" }, 2.00);
  `)
});

// ── S26: 549.8 - 560.2 (dur 10.4) · Tier 2 · Closing Plate (#4 Dark Green #136636)
scenes.push({
  id: 'scene-26', start: 549.8, dur: 10.4, label: 'S26 Closing Plate Tổng Kết',
  html: wrapScene('scene-26', `
    .s26-wrap {
      position: absolute; inset: 56px 72px;
      display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 40px; align-items: center;
    }
    .s26-left { display: flex; flex-direction: column; align-items: flex-start; gap: 24px; }
    .s26-title {
      font-size: 64px; font-weight: 900; color: #F5C518; line-height: 1.12;
      text-transform: uppercase; letter-spacing: -0.02em;
    }
    .s26-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; width: 100%; }
    .stat-card {
      background: #FFFFFF; color: #0F0F0F;
      border: 4.5px solid #0F0F0F; border-radius: 20px; box-shadow: 7px 7px 0 #0F0F0F;
      padding: 24px 18px; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px;
    }
    .stat-val { font-size: 30px; font-weight: 900; color: #0F0F0F; line-height: 1.15; }
    .stat-lbl { font-family: "JetBrains Mono", monospace; font-size: 16px; font-weight: 800; color: #136636; }
    .s26-stamp {
      background: #F5C518; color: #0F0F0F;
      border: 5px solid #0F0F0F; border-radius: 18px; box-shadow: 8px 8px 0 #0F0F0F;
      padding: 16px 36px; font-size: 36px; font-weight: 900; text-transform: uppercase;
      line-height: 1.15;
    }
    .s26-right { position: relative; height: 100%; display: flex; align-items: center; justify-content: center; }
    .s26-hero { max-height: 760px; max-width: 100%; object-fit: contain; display: block; z-index: 2; }
  `, `
    <div class="ground-green"></div>
    <div class="cm-stage">
      <div class="s26-wrap">
        <div class="s26-left">
          <div id="s26_title" class="s26-title">MANSON STANDGO</div>
          <div class="s26-stats">
            <div id="s26_st1" class="stat-card">
              <div class="stat-lbl">MỨC GIÁ</div>
              <div class="stat-val" data-var-text="s26_price">~1–1,2TR</div>
            </div>
            <div id="s26_st2" class="stat-card">
              <div class="stat-lbl">CHIỀU CAO</div>
              <div class="stat-val" data-var-text="s26_height">67,5–103CM</div>
            </div>
            <div id="s26_st3" class="stat-card">
              <div class="stat-lbl">CHÂN CHỮ C</div>
              <div class="stat-val" data-var-text="s26_base">3 CM</div>
            </div>
          </div>
          <div id="s26_stamp" class="s26-stamp">ĐÁNG CÂN NHẮC</div>
        </div>
        <div class="s26-right">
          <svg style="position:absolute;inset:0;width:100%;height:100%;z-index:1;" viewBox="0 0 700 840" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
            <circle cx="350" cy="420" r="295" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          </svg>
          <img id="s26_hero" class="s26-hero" src="../assets/illustrations/standgo_hero.png" alt="The Manson StandGo" data-layout-allow-overlap data-layout-allow-occlusion />
        </div>
      </div>
    </div>
  `, `
    gsap.set("#s26_title", { autoAlpha: 0, y: -24 });
    gsap.set(["#s26_st1", "#s26_st2", "#s26_st3"], { autoAlpha: 0, y: 32, scale: 0.92 });
    gsap.set("#s26_stamp", { autoAlpha: 0, scale: 1.35, rotation: -6 });
    gsap.set("#s26_hero", { autoAlpha: 0, scale: 0.92 });

    tl.to("#s26_title", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 0.15)
      .to("#s26_hero", { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, 0.25)
      .to("#s26_st1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, 0.65)
      .to("#s26_st2", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, 2.40)
      .to("#s26_st3", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, 4.50)
      .to("#s26_stamp", { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.42, ease: "back.out(2.0)" }, 8.10)
      .to("#s26_hero", { y: -8, duration: 1.4, yoyo: true, repeat: 2, ease: "sine.inOut" }, 1.20);
  `)
});

// Write all 26 composition HTML files
for (const s of scenes) {
  writeFileSync(join(compDir, `${s.id}.html`), s.html, 'utf8');
}

// Write root index.html
const varsList = [
  ['s02_electric_price', 'Giá bàn điện', '2,5 – 4 TRIỆU'],
  ['s02_standgo_price', 'Giá StandGo', '>1 TRIỆU'],
  ['s03_promo_label', 'Chiến dịch', 'YOUTUBE SHOPPING × SHOPEE'],
  ['s05_max_height', 'Chiều cao tối đa', 'TỐI ĐA 103 CM'],
  ['s07_min_height', 'Chiều cao tối thiểu', 'HẠ THẤP 67,5 CM'],
  ['s09_size', 'Kích thước mặt bàn', 'GỖ MDF 40×70 CM'],
  ['s09_thick', 'Độ dày mặt bàn', 'ĐỘ DÀY 16 MM'],
  ['s13_steel', 'Vật liệu khung', 'THÉP CARBON 1,5 MM'],
  ['s15_spec_load', 'Tải trọng chuẩn', 'CHUẨN 7 KG'],
  ['s15_max_load', 'Tải trọng thực tế', 'CHỊU 10–15 KG'],
  ['s19_clearance', 'Độ dày gầm chân', 'MỎNG 3 CM'],
  ['s23_list_price', 'Giá niêm yết', '~1,2 TRIỆU'],
  ['s23_sale_price', 'Giá săn sale', '1 – 1,1 TRIỆU'],
  ['s25_interval', 'Chu kỳ đứng lên', 'MỖI 60 PHÚT'],
  ['s26_price', 'Tổng kết giá', '~1–1,2TR'],
  ['s26_height', 'Dải chiều cao', '67,5–103CM'],
  ['s26_base', 'Chân đế mỏng', '3 CM'],
].map(([id, label, def]) => ({ id, type: 'string', label, default: def }));

const sceneSlots = scenes.map((s) =>
  `      <div id="slot-${s.id}" class="scene-slot" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track="1" data-label="${s.label}"></div>`
).join('\n');

const sfxTracks = scenes.map((s, idx) => {
  const sfxNum = String(idx + 1).padStart(2, '0');
  const sfxDur = (s.dur - 0.25).toFixed(2);
  return `      <audio id="sfx-s${sfxNum}" src="assets/sfx-s${sfxNum}.wav" data-start="${s.start}" data-duration="${sfxDur}" data-volume="-4" data-track="2"></audio>`;
}).join('\n');

const indexHtml = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>The Manson StandGo — Creative Mode</title>
    <link rel="stylesheet" href="assets/fonts/fonts-root.css" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100%; height: 100%; background: transparent; overflow: hidden; }
      #main { position: relative; width: 1920px; height: 1080px; overflow: hidden; background: transparent; }
      .scene-slot { position: absolute; inset: 0; width: 1920px; height: 1080px; }
    </style>
  </head>
  <body>
    <div
      id="main"
      data-composition-id="main"
      data-no-timeline
      data-composition-variables='${JSON.stringify(varsList)}'
      data-start="0"
      data-duration="580.05"
      data-width="1920"
      data-height="1080"
    >
      <audio id="voice_master" src="assets/voice-master.m4a" data-start="0" data-duration="580.05" data-track="0"></audio>

${sceneSlots}

${sfxTracks}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = { pause() {}, seek() {}, play() {}, totalDuration: () => 580.05, duration: () => 580.05 };
    </script>
  </body>
</html>
`;

writeFileSync(join(work, 'index.html'), indexHtml, 'utf8');
console.log(`Built index.html and ${scenes.length} compositions in ${work}`);

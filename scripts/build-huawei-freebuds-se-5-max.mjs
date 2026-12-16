import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const work = 'f:/App nha lam/motion-video-demo/videos/huawei-freebuds-se-5-max';
const compDir = join(work, 'compositions');
mkdirSync(compDir, { recursive: true });

// Embed @font-face directly into every sub-comp <template><style>
const fontsCssRaw = readFileSync(join(work, 'assets/fonts/fonts-subcomp.css'), 'utf8');
const FONTS_CSS = fontsCssRaw.replace(/url\('\.\//g, "url('../assets/fonts/");

const COMMON_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg_cream: #EFE9D9;
    --bg_cream_alt: #E3DCC8;
    --ink: #0F0F0F;
    --accent_green: #136636;
    --accent_emerald: #1F8A4C;
    --accent_pink: #F06CA8;
    --accent_orange: #E85A1F;
    --orange_text: #B83B0B;
    --accent_yellow: #F5C518;
    --xray_bg: #071426;
    --xray_cyan: #38BDF8;
  }
  #root {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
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
  .cm-stage { position: absolute; inset: 0; z-index: 2; }

  /* Strict TikTok Safe Zone: y 160..1440px, upper x 120..960px, lower x 120..760px */
  .sz-top {
    position: absolute;
    left: 120px;
    top: 174px;
    width: 840px;
    display: flex;
    flex-direction: column;
    gap: 14px;
    align-items: flex-start;
  }
  .sz-botleft {
    position: absolute;
    left: 120px;
    bottom: 495px;
    width: 640px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    align-items: flex-start;
  }
  .fm-upper {
    position: absolute;
    left: 120px;
    top: 174px;
    width: 840px;
    display: flex;
    flex-direction: column;
    gap: 18px;
  }
  .fm-lower {
    position: absolute;
    left: 120px;
    top: 855px;
    width: 640px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .cm-pill {
    display: inline-flex;
    align-items: center;
    gap: 14px;
    align-self: flex-start;
    max-width: 100%;
    background: #F5C518;
    color: #0F0F0F;
    border: 4.5px solid #0F0F0F;
    border-radius: 999px;
    box-shadow: 6px 6px 0 #0F0F0F;
    font-family: "Be Vietnam Pro", sans-serif;
    font-size: 29px;
    font-weight: 900;
    line-height: 1.18;
    letter-spacing: -0.01em;
    text-transform: uppercase;
    padding: 15px 28px;
  }
  .cm-pill-sm {
    font-size: 25px;
    padding: 13px 22px;
    gap: 12px;
  }
  .cm-pill-white { background: #FFFFFF; color: #0F0F0F; }
  .cm-pill-cream { background: #EFE9D9; color: #0F0F0F; }
  .cm-pill-dark { background: #0F0F0F; color: #EFE9D9; }
  .cm-pill-dark-yellow { background: #0F0F0F; color: #F5C518; }
  .cm-pill-green { background: #136636; color: #EFE9D9; }
  .cm-pill-pink { background: #F06CA8; color: #0F0F0F; }
  .cm-pill-cyan { background: #38BDF8; color: #0F0F0F; }
  .cm-featured-pill {
    box-shadow: 8px 8px 0 #E85A1F, 8px 8px 0 3.5px #0F0F0F;
  }

  .cm-card {
    background: #FFFFFF;
    color: #0F0F0F;
    border: 4.5px solid #0F0F0F;
    border-radius: 20px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 100%;
  }
  .cm-card-cream {
    background: #EFE9D9;
    color: #0F0F0F;
    border: 4.5px solid #0F0F0F;
    border-radius: 20px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 100%;
  }
  .cm-card-yellow {
    background: #F5C518;
    color: #0F0F0F;
    border: 4.5px solid #0F0F0F;
    border-radius: 20px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 100%;
  }
  .cm-card-green {
    background: #136636;
    color: #EFE9D9;
    border: 4.5px solid #0F0F0F;
    border-radius: 20px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-width: 100%;
  }
  .cm-featured {
    border: 5px solid #0F0F0F;
    border-radius: 22px;
    box-shadow: 9px 9px 0 #E85A1F, 9px 9px 0 3.5px #0F0F0F;
  }
  .cm-mono {
    font-family: "JetBrains Mono", monospace;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    line-height: 1.25;
  }
  .cm-kicker {
    display: inline-flex;
    align-items: center;
    align-self: flex-start;
    gap: 8px;
    background: #0F0F0F;
    color: #EFE9D9;
    border-radius: 10px;
    padding: 5px 12px;
    font-family: "JetBrains Mono", monospace;
    font-size: 17px;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  .cm-head {
    font-family: "Be Vietnam Pro", sans-serif;
    font-weight: 900;
    text-transform: uppercase;
    line-height: 1.18;
    letter-spacing: -0.02em;
  }
  .fm-box {
    background: #FFFFFF;
    color: #0F0F0F;
    border: 5px solid #0F0F0F;
    border-radius: 24px;
    box-shadow: 9px 9px 0 #0F0F0F;
    position: relative;
    overflow: hidden;
  }
`;

// Crisp inline SVG icons (0 emoji anywhere!)
const SVG_METRO = `<svg width="34" height="34" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><rect x="5" y="3" width="18" height="17" rx="4" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.6"/><rect x="8" y="6" width="12" height="7" rx="1.5" fill="#38BDF8" stroke="#0F0F0F" stroke-width="2"/><circle cx="9.5" cy="16.5" r="1.5" fill="#0F0F0F"/><circle cx="18.5" cy="16.5" r="1.5" fill="#0F0F0F"/><path d="M9 20L6 25M19 20L22 25" stroke="#0F0F0F" stroke-width="2.6" stroke-linecap="round"/></svg>`;
const SVG_TAG = `<svg width="32" height="32" viewBox="0 0 26 26" fill="none" style="flex-shrink:0;"><path d="M4 13V4H13L22 13L13 22L4 13Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><circle cx="9.5" cy="9.5" r="2" fill="#0F0F0F"/></svg>`;
const SVG_FEATHER = `<svg width="32" height="32" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><circle cx="10" cy="10" r="5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/><path d="M10 15V24" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="19" cy="9" r="4.5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><path d="M19 13.5V22" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/></svg>`;
const SVG_SHIELD = `<svg width="32" height="32" viewBox="0 0 26 26" fill="none" style="flex-shrink:0;"><path d="M13 3L22 6.5V13C22 18.2 18 21.8 13 23.5C8 21.8 4 18.2 4 13V6.5L13 3Z" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M9 13L12 16L17.5 10.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_ANC_WAVE = `<svg width="32" height="32" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><circle cx="14" cy="14" r="11" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/><path d="M7 14C9 9 11 9 14 14C17 19 19 19 21 14" stroke="#0F0F0F" stroke-width="2.8" stroke-linecap="round"/></svg>`;
const SVG_SPARK = `<svg width="32" height="32" viewBox="0 0 26 26" fill="none" style="flex-shrink:0;"><path d="M13 2L15.8 10.2L24 13L15.8 15.8L13 24L10.2 15.8L2 13L10.2 10.2L13 2Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
const SVG_SLIDERS = `<svg width="32" height="32" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><path d="M5 7H23M5 14H23M5 21H23" stroke="#0F0F0F" stroke-width="2.8" stroke-linecap="round"/><circle cx="10" cy="7" r="3.2" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.4"/><circle cx="18" cy="14" r="3.2" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.4"/><circle cx="12" cy="21" r="3.2" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.4"/></svg>`;
const SVG_BT = `<svg width="32" height="32" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><rect x="3" y="3" width="22" height="22" rx="6" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.4"/><path d="M10 9L18 18L14 22V6L18 10L10 19" stroke="#0F0F0F" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_BOLT = `<svg width="32" height="32" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><path d="M15.5 3L6 15.5H13.5L12.5 25L22 12.5H14.5L15.5 3Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.4" stroke-linejoin="round"/></svg>`;
const SVG_CHECK_OK = `<svg width="34" height="34" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><circle cx="14" cy="14" r="11" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.5"/><path d="M8.5 14.5L12.2 18L19.5 10.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const SVG_CROSS_NO = `<svg width="34" height="34" viewBox="0 0 28 28" fill="none" style="flex-shrink:0;"><circle cx="14" cy="14" r="11" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/><path d="M9.5 9.5L18.5 18.5M18.5 9.5L9.5 18.5" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`;
const SVG_CHECK_SM = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" style="flex-shrink:0;"><circle cx="12" cy="12" r="10" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/><path d="M7.5 12.5L10.8 15.5L16.5 9.5" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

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
      <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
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

// ── S01: 2.00 -> 4.40 (dur 2.40) · Tier 1 · B-Roll Metro Top
scenes.push({
  id: 'scene-01', start: 2.00, dur: 2.40, label: 'S01 Metro 8h/Ngay 1 Tuan',
  html: wrapScene('scene-01', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s01_p1" class="cm-pill cm-featured-pill">${SVG_METRO}<span>METRO 8H/NGÀY · 1 TUẦN CHƯA HẾT PIN</span></div>
    </div></div>
  `, `
    gsap.set("#s01_p1", { autoAlpha: 0, y: -28, scale: 0.94 });
    tl.to("#s01_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.7)" }, 0.12)
      .to("#s01_p1", { y: -4, duration: 0.85, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.65);
  `)
});

// ── S02: 8.85 -> 14.40 (dur 5.55) · Tier 1 · A-Roll Punch20 Top + BotLeft Price
scenes.push({
  id: 'scene-02', start: 8.85, dur: 5.55, label: 'S02 Huawei FreeBuds SE 5 Max ~700K',
  html: wrapScene('scene-02', `
    .s02-title { font-size: 38px; color: #0F0F0F; line-height: 1.18; font-weight: 900; text-transform: uppercase; }
  `, `
    <div class="cm-stage">
      <div class="sz-top">
        <div id="s02_c1" class="cm-card-cream cm-featured" style="width: 100%;">
          <span class="cm-kicker">MẪU TAI NGHE</span>
          <div class="s02-title" data-var-text="brand_name">HUAWEI FREEBUDS SE 5 MAX</div>
        </div>
      </div>
      <div class="sz-botleft">
        <div id="s02_p2" class="cm-pill cm-featured-pill">${SVG_TAG}<span data-var-text="price_main">CHỈ ~700K</span></div>
      </div>
    </div>
  `, `
    gsap.set("#s02_c1", { autoAlpha: 0, y: -28, scale: 0.95 });
    gsap.set("#s02_p2", { autoAlpha: 0, x: -36, scale: 0.9 });
    tl.to("#s02_c1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, 0.15)
      .to("#s02_p2", { autoAlpha: 1, x: 0, scale: 1, duration: 0.42, ease: "back.out(1.8)" }, 3.20)
      .to("#s02_p2", { y: -4, duration: 1.0, yoyo: true, repeat: 1, ease: "sine.inOut" }, 3.70);
  `)
});

// ── S03: 14.95 -> 18.80 (dur 3.85) · Tier 1 · B-Roll In-ear 4.3g BotLeft
scenes.push({
  id: 'scene-03', start: 14.95, dur: 3.85, label: 'S03 In-Ear 4.3g Moi Ben',
  html: wrapScene('scene-03', ``, `
    <div class="cm-stage"><div class="sz-botleft">
      <div id="s03_p1" class="cm-pill cm-pill-cream cm-pill-sm">${SVG_FEATHER}<span data-var-text="weight_spec">IN-EAR · CHỈ 4,3G / BÊN</span></div>
    </div></div>
  `, `
    gsap.set("#s03_p1", { autoAlpha: 0, x: -36, scale: 0.94 });
    tl.to("#s03_p1", { autoAlpha: 1, x: 0, scale: 1, duration: 0.40, ease: "back.out(1.6)" }, 0.20)
      .to("#s03_p1", { y: -4, duration: 1.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.80);
  `)
});

// ── S04: 19.00 -> 28.53 (dur 9.53) · Tier 2 · Full Motion #1 (#71 3 Official PNGs -> #10 IP55 Shield)
scenes.push({
  id: 'scene-04', start: 19.00, dur: 9.53, label: 'S04 Full Motion 3 Mau & IP55',
  html: wrapScene('scene-04', `
    .s04-phase { position: absolute; inset: 0; }
    .s04-grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; width: 100%; }
    .s04-swatch {
      background: #FFFFFF; border: 4.5px solid #0F0F0F; border-radius: 22px;
      box-shadow: 7px 7px 0 #0F0F0F; padding: 14px 12px 16px;
      display: flex; flex-direction: column; align-items: center; gap: 12px;
    }
    .s04-pic-wrap {
      width: 100%; height: 390px; border: 3.5px solid #0F0F0F; border-radius: 16px;
      background: #EFE9D9; overflow: hidden; display: flex; align-items: center; justify-content: center;
      padding: 6px;
    }
    .s04-pic-wrap img { width: 100%; height: 100%; object-fit: contain; display: block; }
    .s04-tag {
      display: inline-flex; align-items: center; gap: 10px;
      font-family: "JetBrains Mono", monospace; font-size: 22px; font-weight: 800; color: #0F0F0F;
    }
    .s04-dot { width: 22px; height: 22px; border-radius: 999px; border: 3px solid #0F0F0F; flex-shrink: 0; }
    .s04-chipline { display: flex; gap: 12px; width: 100%; }
    .s04-chip {
      flex: 1; text-align: center; padding: 18px 12px; border: 4px solid #0F0F0F; border-radius: 16px;
      box-shadow: 5px 5px 0 #0F0F0F; background: #FFFFFF; font-size: 24px; font-weight: 900;
    }
    .s04-shield-box {
      width: 840px; height: 545px; display: flex; align-items: center; justify-content: center;
      padding: 18px;
    }
    .s04-shield-img { height: 470px; max-width: 92%; object-fit: contain; display: block; position: relative; z-index: 2; }
    .s04-ip-banner {
      display: flex; align-items: center; justify-content: space-between; gap: 16px; width: 100%;
    }
    .s04-substats { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 100%; }
    .s04-mini {
      background: #FFFFFF; border: 4px solid #0F0F0F; border-radius: 18px; box-shadow: 5px 5px 0 #0F0F0F;
      padding: 16px 18px; display: flex; flex-direction: column; gap: 6px; align-items: center; text-align: center;
    }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <!-- PHASE A: 3 Official Huawei Color Variants (#71) -->
      <div id="s04_phase_a" class="s04-phase" data-layout-allow-overlap data-layout-allow-occlusion>
        <div class="fm-upper">
          <div id="s04_hdr_a" class="cm-pill cm-pill-dark">3 MÀU SẮC CHÍNH HÃNG</div>
          <div class="s04-grid3">
            <div id="s04_c_blk" class="s04-swatch" data-layout-allow-overlap data-layout-allow-occlusion>
              <div class="s04-pic-wrap"><img id="s04_i_blk" src="../assets/illustrations/se5max_black.png" alt="Màu Đen" /></div>
              <div class="s04-tag"><span class="s04-dot" style="background:#18181A;"></span><span>ĐEN</span></div>
            </div>
            <div id="s04_c_wht" class="s04-swatch" data-layout-allow-overlap data-layout-allow-occlusion>
              <div class="s04-pic-wrap"><img id="s04_i_wht" src="../assets/illustrations/se5max_white.png" alt="Màu Trắng" /></div>
              <div class="s04-tag"><span class="s04-dot" style="background:#F7F7F4;"></span><span>TRẮNG</span></div>
            </div>
            <div id="s04_c_blu" class="s04-swatch" data-layout-allow-overlap data-layout-allow-occlusion>
              <div class="s04-pic-wrap"><img id="s04_i_blu" src="../assets/illustrations/se5max_blue.png" alt="Màu Xanh" /></div>
              <div class="s04-tag"><span class="s04-dot" style="background:#6CB4EE;"></span><span>XANH</span></div>
            </div>
          </div>
        </div>
        <div class="fm-lower">
          <div id="s04_sub_a" class="cm-card-cream" data-layout-allow-overlap data-layout-allow-occlusion>
            <span class="cm-mono" style="color:#136636;">THIẾT KẾ NẮP TRONG SUỐT</span>
            <div class="cm-head" style="font-size:32px;">3 PHIÊN BẢN MÀU NỔI BẬT</div>
          </div>
          <div class="s04-chipline" data-layout-allow-overlap data-layout-allow-occlusion>
            <div id="s04_ch_blk" class="s04-chip">MÀU ĐEN</div>
            <div id="s04_ch_wht" class="s04-chip">MÀU TRẮNG</div>
            <div id="s04_ch_blu" class="s04-chip">MÀU XANH</div>
          </div>
        </div>
      </div>

      <!-- PHASE B: IP55 Sports Shield (#10) -->
      <div id="s04_phase_b" class="s04-phase" data-layout-allow-overlap data-layout-allow-occlusion>
        <div class="fm-upper">
          <div id="s04_hdr_b" class="cm-pill cm-pill-dark">KHÁNG BỤI NƯỚC IP55</div>
          <div class="fm-box s04-shield-box" data-layout-allow-overlap data-layout-allow-occlusion>
            <svg style="position:absolute;inset:0;width:100%;height:100%;z-index:1;" viewBox="0 0 840 545" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
              <circle cx="420" cy="272" r="218" stroke="#1F8A4C" stroke-width="5" stroke-dasharray="16 12"/>
              <circle cx="420" cy="272" r="180" fill="#EFE9D9" fill-opacity="0.7"/>
            </svg>
            <img id="s04_shield" class="s04-shield-img" src="../assets/illustrations/illo_ip55_shield.png" alt="Khiên IP55" data-layout-allow-overlap data-layout-allow-occlusion />
            <svg style="position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;" viewBox="0 0 840 545" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
              <g id="s04_drops">
                <path d="M126 175C126 175 104 205 104 221C104 233 114 242 126 242C138 242 148 233 148 221C148 205 126 175 126 175Z" fill="#38BDF8" stroke="#0F0F0F" stroke-width="4.5"/>
                <path d="M150 325C150 325 133 349 133 361C133 370 140 378 150 378C160 378 167 370 167 361C167 349 150 325 150 325Z" fill="#38BDF8" stroke="#0F0F0F" stroke-width="4"/>
              </g>
              <g id="s04_dust">
                <circle cx="712" cy="185" r="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
                <circle cx="745" cy="242" r="11" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
                <circle cx="705" cy="360" r="15" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
              </g>
            </svg>
          </div>
        </div>
        <div class="fm-lower">
          <div id="s04_ip_card" class="cm-card-yellow cm-featured" style="padding:22px 26px;" data-layout-allow-overlap data-layout-allow-occlusion>
            <div class="s04-ip-banner">
              <div style="display:flex;align-items:center;gap:14px;">
                ${SVG_SHIELD}
                <span class="cm-head" style="font-size:44px;" data-var-text="ip_rating">CHUẨN IP55</span>
              </div>
              <div id="s04_ip_chk">${SVG_CHECK_OK}</div>
            </div>
          </div>
          <div id="s04_substats" class="s04-substats" data-layout-allow-overlap data-layout-allow-occlusion>
            <div class="s04-mini">
              <span class="cm-mono" style="color:#136636;">MỒ HÔI · MƯA NHẸ</span>
              <div class="cm-head" style="font-size:24px;">KHÁNG NƯỚC</div>
            </div>
            <div class="s04-mini">
              <span class="cm-mono" style="color:#B83B0B;">NGOÀI TRỜI</span>
              <div class="cm-head" style="font-size:24px;">KHÁNG BỤI</div>
            </div>
          </div>
          <div id="s04_sport" class="cm-pill cm-pill-green">YÊN TÂM TẬP THỂ THAO</div>
        </div>
      </div>
    </div>
  `, `
    const cards = ["#s04_c_blk", "#s04_c_wht", "#s04_c_blu"];
    gsap.set("#s04_hdr_a", { autoAlpha: 0, y: -24 });
    gsap.set(cards, { autoAlpha: 0, y: 36, scale: 0.94 });
    gsap.set(["#s04_sub_a", "#s04_ch_blk", "#s04_ch_wht", "#s04_ch_blu"], { autoAlpha: 0, y: 20 });
    gsap.set("#s04_phase_b", { autoAlpha: 0, x: 70 });
    gsap.set("#s04_shield", { autoAlpha: 0, scale: 0.88 });
    gsap.set(["#s04_drops", "#s04_dust"], { autoAlpha: 0 });
    gsap.set(["#s04_ip_card", "#s04_substats", "#s04_sport"], { autoAlpha: 0, y: 28 });
    gsap.set("#s04_ip_chk", { autoAlpha: 0, scale: 0.4 });

    tl.to("#s04_hdr_a", { autoAlpha: 1, y: 0, duration: 0.35, ease: "back.out(1.5)" }, 0.12)
      .to(cards, { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, stagger: 0.10, ease: "back.out(1.4)" }, 0.35)
      .to(["#s04_sub_a", "#s04_ch_blk", "#s04_ch_wht", "#s04_ch_blu"], { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.06 }, 0.65)
      // Highlight Black (1.70s), White (2.30s), Blue (2.75s)
      .to("#s04_c_blk", { y: -14, scale: 1.04, boxShadow: "9px 9px 0 #E85A1F, 9px 9px 0 3.5px #0F0F0F", duration: 0.32, ease: "back.out(1.7)" }, 1.70)
      .to("#s04_ch_blk", { backgroundColor: "#F5C518", y: -6, duration: 0.28 }, 1.70)
      .to("#s04_c_blk", { y: 0, scale: 1, boxShadow: "7px 7px 0 #0F0F0F", duration: 0.25 }, 2.22)
      .to("#s04_ch_blk", { backgroundColor: "#FFFFFF", y: 0, duration: 0.25 }, 2.22)

      .to("#s04_c_wht", { y: -14, scale: 1.04, boxShadow: "9px 9px 0 #E85A1F, 9px 9px 0 3.5px #0F0F0F", duration: 0.32, ease: "back.out(1.7)" }, 2.30)
      .to("#s04_ch_wht", { backgroundColor: "#F5C518", y: -6, duration: 0.28 }, 2.30)
      .to("#s04_c_wht", { y: 0, scale: 1, boxShadow: "7px 7px 0 #0F0F0F", duration: 0.25 }, 2.70)
      .to("#s04_ch_wht", { backgroundColor: "#FFFFFF", y: 0, duration: 0.25 }, 2.70)

      .to("#s04_c_blu", { y: -14, scale: 1.04, boxShadow: "9px 9px 0 #E85A1F, 9px 9px 0 3.5px #0F0F0F", duration: 0.32, ease: "back.out(1.7)" }, 2.75)
      .to("#s04_ch_blu", { backgroundColor: "#F5C518", y: -6, duration: 0.28 }, 2.75)

      // Phase transition 3.50s -> 3.60s
      .to("#s04_phase_a", { autoAlpha: 0, x: -75, duration: 0.28, ease: "power2.in" }, 3.45)
      .to("#s04_phase_b", { autoAlpha: 1, x: 0, duration: 0.42, ease: "power3.out" }, 3.60)
      .to("#s04_shield", { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.5)" }, 3.72)

      // 5.10s kháng nước, 5.45s kháng bụi, 5.75s IP55 checkmark slam
      .to("#s04_drops", { autoAlpha: 1, x: -24, duration: 0.45, ease: "back.out(1.8)" }, 5.10)
      .to("#s04_dust", { autoAlpha: 1, x: 24, duration: 0.45, ease: "back.out(1.8)" }, 5.45)
      .to("#s04_ip_card", { autoAlpha: 1, y: 0, duration: 0.40, ease: "back.out(1.6)" }, 5.75)
      .to("#s04_ip_chk", { autoAlpha: 1, scale: 1, duration: 0.40, ease: "back.out(2.1)" }, 5.85)
      .to("#s04_substats", { autoAlpha: 1, y: 0, duration: 0.38, ease: "back.out(1.5)" }, 6.35)
      .to("#s04_sport", { autoAlpha: 1, y: 0, duration: 0.40, ease: "back.out(1.5)" }, 8.05)
      .to("#s04_shield", { y: -8, duration: 1.25, yoyo: true, repeat: 2, ease: "sine.inOut" }, 6.10);
  `)
});

// ── S05: 28.80 -> 31.10 (dur 2.30) · Tier 1 · B-Roll ANC Intro BotLeft
scenes.push({
  id: 'scene-05', start: 28.80, dur: 2.30, label: 'S05 Chong On Chu Dong ANC',
  html: wrapScene('scene-05', ``, `
    <div class="cm-stage"><div class="sz-botleft">
      <div id="s05_p1" class="cm-pill cm-pill-dark-yellow cm-pill-sm">${SVG_ANC_WAVE}<span>CHỐNG ỒN CHỦ ĐỘNG ANC</span></div>
    </div></div>
  `, `
    gsap.set("#s05_p1", { autoAlpha: 0, y: 26, scale: 0.94 });
    tl.to("#s05_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.36, ease: "back.out(1.7)" }, 0.16);
  `)
});

// ── S06: 31.30 -> 35.00 (dur 3.70) · Tier 2 · Full Motion #2 (#72 anc-phase-canceller + M#28)
scenes.push({
  id: 'scene-06', start: 31.30, dur: 3.70, label: 'S06 ANC 52dB 4 Che Do Full Motion',
  html: wrapScene('scene-06', `
    .s06-stage { width: 840px; height: 530px; display: flex; align-items: center; justify-content: center; }
    .s06-core { height: 405px; max-width: 78%; object-fit: contain; position: relative; z-index: 3; }
    .s06-db-card { padding: 16px 22px; gap: 8px; }
    .s06-modes { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; width: 100%; }
    .s06-mchip {
      padding: 13px 16px; border: 4px solid #0F0F0F; border-radius: 16px;
      box-shadow: 5px 5px 0 #0F0F0F; background: #FFFFFF; color: #0F0F0F;
      font-size: 22px; font-weight: 900; text-transform: uppercase; text-align: center; line-height: 1.16;
    }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="fm-upper">
        <div id="s06_hdr" class="cm-pill cm-pill-dark"><span data-var-text="anc_spec">ANC 52DB · 4 CHẾ ĐỘ</span></div>
        <div class="fm-box s06-stage" data-layout-allow-overlap data-layout-allow-occlusion>
          <svg style="position:absolute;inset:0;width:100%;height:100%;z-index:1;" viewBox="0 0 840 530" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
            <!-- Left incoming noisy orange waves -->
            <g id="s06_noise_l">
              <path d="M55 150C90 150 90 380 125 380C160 380 160 150 195 150" stroke="#E85A1F" stroke-width="10" stroke-linecap="round"/>
              <path d="M35 205C70 205 70 325 105 325C140 325 140 205 175 205" stroke="#F5C518" stroke-width="8" stroke-linecap="round"/>
            </g>
            <!-- Right green phase-cancelled calm wave -->
            <g id="s06_calm_r">
              <circle cx="420" cy="265" r="195" stroke="#1F8A4C" stroke-width="6" stroke-dasharray="18 14"/>
              <circle cx="420" cy="265" r="235" stroke="#38BDF8" stroke-width="4.5" stroke-dasharray="12 12"/>
              <path d="M645 265H795" stroke="#136636" stroke-width="10" stroke-linecap="round"/>
            </g>
          </svg>
          <img id="s06_img" class="s06-core" src="../assets/illustrations/illo_anc_core.png" alt="Lõi chống ồn ANC" data-layout-allow-overlap data-layout-allow-occlusion />
        </div>
      </div>

      <div class="fm-lower">
        <div id="s06_m28" class="cm-card s06-db-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="cm-mono" style="color:#136636;">MỨC TRIỆT ỒN M#28</span>
            <span class="cm-mono" style="color:#B83B0B;">85DB → -52DB</span>
          </div>
          <svg width="590" height="84" viewBox="0 0 590 84" fill="none">
            <rect x="4" y="10" width="582" height="36" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
            <rect id="s06_bar" x="10" y="16" width="570" height="24" rx="12" fill="#136636"/>
            <text x="16" y="74" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#B83B0B">85 DB</text>
            <text x="275" y="74" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#0F0F0F">0 DB</text>
            <text x="515" y="74" font-family="JetBrains Mono" font-size="18" font-weight="800" fill="#136636">-52 DB</text>
          </svg>
        </div>

        <div class="s06-modes">
          <div id="s06_m1" class="s06-mchip">SIÊU CHỐNG ỒN</div>
          <div id="s06_m2" class="s06-mchip">THÔNG THƯỜNG</div>
          <div id="s06_m3" class="s06-mchip">ÊM ÁI</div>
          <div id="s06_m4" class="s06-mchip">THÍCH ỨNG</div>
        </div>
      </div>
    </div>
  `, `
    const chips = ["#s06_m1", "#s06_m2", "#s06_m3", "#s06_m4"];
    gsap.set("#s06_hdr", { autoAlpha: 0, y: -22 });
    gsap.set("#s06_img", { autoAlpha: 0, scale: 0.9 });
    gsap.set("#s06_calm_r", { autoAlpha: 0, scale: 0.9, svgOrigin: "420 265" });
    gsap.set("#s06_m28", { autoAlpha: 0, y: 24 });
    gsap.set("#s06_bar", { scaleX: 0.08, transformOrigin: "left center" });
    gsap.set(chips, { autoAlpha: 0, y: 18 });

    tl.to("#s06_hdr", { autoAlpha: 1, y: 0, duration: 0.32, ease: "back.out(1.6)" }, 0.12)
      .to("#s06_img", { autoAlpha: 1, scale: 1, duration: 0.38, ease: "back.out(1.5)" }, 0.18)
      .to("#s06_m28", { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" }, 0.25)
      // 0.38s "52db"
      .to("#s06_calm_r", { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.4)", svgOrigin: "420 265" }, 0.38)
      .to("#s06_bar", { scaleX: 1, duration: 0.85, ease: "power3.out" }, 0.38)
      .to("#s06_noise_l", { autoAlpha: 0.28, x: 18, duration: 0.65 }, 0.50)
      // 1.34s "4 chế độ"
      .to(chips, { autoAlpha: 1, y: 0, duration: 0.28, stagger: 0.22, ease: "back.out(1.6)" }, 1.34)
      .to("#s06_m1", { backgroundColor: "#F5C518", duration: 0.20 }, 1.38)
      .to("#s06_m2", { backgroundColor: "#F5C518", duration: 0.20 }, 1.62)
      .to("#s06_m3", { backgroundColor: "#F5C518", duration: 0.20 }, 1.88)
      .to("#s06_m4", { backgroundColor: "#F5C518", boxShadow: "7px 7px 0 #E85A1F, 7px 7px 0 3px #0F0F0F", y: -5, duration: 0.32, ease: "back.out(1.8)" }, 2.55)
      .to("#s06_img", { y: -7, duration: 1.0, yoyo: true, repeat: 1, ease: "sine.inOut" }, 1.20);
  `)
});

// ── S07: 35.25 -> 37.30 (dur 2.05) · Tier 1 · B-Roll App Adaptive ANC Top
scenes.push({
  id: 'scene-07', start: 35.25, dur: 2.05, label: 'S07 Che Do Thich Ung Tu Dong',
  html: wrapScene('scene-07', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s07_p1" class="cm-pill cm-pill-green">${SVG_SPARK}<span>CHẾ ĐỘ THÍCH ỨNG TỰ ĐỘNG</span></div>
    </div></div>
  `, `
    gsap.set("#s07_p1", { autoAlpha: 0, y: -24, scale: 0.94 });
    tl.to("#s07_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.34, ease: "back.out(1.7)" }, 0.14);
  `)
});

// ── S08: 40.75 -> 44.30 (dur 3.55) · Tier 1 · A-Roll Punch20 ~700K ANC Top
scenes.push({
  id: 'scene-08', start: 40.75, dur: 3.55, label: 'S08 ~700K Co ANC Thich Ung',
  html: wrapScene('scene-08', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s08_p1" class="cm-pill cm-featured-pill">${SVG_TAG}<span>~700K CÓ ANC THÍCH ỨNG</span></div>
    </div></div>
  `, `
    gsap.set("#s08_p1", { autoAlpha: 0, y: -24, scale: 0.92 });
    tl.to("#s08_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" }, 0.16)
      .to("#s08_p1", { y: -4, duration: 1.0, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.80);
  `)
});

// ── S09: 44.65 -> 50.30 (dur 5.65) · Tier 1 · B-Roll 3 Micro AI BotLeft
scenes.push({
  id: 'scene-09', start: 44.65, dur: 5.65, label: 'S09 3 Micro AI Loc Tap Am',
  html: wrapScene('scene-09', ``, `
    <div class="cm-stage"><div class="sz-botleft">
      <div id="s09_p1" class="cm-pill cm-pill-cream cm-pill-sm">
        <svg width="36" height="32" viewBox="0 0 36 32" fill="none" style="flex-shrink:0;">
          <rect x="2" y="10" width="6" height="12" rx="3" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="2.2"/>
          <rect x="13" y="4" width="6" height="24" rx="3" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.2"/>
          <rect x="24" y="8" width="6" height="16" rx="3" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.2"/>
        </svg>
        <span data-var-text="mic_spec">3 MICRO AI · LỌC TẠP ÂM</span>
      </div>
    </div></div>
  `, `
    gsap.set("#s09_p1", { autoAlpha: 0, x: -34, scale: 0.94 });
    tl.to("#s09_p1", { autoAlpha: 1, x: 0, scale: 1, duration: 0.40, ease: "back.out(1.6)" }, 0.20)
      .to("#s09_p1", { y: -5, duration: 1.3, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.90);
  `)
});

// ── S10: 50.55 -> 57.56 (dur 7.01) · Tier 2 · Full Motion #3 (#73 acoustic-driver-xray + M#29 live-eq-spectrum)
scenes.push({
  id: 'scene-10', start: 50.55, dur: 7.01, label: 'S10 Full Motion Driver 10mm LDAC EQ',
  html: wrapScene('scene-10', `
    .s10-xray {
      width: 840px; height: 635px;
      background: #071426;
      background-image:
        linear-gradient(to right, rgba(56, 189, 248, 0.14) 1px, transparent 1px),
        linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px);
      background-size: 44px 44px;
      border: 5px solid #0F0F0F; border-radius: 26px; box-shadow: 10px 10px 0 #0F0F0F;
      padding: 22px 26px; position: relative; overflow: hidden;
      display: flex; flex-direction: column; justify-content: space-between;
    }
    .s10-img-wrap {
      flex: 1; min-height: 0; position: relative;
      display: flex; align-items: center; justify-content: center;
    }
    .s10-drv { height: 425px; max-width: 92%; object-fit: contain; position: relative; z-index: 3; }
    .s10-ldac {
      position: absolute; right: 26px; bottom: 26px; z-index: 5;
      background: #F5C518; color: #0F0F0F; border: 4.5px solid #0F0F0F;
      border-radius: 16px; box-shadow: 6px 6px 0 #0F0F0F; padding: 10px 20px;
      font-family: "JetBrains Mono", monospace; font-size: 24px; font-weight: 800;
    }
    .s10-eq-card {
      width: 640px; background: #071426; color: #EFE9D9;
      border: 5px solid #0F0F0F; border-radius: 22px; box-shadow: 8px 8px 0 #0F0F0F;
      padding: 16px 22px; display: flex; flex-direction: column; gap: 10px;
    }
    .s10-badges { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; width: 100%; }
    .s10-badge {
      padding: 16px 18px; border: 4.5px solid #0F0F0F; border-radius: 18px;
      box-shadow: 6px 6px 0 #0F0F0F; text-align: center;
      font-size: 27px; font-weight: 900; text-transform: uppercase; line-height: 1.15;
    }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="fm-upper">
        <div class="s10-xray" data-layout-allow-overlap data-layout-allow-occlusion>
          <div style="display:flex;justify-content:space-between;align-items:center;z-index:4;">
            <div id="s10_hdr" class="cm-pill cm-pill-cyan cm-pill-sm"><span data-var-text="driver_spec">DRIVER 10MM · LDAC</span></div>
          </div>
          <div class="s10-img-wrap">
            <svg style="position:absolute;inset:0;width:100%;height:100%;z-index:2;" viewBox="0 0 780 480" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
              <circle id="s10_ring1" cx="390" cy="240" r="175" stroke="#38BDF8" stroke-width="4" stroke-dasharray="14 10"/>
              <circle id="s10_ring2" cx="390" cy="240" r="222" stroke="#38BDF8" stroke-width="3" opacity="0.55"/>
            </svg>
            <img id="s10_drv" class="s10-drv" src="../assets/illustrations/illo_driver_10mm.png" alt="Mặt cắt Driver 10mm" data-layout-allow-overlap data-layout-allow-occlusion />
          </div>
          <div id="s10_ldac" class="s10-ldac">LDAC HI-RES</div>
        </div>
      </div>

      <div class="fm-lower">
        <div id="s10_eq" class="s10-eq-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="cm-mono" style="color:#38BDF8;">M#29 PHỔ ÂM THANH</span>
            <span class="cm-mono" style="color:#F5C518;">BASS · VOCAL</span>
          </div>
          <svg width="590" height="150" viewBox="0 0 590 150" fill="none">
            <rect x="8"   y="30" width="38" height="110" rx="8" fill="#E85A1F" id="eq_b1"/>
            <rect x="64"  y="20" width="38" height="120" rx="8" fill="#E85A1F" id="eq_b2"/>
            <rect x="120" y="34" width="38" height="106" rx="8" fill="#F5C518" id="eq_b3"/>
            <rect x="176" y="48" width="38" height="92"  rx="8" fill="#F5C518" id="eq_m1"/>
            <rect x="232" y="38" width="38" height="102" rx="8" fill="#38BDF8" id="eq_m2"/>
            <rect x="288" y="34" width="38" height="106" rx="8" fill="#38BDF8" id="eq_m3"/>
            <rect x="344" y="26" width="38" height="114" rx="8" fill="#1F8A4C" id="eq_v1"/>
            <rect x="400" y="18" width="38" height="122" rx="8" fill="#1F8A4C" id="eq_v2"/>
            <rect x="456" y="28" width="38" height="112" rx="8" fill="#38BDF8" id="eq_h1"/>
            <rect x="512" y="44" width="38" height="96"  rx="8" fill="#38BDF8" id="eq_h2"/>
          </svg>
        </div>
        <div class="s10-badges">
          <div id="s10_bass" class="s10-badge" style="background:#F5C518;color:#0F0F0F;box-shadow:7px 7px 0 #E85A1F, 7px 7px 0 3px #0F0F0F;">BASS CĂNG</div>
          <div id="s10_voc" class="s10-badge" style="background:#136636;color:#EFE9D9;">VOCAL RÕ</div>
        </div>
      </div>
    </div>
  `, `
    const bars = ["#eq_b1","#eq_b2","#eq_b3","#eq_m1","#eq_m2","#eq_m3","#eq_v1","#eq_v2","#eq_h1","#eq_h2"];
    gsap.set(["#s10_hdr", "#s10_drv", "#s10_eq"], { autoAlpha: 0 });
    gsap.set("#s10_ldac", { autoAlpha: 0, scale: 0.5, rotation: -6 });
    gsap.set(["#s10_bass", "#s10_voc"], { autoAlpha: 0, y: 24, scale: 0.92 });
    gsap.set(bars, { scaleY: 0.25, transformOrigin: "bottom center" });

    tl.to("#s10_hdr", { autoAlpha: 1, duration: 0.32 }, 0.15)
      .to("#s10_drv", { autoAlpha: 1, duration: 0.42 }, 0.22)
      .to("#s10_eq", { autoAlpha: 1, duration: 0.35 }, 0.35)
      // 1.15s "driver động 10mm"
      .to(["#s10_ring1", "#s10_ring2"], { scale: 1.07, duration: 0.6, yoyo: true, repeat: 4, stagger: 0.12, ease: "sine.inOut", svgOrigin: "390 240" }, 1.15)
      .to(bars, { scaleY: 0.62, duration: 0.45, stagger: 0.04, ease: "power2.out" }, 1.30)
      // 2.95s "codec LDAC"
      .to("#s10_ldac", { autoAlpha: 1, scale: 1, rotation: -4, duration: 0.42, ease: "back.out(2.0)" }, 2.95)
      // 5.25s "bass căng"
      .to("#s10_bass", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" }, 5.25)
      .to(["#eq_b1","#eq_b2","#eq_b3"], { scaleY: 1, duration: 0.35, yoyo: true, repeat: 1, stagger: 0.05, ease: "power2.out" }, 5.25)
      // 6.00s "vocal rõ"
      .to("#s10_voc", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" }, 6.00)
      .to(["#eq_v1","#eq_v2","#eq_m3"], { scaleY: 1, duration: 0.38, stagger: 0.05, ease: "power2.out" }, 6.00)
      .to("#s10_drv", { y: -7, duration: 1.3, yoyo: true, repeat: 2, ease: "sine.inOut" }, 1.00);
  `)
});

// ── S11: 58.20 -> 63.60 (dur 5.40) · Tier 1 · B-Roll App 10-band EQ Top
scenes.push({
  id: 'scene-11', start: 58.20, dur: 5.40, label: 'S11 Tuy Chinh EQ Trong App',
  html: wrapScene('scene-11', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s11_p1" class="cm-pill">${SVG_SLIDERS}<span>TÙY CHỈNH EQ TRONG APP</span></div>
    </div></div>
  `, `
    gsap.set("#s11_p1", { autoAlpha: 0, y: -24, scale: 0.94 });
    tl.to("#s11_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.7)" }, 0.20)
      .to("#s11_p1", { y: -4, duration: 1.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, 1.00);
  `)
});

// ── S12: 67.25 -> 72.40 (dur 5.15) · Tier 1 · B-Roll App Touch & Find Top
scenes.push({
  id: 'scene-12', start: 67.25, dur: 5.15, label: 'S12 Huawei Audio Connect App',
  html: wrapScene('scene-12', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s12_c1" class="cm-card-cream cm-featured" style="width: 100%;">
        <span class="cm-kicker">HUAWEI AUDIO CONNECT</span>
        <div class="cm-head" style="font-size: 32px;">CẢM ỨNG &amp; TÌM TAI NGHE</div>
      </div>
    </div></div>
  `, `
    gsap.set("#s12_c1", { autoAlpha: 0, y: -26, scale: 0.94 });
    tl.to("#s12_c1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.40, ease: "back.out(1.6)" }, 0.20)
      .to("#s12_c1", { y: -4, duration: 1.3, yoyo: true, repeat: 1, ease: "sine.inOut" }, 1.10);
  `)
});

// ── S13: 75.20 -> 79.75 (dur 4.55) · Tier 2 · Full Motion #4 (LDAC: iPhone X vs Android V)
scenes.push({
  id: 'scene-13', start: 75.20, dur: 4.55, label: 'S13 Full Motion LDAC iPhone vs Android',
  html: wrapScene('scene-13', `
    .s13-stage { width: 840px; height: 530px; display: flex; align-items: center; justify-content: center; padding: 18px; }
    .s13-img { height: 475px; max-width: 92%; object-fit: contain; display: block; }
    .s13-duel { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; width: 100%; }
    .s13-col {
      padding: 34px 18px; min-height: 290px; border: 5px solid #0F0F0F; border-radius: 22px;
      box-shadow: 7px 7px 0 #0F0F0F; display: flex; flex-direction: column;
      align-items: center; justify-content: center; text-align: center; gap: 14px;
    }
    .s13-os { font-size: 36px; font-weight: 900; text-transform: uppercase; line-height: 1.15; }
    .s13-res { font-family: "JetBrains Mono", monospace; font-size: 22px; font-weight: 800; }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="fm-upper">
        <div id="s13_hdr" class="cm-pill cm-pill-dark">LƯU Ý HỖ TRỢ LDAC</div>
        <div class="fm-box s13-stage">
          <img id="s13_img" class="s13-img" src="../assets/illustrations/illo_phones_duel.png" alt="So sánh iPhone và Android" />
        </div>
      </div>
      <div class="fm-lower">
        <div class="s13-duel">
          <div id="s13_ios" class="s13-col" style="background:#FFFFFF;color:#0F0F0F;">
            <div id="s13_x">${SVG_CROSS_NO}</div>
            <div class="s13-os">IPHONE</div>
            <div class="s13-res" style="color:#B83B0B;">KHÔNG LDAC</div>
          </div>
          <div id="s13_and" class="s13-col" style="background:#136636;color:#EFE9D9;">
            <div id="s13_v">${SVG_CHECK_OK}</div>
            <div class="s13-os">ANDROID</div>
            <div class="s13-res" style="color:#F5C518;">CÓ LDAC</div>
          </div>
        </div>
        <div id="s13_note" class="cm-pill cm-pill-cream cm-pill-sm">IOS CHẠY AAC · ANDROID BẬT LDAC HI-RES</div>
      </div>
    </div>
  `, `
    gsap.set("#s13_hdr", { autoAlpha: 0, y: -22 });
    gsap.set("#s13_img", { autoAlpha: 0, scale: 0.92 });
    gsap.set(["#s13_ios", "#s13_and", "#s13_note"], { autoAlpha: 0, y: 26, scale: 0.92 });
    gsap.set(["#s13_x", "#s13_v"], { scale: 0.5 });

    tl.to("#s13_hdr", { autoAlpha: 1, y: 0, duration: 0.34, ease: "back.out(1.6)" }, 0.15)
      .to("#s13_img", { autoAlpha: 1, scale: 1, duration: 0.42, ease: "back.out(1.4)" }, 0.22)
      // 1.70s "iPhone"
      .to("#s13_ios", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" }, 1.70)
      .to("#s13_x", { scale: 1, duration: 0.36, ease: "back.out(2.2)" }, 1.76)
      // 3.20s "Android"
      .to("#s13_and", { autoAlpha: 1, y: 0, scale: 1, boxShadow: "8px 8px 0 #F5C518, 8px 8px 0 3px #0F0F0F", duration: 0.40, ease: "back.out(1.8)" }, 3.20)
      .to("#s13_v", { scale: 1, duration: 0.38, ease: "back.out(2.2)" }, 3.26)
      .to("#s13_note", { autoAlpha: 1, y: 0, scale: 1, duration: 0.35 }, 3.45)
      .to("#s13_img", { y: -7, duration: 1.2, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.90);
  `)
});

// ── S14: 80.00 -> 83.35 (dur 3.35) · Tier 1 · B-Roll App BT Dual Pair Top
scenes.push({
  id: 'scene-14', start: 80.00, dur: 3.35, label: 'S14 Bluetooth 6.0 2 Thiet Bi',
  html: wrapScene('scene-14', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s14_p1" class="cm-pill">${SVG_BT}<span data-var-text="bt_spec">BLUETOOTH 6.0 · 2 THIẾT BỊ</span></div>
    </div></div>
  `, `
    gsap.set("#s14_p1", { autoAlpha: 0, y: -24, scale: 0.94 });
    tl.to("#s14_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.36, ease: "back.out(1.7)" }, 0.20)
      .to("#s14_p1", { y: -4, duration: 1.0, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.80);
  `)
});

// ── S15: 83.60 -> 89.80 (dur 6.20) · Tier 2 · Full Motion #5 (#74 dual-device-bluetooth-bridge + M#30)
scenes.push({
  id: 'scene-15', start: 83.60, dur: 6.20, label: 'S15 Full Motion Bluetooth 6.0 Da Diem',
  html: wrapScene('scene-15', `
    .s15-rig { width: 840px; height: 550px; background: #FFFFFF; }
    .s15-laptop { position: absolute; left: 46px; top: 32px; width: 320px; height: auto; z-index: 2; }
    .s15-phone  { position: absolute; right: 64px; top: 32px; width: 158px; height: auto; z-index: 2; }
    .s15-buds   { position: absolute; left: 290px; bottom: 20px; width: 260px; height: auto; z-index: 3; }
    .s15-sw-row { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; width: 100%; }
    .s15-sw {
      padding: 28px 18px; min-height: 220px; border: 5px solid #0F0F0F; border-radius: 22px;
      box-shadow: 7px 7px 0 #0F0F0F; background: #FFFFFF; color: #0F0F0F;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 12px; text-align: center;
    }
    .s15-tag {
      background: #0F0F0F; color: #EFE9D9; border-radius: 999px; padding: 4px 14px;
      font-family: "JetBrains Mono", monospace; font-size: 16px; font-weight: 800;
    }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="fm-upper">
        <div id="s15_hdr" class="cm-pill cm-pill-dark">BLUETOOTH 6.0 ĐA ĐIỂM</div>
        <div class="fm-box s15-rig" data-layout-allow-overlap data-layout-allow-occlusion>
          <img id="s15_laptop" class="s15-laptop" src="../assets/illustrations/illo_laptop.png" alt="Laptop" data-layout-allow-overlap data-layout-allow-occlusion />
          <img id="s15_phone" class="s15-phone" src="../assets/illustrations/illo_phone_pink.png" alt="Smartphone" data-layout-allow-overlap data-layout-allow-occlusion />
          <img id="s15_buds" class="s15-buds" src="../assets/illustrations/se5max_white.png" alt="FreeBuds SE 5 Max" data-layout-allow-overlap data-layout-allow-occlusion />
          <svg style="position:absolute;inset:0;width:840px;height:550px;z-index:4;pointer-events:none;" viewBox="0 0 840 550" fill="none" data-layout-allow-overlap data-layout-allow-occlusion>
            <!-- Static guide arcs -->
            <path d="M375 345 C300 310 265 265 245 210" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
            <path d="M465 345 C545 310 605 265 650 210" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="10 10" stroke-linecap="round"/>
            <!-- Animated active signal arcs -->
            <path id="s15_arc_l" d="M375 345 C300 310 265 265 245 210" stroke="#E85A1F" stroke-width="9" stroke-linecap="round" stroke-dasharray="220" stroke-dashoffset="220"/>
            <path id="s15_arc_r" d="M465 345 C545 310 605 265 650 210" stroke="#1F8A4C" stroke-width="9" stroke-linecap="round" stroke-dasharray="260" stroke-dashoffset="260"/>
            <!-- Hub nodes -->
            <circle cx="375" cy="345" r="11" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <circle cx="465" cy="345" r="11" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <circle id="s15_node_l" cx="245" cy="210" r="14" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
            <circle id="s15_node_r" cx="650" cy="210" r="14" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="4"/>
          </svg>
        </div>
      </div>
      <div class="fm-lower">
        <div class="s15-sw-row">
          <div id="s15_sw_l" class="s15-sw">
            <span class="s15-tag">KÊNH 1</span>
            <div class="cm-head" style="font-size:32px;">LAPTOP</div>
            <span class="cm-mono" style="color:#0F0F0F;">LÀM VIỆC</span>
          </div>
          <div id="s15_sw_r" class="s15-sw">
            <span class="s15-tag" style="background:#136636;">KÊNH 2</span>
            <div class="cm-head" style="font-size:32px;">ĐIỆN THOẠI</div>
            <span class="cm-mono" style="color:#0F0F0F;">NGHE GỌI</span>
          </div>
        </div>
        <div id="s15_chip" class="cm-pill cm-pill-cream">CHUYỂN MẠCH TỨC THÌ · 2 THIẾT BỊ</div>
      </div>
    </div>
  `, `
    gsap.set("#s15_hdr", { autoAlpha: 0, y: -22 });
    gsap.set(["#s15_laptop", "#s15_phone", "#s15_buds"], { autoAlpha: 0, scale: 0.92 });
    gsap.set("#s15_node_l", { scale: 0.6, svgOrigin: "245 210" });
    gsap.set("#s15_node_r", { scale: 0.6, svgOrigin: "650 210" });
    gsap.set(["#s15_sw_l", "#s15_sw_r", "#s15_chip"], { autoAlpha: 0, y: 20 });

    tl.to("#s15_hdr", { autoAlpha: 1, y: 0, duration: 0.34, ease: "back.out(1.6)" }, 0.15)
      .to(["#s15_buds", "#s15_laptop", "#s15_phone"], { autoAlpha: 1, scale: 1, duration: 0.38, stagger: 0.10, ease: "back.out(1.4)" }, 0.22)
      .to(["#s15_sw_l", "#s15_sw_r", "#s15_chip"], { autoAlpha: 1, y: 0, duration: 0.35, stagger: 0.08 }, 0.55)
      // 1.75s "trên laptop"
      .to("#s15_arc_l", { strokeDashoffset: 0, duration: 0.55, ease: "power2.out" }, 1.75)
      .to("#s15_node_l", { scale: 1.25, duration: 0.32, ease: "back.out(1.8)", svgOrigin: "245 210" }, 1.85)
      .to("#s15_sw_l", { backgroundColor: "#F5C518", y: -8, boxShadow: "8px 8px 0 #E85A1F, 8px 8px 0 3px #0F0F0F", duration: 0.35, ease: "back.out(1.7)" }, 1.78)
      // 2.85s "trên điện thoại"
      .to("#s15_arc_r", { strokeDashoffset: 0, duration: 0.55, ease: "power2.out" }, 2.85)
      .to("#s15_node_r", { scale: 1.25, duration: 0.32, ease: "back.out(1.8)", svgOrigin: "650 210" }, 2.95)
      .to("#s15_sw_r", { backgroundColor: "#F5C518", y: -8, boxShadow: "8px 8px 0 #136636, 8px 8px 0 3px #0F0F0F", duration: 0.35, ease: "back.out(1.7)" }, 2.88)
      // Living idles
      .to("#s15_laptop", { y: -7, duration: 1.4, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.90)
      .to("#s15_phone",  { y: -6, duration: 1.6, yoyo: true, repeat: 2, ease: "sine.inOut" }, 1.00)
      .to("#s15_buds",   { y: -8, duration: 1.3, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.85);
  `)
});

// ── S16: 90.40 -> 98.70 (dur 8.30) · Tier 1 · A-Roll + Punch20 10h vs 7h Top
scenes.push({
  id: 'scene-16', start: 90.40, dur: 8.30, label: 'S16 Pin Lien Tuc 10h vs 7h',
  html: wrapScene('scene-16', `
    .s16-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; width: 100%; }
    .s16-val { font-size: 46px; font-weight: 900; color: #0F0F0F; line-height: 1.12; text-transform: uppercase; }
  `, `
    <div class="cm-stage"><div class="sz-top">
      <div class="s16-grid">
        <div id="s16_c1" class="cm-card-yellow cm-featured" style="align-items:center;text-align:center;">
          <span class="cm-mono" style="color:#0F0F0F;">TẮT ANC</span>
          <div class="s16-val" data-var-text="pin_anc_off">10 GIỜ</div>
        </div>
        <div id="s16_c2" class="cm-card-cream" style="align-items:center;text-align:center;">
          <span class="cm-mono" style="color:#136636;">BẬT ANC</span>
          <div class="s16-val" data-var-text="pin_anc_on">7 GIỜ</div>
        </div>
      </div>
    </div></div>
  `, `
    gsap.set(["#s16_c1", "#s16_c2"], { autoAlpha: 0, y: -28, scale: 0.9 });
    // 1.60s "10 tiếng ... tắt ANC", 6.05s "7 tiếng ... bật ANC"
    tl.to("#s16_c1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.7)" }, 1.60)
      .to("#s16_c2", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.7)" }, 6.05);
  `)
});

// ── S17: 98.93 -> 106.00 (dur 7.07) · Tier 2 · Full Motion #6 (#18 Odometer 80h + Fast Charge)
scenes.push({
  id: 'scene-17', start: 98.93, dur: 7.07, label: 'S17 Full Motion Pin 80h & Sac Nhanh',
  html: wrapScene('scene-17', `
    .s17-stage { width: 840px; height: 525px; display: flex; align-items: center; justify-content: center; padding: 16px; }
    .s17-case { height: 465px; max-width: 92%; object-fit: contain; display: block; }
    .s17-odo-card { padding: 24px 26px; gap: 14px; }
    .s17-odo-row { display: flex; align-items: center; gap: 16px; }
    .s17-reel-win {
      box-sizing: content-box;
      width: 86px; height: 112px; overflow: hidden;
      border: 4.5px solid #0F0F0F; border-radius: 16px;
      background: #0F0F0F; color: #F5C518; position: relative;
    }
    .s17-reel-col {
      display: flex; flex-direction: column; align-items: center;
      font-family: "JetBrains Mono", monospace; font-size: 74px; font-weight: 800; line-height: 112px;
    }
    .s17-reel-col div { height: 112px; line-height: 112px; text-align: center; }
    .s17-unit { font-size: 66px; font-weight: 900; color: #0F0F0F; line-height: 1.05; }
    .s17-fast { padding: 22px 24px; gap: 14px; }
    .s17-track {
      width: 100%; height: 32px; border: 4px solid #0F0F0F; border-radius: 999px;
      background: #FFFFFF; overflow: hidden; padding: 3px;
    }
    .s17-fill { width: 100%; height: 100%; border-radius: 999px; background: #1F8A4C; }
  `, `
    <div class="ground-cream"></div>
    <div class="cm-stage">
      <div class="fm-upper">
        <div id="s17_hdr" class="cm-pill cm-pill-dark">PIN TỐI ĐA KÈM HỘP SẠC</div>
        <div class="fm-box s17-stage">
          <img id="s17_case" class="s17-case" src="../assets/illustrations/illo_battery_case.png" alt="Hộp sạc Huawei FreeBuds SE 5 Max" />
        </div>
      </div>

      <div class="fm-lower">
        <div id="s17_odo" class="cm-card s17-odo-card">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="cm-mono" style="color:#136636;" data-var-text="pin_total">TỐI ĐA 80 GIỜ</span>
            <span id="s17_anc_chip" class="cm-mono" style="color:#0F0F0F;background:#EFE9D9;border:2.5px solid #0F0F0F;border-radius:999px;padding:3px 10px;">TẮT ANC</span>
          </div>
          <div class="s17-odo-row">
            <div class="s17-reel-win">
              <div id="s17_tens" class="s17-reel-col">
                <div>0</div><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div><div>7</div><div>8</div>
              </div>
            </div>
            <div class="s17-reel-win">
              <div id="s17_ones" class="s17-reel-col"><div>0</div><div>5</div><div>0</div></div>
            </div>
            <div class="s17-unit">GIỜ</div>
          </div>
        </div>

        <div id="s17_fast" class="cm-card-yellow cm-featured s17-fast">
          <div style="display:flex;align-items:center;gap:12px;">
            ${SVG_BOLT}
            <div class="cm-head" style="font-size:29px;" data-var-text="fast_charge">SẠC 10 PHÚT → +4 GIỜ</div>
          </div>
          <div class="s17-track"><div id="s17_fill" class="s17-fill"></div></div>
        </div>
      </div>
    </div>
  `, `
    gsap.set("#s17_hdr", { autoAlpha: 0, y: -22 });
    gsap.set("#s17_case", { autoAlpha: 0, scale: 0.90 });
    gsap.set("#s17_odo", { autoAlpha: 0, y: 24 });
    gsap.set("#s17_anc_chip", { autoAlpha: 0, scale: 0.8 });
    gsap.set("#s17_tens", { y: 0 });
    gsap.set("#s17_ones", { y: 0 });
    gsap.set("#s17_fast", { autoAlpha: 0, y: 24, scale: 0.94 });
    gsap.set("#s17_fill", { scaleX: 0.14, transformOrigin: "left center" });

    tl.to("#s17_hdr", { autoAlpha: 1, y: 0, duration: 0.34, ease: "back.out(1.6)" }, 0.15)
      .to("#s17_case", { autoAlpha: 1, scale: 1, duration: 0.42, ease: "back.out(1.4)" }, 0.22)
      .to("#s17_odo", { autoAlpha: 1, y: 0, duration: 0.38, ease: "back.out(1.5)" }, 0.35)
      // 1.15s..1.90s odometer roll -> 80 GIỜ (8 * 112 = 896, 2 * 112 = 224)
      .to("#s17_tens", { y: -896, duration: 0.90, ease: "power3.out" }, 1.15)
      .to("#s17_ones", { y: -224, duration: 0.90, ease: "power3.out" }, 1.15)
      // 3.95s "cùng hộp sạc và tắt ANC"
      .to("#s17_anc_chip", { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(1.7)" }, 3.95)
      // 5.65s "chỉ cần sạc nhanh 10 phút -> +4 giờ"
      .to("#s17_fast", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" }, 5.65)
      .to("#s17_fill", { scaleX: 1, duration: 0.72, ease: "power2.out" }, 5.95)
      .to("#s17_case", { y: -8, duration: 1.35, yoyo: true, repeat: 2, ease: "sine.inOut" }, 0.90);
  `)
});

// ── S18: 106.25 -> 109.10 (dur 2.85) · Tier 1 · B-Roll USB-C Fast Charge BotLeft
scenes.push({
  id: 'scene-18', start: 106.25, dur: 2.85, label: 'S18 Sac Nhanh USB-C +4 Gio',
  html: wrapScene('scene-18', ``, `
    <div class="cm-stage"><div class="sz-botleft">
      <div id="s18_p1" class="cm-pill cm-pill-sm cm-featured-pill">${SVG_BOLT}<span>SẠC NHANH USB-C · +4 GIỜ</span></div>
    </div></div>
  `, `
    gsap.set("#s18_p1", { autoAlpha: 0, x: -32, scale: 0.94 });
    tl.to("#s18_p1", { autoAlpha: 1, x: 0, scale: 1, duration: 0.36, ease: "back.out(1.8)" }, 0.18);
  `)
});

// ── S19: 109.50 -> 118.60 (dur 9.10) · Tier 1 · B-Roll Metro Focus BotLeft
scenes.push({
  id: 'scene-19', start: 109.50, dur: 9.10, label: 'S19 Metro On Ao Can Tap Trung',
  html: wrapScene('scene-19', ``, `
    <div class="cm-stage"><div class="sz-botleft">
      <div id="s19_c1" class="cm-card-cream cm-featured" style="width: 100%;">
        <div style="display:flex;align-items:center;gap:12px;">
          ${SVG_METRO}
          <span class="cm-mono" style="color:#136636;">TRẢI NGHIỆM THỰC TẾ</span>
        </div>
        <div class="cm-head" style="font-size: 30px;">METRO ỒN ÀO → CẦN TẬP TRUNG</div>
      </div>
    </div></div>
  `, `
    gsap.set("#s19_c1", { autoAlpha: 0, y: 26, scale: 0.94 });
    tl.to("#s19_c1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, 0.25)
      .to("#s19_c1", { y: -5, duration: 1.5, yoyo: true, repeat: 3, ease: "sine.inOut" }, 1.20);
  `)
});

// ── S20: 130.00 -> 134.00 (dur 4.00) · Tier 1 · A-Roll Verdict Price Top
scenes.push({
  id: 'scene-20', start: 130.00, dur: 4.00, label: 'S20 Gia Chi ~600-700K',
  html: wrapScene('scene-20', ``, `
    <div class="cm-stage"><div class="sz-top">
      <div id="s20_p1" class="cm-pill cm-featured-pill">${SVG_TAG}<span data-var-text="price_verdict">GIÁ CHỈ ~600–700K</span></div>
    </div></div>
  `, `
    gsap.set("#s20_p1", { autoAlpha: 0, y: -26, scale: 0.92 });
    tl.to("#s20_p1", { autoAlpha: 1, y: 0, scale: 1, duration: 0.38, ease: "back.out(1.8)" }, 0.20)
      .to("#s20_p1", { y: -4, duration: 1.1, yoyo: true, repeat: 1, ease: "sine.inOut" }, 0.85);
  `)
});

// ── S21: 134.30 -> 144.10 (dur 9.80) · Tier 1 · Recap Montage 4-Pill Checklist Top
scenes.push({
  id: 'scene-21', start: 134.30, dur: 9.80, label: 'S21 Recap 4 Tinh Nang Top Checklist',
  html: wrapScene('scene-21', `
    .s21-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; width: 840px; }
    .s21-item {
      display: flex; align-items: center; justify-content: space-between; gap: 12px;
      background: #EFE9D9; color: #0F0F0F;
      border: 4.5px solid #0F0F0F; border-radius: 999px; box-shadow: 5px 5px 0 #0F0F0F;
      padding: 13px 22px; font-family: "Be Vietnam Pro", sans-serif;
      font-size: 25px; font-weight: 900; text-transform: uppercase; line-height: 1.15;
    }
  `, `
    <div class="cm-stage"><div class="sz-top">
      <div class="s21-grid">
        <div id="s21_k1" class="s21-item"><span>ANC 52DB</span><span id="s21_i1">${SVG_CHECK_SM}</span></div>
        <div id="s21_k2" class="s21-item"><span>10MM · LDAC</span><span id="s21_i2">${SVG_CHECK_SM}</span></div>
        <div id="s21_k3" class="s21-item"><span>BT 6.0 · 2 MÁY</span><span id="s21_i3">${SVG_CHECK_SM}</span></div>
        <div id="s21_k4" class="s21-item"><span>APP RIÊNG</span><span id="s21_i4">${SVG_CHECK_SM}</span></div>
      </div>
    </div></div>
  `, `
    const items = ["#s21_k1", "#s21_k2", "#s21_k3", "#s21_k4"];
    const ticks = ["#s21_i1", "#s21_i2", "#s21_i3", "#s21_i4"];
    gsap.set(items, { autoAlpha: 0, y: -18 });
    gsap.set(ticks, { autoAlpha: 0, scale: 0.4 });

    tl.to(items, { autoAlpha: 0.88, y: 0, duration: 0.34, stagger: 0.08, ease: "power2.out" }, 0.25)
      // Voice cues: 3.50s (chống ồn), 4.40s (chất âm hay), 6.85s (2 thiết bị), 8.20s (app)
      .to("#s21_k1", { autoAlpha: 1, backgroundColor: "#F5C518", scale: 1.03, duration: 0.30, ease: "back.out(1.8)" }, 3.50)
      .to("#s21_i1", { autoAlpha: 1, scale: 1, duration: 0.32, ease: "back.out(2.0)" }, 3.56)
      .to("#s21_k2", { autoAlpha: 1, backgroundColor: "#F5C518", scale: 1.03, duration: 0.30, ease: "back.out(1.8)" }, 4.40)
      .to("#s21_i2", { autoAlpha: 1, scale: 1, duration: 0.32, ease: "back.out(2.0)" }, 4.46)
      .to("#s21_k3", { autoAlpha: 1, backgroundColor: "#F5C518", scale: 1.03, duration: 0.30, ease: "back.out(1.8)" }, 6.85)
      .to("#s21_i3", { autoAlpha: 1, scale: 1, duration: 0.32, ease: "back.out(2.0)" }, 6.91)
      .to("#s21_k4", { autoAlpha: 1, backgroundColor: "#F5C518", scale: 1.03, duration: 0.30, ease: "back.out(1.8)" }, 8.20)
      .to("#s21_i4", { autoAlpha: 1, scale: 1, duration: 0.32, ease: "back.out(2.0)" }, 8.26);
  `)
});

// Write all 21 composition HTML files
for (const s of scenes) {
  writeFileSync(join(compDir, `${s.id}.html`), s.html, 'utf8');
}

// Write root index.html
const varsList = [
  ['brand_name',   'Tên sản phẩm',          'HUAWEI FREEBUDS SE 5 MAX'],
  ['price_main',   'Giá nổi bật (mở đầu)',  'CHỈ ~700K'],
  ['weight_spec',  'Trọng lượng tai nghe',   'IN-EAR · CHỈ 4,3G / BÊN'],
  ['ip_rating',    'Chuẩn kháng nước bụi',  'CHUẨN IP55'],
  ['anc_spec',     'Thông số chống ồn ANC', 'ANC 52DB · 4 CHẾ ĐỘ'],
  ['mic_spec',     'Hệ thống micro đàm thoại', '3 MICRO AI · LỌC TẠP ÂM'],
  ['driver_spec',  'Driver & Codec',        'DRIVER 10MM · LDAC'],
  ['bt_spec',      'Bluetooth đa thiết bị', 'BLUETOOTH 6.0 · 2 THIẾT BỊ'],
  ['pin_anc_off',  'Pin liên tục tắt ANC',  '10 GIỜ'],
  ['pin_anc_on',   'Pin liên tục bật ANC',  '7 GIỜ'],
  ['pin_total',    'Pin tối đa kèm hộp sạc', 'TỐI ĐA 80 GIỜ'],
  ['fast_charge',  'Thông số sạc nhanh',    'SẠC 10 PHÚT → +4 GIỜ'],
  ['price_verdict','Mức giá tổng kết',      'GIÁ CHỈ ~600–700K'],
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
    <title>Huawei FreeBuds SE 5 Max — 9:16 Creative Mode</title>
    <link rel="stylesheet" href="assets/fonts/fonts-root.css" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100%; height: 100%; background: transparent; overflow: hidden; }
      #main { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: transparent; }
      .scene-slot { position: absolute; inset: 0; width: 1080px; height: 1920px; }
    </style>
  </head>
  <body>
    <div
      id="main"
      data-composition-id="main"
      data-no-timeline
      data-composition-variables='${JSON.stringify(varsList)}'
      data-start="0"
      data-duration="154.42"
      data-width="1080"
      data-height="1920"
    >
      <audio id="voice_master" src="assets/voice-master.m4a" data-start="0" data-duration="154.42" data-track="0"></audio>

${sceneSlots}

${sfxTracks}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      window.__timelines["main"] = { pause() {}, seek() {}, play() {}, totalDuration: () => 154.42, duration: () => 154.42 };
    </script>
  </body>
</html>
`;

writeFileSync(join(work, 'index.html'), indexHtml, 'utf8');
console.log(`Built index.html and ${scenes.length} compositions in ${work}`);

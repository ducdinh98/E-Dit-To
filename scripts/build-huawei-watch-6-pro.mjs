import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const projDir = 'F:/App nha lam/motion-video-demo/videos/huawei-watch-6-pro';
const compDir = join(projDir, 'compositions');
mkdirSync(compDir, { recursive: true });
for (const f of readdirSync(compDir)) {
  if (f.endsWith('.html')) unlinkSync(join(compDir, f));
}

const TOTAL_DUR = 992.825167;

// Embed @font-face directly inside every sub-composition <style> (resolves cleanly for both hyperframes check & export_premiere_alpha)
const subcompFontCss = readFileSync(join(projDir, 'assets/fonts/fonts-subcomp.css'), 'utf8')
  .replaceAll("url('./", "url('../assets/fonts/");

const VARIABLES = [
  { id: 'product_name', type: 'string', label: 'Tên sản phẩm', default: 'HUAWEI WATCH 6 PRO' },
  { id: 'price_yt', type: 'string', label: 'Cảnh 2: Giá YouTube Voucher -20%', default: '~12.300.000Đ' },
  { id: 'price_store', type: 'string', label: 'Cảnh 2: Giá Cửa hàng (2 bản)', default: '12.490.000Đ' },
  { id: 'price_standard', type: 'string', label: 'Cảnh 26: Giá Watch 6 Thường', default: '~9.500.000Đ · SỨC KHỎE 1:1' },
  { id: 'savings_amount', type: 'string', label: 'Cảnh 3: Tiết kiệm khi chọn bản thường', default: 'TIẾT KIỆM ~3 TRIỆU' },
  { id: 'verdict_stamp', type: 'string', label: 'Cảnh 26: Con dấu chốt Verdict', default: 'XỨNG ĐÁNG!' },
  { id: 'bg_cream', type: 'color', label: 'Màu nền giấy kem', default: '#EFE9D9' },
  { id: 'accent_green', type: 'color', label: 'Màu nhấn Xanh đậm AA', default: '#136636' },
  { id: 'accent_pink', type: 'color', label: 'Màu nhấn Hồng', default: '#F06CA8' },
  { id: 'accent_orange', type: 'color', label: 'Màu bóng cứng Cam', default: '#E85A1F' },
  { id: 'accent_yellow', type: 'color', label: 'Màu nhấn Vàng', default: '#F5C518' },
];

// Inline SVGs (zero Unicode emoji)
const SVG_CHECK = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_CROSS = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><line x1="5" y1="5" x2="19" y2="19"/><line x1="19" y1="5" x2="5" y2="19"/></svg>`;
const SVG_BOLT = `<svg width="22" height="22" viewBox="0 0 24 24" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="1.5" stroke-linejoin="round" style="flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;
const SVG_DOT = (fill = '#0F0F0F') => `<svg width="14" height="14" viewBox="0 0 16 16" style="flex-shrink:0;"><circle cx="8" cy="8" r="6" fill="${fill}" stroke="#0F0F0F" stroke-width="2"/></svg>`;

const COMMON_CSS = `
${subcompFontCss}
  * { box-sizing: border-box; margin: 0; padding: 0; }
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
    width: 1920px;
    height: 1080px;
    background: var(--bg_cream, #EFE9D9);
    background-image:
      linear-gradient(to right, rgba(15, 15, 15, 0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15, 15, 15, 0.055) 1px, transparent 1px);
    background-size: 64px 64px;
    z-index: 0;
  }
  .ground-green {
    position: absolute;
    inset: 0;
    width: 1920px;
    height: 1080px;
    background: var(--accent_green, #136636);
    background-image:
      linear-gradient(to right, rgba(239, 233, 217, 0.08) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239, 233, 217, 0.08) 1px, transparent 1px);
    background-size: 64px 64px;
    z-index: 0;
  }
  .cam-25d {
    position: relative;
    width: 1920px;
    height: 1080px;
    transform-origin: center center;
  }
  .cm-stage {
    position: absolute;
    inset: 0;
    z-index: 2;
  }
  .rail-left {
    position: absolute;
    top: 64px;
    left: 48px;
    width: 440px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .rail-right {
    position: absolute;
    top: 64px;
    right: 48px;
    width: 440px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .rail-right-end {
    align-items: flex-end;
  }
  .cm-card {
    background: #FFFFFF;
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-cream {
    background: var(--bg_cream, #EFE9D9);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-yellow {
    background: var(--accent_yellow, #F5C518);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-pink {
    background: var(--accent_pink, #F06CA8);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-green {
    background: var(--accent_green, #136636);
    color: #EFE9D9;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    box-shadow: 7px 7px 0 #0F0F0F;
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-dark {
    background: #0F0F0F;
    color: #EFE9D9;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    box-shadow: 7px 7px 0 var(--accent_orange, #E85A1F);
    padding: 18px 24px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-featured {
    border: 5px solid #0F0F0F;
    border-radius: 22px;
    box-shadow: 10px 10px 0 var(--accent_orange, #E85A1F), 10px 10px 0 3px #0F0F0F;
  }
  .cm-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    align-self: flex-start;
    background: var(--accent_yellow, #F5C518);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 999px;
    box-shadow: 6px 6px 0 #0F0F0F;
    font-family: "JetBrains Mono", monospace;
    font-size: 20px;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    padding: 11px 22px;
  }
  .cm-pill-dark { background: #0F0F0F; color: #EFE9D9; }
  .cm-pill-green { background: #136636; color: #EFE9D9; }
  .cm-pill-pink { background: #F06CA8; color: #0F0F0F; }
  .cm-pill-cream { background: #EFE9D9; color: #0F0F0F; }
  .cm-pill-lg {
    font-size: 24px;
    padding: 14px 28px;
    border-width: 5px;
    box-shadow: 7px 7px 0 #0F0F0F;
  }
  .cm-mono {
    font-family: "JetBrains Mono", monospace;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .cm-head {
    font-family: "Be Vietnam Pro", sans-serif;
    font-weight: 900;
    text-transform: uppercase;
    line-height: 1.14;
    letter-spacing: -0.02em;
  }
  .cm-sub {
    font-family: "Be Vietnam Pro", sans-serif;
    font-weight: 700;
    font-size: 21px;
    line-height: 1.32;
  }
  .cm-orange-text { color: #B83B0B; }
  .fm-header {
    position: absolute;
    top: 44px;
    left: 64px;
    right: 64px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    z-index: 10;
  }
  .cutout-ink {
    display: block;
    object-fit: contain;
    filter: drop-shadow(8px 12px 0 rgba(15, 15, 15, 0.24));
  }
  .cutout-cad {
    display: block;
    object-fit: contain;
    filter: drop-shadow(6px 10px 0 rgba(0, 0, 0, 0.55));
  }
  .blueprint-card {
    background: #0A192F;
    background-image:
      linear-gradient(to right, rgba(56, 189, 248, 0.14) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(56, 189, 248, 0.14) 1px, transparent 1px);
    background-size: 44px 44px;
    border: 5px solid #0F0F0F;
    border-radius: 26px;
    box-shadow: 10px 10px 0 #0F0F0F;
    position: relative;
    overflow: hidden;
  }
  .white-stage-card {
    background: #FFFFFF;
    border: 5px solid #0F0F0F;
    border-radius: 26px;
    box-shadow: 10px 10px 0 #0F0F0F;
    position: relative;
    overflow: hidden;
  }
`;

function wrapScene(id, extraCss, bodyHtml, scriptBody) {
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
  </head>
  <body>
    <template>
      <style>
${COMMON_CSS}
${extraCss}
      </style>
      <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080" data-fps="30">
${bodyHtml}
      </div>
      <script>
        window.__timelines = window.__timelines || {};
        const tl = gsap.timeline({ paused: true });
${scriptBody}
        window.__timelines["${id}"] = tl;
      </script>
    </template>
  </body>
</html>
`;
}

// Deterministic helpers — ALL gsap.set() live outside `tl` (zero gsap_timeline_set_initial_hide)
function animPopIn(sel, at, x = 0, y = 26, scale = 0.92, rot = 0) {
  return `
        gsap.set("${sel}", { autoAlpha: 0, x: ${x}, y: ${y}, scale: ${scale}, rotation: ${rot} });
        tl.to("${sel}", { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: ${rot}, duration: 0.44, ease: "back.out(1.5)" }, ${at});`;
}

function animPopOut(sel, at, y = -18) {
  return `
        tl.to("${sel}", { autoAlpha: 0, y: ${y}, scale: 0.95, duration: 0.28, ease: "power2.in" }, ${at});`;
}

function animPulse(sel, at) {
  return `
        tl.to("${sel}", { scale: 1.06, duration: 0.22, ease: "power2.out", yoyo: true, repeat: 1 }, ${at});`;
}

// Finite Living Idle bob ending strictly <= endAt (never repeat: -1)
function animFloat(sel, startAt, endAt, amp = 9, halfDur = 1.45) {
  const span = Math.max(2.0, endAt - startAt);
  const cycles = Math.max(1, Math.floor(span / (halfDur * 2)));
  const reps = cycles * 2 - 1;
  return `
        tl.to("${sel}", { y: ${amp}, duration: ${halfDur}, repeat: ${reps}, yoyo: true, ease: "sine.inOut" }, ${startAt});`;
}

function animCam25D(sel, totalDur, maxScale = 1.032) {
  const dur = Math.max(1, (totalDur - 0.35)).toFixed(2);
  return `
        gsap.set("${sel}", { scale: 1 });
        tl.to("${sel}", { scale: ${maxScale}, duration: ${dur}, ease: "none" }, 0.15);`;
}

const scenes = [
  // ==================== 01: Tầng 1 A-Roll (00:08.0 - 00:15.5, 7.5s) ====================
  {
    id: 'scene-01',
    start: 8.0,
    dur: 7.5,
    label: '01: Giới thiệu 43mm Gốm & 46mm Titanium',
    html: wrapScene('scene-01', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s1_p1" class="cm-pill cm-pill-lg">43MM · GỐM TRẮNG</div>
        </div>
        <div class="rail-right rail-right-end">
          <div id="s1_p2" class="cm-pill cm-pill-pink cm-pill-lg">46MM · TITANIUM</div>
        </div>
      </div>`,
      animPopIn('#s1_p1', 0.6, -28, 12) +
      animPopIn('#s1_p2', 4.5, 28, 12) +
      animPopOut('#s1_p1', 6.95) +
      animPopOut('#s1_p2', 7.0)
    ),
  },

  // ==================== 02: Tầng 1 Live Demo Giá (00:44.9 - 01:14.4, 29.5s) ====================
  {
    id: 'scene-02',
    start: 44.9,
    dur: 29.5,
    label: '02: Bảng giá Shopee vs YouTube Voucher vs Cửa hàng',
    html: wrapScene('scene-02', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s2_c1" class="cm-card-cream">
            <div class="cm-mono cm-orange-text">GIÁ THAM KHẢO SHOPEE</div>
            <div class="cm-head" style="font-size:36px;">~14.000.000Đ</div>
          </div>
          <div id="s2_c2" class="cm-card-yellow">
            <div class="cm-mono">YOUTUBE SHOPPING -20%</div>
            <div class="cm-head" style="font-size:38px;" data-var-text="price_yt">~12.300.000Đ</div>
            <div class="cm-sub">Áp voucher độc quyền qua video</div>
          </div>
          <div id="s2_c3" class="cm-card-pink cm-featured">
            <div class="cm-mono">GIÁ TẠI CỬA HÀNG</div>
            <div class="cm-head" style="font-size:40px;" data-var-text="price_store">12.490.000Đ</div>
            <div class="cm-sub">Đồng giá 43mm Gốm &amp; 46mm Titanium</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s2_c1', 0.6, -32, 16) +
      animPopIn('#s2_c2', 7.2, -32, 16) +
      animPulse('#s2_c2', 11.3) +
      animPopIn('#s2_c3', 21.2, -32, 18) +
      animPopOut('#s2_c1', 28.8) +
      animPopOut('#s2_c2', 28.85) +
      animPopOut('#s2_c3', 28.9)
    ),
  },

  // ==================== 03: TẦNG 2 FULL MOTION #1 (01:20.4 - 01:43.4, 23.0s) ====================
  {
    id: 'scene-03',
    start: 80.4,
    dur: 23.0,
    label: '03: [FULL MOTION] Watch 6 Thường vs Pro — Sức khỏe 1:1',
    html: wrapScene('scene-03', `
      .s3-stage { position: absolute; left: 64px; top: 152px; width: 1792px; height: 870px; }
      .s3-eq-pill {
        position: absolute;
        left: 736px;
        top: 500px;
        width: 320px;
        justify-content: center;
        z-index: 6;
      }
    `, `
      <div class="ground-cream"></div>
      <div class="cam-25d" id="s3_cam" data-layout-allow-overflow="true">
        <div class="fm-header">
          <div id="s3_h1" class="cm-pill cm-pill-dark cm-pill-lg">TÍNH NĂNG SỨC KHỎE GIỐNG NHAU 1:1</div>
          <div id="s3_h2" class="cm-pill cm-pill-green cm-pill-lg" data-var-text="savings_amount">TIẾT KIỆM ~3 TRIỆU</div>
        </div>
        <div class="s3-stage">
          <svg viewBox="0 0 1792 870" width="1792" height="870" style="position:relative;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">
            <!-- Base & Pillar -->
            <rect x="866" y="210" width="60" height="480" rx="14" fill="#0F0F0F"/>
            <rect x="706" y="676" width="380" height="50" rx="20" fill="#0F0F0F"/>

            <!-- Rotating Balance Beam around svgOrigin (896 210) -->
            <g id="s3_beam" data-layout-allow-overlap="true">
              <rect x="276" y="190" width="1240" height="40" rx="20" fill="#0F0F0F"/>
              <circle cx="326" cy="210" r="20" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
              <circle cx="1466" cy="210" r="20" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
            </g>

            <!-- Rotating Fulcrum Gear around svgOrigin (896 210) -->
            <g id="s3_gear" data-layout-allow-overlap="true">
              <circle cx="896" cy="210" r="64" fill="#F5C518" stroke="#0F0F0F" stroke-width="8"/>
              <rect x="886" y="128" width="20" height="164" rx="8" fill="#0F0F0F"/>
              <rect x="814" y="200" width="164" height="20" rx="8" fill="#0F0F0F"/>
              <circle cx="896" cy="210" r="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="6"/>
              <circle cx="896" cy="210" r="18" fill="#0F0F0F"/>
            </g>

            <!-- Left Pan Group -->
            <g id="s3_panL" data-layout-allow-overlap="true">
              <line x1="326" y1="262" x2="110" y2="612" stroke="#0F0F0F" stroke-width="7"/>
              <line x1="326" y1="262" x2="542" y2="612" stroke="#0F0F0F" stroke-width="7"/>
              <rect x="64" y="612" width="524" height="156" rx="24" fill="#136636" stroke="#0F0F0F" stroke-width="6"/>
              <text x="326" y="678" text-anchor="middle" fill="#EFE9D9" font-family="Be Vietnam Pro" font-weight="900" font-size="34">WATCH 6 THƯỜNG</text>
              <text x="326" y="732" text-anchor="middle" fill="#F5C518" font-family="JetBrains Mono" font-weight="800" font-size="25">~9,5TR · TIẾT KIỆM 3TR</text>
            </g>

            <!-- Right Pan Group -->
            <g id="s3_panR" data-layout-allow-overlap="true">
              <line x1="1466" y1="158" x2="1250" y2="528" stroke="#0F0F0F" stroke-width="7"/>
              <line x1="1466" y1="158" x2="1682" y2="528" stroke="#0F0F0F" stroke-width="7"/>
              <rect x="1204" y="528" width="524" height="156" rx="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="6"/>
              <text x="1466" y="594" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro" font-weight="900" font-size="34">WATCH 6 PRO</text>
              <text x="1466" y="648" text-anchor="middle" fill="#0F0F0F" font-family="JetBrains Mono" font-weight="800" font-size="25">12,49TR · GỐM / TITAN</text>
            </g>

            <!-- ECG Sync Bridge -->
            <path id="s3_ecg" d="M610 412 L735 412 L772 332 L822 486 L872 356 L918 446 L958 412 L1182 412"
              fill="none" stroke="#E85A1F" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" data-layout-allow-overlap="true"/>
          </svg>

          <div id="s3_eq" class="cm-pill cm-pill-lg s3-eq-pill" data-layout-allow-overlap="true">1:1 SỨC KHỎE</div>

          <!-- 4 Editorial Cutouts sitting cleanly ABOVE pans -->
          <img id="s3_i1" class="cutout-ink" src="../assets/illustrations/watch_standard_6.png" alt="Watch 6 Standard"
            style="position:absolute;left:76px;top:248px;width:280px;height:362px;z-index:4;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
          <img id="s3_i2" class="cutout-ink" src="../assets/illustrations/savings_coins_stack.png" alt="Tiết kiệm 3 triệu"
            style="position:absolute;left:328px;top:350px;width:270px;height:262px;z-index:5;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
          <img id="s3_i3" class="cutout-ink" src="../assets/illustrations/watch_ceramic_43.png" alt="43mm Gốm Trắng"
            style="position:absolute;left:1206px;top:178px;width:265px;height:350px;z-index:4;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
          <img id="s3_i4" class="cutout-ink" src="../assets/illustrations/watch_titanium_46.png" alt="46mm Titanium"
            style="position:absolute;left:1446px;top:158px;width:290px;height:370px;z-index:5;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
        </div>
      </div>`,
      animCam25D('#s3_cam', 23.0, 1.032) +
      `
        gsap.set("#s3_gear", { svgOrigin: "896 210", rotation: 0 });
        gsap.set("#s3_beam", { svgOrigin: "896 210", rotation: 0 });
        gsap.set("#s3_panL", { autoAlpha: 0, y: 24 });
        gsap.set("#s3_panR", { autoAlpha: 0, y: 24 });
        gsap.set("#s3_ecg", { strokeDasharray: 860, strokeDashoffset: 860 });
        tl.to("#s3_panL", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.4)" }, 0.8)
          .to("#s3_panR", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.4)" }, 1.1)
          .to("#s3_beam", { rotation: -6.5, duration: 1.0, ease: "back.out(1.4)" }, 2.2)
          .to("#s3_gear", { rotation: -26, duration: 1.0, ease: "power2.out" }, 2.2)
          .to("#s3_panL", { y: 22, duration: 1.0, ease: "power2.out" }, 2.2)
          .to("#s3_panR", { y: -14, duration: 1.0, ease: "power2.out" }, 2.2)
          .to("#s3_ecg", { strokeDashoffset: 0, duration: 1.15, ease: "power2.inOut" }, 10.6)
          .to("#s3_gear", { rotation: 14, duration: 1.4, ease: "sine.inOut" }, 14.5)
          .to("#s3_beam", { rotation: -5.5, duration: 1.4, ease: "sine.inOut" }, 14.5);` +
      animPopIn('#s3_h1', 0.3, -24, 0) +
      animPopIn('#s3_i1', 1.2, 0, 26, 0.9) +
      animPopIn('#s3_i3', 1.45, 0, 26, 0.9) +
      animPopIn('#s3_i4', 1.65, 0, 26, 0.9) +
      animPopIn('#s3_eq', 14.7, 0, 20, 0.85) +
      animPopIn('#s3_h2', 21.4, 24, 0) +
      animPopIn('#s3_i2', 21.5, 0, -24, 0.9) +
      animFloat('#s3_i1', 2.4, 22.0, 9, 1.5) +
      animFloat('#s3_i3', 2.6, 22.0, -9, 1.55) +
      animFloat('#s3_i4', 2.8, 22.0, 8, 1.6) +
      animFloat('#s3_i2', 22.0, 22.8, 6, 0.4)
    ),
  },

  // ==================== 04: Tầng 1 B-Roll C9925 (01:50.6 - 02:07.5, 16.9s) ====================
  {
    id: 'scene-04',
    start: 110.6,
    dur: 16.9,
    label: '04: 43mm Gốm trắng đặc trưng',
    html: wrapScene('scene-04', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s4_c1" class="cm-card-yellow cm-featured">
            <div class="cm-mono">43MM CERAMIC WHITE</div>
            <div class="cm-head" style="font-size:36px;">GỐM TRẮNG ĐẶC TRƯNG</div>
            <div class="cm-sub">Bề mặt bóng mịn · Rất khó trầy xước</div>
          </div>
          <div id="s4_p1" class="cm-pill cm-pill-green">ĐỘ BỀN VƯỢT TRỘI</div>
        </div>
      </div>`,
      animPopIn('#s4_c1', 1.4, 32, 14) +
      animPopIn('#s4_p1', 5.5, 32, 10) +
      animPopOut('#s4_c1', 16.3) +
      animPopOut('#s4_p1', 16.35)
    ),
  },

  // ==================== 05: TẦNG 2 FULL MOTION #2 (02:07.5 - 02:23.9, 16.4s) ====================
  {
    id: 'scene-05',
    start: 127.5,
    dur: 16.4,
    label: '05: [FULL MOTION] Độ bền Gốm — Xước dăm vs Va đập',
    html: wrapScene('scene-05', `
      .s5-grid {
        position: absolute;
        left: 64px;
        right: 64px;
        top: 156px;
        height: 860px;
        display: grid;
        grid-template-columns: 1fr 1.14fr;
        gap: 36px;
      }
      .s5-scanline {
        position: absolute;
        left: 0;
        right: 0;
        height: 5px;
        background: #38BDF8;
        box-shadow: 0 0 18px #38BDF8;
        opacity: 0.75;
        z-index: 4;
      }
    `, `
      <div class="ground-cream"></div>
      <div class="cam-25d" id="s5_cam" data-layout-allow-overflow="true">
        <div class="fm-header">
          <div id="s5_h1" class="cm-pill cm-pill-dark cm-pill-lg">ĐẶC TÍNH VẬT LÝ VỎ GỐM</div>
          <div id="s5_h2" class="cm-pill cm-pill-pink cm-pill-lg">CHỐNG XƯỚC DĂM · KỴ VA ĐẬP MẠNH</div>
        </div>
        <div class="s5-grid">
          <!-- Left: Anti-Scratch Ceramic Shield -->
          <div id="s5_left" class="white-stage-card">
            <img id="s5_cer" class="cutout-ink" src="../assets/illustrations/watch_ceramic_43.png" alt="Ceramic 43mm"
              style="position:absolute;left:185px;top:105px;width:460px;height:620px;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <svg viewBox="0 0 800 860" width="800" height="860" style="position:absolute;inset:0;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">
              <!-- Stylus pivoting around svgOrigin (120 260) -->
              <g id="s5_arm" data-layout-allow-overlap="true">
                <line x1="120" y1="260" x2="318" y2="352" stroke="#0F0F0F" stroke-width="18" stroke-linecap="round"/>
                <line x1="318" y1="352" x2="282" y2="410" stroke="#E85A1F" stroke-width="14" stroke-linecap="round"/>
              </g>
              <circle cx="120" cy="260" r="34" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
              <circle cx="120" cy="260" r="12" fill="#0F0F0F"/>
              <!-- Sparks centered around (302 390) -->
              <g id="s5_sparks" data-layout-allow-overlap="true">
                <path d="M292 382 L222 330 M292 382 L212 426 M292 382 L338 308 M292 382 L370 398"
                  stroke="#E85A1F" stroke-width="11" stroke-linecap="round"/>
              </g>
            </svg>
            <div class="cm-pill cm-pill-cream" style="position:absolute;top:28px;left:28px;z-index:4;">THỬ NGHIỆM XƯỚC DĂM</div>
            <div id="s5_b_ok" class="cm-pill cm-pill-green cm-pill-lg" style="position:absolute;bottom:30px;left:28px;z-index:5;">${SVG_CHECK} KHÔNG XƯỚC DĂM</div>
          </div>

          <!-- Right: Blueprint CAD X-Ray Impact Rig -->
          <div id="s5_right" class="blueprint-card">
            <div id="s5_scan" class="s5-scanline" style="top:80px;" data-layout-allow-overlap="true"></div>
            <img id="s5_rig" class="cutout-cad" src="../assets/illustrations/ceramic_impact_rig.png" alt="Impact Rig"
              style="position:absolute;left:36px;bottom:44px;width:540px;height:660px;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <img id="s5_tit" class="cutout-cad" src="../assets/illustrations/watch_titanium_46.png" alt="Titanium 46mm"
              style="position:absolute;right:40px;top:96px;width:360px;height:420px;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <svg viewBox="0 0 920 860" width="920" height="860" style="position:absolute;inset:0;z-index:4;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">
              <!-- Rotating dashed stress ring around impact center (306 580) -->
              <circle id="s5_ring" cx="306" cy="580" r="165" fill="none" stroke="#38BDF8" stroke-width="6" stroke-dasharray="22 14"/>
              <line x1="600" y1="360" x2="476" y2="490" stroke="#38BDF8" stroke-width="5" stroke-dasharray="14 10"/>
            </svg>
            <div class="cm-pill" style="position:absolute;top:28px;left:28px;z-index:5;background:#0A192F;color:#38BDF8;border-color:#38BDF8;box-shadow:5px 5px 0 #38BDF8;">CAD X-RAY · VA ĐẬP MẠNH</div>
            <div id="s5_b_tit" class="cm-pill cm-pill-pink cm-pill-lg" style="position:absolute;bottom:30px;right:28px;z-index:5;">TITANIUM CHỊU LỰC</div>
          </div>
        </div>
      </div>`,
      animCam25D('#s5_cam', 16.4, 1.032) +
      animPopIn('#s5_h1', 0.25, -24, 0) +
      animPopIn('#s5_left', 0.4, -20, 20) +
      animPopIn('#s5_right', 0.7, 20, 20) +
      `
        gsap.set("#s5_arm", { svgOrigin: "120 260", rotation: -18 });
        gsap.set("#s5_sparks", { svgOrigin: "292 382", autoAlpha: 0, scale: 0.4 });
        gsap.set("#s5_ring", { svgOrigin: "306 580", rotation: 0 });
        gsap.set("#s5_b_ok", { autoAlpha: 0, y: 18, scale: 0.9 });
        gsap.set("#s5_b_tit", { autoAlpha: 0, y: 18, scale: 0.9 });
        gsap.set("#s5_h2", { autoAlpha: 0, x: 24 });
        // Scratch bounce @ 4.2s & 5.2s
        tl.to("#s5_arm", { rotation: 6, duration: 0.45, ease: "power2.in" }, 4.2)
          .to("#s5_sparks", { autoAlpha: 1, scale: 1.15, duration: 0.2, ease: "power2.out" }, 4.65)
          .to("#s5_arm", { rotation: -14, duration: 0.35, ease: "back.out(2)" }, 4.7)
          .to("#s5_sparks", { autoAlpha: 0, scale: 0.7, duration: 0.22 }, 5.05)
          .to("#s5_b_ok", { autoAlpha: 1, y: 0, scale: 1, duration: 0.42, ease: "back.out(1.6)" }, 4.8)
          // Heavy impact rig @ 9.1s
          .to("#s5_rig", { y: 18, duration: 0.16, ease: "power4.in" }, 9.0)
          .to("#s5_rig", { y: 0, duration: 0.35, ease: "elastic.out(1,0.4)" }, 9.16)
          .to("#s5_ring", { rotation: 180, duration: 6.5, ease: "sine.inOut" }, 8.5)
          .to("#s5_scan", { y: 690, duration: 4.5, repeat: 2, yoyo: true, ease: "sine.inOut" }, 1.0)
          .to("#s5_h2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.5)" }, 8.8)
          .to("#s5_b_tit", { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 14.9);` +
      animFloat('#s5_cer', 1.5, 15.8, 9, 1.5) +
      animFloat('#s5_tit', 1.8, 15.8, -8, 1.6)
    ),
  },

  // ==================== 06: Tầng 1 Live Demo Chốt dây gốm (02:44.5 - 03:06.8, 22.3s) ====================
  {
    id: 'scene-06',
    start: 164.5,
    dur: 22.3,
    label: '06: Dây gốm nguyên khối tháo/nối mắt',
    html: wrapScene('scene-06', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s6_c1" class="cm-card-yellow cm-featured">
            <div class="cm-mono">DÂY GỐM NGUYÊN KHỐI</div>
            <div class="cm-head" style="font-size:34px;">THÁO / NỐI MẮT LINH HOẠT</div>
            <div class="cm-sub">Chuẩn dây thay thế phổ thông</div>
          </div>
          <div id="s6_p1" class="cm-pill cm-pill-cream">TAY TO NỐI · TAY NHỎ CẮT MẮT</div>
        </div>
      </div>`,
      animPopIn('#s6_c1', 1.2, -32, 14) +
      animPopIn('#s6_p1', 12.4, -32, 12) +
      animPopOut('#s6_c1', 21.7) +
      animPopOut('#s6_p1', 21.75)
    ),
  },

  // ==================== 07: Tầng 1 Live Demo Viền đen (03:17.7 - 03:33.4, 15.7s) ====================
  {
    id: 'scene-07',
    start: 197.7,
    dur: 15.7,
    label: '07: Điểm trừ nhỏ viền đen vỏ trắng',
    html: wrapScene('scene-07', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s7_c1" class="cm-card-pink cm-featured">
            <div class="cm-mono">ĐIỂM TRỪ NHỎ</div>
            <div class="cm-head" style="font-size:34px;">VIỀN ĐEN TRONG VỎ TRẮNG</div>
            <div class="cm-sub">Cảm giác viền hơi dày ở phiên bản gốm</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s7_c1', 3.5, 32, 14) +
      animPopOut('#s7_c1', 15.1)
    ),
  },

  // ==================== 08: Tầng 1 B-Roll Trọng lượng 43mm (03:33.4 - 03:51.2, 17.8s) ====================
  {
    id: 'scene-08',
    start: 213.4,
    dur: 17.8,
    label: '08: Trọng lượng thực tế 43mm Gốm',
    html: wrapScene('scene-08', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s8_c1" class="cm-card-cream cm-featured">
            <div class="cm-mono cm-orange-text">TRỌNG LƯỢNG BẢN GỐM</div>
            <div class="cm-head" style="font-size:38px;">~50G (CHƯA DÂY)</div>
            <div class="cm-sub">Nhẹ nhàng trên tay ban ngày</div>
          </div>
          <div id="s8_p1" class="cm-pill cm-pill-yellow">&gt;60G KHI ĐEO KÈM DÂY GỐM</div>
        </div>
      </div>`,
      animPopIn('#s8_c1', 4.2, -32, 14) +
      animPopIn('#s8_p1', 9.3, -32, 12) +
      animPopOut('#s8_c1', 17.2) +
      animPopOut('#s8_p1', 17.25)
    ),
  },

  // ==================== 09: Tầng 1 B-Roll 46mm Titanium (04:13.8 - 04:37.9, 24.1s) ====================
  {
    id: 'scene-09',
    start: 253.8,
    dur: 24.1,
    label: '09: 46mm Titanium Space Edition',
    html: wrapScene('scene-09', '', `
      <div class="cm-stage">
        <div class="rail-right rail-right-end">
          <div id="s9_c1" class="cm-card-dark" style="width:100%;">
            <div class="cm-mono" style="color:#F5C518;">46MM SPACE EDITION</div>
            <div class="cm-head" style="font-size:36px;">TITANIUM · TÔNG TRẦM</div>
            <div class="cm-sub">Nam tính · Mạnh mẽ · Hợp cổ tay to</div>
          </div>
          <div id="s9_p1" class="cm-pill">MẶT LỚN 46MM</div>
        </div>
      </div>`,
      animPopIn('#s9_c1', 1.6, 32, 14) +
      animPopIn('#s9_p1', 13.6, 32, 12) +
      animPopOut('#s9_c1', 23.5) +
      animPopOut('#s9_p1', 23.55)
    ),
  },

  // ==================== 10: Tầng 1 A-Roll Titanium ~60g (05:09.2 - 05:26.4, 17.2s) ====================
  {
    id: 'scene-10',
    start: 309.2,
    dur: 17.2,
    label: '10: Titanium hàng không ~60g đầm tay',
    html: wrapScene('scene-10', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s10_p1" class="cm-pill cm-pill-lg">TITANIUM HÀNG KHÔNG</div>
          <div id="s10_p2" class="cm-pill cm-pill-cream cm-pill-lg">~60G · CẢM GIÁC ĐẦM TAY</div>
        </div>
      </div>`,
      animPopIn('#s10_p1', 1.0, -32, 12) +
      animPopIn('#s10_p2', 7.3, -32, 12) +
      animPopOut('#s10_p1', 16.6) +
      animPopOut('#s10_p2', 16.65)
    ),
  },

  // ==================== 11: TẦNG 2 FULL MOTION #3 (05:51.2 - 06:09.4, 18.2s) ====================
  {
    id: 'scene-11',
    start: 351.2,
    dur: 18.2,
    label: '11: [FULL MOTION] Thang đo Mohs Kính Sapphire',
    html: wrapScene('scene-11', `
      .s11-grid {
        position: absolute;
        left: 64px;
        right: 64px;
        top: 156px;
        height: 860px;
        display: grid;
        grid-template-columns: 1.12fr 1fr;
        gap: 36px;
      }
      .s11-scanline {
        position: absolute;
        left: 0;
        right: 0;
        height: 5px;
        background: #38BDF8;
        box-shadow: 0 0 18px #38BDF8;
        opacity: 0.78;
        z-index: 4;
      }
    `, `
      <div class="ground-cream"></div>
      <div class="cam-25d" id="s11_cam" data-layout-allow-overflow="true">
        <div class="fm-header">
          <div id="s11_h1" class="cm-pill cm-pill-dark cm-pill-lg">THANG ĐỘ CỨNG MOHS · KÍNH SAPPHIRE</div>
          <div id="s11_h2" class="cm-pill cm-pill-green cm-pill-lg">NÊN DÁN CƯỜNG LỰC BẢO VỆ</div>
        </div>
        <div class="s11-grid">
          <!-- Left: Blueprint X-Ray Sapphire Lens -->
          <div id="s11_left" class="blueprint-card">
            <div id="s11_scan" class="s11-scanline" style="top:90px;" data-layout-allow-overlap="true"></div>
            <img id="s11_lens" class="cutout-cad" src="../assets/illustrations/sapphire_diamond_lens.png" alt="Sapphire & Diamond"
              style="position:absolute;left:70px;top:98px;width:780px;height:660px;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <div class="cm-pill" style="position:absolute;top:28px;left:28px;z-index:5;background:#0A192F;color:#38BDF8;border-color:#38BDF8;box-shadow:5px 5px 0 #38BDF8;">X-RAY LỚP KÍNH BẢO VỆ</div>
            <div id="s11_b_warn" class="cm-pill cm-pill-lg" style="position:absolute;bottom:28px;left:28px;z-index:5;">KHÓ VỠ · NHƯNG VẪN DỄ TRẦY DĂM</div>
          </div>

          <!-- Right: Rigged Mechanical Mohs Dial -->
          <div id="s11_right" class="white-stage-card">
            <div class="cm-pill" style="position:absolute;top:28px;left:28px;z-index:5;">THANG ĐO MOHS (1 → 10)</div>
            <svg viewBox="0 0 820 860" width="820" height="860" style="position:relative;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">
              <!-- Semicircle base track around (410 490), radius 270 -->
              <path d="M140 490 A270 270 0 0 1 680 490" fill="none" stroke="#E3DCC8" stroke-width="52" stroke-linecap="round"/>
              <!-- Green Sapphire zone 1..9 -->
              <path id="s11_arc_sap" d="M140 490 A270 270 0 0 1 656 392" fill="none" stroke="#136636" stroke-width="52" stroke-linecap="round"/>
              <!-- Pink Diamond 9..10 -->
              <path id="s11_arc_dia" d="M656 392 A270 270 0 0 1 680 490" fill="none" stroke="#F06CA8" stroke-width="52" stroke-linecap="round"/>
              <!-- Tick labels -->
              <text x="108" y="544" text-anchor="middle" fill="#0F0F0F" font-family="JetBrains Mono" font-weight="800" font-size="30">1</text>
              <text x="410" y="182" text-anchor="middle" fill="#0F0F0F" font-family="JetBrains Mono" font-weight="800" font-size="30">5</text>
              <text x="708" y="382" text-anchor="start" fill="#136636" font-family="JetBrains Mono" font-weight="800" font-size="34">9</text>
              <text x="722" y="544" text-anchor="middle" fill="#B83B0B" font-family="JetBrains Mono" font-weight="800" font-size="30">10</text>
              <!-- Needle rotating around svgOrigin (410 490) -->
              <g id="s11_needle" data-layout-allow-overlap="true">
                <polygon points="410,235 391,490 429,490" fill="#E85A1F" stroke="#0F0F0F" stroke-width="6"/>
              </g>
              <circle cx="410" cy="490" r="38" fill="#F5C518" stroke="#0F0F0F" stroke-width="7"/>
              <circle cx="410" cy="490" r="14" fill="#0F0F0F"/>
              <text x="410" y="655" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro" font-weight="900" font-size="44">SAPPHIRE: 9 / 10</text>
              <text x="410" y="718" text-anchor="middle" fill="#B83B0B" font-family="JetBrains Mono" font-weight="800" font-size="25">CHỈ THUA KIM CƯƠNG (10/10)</text>
            </svg>
          </div>
        </div>
      </div>`,
      animCam25D('#s11_cam', 18.2, 1.032) +
      animPopIn('#s11_h1', 0.25, -24, 0) +
      animPopIn('#s11_left', 0.45, -20, 20) +
      animPopIn('#s11_right', 0.7, 20, 20) +
      `
        gsap.set("#s11_needle", { svgOrigin: "410 490", rotation: -85 });
        gsap.set("#s11_b_warn", { autoAlpha: 0, y: 18 });
        gsap.set("#s11_h2", { autoAlpha: 0, x: 24 });
        tl.to("#s11_needle", { rotation: 69, duration: 1.4, ease: "back.out(1.4)" }, 2.6)
          .to("#s11_needle", { rotation: 84, duration: 0.45, ease: "power2.out" }, 5.0)
          .to("#s11_needle", { rotation: 69, duration: 0.7, ease: "elastic.out(1, 0.5)" }, 5.6)
          .to("#s11_b_warn", { autoAlpha: 1, y: 0, duration: 0.45, ease: "back.out(1.5)" }, 8.6)
          .to("#s11_h2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.5)" }, 14.3)
          .to("#s11_scan", { y: 670, duration: 4.5, repeat: 2, yoyo: true, ease: "sine.inOut" }, 1.2);` +
      animFloat('#s11_lens', 1.4, 17.5, 10, 1.55)
    ),
  },

  // ==================== 12: Tầng 1 B-Roll Cạnh hông (06:13.0 - 06:36.9, 23.9s) ====================
  {
    id: 'scene-12',
    start: 373.0,
    dur: 23.9,
    label: '12: Cạnh hông Crown · X-TAP · Custom · Loa/Mic',
    html: wrapScene('scene-12', `
      .s12-row { display: flex; align-items: center; gap: 12px; font-weight: 800; font-size: 21px; }
    `, `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s12_c1" class="cm-card-yellow cm-featured" style="gap:12px;">
            <div class="cm-mono">PHẦN CỨNG CẠNH HÔNG</div>
            <div id="s12_r1" class="s12-row">${SVG_DOT('#0F0F0F')} DIGITAL CROWN</div>
            <div id="s12_r2" class="s12-row">${SVG_DOT('#E85A1F')} CẢM BIẾN X-TAP 2.0</div>
            <div id="s12_r3" class="s12-row">${SVG_DOT('#136636')} NÚT CUSTOM NHANH</div>
            <div id="s12_r4" class="s12-row">${SVG_DOT('#F06CA8')} LOA &amp; MIC ĐÀM THOẠI</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s12_c1', 0.8, 32, 14) +
      animPopIn('#s12_r1', 3.2, 20, 0) +
      animPopIn('#s12_r2', 5.5, 20, 0) +
      animPopIn('#s12_r3', 11.1, 20, 0) +
      animPopIn('#s12_r4', 19.4, 20, 0) +
      animPopOut('#s12_c1', 23.3)
    ),
  },

  // ==================== 13: Tầng 1 B-Roll HarmonyOS (06:49.8 - 07:08.0, 18.2s) ====================
  {
    id: 'scene-13',
    start: 409.8,
    dur: 18.2,
    label: '13: HarmonyOS vuốt chạm mượt',
    html: wrapScene('scene-13', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s13_p1" class="cm-pill cm-pill-lg">HARMONYOS · VUỐT CHẠM MƯỢT</div>
        </div>
      </div>`,
      animPopIn('#s13_p1', 5.3, -32, 12) +
      animPopOut('#s13_p1', 17.6)
    ),
  },

  // ==================== 14: TẦNG 1 BÁO CHÍ ZNEWS HIGHLIGHT (07:22.2 - 07:37.3, 15.1s) ====================
  {
    id: 'scene-14',
    start: 442.2,
    dur: 15.1,
    label: '14: Báo chí Znews — 14 chỉ số X-TAP 2.0',
    html: wrapScene('scene-14', `
      .s14-wrap {
        width: 1920px;
        height: 1080px;
        padding: 46px 80px 42px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: space-between;
      }
      .press-frame {
        position: relative;
        width: 1246px;
        height: 810px;
        background: #FFFFFF;
        border: 5px solid #0F0F0F;
        border-radius: 22px;
        box-shadow: 10px 10px 0 #0F0F0F;
        overflow: hidden;
      }
      .press-frame img {
        width: 100%;
        height: 100%;
        object-fit: contain;
        display: block;
      }
      .hl-band {
        position: absolute;
        background: rgba(245, 197, 24, 0.58);
        mix-blend-mode: multiply;
        border-radius: 6px;
        transform-origin: left center;
      }
      .press-footer {
        width: 1460px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        background: #0F0F0F;
        color: #EFE9D9;
        border: 4px solid #0F0F0F;
        border-radius: 18px;
        box-shadow: 8px 8px 0 var(--accent_orange, #E85A1F);
        padding: 16px 28px;
      }
    `, `
      <div class="ground-cream"></div>
      <div class="cam-25d" id="s14_cam" data-layout-allow-overflow="true">
        <div class="s14-wrap">
          <div id="s14_frame" class="press-frame">
            <img src="../assets/press/press_xtap_14.png" alt="Znews X-TAP 2.0 14 chỉ số sức khỏe" />
            <!-- Line 1: "Đồng hồ kiểm tra được 14 chỉ" -->
            <div id="s14_hl1" class="hl-band" style="left:22%;top:23.5%;width:56%;height:6.2%;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"></div>
            <!-- Line 2: "số sức khỏe trong một phút" -->
            <div id="s14_hl2" class="hl-band" style="left:24.5%;top:30.2%;width:51%;height:6.2%;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"></div>
            <!-- Paragraph highlight: "cảm biến X-Tap 2.0" -->
            <div id="s14_hl3" class="hl-band" style="left:48.0%;top:86.2%;width:16.0%;height:3.6%;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"></div>
          </div>
          <div id="s14_foot" class="press-footer">
            <div class="cm-mono" style="font-size:21px;color:#EFE9D9;">NGUỒN: ZNEWS.VN · TỔNG HỢP 14 CHỈ SỐ SỨC KHỎE (SPO2 · NHỊP TIM · ECG)</div>
            <div class="cm-pill" style="padding:8px 18px;font-size:18px;box-shadow:none;">X-TAP 2.0</div>
          </div>
        </div>
      </div>`,
      animCam25D('#s14_cam', 15.1, 1.028) +
      `
        gsap.set("#s14_hl1", { scaleX: 0 });
        gsap.set("#s14_hl2", { scaleX: 0 });
        gsap.set("#s14_hl3", { scaleX: 0 });
        tl.to("#s14_hl1", { scaleX: 1, duration: 0.75, ease: "power2.out" }, 2.75)
          .to("#s14_hl2", { scaleX: 1, duration: 0.75, ease: "power2.out" }, 3.55)
          .to("#s14_hl3", { scaleX: 1, duration: 0.65, ease: "power2.out" }, 7.4);`
    ),
  },

  // ==================== 15: TẦNG 2 FULL MOTION #4 (08:21.6 - 08:33.2, 11.6s) ====================
  {
    id: 'scene-15',
    start: 501.6,
    dur: 11.6,
    label: '15: [FULL MOTION] 6 App Phân Mảnh → 1 Chạm X-TAP 2.0',
    html: wrapScene('scene-15', `
      .s15-stage { position: absolute; left: 64px; top: 156px; width: 1792px; height: 860px; }
      .bio-chip {
        position: absolute;
        display: flex;
        align-items: center;
        gap: 14px;
        width: 340px;
        background: #FFFFFF;
        border: 4px solid #0F0F0F;
        border-radius: 18px;
        padding: 18px 22px;
        box-shadow: 7px 7px 0 #0F0F0F;
        font-family: "JetBrains Mono", monospace;
        font-size: 22px;
        font-weight: 800;
        color: #0F0F0F;
        z-index: 4;
      }
    `, `
      <div class="ground-cream"></div>
      <div class="cam-25d" id="s15_cam" data-layout-allow-overflow="true">
        <div class="fm-header">
          <div id="s15_h1" class="cm-pill cm-pill-dark cm-pill-lg">TỪ ĐO LẺ TẺ → HỢP NHẤT TỨC THÌ</div>
          <div id="s15_h2" class="cm-pill cm-pill-green cm-pill-lg">1 CHẠM X-TAP 2.0 · 14 CHỈ SỐ</div>
        </div>
        <div class="s15-stage">
          <svg viewBox="0 0 1792 860" width="1792" height="860" style="position:relative;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">
            <!-- Rotating Radar Rings around svgOrigin (896 420) -->
            <circle id="s15_r1" cx="896" cy="420" r="315" fill="none" stroke="#136636" stroke-width="7" stroke-dasharray="28 18" opacity="0.65"/>
            <circle id="s15_r2" cx="896" cy="420" r="236" fill="#F5C518" fill-opacity="0.22" stroke="#E85A1F" stroke-width="7" stroke-dasharray="18 14"/>
            <!-- Energy Conduits converging to center (896 420) -->
            <g id="s15_lines" data-layout-allow-overlap="true">
              <path d="M380 120 Q560 190 680 320" fill="none" stroke="#E85A1F" stroke-width="8" stroke-dasharray="16 10"/>
              <path d="M380 420 L660 420" fill="none" stroke="#E85A1F" stroke-width="8" stroke-dasharray="16 10"/>
              <path d="M380 720 Q560 650 680 520" fill="none" stroke="#E85A1F" stroke-width="8" stroke-dasharray="16 10"/>
              <path d="M1412 120 Q1232 190 1112 320" fill="none" stroke="#136636" stroke-width="8" stroke-dasharray="16 10"/>
              <path d="M1412 420 L1132 420" fill="none" stroke="#136636" stroke-width="8" stroke-dasharray="16 10"/>
              <path d="M1412 720 Q1232 650 1112 520" fill="none" stroke="#136636" stroke-width="8" stroke-dasharray="16 10"/>
            </g>
          </svg>

          <img id="s15_xtap" class="cutout-ink" src="../assets/illustrations/xtap_finger_scan.png" alt="X-TAP 2.0 Finger Scan"
            style="position:absolute;left:606px;top:62px;width:580px;height:710px;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
          <div id="s15_base" class="cm-pill cm-pill-lg" style="position:absolute;left:696px;top:736px;width:400px;justify-content:center;z-index:5;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">1 CHẠM · ĐỦ 14 CHỈ SỐ</div>

          <!-- 6 Pure Inline-SVG Bio-Chips -->
          <div id="s15_c1" class="bio-chip" style="left:40px;top:76px;" data-layout-allow-overlap="true">
            <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 21s-8-5.2-8-11a4.8 4.8 0 0 1 8-3.6A4.8 4.8 0 0 1 20 10c0 5.8-8 11-8 11z" fill="#E85A1F"/></svg>
            NHỊP TIM
          </div>
          <div id="s15_c2" class="bio-chip" style="left:40px;top:376px;" data-layout-allow-overlap="true">
            <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 2.5C12 2.5 5 10.5 5 15a7 7 0 0 0 14 0C19 10.5 12 2.5 12 2.5z" fill="#136636"/></svg>
            SPO2 MÁU
          </div>
          <div id="s15_c3" class="bio-chip" style="left:40px;top:676px;" data-layout-allow-overlap="true">
            <svg width="32" height="32" viewBox="0 0 24 24"><polyline points="1,13 6,13 9,4 13,20 16,10 23,10" fill="none" stroke="#B83B0B" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            ĐIỆN TÂM ĐỒ
          </div>
          <div id="s15_c4" class="bio-chip" style="right:40px;top:76px;" data-layout-allow-overlap="true">
            <svg width="32" height="32" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="13" rx="3" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><circle cx="12" cy="18" r="4.5" fill="#E85A1F"/></svg>
            NHIỆT ĐỘ DA
          </div>
          <div id="s15_c5" class="bio-chip" style="right:40px;top:376px;" data-layout-allow-overlap="true">
            <svg width="32" height="32" viewBox="0 0 24 24"><path d="M12 3v10M12 9C7 9 3 12 3 17c0 2.5 3 3.5 6 3.5h1.5V10M12 9c5 0 9 3 9 8 0 2.5-3 3.5-6 3.5h-1.5V10" fill="none" stroke="#136636" stroke-width="2.5"/></svg>
            HÔ HẤP
          </div>
          <div id="s15_c6" class="bio-chip" style="right:40px;top:676px;" data-layout-allow-overlap="true">
            <svg width="32" height="32" viewBox="0 0 24 24"><circle cx="12" cy="13" r="8" fill="none" stroke="#0F0F0F" stroke-width="2.6"/><line x1="12" y1="13" x2="17" y2="8" stroke="#E85A1F" stroke-width="2.8" stroke-linecap="round"/></svg>
            STRESS
          </div>
        </div>
      </div>`,
      animCam25D('#s15_cam', 11.6, 1.032) +
      animPopIn('#s15_h1', 0.2, -24, 0) +
      `
        gsap.set("#s15_r1", { svgOrigin: "896 420", rotation: 0 });
        gsap.set("#s15_r2", { svgOrigin: "896 420", rotation: 0 });
        gsap.set("#s15_xtap", { autoAlpha: 0, scale: 0.9 });
        gsap.set("#s15_lines", { autoAlpha: 0 });
        gsap.set("#s15_h2", { autoAlpha: 0, x: 24 });
        gsap.set("#s15_c1", { autoAlpha: 0, x: -40, rotation: -3 });
        gsap.set("#s15_c2", { autoAlpha: 0, x: -50, rotation: 2 });
        gsap.set("#s15_c3", { autoAlpha: 0, x: -35, rotation: -2 });
        gsap.set("#s15_c4", { autoAlpha: 0, x: 40, rotation: 3 });
        gsap.set("#s15_c5", { autoAlpha: 0, x: 50, rotation: -2 });
        gsap.set("#s15_c6", { autoAlpha: 0, x: 35, rotation: 2 });
        tl.to("#s15_xtap", { autoAlpha: 1, scale: 1, duration: 0.5, ease: "back.out(1.4)" }, 0.4)
          .to("#s15_c1", { autoAlpha: 1, x: 0, duration: 0.35, ease: "back.out(1.5)" }, 1.1)
          .to("#s15_c4", { autoAlpha: 1, x: 0, duration: 0.35, ease: "back.out(1.5)" }, 1.6)
          .to("#s15_c2", { autoAlpha: 1, x: 0, duration: 0.35, ease: "back.out(1.5)" }, 2.1)
          .to("#s15_c5", { autoAlpha: 1, x: 0, duration: 0.35, ease: "back.out(1.5)" }, 2.6)
          .to("#s15_c3", { autoAlpha: 1, x: 0, duration: 0.35, ease: "back.out(1.5)" }, 3.1)
          .to("#s15_c6", { autoAlpha: 1, x: 0, duration: 0.35, ease: "back.out(1.5)" }, 3.6)
          // Unify & pull inward toward X-TAP @ 5.3s
          .to("#s15_lines", { autoAlpha: 1, duration: 0.5 }, 5.3)
          .to(["#s15_c1", "#s15_c2", "#s15_c3"], { x: 96, rotation: 0, duration: 0.75, ease: "power2.out" }, 5.5)
          .to(["#s15_c4", "#s15_c5", "#s15_c6"], { x: -96, rotation: 0, duration: 0.75, ease: "power2.out" }, 5.5)
          .to("#s15_h2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 7.5)
          .fromTo("#s15_base", { autoAlpha: 0, y: 18, scale: 0.9 }, { autoAlpha: 1, y: 0, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 7.5)
          .to("#s15_r1", { rotation: 75, duration: 10.5, ease: "none" }, 0.6)
          .to("#s15_r2", { rotation: -95, duration: 10.5, ease: "none" }, 0.6)
          .to("#s15_xtap", { scale: 1.04, duration: 0.6, yoyo: true, repeat: 1, ease: "sine.inOut" }, 7.5);`
    ),
  },

  // ==================== 16: Tầng 1 B-Roll Thể thao (09:04.4 - 09:20.3, 15.9s) ====================
  {
    id: 'scene-16',
    start: 544.4,
    dur: 15.9,
    label: '16: 100+ Môn thể thao & Esports',
    html: wrapScene('scene-16', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s16_p1" class="cm-pill cm-pill-lg">100+ MÔN THỂ THAO</div>
          <div id="s16_p2" class="cm-pill cm-pill-pink cm-pill-lg">HỖ TRỢ CẢ ESPORTS</div>
        </div>
      </div>`,
      animPopIn('#s16_p1', 1.3, -32, 12) +
      animPopIn('#s16_p2', 14.1, -32, 12) +
      animPopOut('#s16_p1', 15.3) +
      animPopOut('#s16_p2', 15.35)
    ),
  },

  // ==================== 17: Tầng 1 AppGallery (09:38.2 - 09:59.9, 21.7s) ====================
  {
    id: 'scene-17',
    start: 578.2,
    dur: 21.7,
    label: '17: AppGallery MoMo · Spotify · Bản đồ',
    html: wrapScene('scene-17', `
      .s17-chips { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 8px; }
      .s17-mini {
        background: #F5C518; color: #0F0F0F; border: 3px solid #0F0F0F;
        border-radius: 999px; padding: 6px 14px; font-family: "JetBrains Mono", monospace;
        font-weight: 800; font-size: 16px;
      }
    `, `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s17_c1" class="cm-card-cream cm-featured">
            <div class="cm-mono cm-orange-text">APPGALLERY BÊN THỨ 3</div>
            <div class="cm-head" style="font-size:32px;">TẢI APP THẲNG ĐỒNG HỒ</div>
            <div class="s17-chips">
              <span id="s17_m1" class="s17-mini">MOMO</span>
              <span id="s17_m2" class="s17-mini" style="background:#136636;color:#EFE9D9;">SPOTIFY</span>
              <span id="s17_m3" class="s17-mini" style="background:#F06CA8;">BẢN ĐỒ</span>
            </div>
          </div>
        </div>
      </div>`,
      animPopIn('#s17_c1', 2.7, 32, 14) +
      animPopIn('#s17_m1', 6.4, 0, 12, 0.85) +
      animPopIn('#s17_m2', 7.7, 0, 12, 0.85) +
      animPopIn('#s17_m3', 12.6, 0, 12, 0.85) +
      animPopOut('#s17_c1', 21.1)
    ),
  },

  // ==================== 18: Tầng 1 Dẫn mục Pin (10:05.2 - 10:14.1, 8.9s) ====================
  {
    id: 'scene-18',
    start: 605.2,
    dur: 8.9,
    label: '18: Dẫn mục Thời lượng pin',
    html: wrapScene('scene-18', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s18_p1" class="cm-pill cm-pill-lg">THỜI LƯỢNG PIN HAI PHIÊN BẢN</div>
        </div>
      </div>`,
      animPopIn('#s18_p1', 2.2, -32, 12) +
      animPopOut('#s18_p1', 8.3)
    ),
  },

  // ==================== 19: TẦNG 2 FULL MOTION #5 (10:14.1 - 10:42.0, 27.9s) ====================
  {
    id: 'scene-19',
    start: 614.1,
    dur: 27.9,
    label: '19: [FULL MOTION] Biểu đồ Pin 43mm Gốm vs 46mm Titanium',
    html: wrapScene('scene-19', `
      .s19-grid {
        position: absolute;
        left: 64px;
        right: 64px;
        top: 156px;
        height: 860px;
        display: grid;
        grid-template-columns: 0.84fr 1.22fr;
        gap: 36px;
      }
      .s19-showcase { position: relative; height: 100%; }
      .s19-chart {
        background: #FFFFFF;
        border: 5px solid #0F0F0F;
        border-radius: 26px;
        box-shadow: 10px 10px 0 #0F0F0F;
        padding: 28px 38px 34px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }
      .s19-legend { display: flex; align-items: center; gap: 28px; }
      .s19-leg-item { display: flex; align-items: center; gap: 10px; font-family: "JetBrains Mono", monospace; font-weight: 800; font-size: 20px; }
      .s19-leg-box { width: 22px; height: 22px; border-radius: 6px; border: 3px solid #0F0F0F; }
      .s19-plot {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding-top: 24px;
      }
      .s19-bars {
        height: 590px;
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        border-bottom: 6px solid #0F0F0F;
        padding: 0 24px;
      }
      .s19-group {
        display: flex;
        align-items: flex-end;
        justify-content: center;
        gap: 34px;
      }
      .s19-col {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 14px;
      }
      .s19-val {
        font-family: "JetBrains Mono", monospace;
        font-weight: 800;
        font-size: 28px;
        color: #0F0F0F;
      }
      .s19-tube {
        width: 118px;
        border: 5px solid #0F0F0F;
        border-bottom: none;
        border-radius: 22px 22px 0 0;
        background: #EFE9D9;
        padding: 10px;
        display: flex;
        align-items: flex-end;
        overflow: hidden;
      }
      .s19-fill {
        width: 100%;
        height: 100%;
        border-radius: 12px 12px 0 0;
        border: 3px solid #0F0F0F;
        transform-origin: bottom center;
      }
      .s19-glabels {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 48px;
        padding-top: 18px;
        text-align: center;
        font-weight: 900;
        font-size: 26px;
        letter-spacing: -0.01em;
      }
    `, `
      <div class="ground-cream"></div>
      <div class="cam-25d" id="s19_cam" data-layout-allow-overflow="true">
        <div class="fm-header">
          <div id="s19_h1" class="cm-pill cm-pill-dark cm-pill-lg">THỜI LƯỢNG PIN HAI PHIÊN BẢN</div>
          <div id="s19_h2" class="cm-pill cm-pill-pink cm-pill-lg">46MM TITANIUM TRÂU HƠN +1–2 NGÀY</div>
        </div>
        <div class="s19-grid">
          <!-- Left: Battery Core + 2 Watch Cutouts -->
          <div class="s19-showcase">
            <img id="s19_bat" class="cutout-ink" src="../assets/illustrations/dual_battery_core.png" alt="Dual Battery Core"
              style="position:absolute;left:98px;top:0;width:510px;height:495px;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <img id="s19_w43" class="cutout-ink" src="../assets/illustrations/watch_ceramic_43.png" alt="43mm Gốm"
              style="position:absolute;left:16px;bottom:34px;width:275px;height:345px;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <img id="s19_w46" class="cutout-ink" src="../assets/illustrations/watch_titanium_46.png" alt="46mm Titanium"
              style="position:absolute;right:16px;bottom:34px;width:295px;height:365px;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            <div class="cm-pill" style="position:absolute;left:58px;bottom:0;font-size:17px;padding:6px 14px;z-index:4;">43MM GỐM</div>
            <div class="cm-pill cm-pill-green" style="position:absolute;right:46px;bottom:0;font-size:17px;padding:6px 14px;z-index:4;">46MM TITAN</div>
          </div>

          <!-- Right: Rigged Energy Chart -->
          <div id="s19_chart" class="s19-chart">
            <div class="s19-legend">
              <div class="s19-leg-item"><span class="s19-leg-box" style="background:#F5C518;"></span> 43MM GỐM TRẮNG</div>
              <div class="s19-leg-item"><span class="s19-leg-box" style="background:#136636;"></span> 46MM TITANIUM (FULL)</div>
              <div class="s19-leg-item"><span class="s19-leg-box" style="background:#F06CA8;"></span> ĐỈNH 7–8 NGÀY</div>
            </div>
            <div class="s19-plot">
              <div class="s19-bars">
                <!-- Group 1: Full Tinh Nang -->
                <div class="s19-group">
                  <div class="s19-col">
                    <div id="s19_v1" class="s19-val">2–3N</div>
                    <div class="s19-tube" style="height:200px;"><div id="s19_f1" class="s19-fill" style="background:#F5C518;"></div></div>
                  </div>
                  <div class="s19-col">
                    <div id="s19_v2" class="s19-val" style="color:#136636;">3–4N</div>
                    <div class="s19-tube" style="height:275px;"><div id="s19_f2" class="s19-fill" style="background:#136636;"></div></div>
                  </div>
                </div>
                <!-- Group 2: Tiet Kiem Pin -->
                <div class="s19-group">
                  <div class="s19-col">
                    <div id="s19_v3" class="s19-val">5–7N</div>
                    <div class="s19-tube" style="height:410px;"><div id="s19_f3" class="s19-fill" style="background:#F5C518;"></div></div>
                  </div>
                  <div class="s19-col">
                    <div id="s19_v4" class="s19-val" style="color:#B83B0B;">7–8N</div>
                    <div class="s19-tube" style="height:500px;"><div id="s19_f4" class="s19-fill" style="background:#F06CA8;"></div></div>
                  </div>
                </div>
              </div>
              <div class="s19-glabels">
                <div>BẬT FULL TÍNH NĂNG</div>
                <div>CHẾ ĐỘ TIẾT KIỆM PIN</div>
              </div>
            </div>
          </div>
        </div>
      </div>`,
      animCam25D('#s19_cam', 27.9, 1.032) +
      animPopIn('#s19_h1', 0.25, -24, 0) +
      animPopIn('#s19_bat', 0.4, 0, -24, 0.9) +
      animPopIn('#s19_w43', 0.7, -20, 20, 0.92) +
      animPopIn('#s19_w46', 0.9, 20, 20, 0.92) +
      `
        gsap.set(["#s19_f1", "#s19_f2", "#s19_f3", "#s19_f4"], { scaleY: 0 });
        gsap.set(["#s19_v1", "#s19_v2", "#s19_v3", "#s19_v4"], { autoAlpha: 0, y: 12 });
        gsap.set("#s19_h2", { autoAlpha: 0, x: 24 });
        tl.to("#s19_f1", { scaleY: 1, duration: 0.9, ease: "power2.out" }, 5.6)
          .to("#s19_v1", { autoAlpha: 1, y: 0, duration: 0.35 }, 6.3)
          .to("#s19_f2", { scaleY: 1, duration: 0.9, ease: "power2.out" }, 9.2)
          .to("#s19_v2", { autoAlpha: 1, y: 0, duration: 0.35 }, 9.8)
          .to("#s19_f3", { scaleY: 1, duration: 1.05, ease: "power2.out" }, 14.3)
          .to("#s19_v3", { autoAlpha: 1, y: 0, duration: 0.35 }, 15.0)
          .to("#s19_f4", { scaleY: 1, duration: 1.15, ease: "power2.out" }, 18.4)
          .to("#s19_v4", { autoAlpha: 1, y: 0, duration: 0.35 }, 19.2)
          .to("#s19_h2", { autoAlpha: 1, x: 0, duration: 0.45, ease: "back.out(1.6)" }, 25.2);` +
      animFloat('#s19_bat', 1.2, 27.0, 9, 1.5) +
      animFloat('#s19_w43', 1.4, 27.0, -7, 1.6) +
      animFloat('#s19_w46', 1.6, 27.0, 7, 1.6)
    ),
  },

  // ==================== 20: Tầng 1 Sạc nhanh ~45 phút (10:50.5 - 10:58.2, 7.7s) ====================
  {
    id: 'scene-20',
    start: 650.5,
    dur: 7.7,
    label: '20: Sạc nhanh ~45 phút đầy 100%',
    html: wrapScene('scene-20', '', `
      <div class="cm-stage">
        <div class="rail-right rail-right-end">
          <div id="s20_p1" class="cm-pill cm-pill-lg">${SVG_BOLT} ~45 PHÚT ĐẦY 100% PIN</div>
        </div>
      </div>`,
      animPopIn('#s20_p1', 2.0, 32, 12) +
      animPulse('#s20_p1', 5.6) +
      animPopOut('#s20_p1', 7.1)
    ),
  },

  // ==================== 21: Tầng 1 Live Demo Màn hình 3500 nits (11:02.0 - 11:22.8, 20.8s) ====================
  {
    id: 'scene-21',
    start: 662.0,
    dur: 20.8,
    label: '21: Màn hình LTPO 2.0 AMOLED 3.500 nits',
    html: wrapScene('scene-21', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s21_c1" class="cm-card-yellow cm-featured">
            <div class="cm-mono">MÀN HÌNH NGOÀI TRỜI</div>
            <div class="cm-head" style="font-size:36px;">LTPO 2.0 AMOLED</div>
            <div class="cm-sub">Tần số thích ứng · Hiển thị rực rỡ</div>
          </div>
          <div id="s21_p1" class="cm-pill cm-pill-pink cm-pill-lg">ĐỘ SÁNG ĐỈNH 3.500 NITS</div>
        </div>
      </div>`,
      animPopIn('#s21_c1', 1.8, -32, 14) +
      animPopIn('#s21_p1', 4.5, -32, 12) +
      animPopOut('#s21_c1', 20.2) +
      animPopOut('#s21_p1', 20.25)
    ),
  },

  // ==================== 22: Tầng 1 YouTube 4K eSIM & GPS (11:22.8 - 11:48.7, 25.9s) ====================
  {
    id: 'scene-22',
    start: 682.8,
    dur: 25.9,
    label: '22: eSIM độc lập & GPS băng tần kép',
    html: wrapScene('scene-22', '', `
      <div class="cm-stage">
        <div class="rail-right rail-right-end">
          <div id="s22_p1" class="cm-pill cm-pill-lg">eSIM NGHE GỌI ĐỘC LẬP</div>
          <div id="s22_p2" class="cm-pill cm-pill-pink cm-pill-lg">GPS BĂNG TẦN KÉP · OFFLINE MAP</div>
        </div>
      </div>`,
      animPopIn('#s22_p1', 3.0, 32, 12) +
      animPopIn('#s22_p2', 11.0, 32, 12) +
      animPopOut('#s22_p1', 25.3) +
      animPopOut('#s22_p2', 25.35)
    ),
  },

  // ==================== 23: Tầng 1 Live Demo Thông báo (11:51.9 - 12:13.8, 21.9s) ====================
  {
    id: 'scene-23',
    start: 711.9,
    dur: 21.9,
    label: '23: Thông báo Icon chuẩn & Chưa trả lời trực tiếp',
    html: wrapScene('scene-23', `
      .s23-row { display: flex; align-items: center; gap: 12px; }
    `, `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s23_c1" class="cm-card-green">
            <div class="cm-mono" style="color:#FDE047;">HIỂN THỊ DISCORD · MOMO</div>
            <div class="cm-head s23-row" style="font-size:28px;">${SVG_CHECK} ICON &amp; TIẾNG VIỆT CHUẨN</div>
          </div>
          <div id="s23_c2" class="cm-card-pink">
            <div class="cm-mono">HẠN CHẾ HARMONYOS</div>
            <div class="cm-head s23-row" style="font-size:28px;">${SVG_CROSS} CHƯA TRẢ LỜI TRỰC TIẾP</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s23_c1', 1.8, -32, 14) +
      animPopIn('#s23_c2', 15.4, -32, 14) +
      animPopOut('#s23_c1', 21.3) +
      animPopOut('#s23_c2', 21.35)
    ),
  },

  // ==================== 24: Tầng 1 Live Demo eSIM & NFC (13:09.0 - 13:48.1, 39.1s) ====================
  {
    id: 'scene-24',
    start: 789.0,
    dur: 39.1,
    label: '24: Cài eSIM độc lập & Huawei Wallet NFC',
    html: wrapScene('scene-24', '', `
      <div class="cm-stage">
        <div class="rail-right rail-right-end">
          <div id="s24_p1" class="cm-pill cm-pill-lg">CÀI eSIM ĐỘC LẬP (2 TUỲ CHỌN)</div>
          <div id="s24_p2" class="cm-pill cm-pill-cream cm-pill-lg">HUAWEI WALLET · THANH TOÁN NFC</div>
        </div>
      </div>`,
      animPopIn('#s24_p1', 1.2, 32, 12) +
      animPopIn('#s24_p2', 27.3, 32, 12) +
      animPopOut('#s24_p1', 38.4) +
      animPopOut('#s24_p2', 38.45)
    ),
  },

  // ==================== 25: Tầng 1 Live Demo Huawei Health (14:11.5 - 14:47.5, 36.0s) ====================
  {
    id: 'scene-25',
    start: 851.5,
    dur: 36.0,
    label: '25: Huawei Health đo 24/7 & ngủ ngắn 20-30p',
    html: wrapScene('scene-25', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s25_c1" class="cm-card-cream cm-featured">
            <div class="cm-mono cm-orange-text">ỨNG DỤNG HUAWEI HEALTH</div>
            <div class="cm-head" style="font-size:36px;">ĐO LIÊN TỤC 24/7</div>
            <div class="cm-sub">Huyết áp · Nhịp tim · SpO2 · Giấc ngủ</div>
          </div>
          <div id="s25_p1" class="cm-pill">NGỦ NGẮN 20–30P VẪN GHI NHẬN</div>
        </div>
      </div>`,
      animPopIn('#s25_c1', 5.5, -32, 14) +
      animPopIn('#s25_p1', 12.5, -32, 12) +
      animPopOut('#s25_c1', 35.3) +
      animPopOut('#s25_p1', 35.35)
    ),
  },

  // ==================== 26: TẦNG 2 FULL MOTION #6 VERDICT PLATE (15:48.9 - 16:18.0, 29.1s) ====================
  {
    id: 'scene-26',
    start: 948.9,
    dur: 29.1,
    label: '26: [FULL MOTION] Tổng kết lựa chọn Watch 6 vs Pro',
    html: wrapScene('scene-26', `
      .s26-grid {
        position: absolute;
        left: 64px;
        right: 64px;
        top: 156px;
        height: 865px;
        display: grid;
        grid-template-columns: 0.92fr 1.18fr;
        gap: 38px;
        z-index: 3;
      }
      .s26-pedestal-left {
        background: #EFE9D9;
        color: #0F0F0F;
        border: 5px solid #0F0F0F;
        border-radius: 26px;
        box-shadow: 10px 10px 0 #0F0F0F;
        padding: 28px 32px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }
      .s26-pedestal-right {
        background: #F5C518;
        color: #0F0F0F;
        border: 5px solid #0F0F0F;
        border-radius: 26px;
        box-shadow: 12px 12px 0 #E85A1F, 12px 12px 0 4px #0F0F0F;
        padding: 28px 34px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        overflow: hidden;
      }
      .s26-top { display: flex; align-items: center; justify-content: space-between; }
      .s26-visual { position: relative; height: 500px; width: 100%; }
      .s26-bot-pro {
        position: relative;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
      }
    `, `
      <div class="ground-green"></div>
      <div class="cam-25d" id="s26_cam" data-layout-allow-overflow="true">
        <!-- Rotating Radial Sunburst around svgOrigin (960 540) -->
        <svg viewBox="0 0 1920 1080" width="1920" height="1080" style="position:absolute;inset:0;z-index:1;pointer-events:none;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true">
          <g id="s26_rays" opacity="0.065" fill="#EFE9D9" data-layout-allow-overlap="true">
            <polygon points="960,540 820,-180 1100,-180"/>
            <polygon points="960,540 1440,-120 1680,100"/>
            <polygon points="960,540 2020,320 2020,620"/>
            <polygon points="960,540 1760,960 1520,1220"/>
            <polygon points="960,540 1100,1260 820,1260"/>
            <polygon points="960,540 400,1220 160,960"/>
            <polygon points="960,540 -100,620 -100,320"/>
            <polygon points="960,540 240,100 480,-120"/>
          </g>
        </svg>

        <div class="fm-header">
          <div id="s26_h1" class="cm-pill cm-pill-lg">TỔNG KẾT LỰA CHỌN CUỐI CÙNG</div>
          <div id="s26_stamp" class="cm-pill cm-pill-pink cm-pill-lg" data-var-text="verdict_stamp">XỨNG ĐÁNG!</div>
        </div>

        <div class="s26-grid">
          <!-- Left Pedestal: Watch 6 Standard -->
          <div id="s26_left" class="s26-pedestal-left">
            <div class="s26-top">
              <div class="cm-mono" style="font-size:20px;color:#136636;">TỐI ƯU NGÂN SÁCH</div>
              <div class="cm-pill cm-pill-green" style="font-size:18px;padding:7px 16px;">-3 TRIỆU</div>
            </div>
            <div class="s26-visual">
              <img id="s26_std" class="cutout-ink" src="../assets/illustrations/watch_standard_6.png" alt="Watch 6 Standard"
                style="position:absolute;left:22px;top:14px;width:360px;height:465px;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
              <img id="s26_coin" class="cutout-ink" src="../assets/illustrations/savings_coins_stack.png" alt="Savings"
                style="position:absolute;right:12px;bottom:8px;width:340px;height:345px;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            </div>
            <div>
              <div class="cm-head" style="font-size:40px;">WATCH 6 THƯỜNG</div>
              <div class="cm-pill cm-pill-dark" style="margin-top:10px;font-size:20px;" data-var-text="price_standard">~9.500.000Đ · SỨC KHỎE 1:1</div>
            </div>
          </div>

          <!-- Right Featured Pedestal: Watch 6 Pro Duo -->
          <div id="s26_right" class="s26-pedestal-right">
            <div class="s26-top">
              <div class="cm-mono" style="font-size:20px;color:#B83B0B;">CAO CẤP TOÀN DIỆN</div>
              <div id="s26_nits" class="cm-pill cm-pill-cream" style="font-size:18px;padding:7px 16px;">3.500 NITS AMOLED</div>
            </div>
            <div class="s26-visual">
              <img id="s26_cer" class="cutout-ink" src="../assets/illustrations/watch_ceramic_43.png" alt="43mm Gốm"
                style="position:absolute;left:56px;top:10px;width:380px;height:475px;z-index:2;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
              <img id="s26_tit" class="cutout-ink" src="../assets/illustrations/watch_titanium_46.png" alt="46mm Titanium"
                style="position:absolute;right:44px;top:0;width:400px;height:495px;z-index:3;" data-layout-allow-overlap="true" data-layout-allow-occlusion="true"/>
            </div>
            <div class="s26-bot-pro">
              <div>
                <div class="cm-head" style="font-size:42px;" data-var-text="product_name">HUAWEI WATCH 6 PRO</div>
                <div id="s26_spec_line" class="cm-sub" style="font-size:22px;margin-top:4px;">Gốm / Titanium · Pin trâu 4–8 ngày</div>
              </div>
              <div id="s26_p1" class="cm-pill cm-pill-dark cm-pill-lg" style="font-size:24px;">~12 TRIỆU</div>
              <div id="s26_p2" class="cm-pill cm-pill-green cm-pill-lg" style="position:absolute;right:0;bottom:0;font-size:24px;">12,49TR → ~11TR</div>
            </div>
          </div>
        </div>
      </div>`,
      animCam25D('#s26_cam', 29.1, 1.032) +
      animPopIn('#s26_h1', 0.2, -24, 0) +
      animPopIn('#s26_left', 0.45, -24, 24) +
      animPopIn('#s26_right', 0.75, 24, 24) +
      `
        gsap.set("#s26_rays", { svgOrigin: "960 540", rotation: 0 });
        gsap.set("#s26_stamp", { autoAlpha: 0, scale: 1.55, rotation: -18 });
        gsap.set("#s26_cer", { autoAlpha: 0, y: 24, scale: 0.92 });
        gsap.set("#s26_tit", { autoAlpha: 0, y: 24, scale: 0.92 });
        gsap.set("#s26_p1", { autoAlpha: 0, scale: 0.85 });
        gsap.set("#s26_p2", { autoAlpha: 0, scale: 0.85 });
        tl.to("#s26_rays", { rotation: 28, duration: 28.5, ease: "none" }, 0.2)
          .to("#s26_cer", { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" }, 4.6)
          .to("#s26_tit", { autoAlpha: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" }, 6.7)
          .to("#s26_nits", { scale: 1.08, duration: 0.28, yoyo: true, repeat: 1 }, 10.4)
          .to("#s26_p1", { autoAlpha: 1, scale: 1, duration: 0.45, ease: "back.out(1.6)" }, 15.5)
          .to("#s26_p1", { autoAlpha: 0, duration: 0.25 }, 24.1)
          .to("#s26_p2", { autoAlpha: 1, scale: 1, duration: 0.48, ease: "back.out(1.6)" }, 24.3)
          .to("#s26_stamp", { autoAlpha: 1, scale: 1, rotation: -6, duration: 0.48, ease: "back.out(2.0)" }, 24.4);` +
      animFloat('#s26_std', 1.4, 28.4, 8, 1.5) +
      animFloat('#s26_coin', 1.7, 28.4, -7, 1.55) +
      animFloat('#s26_cer', 5.4, 28.4, 8, 1.6) +
      animFloat('#s26_tit', 7.4, 28.4, -8, 1.6)
    ),
  },
];

for (const sc of scenes) {
  writeFileSync(join(compDir, `${sc.id}.html`), sc.html, 'utf8');
}

const varsAttr = JSON.stringify(VARIABLES).replace(/'/g, '&#39;');
const sceneSlots = scenes.map((sc) =>
  `      <div id="${sc.id}" class="clip scene-slot" data-composition-id="${sc.id}" data-composition-src="compositions/${sc.id}.html" data-start="${sc.start}" data-duration="${sc.dur}" data-track-index="1" data-label="${sc.label}"></div>`
).join('\n');

const sfxTracks = scenes.map((sc, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `      <audio id="sfx-${num}" src="assets/sfx-s${num}.wav" data-start="${sc.start}" data-duration="${sc.dur}" data-track-index="2" data-volume="0.35"></audio>`;
}).join('\n');

const indexHtml = `<!doctype html>
<html lang="vi" data-composition-variables='${varsAttr}'>
  <head>
    <meta charset="UTF-8" />
    <title>Huawei Watch 6 Pro — Đánh Giá & Phân Tích (Creative Mode)</title>
    <link rel="stylesheet" href="assets/fonts/fonts-root.css" />
    <script src="assets/vendor/gsap.min.js"></script>
    <style>
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body {
        width: 100%;
        height: 100%;
        background: #0F0F0F;
        overflow: hidden;
      }
      #main {
        position: relative;
        width: 100%;
        height: 100%;
        overflow: hidden;
        background: #0F0F0F;
      }
      .scene-slot {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: 10;
        pointer-events: none;
      }
    </style>
  </head>
  <body>
    <div
      id="main"
      data-composition-id="main"
      data-width="1920"
      data-height="1080"
      data-fps="30"
      data-duration="${TOTAL_DUR}"
    >
      <audio
        id="master-voice"
        src="assets/voice-master.m4a"
        data-start="0"
        data-duration="${TOTAL_DUR}"
        data-track-index="0"
        data-volume="1"
      ></audio>

${sceneSlots}

${sfxTracks}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;

writeFileSync(join(projDir, 'index.html'), indexHtml, 'utf8');
console.log(`Generated index.html + ${scenes.length} compositions in ${projDir}`);

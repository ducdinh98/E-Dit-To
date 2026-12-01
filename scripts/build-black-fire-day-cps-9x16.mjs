import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROJ = 'f:/App nha lam/motion-video-demo/videos/black-fire-day-cps-9x16';
const COMP_DIR = join(PROJ, 'compositions');
mkdirSync(COMP_DIR, { recursive: true });

const fontsSubCss = readFileSync(join(PROJ, 'assets/fonts/fonts-subcomp.css'), 'utf8');
const fontsRootCss = readFileSync(join(PROJ, 'assets/fonts/fonts-root.css'), 'utf8');
const sfxManifest = JSON.parse(readFileSync(join(PROJ, 'assets/sfx/manifest.json'), 'utf8'));

// Studio Variables (Vietnamese labels, 1:1 synced with data-var-text in scenes 01-21)
const VARIABLES = [
  { id: 's1_chip', type: 'string', label: 'Cảnh 01 - Thẻ bối cảnh giá', default: 'GIÁ CHIP & RAM TĂNG CAO' },
  { id: 's1_real', type: 'string', label: 'Cảnh 01 - Tem Sale thật', default: 'BLACK FIRE-DAY • SALE THẬT 100%' },
  { id: 's2_bar', type: 'string', label: 'Cảnh 02 - Thanh 4 quyền lợi', default: '4 QUYỀN LỢI CỘNG DỒN TỐI ƯU VÍ TIỀN' },
  { id: 's3_am_time', type: 'string', label: 'Cảnh 03 - Flash Sale sáng', default: 'SÁNG · 09:00–11:00' },
  { id: 's3_am_pct', type: 'string', label: 'Cảnh 03 - Mức giảm sáng', default: '20–45%' },
  { id: 's3_pm_time', type: 'string', label: 'Cảnh 03 - Flash Sale tối', default: 'TỐI · 20:00–22:00' },
  { id: 's3_pm_pct', type: 'string', label: 'Cảnh 03 - Mức giảm tối', default: '30–50%' },
  { id: 's4_voucher', type: 'string', label: 'Cảnh 04 - Voucher Vòng quay', default: 'GIẢM THÊM ĐẾN 2.000.000Đ' },
  { id: 's5_p1', type: 'string', label: 'Cảnh 05 - Dòng 1 Smember', default: 'SMEMBER & S-STUDENT' },
  { id: 's5_p2', type: 'string', label: 'Cảnh 05 - Dòng 2 Ngân hàng/Ví', default: 'NGÂN HÀNG & VÍ ĐIỆN TỬ' },
  { id: 's5_p3', type: 'string', label: 'Cảnh 05 - Dòng 3 Trả góp', default: 'TRẢ GÓP 3 KHÔNG' },
  { id: 's6_voucher', type: 'string', label: 'Cảnh 06 - Voucher Gia dụng', default: '500K – 1TR' },
  { id: 's7_quota', type: 'string', label: 'Cảnh 07 - Số suất Apple', default: '5.000 SUẤT ĐẦU TIÊN' },
  { id: 's7_off', type: 'string', label: 'Cảnh 07 - Giảm trực tiếp Apple', default: 'GIẢM TRỰC TIẾP 1.000.000Đ' },
  { id: 's8_name', type: 'string', label: 'Cảnh 08 - iPhone 17 Pro Max', default: 'iPhone 17 Pro Max 256GB' },
  { id: 's8_old', type: 'string', label: 'Cảnh 08 - Giá gốc iPhone 17 PM', default: '37.990.000đ' },
  { id: 's8_new', type: 'string', label: 'Cảnh 08 - Giá Sale iPhone 17 PM', default: '34.990.000đ' },
  { id: 's8_smem', type: 'string', label: 'Cảnh 08 - Ưu đãi Smember', default: 'SMEMBER -350K' },
  { id: 's9_name', type: 'string', label: 'Cảnh 09 - iPhone 16e', default: 'iPhone 16e 128GB' },
  { id: 's9_new', type: 'string', label: 'Cảnh 09 - Giá Sale iPhone 16e', default: '14.290.000đ' },
  { id: 's10_ipad1', type: 'string', label: 'Cảnh 10 - iPad A16', default: 'iPad A16 WiFi 128GB' },
  { id: 's10_ipad1_p', type: 'string', label: 'Cảnh 10 - Giá iPad A16', default: '12.090.000đ' },
  { id: 's10_ipad1_sv', type: 'string', label: 'Cảnh 10 - Giá HSSV iPad A16', default: 'HSSV: 11.790.000đ' },
  { id: 's10_ipad2', type: 'string', label: 'Cảnh 10 - iPad Air M4', default: 'iPad Air 11" M4 2026' },
  { id: 's10_ipad2_old', type: 'string', label: 'Cảnh 10 - Giá gốc iPad Air M4', default: '20.990.000đ' },
  { id: 's10_ipad2_p', type: 'string', label: 'Cảnh 10 - Giá Sale iPad Air M4', default: '19.490.000đ' },
  { id: 's10_ipad2_sv', type: 'string', label: 'Cảnh 10 - S-Student iPad Air M4 (PA1)', default: 'ƯU ĐÃI S-STUDENT GIẢM THÊM' },
  { id: 's11_name', type: 'string', label: 'Cảnh 11 - Galaxy S26 Ultra', default: 'Samsung Galaxy S26 Ultra' },
  { id: 's11_old', type: 'string', label: 'Cảnh 11 - Giá gốc S26 Ultra', default: '40.990.000đ' },
  { id: 's11_new', type: 'string', label: 'Cảnh 11 - Giá Sale S26 Ultra', default: '29.990.000đ' },
  { id: 's12_name', type: 'string', label: 'Cảnh 12 - Galaxy Z Fold8', default: 'Samsung Galaxy Z Fold8 5G' },
  { id: 's12_old', type: 'string', label: 'Cảnh 12 - Giá gốc Z Fold8', default: '46.990.000đ' },
  { id: 's12_new', type: 'string', label: 'Cảnh 12 - Giá Sale Z Fold8', default: '38.890.000đ' },
  { id: 's13_a57_p', type: 'string', label: 'Cảnh 13 - Giá Galaxy A57 5G', default: '10.490.000đ' },
  { id: 's13_a07_p', type: 'string', label: 'Cảnh 13 - Giá Galaxy A07 5G', default: '4.490.000đ' },
  { id: 's14_mi_p', type: 'string', label: 'Cảnh 14 - Giá Xiaomi 17T 5G', default: '15.590.000đ' },
  { id: 's14_poco_p', type: 'string', label: 'Cảnh 14 - Giá POCO F9 Ultra 5G', default: '22.790.000đ' },
  { id: 's15_rn_p', type: 'string', label: 'Cảnh 15 - Giá Redmi Note 17 Pro', default: '9.290.000đ' },
  { id: 's15_rnmax_p', type: 'string', label: 'Cảnh 15 - Giá Pro Max 512GB', default: '13.990.000đ' },
  { id: 's15_oppo_p', type: 'string', label: 'Cảnh 15 - Giá OPPO Reno15 5G', default: '13.790.000đ' },
  { id: 's16_asus_b', type: 'string', label: 'Cảnh 16 - Ưu đãi Laptop ASUS', default: 'GIẢM SÂU > 5 TRIỆU' },
  { id: 's17_sd_p', type: 'string', label: 'Cảnh 17 - Thẻ SanDisk 64GB', default: 'DƯỚI 200K' },
  { id: 's17_ssd_p', type: 'string', label: 'Cảnh 17 - SSD 1TB', default: 'GIẢM 50%' },
  { id: 's17_sony_p', type: 'string', label: 'Cảnh 17 - Sony WF-1000XM5', default: 'CHỈ HƠN 4 TRIỆU' },
  { id: 's18_wifi_p', type: 'string', label: 'Cảnh 18 - Wi-Fi', default: 'TỪ 99K' },
  { id: 's18_watch_p', type: 'string', label: 'Cảnh 18 - Đồng hồ', default: 'TỪ 490K' },
  { id: 's18_ac_p', type: 'string', label: 'Cảnh 18 - Máy lạnh 1.5HP', default: '6.490.000đ' },
  { id: 's19_cta', type: 'string', label: 'Cảnh 19 - Nút App Chốt đơn', default: 'CHỐT ĐƠN NGAY ►' },
  { id: 's20_cta', type: 'string', label: 'Cảnh 20 - Thanh CTA Link săn sale', default: 'LINK SĂN SALE Ở MÔ TẢ / GHIM BÌNH LUẬN ↓' },
  { id: 's21_top1', type: 'string', label: 'Outro - Suất Apple', default: '5.000 SUẤT APPLE -1 TRIỆU' },
  { id: 's21_top2', type: 'string', label: 'Outro - Thời gian giá tốt', default: '27–30/11 • GIÁ TỐT NHẤT 2026' },
];

const varDefaults = Object.fromEntries(VARIABLES.map(v => [v.id, v.default]));
const V = (id) => varDefaults[id];

// Portrait 9:16 Shared CSS (zero CSS transform on GSAP targets, WCAG AA verified colors)
const SHARED_CSS = `
${fontsSubCss}
* { box-sizing: border-box; margin: 0; padding: 0; }
html, body { width: 100%; height: 100%; overflow: hidden; background: transparent; }
#root {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  container-type: size;
  font-family: 'Be Vietnam Pro', sans-serif;
  color: #FFFFFF;
}
.stage {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
.stage.obsidian {
  background-color: #0F0406;
  background-image:
    linear-gradient(rgba(223, 6, 45, 0.14) 1.5px, transparent 1.5px),
    linear-gradient(90deg, rgba(223, 6, 45, 0.14) 1.5px, transparent 1.5px);
  background-size: 56px 56px;
}
.stage.transparent { background: transparent; }

.v-blur-bg {
  position: absolute;
  left: 0;
  top: 0;
  width: 1080px;
  height: 1920px;
  object-fit: cover;
  filter: blur(20px) brightness(0.34);
  z-index: 1;
}
.v-win-95 {
  position: absolute;
  left: 27px;
  width: 1026px;
  border-radius: 22px;
  border: 5px solid #FAB71B;
  box-shadow: 10px 10px 0 #DF062D;
  overflow: hidden;
  background: #0F0406;
  z-index: 5;
}
.v-tag-row {
  position: absolute;
  left: 56px;
  right: 120px;
  top: 176px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 14px;
  z-index: 12;
}
.bfd-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.18;
  white-space: nowrap;
}
.bfd-pill.red { background: #C80527; color: #FFFFFF; border: 3.5px solid #FAB71B; }
.bfd-pill.gold { background: #FAB71B; color: #0F0406; border: 3.5px solid #0F0406; }
.bfd-pill.cream { background: #FFF1D6; color: #0F0406; border: 3.5px solid #DF062D; }
.bfd-pill.dark { background: #1E0B0E; color: #FAB71B; border: 3.5px solid #F26B29; }

.bfd-card {
  background: #1E0B0E;
  border: 4px solid #5C1B22;
  border-radius: 22px;
  box-shadow: 10px 10px 0 #DF062D;
}
.bfd-card-gold {
  background: #1E0B0E;
  border: 4px solid #FAB71B;
  border-radius: 22px;
  box-shadow: 10px 10px 0 #DF062D;
}
.bfd-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 999px;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.16;
}
.bfd-head {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.16;
}
.bfd-price-old {
  font-family: 'JetBrains Mono', 'Be Vietnam Pro', monospace;
  font-weight: 700;
  color: #E5D4CE;
  text-decoration: line-through;
  line-height: 1.18;
}
.bfd-price-new {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  color: #FAB71B;
  line-height: 1.14;
}
.bfd-pedestal {
  width: 72%;
  height: 28px;
  border-radius: 999px;
  background: linear-gradient(90deg, #5C1B22, #DF062D, #FAB71B, #DF062D, #5C1B22);
  border: 3px solid #FAB71B;
}
.bfd-scan-beam {
  position: absolute;
  top: -10%;
  left: -30%;
  width: 120px;
  height: 120%;
  background: rgba(250, 183, 27, 0.14);
  z-index: 3;
  pointer-events: none;
}
`;

function wrapScene(id, bodyHtml, scriptBody, bgClass = 'obsidian', extraCss = '') {
  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>${id}</title>
  </head>
  <body>
    <template>
      <style>
${SHARED_CSS}
${extraCss}
      </style>
      <div id="root" data-composition-id="${id}" data-width="1080" data-height="1920">
        <div class="stage ${bgClass}">
          ${bodyHtml}
        </div>
      </div>
      <script>
        const tl = gsap.timeline({ paused: true });
${scriptBody}
        window.__timelines["${id}"] = tl;
      </script>
    </template>
  </body>
</html>
`;
}

const CORNERS_SVG = `
<svg viewBox="0 0 1080 1920" style="position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;">
  <path d="M30 88 L30 40 Q30 30 40 30 L88 30" fill="none" stroke="#DF062D" stroke-width="5" stroke-linecap="round"/>
  <path d="M992 30 L1040 30 Q1050 30 1050 40 L1050 88" fill="none" stroke="#DF062D" stroke-width="5" stroke-linecap="round"/>
</svg>`;

const scenes = [];

// ============================================================================
// S01 (0.00 -> 53.42) — INTRO TALKING HEAD (2 concise top pills, zero face/sub overlap)
// ============================================================================
scenes.push({
  id: 'scene-01', start: 0, dur: 53.42, label: '01: Intro Talking Head — Bối cảnh giá & Sale thật 100%',
  html: wrapScene('scene-01', `
    <div id="s1_p1" class="bfd-pill dark" style="position:absolute;left:64px;top:166px;padding:12px 24px;font-size:26px;border-color:#FAB71B;z-index:12;" data-var-text="s1_chip">${V('s1_chip')}</div>
    <div id="s1_p2" class="bfd-pill red" style="position:absolute;left:64px;top:244px;padding:12px 24px;font-size:26px;border-color:#F26B29;z-index:12;" data-var-text="s1_real">${V('s1_real')}</div>
  `, `
    tl.fromTo("#s1_p1", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 2.2)
      .to("#s1_p1", { opacity: 0, duration: 0.35 }, 19.5)
      .fromTo("#s1_p2", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "back.out(1.5)" }, 25.0)
      .to("#s1_p2", { opacity: 0, duration: 0.35 }, 52.8);
  `, 'transparent')
});

// ============================================================================
// S02 (53.42 -> 59.10) — Nền mờ + Cửa sổ 95% TVC Intro
// ============================================================================
scenes.push({
  id: 'scene-02', start: 53.42, dur: 5.68, label: '02: Tổng quan 4 Quyền lợi Cộng dồn (TVC Chính thức)',
  html: wrapScene('scene-02', `
    <img class="v-blur-bg" data-layout-allow-overlap src="../assets/posters/tvc-intro-poster.jpg" alt="" />
    <div id="s2_tags" class="v-tag-row">
      <span class="bfd-pill red" style="font-size:25px;padding:10px 24px;">27 – 30 THÁNG 11</span>
      <span class="bfd-pill gold" style="font-size:25px;padding:10px 24px;">DEAL CHỒNG DEAL</span>
    </div>
    <div id="s2_win" class="v-win-95" data-layout-allow-overlap style="top:310px;height:577px;">
      <video id="vid_s02" class="clip" src="../assets/media/tvc-intro.mp4" data-start="0" data-duration="5.68" muted playsinline style="width:100%;height:100%;object-fit:contain;display:block;"></video>
    </div>
    <div id="s2_bar" class="bfd-card" data-layout-allow-overlap style="position:absolute;left:64px;right:164px;top:940px;background:#C80527;border:4px solid #FAB71B;padding:24px 28px;text-align:center;z-index:12;">
      <div class="bfd-head" style="font-size:30px;color:#FFFFFF;" data-var-text="s2_bar">${V('s2_bar')}</div>
      <div style="display:flex;justify-content:center;gap:16px;margin-top:14px;">
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:10px 20px;">01</span>
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:10px 20px;">02</span>
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:10px 20px;">03</span>
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:10px 20px;">04</span>
      </div>
    </div>
  `, `
    tl.fromTo("#s2_tags", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.05)
      .fromTo("#s2_win", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.1)
      .fromTo("#s2_bar", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 2.15);
  `)
});

// ============================================================================
// S03 (59.10 -> 79.44) — SVG #1: Chia đôi VS + 2 Đồng hồ tua + Dải sản phẩm thật
// ============================================================================
scenes.push({
  id: 'scene-03', start: 59.10, dur: 20.34, label: '03: 2 Khung giờ Flash Sale Sáng & Tối',
  html: wrapScene('scene-03', `${CORNERS_SVG}
    <div id="s3_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">2 KHUNG GIỜ FLASH SALE</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:flex;flex-direction:column;justify-content:space-between;gap:28px;z-index:8;">
      <!-- Top Card: Morning -->
      <div id="s3_am" class="bfd-card-gold" style="flex:1;padding:26px 28px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <span class="bfd-head" style="font-size:28px;color:#FAB71B;" data-var-text="s3_am_time">${V('s3_am_time')}</span>
          <span style="font-size:20px;font-weight:800;color:#E5D4CE;">ĐT · TABLET · PC</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:18px;">
          <svg viewBox="0 0 180 110" width="260" height="160" style="flex-shrink:0;">
            <path d="M 22 92 A 66 66 0 0 1 158 92" fill="none" stroke="#3A0C12" stroke-width="16" stroke-linecap="round"/>
            <path d="M 22 92 A 66 66 0 0 1 128 36" fill="none" stroke="#FAB71B" stroke-width="16" stroke-linecap="round"/>
            <line id="s3_am_needle" x1="90" y1="92" x2="132" y2="42" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
            <circle cx="90" cy="92" r="8" fill="#FAB71B"/>
            <text x="16" y="108" fill="#E5D4CE" font-family="Be Vietnam Pro" font-size="13" font-weight="700">0%</text>
            <text x="144" y="108" fill="#FAB71B" font-family="Be Vietnam Pro" font-size="13" font-weight="700">50%</text>
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:14px;">
            <div id="s3_am_pct" class="bfd-head" style="font-size:66px;color:#FAB71B;" data-var-text="s3_am_pct">${V('s3_am_pct')}</div>
            <div id="s3_am_strip" style="display:flex;align-items:center;gap:14px;background:#0F0406;padding:12px 16px;border-radius:16px;border:2px solid #5C1B22;">
              <img src="../assets/products/iphone-17-pro-max.png" style="height:78px;object-fit:contain;" alt="iPhone" />
              <img src="../assets/products/ipad-air-m4-11.png" style="height:78px;object-fit:contain;" alt="iPad" />
              <img src="../assets/products/laptop-asus.png" style="height:66px;object-fit:contain;" alt="Laptop" />
            </div>
          </div>
        </div>
      </div>

      <!-- Center VS Pill (strictly pixel positioned) -->
      <div id="s3_vs" data-layout-allow-overlap style="position:absolute;left:372px;top:466px;width:108px;height:52px;background:#C80527;color:#FFFFFF;border:4px solid #FAB71B;border-radius:999px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:900;z-index:12;">VS</div>

      <!-- Bottom Card: Evening -->
      <div id="s3_pm" class="bfd-card" style="flex:1;border-color:#F26B29;padding:26px 28px;display:flex;flex-direction:column;justify-content:space-between;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <span class="bfd-head" style="font-size:28px;color:#F26B29;" data-var-text="s3_pm_time">${V('s3_pm_time')}</span>
          <span style="font-size:20px;font-weight:800;color:#E5D4CE;">AUDIO · GIA DỤNG</span>
        </div>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:18px;">
          <svg viewBox="0 0 180 110" width="260" height="160" style="flex-shrink:0;">
            <path d="M 22 92 A 66 66 0 0 1 158 92" fill="none" stroke="#3A0C12" stroke-width="16" stroke-linecap="round"/>
            <path d="M 22 92 A 66 66 0 0 1 148 56" fill="none" stroke="#DF062D" stroke-width="16" stroke-linecap="round"/>
            <line id="s3_pm_needle" x1="90" y1="92" x2="145" y2="55" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>
            <circle cx="90" cy="92" r="8" fill="#F26B29"/>
            <text x="16" y="108" fill="#E5D4CE" font-family="Be Vietnam Pro" font-size="13" font-weight="700">0%</text>
            <text x="144" y="108" fill="#F26B29" font-family="Be Vietnam Pro" font-size="13" font-weight="700">50%</text>
          </svg>
          <div style="flex:1;display:flex;flex-direction:column;align-items:flex-end;gap:14px;">
            <div id="s3_pm_pct" class="bfd-head" style="font-size:66px;color:#F26B29;" data-var-text="s3_pm_pct">${V('s3_pm_pct')}</div>
            <div id="s3_pm_strip" style="display:flex;align-items:center;gap:12px;background:#0F0406;padding:12px 14px;border-radius:16px;border:2px solid #5C1B22;">
              <img src="../assets/products/sony-wf-1000xm5.png" style="height:68px;object-fit:contain;" alt="Tai nghe" />
              <img src="../assets/products/loa-bluetooth.png" style="height:62px;object-fit:contain;" alt="Loa" />
              <img src="../assets/products/robot-hut-bui.png" style="height:68px;object-fit:contain;" alt="Robot" />
              <img src="../assets/products/smartwatch.png" style="height:68px;object-fit:contain;" alt="Smartwatch" />
            </div>
          </div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s3_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.15)
      .fromTo("#s3_am", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 3.2)
      .fromTo("#s3_am_pct", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)" }, 4.6)
      .fromTo("#s3_am_strip img", { y: 18, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.45, duration: 0.35 }, 8.0)
      .fromTo("#s3_vs", { scale: 0.5, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.38, ease: "back.out(1.8)" }, 10.2)
      .fromTo("#s3_pm", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 10.6)
      .fromTo("#s3_pm_pct", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)" }, 13.4)
      .fromTo("#s3_pm_strip img", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.45, duration: 0.35 }, 15.6);
  `)
});

// ============================================================================
// S04 (79.44 -> 86.26) — Nền mờ + Cửa sổ 95% TVC Vòng quay + Vé Voucher 2TR
// ============================================================================
scenes.push({
  id: 'scene-04', start: 79.44, dur: 6.82, label: '04: Vòng quay may mắn Voucher đến 2 Triệu',
  html: wrapScene('scene-04', `
    <img class="v-blur-bg" data-layout-allow-overlap src="../assets/posters/tvc-wheel-poster.jpg" alt="" />
    <div id="s4_pill" class="v-tag-row">
      <span class="bfd-pill red" style="font-size:26px;padding:10px 26px;">VÒNG QUAY MAY MẮN</span>
    </div>
    <div id="s4_win" class="v-win-95" data-layout-allow-overlap style="top:310px;height:577px;">
      <video id="vid_s04" class="clip" src="../assets/media/tvc-wheel.mp4" data-start="0" data-duration="6.82" data-playback-rate="0.90" muted playsinline style="width:100%;height:100%;object-fit:contain;display:block;"></video>
    </div>
    <div id="s4_ticket" data-layout-allow-overlap style="position:absolute;left:64px;right:164px;top:935px;background:#FFF1D6;color:#0F0406;border:5px solid #DF062D;border-radius:22px;padding:28px 32px;box-shadow:10px 10px 0 #0F0406;z-index:12;text-align:center;">
      <div style="font-size:22px;font-weight:900;color:#B80424;">SĂN VOUCHER TRÊN TRANG CHƯƠNG TRÌNH</div>
      <div class="bfd-head" style="font-size:48px;color:#0F0406;margin-top:8px;" data-var-text="s4_voucher">${V('s4_voucher')}</div>
    </div>
  `, `
    tl.fromTo("#s4_pill", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s4_win", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.15)
      .fromTo("#s4_ticket", { y: 40, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, 4.5);
  `)
});

// ============================================================================
// S05 (86.26 -> 95.60) — SVG #2: Máy quét X-Ray Hóa Đơn + Iconify SVGs
// ============================================================================
scenes.push({
  id: 'scene-05', start: 86.26, dur: 9.34, label: '05: Máy quét X-Ray Hóa Đơn Ưu Đãi',
  html: wrapScene('scene-05', `${CORNERS_SVG}
    <div id="s5_hdr" class="v-tag-row">
      <span class="bfd-pill cream" style="font-size:26px;padding:10px 26px;">TRỪ THẲNG HÓA ĐƠN</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:flex;flex-direction:column;z-index:8;">
      <!-- Scanner Housing -->
      <div id="s5_scan" style="background:#1E0B0E;border:4px solid #FAB71B;border-radius:22px;padding:22px 28px;display:flex;flex-direction:column;gap:14px;z-index:10;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="width:16px;height:16px;border-radius:999px;background:#FAB71B;"></span>
          <span class="bfd-head" style="font-size:28px;color:#FAB71B;">CỔNG QUÉT X-RAY ƯU ĐÃI</span>
          <span style="width:16px;height:16px;border-radius:999px;background:#DF062D;"></span>
        </div>
        <div style="height:12px;border-radius:999px;background:linear-gradient(90deg,#9E031E,#DF062D,#FAB71B,#DF062D,#9E031E);"></div>
      </div>
      <!-- Cream Receipt -->
      <div id="s5_receipt" data-layout-allow-overlap style="margin:-10px 28px 0;background:#FFF1D6;border:4px solid #0F0406;border-radius:0 0 26px 26px;padding:34px 28px 28px;flex:1;display:flex;flex-direction:column;justify-content:space-between;box-shadow:10px 10px 0 #DF062D;">
        <div style="text-align:center;font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:800;color:#B80424;padding-bottom:14px;border-bottom:3px dashed #DF062D;">HÓA ĐƠN BLACK FIRE-DAY</div>
        <div id="s5_r1" style="background:#1E0B0E;border:3.5px solid #DF062D;border-radius:18px;padding:22px 24px;display:flex;align-items:center;gap:20px;">
          <img src="../assets/icons/shield.svg" style="width:64px;height:64px;flex-shrink:0;" alt="Smember" />
          <div>
            <div class="bfd-head" style="font-size:28px;color:#FAB71B;" data-var-text="s5_p1">${V('s5_p1')}</div>
            <div style="font-size:21px;font-weight:600;color:#FFFFFF;margin-top:6px;">Trừ trực tiếp trên hóa đơn ✓</div>
          </div>
        </div>
        <div id="s5_r2" style="background:#1E0B0E;border:3.5px solid #F26B29;border-radius:18px;padding:22px 24px;display:flex;align-items:center;gap:20px;">
          <img src="../assets/icons/bank.svg" style="width:64px;height:64px;flex-shrink:0;" alt="Ngân hàng" />
          <div>
            <div class="bfd-head" style="font-size:28px;color:#F26B29;" data-var-text="s5_p2">${V('s5_p2')}</div>
            <div style="font-size:21px;font-weight:600;color:#FFFFFF;margin-top:6px;">Giảm thêm khi thanh toán ✓</div>
          </div>
        </div>
        <div id="s5_r3" style="background:#C80527;border:3.5px solid #0F0406;border-radius:18px;padding:22px 24px;display:flex;align-items:center;gap:20px;">
          <img src="../assets/icons/wallet.svg" style="width:64px;height:64px;flex-shrink:0;" alt="Trả góp 3 KHÔNG" />
          <div>
            <div class="bfd-head" style="font-size:28px;color:#FAB71B;" data-var-text="s5_p3">${V('s5_p3')}</div>
            <div style="font-size:21px;font-weight:700;color:#FFFFFF;margin-top:6px;">0% Lãi • 0đ Phí • 0đ Trả trước ✓</div>
          </div>
        </div>
        <div style="display:flex;justify-content:center;gap:8px;opacity:0.7;">
          <span style="width:6px;height:28px;background:#0F0406;"></span><span style="width:14px;height:28px;background:#0F0406;"></span>
          <span style="width:4px;height:28px;background:#0F0406;"></span><span style="width:12px;height:28px;background:#0F0406;"></span>
          <span style="width:8px;height:28px;background:#0F0406;"></span><span style="width:16px;height:28px;background:#0F0406;"></span>
          <span style="width:5px;height:28px;background:#0F0406;"></span><span style="width:10px;height:28px;background:#0F0406;"></span>
          <span style="width:14px;height:28px;background:#0F0406;"></span><span style="width:7px;height:28px;background:#0F0406;"></span>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s5_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s5_scan", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.3)
      .fromTo("#s5_receipt", { y: -36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }, 0.6)
      .fromTo("#s5_r1", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 1.2)
      .fromTo("#s5_r2", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 5.65)
      .fromTo("#s5_r3", { scale: 0.9, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 7.6);
  `)
});

// ============================================================================
// S06 (95.60 -> 107.52) — SVG #3: Bản mạch Radar + 4 Ảnh sản phẩm thật Gia dụng
// ============================================================================
scenes.push({
  id: 'scene-06', start: 95.60, dur: 11.92, label: '06: Bản mạch Radar + 4 Ảnh sản phẩm Gia dụng thật',
  html: wrapScene('scene-06', `${CORNERS_SVG}
    <div id="s6_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">MUA ĐT / LAPTOP 27–30/11</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;z-index:8;">
      <!-- Radar & Copper Circuit Backdrop -->
      <svg viewBox="0 0 852 984" style="position:absolute;inset:0;width:100%;height:100%;z-index:1;">
        <circle cx="426" cy="492" r="390" fill="none" stroke="#3A0C12" stroke-width="4" stroke-dasharray="14 14"/>
        <circle cx="426" cy="492" r="270" fill="none" stroke="#5C1B22" stroke-width="4"/>
        <path id="s6_trace1" d="M 426 492 L 195 200" stroke="#FAB71B" stroke-width="7" stroke-linecap="round"/>
        <path id="s6_trace2" d="M 426 492 L 657 200" stroke="#FAB71B" stroke-width="7" stroke-linecap="round"/>
        <path id="s6_trace3" d="M 426 492 L 195 784" stroke="#F26B29" stroke-width="7" stroke-linecap="round"/>
        <path id="s6_trace4" d="M 426 492 L 657 784" stroke="#F26B29" stroke-width="7" stroke-linecap="round"/>
        <circle cx="265" cy="288" r="10" fill="#FAB71B"/><circle cx="587" cy="288" r="10" fill="#FAB71B"/>
        <circle cx="265" cy="696" r="10" fill="#F26B29"/><circle cx="587" cy="696" r="10" fill="#F26B29"/>
      </svg>

      <!-- 4 Real Appliance Cutout Pods (top labels above images so center hub never collides) -->
      <div style="position:relative;z-index:2;height:100%;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr;gap:220px 30px;">
        <div id="s6_a1" style="background:radial-gradient(circle at 50% 60%, rgba(250,183,27,0.22), #1E0B0E 72%);border:3.5px solid #FAB71B;border-radius:22px;padding:18px 16px 14px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:8px 8px 0 #DF062D;">
          <div class="bfd-head" style="font-size:24px;color:#FAB71B;text-align:center;">ROBOT HÚT BỤI</div>
          <img src="../assets/products/robot-hut-bui.png" style="height:245px;max-width:94%;object-fit:contain;" alt="Robot hút bụi" />
        </div>
        <div id="s6_a2" style="background:radial-gradient(circle at 50% 60%, rgba(250,183,27,0.22), #1E0B0E 72%);border:3.5px solid #FAB71B;border-radius:22px;padding:18px 16px 14px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:8px 8px 0 #DF062D;">
          <div class="bfd-head" style="font-size:24px;color:#FAB71B;text-align:center;">TIVI CHÍNH HÃNG</div>
          <img src="../assets/products/tivi-4k.png" style="height:235px;max-width:94%;object-fit:contain;" alt="Tivi 4K" />
        </div>
        <div id="s6_a3" style="background:radial-gradient(circle at 50% 42%, rgba(242,107,41,0.22), #1E0B0E 72%);border:3.5px solid #F26B29;border-radius:22px;padding:14px 16px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:8px 8px 0 #DF062D;">
          <img src="../assets/products/tu-lanh.png" style="height:245px;max-width:94%;object-fit:contain;" alt="Tủ lạnh" />
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;text-align:center;">TỦ LẠNH</div>
        </div>
        <div id="s6_a4" style="background:radial-gradient(circle at 50% 42%, rgba(242,107,41,0.22), #1E0B0E 72%);border:3.5px solid #F26B29;border-radius:22px;padding:14px 16px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;box-shadow:8px 8px 0 #DF062D;">
          <img src="../assets/products/may-giat.png" style="height:245px;max-width:94%;object-fit:contain;" alt="Máy giặt" />
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;text-align:center;">MÁY GIẶT</div>
        </div>
      </div>

      <!-- Center Voucher Ticket Hub (pixel centered in 852x984: left 201, top 400, w 450, h 184) -->
      <div id="s6_voucher" style="position:absolute;left:201px;top:400px;width:450px;height:184px;background:#FFF1D6;border:5px solid #DF062D;border-radius:22px;box-shadow:10px 10px 0 #0F0406;padding:18px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:6;">
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="../assets/icons/coupons.svg" style="width:36px;height:36px;" alt="Voucher" />
          <span class="bfd-head" style="font-size:23px;color:#B80424;">TẶNG VOUCHER</span>
        </div>
        <div class="bfd-head" style="font-size:52px;color:#0F0406;margin-top:4px;" data-var-text="s6_voucher">${V('s6_voucher')}</div>
        <div style="font-size:20px;font-weight:800;color:#0F0406;margin-top:2px;">MUA ĐỒ GIA DỤNG</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s6_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.1)
      .fromTo("#s6_voucher", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, 5.0)
      .fromTo("#s6_trace1, #s6_a1", { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 9.6)
      .fromTo("#s6_trace2, #s6_a2", { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 10.4)
      .fromTo("#s6_trace3, #s6_a3", { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 10.95)
      .fromTo("#s6_trace4, #s6_a4", { scale: 0.86, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 11.35);
  `)
});

// ============================================================================
// S07 (107.52 -> 121.98) — Nền mờ + Cửa sổ 95% Banner Apple 1TR + 5.000 Suất
// ============================================================================
scenes.push({
  id: 'scene-07', start: 107.52, dur: 14.46, label: '07: Nhóm Apple — 5.000 Suất Giảm 1 Triệu Tại Cửa Hàng',
  html: wrapScene('scene-07', `
    <img class="v-blur-bg" data-layout-allow-overlap src="../assets/banners/kv-dday.jpg" alt="" />
    <div id="s7_tags" class="v-tag-row">
      <span class="bfd-pill red" style="font-size:25px;padding:10px 24px;">NHÓM APPLE</span>
      <span class="bfd-pill gold" style="font-size:25px;padding:10px 24px;">TẠI CỬA HÀNG</span>
    </div>
    <div id="s7_win" class="v-win-95" data-layout-allow-overlap style="top:320px;height:412px;">
      <img src="../assets/banners/dday-apple-1tr.jpg" style="width:100%;height:100%;object-fit:contain;display:block;" alt="Apple Giảm 1 Triệu" />
    </div>
    <div id="s7_bot" class="bfd-card-gold" data-layout-allow-overlap style="position:absolute;left:64px;right:164px;top:786px;padding:30px 32px;text-align:center;z-index:12;">
      <div class="bfd-head" style="font-size:50px;color:#FAB71B;" data-var-text="s7_quota">${V('s7_quota')}</div>
      <div class="bfd-head" style="font-size:32px;color:#FFFFFF;margin-top:10px;" data-var-text="s7_off">${V('s7_off')}</div>
    </div>
  `, `
    tl.fromTo("#s7_tags", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.2)
      .fromTo("#s7_win", { scale: 0.93, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" }, 3.4)
      .fromTo("#s7_bot", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 6.1);
  `)
});

// Helper: Single Product Portrait Hero (S08, S09, S11, S12)
function buildPortraitHero({ id, start, dur, label, pillLeft, pillRight, imgFile, imgAlt, nameVar, oldVar, newVar, badgesHtml, cues }) {
  return {
    id, start, dur, label,
    html: wrapScene(id, `${CORNERS_SVG}
      <div id="${id}_tags" class="v-tag-row">
        <span class="bfd-pill red" style="font-size:24px;padding:10px 24px;">${pillLeft}</span>
        ${pillRight ? `<span class="bfd-pill gold" style="font-size:24px;padding:10px 24px;">${pillRight}</span>` : ''}
      </div>
      <div id="${id}_card" class="bfd-card-gold" style="position:absolute;left:64px;right:164px;top:276px;height:984px;padding:34px 36px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;z-index:8;overflow:hidden;">
        <div id="${id}_beam" class="bfd-scan-beam" data-layout-allow-overlap data-layout-allow-overflow></div>
        <div class="bfd-head" style="font-size:38px;color:#FFFFFF;position:relative;z-index:4;" data-var-text="${nameVar}">${V(nameVar)}</div>
        <img id="${id}_img" src="../assets/products/${imgFile}" style="height:490px;max-width:92%;object-fit:contain;position:relative;z-index:4;" alt="${imgAlt}" />
        <div id="${id}_ped" class="bfd-pedestal" style="position:relative;z-index:3;"></div>
        <div style="position:relative;z-index:4;width:100%;">
          ${oldVar ? `<div id="${id}_old" class="bfd-price-old" style="font-size:32px;" data-var-text="${oldVar}">${V(oldVar)}</div>` : ''}
          <div id="${id}_new" class="bfd-price-new" style="font-size:74px;margin-top:6px;" data-var-text="${newVar}">${V(newVar)}</div>
          <div id="${id}_badges" style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;margin-top:16px;">
            ${badgesHtml}
          </div>
        </div>
      </div>
    `, `
      tl.fromTo("#${id}_tags", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.15)
        .fromTo("#${id}_card", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.25)
        .fromTo("#${id}_img, #${id}_ped", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, ${cues.prod})
        .fromTo("#${id}_beam", { x: -120, rotation: 14 }, { x: 1050, rotation: 14, duration: 1.35, ease: "power2.inOut" }, ${cues.prod + 0.4})
        ${oldVar ? `.fromTo("#${id}_old", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${cues.old})` : ''}
        .fromTo("#${id}_new", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.8)" }, ${cues.price})
        .fromTo("#${id}_badges > *", { y: 16, scale: 0.88, opacity: 0 }, { y: 0, scale: 1, opacity: 1, stagger: ${cues.stagger}, duration: 0.36, ease: "back.out(1.6)" }, ${cues.badges});
    `)
  };
}

// S08 — iPhone 17 Pro Max 256GB
scenes.push(buildPortraitHero({
  id: 'scene-08', start: 121.98, dur: 8.08, label: '08: iPhone 17 Pro Max 256GB',
  pillLeft: 'APPLE FLAGSHIP', pillRight: '-3 TRIỆU',
  imgFile: 'iphone-17-pro-max.png', imgAlt: 'iPhone 17 Pro Max 256GB',
  nameVar: 's8_name', oldVar: 's8_old', newVar: 's8_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:24px;padding:12px 22px;">GIẢM THẲNG 3 TRIỆU</span>
    <span class="bfd-badge" style="background:#FFF1D6;color:#B80424;border:3px solid #0F0406;font-size:24px;padding:12px 22px;" data-var-text="s8_smem">${V('s8_smem')}</span>
  `,
  cues: { prod: 0.25, old: 3.1, price: 4.9, badges: 2.4, stagger: 4.9 }
}));

// S09 — iPhone 16e 128GB
scenes.push(buildPortraitHero({
  id: 'scene-09', start: 130.06, dur: 9.84, label: '09: iPhone 16e 128GB',
  pillLeft: 'IPHONE MỚI RẺ NHẤT', pillRight: null,
  imgFile: 'iphone-16e.png', imgAlt: 'iPhone 16e 128GB',
  nameVar: 's9_name', oldVar: null, newVar: 's9_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#FFF1D6;color:#0F0406;border:3px solid #0F0406;font-size:22px;padding:11px 20px;">CHIP APPLE A18</span>
    <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:22px;padding:11px 20px;">APPLE INTELLIGENCE VN</span>
  `,
  cues: { prod: 5.2, old: 1.0, price: 7.2, badges: 2.5, stagger: 1.1 }
}));

// ============================================================================
// S10 (139.90 -> 161.96) — 2 Cột: iPad A16 & iPad Air 11" M4 (PA1)
// ============================================================================
scenes.push({
  id: 'scene-10', start: 139.90, dur: 22.06, label: '10: iPad A16 & iPad Air 11" M4 2026 (PA1)',
  html: wrapScene('scene-10', `${CORNERS_SVG}
    <div id="s10_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">IPAD CHÍNH HÃNG · GIÁ TỐT</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:grid;grid-template-columns:1fr 1fr;gap:22px;z-index:8;">
      <div id="s10_c1" class="bfd-card" style="padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;" data-var-text="s10_ipad1">${V('s10_ipad1')}</div>
        <img src="../assets/products/ipad-a16.png" style="height:410px;max-width:92%;object-fit:contain;" alt="iPad A16" />
        <div style="width:100%;">
          <div class="bfd-price-new" style="font-size:48px;" data-var-text="s10_ipad1_p">${V('s10_ipad1_p')}</div>
          <div id="s10_sv1" class="bfd-badge" style="margin-top:14px;background:#FFF1D6;color:#B80424;border:3px solid #0F0406;font-size:22px;padding:11px 16px;" data-var-text="s10_ipad1_sv">${V('s10_ipad1_sv')}</div>
        </div>
      </div>
      <div id="s10_c2" class="bfd-card-gold" style="padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;" data-var-text="s10_ipad2">${V('s10_ipad2')}</div>
        <img src="../assets/products/ipad-air-m4-11.png" style="height:395px;max-width:92%;object-fit:contain;" alt="iPad Air M4" />
        <div style="width:100%;">
          <div class="bfd-price-old" style="font-size:26px;" data-var-text="s10_ipad2_old">${V('s10_ipad2_old')}</div>
          <div class="bfd-price-new" style="font-size:48px;margin-top:4px;" data-var-text="s10_ipad2_p">${V('s10_ipad2_p')}</div>
          <div id="s10_sv2" class="bfd-badge" style="margin-top:12px;background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:20px;padding:11px 14px;" data-var-text="s10_ipad2_sv">${V('s10_ipad2_sv')}</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s10_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.15)
      .fromTo("#s10_c1", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 2.6)
      .fromTo("#s10_sv1", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 8.0)
      .fromTo("#s10_c2", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 12.8)
      .fromTo("#s10_sv2", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 19.4);
  `)
});

// S11 — Samsung Galaxy S26 Ultra
scenes.push(buildPortraitHero({
  id: 'scene-11', start: 161.96, dur: 19.24, label: '11: Samsung Galaxy S26 Ultra',
  pillLeft: '-27%', pillRight: 'GIẢM THẲNG 11 TRIỆU',
  imgFile: 'galaxy-s26-ultra.png', imgAlt: 'Samsung Galaxy S26 Ultra',
  nameVar: 's11_name', oldVar: 's11_old', newVar: 's11_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#FFF1D6;color:#0F0406;border:3px solid #0F0406;font-size:22px;padding:10px 18px;">SMEMBER -300K</span>
    <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:22px;padding:10px 18px;">S-STUDENT -500K</span>
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:22px;padding:10px 18px;">VOUCHER 1TR GIA DỤNG</span>
  `,
  cues: { prod: 3.6, old: 9.0, price: 11.6, badges: 9.2, stagger: 2.2 }
}));

// S12 — Samsung Galaxy Z Fold8 5G
scenes.push(buildPortraitHero({
  id: 'scene-12', start: 181.20, dur: 8.54, label: '12: Samsung Galaxy Z Fold8 5G',
  pillLeft: 'SIÊU PHẨM GẬP -17%', pillRight: null,
  imgFile: 'galaxy-z-fold8.png', imgAlt: 'Samsung Galaxy Z Fold8 5G',
  nameVar: 's12_name', oldVar: 's12_old', newVar: 's12_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:24px;padding:12px 24px;">GIẢM 17%</span>
    <span class="bfd-badge" style="background:#FFF1D6;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:12px 24px;">GALAXY AI TÍCH HỢP</span>
  `,
  cues: { prod: 0.4, old: 4.1, price: 6.0, badges: 2.4, stagger: 0.6 }
}));

// ============================================================================
// S13 (189.74 -> 199.08) — 2 Cột: Galaxy A57 5G & Galaxy A07 5G
// ============================================================================
scenes.push({
  id: 'scene-13', start: 189.74, dur: 9.34, label: '13: Galaxy A57 5G & Galaxy A07 5G',
  html: wrapScene('scene-13', `${CORNERS_SVG}
    <div id="s13_hdr" class="v-tag-row">
      <span class="bfd-pill cream" style="font-size:26px;padding:10px 26px;">TẦM TRUNG PHỔ THÔNG</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:grid;grid-template-columns:1fr 1fr;gap:22px;z-index:8;">
      <div id="s13_c1" class="bfd-card" style="padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;">GALAXY A57 5G</div>
        <img src="../assets/products/galaxy-a57-5g.png" style="height:430px;max-width:92%;object-fit:contain;" alt="Galaxy A57 5G" />
        <div>
          <div class="bfd-price-new" style="font-size:48px;" data-var-text="s13_a57_p">${V('s13_a57_p')}</div>
          <div class="bfd-badge" style="margin-top:12px;background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:23px;padding:11px 22px;">GIẢM 22%</div>
        </div>
      </div>
      <div id="s13_c2" class="bfd-card-gold" style="padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;">GALAXY A07 5G</div>
        <img src="../assets/products/galaxy-a07-5g.png" style="height:430px;max-width:92%;object-fit:contain;" alt="Galaxy A07 5G" />
        <div>
          <div class="bfd-price-new" style="font-size:48px;" data-var-text="s13_a07_p">${V('s13_a07_p')}</div>
          <div class="bfd-badge" style="margin-top:12px;background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:23px;padding:11px 22px;">GIẢM 24%</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s13_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s13_c1", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.2)
      .fromTo("#s13_c2", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 5.1);
  `)
});

// ============================================================================
// S14 (199.08 -> 216.40) — 2 Cột: Xiaomi 17T 5G & POCO F9 Ultra 5G
// ============================================================================
scenes.push({
  id: 'scene-14', start: 199.08, dur: 17.32, label: '14: Xiaomi 17T 5G & POCO F9 Ultra 5G',
  html: wrapScene('scene-14', `${CORNERS_SVG}
    <div id="s14_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">HIỆU NĂNG GIÁ SỐC</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:grid;grid-template-columns:1fr 1fr;gap:22px;z-index:8;">
      <div id="s14_c1" class="bfd-card" style="padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:27px;color:#FFFFFF;">XIAOMI 17T 5G<br/>512GB</div>
        <img src="../assets/products/xiaomi-17t-5g.png" style="height:400px;max-width:92%;object-fit:contain;" alt="Xiaomi 17T 5G" />
        <div>
          <div class="bfd-price-old" style="font-size:26px;">20.990.000đ</div>
          <div class="bfd-price-new" style="font-size:48px;margin-top:4px;" data-var-text="s14_mi_p">${V('s14_mi_p')}</div>
          <div class="bfd-badge" style="margin-top:12px;background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:23px;padding:11px 22px;">GIẢM 26%</div>
        </div>
      </div>
      <div id="s14_c2" class="bfd-card-gold" style="padding:28px 20px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:27px;color:#FFFFFF;">POCO F9 ULTRA<br/>5G</div>
        <img src="../assets/products/poco-f9-ultra.png" style="height:400px;max-width:92%;object-fit:contain;" alt="POCO F9 Ultra 5G" />
        <div>
          <div class="bfd-price-old" style="font-size:26px;">29.990.000đ</div>
          <div class="bfd-price-new" style="font-size:48px;margin-top:4px;" data-var-text="s14_poco_p">${V('s14_poco_p')}</div>
          <div class="bfd-badge" style="margin-top:12px;background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:23px;padding:11px 22px;">GIẢM 24%</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s14_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.15)
      .fromTo("#s14_c1", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, 3.8)
      .fromTo("#s14_c2", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, 10.1);
  `)
});

// ============================================================================
// S15 (216.40 -> 229.08) — 2 Trên + 1 Rộng Dưới: Redmi Note 17 & OPPO Reno15
// ============================================================================
scenes.push({
  id: 'scene-15', start: 216.40, dur: 12.68, label: '15: Redmi Note 17 Pro / Pro Max & OPPO Reno15 5G',
  html: wrapScene('scene-15', `${CORNERS_SVG}
    <div id="s15_hdr" class="v-tag-row">
      <span class="bfd-pill red" style="font-size:25px;padding:10px 26px;">REDMI NOTE 17 &amp; OPPO RENO15</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:flex;flex-direction:column;gap:22px;z-index:8;">
      <div style="height:560px;display:grid;grid-template-columns:1fr 1fr;gap:22px;">
        <div id="s15_c1" class="bfd-card" style="padding:22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;">REDMI NOTE 17 PRO</div>
          <img src="../assets/products/redmi-note-17-pro.png" style="height:290px;max-width:92%;object-fit:contain;" alt="Redmi Note 17 Pro" />
          <div class="bfd-price-new" style="font-size:44px;" data-var-text="s15_rn_p">${V('s15_rn_p')}</div>
        </div>
        <div id="s15_c2" class="bfd-card-gold" style="padding:22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;">PRO MAX 512GB</div>
          <img src="../assets/products/redmi-note-17-pro-max.png" style="height:290px;max-width:92%;object-fit:contain;" alt="Redmi Note 17 Pro Max" />
          <div class="bfd-price-new" style="font-size:44px;" data-var-text="s15_rnmax_p">${V('s15_rnmax_p')}</div>
        </div>
      </div>
      <div id="s15_c3" class="bfd-card-gold" style="flex:1;padding:24px 32px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
        <img src="../assets/products/oppo-reno15-5g.png" style="height:320px;max-width:42%;object-fit:contain;" alt="OPPO Reno15 5G" />
        <div style="text-align:right;flex:1;">
          <div class="bfd-head" style="font-size:32px;color:#FFFFFF;">OPPO RENO15 5G</div>
          <div class="bfd-price-new" style="font-size:58px;margin-top:10px;" data-var-text="s15_oppo_p">${V('s15_oppo_p')}</div>
          <div class="bfd-badge" style="margin-top:14px;background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:24px;padding:11px 24px;">GIẢM 19%</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s15_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s15_c1", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.0)
      .fromTo("#s15_c2", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 4.5)
      .fromTo("#s15_c3", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 8.1);
  `)
});

// ============================================================================
// S16 (229.08 -> 239.84) — 1 Rộng Trên + 2 Dưới: Laptop ASUS, HP Victus, Acer Nitro
// ============================================================================
scenes.push({
  id: 'scene-16', start: 229.08, dur: 10.76, label: '16: Laptop ASUS, HP Victus & Acer Nitro RTX 5050',
  html: wrapScene('scene-16', `${CORNERS_SVG}
    <div id="s16_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">LAPTOP XẢ KHO</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:flex;flex-direction:column;gap:22px;z-index:8;">
      <div id="s16_c1" class="bfd-card" style="height:400px;border-color:#DF062D;padding:24px 32px;display:flex;align-items:center;justify-content:space-between;gap:24px;">
        <img src="../assets/products/laptop-asus.png" style="height:290px;max-width:48%;object-fit:contain;" alt="Laptop ASUS" />
        <div style="text-align:right;flex:1;">
          <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">LAPTOP ASUS</div>
          <div class="bfd-badge" style="margin-top:16px;background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:26px;padding:13px 22px;" data-var-text="s16_asus_b">${V('s16_asus_b')}</div>
        </div>
      </div>
      <div style="flex:1;display:grid;grid-template-columns:1fr 1fr;gap:22px;">
        <div id="s16_c2" class="bfd-card" style="padding:24px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div class="bfd-head" style="font-size:25px;color:#FFFFFF;">HP VICTUS GAMING</div>
          <img src="../assets/products/hp-victus.png" style="height:270px;max-width:94%;object-fit:contain;" alt="HP Victus" />
          <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:22px;padding:11px 20px;">GIẢM CỰC SỐC</span>
        </div>
        <div id="s16_c3" class="bfd-card-gold" style="padding:24px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div class="bfd-head" style="font-size:25px;color:#FFFFFF;">ACER NITRO RTX 5050</div>
          <img src="../assets/products/acer-nitro-rtx5050.png" style="height:270px;max-width:94%;object-fit:contain;" alt="Acer Nitro RTX 5050" />
          <span class="bfd-badge" style="background:#F26B29;color:#0F0406;border:3px solid #0F0406;font-size:20px;padding:11px 18px;">XẢ KHO KHÔNG PHANH</span>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s16_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s16_c1", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 3.4)
      .fromTo("#s16_c2", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 6.3)
      .fromTo("#s16_c3", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 8.0);
  `)
});

// ============================================================================
// S17 (239.84 -> 253.92) — 2 Gọn Trên + Hero ANC Radar: SanDisk, SSD 1TB, Sony XM5
// ============================================================================
scenes.push({
  id: 'scene-17', start: 239.84, dur: 14.08, label: '17: SanDisk 64GB, SSD 1TB & Sony WF-1000XM5',
  html: wrapScene('scene-17', `${CORNERS_SVG}
    <div id="s17_hdr" class="v-tag-row">
      <span class="bfd-pill cream" style="font-size:26px;padding:10px 26px;">LƯU TRỮ &amp; ÂM THANH</span>
    </div>
    <div style="position:absolute;left:64px;right:164px;top:276px;height:984px;display:flex;flex-direction:column;gap:22px;z-index:8;">
      <div style="height:420px;display:grid;grid-template-columns:1fr 1fr;gap:22px;">
        <div id="s17_c1" class="bfd-card" style="padding:20px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;">SANDISK 64GB</div>
          <img src="../assets/products/sandisk-64gb.png" style="height:200px;max-width:90%;object-fit:contain;" alt="SanDisk 64GB" />
          <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;font-size:24px;padding:10px 22px;" data-var-text="s17_sd_p">${V('s17_sd_p')}</span>
        </div>
        <div id="s17_c2" class="bfd-card" style="padding:20px 18px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;">SSD DI ĐỘNG 1TB</div>
          <img src="../assets/products/ssd-portable-1tb.png" style="height:210px;max-width:90%;object-fit:contain;" alt="SSD 1TB" />
          <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:24px;padding:10px 22px;" data-var-text="s17_ssd_p">${V('s17_ssd_p')}</span>
        </div>
      </div>
      <div id="s17_c3" class="bfd-card-gold" style="flex:1;padding:24px 28px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;text-align:center;">
        <div class="bfd-head" style="font-size:30px;color:#FFFFFF;">TAI NGHE SONY WF-1000XM5</div>
        <div style="position:relative;width:100%;height:290px;display:flex;align-items:center;justify-content:center;">
          <svg viewBox="0 0 500 280" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">
            <circle cx="250" cy="140" r="126" fill="none" stroke="#DF062D" stroke-width="3.5" stroke-dasharray="12 10"/>
            <circle cx="250" cy="140" r="88" fill="none" stroke="#FAB71B" stroke-width="3.5"/>
          </svg>
          <img src="../assets/products/sony-wf-1000xm5.png" style="height:245px;max-width:80%;object-fit:contain;position:relative;z-index:2;" alt="Sony WF-1000XM5" />
        </div>
        <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
          <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;font-size:23px;padding:11px 22px;">FLASH SALE 27/11</span>
          <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:23px;padding:11px 22px;" data-var-text="s17_sony_p">${V('s17_sony_p')}</span>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s17_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s17_c1", { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.2)
      .fromTo("#s17_c2", { y: 32, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 5.1)
      .fromTo("#s17_c3", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 8.0);
  `)
});

// ============================================================================
// S18 (253.92 -> 266.80) — SVG #4: Bục Xếp Hạng 3 Bậc Tăng Dần
// ============================================================================
scenes.push({
  id: 'scene-18', start: 253.92, dur: 12.88, label: '18: Bục xếp hạng 3 bậc — Wi-Fi 99K, Đồng hồ 490K, Máy lạnh 6,49TR',
  html: wrapScene('scene-18', `${CORNERS_SVG}
    <div id="s18_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">GIA DỤNG MỞ BÁN TỪ 99K</span>
    </div>
    <div class="bfd-card" style="position:absolute;left:64px;right:164px;top:276px;height:984px;padding:28px 22px 0;display:grid;grid-template-columns:1fr 1fr 1.22fr;gap:16px;align-items:end;overflow:hidden;z-index:8;">
      <!-- Podium 1 -->
      <div id="s18_c1" style="display:flex;flex-direction:column;align-items:center;gap:14px;">
        <img src="../assets/products/router-wifi.png" style="height:210px;max-width:100%;object-fit:contain;" alt="Router Wi-Fi" />
        <div style="width:100%;height:330px;background:#3A0C12;border:3.5px solid #FAB71B;border-bottom:none;border-radius:20px 20px 0 0;padding:24px 10px;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#FFF1D6;">PHÁT WI-FI</div>
          <div class="bfd-head" style="font-size:40px;color:#FAB71B;margin-top:14px;" data-var-text="s18_wifi_p">${V('s18_wifi_p')}</div>
        </div>
      </div>
      <!-- Podium 2 -->
      <div id="s18_c2" style="display:flex;flex-direction:column;align-items:center;gap:14px;">
        <img src="../assets/products/smartwatch.png" style="height:220px;max-width:100%;object-fit:contain;" alt="Smartwatch" />
        <div style="width:100%;height:450px;background:#C80527;border:3.5px solid #FAB71B;border-bottom:none;border-radius:20px 20px 0 0;padding:24px 10px;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#FFFFFF;">ĐỒNG HỒ</div>
          <div class="bfd-head" style="font-size:40px;color:#FAB71B;margin-top:14px;" data-var-text="s18_watch_p">${V('s18_watch_p')}</div>
        </div>
      </div>
      <!-- Podium 3 -->
      <div id="s18_c3" style="display:flex;flex-direction:column;align-items:center;gap:14px;">
        <img src="../assets/products/ac-inverter-15hp.png" style="height:130px;max-width:100%;object-fit:contain;" alt="Máy lạnh 1.5HP" />
        <div style="width:100%;height:580px;background:#FAB71B;border:4px solid #0F0406;border-bottom:none;border-radius:20px 20px 0 0;padding:24px 10px;text-align:center;">
          <div class="bfd-head" style="font-size:24px;color:#0F0406;">MÁY LẠNH<br/>1.5HP</div>
          <div class="bfd-head" style="font-size:38px;color:#9E031E;margin-top:18px;" data-var-text="s18_ac_p">${V('s18_ac_p')}</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s18_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s18_c1", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, 1.2)
      .fromTo("#s18_c2", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, 5.4)
      .fromTo("#s18_c3", { y: 80, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 7.6);
  `)
});

// ============================================================================
// S19 (266.80 -> 292.16) — SVG #5: Màn hình App Smartphone + Iconify + Con trỏ
// ============================================================================
scenes.push({
  id: 'scene-19', start: 266.80, dur: 25.36, label: '19: 3 Bước trước giờ G trên App CellphoneS',
  html: wrapScene('scene-19', `${CORNERS_SVG}
    <div id="s19_hdr" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:26px;padding:10px 26px;">3 BƯỚC TRƯỚC GIỜ G</span>
    </div>
    <div id="s19_phone" style="position:absolute;left:96px;right:196px;top:276px;height:984px;background:#1E0B0E;border:6px solid #FAB71B;border-radius:46px;padding:24px 32px 32px;display:flex;flex-direction:column;justify-content:space-between;box-shadow:12px 12px 0 #DF062D;z-index:8;">
      <div style="width:170px;height:18px;border-radius:999px;background:#0F0406;margin:0 auto;"></div>
      <div style="background:#C80527;border-radius:20px;padding:22px 24px;text-align:center;">
        <div class="bfd-head" style="font-size:32px;color:#FFFFFF;">APP CELLPHONES · GIỜ G</div>
      </div>
      <div id="s19_st1" style="background:#FFF1D6;border:4px solid #DF062D;border-radius:22px;padding:24px 26px;display:flex;align-items:center;gap:20px;">
        <img src="../assets/icons/shield.svg" style="width:60px;height:60px;flex-shrink:0;" alt="Smember" />
        <div>
          <div class="bfd-head" style="font-size:27px;color:#B80424;">01. ĐĂNG NHẬP SMEMBER ✓</div>
          <div style="font-size:21px;font-weight:700;color:#0F0406;margin-top:6px;">Sẵn sàng trước giờ mở bán</div>
        </div>
      </div>
      <div id="s19_st2" style="background:#0F0406;border:4px solid #FAB71B;border-radius:22px;padding:24px 26px;display:flex;align-items:center;gap:20px;">
        <img src="../assets/icons/cart.svg" style="width:60px;height:60px;flex-shrink:0;" alt="Giỏ hàng" />
        <div>
          <div class="bfd-head" style="font-size:27px;color:#FAB71B;">02. BỎ GIỎ TRƯỚC 15 PHÚT ✓</div>
          <div style="font-size:21px;font-weight:600;color:#E5D4CE;margin-top:6px;">Canh sẵn trước khung 9h &amp; 20h</div>
        </div>
      </div>
      <div id="s19_st3" style="background:#0F0406;border:4px solid #F26B29;border-radius:22px;padding:24px 26px;display:flex;align-items:center;gap:20px;">
        <img src="../assets/icons/wallet.svg" style="width:60px;height:60px;flex-shrink:0;" alt="Hạn mức" />
        <div>
          <div class="bfd-head" style="font-size:27px;color:#F26B29;">03. KIỂM TRA HẠN MỨC ✓</div>
          <div style="font-size:21px;font-weight:600;color:#E5D4CE;margin-top:6px;">Thẻ ngân hàng &amp; ví thanh toán</div>
        </div>
      </div>
      <div id="s19_btn" style="background:#FAB71B;border:4px solid #0F0406;border-radius:22px;padding:26px;text-align:center;">
        <div class="bfd-head" style="font-size:34px;color:#0F0406;" data-var-text="s19_cta">${V('s19_cta')}</div>
      </div>
    </div>
    <svg id="s19_cursor" data-layout-allow-overlap viewBox="0 0 48 48" style="position:absolute;left:720px;top:560px;width:68px;height:68px;z-index:20;pointer-events:none;">
      <path d="M8 6 L40 22 L24 26 L18 42 Z" fill="#FFFFFF" stroke="#0F0406" stroke-width="4" stroke-linejoin="round"/>
    </svg>
  `, `
    tl.fromTo("#s19_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.2)
      .fromTo("#s19_phone", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.3)" }, 10.0)
      .fromTo("#s19_cursor", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3 }, 11.4)
      .fromTo("#s19_st1", { scale: 0.9, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 11.8)
      .to("#s19_cursor", { y: 175, duration: 0.65, ease: "power2.inOut" }, 15.2)
      .fromTo("#s19_st2", { scale: 0.9, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 15.8)
      .to("#s19_cursor", { y: 350, duration: 0.65, ease: "power2.inOut" }, 21.8)
      .fromTo("#s19_st3", { scale: 0.9, opacity: 0.35 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 22.2)
      .to("#s19_cursor", { y: 525, scale: 0.9, duration: 0.5 }, 23.8)
      .fromTo("#s19_btn", { scale: 0.94 }, { scale: 1.03, duration: 0.35, ease: "back.out(2)" }, 24.3);
  `)
});

// ============================================================================
// S20 (292.16 -> 305.97) — Nền mờ + Cửa sổ 95% TVC 50%/KV + CTA Link Săn Sale
// ============================================================================
scenes.push({
  id: 'scene-20', start: 292.16, dur: 13.81, label: '20: 4 Ngày 27–30/11 & Link Săn Sale Ở Mô Tả / Ghim Bình Luận',
  html: wrapScene('scene-20', `
    <img class="v-blur-bg" data-layout-allow-overlap src="../assets/posters/tvc-flash50-poster.jpg" alt="" />
    <div id="s20_tags" class="v-tag-row">
      <span class="bfd-pill gold" style="font-size:25px;padding:10px 26px;">CHỈ 4 NGÀY: 27 · 28 · 29 · 30/11</span>
    </div>
    <div id="s20_win" class="v-win-95" data-layout-allow-overlap style="top:310px;height:577px;">
      <video id="vid_s20" class="clip" src="../assets/media/tvc-flash50.mp4" data-start="0" data-duration="4.55" muted playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;z-index:1;"></video>
      <img id="s20_kv" src="../assets/banners/kv-dday.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#0F0406;display:block;z-index:2;" alt="KV Black Fire-Day" />
    </div>
    <div id="s20_cta" class="bfd-card" data-layout-allow-overlap style="position:absolute;left:64px;right:164px;top:940px;background:#C80527;border:4px solid #FAB71B;padding:24px 28px;text-align:center;z-index:12;">
      <div class="bfd-head" style="font-size:30px;color:#FFFFFF;" data-var-text="s20_cta">${V('s20_cta')}</div>
      <div style="font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:800;color:#FAB71B;margin-top:10px;">cellphones.com.vn/black-friday</div>
    </div>
  `, `
    tl.fromTo("#s20_tags", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s20_win", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 0.1)
      .fromTo("#s20_kv", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 4.2)
      .fromTo("#s20_cta", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 4.3);
  `)
});

// ============================================================================
// S21 (305.97 -> 365.483) — OUTRO TALKING HEAD (2 concise top pills)
// ============================================================================
scenes.push({
  id: 'scene-21', start: 305.97, dur: 59.513, label: '21: Outro Talking Head — Tổng kết & Đăng ký kênh',
  html: wrapScene('scene-21', `
    <div id="s21_p1" class="bfd-pill gold" style="position:absolute;left:64px;top:174px;padding:12px 24px;font-size:26px;z-index:12;" data-var-text="s21_top1">${V('s21_top1')}</div>
    <div id="s21_p2" class="bfd-pill red" style="position:absolute;left:64px;top:252px;padding:12px 24px;font-size:26px;z-index:12;" data-var-text="s21_top2">${V('s21_top2')}</div>
  `, `
    tl.fromTo("#s21_p1", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 26.0)
      .fromTo("#s21_p2", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, 39.0)
      .to("#s21_p1, #s21_p2", { opacity: 0, duration: 0.35 }, 58.8);
  `, 'transparent')
});

for (const s of scenes) {
  writeFileSync(join(COMP_DIR, `${s.id}.html`), s.html, 'utf8');
}

// Curated SFX cues matching 16:9 master (soft volume 0.07–0.24, sparse on Talking Head)
const sfxEvents = [
  [2.2, 'pop', 0.14], [25.0, 'pop', 0.14],
  [53.48, 'whoosh-short', 0.09], [55.57, 'pop', 0.16],
  [59.16, 'whoosh-short', 0.08], [62.30, 'pop', 0.16], [63.70, 'ping', 0.22], [69.70, 'pop', 0.16], [72.50, 'ping', 0.22],
  [79.50, 'whoosh-short', 0.09], [83.94, 'chime', 0.22],
  [86.32, 'whoosh-short', 0.08], [87.46, 'click-soft', 0.15], [91.91, 'click-soft', 0.15], [93.86, 'ping', 0.22],
  [95.66, 'whoosh-short', 0.08], [100.90, 'chime', 0.22], [105.20, 'pop', 0.15], [106.00, 'pop', 0.15],
  [107.58, 'whoosh-short', 0.09], [113.62, 'ping', 0.24],
  [122.04, 'whoosh-short', 0.08], [126.88, 'ping', 0.24], [127.80, 'pop', 0.16],
  [130.12, 'whoosh-short', 0.08], [137.26, 'ping', 0.24],
  [139.96, 'whoosh-short', 0.08], [142.50, 'pop', 0.16], [147.90, 'ping', 0.22], [152.70, 'pop', 0.16], [159.30, 'ping', 0.22],
  [162.02, 'thump', 0.07], [173.56, 'ping', 0.24], [175.80, 'pop', 0.16], [178.00, 'pop', 0.16], [180.00, 'chime', 0.22],
  [181.26, 'whoosh-short', 0.08], [187.20, 'ping', 0.24],
  [189.80, 'whoosh-short', 0.08], [190.94, 'pop', 0.16], [194.84, 'ping', 0.22],
  [199.14, 'whoosh-short', 0.08], [202.88, 'pop', 0.16], [209.18, 'ping', 0.24],
  [216.46, 'whoosh-short', 0.08], [217.40, 'pop', 0.15], [220.90, 'pop', 0.15], [224.50, 'ping', 0.22],
  [229.14, 'whoosh-short', 0.08], [232.48, 'pop', 0.16], [235.38, 'pop', 0.16], [237.08, 'ping', 0.22],
  [239.90, 'whoosh-short', 0.08], [241.04, 'pop', 0.16], [244.94, 'pop', 0.16], [247.84, 'chime', 0.22],
  [253.98, 'whoosh-short', 0.08], [255.12, 'pop', 0.16], [259.32, 'pop', 0.16], [261.52, 'ping', 0.22],
  [266.86, 'whoosh-short', 0.08], [278.90, 'click-soft', 0.16], [282.80, 'click-soft', 0.16], [289.30, 'ping', 0.24],
  [292.22, 'whoosh-short', 0.09], [296.46, 'chime', 0.22],
  [331.97, 'ping', 0.20], [344.97, 'pop', 0.14],
];

let lastEndT3 = -1, lastEndT4 = -1;
const sfxTags = sfxEvents.map(([t, name, vol], i) => {
  const dur = sfxManifest[name] || 0.35;
  let track = 3;
  if (t < lastEndT3 + 0.05) {
    track = 4;
    lastEndT4 = t + dur;
  } else {
    lastEndT3 = t + dur;
  }
  return `      <audio id="sfx-${String(i + 1).padStart(3, '0')}" class="clip" src="assets/sfx/${name}.wav" data-Common-Name="SFX ${name} #${i + 1}" data-start="${t}" data-duration="${dur}" data-track-index="${track}" data-volume="${vol}"></audio>`;
}).join('\n');

const sceneSlotTags = scenes.map(s =>
  `      <div id="slot-${s.id}" class="clip scene-slot" data-Common-Name="${s.label}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track-index="2" data-width="1080" data-height="1920"></div>`
).join('\n');

const varsJsonAttr = JSON.stringify(VARIABLES).replace(/'/g, '&#39;');

const indexHtml = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=1080, height=1920" />
    <title>Black Fire-Day 2026 CellphoneS (9:16 TikTok / Reels / Shorts)</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
${fontsRootCss}
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100%; height: 100%; overflow: hidden; background: #0F0406; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #0F0406; }
      .th-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 42%; z-index: 1; }
      .scene-slot { position: absolute; inset: 0; width: 1080px; height: 1920px; z-index: 10; pointer-events: none; }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-width="1080"
      data-height="1920"
      data-fps="60"
      data-duration="365.483"
      data-composition-variables='${varsJsonAttr}'
    >
      <!-- Track 0: Master Original Voice (100% untouched) -->
      <audio id="master-voice" class="clip" src="assets/media/master-voice.wav" data-Common-Name="Giọng đọc gốc" data-start="0" data-duration="365.483" data-track-index="0" data-volume="1"></audio>

      <!-- Track 1: Intro & Outro Talking Head 60fps Cropped 9:16 -->
      <video id="intro-th" class="clip th-video" src="assets/media/intro-talking-head.mp4" data-Common-Name="Intro Talking Head" playsinline muted data-has-audio="false" data-start="0" data-duration="53.42" data-track-index="1"></video>
      <video id="outro-th" class="clip th-video" src="assets/media/outro-talking-head.mp4" data-Common-Name="Outro Talking Head" playsinline muted data-has-audio="false" data-start="305.97" data-duration="59.513" data-media-start="0.12" data-track-index="1"></video>

      <!-- Track 2: 21 Portrait Scenes -->
${sceneSlotTags}

      <!-- Track 5: Clean Vietnamese TikTok Subtitles -->
      <div id="slot-captions" class="clip" data-Common-Name="Phụ đề Tiếng Việt (TikTok Safe)" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="365.483" data-track-index="5" data-track-kind="captions" data-width="1080" data-height="1920" data-layout-allow-overlap style="position:absolute;inset:0;width:1080px;height:1920px;z-index:50;pointer-events:none;"></div>

      <!-- Track 3-4: SFX -->
${sfxTags}
    </div>
    <script>
      window.__timelines = window.__timelines || {};
      const tl = gsap.timeline({ paused: true });
      window.__timelines["main"] = tl;
    </script>
  </body>
</html>
`;

writeFileSync(join(PROJ, 'index.html'), indexHtml, 'utf8');
console.log(`Built 9:16 project: index.html + ${scenes.length} scenes + captions.html + ${VARIABLES.length} Studio variables + ${sfxEvents.length} SFX cues.`);

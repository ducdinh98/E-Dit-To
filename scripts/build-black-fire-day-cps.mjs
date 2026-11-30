import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const PROJ = 'f:/App nha lam/motion-video-demo/videos/black-fire-day-cps';
const COMP_DIR = join(PROJ, 'compositions');
mkdirSync(COMP_DIR, { recursive: true });

const fontsSubCss = readFileSync(join(PROJ, 'assets/fonts/fonts-subcomp.css'), 'utf8');
const fontsRootCss = readFileSync(join(PROJ, 'assets/fonts/fonts-root.css'), 'utf8');
const sfxManifest = JSON.parse(readFileSync(join(PROJ, 'assets/sfx/manifest.json'), 'utf8'));

// Studio Variables (full Vietnamese labels, 1:1 synced with data-var-text in scenes)
const VARIABLES = [
  { id: 'prog_name', type: 'string', label: 'Tên chương trình', default: 'BLACK FIRE-DAY 2026' },
  { id: 'prog_dates', type: 'string', label: 'Thời gian áp dụng', default: '27 – 30 THÁNG 11/2026' },
  { id: 's1_chip', type: 'string', label: 'Intro - Thẻ bối cảnh giá', default: 'GIÁ CHIP & RAM TĂNG CAO' },
  { id: 's1_event', type: 'string', label: 'Intro - Thẻ sự kiện lớn', default: 'SALE LỚN NHẤT NĂM 2026' },
  { id: 's1_real', type: 'string', label: 'Intro - Tem Sale thật', default: 'CELLPHONES • SALE THẬT 100%' },
  { id: 's2_bar', type: 'string', label: 'Cảnh 2 - Tiêu đề quyền lợi', default: '4 QUYỀN LỢI CỘNG DỒN TỐI ƯU VÍ TIỀN' },
  { id: 's3_am_time', type: 'string', label: 'Cảnh 3 - Giờ Flash Sale sáng', default: 'SÁNG · 09:00 – 11:00' },
  { id: 's3_am_pct', type: 'string', label: 'Cảnh 3 - Mức giảm sáng', default: '20% – 45%' },
  { id: 's3_pm_time', type: 'string', label: 'Cảnh 3 - Giờ Flash Sale tối', default: 'TỐI · 20:00 – 22:00' },
  { id: 's3_pm_pct', type: 'string', label: 'Cảnh 3 - Mức giảm tối', default: '30% – 50%' },
  { id: 's4_voucher', type: 'string', label: 'Cảnh 4 - Voucher Vòng quay', default: 'ĐẾN 2.000.000Đ' },
  { id: 's5_p1', type: 'string', label: 'Cảnh 5 - Cổng 1 Member', default: 'SMEMBER & S-STUDENT' },
  { id: 's5_p2', type: 'string', label: 'Cảnh 5 - Cổng 2 Thanh toán', default: 'NGÂN HÀNG / VÍ ĐIỆN TỬ' },
  { id: 's5_p3', type: 'string', label: 'Cảnh 5 - Cổng 3 Trả góp', default: 'TRẢ GÓP 3 KHÔNG' },
  { id: 's6_voucher', type: 'string', label: 'Cảnh 6 - Voucher Gia dụng', default: '500K – 1 TRIỆU' },
  { id: 's7_quota', type: 'string', label: 'Cảnh 7 - Số suất Apple', default: '5.000 SUẤT' },
  { id: 's7_off', type: 'string', label: 'Cảnh 7 - Mức giảm thêm Apple', default: 'GIẢM THÊM 1 TRIỆU TẠI CỬA HÀNG' },
  { id: 's8_name', type: 'string', label: 'Cảnh 8 - Tên iPhone 17 PM', default: 'iPhone 17 Pro Max 256GB' },
  { id: 's8_old', type: 'string', label: 'Cảnh 8 - Giá gốc iPhone 17 PM', default: '37.990.000đ' },
  { id: 's8_new', type: 'string', label: 'Cảnh 8 - Giá Sale iPhone 17 PM', default: '34.990.000đ' },
  { id: 's8_smem', type: 'string', label: 'Cảnh 8 - Ưu đãi Smember', default: 'SMEMBER GIẢM THÊM 350K' },
  { id: 's9_name', type: 'string', label: 'Cảnh 9 - Tên iPhone 16e', default: 'iPhone 16e 128GB' },
  { id: 's9_new', type: 'string', label: 'Cảnh 9 - Giá Sale iPhone 16e', default: '14.290.000đ' },
  { id: 's10_ipad1', type: 'string', label: 'Cảnh 10 - iPad A16', default: 'iPad A16 WiFi 128GB' },
  { id: 's10_ipad1_p', type: 'string', label: 'Cảnh 10 - Giá iPad A16', default: '12.090.000đ' },
  { id: 's10_ipad1_sv', type: 'string', label: 'Cảnh 10 - Giá HSSV iPad A16', default: 'ƯU ĐÃI HSSV: 11.790.000đ' },
  { id: 's10_ipad2', type: 'string', label: 'Cảnh 10 - iPad Air M4', default: 'iPad Air 11" M4 (2026)' },
  { id: 's10_ipad2_old', type: 'string', label: 'Cảnh 10 - Giá gốc iPad Air M4', default: '20.990.000đ' },
  { id: 's10_ipad2_p', type: 'string', label: 'Cảnh 10 - Giá Sale iPad Air M4', default: '19.490.000đ' },
  { id: 's10_ipad2_sv', type: 'string', label: 'Cảnh 10 - Nhãn S-Student iPad Air M4 (PA1)', default: 'ƯU ĐÃI S-STUDENT GIẢM THÊM' },
  { id: 's11_name', type: 'string', label: 'Cảnh 11 - Tên Galaxy S26 Ultra', default: 'Samsung Galaxy S26 Ultra (12/256GB)' },
  { id: 's11_pct', type: 'string', label: 'Cảnh 11 - Mức giảm S26 Ultra', default: 'GIẢM SỐC 27% · BAY THẲNG 11 TRIỆU' },
  { id: 's11_old', type: 'string', label: 'Cảnh 11 - Giá gốc S26 Ultra', default: '40.990.000đ' },
  { id: 's11_new', type: 'string', label: 'Cảnh 11 - Giá Sale S26 Ultra', default: '29.990.000đ' },
  { id: 's12_name', type: 'string', label: 'Cảnh 12 - Tên Galaxy Z Fold8', default: 'Samsung Galaxy Z Fold8 5G' },
  { id: 's12_old', type: 'string', label: 'Cảnh 12 - Giá gốc Z Fold8', default: '46.990.000đ' },
  { id: 's12_new', type: 'string', label: 'Cảnh 12 - Giá Sale Z Fold8', default: '38.890.000đ' },
  { id: 's13_a57_p', type: 'string', label: 'Cảnh 13 - Giá Galaxy A57 5G', default: '10.490.000đ' },
  { id: 's13_a07_p', type: 'string', label: 'Cảnh 13 - Giá Galaxy A07 5G', default: '4.490.000đ' },
  { id: 's14_mi_p', type: 'string', label: 'Cảnh 14 - Giá Xiaomi 17T 5G', default: '15.590.000đ' },
  { id: 's14_poco_p', type: 'string', label: 'Cảnh 14 - Giá POCO F9 Ultra 5G', default: '22.790.000đ' },
  { id: 's15_rn_p', type: 'string', label: 'Cảnh 15 - Giá Redmi Note 17 Pro', default: '9.290.000đ' },
  { id: 's15_rnmax_p', type: 'string', label: 'Cảnh 15 - Giá Redmi Note 17 Pro Max', default: '13.990.000đ' },
  { id: 's15_oppo_p', type: 'string', label: 'Cảnh 15 - Giá OPPO Reno15 5G', default: '13.790.000đ' },
  { id: 's16_asus_b', type: 'string', label: 'Cảnh 16 - Ưu đãi Laptop ASUS', default: 'GIẢM SÂU > 5 TRIỆU' },
  { id: 's17_sd_p', type: 'string', label: 'Cảnh 17 - Giá thẻ nhớ SanDisk 64GB', default: 'CHƯA ĐẾN 200K' },
  { id: 's17_ssd_p', type: 'string', label: 'Cảnh 17 - Giá SSD 1TB', default: 'GIẢM NỬA GIÁ (-50%)' },
  { id: 's17_sony_p', type: 'string', label: 'Cảnh 17 - Giá Sony WF-1000XM5', default: 'HƠN 4 TRIỆU' },
  { id: 's18_wifi_p', type: 'string', label: 'Cảnh 18 - Giá Thiết bị phát Wi-Fi', default: 'TỪ 99.000đ' },
  { id: 's18_watch_p', type: 'string', label: 'Cảnh 18 - Giá Đồng hồ thông minh', default: 'TỪ 490.000đ' },
  { id: 's18_ac_p', type: 'string', label: 'Cảnh 18 - Giá Máy lạnh Inverter 1.5HP', default: '6.490.000đ' },
  { id: 's19_title', type: 'string', label: 'Cảnh 19 - Tiêu đề 3 bước săn deal', default: '3 BƯỚC CHUẨN BỊ TRƯỚC GIỜ G' },
  { id: 's20_cta', type: 'string', label: 'Cảnh 20 - Thanh CTA ghim link', default: 'LINK SĂN SALE Ở PHẦN MÔ TẢ & BÌNH LUẬN GHIM ↓' },
  { id: 's21_cta', type: 'string', label: 'Outro - Nút kêu gọi', default: 'ĐĂNG KÝ KÊNH & CHỐT DEAL NGAY' },
];

const varDefaults = Object.fromEntries(VARIABLES.map(v => [v.id, v.default]));
const V = (id) => varDefaults[id];

// Base shared CSS for all scenes (Obsidian #0F0406, Card #1E0B0E, Red #DF062D/#C80527, Gold #FAB71B, Orange #F26B29, Cream #FFF1D6)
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
  background-size: 64px 64px;
}
.stage.transparent { background: transparent; }

.bfd-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 999px;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 800;
  text-transform: uppercase;
  line-height: 1.18;
  white-space: nowrap;
}
.bfd-pill.red { background: #C80527; color: #FFFFFF; border: 3.5px solid #FAB71B; }
.bfd-pill.gold { background: #FAB71B; color: #0F0406; border: 3.5px solid #0F0406; }
.bfd-pill.cream { background: #FFF1D6; color: #0F0406; border: 3.5px solid #0F0406; }
.bfd-pill.dark { background: #1E0B0E; color: #FAB71B; border: 3.5px solid #DF062D; }

.bfd-card {
  background: #1E0B0E;
  border: 4px solid #5C1B22;
  border-radius: 22px;
  box-shadow: 10px 10px 0 #0F0406;
}
.bfd-card-red {
  background: #1E0B0E;
  border: 4px solid #DF062D;
  border-radius: 22px;
  box-shadow: 12px 12px 0 #F26B29;
}
.bfd-card-gold {
  background: #1E0B0E;
  border: 4px solid #FAB71B;
  border-radius: 22px;
  box-shadow: 12px 12px 0 #DF062D;
}
.bfd-badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 14px;
  padding: 10px 18px;
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.18;
}
.bfd-head {
  font-family: 'Be Vietnam Pro', sans-serif;
  font-weight: 900;
  text-transform: uppercase;
  line-height: 1.16;
  letter-spacing: -0.01em;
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
  line-height: 1.12;
  letter-spacing: -0.02em;
}
.bfd-pedestal {
  position: absolute;
  bottom: 36px;
  left: 50%;
  width: 560px;
  height: 112px;
  margin-left: -280px;
  border-radius: 50%;
  background: rgba(223, 6, 45, 0.24);
  border: 4px solid #FAB71B;
  z-index: 1;
}
.bfd-scan-beam {
  position: absolute;
  top: -10%;
  left: -30%;
  width: 140px;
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
    <title>${id}</title>
  </head>
  <body>
    <template>
      <style>
${SHARED_CSS}
${extraCss}
      </style>
      <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">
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

// Helper for ambient grid / corner brackets on non-talking-head scenes
const CORNERS_SVG = `
<svg viewBox="0 0 1920 1080" style="position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none;">
  <path d="M36 92 L36 44 Q36 36 44 36 L92 36" fill="none" stroke="#DF062D" stroke-width="5" stroke-linecap="round"/>
  <path d="M1828 36 L1876 36 Q1884 36 1884 44 L1884 92" fill="none" stroke="#DF062D" stroke-width="5" stroke-linecap="round"/>
  <path d="M36 988 L36 1036 Q36 1044 44 1044 L92 1044" fill="none" stroke="#DF062D" stroke-width="5" stroke-linecap="round"/>
  <path d="M1828 1044 L1876 1044 Q1884 1044 1884 1036 L1884 988" fill="none" stroke="#DF062D" stroke-width="5" stroke-linecap="round"/>
</svg>`;

const scenes = [];

// ============================================================================
// S01 (0.00 -> 53.42, dur=53.42) — INTRO TALKING HEAD
// ============================================================================
scenes.push({
  id: 'scene-01', start: 0, dur: 53.42, label: '01: Intro Talking Head — Bối cảnh giá & Black Fire-Day Sale Thật 100%',
  html: wrapScene('scene-01', `
    <div id="s1_c1" class="bfd-card-gold" style="position:absolute;left:52px;top:54px;width:440px;padding:22px 26px;z-index:10;">
      <div class="bfd-pill red" style="font-size:16px;padding:7px 16px;" data-var-text="prog_name">${V('prog_name')}</div>
      <div class="bfd-head" style="font-size:28px;color:#FAB71B;margin-top:14px;" data-var-text="s1_chip">${V('s1_chip')}</div>
      <div style="font-size:19px;font-weight:700;color:#E5D4CE;margin-top:8px;line-height:1.35;">Điện thoại · Laptop · Máy tính bảng đầu năm 2026</div>
    </div>

    <div id="s1_c2" class="bfd-card-red" style="position:absolute;right:52px;top:54px;width:450px;padding:24px 28px;z-index:10;">
      <div class="bfd-pill gold" style="font-size:16px;padding:7px 16px;" data-var-text="prog_dates">${V('prog_dates')}</div>
      <div class="bfd-head" style="font-size:30px;color:#FFFFFF;margin-top:14px;" data-var-text="s1_event">${V('s1_event')}</div>
      <div style="font-size:20px;font-weight:800;color:#FAB71B;margin-top:8px;line-height:1.3;">Săn đồ công nghệ giá tốt nhất năm</div>
    </div>

    <div id="s1_c3" class="bfd-badge" style="position:absolute;left:52px;bottom:64px;background:#C80527;border:4px solid #FAB71B;box-shadow:10px 10px 0 #0F0406;padding:18px 28px;z-index:12;flex-direction:column;align-items:flex-start;gap:6px;">
      <div class="bfd-head" style="font-size:26px;color:#FFFFFF;" data-var-text="s1_real">${V('s1_real')}</div>
      <div style="font-size:19px;font-weight:700;color:#FFF1D6;">Không nâng giá rồi giảm ảo ✓</div>
    </div>
  `, `
    tl.fromTo("#s1_c1", { x: -48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, 2.2)
      .to("#s1_c1", { x: -30, opacity: 0, duration: 0.4, ease: "power2.in" }, 19.5)
      .fromTo("#s1_c2", { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "back.out(1.5)" }, 25.0)
      .fromTo("#s1_c3", { y: 36, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 41.8)
      .to("#s1_c2, #s1_c3", { opacity: 0, duration: 0.35, ease: "power2.in" }, 52.8);
  `, 'transparent')
});

// ============================================================================
// S02 (53.42 -> 59.10, dur=5.68) — LỚP A: TVC INTRO + 4 QUYỀN LỢI
// ============================================================================
scenes.push({
  id: 'scene-02', start: 53.42, dur: 5.68, label: '02: Tổng quan 4 Quyền lợi Cộng dồn (TVC Chính thức)',
  html: wrapScene('scene-02', `${CORNERS_SVG}
    <div id="s2_win" data-layout-allow-overlap style="position:absolute;left:240px;top:76px;width:1440px;height:810px;border:5px solid #DF062D;border-radius:22px;overflow:hidden;box-shadow:14px 14px 0 #F26B29;background:#0F0406;z-index:6;">
      <video id="vid_s02" class="clip" src="../assets/media/tvc-intro.mp4" data-start="0" data-duration="5.68" muted playsinline style="width:100%;height:100%;object-fit:cover;display:block;"></video>
    </div>
    <div id="s2_bar" class="bfd-card-gold" data-layout-allow-overlap style="position:absolute;left:180px;right:180px;bottom:58px;height:112px;padding:0 36px;display:flex;align-items:center;justify-content:space-between;z-index:14;">
      <div class="bfd-head" style="font-size:32px;color:#FAB71B;" data-var-text="s2_bar">${V('s2_bar')}</div>
      <div style="display:flex;gap:14px;">
        <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:22px;padding:10px 18px;">01</span>
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:22px;padding:10px 18px;">02</span>
        <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:22px;padding:10px 18px;">03</span>
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:22px;padding:10px 18px;">04</span>
      </div>
    </div>
  `, `
    tl.fromTo("#s2_win", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.05)
      .fromTo("#s2_bar", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 2.15);
  `)
});

// ============================================================================
// S03 (59.10 -> 79.44, dur=20.34) — LỚP B (#11/#24): 2 KHUNG GIỜ FLASH SALE
// ============================================================================
scenes.push({
  id: 'scene-03', start: 59.10, dur: 20.34, label: '03: Quyền lợi #1 — 2 Khung giờ Flash Sale Sáng & Tối',
  html: wrapScene('scene-03', `${CORNERS_SVG}
    <div id="s3_hdr" style="position:absolute;left:84px;right:84px;top:52px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:20px;padding:10px 24px;">QUYỀN LỢI #1 · MỖI NGÀY 27–30/11</div>
      <div class="bfd-head" style="font-size:40px;color:#FFFFFF;">2 KHUNG GIỜ FLASH SALE BỎNG TAY</div>
    </div>

    <div id="s3_left" class="bfd-card-gold" style="position:absolute;left:84px;top:164px;width:852px;height:820px;padding:36px 40px;display:flex;flex-direction:column;justify-content:space-between;z-index:8;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="bfd-pill gold" style="font-size:24px;padding:12px 26px;" data-var-text="s3_am_time">${V('s3_am_time')}</div>
        <svg width="72" height="72" viewBox="0 0 72 72">
          <circle cx="36" cy="36" r="22" fill="#FAB71B" stroke="#0F0406" stroke-width="4"/>
          <path d="M36 4 L36 10 M36 62 L36 68 M4 36 L10 36 M62 36 L68 36 M13 13 L18 18 M54 54 L59 59 M59 13 L54 18 M18 54 L13 59" stroke="#FAB71B" stroke-width="4" stroke-linecap="round"/>
        </svg>
      </div>
      <div style="text-align:center;">
        <div style="font-size:22px;font-weight:800;color:#E5D4CE;text-transform:uppercase;letter-spacing:0.06em;">MỨC GIẢM KHUNG SÁNG</div>
        <div id="s3_am_num" class="bfd-head" style="font-size:112px;color:#FAB71B;margin-top:8px;" data-var-text="s3_am_pct">${V('s3_am_pct')}</div>
      </div>
      <div id="s3_am_cats" style="display:flex;flex-direction:column;gap:14px;">
        <div style="background:#0F0406;border:3px solid #FAB71B;border-radius:16px;padding:18px 24px;display:flex;align-items:center;gap:18px;">
          <svg width="40" height="40" viewBox="0 0 40 40"><rect x="10" y="3" width="20" height="34" rx="4" fill="#FAB71B"/><rect x="13" y="7" width="14" height="24" rx="2" fill="#0F0406"/></svg>
          <span style="font-size:26px;font-weight:800;color:#FFFFFF;">Điện thoại thông minh</span>
        </div>
        <div style="background:#0F0406;border:3px solid #FAB71B;border-radius:16px;padding:18px 24px;display:flex;align-items:center;gap:18px;">
          <svg width="40" height="40" viewBox="0 0 40 40"><rect x="6" y="5" width="28" height="30" rx="4" fill="#FAB71B"/><rect x="10" y="9" width="20" height="22" rx="2" fill="#0F0406"/></svg>
          <span style="font-size:26px;font-weight:800;color:#FFFFFF;">Máy tính bảng (Tablet)</span>
        </div>
        <div style="background:#0F0406;border:3px solid #FAB71B;border-radius:16px;padding:18px 24px;display:flex;align-items:center;gap:18px;">
          <svg width="40" height="40" viewBox="0 0 40 40"><rect x="6" y="7" width="28" height="19" rx="3" fill="#FAB71B"/><path d="M2 29 L38 29 L34 34 L6 34 Z" fill="#FFF1D6"/></svg>
          <span style="font-size:26px;font-weight:800;color:#FFFFFF;">Laptop văn phòng</span>
        </div>
      </div>
    </div>

    <div id="s3_right" class="bfd-card-red" style="position:absolute;right:84px;top:164px;width:852px;height:820px;padding:36px 40px;display:flex;flex-direction:column;justify-content:space-between;background:#26080D;z-index:8;">
      <div style="display:flex;justify-content:space-between;align-items:center;">
        <div class="bfd-pill red" style="font-size:24px;padding:12px 26px;" data-var-text="s3_pm_time">${V('s3_pm_time')}</div>
        <svg width="72" height="72" viewBox="0 0 72 72">
          <path d="M44 12 A24 24 0 1 0 60 44 A19 19 0 1 1 44 12 Z" fill="#FAB71B" stroke="#0F0406" stroke-width="3"/>
        </svg>
      </div>
      <div style="text-align:center;">
        <div style="font-size:22px;font-weight:800;color:#FFF1D6;text-transform:uppercase;letter-spacing:0.06em;">GIẢM SÂU KHUNG TỐI</div>
        <div id="s3_pm_num" class="bfd-head" style="font-size:112px;color:#FAB71B;margin-top:8px;" data-var-text="s3_pm_pct">${V('s3_pm_pct')}</div>
      </div>
      <div id="s3_pm_cats" style="display:grid;grid-template-columns:1fr 1fr;gap:14px;">
        <div style="background:#0F0406;border:3px solid #DF062D;border-radius:16px;padding:18px 20px;display:flex;align-items:center;gap:14px;">
          <svg width="36" height="36" viewBox="0 0 36 36"><path d="M7 21 A11 11 0 0 1 29 21" fill="none" stroke="#FAB71B" stroke-width="4"/><rect x="4" y="19" width="7" height="12" rx="3" fill="#DF062D"/><rect x="25" y="19" width="7" height="12" rx="3" fill="#DF062D"/></svg>
          <span style="font-size:23px;font-weight:800;color:#FFFFFF;">Tai nghe</span>
        </div>
        <div style="background:#0F0406;border:3px solid #DF062D;border-radius:16px;padding:18px 20px;display:flex;align-items:center;gap:14px;">
          <svg width="36" height="36" viewBox="0 0 36 36"><rect x="7" y="4" width="22" height="28" rx="6" fill="#F26B29"/><circle cx="18" cy="21" r="6" fill="#0F0406" stroke="#FFF1D6" stroke-width="2.5"/></svg>
          <span style="font-size:23px;font-weight:800;color:#FFFFFF;">Loa Bluetooth</span>
        </div>
        <div style="background:#0F0406;border:3px solid #DF062D;border-radius:16px;padding:18px 20px;display:flex;align-items:center;gap:14px;">
          <svg width="36" height="36" viewBox="0 0 36 36"><path d="M4 18 L18 5 L32 18 L28 18 L28 31 L8 31 L8 18 Z" fill="#FAB71B"/></svg>
          <span style="font-size:23px;font-weight:800;color:#FFFFFF;">Nhà thông minh</span>
        </div>
        <div style="background:#0F0406;border:3px solid #DF062D;border-radius:16px;padding:18px 20px;display:flex;align-items:center;gap:14px;">
          <svg width="36" height="36" viewBox="0 0 36 36"><path d="M20 4 L10 20 L18 20 L16 32 L26 16 L18 16 Z" fill="#FAB71B"/></svg>
          <span style="font-size:23px;font-weight:800;color:#FFFFFF;">Phụ kiện cáp sạc</span>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s3_hdr", { y: -28, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: "power3.out" }, 0.15)
      .fromTo("#s3_left", { x: -40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.3)" }, 3.2)
      .fromTo("#s3_am_num", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)" }, 4.6)
      .fromTo("#s3_am_cats > div", { y: 20, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.55, duration: 0.35, ease: "power2.out" }, 8.0)
      .fromTo("#s3_right", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.3)" }, 10.6)
      .fromTo("#s3_pm_num", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.8)" }, 13.4)
      .fromTo("#s3_pm_cats > div", { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, stagger: 0.55, duration: 0.35, ease: "back.out(1.5)" }, 15.6);
  `)
});

// ============================================================================
// S04 (79.44 -> 86.26, dur=6.82) — LỚP A: TVC VÒNG QUAY MAY MẮN
// ============================================================================
scenes.push({
  id: 'scene-04', start: 79.44, dur: 6.82, label: '04: Quyền lợi #2 — Vòng quay may mắn Voucher đến 2 Triệu',
  html: wrapScene('scene-04', `${CORNERS_SVG}
    <div id="s4_pill" class="bfd-pill gold" style="position:absolute;left:96px;top:48px;font-size:22px;padding:10px 26px;z-index:12;">QUYỀN LỢI #2 · TRÊN TRANG CHƯƠNG TRÌNH</div>
    <div id="s4_win" data-layout-allow-overlap style="position:absolute;left:96px;top:128px;width:1360px;height:765px;border:5px solid #DF062D;border-radius:22px;overflow:hidden;box-shadow:14px 14px 0 #F26B29;background:#0F0406;z-index:6;">
      <video id="vid_s04" class="clip" src="../assets/media/tvc-wheel.mp4" data-start="0" data-duration="6.82" data-playback-rate="0.90" muted playsinline style="width:100%;height:100%;object-fit:cover;display:block;"></video>
    </div>
    <div id="s4_ticket" data-layout-allow-overlap style="position:absolute;right:88px;bottom:110px;width:480px;background:#FFF1D6;color:#0F0406;border:5px solid #0F0406;border-radius:22px;padding:30px 32px;box-shadow:14px 14px 0 #DF062D;z-index:14;text-align:center;">
      <div style="font-size:20px;font-weight:800;text-transform:uppercase;letter-spacing:0.06em;color:#0F0406;">VOUCHER GIẢM THÊM</div>
      <div class="bfd-head" style="font-size:44px;color:#B80424;margin-top:10px;" data-var-text="s4_voucher">${V('s4_voucher')}</div>
      <div style="margin-top:14px;background:#C80527;color:#FFFFFF;border-radius:999px;padding:8px 18px;font-size:17px;font-weight:800;">QUAY LÀ TRÚNG NGAY</div>
    </div>
  `, `
    tl.fromTo("#s4_pill", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s4_win", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.15)
      .fromTo("#s4_ticket", { x: 60, scale: 0.85, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, 4.5);
  `)
});

// ============================================================================
// S05 (86.26 -> 95.60, dur=9.34) — LỚP B (#7): BĂNG TẢI HÓA ĐƠN 3 CỔNG
// ============================================================================
scenes.push({
  id: 'scene-05', start: 86.26, dur: 9.34, label: '05: Quyền lợi #3 — Smember, S-Student, Thanh toán & Trả góp 3 KHÔNG',
  html: wrapScene('scene-05', `${CORNERS_SVG}
    <div id="s5_hdr" style="position:absolute;left:96px;right:96px;top:54px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill cream" style="font-size:20px;padding:10px 24px;">QUYỀN LỢI #3 · TRỪ TRỰC TIẾP HÓA ĐƠN</div>
      <div class="bfd-head" style="font-size:38px;color:#FAB71B;">CỘNG DỒN ƯU ĐÃI THANH TOÁN</div>
    </div>

    <svg viewBox="0 0 1760 760" style="position:absolute;left:80px;top:170px;width:1760px;height:760px;z-index:6;overflow:visible;">
      <!-- Conveyor belt -->
      <rect x="40" y="570" width="1680" height="58" rx="29" fill="#1E0B0E" stroke="#DF062D" stroke-width="5"/>
      <line x1="80" y1="599" x2="1680" y2="599" stroke="#FAB71B" stroke-width="5" stroke-dasharray="24 20"/>

      <!-- Gate 1 -->
      <g id="s5_g1">
        <rect x="65" y="75" width="490" height="430" rx="22" fill="#1E0B0E" stroke="#FAB71B" stroke-width="5"/>
        <rect x="105" y="112" width="175" height="44" rx="22" fill="#FAB71B"/>
        <text x="192" y="141" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="20" fill="#0F0406">CỔNG 1 ✓</text>
        <text x="310" y="250" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="34" fill="#FFFFFF">SMEMBER &amp;</text>
        <text x="310" y="302" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="38" fill="#FAB71B">S-STUDENT</text>
        <rect x="125" y="365" width="370" height="72" rx="16" fill="#C80527"/>
        <text x="310" y="409" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="24" fill="#FFFFFF">TRỪ THẲNG HÓA ĐƠN</text>
      </g>

      <!-- Gate 2 -->
      <g id="s5_g2">
        <rect x="635" y="75" width="490" height="430" rx="22" fill="#1E0B0E" stroke="#F26B29" stroke-width="5"/>
        <rect x="675" y="112" width="175" height="44" rx="22" fill="#F26B29"/>
        <text x="762" y="141" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="20" fill="#0F0406">CỔNG 2 ✓</text>
        <text x="880" y="250" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="34" fill="#FFFFFF">NGÂN HÀNG &amp;</text>
        <text x="880" y="302" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="38" fill="#FAB71B">VÍ ĐIỆN TỬ</text>
        <rect x="695" y="365" width="370" height="72" rx="16" fill="#FFF1D6"/>
        <text x="880" y="409" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="23" fill="#B80424">VNPAY-QR · MOMO · THẺ</text>
      </g>

      <!-- Gate 3 -->
      <g id="s5_g3">
        <rect x="1205" y="75" width="490" height="430" rx="22" fill="#C80527" stroke="#FFF1D6" stroke-width="5"/>
        <rect x="1245" y="112" width="175" height="44" rx="22" fill="#FFF1D6"/>
        <text x="1332" y="141" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="20" fill="#0F0406">CỔNG 3 ✓</text>
        <text x="1450" y="246" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="32" fill="#FFF1D6">HỖ TRỢ TRẢ GÓP</text>
        <text x="1450" y="306" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="50" fill="#FAB71B">3 KHÔNG</text>
        <rect x="1250" y="365" width="400" height="72" rx="16" fill="#0F0406"/>
        <text x="1450" y="409" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="22" fill="#FAB71B">0% LÃI · 0Đ PHÍ · 0Đ TRƯỚC</text>
      </g>

      <!-- Traveling receipt badge -->
      <g id="s5_receipt">
        <rect x="180" y="516" width="220" height="76" rx="16" fill="#FFF1D6" stroke="#0F0406" stroke-width="5"/>
        <text x="290" y="563" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="24" fill="#B80424">HÓA ĐƠN ↓</text>
      </g>
    </svg>
  `, `
    tl.fromTo("#s5_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.1)
      .fromTo("#s5_g1", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, 1.2)
      .fromTo("#s5_receipt", { x: -120, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "power2.out" }, 1.4)
      .fromTo("#s5_g2", { y: 36, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, 5.65)
      .to("#s5_receipt", { x: 580, duration: 1.0, ease: "power2.inOut" }, 5.65)
      .fromTo("#s5_g3", { y: 36, scale: 0.92, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.6)" }, 7.6)
      .to("#s5_receipt", { x: 1150, duration: 0.9, ease: "power2.inOut" }, 7.6);
  `)
});

// ============================================================================
// S06 (95.60 -> 107.52, dur=11.92) — LỚP B (#12): VOUCHER GIA DỤNG 500K - 1TR
// ============================================================================
scenes.push({
  id: 'scene-06', start: 95.60, dur: 11.92, label: '06: Quyền lợi #4 — Mua ĐT/Laptop tặng Voucher 500K–1TR Gia dụng',
  html: wrapScene('scene-06', `${CORNERS_SVG}
    <div id="s6_hdr" style="position:absolute;left:96px;right:96px;top:52px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill gold" style="font-size:20px;padding:10px 24px;">QUYỀN LỢI #4 · 27 – 30/11</div>
      <div class="bfd-head" style="font-size:38px;color:#FFFFFF;">TẶNG THÊM VOUCHER MUA ĐỒ GIA DỤNG</div>
    </div>

    <svg viewBox="0 0 1760 780" style="position:absolute;left:80px;top:160px;width:1760px;height:780px;z-index:6;overflow:visible;">
      <!-- Left Source Hub -->
      <g id="s6_src">
        <rect x="40" y="250" width="420" height="270" rx="24" fill="#1E0B0E" stroke="#DF062D" stroke-width="5"/>
        <text x="250" y="340" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="34" fill="#FFFFFF">MUA ĐIỆN THOẠI</text>
        <text x="250" y="395" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="34" fill="#FAB71B">HOẶC LAPTOP</text>
        <rect x="110" y="432" width="280" height="48" rx="24" fill="#C80527"/>
        <text x="250" y="464" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="20" fill="#FFFFFF">27 – 30 THÁNG 11</text>
      </g>

      <path id="s6_line0" d="M460 385 L595 385" stroke="#FAB71B" stroke-width="7" stroke-linecap="round"/>

      <!-- Center Voucher Ticket -->
      <g id="s6_voucher">
        <rect x="611" y="221" width="480" height="340" rx="24" fill="#DF062D"/>
        <rect x="595" y="205" width="480" height="340" rx="24" fill="#FFF1D6" stroke="#0F0406" stroke-width="5"/>
        <text x="835" y="285" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="24" fill="#0F0406">TẶNG THÊM VOUCHER</text>
        <text x="835" y="380" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="54" fill="#B80424">500K – 1TR</text>
        <rect x="655" y="425" width="360" height="60" rx="16" fill="#0F0406"/>
        <text x="835" y="463" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="800" font-size="22" fill="#FAB71B">MUA ĐỒ GIA DỤNG</text>
      </g>

      <!-- Connecting cables to 4 appliances -->
      <path id="s6_c1" d="M1075 335 L1230 115" fill="none" stroke="#F26B29" stroke-width="5" stroke-dasharray="10 8"/>
      <path id="s6_c2" d="M1075 365 L1230 295" fill="none" stroke="#F26B29" stroke-width="5" stroke-dasharray="10 8"/>
      <path id="s6_c3" d="M1075 395 L1230 475" fill="none" stroke="#F26B29" stroke-width="5" stroke-dasharray="10 8"/>
      <path id="s6_c4" d="M1075 425 L1230 655" fill="none" stroke="#F26B29" stroke-width="5" stroke-dasharray="10 8"/>

      <g id="s6_a1">
        <rect x="1230" y="50" width="470" height="130" rx="20" fill="#1E0B0E" stroke="#FAB71B" stroke-width="4"/>
        <circle cx="1310" cy="115" r="38" fill="#FFF1D6" stroke="#0F0406" stroke-width="4"/>
        <circle cx="1310" cy="108" r="8" fill="#DF062D"/>
        <text x="1505" y="126" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="30" fill="#FFFFFF">ROBOT HÚT BỤI</text>
      </g>
      <g id="s6_a2">
        <rect x="1230" y="230" width="470" height="130" rx="20" fill="#1E0B0E" stroke="#FAB71B" stroke-width="4"/>
        <rect x="1272" y="268" width="76" height="50" rx="8" fill="#FAB71B" stroke="#0F0406" stroke-width="3"/>
        <text x="1505" y="306" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="30" fill="#FFFFFF">TIVI CHÍNH HÃNG</text>
      </g>
      <g id="s6_a3">
        <rect x="1230" y="410" width="470" height="130" rx="20" fill="#1E0B0E" stroke="#FAB71B" stroke-width="4"/>
        <rect x="1285" y="438" width="50" height="74" rx="8" fill="#FFF1D6" stroke="#0F0406" stroke-width="3"/>
        <line x1="1285" y1="472" x2="1335" y2="472" stroke="#0F0406" stroke-width="3"/>
        <text x="1505" y="486" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="30" fill="#FFFFFF">TỦ LẠNH</text>
      </g>
      <g id="s6_a4">
        <rect x="1230" y="590" width="470" height="130" rx="20" fill="#1E0B0E" stroke="#FAB71B" stroke-width="4"/>
        <rect x="1280" y="618" width="60" height="74" rx="8" fill="#F26B29" stroke="#0F0406" stroke-width="3"/>
        <circle cx="1310" cy="660" r="18" fill="#0F0406" stroke="#FFF1D6" stroke-width="3"/>
        <text x="1505" y="666" text-anchor="middle" font-family="Be Vietnam Pro" font-weight="900" font-size="30" fill="#FFFFFF">MÁY GIẶT</text>
      </g>
    </svg>
  `, `
    tl.fromTo("#s6_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.1)
      .fromTo("#s6_src", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.6)
      .fromTo("#s6_line0", { scaleX: 0, svgOrigin: "460 385" }, { scaleX: 1, duration: 0.35 }, 4.9)
      .fromTo("#s6_voucher", { scale: 0.78, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }, 5.3)
      .fromTo("#s6_c1, #s6_a1", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 9.6)
      .fromTo("#s6_c2, #s6_a2", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 10.4)
      .fromTo("#s6_c3, #s6_a3", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 10.95)
      .fromTo("#s6_c4, #s6_a4", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 0.35, ease: "back.out(1.5)" }, 11.35);
  `)
});

// ============================================================================
// S07 (107.52 -> 121.98, dur=14.46) — LỚP A: TOP DEAL APPLE 5.000 SUẤT -1TR
// ============================================================================
scenes.push({
  id: 'scene-07', start: 107.52, dur: 14.46, label: '07: Top Deal Apple — 5.000 Suất Giảm 1 Triệu Tại Cửa Hàng',
  html: wrapScene('scene-07', `${CORNERS_SVG}
    <div id="s7_hdr" style="position:absolute;left:96px;right:96px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:22px;padding:10px 26px;">ĐIỂM MẶT TOP DEAL CHẠM ĐÁY</div>
      <div class="bfd-head" style="font-size:40px;color:#FAB71B;">NHÓM HÀNG APPLE CHÍNH HÃNG</div>
    </div>

    <!-- Exact 2.5:1 window so dday-apple-1tr.jpg (4320x1728) fits 100% uncropped! -->
    <div id="s7_win" data-layout-allow-overlap style="position:absolute;left:210px;top:155px;width:1500px;height:600px;border:5px solid #DF062D;border-radius:22px;overflow:hidden;box-shadow:14px 14px 0 #F26B29;background:#0F0406;z-index:6;">
      <img src="../assets/banners/dday-apple-1tr.jpg" style="width:100%;height:100%;object-fit:contain;display:block;" alt="Apple Giảm 1 Triệu" />
    </div>

    <div id="s7_bot" class="bfd-card-gold" data-layout-allow-overlap style="position:absolute;left:160px;right:160px;bottom:68px;height:210px;padding:0 44px;display:flex;align-items:center;justify-content:space-between;z-index:14;">
      <div>
        <div style="font-size:22px;font-weight:800;color:#E5D4CE;text-transform:uppercase;letter-spacing:0.05em;">SỐ LƯỢNG GIỚI HẠN TOÀN HỆ THỐNG</div>
        <div class="bfd-head" style="font-size:84px;color:#FAB71B;margin-top:4px;" data-var-text="s7_quota">${V('s7_quota')}</div>
      </div>
      <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:14px;">
        <div class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3.5px solid #FFF1D6;font-size:28px;padding:16px 28px;" data-var-text="s7_off">${V('s7_off')}</div>
        <div style="font-size:20px;font-weight:700;color:#FFF1D6;">Áp dụng trực tiếp trên giá niêm yết Black Fire-Day</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s7_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, 0.2)
      .fromTo("#s7_win", { scale: 0.93, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.55, ease: "power3.out" }, 3.4)
      .fromTo("#s7_bot", { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 6.1);
  `)
});

// Helper builder for clean 1-product hero Lớp C scene (S08, S09, S11, S12)
function buildSingleHeroScene({ id, start, dur, label, pillText, imgFile, imgAlt, nameVar, oldVar, newVar, badgesHtml, reverse = false, cues }) {
  const prodLeft = reverse ? '1040px' : '84px';
  const cardLeft = reverse ? '84px' : '904px';
  const pedLeft = reverse ? '1140px' : '184px';
  return {
    id, start, dur, label,
    html: wrapScene(id, `${CORNERS_SVG}
      <div id="${id}_pill" class="bfd-pill red" style="position:absolute;left:84px;top:52px;font-size:22px;padding:10px 26px;z-index:12;">${pillText}</div>

      <div id="${id}_ped" class="bfd-pedestal" data-layout-allow-overlap style="left:${pedLeft};margin-left:0;bottom:76px;width:580px;height:110px;"></div>

      <div id="${id}_prod" data-layout-allow-overlap style="position:absolute;left:${prodLeft};top:138px;width:780px;height:820px;display:flex;align-items:center;justify-content:center;z-index:8;overflow:hidden;">
        <div id="${id}_beam" class="bfd-scan-beam" data-layout-allow-overlap data-layout-allow-overflow></div>
        <img src="../assets/products/${imgFile}" style="max-width:92%;max-height:92%;object-fit:contain;position:relative;z-index:2;" alt="${imgAlt}" />
      </div>

      <div id="${id}_card" class="bfd-card-gold" style="position:absolute;left:${cardLeft};top:175px;width:932px;padding:46px 50px;display:flex;flex-direction:column;gap:22px;z-index:10;">
        <div class="bfd-head" style="font-size:46px;color:#FFFFFF;" data-var-text="${nameVar}">${V(nameVar)}</div>
        ${oldVar ? `<div id="${id}_old" class="bfd-price-old" style="font-size:38px;" data-var-text="${oldVar}">${V(oldVar)}</div>` : ''}
        <div id="${id}_new" class="bfd-price-new" style="font-size:96px;" data-var-text="${newVar}">${V(newVar)}</div>
        <div id="${id}_badges" style="display:flex;flex-wrap:wrap;gap:14px;margin-top:8px;">
          ${badgesHtml}
        </div>
      </div>
    `, `
      tl.fromTo("#${id}_pill", { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.15)
        .fromTo("#${id}_ped", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, ${cues.prod})
        .fromTo("#${id}_prod", { x: ${reverse ? 70 : -70}, scale: 0.9, opacity: 0 }, { x: 0, scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.4)" }, ${cues.prod})
        .fromTo("#${id}_beam", { x: -120, rotation: 16 }, { x: 960, rotation: 16, duration: 1.4, ease: "power2.inOut" }, ${cues.prod + 0.45})
        .fromTo("#${id}_card", { x: ${reverse ? -60 : 60}, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "power3.out" }, ${cues.card})
        ${oldVar ? `.fromTo("#${id}_old", { opacity: 0 }, { opacity: 1, duration: 0.3 }, ${cues.old})` : ''}
        .fromTo("#${id}_new", { scale: 0.72, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.8)" }, ${cues.price})
        .fromTo("#${id}_badges > *", { y: 20, scale: 0.85, opacity: 0 }, { y: 0, scale: 1, opacity: 1, stagger: ${cues.stagger}, duration: 0.38, ease: "back.out(1.6)" }, ${cues.badges});
    `)
  };
}

// S08 — iPhone 17 Pro Max 256GB
scenes.push(buildSingleHeroScene({
  id: 'scene-08', start: 121.98, dur: 8.08,
  label: '08: iPhone 17 Pro Max 256GB (Tách nền PNG)',
  pillText: 'NHÓM APPLE · FLAGSHIP',
  imgFile: 'iphone-17-pro-max.png', imgAlt: 'iPhone 17 Pro Max 256GB',
  nameVar: 's8_name', oldVar: 's8_old', newVar: 's8_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:24px;padding:12px 22px;">GIẢM THẲNG 3 TRIỆU</span>
    <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:12px 22px;" data-var-text="s8_smem">${V('s8_smem')}</span>
  `,
  reverse: false,
  cues: { prod: 0.25, card: 0.4, old: 3.1, price: 4.9, badges: 2.4, stagger: 4.9 }
}));

// S09 — iPhone 16e 128GB
scenes.push(buildSingleHeroScene({
  id: 'scene-09', start: 130.06, dur: 9.84,
  label: '09: iPhone 16e 128GB — Chip A18 & Apple Intelligence',
  pillText: 'IPHONE MỚI GIÁ MỀM NHẤT',
  imgFile: 'iphone-16e.png', imgAlt: 'iPhone 16e 128GB',
  nameVar: 's9_name', oldVar: null, newVar: 's9_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#FFF1D6;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:12px 22px;">CHIP APPLE A18</span>
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:24px;padding:12px 22px;">APPLE INTELLIGENCE TIẾNG VIỆT</span>
  `,
  reverse: true,
  cues: { prod: 5.2, card: 0.5, old: 1.0, price: 7.2, badges: 2.5, stagger: 1.1 }
}));

// ============================================================================
// S10 (139.90 -> 161.96, dur=22.06) — LỚP C: iPad A16 & iPad Air 11" M4 (PA1)
// ============================================================================
scenes.push({
  id: 'scene-10', start: 139.90, dur: 22.06, label: '10: iPad A16 & iPad Air 11" M4 2026 (PA1)',
  html: wrapScene('scene-10', `${CORNERS_SVG}
    <div id="s10_hdr" style="position:absolute;left:84px;right:84px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:21px;padding:10px 26px;">MÁY TÍNH BẢNG APPLE · HỌC SINH SINH VIÊN</div>
      <div class="bfd-head" style="font-size:38px;color:#FAB71B;">DEAL IPAD GIÁ TỐT</div>
    </div>

    <div id="s10_c1" class="bfd-card-gold" style="position:absolute;left:84px;top:156px;width:852px;height:840px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-head" style="font-size:36px;color:#FFFFFF;text-align:center;" data-var-text="s10_ipad1">${V('s10_ipad1')}</div>
      <div style="width:100%;height:430px;display:flex;align-items:center;justify-content:center;">
        <img src="../assets/products/ipad-a16.png" style="max-width:90%;max-height:90%;object-fit:contain;" alt="iPad A16 WiFi 128GB" />
      </div>
      <div style="text-align:center;width:100%;">
        <div class="bfd-price-new" style="font-size:72px;" data-var-text="s10_ipad1_p">${V('s10_ipad1_p')}</div>
        <div id="s10_sv1" class="bfd-badge" style="margin-top:14px;background:#FFF1D6;color:#B80424;border:3.5px solid #0F0406;font-size:26px;padding:14px 28px;" data-var-text="s10_ipad1_sv">${V('s10_ipad1_sv')}</div>
      </div>
    </div>

    <div id="s10_c2" class="bfd-card-red" style="position:absolute;right:84px;top:156px;width:852px;height:840px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-head" style="font-size:36px;color:#FFFFFF;text-align:center;" data-var-text="s10_ipad2">${V('s10_ipad2')}</div>
      <div style="width:100%;height:410px;display:flex;align-items:center;justify-content:center;">
        <img src="../assets/products/ipad-air-m4-11.png" style="max-width:90%;max-height:90%;object-fit:contain;" alt="iPad Air 11 M4 2026" />
      </div>
      <div style="text-align:center;width:100%;">
        <div class="bfd-price-old" style="font-size:30px;" data-var-text="s10_ipad2_old">${V('s10_ipad2_old')}</div>
        <div class="bfd-price-new" style="font-size:72px;margin-top:4px;" data-var-text="s10_ipad2_p">${V('s10_ipad2_p')}</div>
        <div id="s10_sv2" class="bfd-badge" style="margin-top:12px;background:#FAB71B;color:#0F0406;border:3.5px solid #0F0406;font-size:25px;padding:13px 26px;" data-var-text="s10_ipad2_sv">${V('s10_ipad2_sv')}</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s10_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.15)
      .fromTo("#s10_c1", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 2.6)
      .fromTo("#s10_sv1", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 8.0)
      .fromTo("#s10_c2", { x: 45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 12.8)
      .fromTo("#s10_sv2", { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.7)" }, 19.4);
  `)
});

// ============================================================================
// S11 (161.96 -> 181.20, dur=19.24) — LỚP C HERO: SAMSUNG GALAXY S26 ULTRA
// ============================================================================
scenes.push(buildSingleHeroScene({
  id: 'scene-11', start: 161.96, dur: 19.24,
  label: '11: Samsung Galaxy S26 Ultra 5G — Cơn Địa Chấn -11 Triệu',
  pillText: 'CƠN ĐỊA CHẤN SAMSUNG · FLAGSHIP',
  imgFile: 'galaxy-s26-ultra.png', imgAlt: 'Samsung Galaxy S26 Ultra',
  nameVar: 's11_name', oldVar: 's11_old', newVar: 's11_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:24px;padding:12px 22px;" data-var-text="s11_pct">${V('s11_pct')}</span>
    <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:23px;padding:12px 20px;">SMEMBER -300K</span>
    <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:23px;padding:12px 20px;">S-STUDENT -500K</span>
    <span class="bfd-badge" style="background:#FFF1D6;color:#B80424;border:3px solid #0F0406;font-size:23px;padding:12px 20px;">TẶNG VOUCHER 1 TRIỆU GIA DỤNG</span>
  `,
  reverse: false,
  cues: { prod: 3.6, card: 3.8, old: 9.0, price: 11.6, badges: 9.2, stagger: 2.2 }
}));

// S12 — Samsung Galaxy Z Fold8 5G
scenes.push(buildSingleHeroScene({
  id: 'scene-12', start: 181.20, dur: 8.54,
  label: '12: Samsung Galaxy Z Fold8 5G (Tách nền PNG)',
  pillText: 'SIÊU PHẨM MÀN HÌNH GẬP',
  imgFile: 'galaxy-z-fold8.png', imgAlt: 'Samsung Galaxy Z Fold8 5G',
  nameVar: 's12_name', oldVar: 's12_old', newVar: 's12_new',
  badgesHtml: `
    <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:26px;padding:13px 24px;">GIẢM SỐC 17%</span>
    <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FFF1D6;font-size:24px;padding:13px 24px;">GALAXY AI TÍCH HỢP</span>
  `,
  reverse: true,
  cues: { prod: 0.4, card: 0.6, old: 4.1, price: 6.0, badges: 2.4, stagger: 0.6 }
}));

// ============================================================================
// S13 (189.74 -> 199.08, dur=9.34) — LỚP C: GALAXY A57 5G & GALAXY A07 5G
// ============================================================================
scenes.push({
  id: 'scene-13', start: 189.74, dur: 9.34, label: '13: Galaxy A57 5G & Galaxy A07 5G',
  html: wrapScene('scene-13', `${CORNERS_SVG}
    <div id="s13_hdr" style="position:absolute;left:84px;right:84px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:21px;padding:10px 26px;">SAMSUNG TẦM TRUNG – PHỔ THÔNG</div>
      <div class="bfd-head" style="font-size:38px;color:#FAB71B;">GIÁ DỄ TIẾP CẬN</div>
    </div>
    <div id="s13_c1" class="bfd-card-red" style="position:absolute;left:84px;top:156px;width:852px;height:840px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-head" style="font-size:36px;color:#FFFFFF;">Samsung Galaxy A57 5G</div>
      <div style="width:100%;height:450px;display:flex;align-items:center;justify-content:center;">
        <img src="../assets/products/galaxy-a57-5g.png" style="max-width:90%;max-height:90%;object-fit:contain;" alt="Samsung Galaxy A57 5G" />
      </div>
      <div style="text-align:center;">
        <div class="bfd-price-new" style="font-size:74px;" data-var-text="s13_a57_p">${V('s13_a57_p')}</div>
        <div class="bfd-badge" style="margin-top:12px;background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:26px;padding:12px 26px;">GIẢM 22%</div>
      </div>
    </div>
    <div id="s13_c2" class="bfd-card-gold" style="position:absolute;right:84px;top:156px;width:852px;height:840px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-head" style="font-size:36px;color:#FFFFFF;">Samsung Galaxy A07 5G</div>
      <div style="width:100%;height:450px;display:flex;align-items:center;justify-content:center;">
        <img src="../assets/products/galaxy-a07-5g.png" style="max-width:90%;max-height:90%;object-fit:contain;" alt="Samsung Galaxy A07 5G" />
      </div>
      <div style="text-align:center;">
        <div class="bfd-price-new" style="font-size:74px;" data-var-text="s13_a07_p">${V('s13_a07_p')}</div>
        <div class="bfd-badge" style="margin-top:12px;background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:26px;padding:12px 26px;">GIẢM 24%</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s13_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s13_c1", { x: -48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.2)
      .fromTo("#s13_c2", { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 5.1);
  `)
});

// ============================================================================
// S14 (199.08 -> 216.40, dur=17.32) — LỚP C: XIAOMI 17T 5G & POCO F9 ULTRA 5G
// ============================================================================
scenes.push({
  id: 'scene-14', start: 199.08, dur: 17.32, label: '14: Xiaomi 17T 5G & POCO F9 Ultra 5G',
  html: wrapScene('scene-14', `${CORNERS_SVG}
    <div id="s14_hdr" style="position:absolute;left:84px;right:84px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill gold" style="font-size:21px;padding:10px 26px;">ANDROID CẤU HÌNH CAO</div>
      <div class="bfd-head" style="font-size:38px;color:#FFFFFF;">XIAOMI &amp; POCO HIỆU NĂNG ĐỈNH</div>
    </div>
    <div id="s14_c1" class="bfd-card-red" style="position:absolute;left:84px;top:156px;width:852px;height:840px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">Xiaomi 17T 5G (512GB)</div>
      <div style="width:100%;height:420px;display:flex;align-items:center;justify-content:center;">
        <img src="../assets/products/xiaomi-17t-5g.png" style="max-width:90%;max-height:90%;object-fit:contain;" alt="Xiaomi 17T 5G" />
      </div>
      <div style="text-align:center;">
        <div class="bfd-price-old" style="font-size:30px;">20.990.000đ</div>
        <div class="bfd-price-new" style="font-size:72px;" data-var-text="s14_mi_p">${V('s14_mi_p')}</div>
        <div class="bfd-badge" style="margin-top:12px;background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:25px;padding:12px 24px;">GIẢM MẠNH 26%</div>
      </div>
    </div>
    <div id="s14_c2" class="bfd-card-gold" style="position:absolute;right:84px;top:156px;width:852px;height:840px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">POCO F9 Ultra 5G</div>
      <div style="width:100%;height:420px;display:flex;align-items:center;justify-content:center;">
        <img src="../assets/products/poco-f9-ultra.png" style="max-width:90%;max-height:90%;object-fit:contain;" alt="POCO F9 Ultra 5G" />
      </div>
      <div style="text-align:center;">
        <div class="bfd-price-old" style="font-size:30px;">29.990.000đ</div>
        <div class="bfd-price-new" style="font-size:72px;" data-var-text="s14_poco_p">${V('s14_poco_p')}</div>
        <div class="bfd-badge" style="margin-top:12px;background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:24px;padding:12px 22px;">QUÁI VẬT HIỆU NĂNG · -24%</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s14_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.15)
      .fromTo("#s14_c1", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, 3.8)
      .fromTo("#s14_c2", { x: 45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.48, ease: "back.out(1.4)" }, 10.1);
  `)
});

// ============================================================================
// S15 (216.40 -> 229.08, dur=12.68) — LỚP C: REDMI NOTE 17 PRO/MAX & OPPO RENO15
// ============================================================================
scenes.push({
  id: 'scene-15', start: 216.40, dur: 12.68, label: '15: Redmi Note 17 Pro / Pro Max & OPPO Reno15 5G',
  html: wrapScene('scene-15', `${CORNERS_SVG}
    <div id="s15_hdr" style="position:absolute;left:72px;right:72px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:21px;padding:10px 26px;">BỘ ĐÔI QUỐC DÂN &amp; OPPO</div>
      <div class="bfd-head" style="font-size:38px;color:#FAB71B;">REDMI NOTE 17 PRO · OPPO RENO15 5G</div>
    </div>
    <div style="position:absolute;left:72px;right:72px;top:156px;height:840px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:30px;z-index:8;">
      <div id="s15_c1" class="bfd-card-gold" style="padding:30px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;text-align:center;">Redmi Note 17 Pro 5G</div>
        <img src="../assets/products/redmi-note-17-pro.png" style="max-width:86%;max-height:440px;object-fit:contain;" alt="Redmi Note 17 Pro 5G" />
        <div style="text-align:center;">
          <div class="bfd-price-new" style="font-size:56px;" data-var-text="s15_rn_p">${V('s15_rn_p')}</div>
          <div class="bfd-badge" style="margin-top:10px;background:#FFF1D6;color:#B80424;font-size:21px;padding:10px 20px;">GIẢM 19%</div>
        </div>
      </div>
      <div id="s15_c2" class="bfd-card-gold" style="padding:30px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;text-align:center;">Redmi Note 17 Pro Max</div>
        <img src="../assets/products/redmi-note-17-pro-max.png" style="max-width:86%;max-height:440px;object-fit:contain;" alt="Redmi Note 17 Pro Max" />
        <div style="text-align:center;">
          <div class="bfd-price-new" style="font-size:56px;" data-var-text="s15_rnmax_p">${V('s15_rnmax_p')}</div>
          <div class="bfd-badge" style="margin-top:10px;background:#FAB71B;color:#0F0406;font-size:21px;padding:10px 20px;">BẢN 512GB</div>
        </div>
      </div>
      <div id="s15_c3" class="bfd-card-red" style="padding:30px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;text-align:center;">OPPO Reno15 5G</div>
        <img src="../assets/products/oppo-reno15-5g.png" style="max-width:86%;max-height:440px;object-fit:contain;" alt="OPPO Reno15 5G" />
        <div style="text-align:center;">
          <div class="bfd-price-new" style="font-size:56px;" data-var-text="s15_oppo_p">${V('s15_oppo_p')}</div>
          <div class="bfd-badge" style="margin-top:10px;background:#C80527;color:#FFFFFF;border:2.5px solid #FAB71B;font-size:21px;padding:10px 20px;">GIẢM 19%</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s15_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s15_c1", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.0)
      .fromTo("#s15_c2", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 4.5)
      .fromTo("#s15_c3", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 8.1);
  `)
});

// ============================================================================
// S16 (229.08 -> 239.84, dur=10.76) — LỚP C: 3 LAPTOP XẢ KHO
// ============================================================================
scenes.push({
  id: 'scene-16', start: 229.08, dur: 10.76, label: '16: Laptop ASUS, HP Victus & Acer Nitro RTX 5050 Xả Kho',
  html: wrapScene('scene-16', `${CORNERS_SVG}
    <div id="s16_hdr" style="position:absolute;left:72px;right:72px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill gold" style="font-size:21px;padding:10px 26px;">LAPTOP · PHỤ KIỆN · GIA DỤNG XẢ KHO</div>
      <div class="bfd-head" style="font-size:38px;color:#FFFFFF;">LAPTOP VĂN PHÒNG &amp; GAMING</div>
    </div>
    <div style="position:absolute;left:72px;right:72px;top:170px;height:810px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:30px;z-index:8;">
      <div id="s16_c1" class="bfd-card-gold" style="padding:32px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:30px;color:#FFFFFF;">Laptop ASUS</div>
        <img src="../assets/products/laptop-asus.png" style="max-width:94%;max-height:420px;object-fit:contain;" alt="Laptop ASUS" />
        <div class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:26px;padding:14px 26px;" data-var-text="s16_asus_b">${V('s16_asus_b')}</div>
      </div>
      <div id="s16_c2" class="bfd-card-red" style="padding:32px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:30px;color:#FFFFFF;">HP Victus Gaming</div>
        <img src="../assets/products/hp-victus.png" style="max-width:94%;max-height:420px;object-fit:contain;" alt="HP Victus Gaming" />
        <div class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:3px solid #FAB71B;font-size:26px;padding:14px 26px;">GIẢM GIÁ CỰC SỐC</div>
      </div>
      <div id="s16_c3" class="bfd-card-gold" style="padding:32px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:30px;color:#FFFFFF;text-align:center;">Acer Nitro RTX 5050</div>
        <img src="../assets/products/acer-nitro-rtx5050.png" style="max-width:94%;max-height:420px;object-fit:contain;" alt="Acer Nitro RTX 5050" />
        <div class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:3px solid #0F0406;font-size:26px;padding:14px 26px;">GIẢM KHÔNG PHANH</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s16_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s16_c1", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 3.4)
      .fromTo("#s16_c2", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 6.3)
      .fromTo("#s16_c3", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 8.0);
  `)
});

// ============================================================================
// S17 (239.84 -> 253.92, dur=14.08) — LỚP C: SANDISK 64GB, SSD 1TB & SONY XM5
// ============================================================================
scenes.push({
  id: 'scene-17', start: 239.84, dur: 14.08, label: '17: Thẻ nhớ SanDisk 64GB, SSD 1TB & Sony WF-1000XM5',
  html: wrapScene('scene-17', `${CORNERS_SVG}
    <div id="s17_hdr" style="position:absolute;left:84px;right:84px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:21px;padding:10px 26px;">LƯU TRỮ &amp; ÂM THANH CHỐNG ỒN</div>
      <div class="bfd-head" style="font-size:38px;color:#FAB71B;">RỚT ĐÁY FLASH SALE</div>
    </div>

    <div id="s17_c1" class="bfd-card-gold" style="position:absolute;left:84px;top:164px;width:850px;height:390px;padding:28px 36px;display:flex;align-items:center;gap:32px;z-index:8;">
      <img src="../assets/products/sandisk-64gb.png" style="width:280px;height:280px;object-fit:contain;flex-shrink:0;" alt="Thẻ nhớ SanDisk 64GB" />
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">Thẻ nhớ SanDisk 64GB</div>
        <div class="bfd-price-new" style="font-size:58px;" data-var-text="s17_sd_p">${V('s17_sd_p')}</div>
        <div class="bfd-badge" style="background:#FFF1D6;color:#B80424;font-size:20px;padding:9px 18px;align-self:flex-start;">GIÁ RỚT ĐÁY</div>
      </div>
    </div>

    <div id="s17_c2" class="bfd-card-gold" style="position:absolute;left:84px;top:586px;width:850px;height:390px;padding:28px 36px;display:flex;align-items:center;gap:32px;z-index:8;">
      <img src="../assets/products/ssd-portable-1tb.png" style="width:280px;height:310px;object-fit:contain;flex-shrink:0;" alt="SSD di động 1TB" />
      <div style="display:flex;flex-direction:column;gap:14px;">
        <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">SSD Di Động 1TB</div>
        <div class="bfd-price-new" style="font-size:52px;" data-var-text="s17_ssd_p">${V('s17_ssd_p')}</div>
        <div class="bfd-badge" style="background:#C80527;color:#FFFFFF;border:2.5px solid #FAB71B;font-size:20px;padding:9px 18px;align-self:flex-start;">TỐC ĐỘ CAO CHỐNG SỐC</div>
      </div>
    </div>

    <div id="s17_c3" class="bfd-card-red" style="position:absolute;right:84px;top:164px;width:852px;height:812px;padding:34px 40px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;z-index:8;">
      <div class="bfd-pill gold" style="font-size:20px;padding:9px 22px;">FLASH SALE TỐI 27/11</div>
      <div style="position:relative;width:100%;height:420px;display:flex;align-items:center;justify-content:center;">
        <svg viewBox="0 0 500 400" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;">
          <circle cx="250" cy="200" r="145" fill="none" stroke="#FAB71B" stroke-width="3" stroke-dasharray="12 10" opacity="0.65"/>
          <circle cx="250" cy="200" r="185" fill="none" stroke="#DF062D" stroke-width="3" stroke-dasharray="14 12" opacity="0.55"/>
        </svg>
        <img src="../assets/products/sony-wf-1000xm5.png" style="max-width:78%;max-height:85%;object-fit:contain;position:relative;z-index:2;" alt="Sony WF-1000XM5" />
      </div>
      <div style="text-align:center;">
        <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">Tai nghe Sony WF-1000XM5</div>
        <div class="bfd-price-new" style="font-size:66px;margin-top:8px;" data-var-text="s17_sony_p">${V('s17_sony_p')}</div>
      </div>
    </div>
  `, `
    tl.fromTo("#s17_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s17_c1", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.2)
      .fromTo("#s17_c2", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 5.1)
      .fromTo("#s17_c3", { x: 45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 8.0);
  `)
});

// ============================================================================
// S18 (253.92 -> 266.80, dur=12.88) — LỚP C+B (#14): WI-FI 99K, WATCH 490K, MÁY LẠNH 6,49TR
// ============================================================================
scenes.push({
  id: 'scene-18', start: 253.92, dur: 12.88, label: '18: Thiết bị phát Wi-Fi 99K, Smartwatch 490K & Máy lạnh Inverter 1.5HP',
  html: wrapScene('scene-18', `${CORNERS_SVG}
    <div id="s18_hdr" style="position:absolute;left:72px;right:72px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill gold" style="font-size:21px;padding:10px 26px;">GIA DỤNG THÔNG MINH &amp; PHỤ KIỆN</div>
      <div class="bfd-head" style="font-size:38px;color:#FFFFFF;">GIÁ MỞ BÁN CHỈ TỪ 99.000Đ</div>
    </div>
    <div style="position:absolute;left:72px;right:72px;top:170px;height:810px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:30px;z-index:8;align-items:end;">
      <div id="s18_c1" class="bfd-card-gold" style="height:660px;padding:30px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;text-align:center;">Thiết bị phát Wi-Fi / Gia dụng</div>
        <img src="../assets/products/router-wifi.png" style="max-width:86%;max-height:340px;object-fit:contain;" alt="Router Wi-Fi" />
        <div class="bfd-price-new" style="font-size:58px;" data-var-text="s18_wifi_p">${V('s18_wifi_p')}</div>
      </div>
      <div id="s18_c2" class="bfd-card-gold" style="height:730px;padding:30px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;text-align:center;">Đồng hồ thông minh</div>
        <img src="../assets/products/smartwatch.png" style="max-width:82%;max-height:380px;object-fit:contain;" alt="Đồng hồ thông minh" />
        <div class="bfd-price-new" style="font-size:58px;" data-var-text="s18_watch_p">${V('s18_watch_p')}</div>
      </div>
      <div id="s18_c3" class="bfd-card-red" style="height:800px;padding:30px 26px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;">
        <div class="bfd-head" style="font-size:28px;color:#FFFFFF;text-align:center;">Máy lạnh Inverter 1.5HP</div>
        <img src="../assets/products/ac-inverter-15hp.png" style="max-width:94%;max-height:360px;object-fit:contain;" alt="Máy lạnh Inverter 1.5HP" />
        <div style="text-align:center;">
          <div class="bfd-price-new" style="font-size:58px;" data-var-text="s18_ac_p">${V('s18_ac_p')}</div>
          <div class="bfd-badge" style="margin-top:10px;background:#FFF1D6;color:#B80424;font-size:20px;padding:9px 18px;">CHÍNH HÃNG</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s18_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 0.1)
      .fromTo("#s18_c1", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 1.2)
      .fromTo("#s18_c2", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 5.4)
      .fromTo("#s18_c3", { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 7.6);
  `)
});

// ============================================================================
// S19 (266.80 -> 292.16, dur=25.36) — LỚP B (#13): MẸO 3 BƯỚC + UI CURSOR SIM
// ============================================================================
scenes.push({
  id: 'scene-19', start: 266.80, dur: 25.36, label: '19: Mẹo 3 bước chuẩn bị trước giờ G (UI Cursor Simulator)',
  html: wrapScene('scene-19', `${CORNERS_SVG}
    <div id="s19_hdr" style="position:absolute;left:84px;right:84px;top:48px;display:flex;align-items:center;justify-content:space-between;z-index:10;">
      <div class="bfd-pill red" style="font-size:21px;padding:10px 26px;">SỐ LƯỢNG CÓ HẠN · FLASH SALE 50%++ &amp; 5.000 SUẤT APPLE</div>
      <div class="bfd-head" style="font-size:38px;color:#FAB71B;" data-var-text="s19_title">${V('s19_title')}</div>
    </div>

    <!-- Phone UI Mockup (Left) -->
    <div id="s19_phone" class="bfd-card-red" style="position:absolute;left:96px;top:164px;width:540px;height:820px;padding:28px;display:flex;flex-direction:column;justify-content:space-between;z-index:8;">
      <div style="background:#C80527;border-radius:16px;padding:18px 22px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:24px;font-weight:900;color:#FFFFFF;">cellphoneS</span>
        <span style="background:#FAB71B;color:#0F0406;border-radius:999px;padding:6px 14px;font-size:16px;font-weight:900;">APP / WEB</span>
      </div>
      <div id="s19_ui1" style="background:#0F0406;border:3.5px solid #FAB71B;border-radius:18px;padding:22px 24px;">
        <div style="font-size:17px;font-weight:700;color:#E5D4CE;">Tài khoản thành viên</div>
        <div style="font-size:26px;font-weight:900;color:#FAB71B;margin-top:6px;">SMEMBER ĐÃ ĐĂNG NHẬP ✓</div>
      </div>
      <div id="s19_ui2" style="background:#0F0406;border:3.5px solid #F26B29;border-radius:18px;padding:22px 24px;">
        <div style="font-size:17px;font-weight:700;color:#E5D4CE;">Giỏ hàng trước giờ G (-15 phút)</div>
        <div style="font-size:26px;font-weight:900;color:#FFFFFF;margin-top:6px;">SẴN SÀNG TRONG GIỎ ✓</div>
      </div>
      <div id="s19_ui3" style="background:#FFF1D6;border:3.5px solid #0F0406;border-radius:18px;padding:22px 24px;">
        <div style="font-size:17px;font-weight:800;color:#0F0406;">Hạn mức thẻ / Ví điện tử</div>
        <div style="font-size:26px;font-weight:900;color:#B80424;margin-top:6px;">ĐỦ HẠN MỨC THANH TOÁN ✓</div>
      </div>
      <div id="s19_btn" style="background:#FAB71B;color:#0F0406;border:4px solid #0F0406;border-radius:18px;padding:22px;text-align:center;font-size:30px;font-weight:900;">CHỐT ĐƠN TRONG 1 NỐT NHẠC ▶</div>
    </div>

    <!-- Animated Cursor SVG -->
    <svg id="s19_cursor" data-layout-allow-overlap viewBox="0 0 48 48" style="position:absolute;left:470px;top:310px;width:54px;height:54px;z-index:20;pointer-events:none;">
      <path d="M8 6 L40 22 L24 26 L18 42 Z" fill="#FAB71B" stroke="#0F0406" stroke-width="4" stroke-linejoin="round"/>
    </svg>

    <!-- 3 Step Cards (Right) -->
    <div style="position:absolute;left:696px;right:84px;top:164px;height:820px;display:flex;flex-direction:column;justify-content:space-between;z-index:8;">
      <div id="s19_st1" class="bfd-card-gold" style="height:248px;padding:28px 36px;display:flex;align-items:center;gap:30px;">
        <div class="bfd-badge" style="background:#FAB71B;color:#0F0406;font-size:48px;padding:20px 28px;border:4px solid #0F0406;">01</div>
        <div>
          <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">ĐĂNG NHẬP SẴN TÀI KHOẢN SMEMBER</div>
          <div style="font-size:24px;font-weight:600;color:#E5D4CE;margin-top:10px;">Trên Website hoặc App CellphoneS trước giờ mở bán</div>
        </div>
      </div>
      <div id="s19_st2" class="bfd-card-gold" style="height:248px;padding:28px 36px;display:flex;align-items:center;gap:30px;">
        <div class="bfd-badge" style="background:#F26B29;color:#0F0406;font-size:48px;padding:20px 28px;border:4px solid #0F0406;">02</div>
        <div>
          <div class="bfd-head" style="font-size:34px;color:#FFFFFF;">BỎ SẴN MÓN ĐỒ VÀO GIỎ HÀNG</div>
          <div style="font-size:24px;font-weight:600;color:#E5D4CE;margin-top:10px;">Chuẩn bị trước 09:00 sáng hoặc 20:00 tối khoảng 15 phút</div>
        </div>
      </div>
      <div id="s19_st3" class="bfd-card-red" style="height:248px;padding:28px 36px;display:flex;align-items:center;gap:30px;">
        <div class="bfd-badge" style="background:#C80527;color:#FFFFFF;font-size:48px;padding:20px 28px;border:4px solid #FAB71B;">03</div>
        <div>
          <div class="bfd-head" style="font-size:34px;color:#FAB71B;">KIỂM TRA HẠN MỨC THẺ / VÍ</div>
          <div style="font-size:24px;font-weight:600;color:#FFF1D6;margin-top:10px;">Đảm bảo đủ hạn mức để thanh toán &amp; chốt đơn trong tích tắc</div>
        </div>
      </div>
    </div>
  `, `
    tl.fromTo("#s19_hdr", { y: -24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4 }, 0.2)
      .fromTo("#s19_phone", { x: -48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.5, ease: "back.out(1.4)" }, 10.2)
      .fromTo("#s19_cursor", { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3 }, 11.4)
      .fromTo("#s19_st1", { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 11.8)
      .fromTo("#s19_ui1", { scale: 0.92, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 12.1)
      .to("#s19_cursor", { y: 155, duration: 0.7, ease: "power2.inOut" }, 15.2)
      .fromTo("#s19_st2", { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 15.8)
      .fromTo("#s19_ui2", { scale: 0.92, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 16.0)
      .to("#s19_cursor", { y: 315, duration: 0.7, ease: "power2.inOut" }, 21.8)
      .fromTo("#s19_st3", { x: 48, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 22.2)
      .fromTo("#s19_ui3", { scale: 0.92, opacity: 0.4 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.6)" }, 22.5)
      .to("#s19_cursor", { y: 455, scale: 0.9, duration: 0.5 }, 23.8)
      .fromTo("#s19_btn", { scale: 0.95 }, { scale: 1.03, duration: 0.3, ease: "back.out(2)" }, 24.3);
  `)
});

// ============================================================================
// S20 (292.16 -> 305.97, dur=13.81) — LỚP A: 4 NGÀY DUY NHẤT + TVC + CTA GHIM LINK
// ============================================================================
scenes.push({
  id: 'scene-20', start: 292.16, dur: 13.81, label: '20: 4 Ngày Duy Nhất 27–30/11 & Link Săn Sale Ở Mô Tả / Ghim Bình Luận',
  html: wrapScene('scene-20', `${CORNERS_SVG}
    <!-- Exact 16:9 1280x720 window so TVC & KV never crop logo cellphoneS! -->
    <div id="s20_win" data-layout-allow-overlap style="position:absolute;left:320px;top:64px;width:1280px;height:720px;border:5px solid #DF062D;border-radius:22px;overflow:hidden;box-shadow:14px 14px 0 #F26B29;background:#0F0406;z-index:6;">
      <video id="vid_s20" class="clip" src="../assets/media/tvc-flash50.mp4" data-start="0" data-duration="4.55" muted playsinline style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;z-index:1;"></video>
      <img id="s20_kv" src="../assets/banners/kv-dday.jpg" style="position:absolute;inset:0;width:100%;height:100%;object-fit:contain;background:#0F0406;display:block;z-index:2;" alt="KV Black Fire-Day" />
    </div>

    <!-- 4-Day Calendar Strip overlapping top-left corner -->
    <div id="s20_cal" data-layout-allow-overlap style="position:absolute;left:90px;top:110px;background:#1E0B0E;border:4px solid #FAB71B;border-radius:20px;padding:18px 24px;box-shadow:10px 10px 0 #0F0406;z-index:14;display:flex;flex-direction:column;gap:10px;">
      <div style="font-size:18px;font-weight:900;color:#FAB71B;">DUY NHẤT 4 NGÀY</div>
      <div style="display:flex;gap:10px;">
        <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;font-size:22px;padding:10px 14px;">27/11</span>
        <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;font-size:22px;padding:10px 14px;">28/11</span>
        <span class="bfd-badge" style="background:#C80527;color:#FFFFFF;font-size:22px;padding:10px 14px;">29/11</span>
        <span class="bfd-badge" style="background:#FAB71B;color:#0F0406;font-size:22px;padding:10px 14px;">30/11</span>
      </div>
    </div>

    <div id="s20_cta" class="bfd-card" data-layout-allow-overlap style="position:absolute;left:160px;right:160px;bottom:64px;height:150px;background:#C80527;border:5px solid #FFFFFF;padding:0 44px;display:flex;align-items:center;justify-content:space-between;box-shadow:14px 14px 0 #0F0406;z-index:15;">
      <div>
        <div class="bfd-head" style="font-size:36px;color:#FFFFFF;" data-var-text="s20_cta">${V('s20_cta')}</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:24px;font-weight:800;color:#FAB71B;margin-top:8px;">cellphones.com.vn/black-friday</div>
      </div>
      <div class="bfd-badge" style="background:#FAB71B;color:#0F0406;border:4px solid #0F0406;font-size:28px;padding:18px 30px;">GIỮ SUẤT NGAY</div>
    </div>
  `, `
    tl.fromTo("#s20_win", { scale: 0.94, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.45 }, 0.1)
      .fromTo("#s20_kv", { opacity: 0 }, { opacity: 1, duration: 0.6, ease: "power2.out" }, 4.2)
      .fromTo("#s20_cal", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.6)" }, 1.5)
      .fromTo("#s20_cta", { y: 40, scale: 0.94, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.6)" }, 4.3);
  `)
});

// ============================================================================
// S21 (305.97 -> 365.483, dur=59.513) — OUTRO TALKING HEAD (Né tay 5 ngón t=334s!)
// ============================================================================
scenes.push({
  id: 'scene-21', start: 305.97, dur: 59.513, label: '21: Outro Talking Head — Tổng kết & Đăng ký kênh',
  html: wrapScene('scene-21', `
    <div id="s21_c1" class="bfd-card-gold" style="position:absolute;left:52px;top:52px;width:430px;padding:22px 26px;z-index:10;">
      <div class="bfd-pill red" style="font-size:16px;padding:7px 16px;">TỔNG KẾT BLACK FIRE-DAY</div>
      <div class="bfd-head" style="font-size:28px;color:#FAB71B;margin-top:12px;">PHỤ KIỆN TỪ 99K</div>
      <div style="font-size:20px;font-weight:800;color:#FFFFFF;margin-top:8px;">Samsung · Xiaomi · OPPO giá tốt</div>
    </div>

    <div id="s21_c2" class="bfd-card-red" style="position:absolute;right:52px;top:52px;width:450px;padding:22px 28px;z-index:10;">
      <div class="bfd-pill gold" style="font-size:16px;padding:7px 16px;">TẠI CỬA HÀNG CELLPHONES</div>
      <div class="bfd-head" style="font-size:32px;color:#FFFFFF;margin-top:12px;">5.000 SUẤT APPLE</div>
      <div style="font-size:24px;font-weight:900;color:#FAB71B;margin-top:6px;">GIẢM TRỰC TIẾP 1 TRIỆU</div>
    </div>

    <div id="s21_c3" class="bfd-badge" style="position:absolute;right:52px;bottom:56px;background:#C80527;border:4px solid #FAB71B;box-shadow:10px 10px 0 #0F0406;padding:18px 28px;z-index:12;flex-direction:column;align-items:flex-end;gap:6px;">
      <div class="bfd-head" style="font-size:24px;color:#FAB71B;" data-var-text="prog_dates">${V('prog_dates')}</div>
      <div class="bfd-head" style="font-size:24px;color:#FFFFFF;" data-var-text="s21_cta">${V('s21_cta')}</div>
    </div>
  `, `
    tl.fromTo("#s21_c1", { x: -45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.4)" }, 14.2)
      .fromTo("#s21_c2", { x: 45, opacity: 0 }, { x: 0, opacity: 1, duration: 0.45, ease: "back.out(1.5)" }, 26.2)
      .to("#s21_c1", { opacity: 0, duration: 0.4 }, 39.5)
      .fromTo("#s21_c3", { y: 36, scale: 0.9, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.48, ease: "back.out(1.6)" }, 40.5)
      .to("#s21_c2, #s21_c3", { opacity: 0, duration: 0.35 }, 58.8);
  `, 'transparent')
});

// Write all 21 sub-composition files
for (const s of scenes) {
  writeFileSync(join(COMP_DIR, `${s.id}.html`), s.html, 'utf8');
}

// Curated SFX timeline (soft volume 0.07–0.24, sparse on Talking Head S01 & S21)
const sfxEvents = [
  // S01 Intro (very gentle)
  [2.2, 'pop', 0.14], [25.0, 'pop', 0.14], [41.8, 'ping', 0.20],
  // S02
  [53.48, 'whoosh-short', 0.09], [55.57, 'pop', 0.16],
  // S03
  [59.16, 'whoosh-short', 0.08], [62.30, 'pop', 0.16], [63.70, 'ping', 0.22], [69.70, 'pop', 0.16], [72.50, 'ping', 0.22],
  // S04
  [79.50, 'whoosh-short', 0.09], [83.94, 'chime', 0.22],
  // S05
  [86.32, 'whoosh-short', 0.08], [87.46, 'click-soft', 0.15], [91.91, 'click-soft', 0.15], [93.86, 'ping', 0.22],
  // S06
  [95.66, 'whoosh-short', 0.08], [100.90, 'chime', 0.22], [105.20, 'pop', 0.15], [106.00, 'pop', 0.15],
  // S07
  [107.58, 'whoosh-short', 0.09], [113.62, 'ping', 0.24],
  // S08
  [122.04, 'whoosh-short', 0.08], [126.88, 'ping', 0.24], [127.80, 'pop', 0.16],
  // S09
  [130.12, 'whoosh-short', 0.08], [137.26, 'ping', 0.24],
  // S10
  [139.96, 'whoosh-short', 0.08], [142.50, 'pop', 0.16], [147.90, 'ping', 0.22], [152.70, 'pop', 0.16], [159.30, 'ping', 0.22],
  // S11
  [162.02, 'thump', 0.07], [173.56, 'ping', 0.24], [175.80, 'pop', 0.16], [178.00, 'pop', 0.16], [180.00, 'chime', 0.22],
  // S12
  [181.26, 'whoosh-short', 0.08], [187.20, 'ping', 0.24],
  // S13
  [189.80, 'whoosh-short', 0.08], [190.94, 'pop', 0.16], [194.84, 'ping', 0.22],
  // S14
  [199.14, 'whoosh-short', 0.08], [202.88, 'pop', 0.16], [209.18, 'ping', 0.24],
  // S15
  [216.46, 'whoosh-short', 0.08], [217.40, 'pop', 0.15], [220.90, 'pop', 0.15], [224.50, 'ping', 0.22],
  // S16
  [229.14, 'whoosh-short', 0.08], [232.48, 'pop', 0.16], [235.38, 'pop', 0.16], [237.08, 'ping', 0.22],
  // S17
  [239.90, 'whoosh-short', 0.08], [241.04, 'pop', 0.16], [244.94, 'pop', 0.16], [247.84, 'chime', 0.22],
  // S18
  [253.98, 'whoosh-short', 0.08], [255.12, 'pop', 0.16], [259.32, 'pop', 0.16], [261.52, 'ping', 0.22],
  // S19
  [266.86, 'whoosh-short', 0.08], [278.90, 'click-soft', 0.16], [282.80, 'click-soft', 0.16], [289.30, 'ping', 0.24],
  // S20
  [292.22, 'whoosh-short', 0.09], [296.46, 'chime', 0.22],
  // S21 Outro (gentle)
  [320.17, 'pop', 0.14], [332.17, 'ping', 0.20], [346.47, 'pop', 0.14],
];

// Assign to track 3 & 4 avoiding overlap on same track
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
  `      <div id="slot-${s.id}" class="clip scene-slot" data-Common-Name="${s.label}" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track-index="2"></div>`
).join('\n');

const varsJsonAttr = JSON.stringify(VARIABLES).replace(/'/g, '&#39;');

const indexHtml = `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Black Fire-Day 2026 tại CellphoneS — Deal chồng Deal 50%++</title>
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
    <style>
${fontsRootCss}
      * { box-sizing: border-box; margin: 0; padding: 0; }
      html, body { width: 100%; height: 100%; overflow: hidden; background: #0F0406; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: #0F0406; }
      .th-video { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: 1; }
      .scene-slot { position: absolute; inset: 0; width: 100%; height: 100%; z-index: 10; pointer-events: none; }
    </style>
  </head>
  <body>
    <div
      id="root"
      data-composition-id="main"
      data-width="1920"
      data-height="1080"
      data-fps="60"
      data-duration="365.483"
      data-composition-variables='${varsJsonAttr}'
    >
      <!-- Track 0: Master Original Voice (100% untouched) -->
      <audio id="master-voice" class="clip" src="assets/media/master-voice.wav" data-Common-Name="Giọng đọc gốc" data-start="0" data-duration="365.483" data-track-index="0" data-volume="1"></audio>

      <!-- Track 1: Intro & Outro Talking Head 60fps -->
      <video id="intro-th" class="clip th-video" src="assets/media/intro-talking-head.mp4" data-Common-Name="Intro Talking Head" playsinline muted data-has-audio="false" data-start="0" data-duration="53.42" data-track-index="1"></video>
      <video id="outro-th" class="clip th-video" src="assets/media/outro-talking-head.mp4" data-Common-Name="Outro Talking Head" playsinline muted data-has-audio="false" data-start="305.97" data-duration="59.513" data-media-start="0.12" data-track-index="1"></video>

      <!-- Track 2: 21 Sub-Composition Scenes -->
${sceneSlotTags}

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
console.log(`Generated index.html + ${scenes.length} scenes + ${VARIABLES.length} Studio variables + ${sfxEvents.length} SFX cues!`);

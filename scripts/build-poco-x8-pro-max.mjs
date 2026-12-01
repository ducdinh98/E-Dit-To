import { writeFileSync, mkdirSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';

const projDir = 'F:/App nha lam/motion-video-demo/videos/poco-x8-pro-max';
const compDir = join(projDir, 'compositions');
mkdirSync(compDir, { recursive: true });
for (const f of readdirSync(compDir)) {
  if (f.endsWith('.html')) unlinkSync(join(compDir, f));
}

const TOTAL_DUR = 685.36;

const VARIABLES = [
  { id: 'product_name', type: 'string', label: 'Tên sản phẩm', default: 'POCO X8 PRO MAX' },
  { id: 'price_new', type: 'string', label: 'Cảnh 2: Giá mới Black Fire-Day', default: 'HƠN 16 TRIỆU' },
  { id: 'price_bfd_voucher', type: 'string', label: 'Cảnh 3: Giá sau vòng quay BFD', default: '~14 TRIỆU' },
  { id: 'price_used', type: 'string', label: 'Cảnh 4: Giá máy cũ kích hoạt', default: '~11 TRIỆU+' },
  { id: 'ram_rom_poco', type: 'string', label: 'Cảnh 5: RAM & Bộ nhớ POCO', default: '12GB / 512GB' },
  { id: 'chip_name', type: 'string', label: 'Cảnh 6: Vi xử lý', default: 'DIMENSITY 9500s' },
  { id: 'antutu_score', type: 'string', label: 'Cảnh 6: Điểm AnTuTu', default: '~3 TRIỆU ĐIỂM' },
  { id: 'delta_fps', type: 'string', label: 'Cảnh 7: FPS Delta Force', default: '108 FPS TB' },
  { id: 'delta_temp', type: 'string', label: 'Cảnh 7: Nhiệt độ máy khi chơi', default: '37 – 38°C' },
  { id: 'hyperos_ver', type: 'string', label: 'Cảnh 8: Hệ điều hành & AI', default: 'HYPEROS 3 • HYPER AI' },
  { id: 'weight_val', type: 'string', label: 'Cảnh 10: Trọng lượng máy', default: '218 GRAM' },
  { id: 'screen_spec', type: 'string', label: 'Cảnh 11: Kích thước màn hình', default: '6.83 INCH' },
  { id: 'panel_spec', type: 'string', label: 'Cảnh 13: Tấm nền & Độ sáng', default: 'AMOLED 120HZ • 3.500 NITS' },
  { id: 'cam_spec', type: 'string', label: 'Cảnh 14: Cụm Camera sau', default: '50MP CHÍNH • 8MP RỘNG' },
  { id: 'battery_spec', type: 'string', label: 'Cảnh 16: Dung lượng Pin', default: '8.500 mAh' },
  { id: 'charge_spec', type: 'string', label: 'Cảnh 17: Công suất Sạc nhanh', default: '100W HYPERCHARGE' },
  { id: 'box_savings', type: 'string', label: 'Cảnh 18: Tiết kiệm phụ kiện hộp', default: 'TIẾT KIỆM 400–500K' },
  { id: 'verdict_title', type: 'string', label: 'Cảnh 20: Tổng kết cuối bài', default: 'XỨNG ĐÁNG 15–16 TRIỆU' },
  { id: 'bg_cream', type: 'color', label: 'Màu nền giấy kem', default: '#EFE9D9' },
  { id: 'accent_green', type: 'color', label: 'Màu nhấn Xanh đậm AA', default: '#136636' },
  { id: 'accent_pink', type: 'color', label: 'Màu nhấn Hồng', default: '#F06CA8' },
  { id: 'accent_orange', type: 'color', label: 'Màu bóng cứng Cam', default: '#E85A1F' },
  { id: 'accent_yellow', type: 'color', label: 'Màu nhấn Vàng', default: '#F5C518' },
];

const SVG_CHECK_SM = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;vertical-align:-3px;"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_CHECK_LG = `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><polyline points="20 6 9 17 4 12"/></svg>`;
const SVG_BOLT = `<svg width="18" height="18" viewBox="0 0 24 24" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.2" stroke-linejoin="round" style="flex-shrink:0;"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`;

const COMMON_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  #root {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    font-family: "Be Vietnam Pro", sans-serif;
    color: #0F0F0F;
    background: transparent;
  }
  .ground-cream {
    position: absolute;
    inset: 0;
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
    background: var(--accent_green, #136636);
    background-image:
      linear-gradient(to right, rgba(239, 233, 217, 0.07) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239, 233, 217, 0.07) 1px, transparent 1px);
    background-size: 64px 64px;
    z-index: 0;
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
    width: 410px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .rail-right {
    position: absolute;
    top: 64px;
    right: 48px;
    width: 410px;
    display: flex;
    flex-direction: column;
    gap: 16px;
  }
  .cm-card {
    background: #FFFFFF;
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 16px;
    box-shadow: 6px 6px 0 #0F0F0F;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-cream {
    background: var(--bg_cream, #EFE9D9);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 16px;
    box-shadow: 6px 6px 0 #0F0F0F;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-yellow {
    background: var(--accent_yellow, #F5C518);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 16px;
    box-shadow: 6px 6px 0 #0F0F0F;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-pink {
    background: var(--accent_pink, #F06CA8);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 16px;
    box-shadow: 6px 6px 0 #0F0F0F;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-card-green {
    background: var(--accent_green, #136636);
    color: #EFE9D9;
    border: 4px solid #0F0F0F;
    border-radius: 16px;
    box-shadow: 6px 6px 0 #0F0F0F;
    padding: 18px 22px;
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .cm-featured {
    border: 5px solid #0F0F0F;
    border-radius: 20px;
    box-shadow: 10px 10px 0 var(--accent_orange, #E85A1F), 10px 10px 0 3px #0F0F0F;
  }
  .cm-kicker {
    display: inline-block;
    align-self: flex-start;
    background: #0F0F0F;
    color: #EFE9D9;
    font-family: "JetBrains Mono", monospace;
    font-size: 16px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    padding: 6px 14px;
    border-radius: 12px;
  }
  .cm-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    align-self: flex-start;
    background: var(--accent_yellow, #F5C518);
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 999px;
    box-shadow: 5px 5px 0 #0F0F0F;
    font-family: "JetBrains Mono", monospace;
    font-size: 17px;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    padding: 8px 18px;
  }
  .cm-pill-dark {
    background: #0F0F0F;
    color: #EFE9D9;
  }
  .cm-pill-green {
    background: #136636;
    color: #EFE9D9;
  }
  .cm-pill-pink {
    background: #F06CA8;
    color: #0F0F0F;
  }
  .cm-mono {
    font-family: "JetBrains Mono", monospace;
    font-size: 15px;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .cm-head {
    font-family: "Be Vietnam Pro", sans-serif;
    font-weight: 900;
    text-transform: uppercase;
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
  .cm-sub {
    font-family: "Be Vietnam Pro", sans-serif;
    font-weight: 700;
    font-size: 20px;
    line-height: 1.32;
  }
  .cm-orange-text {
    color: #B83B0B;
  }
  .cm-meter-track {
    width: 100%;
    height: 32px;
    background: #E3DCC8;
    border: 4px solid #0F0F0F;
    border-radius: 12px;
    overflow: hidden;
  }
  .cm-meter-fill {
    width: 100%;
    height: 100%;
    background: #136636;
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
      <link rel="stylesheet" href="../assets/fonts/fonts-subcomp.css" />
      <style>
${COMMON_CSS}
${extraCss}
      </style>
      <div id="root" data-composition-id="${id}" data-width="1920" data-height="1080">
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

// Helper for deterministic pop-in / pop-out without CSS transform conflicts or t=0 flash
function animPopIn(sel, at, x = 0, y = 26, scale = 0.92, rot = 0) {
  return `
        gsap.set("${sel}", { autoAlpha: 0, x: ${x}, y: ${y}, scale: ${scale}, rotation: ${rot} });
        tl.to("${sel}", { autoAlpha: 1, x: 0, y: 0, scale: 1, rotation: ${rot}, duration: 0.44, ease: "back.out(1.5)" }, ${at});`;
}
function animPopOut(sel, at, y = -18) {
  return `
        tl.to("${sel}", { autoAlpha: 0, y: ${y}, scale: 0.95, duration: 0.28, ease: "power2.in" }, ${at});`;
}

const scenes = [
  // 01: 00:08.0 -> 00:15.5 (dur 7.5s) — B-Roll Beauty + Overlay 2 cánh
  {
    id: 'scene-01',
    start: 8.0,
    dur: 7.5,
    label: '01: POCO X8 Pro Max — Điểm mạnh cốt lõi',
    html: wrapScene('scene-01', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s1_k1" class="cm-kicker">MÁY CHÍNH HÃNG 2026</div>
          <div id="s1_c1" class="cm-card-yellow cm-featured">
            <div class="cm-mono">TẦM GIÁ 15 – 16 TRIỆU</div>
            <div class="cm-head" style="font-size:38px;" data-var-text="product_name">POCO X8 PRO MAX</div>
          </div>
        </div>
        <div class="rail-right">
          <div id="s1_c2" class="cm-card-cream">
            <div class="cm-mono cm-orange-text">CHỌN LỌC THỰC DỤNG</div>
            <div class="cm-head" style="font-size:28px;">HIỆU NĂNG • PIN TRÂU</div>
            <div class="cm-sub">Thiết kế đẹp · Sạc nhanh 100W</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s1_k1', 0.2, -24, 0) +
      animPopIn('#s1_c1', 0.45, -32, 16) +
      animPopIn('#s1_c2', 1.6, 32, 16) +
      animPopOut('#s1_k1', 6.8) +
      animPopOut('#s1_c1', 6.85) +
      animPopOut('#s1_c2', 6.9)
    ),
  },

  // 02: 00:24.0 -> 00:50.2 (dur 26.2s) — Review tháng 3 -> Black Fire-Day ~16tr+
  {
    id: 'scene-02',
    start: 24.0,
    dur: 26.2,
    label: '02: Review tháng 3 & Giá Black Fire-Day 16tr+',
    html: wrapScene('scene-02', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s2_c1" class="cm-card-pink cm-featured">
            <div class="cm-mono">NHẮC LẠI VIDEO THÁNG 3/2026</div>
            <div class="cm-head" style="font-size:30px;">HIỆU NĂNG ĐƯỢC ĐÁNH GIÁ RẤT CAO</div>
          </div>
          <div id="s2_c2" class="cm-card-yellow cm-featured" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono">GIÁ BLACK FIRE-DAY CELLPHONES</div>
            <div class="cm-head" style="font-size:38px;" data-var-text="price_new">HƠN 16 TRIỆU</div>
            <div class="cm-sub">Dễ chịu hơn nhiều so với lúc mới ra mắt</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s2_c1', 1.2, 32, 10) +
      animPopOut('#s2_c1', 11.4) +
      animPopIn('#s2_c2', 16.5, 32, 16) +
      animPopOut('#s2_c2', 25.5)
    ),
  },

  // 03: 00:59.7 -> 01:25.1 (dur 25.4s) — Black Fire-Day: Thẻ tính giá bên cạnh Vòng quay + Pill 5.000 suất
  {
    id: 'scene-03',
    start: 59.7,
    dur: 25.4,
    label: '03: Black Fire-Day — Vòng quay giảm 2tr & 5.000 suất',
    html: wrapScene('scene-03', `
      .bfd-right { position: absolute; right: 72px; top: 180px; width: 640px; display: flex; flex-direction: column; gap: 18px; }
      .bfd-pills { position: absolute; right: 56px; top: 56px; display: flex; flex-direction: column; align-items: flex-end; gap: 12px; }
    `, `
      <div class="cm-stage">
        <div class="bfd-right">
          <div id="s3_k" class="cm-kicker" style="background:#F5C518; color:#0F0F0F; border:4px solid #0F0F0F;">VÒNG QUAY MAY MẮN</div>
          <div id="s3_calc" class="cm-card-cream cm-featured" style="padding:28px 30px;">
            <div class="cm-mono cm-orange-text">GIÁ HƠN 16 TRIỆU − VOUCHER 2 TRIỆU</div>
            <div class="cm-head" style="font-size:58px;" data-var-text="price_bfd_voucher">~14 TRIỆU</div>
            <div class="cm-sub">Mức giảm quá ngon cho máy chính hãng</div>
          </div>
        </div>
        <div class="bfd-pills">
          <div id="s3_p1" class="cm-pill">5.000 SUẤT GIỚI HẠN</div>
          <div id="s3_p2" class="cm-pill cm-pill-green">LINK DƯỚI MÔ TẢ & GHIM BÌNH LUẬN</div>
        </div>
      </div>`,
      animPopIn('#s3_k', 0.15, 28, 0) +
      animPopIn('#s3_calc', 0.35, 36, 12) +
      animPopOut('#s3_k', 3.7) +
      animPopOut('#s3_calc', 3.75) +
      animPopIn('#s3_p1', 18.8, 30, 0) +
      animPopIn('#s3_p2', 20.6, 30, 12) +
      animPopOut('#s3_p1', 24.8) +
      animPopOut('#s3_p2', 24.85)
    ),
  },

  // 04: 01:25.1 -> 02:02.5 (dur 37.4s) — Hàng cũ đã kích hoạt ~11 triệu+
  {
    id: 'scene-04',
    start: 85.1,
    dur: 37.4,
    label: '04: Tham khảo Hàng cũ kích hoạt ~11 triệu+',
    html: wrapScene('scene-04', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s4_c1" class="cm-card-cream">
            <div class="cm-mono cm-orange-text">MÁY CŨ CELLPHONES</div>
            <div class="cm-head" style="font-size:30px;">HÀNG ĐÃ KÍCH HOẠT</div>
            <div class="cm-sub">Ngoại hình đẹp · Bảo hành 6 tháng</div>
          </div>
        </div>
        <div class="rail-right">
          <div id="s4_c2" class="cm-card-green cm-featured">
            <div class="cm-mono">GIÁ THAM KHẢO MÁY CŨ</div>
            <div class="cm-head" style="font-size:40px;" data-var-text="price_used">~11 TRIỆU+</div>
            <div class="cm-sub">Tiết kiệm ~5 triệu so với máy mới</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s4_c1', 6.5, -32, 16) +
      animPopIn('#s4_c2', 16.5, 32, 16) +
      animPopOut('#s4_c1', 36.5) +
      animPopOut('#s4_c2', 36.6)
    ),
  },

  // 05: 02:13.0 -> 02:37.6 (dur 24.6s) — FULL MOTION #1: balance-scale-vs (8/128GB vs 12/512GB)
  {
    id: 'scene-05',
    start: 133.0,
    dur: 24.6,
    label: '05: Full Motion #1 — Bàn cân 8/128GB vs 12/512GB',
    html: wrapScene('scene-05', `
      .fm-wrap { position: absolute; inset: 72px 96px; display: flex; flex-direction: column; justify-content: space-between; }
      .fm-top { display: flex; justify-content: space-between; align-items: center; }
      .scale-stage { position: relative; flex: 1; display: flex; align-items: center; justify-content: center; }
      .cards-row { position: absolute; inset: 40px 0 0 0; display: grid; grid-template-columns: 1fr 220px 1fr; align-items: center; gap: 24px; }
    `, `
      <div class="ground-cream"></div>
      <div class="cm-stage">
        <div class="fm-wrap">
          <div class="fm-top">
            <div>
              <div id="s5_k" class="cm-kicker" style="margin-bottom:10px;">CUỐI NĂM 2026 · TẦM GIÁ 15–16 TRIỆU</div>
              <div id="s5_h" class="cm-head" style="font-size:52px;">CẤU HÌNH BỘ NHỚ ĐỐI ĐẦU</div>
            </div>
            <div id="s5_pill" class="cm-pill cm-pill-green">DƯ GIẢ 2–3 NĂM ${SVG_CHECK_SM}</div>
          </div>
          <div class="scale-stage">
            <svg width="1680" height="540" viewBox="0 0 1680 540" style="position:absolute; inset:0; width:100%; height:100%;">
              <!-- Fulcrum base -->
              <polygon points="840,350 770,510 910,510" fill="#0F0F0F"/>
              <rect x="700" y="502" width="280" height="22" rx="10" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
              <circle cx="840" cy="350" r="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
              <!-- Tilting beam -->
              <g id="s5_beam">
                <rect x="260" y="338" width="1160" height="22" rx="11" fill="#0F0F0F"/>
                <line x1="330" y1="348" x2="330" y2="180" stroke="#0F0F0F" stroke-width="6" stroke-dasharray="10 8"/>
                <line x1="1350" y1="348" x2="1350" y2="180" stroke="#0F0F0F" stroke-width="6" stroke-dasharray="10 8"/>
              </g>
            </svg>
            <div class="cards-row">
              <div id="s5_left" class="cm-card-pink" style="padding:32px 34px; margin-bottom:160px;">
                <div class="cm-mono">ĐỐI THỦ RA MẮT CUỐI 2026</div>
                <div class="cm-head" style="font-size:58px;">8GB / 128GB</div>
                <div class="cm-sub" style="margin-top:8px;">Bị cắt giảm mạnh · Khó yên tâm lưu trữ dài lâu</div>
              </div>
              <div></div>
              <div id="s5_right" class="cm-card-green cm-featured" style="padding:36px 38px; margin-bottom:160px;">
                <div class="cm-mono" style="color:#F5C518;">POCO X8 PRO MAX</div>
                <div class="cm-head" style="font-size:62px;" data-var-text="ram_rom_poco">12GB / 512GB</div>
                <div class="cm-sub" style="margin-top:8px;">Quay video, tải game thoải mái 2–3 năm</div>
              </div>
            </div>
          </div>
        </div>
      </div>`,
      animPopIn('#s5_k', 0.2, 0, -20) +
      animPopIn('#s5_h', 0.45, 0, -16) +
      animPopIn('#s5_left', 5.8, -40, 20) +
      animPopIn('#s5_right', 15.2, 40, 20) + `
      gsap.set("#s5_beam", { svgOrigin: "840 350", rotation: 0 });
      tl.to("#s5_beam", { rotation: 8.5, duration: 0.9, ease: "back.out(1.4)" }, 15.8);
      tl.to("#s5_left", { y: -74, duration: 0.9, ease: "back.out(1.4)" }, 15.8);
      tl.to("#s5_right", { y: 66, duration: 0.9, ease: "back.out(1.4)" }, 15.8);` +
      animPopIn('#s5_pill', 19.6, 20, -20, 1.12, -3)
    ),
  },

  // 06: 02:37.6 -> 03:33.1 (dur 55.5s) — Dùng 2-3 năm -> Dimensity 9500s -> AnTuTu ~3M -> Max Setting
  {
    id: 'scene-06',
    start: 157.6,
    dur: 55.5,
    label: '06: Chip Dimensity 9500s, AnTuTu ~3 triệu & Max Setting',
    html: wrapScene('scene-06', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s6_dur" class="cm-card-yellow">
            <div class="cm-mono">LƯU TRỮ & ĐA NHIỆM</div>
            <div class="cm-head" style="font-size:32px;">DÙNG MƯỢT 2–3 NĂM</div>
          </div>
          <div id="s6_chip" class="cm-card-cream" style="position:absolute; top:0; left:0; width:100%;">
            <div class="cm-mono cm-orange-text">VI XỬ LÝ TIẾN TRÌNH 3NM</div>
            <div class="cm-head" style="font-size:36px;" data-var-text="chip_name">DIMENSITY 9500s</div>
            <div class="cm-sub">Cực khỏe trong phân khúc</div>
          </div>
          <div id="s6_antutu" class="cm-card-yellow cm-featured" style="position:absolute; top:164px; left:0; width:100%;">
            <div class="cm-mono">ĐIỂM HIỆU NĂNG ANTUTU</div>
            <div class="cm-head" style="font-size:36px;" data-var-text="antutu_score">~3 TRIỆU ĐIỂM</div>
            <div class="cm-sub">Thực tế đo 2.83M – 2.95M</div>
          </div>
        </div>
        <div class="rail-right">
          <div id="s6_game" class="cm-pill cm-pill-green">MAX SETTING • MỌI TỰA GAME</div>
        </div>
      </div>`,
      animPopIn('#s6_dur', 0.4, -30, 16) +
      animPopOut('#s6_dur', 10.2) +
      animPopIn('#s6_chip', 20.0, -32, 16) +
      animPopIn('#s6_antutu', 26.5, -32, 20) +
      animPopOut('#s6_chip', 40.5) +
      animPopOut('#s6_antutu', 40.6) +
      animPopIn('#s6_game', 43.0, 30, 0) +
      animPopOut('#s6_game', 54.8)
    ),
  },

  // 07: 03:33.1 -> 04:05.0 (dur 31.9s) — Live Demo Delta Force (108 FPS TB, 37-38°C)
  {
    id: 'scene-07',
    start: 213.1,
    dur: 31.9,
    label: '07: Live Demo Delta Force — 108 FPS & 37–38°C',
    html: wrapScene('scene-07', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s7_k" class="cm-kicker">TEST GAME DELTA FORCE</div>
          <div id="s7_fps" class="cm-card-yellow cm-featured">
            <div class="cm-mono">THIẾT LẬP 120 FPS CAO NHẤT</div>
            <div class="cm-head" style="font-size:40px;" data-var-text="delta_fps">108 FPS TB</div>
            <div class="cm-sub">Biểu đồ giữ nhịp rất đều</div>
          </div>
          <div id="s7_temp" class="cm-card-green">
            <div class="cm-mono">NHIỆT ĐỘ TỐI ĐA KHI CHƠI</div>
            <div class="cm-head" style="font-size:36px;" data-var-text="delta_temp">37 – 38°C</div>
            <div class="cm-sub">Mát mẻ · Không bị quá nhiệt</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s7_k', 0.8, 28, 0) +
      animPopIn('#s7_fps', 4.5, 32, 16) +
      animPopIn('#s7_temp', 23.5, 32, 16) +
      animPopOut('#s7_k', 31.2) +
      animPopOut('#s7_fps', 31.25) +
      animPopOut('#s7_temp', 31.3)
    ),
  },

  // 08: 04:13.0 -> 04:43.0 (dur 30.0s) — Live Demo HyperOS 3, HyperAI, 3 bản Android
  {
    id: 'scene-08',
    start: 253.0,
    dur: 30.0,
    label: '08: HyperOS 3, HyperAI & Cập nhật 3 bản Android',
    html: wrapScene('scene-08', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s8_os" class="cm-card-cream">
            <div class="cm-mono cm-orange-text">PHẦN MỀM MỚI SẴN CÓ</div>
            <div class="cm-head" style="font-size:30px;" data-var-text="hyperos_ver">HYPEROS 3 • HYPER AI</div>
          </div>
          <div id="s8_up" class="cm-card-yellow cm-featured">
            <div class="cm-mono">CAM KẾT TỪ XIAOMI</div>
            <div class="cm-head" style="font-size:32px;">3 BẢN ANDROID LỚN</div>
            <div class="cm-sub">Khai thác trọn vòng đời ~3 năm</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s8_os', 1.2, 30, 16) +
      animPopIn('#s8_up', 18.2, 32, 16) +
      animPopOut('#s8_os', 29.2) +
      animPopOut('#s8_up', 29.3)
    ),
  },

  // 09: 04:48.0 -> 05:18.1 (dur 30.1s) — Thiết kế tối giản -> 3 màu Đen / Xanh / Trắng
  {
    id: 'scene-09',
    start: 288.0,
    dur: 30.1,
    label: '09: Thiết kế tối giản & 3 phiên bản màu sắc',
    html: wrapScene('scene-09', `
      .colors-row { position: absolute; top: 58px; left: 56px; display: flex; gap: 14px; }
      .dot { width: 16px; height: 16px; border-radius: 50%; border: 2.5px solid #0F0F0F; display: inline-block; }
    `, `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s9_des" class="cm-card-yellow cm-featured">
            <div class="cm-mono">NGOẠI HÌNH THỰC DỤNG</div>
            <div class="cm-head" style="font-size:32px;">THIẾT KẾ TỐI GIẢN</div>
            <div class="cm-sub">Mặt lưng gọn · Không rườm rà</div>
          </div>
        </div>
        <div class="colors-row">
          <div id="s9_c1" class="cm-pill cm-pill-dark"><span class="dot" style="background:#1A1A1A; border-color:#EFE9D9;"></span> ĐEN</div>
          <div id="s9_c2" class="cm-pill" style="background:#B7E4CE;"><span class="dot" style="background:#74B699;"></span> XANH</div>
          <div id="s9_c3" class="cm-pill" style="background:#FFFFFF;"><span class="dot" style="background:#F3F3F3;"></span> TRẮNG</div>
        </div>
      </div>`,
      animPopIn('#s9_des', 1.2, -30, 16) +
      animPopOut('#s9_des', 17.8) +
      animPopIn('#s9_c1', 18.6, 0, -24) +
      animPopIn('#s9_c2', 22.8, 0, -24) +
      animPopIn('#s9_c3', 24.4, 0, -24) +
      animPopOut('#s9_c1', 29.5) +
      animPopOut('#s9_c2', 29.55) +
      animPopOut('#s9_c3', 29.6)
    ),
  },

  // 10: 05:31.0 -> 06:26.0 (dur 55.0s) — Khung kim loại, Nút nguồn đỏ, Cam mỏng, 218g, 2 Loa, Hồng ngoại
  {
    id: 'scene-10',
    start: 331.0,
    dur: 55.0,
    label: '10: Chi tiết thân máy — Khung kim loại, 218g, 2 Loa & IR',
    html: wrapScene('scene-10', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s10_frame" class="cm-card-cream">
            <div class="cm-mono cm-orange-text">HOÀN THIỆN CỨNG CÁP</div>
            <div class="cm-head" style="font-size:30px;">KHUNG VIỀN KIM LOẠI</div>
          </div>
          <div id="s10_btn" class="cm-card-pink cm-featured" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono">ĐIỂM NHẤN THỊ GIÁC</div>
            <div class="cm-head" style="font-size:30px;">NÚT NGUỒN VIỀN ĐỎ</div>
          </div>
          <div id="s10_cam" class="cm-card-cream" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono cm-orange-text">GỌN NHẸ MẶT LƯNG</div>
            <div class="cm-head" style="font-size:30px;">CỤM CAMERA MỎNG</div>
          </div>
          <div id="s10_wt" class="cm-card-yellow cm-featured" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono">TRỌNG LƯỢNG CÂN ĐỐI</div>
            <div class="cm-head" style="font-size:40px;" data-var-text="weight_val">218 GRAM</div>
            <div class="cm-sub">Cầm 1 tay vẫn thoải mái</div>
          </div>
          <div id="s10_spk" class="cm-card-green" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono">HỆ THỐNG ÂM THANH</div>
            <div class="cm-head" style="font-size:32px;">2 LOA KÉP TRÊN DƯỚI</div>
            <div class="cm-sub">Âm lượng rất lớn</div>
          </div>
          <div id="s10_ir" class="cm-card-cream" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono cm-orange-text">TIỆN ÍCH QUEN THUỘC</div>
            <div class="cm-head" style="font-size:30px;">CỔNG HỒNG NGOẠI IR</div>
            <div class="cm-sub">Điều khiển TV, máy lạnh</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s10_frame', 0.3, 30, 14) + animPopOut('#s10_frame', 3.7) +
      animPopIn('#s10_btn', 4.3, 30, 14) + animPopOut('#s10_btn', 10.6) +
      animPopIn('#s10_cam', 11.2, 30, 14) + animPopOut('#s10_cam', 20.0) +
      animPopIn('#s10_wt', 26.2, 30, 14) + animPopOut('#s10_wt', 30.2) +
      animPopIn('#s10_spk', 31.2, 30, 14) + animPopOut('#s10_spk', 42.8) +
      animPopIn('#s10_ir', 43.8, 30, 14) + animPopOut('#s10_ir', 53.5)
    ),
  },

  // 11: 06:28.0 -> 06:45.0 (dur 17.0s) — Màn hình 6.83 inch
  {
    id: 'scene-11',
    start: 388.0,
    dur: 17.0,
    label: '11: Màn hình lớn 6.83 inch',
    html: wrapScene('scene-11', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s11_scr" class="cm-card-yellow cm-featured">
            <div class="cm-mono">KÍCH THƯỚC HIỂN THỊ</div>
            <div class="cm-head" style="font-size:44px;" data-var-text="screen_spec">6.83 INCH</div>
            <div class="cm-sub">Rộng rãi hơn hẳn máy 6.1–6.3"</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s11_scr', 1.8, -30, 16) +
      animPopOut('#s11_scr', 16.3)
    ),
  },

  // 12: 06:45.0 -> 06:58.5 (dur 13.5s) — FULL MOTION #2: split-wipe-loupe (Viền đều vs Cằm dày)
  {
    id: 'scene-12',
    start: 405.0,
    dur: 13.5,
    label: '12: Full Motion #2 — Thanh gạt Viền đều 4 cạnh vs Cằm dày',
    html: wrapScene('scene-12', `
      .fm-wrap { position: absolute; inset: 72px 96px; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; }
      .fm-cols { flex: 1; display: grid; grid-template-columns: 1fr 1fr; gap: 36px; align-items: stretch; }
      .phone-box { border: 5px solid #0F0F0F; border-radius: 22px; padding: 30px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px; position: relative; }
    `, `
      <div class="ground-cream"></div>
      <div class="cm-stage">
        <div class="fm-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div id="s12_k" class="cm-kicker" style="margin-bottom:10px;">SO SÁNH TRONG TẦM GIÁ 15–16 TRIỆU</div>
              <div id="s12_h" class="cm-head" style="font-size:50px;">VIỀN MÀN HÌNH CÂN ĐỐI 4 CẠNH</div>
            </div>
            <div id="s12_loupe" class="cm-pill cm-pill-green">KHÔNG BỊ DÀY CẰM ${SVG_CHECK_SM}</div>
          </div>
          <div class="fm-cols" style="position:relative;">
            <div id="s12_poco" class="phone-box cm-featured" style="background:#136636; color:#EFE9D9;">
              <svg width="210" height="360" viewBox="0 0 210 360">
                <rect x="10" y="10" width="190" height="340" rx="28" fill="#0F0F0F" stroke="#EFE9D9" stroke-width="5"/>
                <rect x="20" y="20" width="170" height="320" rx="20" fill="#1F8A4C"/>
                <circle cx="105" cy="34" r="5" fill="#0F0F0F"/>
                <!-- Equal bezel arrows -->
                <rect x="20" y="328" width="170" height="12" rx="4" fill="#F5C518"/>
              </svg>
              <div class="cm-head" style="font-size:32px;">POCO X8 PRO MAX</div>
              <div class="cm-sub">4 cạnh viền đều · Thuận mắt khi nhìn</div>
            </div>
            <div id="s12_rival" class="phone-box" style="background:#F06CA8; color:#0F0F0F; box-shadow:8px 8px 0 #0F0F0F;">
              <svg width="210" height="360" viewBox="0 0 210 360">
                <rect x="10" y="10" width="190" height="340" rx="28" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="5"/>
                <rect x="20" y="20" width="170" height="288" rx="18" fill="#EFE9D9"/>
                <circle cx="105" cy="34" r="5" fill="#0F0F0F"/>
                <!-- Thick bottom chin -->
                <rect x="20" y="308" width="170" height="32" rx="6" fill="#E85A1F"/>
              </svg>
              <div class="cm-head" style="font-size:32px;">GALAXY FE / RENO</div>
              <div class="cm-sub">Phần cằm dưới dày lệch rõ rệt</div>
            </div>
            <!-- Animated wipe bar -->
            <div id="s12_wipe" style="position:absolute; top:0; bottom:0; left:50%; width:8px; background:#0F0F0F; border-radius:999px;"></div>
          </div>
        </div>
      </div>`,
      animPopIn('#s12_k', 0.2, 0, -18) +
      animPopIn('#s12_h', 0.4, 0, -16) +
      animPopIn('#s12_poco', 1.0, -40, 16) +
      animPopIn('#s12_rival', 4.5, 40, 16) + `
      gsap.set("#s12_wipe", { autoAlpha: 0, x: -420 });
      tl.to("#s12_wipe", { autoAlpha: 1, x: 420, duration: 1.6, ease: "power2.inOut" }, 6.8);
      tl.to("#s12_wipe", { x: 0, duration: 0.7, ease: "back.out(1.4)" }, 8.6);` +
      animPopIn('#s12_loupe', 9.2, 20, 0, 1.08, -2)
    ),
  },

  // 13: 07:07.2 -> 07:28.4 (dur 21.2s) — AMOLED 120Hz, HDR10+, 3.500 nits
  {
    id: 'scene-13',
    start: 427.2,
    dur: 21.2,
    label: '13: Màn hình AMOLED 120Hz · HDR10+ · 3.500 nits',
    html: wrapScene('scene-13', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s13_c1" class="cm-card-yellow cm-featured">
            <div class="cm-mono">CÔNG NGHỆ HIỂN THỊ</div>
            <div class="cm-head" style="font-size:34px;">AMOLED 120HZ</div>
            <div class="cm-sub">Hỗ trợ HDR10+</div>
          </div>
        </div>
        <div class="rail-right">
          <div id="s13_c2" class="cm-card-green">
            <div class="cm-mono">ĐỘ SÁNG TỐI ĐA</div>
            <div class="cm-head" style="font-size:38px;">3.500 NITS</div>
            <div class="cm-sub" data-var-text="panel_spec">AMOLED 120HZ • 3.500 NITS</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s13_c1', 6.0, -32, 16) +
      animPopIn('#s13_c2', 11.8, 32, 16) +
      animPopOut('#s13_c1', 20.4) +
      animPopOut('#s13_c2', 20.5)
    ),
  },

  // 14: 07:40.5 -> 07:49.5 (dur 9.0s) — Macro 2 Camera (50MP + 8MP, không Tele)
  {
    id: 'scene-14',
    start: 460.5,
    dur: 9.0,
    label: '14: Cụm 2 Camera 50MP + 8MP (Không có Tele)',
    html: wrapScene('scene-14', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s14_c1" class="cm-card-yellow">
            <div class="cm-mono">CỤM 2 CAMERA SAU</div>
            <div class="cm-head" style="font-size:30px;" data-var-text="cam_spec">50MP CHÍNH • 8MP RỘNG</div>
          </div>
          <div id="s14_c2" class="cm-pill cm-pill-pink">KHÔNG CÓ CAMERA TELE</div>
        </div>
      </div>`,
      animPopIn('#s14_c1', 0.4, 30, 14) +
      animPopIn('#s14_c2', 4.5, 30, 10) +
      animPopOut('#s14_c1', 8.4) +
      animPopOut('#s14_c2', 8.45)
    ),
  },

  // 15: 08:48.5 -> 09:04.1 (dur 15.6s) — FULL MOTION #3: card-sorter-meter (Bài toán đánh đổi)
  {
    id: 'scene-15',
    start: 528.5,
    dur: 15.6,
    label: '15: Full Motion #3 — Bài toán đánh đổi giá trị',
    html: wrapScene('scene-15', `
      .fm-wrap { position: absolute; inset: 72px 96px; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; }
      .meter-list { display: flex; flex-direction: column; gap: 18px; flex: 1; justify-content: center; }
      .m-row { display: flex; flex-direction: column; gap: 8px; }
      .m-top { display: flex; justify-content: space-between; align-items: baseline; }
    `, `
      <div class="ground-cream"></div>
      <div class="cm-stage">
        <div class="fm-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div id="s15_k" class="cm-kicker" style="margin-bottom:10px;">BÀI TOÁN ĐÁNH ĐỔI Ở TẦM GIÁ 15–16 TRIỆU</div>
              <div id="s15_h" class="cm-head" style="font-size:50px;">ALL-IN HIỆU NĂNG, PIN & MÀN HÌNH</div>
            </div>
            <div id="s15_stamp" class="cm-pill cm-pill-green">ĐÁNH ĐỔI XỨNG ĐÁNG ${SVG_CHECK_SM}</div>
          </div>
          <div id="s15_card" class="cm-card-cream cm-featured" style="padding:40px 46px; flex:1; justify-content:center;">
            <div class="meter-list" style="gap:28px;">
              <div class="m-row" style="gap:10px;">
                <div class="m-top"><span class="cm-head" style="font-size:32px;">HIỆU NĂNG DIMENSITY 9500s</span><span class="cm-mono cm-orange-text" style="font-size:26px;">98%</span></div>
                <div class="cm-meter-track" style="height:40px;"><div id="s15_m1" class="cm-meter-fill" style="width:98%;"></div></div>
              </div>
              <div class="m-row" style="gap:10px;">
                <div class="m-top"><span class="cm-head" style="font-size:32px;">PIN 8.500 mAh + SẠC 100W</span><span class="cm-mono cm-orange-text" style="font-size:26px;">98%</span></div>
                <div class="cm-meter-track" style="height:40px;"><div id="s15_m2" class="cm-meter-fill" style="width:98%;"></div></div>
              </div>
              <div class="m-row" style="gap:10px;">
                <div class="m-top"><span class="cm-head" style="font-size:32px;">MÀN HÌNH 6.83" 1.5K 120HZ</span><span class="cm-mono cm-orange-text" style="font-size:26px;">94%</span></div>
                <div class="cm-meter-track" style="height:40px;"><div id="s15_m3" class="cm-meter-fill" style="width:94%;"></div></div>
              </div>
              <div class="m-row" style="gap:10px;">
                <div class="m-top"><span class="cm-head" style="font-size:32px;">CAMERA (CHỤP CƠ BẢN ĐỦ DÙNG)</span><span class="cm-mono cm-orange-text" style="font-size:26px;">60%</span></div>
                <div class="cm-meter-track" style="height:40px;"><div id="s15_m4" class="cm-meter-fill" style="width:60%; background:#E85A1F;"></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>`,
      animPopIn('#s15_k', 0.2, 0, -18) +
      animPopIn('#s15_h', 0.45, 0, -14) +
      animPopIn('#s15_card', 1.2, 0, 24) + `
      gsap.set(["#s15_m1","#s15_m2","#s15_m3","#s15_m4"], { transformOrigin: "left center", scaleX: 0 });
      tl.to("#s15_m1", { scaleX: 1, duration: 0.75, ease: "power3.out" }, 3.2);
      tl.to("#s15_m2", { scaleX: 1, duration: 0.75, ease: "power3.out" }, 4.2);
      tl.to("#s15_m3", { scaleX: 1, duration: 0.75, ease: "power3.out" }, 5.2);
      tl.to("#s15_m4", { scaleX: 1, duration: 0.75, ease: "power3.out" }, 8.0);` +
      animPopIn('#s15_stamp', 11.2, 20, 0, 1.15, -3)
    ),
  },

  // 16: 09:04.1 -> 09:44.0 (dur 39.9s) — Pin 8.500 mAh, 100W, 7-8h Hardcore, 1.5 ngày văn phòng
  {
    id: 'scene-16',
    start: 544.1,
    dur: 39.9,
    label: '16: Pin 8.500 mAh, 7–8h Hardcore & 1,5 ngày văn phòng',
    html: wrapScene('scene-16', '', `
      <div class="cm-stage">
        <div class="rail-left">
          <div id="s16_bat" class="cm-card-yellow cm-featured">
            <div class="cm-mono">DUNG LƯỢNG PIN KHỦNG</div>
            <div class="cm-head" style="font-size:40px;" data-var-text="battery_spec">8.500 mAh</div>
          </div>
          <div id="s16_chg" class="cm-card-cream">
            <div class="cm-mono cm-orange-text">CÔNG SUẤT SẠC</div>
            <div class="cm-head" style="font-size:32px;">SẠC NHANH 100W</div>
          </div>
        </div>
        <div class="rail-right">
          <div id="s16_hc" class="cm-card-pink">
            <div class="cm-mono">CÀY GAME & MXH LIÊN TỤC</div>
            <div class="cm-head" style="font-size:32px;">7 – 8 TIẾNG</div>
          </div>
          <div id="s16_of" class="cm-card-green" style="position:absolute; top:0; right:0; width:100%;">
            <div class="cm-mono">NHU CẦU DÂN VĂN PHÒNG</div>
            <div class="cm-head" style="font-size:34px;">TRỤ 1,5 NGÀY</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s16_bat', 2.8, -32, 16) +
      animPopIn('#s16_chg', 5.4, -32, 16) +
      animPopOut('#s16_bat', 14.0) +
      animPopOut('#s16_chg', 14.1) +
      animPopIn('#s16_hc', 16.5, 32, 16) +
      animPopOut('#s16_hc', 30.2) +
      animPopIn('#s16_of', 31.2, 32, 16) +
      animPopOut('#s16_of', 39.1)
    ),
  },

  // 17: 09:44.0 -> 09:57.7 (dur 13.7s) — FULL MOTION #4: physics-stress-test (Sạc 100W 45p & >1h)
  {
    id: 'scene-17',
    start: 584.0,
    dur: 13.7,
    label: '17: Full Motion #4 — Sạc nhanh 100W (45 phút & >1 tiếng)',
    html: wrapScene('scene-17', `
      .fm-wrap { position: absolute; inset: 72px 96px; display: flex; flex-direction: column; justify-content: space-between; gap: 22px; }
      .bat-grid { flex: 1; display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 36px; align-items: center; }
      .milestones { display: flex; flex-direction: column; gap: 22px; }
    `, `
      <div class="ground-cream"></div>
      <div class="cm-stage">
        <div class="fm-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div id="s17_k" class="cm-kicker" style="margin-bottom:10px;">THỬ NGHIỆM TỐC ĐỘ NẠP NĂNG LƯỢNG</div>
              <div id="s17_h" class="cm-head" style="font-size:50px;" data-var-text="charge_spec">100W HYPERCHARGE</div>
            </div>
            <div id="s17_badge" class="cm-pill cm-pill-green">QUÁ NHANH TRONG PHÂN KHÚC ${SVG_BOLT}</div>
          </div>
          <div class="bat-grid">
            <div id="s17_svgbox" class="cm-card-cream cm-featured" style="padding:36px; align-items:center; justify-content:center;">
              <svg width="780" height="360" viewBox="0 0 780 360">
                <!-- Battery outer shell -->
                <rect x="20" y="40" width="690" height="280" rx="28" fill="#E3DCC8" stroke="#0F0F0F" stroke-width="10"/>
                <rect x="710" y="120" width="44" height="120" rx="14" fill="#0F0F0F"/>
                <!-- Animated fill bar -->
                <clipPath id="batClip"><rect x="34" y="54" width="662" height="252" rx="18"/></clipPath>
                <g clip-path="url(#batClip)">
                  <rect id="s17_fill" x="34" y="54" width="662" height="252" fill="#136636"/>
                </g>
                <!-- Lightning bolt -->
                <polygon id="s17_bolt" points="385,74 322,190 375,190 348,286 438,162 380,162" fill="#F5C518" stroke="#0F0F0F" stroke-width="8" stroke-linejoin="round"/>
              </svg>
            </div>
            <div class="milestones">
              <div id="s17_m1" class="cm-card-yellow cm-featured" style="padding:28px 30px;">
                <div class="cm-mono">MỐC 1 · 45 PHÚT CẮM SẠC</div>
                <div class="cm-head" style="font-size:54px;">70 – 80% PIN</div>
                <div class="cm-sub">Đủ dùng thoải mái cả ngày</div>
              </div>
              <div id="s17_m2" class="cm-card-green" style="padding:28px 30px;">
                <div class="cm-mono">MỐC 2 · HƠN 1 TIẾNG ĐỒNG HỒ</div>
                <div class="cm-head" style="font-size:50px;">ĐẦY 100% PIN</div>
                <div class="cm-sub">Viên pin khủng 8.500 mAh</div>
              </div>
            </div>
          </div>
        </div>
      </div>`,
      animPopIn('#s17_k', 0.15, 0, -16) +
      animPopIn('#s17_h', 0.35, 0, -14) +
      animPopIn('#s17_svgbox', 0.6, -30, 16) + `
      gsap.set("#s17_fill", { transformOrigin: "left center", scaleX: 0.06 });
      gsap.set("#s17_bolt", { svgOrigin: "380 180", scale: 0.7, autoAlpha: 0 });
      tl.to("#s17_bolt", { scale: 1, autoAlpha: 1, duration: 0.45, ease: "back.out(1.8)" }, 1.2);
      tl.to("#s17_fill", { scaleX: 0.76, duration: 2.0, ease: "power2.out" }, 2.4);` +
      animPopIn('#s17_m1', 2.6, 36, 16) + `
      tl.to("#s17_fill", { scaleX: 1.0, duration: 1.6, ease: "power2.out" }, 7.6);` +
      animPopIn('#s17_m2', 7.4, 36, 16) +
      animPopIn('#s17_badge', 10.6, 20, 0, 1.08, -2)
    ),
  },

  // 18: 09:57.7 -> 10:22.8 (dur 25.1s) — Checklist Phụ kiện trong hộp
  {
    id: 'scene-18',
    start: 597.7,
    dur: 25.1,
    label: '18: Sẵn Ốp lưng + Củ sạc 100W + Cáp (Tiết kiệm 400–500k)',
    html: wrapScene('scene-18', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s18_k" class="cm-kicker">SẴN BÊN TRONG HỘP</div>
          <div id="s18_i1" class="cm-card-cream">
            <div class="cm-head" style="font-size:26px;display:flex;align-items:center;gap:10px;">${SVG_CHECK_LG}<span>ỐP LƯNG BẢO VỆ</span></div>
          </div>
          <div id="s18_i2" class="cm-card-cream">
            <div class="cm-head" style="font-size:26px;display:flex;align-items:center;gap:10px;">${SVG_CHECK_LG}<span>CỦ SẠC 100W + CÁP</span></div>
            <div class="cm-sub">Đạt chuẩn tốc độ sạc cao nhất</div>
          </div>
          <div id="s18_sav" class="cm-card-yellow cm-featured">
            <div class="cm-mono">KHÔNG CẦN MUA NGOÀI</div>
            <div class="cm-head" style="font-size:32px;" data-var-text="box_savings">TIẾT KIỆM 400–500K</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s18_k', 4.2, 28, 0) +
      animPopIn('#s18_i1', 5.4, 30, 12) +
      animPopIn('#s18_i2', 6.8, 30, 12) +
      animPopIn('#s18_sav', 15.8, 32, 16) +
      animPopOut('#s18_k', 24.3) +
      animPopOut('#s18_i1', 24.35) +
      animPopOut('#s18_i2', 24.4) +
      animPopOut('#s18_sav', 24.45)
    ),
  },

  // 19: 10:22.8 -> 10:37.5 (dur 14.7s) — Tổng kết Giá Mới 15-16tr / Cũ 11tr+ trước Recap Montage
  {
    id: 'scene-19',
    start: 622.8,
    dur: 14.7,
    label: '19: Chốt lại mức giá Black Fire-Day & Máy cũ',
    html: wrapScene('scene-19', '', `
      <div class="cm-stage">
        <div class="rail-right">
          <div id="s19_c1" class="cm-card-yellow cm-featured">
            <div class="cm-mono">DỊP BLACK FIRE-DAY</div>
            <div class="cm-head" style="font-size:34px;">MỚI 15 – 16 TRIỆU</div>
            <div class="cm-sub">Có thể rẻ hơn qua vòng quay</div>
          </div>
        </div>
      </div>`,
      animPopIn('#s19_c1', 1.2, 30, 14) +
      animPopOut('#s19_c1', 12.8)
    ),
  },

  // 20: 10:59.0 -> 11:12.0 (dur 13.0s) — FULL MOTION #5: Verdict Plate (Nền #136636)
  {
    id: 'scene-20',
    start: 659.0,
    dur: 13.0,
    label: '20: Full Motion #5 — Tổng kết Verdict POCO X8 Pro Max',
    html: wrapScene('scene-20', `
      .fm-wrap { position: absolute; inset: 72px 96px; display: flex; flex-direction: column; justify-content: space-between; gap: 28px; }
      .v-cols { flex: 1; display: grid; grid-template-columns: 1.25fr 0.75fr; gap: 32px; align-items: stretch; }
      .v-list { display: flex; flex-direction: column; gap: 22px; margin-top: 14px; }
      .v-item { display: flex; align-items: center; gap: 14px; font-weight: 900; font-size: 32px; line-height: 1.28; }
    `, `
      <div class="ground-green"></div>
      <div class="cm-stage">
        <div class="fm-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center;">
            <div>
              <div id="s20_k" class="cm-kicker" style="background:#F5C518; color:#0F0F0F; margin-bottom:10px;">TỔNG KẾT ĐÁNH GIÁ</div>
              <div id="s20_h" class="cm-head" style="font-size:54px; color:#EFE9D9;" data-var-text="verdict_title">XỨNG ĐÁNG 15–16 TRIỆU</div>
            </div>
            <div id="s20_tag" class="cm-pill">POCO X8 PRO MAX</div>
          </div>
          <div class="v-cols">
            <div id="s20_pro" class="cm-card-yellow cm-featured" style="padding:40px 44px; justify-content:center; gap:14px;">
              <div class="cm-kicker">ĐÁNG MUA CHO ĐẠI ĐA SỐ</div>
              <div class="v-list">
                <div class="v-item">${SVG_CHECK_LG}<span>Dimensity 9500s (~3 triệu AnTuTu)</span></div>
                <div class="v-item">${SVG_CHECK_LG}<span>RAM 12GB / 512GB dùng mượt 2–3 năm</span></div>
                <div class="v-item">${SVG_CHECK_LG}<span>Pin trâu 8.500 mAh · Sạc nhanh 100W</span></div>
                <div class="v-item">${SVG_CHECK_LG}<span>Màn 6.83" 1.5K AMOLED 120Hz · Viền đều</span></div>
              </div>
            </div>
            <div id="s20_con" class="cm-card-pink" style="padding:40px 38px; justify-content:center; gap:14px;">
              <div class="cm-kicker">LƯU Ý DUY NHẤT</div>
              <div class="cm-head" style="font-size:44px; margin:6px 0;">CAMERA ĐỦ DÙNG</div>
              <div class="cm-sub" style="font-size:26px; line-height:1.4;">Không phù hợp với người đặt nặng chụp Tele hay yêu cầu khắt khe về camera.</div>
            </div>
          </div>
        </div>
      </div>`,
      animPopIn('#s20_k', 0.15, 0, -18) +
      animPopIn('#s20_h', 0.35, 0, -16) +
      animPopIn('#s20_pro', 1.2, -36, 18) +
      animPopIn('#s20_tag', 2.4, 24, 0, 1.08, -2) +
      animPopIn('#s20_con', 8.2, 36, 18)
    ),
  },
];

// Write all 20 scene files
for (const sc of scenes) {
  writeFileSync(join(compDir, `${sc.id}.html`), sc.html, 'utf8');
}

// Build index.html
const varsAttr = JSON.stringify(VARIABLES).replace(/'/g, '&#39;');
const sceneSlots = scenes.map((sc, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `      <div id="${sc.id}" class="clip scene-slot" data-composition-id="${sc.id}" data-composition-src="compositions/${sc.id}.html" data-start="${sc.start}" data-duration="${sc.dur}" data-track-index="1" data-label="${sc.label}"></div>`;
}).join('\n');

const sfxTracks = scenes.map((sc, i) => {
  const num = String(i + 1).padStart(2, '0');
  return `      <audio id="sfx-${num}" src="assets/sfx-s${num}.wav" data-start="${sc.start}" data-duration="${sc.dur}" data-track-index="2" data-volume="0.35"></audio>`;
}).join('\n');

const indexHtml = `<!doctype html>
<html lang="vi" data-composition-variables='${varsAttr}'>
  <head>
    <meta charset="UTF-8" />
    <title>POCO X8 Pro Max — Đánh Giá & Phân Tích (Creative Mode)</title>
    <link rel="stylesheet" href="assets/fonts/fonts-root.css" />
    <script src="https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js"></script>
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
      #master-video {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        z-index: 1;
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
      <video
        id="master-video"
        class="clip"
        src="assets/source.mp4"
        playsinline
        data-has-audio="true"
        data-start="0"
        data-duration="${TOTAL_DUR}"
        data-track-index="0"
        data-volume="1"
      ></video>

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

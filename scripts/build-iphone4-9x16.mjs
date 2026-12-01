import fs from "node:fs";
import path from "node:path";

const WORKSPACE = "f:/App nha lam/motion-video-demo";
const PROJ = path.join(WORKSPACE, "videos/iphone-4-documentary-9x16");
const CACHE = "D:/cache/iphone-4-doc-9x16";

const tlData = JSON.parse(fs.readFileSync(path.join(CACHE, "timeline_9x16.json"), "utf8"));
const subsData = JSON.parse(fs.readFileSync(path.join(PROJ, "subtitles.json"), "utf8"));
const fontsRootCss = fs.readFileSync(path.join(PROJ, "assets/fonts/fonts-root.css"), "utf8");

const ROOT_FONTS_CSS = fontsRootCss.replace(/url\('\.\//g, "url('assets/fonts/");
const SCENE_FONTS_CSS = fontsRootCss.replace(/url\('\.\//g, "url('../assets/fonts/");

const TOTAL_DUR = Number(tlData.merged_dur.toFixed(2)); // 553.75
const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Scene visual config matching approved STORYBOARD_9x16.md
const SCENES = {
  "01": { mode: "cover", top: "600.000 ĐẶT TRƯỚC / 24H", bot: "ƯỚC TÍNH 90–100 TRIỆU MÁY", botTone: "orange", botT: 4.8 },
  "02": { mode: "cover", top: "06/2010 • ĐỊNH HÌNH SMARTPHONE", bot: "KHAI TỬ MÁY ẢNH DU LỊCH", botTone: "ink", botT: 5.2 },
  "03": { mode: "motion", name: "Quỹ đạo Radial 2×2 quanh iPhone 4" },
  "04": { mode: "contain", top: "THÂN MÁY MỎNG 9,3 MM", bot: "2 VỤ BÊ BỐI LỊCH SỬ", botTone: "orange", botT: 4.2 },
  "05": { mode: "cover", pos: "82% 50%", top: "TỔNG HỢP ĐA NGUỒN", bot: "GÓP Ý Ở BÌNH LUẬN", botTone: "green", botT: 6.8 },
  "06": { mode: "contain", top: "WWDC • 07/06/2010", bot: "GIỚI THIỆU iPHONE 4", botTone: "ink", botT: 3.2 },

  "07": { mode: "contain", top: "HTC EVO 4G • 4,3\" 1GHz", bot: "iPHONE 3GS VỎ NHỰA BÓNG", botTone: "orange", botT: 12.0 },
  "08": { mode: "motion", name: "Va chạm chéo: Bia Đức xé niêm TỐI MẬT" },
  "09": { mode: "motion", name: "Kính X-Ray bóc vỏ 3GS + Bản đồ & Facebook" },
  "10": { mode: "contain", top: "BÁN GIZMODO • $5.000", bot: "19/04/2010 • THÁO TUNG LÊN BÁO", botTone: "orange", botT: 6.4 },
  "11": { mode: "cover", vnFlag: true, top: "12/05/2010 • TÁO VIỆT • $4.000", bot: "KHÁM NHÀ BTV GIZMODO", botTone: "red", botT: 7.5 },
  "12": { mode: "contain", top: "SÂN KHẤU WWDC 2010", bot: "CHẶN TÔI NẾU THẤY RỒI", botTone: "pink", botT: 3.4 },
  "13": { mode: "contain", top: "WWDC • 07/06/2010", bot: "LỜI ĐÙA VỤ LỘ NGUYÊN MẪU", botTone: "ink", botT: 2.8 },

  "14": { mode: "cover", top: "KÍNH CỨNG + THÉP PHẲNG", bot: "9,3 MM • MỎNG NHẤT THẾ GIỚI", botTone: "green", botT: 10.5 },
  "15": { mode: "contain", top: "KHUNG THÉP = ĂNG-TEN", bot: "PIN 1.420 mAh • +40% ĐÀM THOẠI", botTone: "green", botT: 9.2 },
  "16": { mode: "cover", top: "RETINA 326 PPI • IPS 3,5\"", bot: "VIP PRO THỜI 2010", botTone: "gold", botT: 11.2 },
  "17": { mode: "motion", name: "Kính lúp Split-Wipe Retina vs Android" },
  "18": { mode: "cover", top: "APPLE A4 • TỰ THIẾT KẾ", bot: "512MB RAM → CHIP A & M", botTone: "green", botT: 5.4 },
  "19": { mode: "cover", top: "iOS 4 • ĐA NHIỆM ĐẦU TIÊN", bot: "GOM APP VÀO THƯ MỤC", botTone: "ink", botT: 3.1 },
  "20": { mode: "contain", top: "GYROSCOPE 3→6 TRỤC", bot: "INFINITY BLADE", botTone: "orange", botT: 2.3 },
  "21": { mode: "contain", top: "5MP BSI + FLASH LED", bot: "QUAY 720P & DỰNG iMOVIE", botTone: "ink", botT: 8.6 },
  "22": { mode: "cover", top: "ONE MORE THING: FACETIME", bot: "GỌI MIỄN PHÍ QUA WI-FI", botTone: "green", botT: 4.5 },
  "23": { mode: "contain", top: "FACETIME LIVE • WWDC 2010", bot: "STEVE JOBS ↔ JONY IVE", botTone: "green", botT: 3.2 },

  "24": { mode: "motion", name: "Bậc thang 3 cấp lên tay iPhone 4" },
  "25": { mode: "cover", top: "HÀNG DỰNG SIÊU LAG", bot: "THIẾT KẾ VẪN OAI", botTone: "orange", botT: 5.5 },
  "26": { mode: "cover", top: "MÁY ẢNH DU LỊCH 2010", bot: "CẮM CÁP CHÉP PC", botTone: "ink", botT: 10.2 },
  "27": { mode: "motion", name: "Biểu đồ đường chéo đẻ ra Instagram" },
  "28": { mode: "cover", top: "07/2010 • APP ẢNH VUÔNG 1:1", bot: "ẢNH ĐẦU TIÊN 16/07/2010", botTone: "pink", botT: 6.2 },
  "29": { mode: "motion", name: "Tờ cắt báo TechCrunch + dạ quang vàng" },
  "30": { mode: "cover", top: "BÙNG NỔ SELFIE TOÀN CẦU", bot: "NIGHT FISHING • PARK CHAN-WOOK", botTone: "ink", botT: 4.2 },
  "31": { mode: "cover", top: "TÀU CON THOI STS-135", bot: "2× iPHONE 4 TRÊN TRẠM ISS", botTone: "green", botT: 4.0 },

  "32": { mode: "cover", top: "BÊ BỐI ANTENNAGATE", bot: "BẢN TRẮNG TRỄ 10,5 THÁNG", botTone: "orange", botT: 7.4 },
  "33": { mode: "cover", signalBars: true, top: "24/06/2010 • TỤT SÓNG", bot: "DEATH GRIP — CÚ NẮM TỬ THẦN", botTone: "red", botT: 6.6 },
  "34": { mode: "contain", top: "\"ĐỪNG CẦM KIỂU ĐẤY NỮA\"", bot: "✕ KHÔNG KHUYÊN MUA", botTone: "red", botT: 5.8 },
  "35": { mode: "contain", top: "CONSUMER REPORTS • 07/2010", bot: "KHUYẾN CÁO NGỪNG MUA", botTone: "red", botT: 1.6 },
  "36": { mode: "contain", top: "16/07/2010 • HỌP BÁO KHẨN", bot: "0,55% GỌI APPLECARE", botTone: "orange", botT: 5.6 },
  "37": { mode: "contain", top: "HỌP BÁO KHẨN • 16/07/2010", bot: "LỜI TRẦN TÌNH CỦA STEVE JOBS", botTone: "ink", botT: 3.4 },
  "38": { mode: "cover", top: "PHÒNG LAB ĂNG-TEN $100M", bot: "FREE BUMPER • TỔNG ~$175M", botTone: "green", botT: 5.4 },

  "39": { mode: "contain", top: "600K / 24H • 1,7M / 3 NGÀY", bot: "ƯỚC TÍNH 90–100 TRIỆU MÁY", botTone: "green", botT: 11.2 },
  "40": { mode: "cover", top: "iOS 4 (2010): SKEUOMORPHISM", bot: "iOS 7.1.2 (2014): PHẲNG", botTone: "ink", botT: 6.8 },
  "41": { mode: "cover", top: "iPAD 2 • iPHONE 4S (2011)", bot: "KIỆT TÁC CUỐI CỦA STEVE JOBS", botTone: "gold", botT: 5.6 },
  "42": { mode: "cover", top: "2010 → 2020 (iPHONE 12)", bot: "CHẠM NGƯỠNG KINH ĐIỂN", botTone: "green", botT: 6.2 },
  "43": { mode: "motion", name: "Thảo luận bình luận (không outro)" },
};

const COMMON_SCENE_CSS = `
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0B0D10; font-family: 'Be Vietnam Pro', sans-serif; }
  #root {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #0B0D10;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18;
    -webkit-font-smoothing: antialiased;
  }
  .cm-canvas {
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm-canvas.cm-dark { background: #0B0D10; color: #EFE9D9; }
  .cm-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
    pointer-events: none;
  }
  .cm-corner {
    position: absolute;
    width: 36px;
    height: 36px;
    border-color: #0F0F0F;
    border-style: solid;
    pointer-events: none;
    z-index: 4;
  }
  .cm-corner.tl { top: 278px; left: 54px; border-width: 5px 0 0 5px; border-top-left-radius: 14px; }
  .cm-corner.tr { top: 278px; right: 54px; border-width: 5px 5px 0 0; border-top-right-radius: 14px; }
  .cm-corner.bl { top: 1298px; left: 54px; border-width: 0 0 5px 5px; border-bottom-left-radius: 14px; }
  .cm-corner.br { top: 1298px; right: 54px; border-width: 0 5px 5px 0; border-bottom-right-radius: 14px; }
  .v-full {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
    object-fit: cover;
    display: block;
    z-index: 1;
  }
  .v-top-grad {
    position: absolute;
    top: 0; left: 0; right: 0; height: 420px;
    background: linear-gradient(180deg, rgba(10,12,14,0.64) 0%, rgba(10,12,14,0) 100%);
    pointer-events: none;
    z-index: 2;
  }
  .v-bot-grad {
    position: absolute;
    bottom: 0; left: 0; right: 0; height: 820px;
    background: linear-gradient(0deg, rgba(10,12,14,0.76) 0%, rgba(10,12,14,0.30) 56%, rgba(10,12,14,0) 100%);
    pointer-events: none;
    z-index: 2;
  }
  .v-blur-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    filter: blur(28px) brightness(0.42);
    z-index: 1;
    pointer-events: none;
  }
  .v-blur-scrim {
    position: absolute;
    inset: 0;
    background: rgba(10, 12, 14, 0.25);
    pointer-events: none;
    z-index: 2;
  }
  .v-big-win {
    position: absolute;
    left: 28px;
    top: 405px;
    width: 1024px;
    height: 576px;
    border-radius: 26px;
    border: 6px solid #0F0F0F;
    box-shadow: 10px 10px 0 #E85A1F;
    overflow: hidden;
    background: #0B0D10;
    z-index: 3;
  }
  .v-big-win video {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }
  .pill {
    position: absolute;
    left: 112px;
    max-width: 750px;
    display: inline-flex;
    align-items: center;
    gap: 16px;
    font-size: 33px;
    font-weight: 800;
    line-height: 1.24;
    padding: 16px 30px;
    border-radius: 999px;
    border: 5px solid #0F0F0F;
    box-shadow: 7px 7px 0 #0F0F0F;
    background: #FFFFFF;
    color: #0F0F0F;
    z-index: 6;
  }
  .pill-cover-top { top: 295px; }
  .pill-cover-bot { top: 1125px; }
  .pill-contain-top { top: 292px; }
  .pill-contain-bot { top: 1025px; }
  .pill-orange { background: #E85A1F; color: #FFFFFF; }
  .pill-green { background: #136636; color: #FFFFFF; }
  .pill-red { background: #D92D20; color: #FFFFFF; }
  .pill-gold { background: #F5C518; color: #0F0F0F; }
  .pill-pink { background: #F06CA8; color: #0F0F0F; }
  .pill-ink { background: #0F0F0F; color: #FFFFFF; border-color: #FFFFFF; box-shadow: 7px 7px 0 #E85A1F; }
  .flag-ico { width: 52px; height: 34px; flex-shrink: 0; }
  .sig-ico { width: 64px; height: 40px; flex-shrink: 0; }
  .fm-stage {
    position: absolute;
    left: 60px;
    top: 285px;
    width: 960px;
    height: 1020px;
    z-index: 3;
    overflow: visible;
  }
  .fm-stage svg {
    width: 100%;
    height: 100%;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
`;

// 8 Distinct Full Motion SVG HTML + GSAP timelines (exact match with approved Storyboard 9x16, 100% offline/seek-safe)
function buildMotionScene(sid, dur) {
  if (sid === "03") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="-12 0 356 400">
            <circle id="m03-ring" cx="164" cy="212" r="118" fill="none" stroke="#0F0F0F" stroke-width="2" stroke-dasharray="5 5" opacity="0.35"/>
            <line id="m03-l1" x1="164" y1="212" x2="72" y2="112" stroke="#0F0F0F" stroke-width="2.5"/>
            <line id="m03-l2" x1="164" y1="212" x2="254" y2="112" stroke="#0F0F0F" stroke-width="2.5"/>
            <line id="m03-l3" x1="164" y1="212" x2="72" y2="314" stroke="#0F0F0F" stroke-width="2.5"/>
            <line id="m03-l4" x1="164" y1="212" x2="236" y2="314" stroke="#0F0F0F" stroke-width="2.5"/>
            <g transform="translate(28,74)"><g id="m03-n1">
              <rect x="0" y="0" width="96" height="68" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.5"/>
              <rect x="34" y="10" width="28" height="24" rx="5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2"/>
              <circle cx="48" cy="22" r="7" fill="#0F0F0F"/>
              <text x="48" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#0F0F0F">INSTAGRAM 1:1</text>
            </g></g>
            <g transform="translate(204,74)"><g id="m03-n2">
              <rect x="0" y="0" width="96" height="68" rx="12" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
              <polygon points="34,15 58,25 34,35" fill="#FFE24D" stroke="#0F0F0F" stroke-width="2"/>
              <path d="M62,19 Q62,16 65,16 L71,16 Q74,16 74,19 L74,31 Q74,34 71,34 L65,34 Q62,34 62,31 Z" fill="#FFE24D" stroke="#0F0F0F" stroke-width="1.5"/>
              <text x="48" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">FACETIME</text>
            </g></g>
            <g transform="translate(28,284)"><g id="m03-n3">
              <rect x="0" y="0" width="94" height="68" rx="12" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <circle cx="47" cy="23" r="10" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/>
              <circle cx="47" cy="23" r="4" fill="#FFFFFF"/>
              <text x="47" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F0F0F">SELFIE</text>
            </g></g>
            <g transform="translate(184,284)"><g id="m03-n4">
              <rect x="0" y="0" width="104" height="68" rx="12" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="2.5"/>
              <rect x="16" y="12" width="72" height="6" rx="2" fill="#FFFFFF"/>
              <rect x="16" y="21" width="72" height="7" rx="2" fill="#A0A8B0"/>
              <rect x="16" y="31" width="72" height="6" rx="2" fill="#FFFFFF"/>
              <text x="52" y="55" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFE24D">VIỀN PHẲNG 16N</text>
            </g></g>
            <g transform="translate(124,142)"><g id="m03-hub">
              <rect x="3" y="4" width="80" height="140" rx="14" fill="#E85A1F"/>
              <rect x="0" y="0" width="80" height="140" rx="14" fill="#181818" stroke="#0F0F0F" stroke-width="3"/>
              <rect x="6" y="18" width="68" height="98" rx="3" fill="#136636" stroke="#333" stroke-width="1.5"/>
              <circle cx="40" cy="128" r="7" fill="none" stroke="#999" stroke-width="1.8"/>
              <rect x="31" y="8" width="18" height="3" rx="1.5" fill="#777"/>
              <text x="40" y="64" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">iPHONE 4</text>
              <text x="40" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#FFE24D">2010</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m03-hub', 0.12, { scale: 0.78, opacity: 0 }, { scale: 1, opacity: 1 }, 0.45, 'back.out(1.5)');
      drawStroke('#m03-l1', 0.85, 0.35);
      popIn('#m03-n1', 1.05, { scale: 0.82, y: 12 }, { scale: 1, y: 0 }, 0.36);
      drawStroke('#m03-l2', 1.65, 0.35);
      popIn('#m03-n2', 1.85, { scale: 0.82, y: 12 }, { scale: 1, y: 0 }, 0.36);
      drawStroke('#m03-l3', 2.70, 0.35);
      popIn('#m03-n3', 2.90, { scale: 0.82, y: 12 }, { scale: 1, y: 0 }, 0.36);
      drawStroke('#m03-l4', 4.80, 0.42);
      popIn('#m03-n4', 5.05, { scale: 0.82, y: 12 }, { scale: 1, y: 0 }, 0.40);
      `
    };
  }
  if (sid === "08") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="0 0 360 400" data-layout-allow-overflow>
            <line id="m08-sp1" x1="210" y1="95" x2="292" y2="95" stroke="#E85A1F" stroke-width="3" stroke-linecap="round"/>
            <line id="m08-sp2" x1="224" y1="115" x2="285" y2="115" stroke="#E85A1F" stroke-width="2.5" stroke-linecap="round"/>
            <g transform="translate(52,162) rotate(-7)"><g id="m08-dossier">
              <rect x="6" y="6" width="192" height="160" rx="14" fill="#0F0F0F"/>
              <rect x="0" y="0" width="192" height="160" rx="14" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3"/>
              <rect x="16" y="18" width="96" height="22" rx="6" fill="#D92D20"/>
              <text x="64" y="33" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">TỐI MẬT</text>
              <text x="16" y="64" font-size="15" font-weight="800" fill="#0F0F0F">HỒ SƠ iPHONE 4</text>
              <rect x="16" y="76" width="150" height="8" rx="4" fill="#D8D2C0"/>
              <rect x="16" y="92" width="128" height="8" rx="4" fill="#D8D2C0"/>
              <circle cx="152" cy="126" r="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
              <path id="m08-crack" d="M142,110 L152,126 L146,144" fill="none" stroke="#FFFFFF" stroke-width="3"/>
            </g></g>
            <g transform="translate(196,68) rotate(16)"><g id="m08-beer">
              <rect x="0" y="18" width="66" height="86" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
              <path d="M66,34 C86,34 86,84 66,84" fill="none" stroke="#0F0F0F" stroke-width="6"/>
              <circle cx="16" cy="16" r="13" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <circle cx="34" cy="13" r="15" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <circle cx="52" cy="17" r="12" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="33" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#0F0F0F">BIA ĐỨC</text>
            </g></g>
            <g transform="translate(64,344)"><g id="m08-stamp">
              <rect x="0" y="0" width="212" height="36" rx="18" fill="#D92D20" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="106" y="23" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">LỘ TRƯỚC 2 THÁNG!</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m08-dossier', 0.14, { scale: 0.88, y: 18 }, { scale: 1, y: 0 }, 0.45);
      popIn('#m08-beer', 3.40, { x: 90, y: -50, scale: 0.7 }, { x: 0, y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
      drawStroke('#m08-sp1', 3.45, 0.25);
      drawStroke('#m08-sp2', 3.55, 0.25);
      drawStroke('#m08-crack', 4.10, 0.30);
      popIn('#m08-stamp', 5.20, { scale: 0.75, y: 16 }, { scale: 1, y: 0 }, 0.40, 'back.out(1.7)');
      `
    };
  }
  if (sid === "09") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="-10 0 352 400">
            <g transform="translate(24,52)"><g id="m09-xray">
              <rect x="0" y="0" width="278" height="122" rx="14" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="14" y="22" font-size="11" font-weight="800" fill="#136636">18/03/2010 • GRAY POWELL (27T)</text>
              <rect x="16" y="34" width="88" height="72" rx="14" fill="#E8E4D8" stroke="#0F0F0F" stroke-width="2" stroke-dasharray="5 3"/>
              <text x="60" y="75" text-anchor="middle" font-size="11" font-weight="800" fill="#555">VỎ GIẢ 3GS</text>
              <path id="m09-arr" d="M114,70 L146,70" stroke="#E85A1F" stroke-width="4" stroke-linecap="round"/>
              <polygon points="144,62 158,70 144,78" fill="#E85A1F"/>
              <rect x="168" y="32" width="92" height="76" rx="10" fill="#181818" stroke="#0F0F0F" stroke-width="2.5"/>
              <rect x="176" y="42" width="76" height="54" rx="4" fill="#136636"/>
              <text x="214" y="73" text-anchor="middle" font-size="11" font-weight="800" fill="#F5C518">LÕI iPHONE 4</text>
            </g></g>
            <g transform="translate(24,192)"><g id="m09-map">
              <rect x="0" y="0" width="132" height="176" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
              <path d="M24,44 L108,44 M24,78 L108,78 M66,22 L66,104" stroke="#FFFFFF" stroke-width="1.5" opacity="0.25"/>
              <circle cx="66" cy="58" r="16" fill="#E85A1F" stroke="#FFFFFF" stroke-width="2.5"/>
              <circle cx="66" cy="58" r="5" fill="#FFFFFF"/>
              <text x="66" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">GOURMET HAUS</text>
              <text x="66" y="124" text-anchor="middle" font-size="11.5" font-weight="700" fill="#F5C518">CALIFORNIA</text>
              <rect x="14" y="138" width="104" height="24" rx="12" fill="#0F0F0F"/>
              <text x="66" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">QUÊN TRÊN GHẾ BAR</text>
            </g></g>
            <g transform="translate(168,192)"><g id="m09-fb">
              <rect x="0" y="0" width="136" height="176" rx="14" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <rect x="12" y="12" width="28" height="28" rx="6" fill="#1877F2"/>
              <text x="26" y="32" text-anchor="middle" font-size="18" font-weight="800" fill="#FFFFFF">f</text>
              <text x="48" y="25" font-size="11" font-weight="800" fill="#0F0F0F">Gray Powell</text>
              <text x="48" y="38" font-size="11.5" font-weight="600" fill="#666">Facebook</text>
              <rect x="12" y="54" width="112" height="74" rx="10" fill="#FFF7D6" stroke="#0F0F0F" stroke-width="1.8"/>
              <text x="68" y="84" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F0F0F">"Đánh giá thấp</text>
              <text x="68" y="104" text-anchor="middle" font-size="11.5" font-weight="800" fill="#E85A1F">bia của Đức rồi"</text>
              <rect x="12" y="138" width="112" height="24" rx="12" fill="#D92D20"/>
              <text x="68" y="154" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">ĐỨNG DẬY ĐI VỀ</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m09-xray', 0.14, { y: 18, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
      drawStroke('#m09-arr', 4.80, 0.35);
      popIn('#m09-map', 9.20, { y: 20, scale: 0.90 }, { y: 0, scale: 1 }, 0.45);
      popIn('#m09-fb', 15.20, { y: 20, scale: 0.90 }, { y: 0, scale: 1 }, 0.45);
      `
    };
  }
  if (sid === "17") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="0 0 324 400">
            <g transform="translate(24,72)"><g id="m17-card">
              <rect x="4" y="4" width="276" height="260" rx="16" fill="#0F0F0F"/>
              <rect x="0" y="0" width="138" height="260" rx="16" fill="#FFE6DD" stroke="#0F0F0F" stroke-width="2.5"/>
              <rect x="138" y="0" width="138" height="260" rx="16" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <g id="m17-pix" fill="#E85A1F" stroke="#FFE6DD" stroke-width="1">
                <rect x="42" y="92" width="14" height="14"/><rect x="56" y="92" width="14" height="14"/><rect x="70" y="92" width="14" height="14"/>
                <rect x="84" y="106" width="14" height="14"/>
                <rect x="42" y="120" width="14" height="14"/><rect x="56" y="120" width="14" height="14"/><rect x="70" y="120" width="14" height="14"/><rect x="84" y="120" width="14" height="14"/>
                <rect x="28" y="134" width="14" height="14"/><rect x="84" y="134" width="14" height="14"/>
                <rect x="42" y="148" width="14" height="14"/><rect x="56" y="148" width="14" height="14"/><rect x="70" y="148" width="14" height="14"/><rect x="84" y="148" width="14" height="14"/>
              </g>
              <text id="m17-sharp" x="206" y="168" text-anchor="middle" font-size="112" font-weight="800" fill="#0F0F0F">a</text>
              <rect x="12" y="14" width="114" height="28" rx="8" fill="#E85A1F"/>
              <text x="69" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">MÁY KHÁC: RỖ HẠT</text>
              <rect x="150" y="14" width="114" height="28" rx="8" fill="#136636"/>
              <text x="207" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">RETINA: MỊN IN ẤN</text>
              <line x1="138" y1="0" x2="138" y2="260" stroke="#0F0F0F" stroke-width="3"/>
              <g id="m17-loupe">
                <circle cx="138" cy="134" r="34" fill="none" stroke="#F5C518" stroke-width="6"/>
                <circle cx="138" cy="134" r="34" fill="none" stroke="#0F0F0F" stroke-width="2.5"/>
                <line x1="162" y1="158" x2="188" y2="188" stroke="#0F0F0F" stroke-width="8" stroke-linecap="round"/>
              </g>
              <text x="69" y="236" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F0F0F">Ô VUÔNG THÔ</text>
              <text x="207" y="236" text-anchor="middle" font-size="11.5" font-weight="800" fill="#136636">326 PPI SẮC NÉT</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m17-card', 0.14, { scale: 0.92, y: 18 }, { scale: 1, y: 0 }, 0.44);
      tl.fromTo('#m17-loupe', { x: 46 }, { x: -48, duration: 2.2, ease: 'power2.inOut' }, 1.6);
      tl.to('#m17-loupe', { x: 0, duration: 1.8, ease: 'power2.out' }, 6.8);
      `
    };
  }
  if (sid === "24") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="-8 0 346 400">
            <g transform="translate(24,254)"><g id="m24-s1">
              <rect x="0" y="0" width="84" height="106" rx="10" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="42" y="28" text-anchor="middle" font-size="13" font-weight="800" fill="#0F0F0F">2010</text>
              <text x="42" y="48" text-anchor="middle" font-size="11" font-weight="700" fill="#555">NGHE ĐỒN</text>
              <text x="42" y="64" text-anchor="middle" font-size="11" font-weight="700" fill="#555">THỜI ĐI HỌC</text>
            </g></g>
            <g transform="translate(112,202)"><g id="m24-s2">
              <rect x="0" y="0" width="88" height="158" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="44" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#0F0F0F">+2–3 NĂM</text>
              <text x="44" y="50" text-anchor="middle" font-size="11" font-weight="700" fill="#0F0F0F">MÁY BẠN</text>
              <text x="44" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#0F0F0F">XÁCH TAY</text>
            </g></g>
            <g transform="translate(204,132)"><g id="m24-s3">
              <rect x="0" y="0" width="102" height="228" rx="12" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="51" y="204" text-anchor="middle" font-size="11" font-weight="800" fill="#F5C518">SANG DÃ MAN</text>
            </g></g>
            <g transform="translate(222,42)"><g id="m24-ph">
              <line x1="33" y1="-8" x2="33" y2="-20" stroke="#E85A1F" stroke-width="3" stroke-linecap="round"/>
              <line x1="6" y1="4" x2="-4" y2="-6" stroke="#E85A1F" stroke-width="3" stroke-linecap="round"/>
              <line x1="60" y1="4" x2="70" y2="-6" stroke="#E85A1F" stroke-width="3" stroke-linecap="round"/>
              <rect x="10" y="8" width="46" height="78" rx="8" fill="#181818" stroke="#0F0F0F" stroke-width="2.5"/>
              <rect x="15" y="18" width="36" height="52" rx="2" fill="#FFFFFF"/>
              <text x="33" y="48" text-anchor="middle" font-size="11" font-weight="800" fill="#E85A1F">WOW!</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m24-s1', 0.14, { y: 30 }, { y: 0 }, 0.45);
      popIn('#m24-s2', 6.80, { y: 36 }, { y: 0 }, 0.45);
      popIn('#m24-s3', 13.50, { y: 40 }, { y: 0 }, 0.45);
      popIn('#m24-ph', 14.10, { scale: 0.65, y: 18 }, { scale: 1, y: 0 }, 0.48, 'back.out(1.7)');
      `
    };
  }
  if (sid === "27") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="0 0 326 400">
            <g transform="translate(22,56)"><g id="m27-box">
              <rect x="4" y="4" width="280" height="296" rx="16" fill="#0F0F0F"/>
              <rect x="0" y="0" width="280" height="296" rx="16" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
              <line x1="24" y1="70" x2="256" y2="70" stroke="#EFE9D9" stroke-width="2"/>
              <line x1="24" y1="130" x2="256" y2="130" stroke="#EFE9D9" stroke-width="2"/>
              <line x1="24" y1="190" x2="256" y2="190" stroke="#EFE9D9" stroke-width="2"/>
              <line x1="24" y1="248" x2="256" y2="248" stroke="#0F0F0F" stroke-width="2"/>
              <path id="m27-dn" d="M28,72 C95,78 165,165 248,228" fill="none" stroke="#E85A1F" stroke-width="5" stroke-linecap="round"/>
              <path id="m27-up" d="M28,224 C95,212 162,115 248,66" fill="none" stroke="#136636" stroke-width="5" stroke-linecap="round"/>
              <circle id="m27-dot" cx="248" cy="66" r="10" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.5"/>
              <g id="m27-b1">
                <rect x="20" y="16" width="136" height="24" rx="8" fill="#E85A1F"/>
                <text x="88" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">MÁY ẢNH DU LỊCH ↓</text>
              </g>
              <g id="m27-b2">
                <rect x="130" y="88" width="134" height="26" rx="8" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2"/>
                <text x="197" y="105" text-anchor="middle" font-size="11" font-weight="800" fill="#0F0F0F">ĐẺ RA INSTAGRAM ↑</text>
              </g>
              <text x="140" y="274" text-anchor="middle" font-size="11.5" font-weight="800" fill="#136636">5MP + RETINA + MẠNG LUÔN BẬT</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m27-box', 0.14, { scale: 0.92, y: 18 }, { scale: 1, y: 0 }, 0.44);
      drawStroke('#m27-up', 1.20, 1.40);
      drawStroke('#m27-dn', 3.40, 1.40);
      popIn('#m27-b1', 3.80, { scale: 0.8 }, { scale: 1 }, 0.35);
      popIn('#m27-dot', 6.40, { scale: 0 }, { scale: 1 }, 0.35, 'back.out(2)');
      popIn('#m27-b2', 6.80, { scale: 0.8 }, { scale: 1 }, 0.38);
      `
    };
  }
  if (sid === "29") {
    return {
      body: `
      <div class="cm-canvas" data-layout-allow-overlap>
        <div class="cm-grid-bg" data-layout-allow-overlap></div>
        <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
        <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
        <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
          <svg viewBox="0 0 328 400">
            <g transform="translate(24,62) rotate(-2)"><g id="m29-card">
              <rect x="5" y="6" width="276" height="284" rx="12" fill="#E85A1F"/>
              <rect x="0" y="0" width="276" height="284" rx="12" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3"/>
              <rect x="0" y="0" width="276" height="54" rx="10" fill="#136636"/>
              <rect x="0" y="42" width="276" height="12" fill="#136636"/>
              <text x="18" y="34" font-size="20" font-weight="800" fill="#FFFFFF">TechCrunch</text>
              <text x="208" y="34" font-size="11" font-weight="700" fill="#F5C518">06/10/2010</text>
              <text x="16" y="74" font-size="11.5" font-weight="800" fill="#0F0F0F">Instagram Launches With The</text>
              <text x="16" y="91" font-size="11.5" font-weight="800" fill="#0F0F0F">Hope Of Igniting Communication</text>
              <text x="16" y="108" font-size="11.5" font-weight="800" fill="#0F0F0F">Through Images</text>
              <line x1="16" y1="120" x2="258" y2="120" stroke="#D8D2C0" stroke-width="2"/>
              <rect id="m29-hl1" x="16" y="135" width="242" height="32" rx="6" fill="#F5C518"/>
              <rect id="m29-hl2" x="16" y="173" width="224" height="32" rx="6" fill="#F5C518"/>
              <text x="24" y="156" font-size="12.5" font-weight="800" fill="#0F0F0F">"THE IPHONE 4 IS NOW MY</text>
              <text x="24" y="194" font-size="12.5" font-weight="800" fill="#0F0F0F">PRIMARY CAMERA"</text>
              <text x="18" y="232" font-size="11" font-weight="700" fill="#555">Tháng 10/2010 • Ngày lên App Store</text>
              <rect x="18" y="246" width="160" height="22" rx="11" fill="#0F0F0F"/>
              <text x="98" y="261" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">MÁY ẢNH CHÍNH CỦA TÔI</text>
            </g></g>
          </svg>
        </div>
      </div>`,
      js: `
      popIn('#m29-card', 0.14, { scale: 0.90, y: 24 }, { scale: 1, y: 0 }, 0.45);
      tl.fromTo('#m29-hl1', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.55, ease: 'power2.out' }, 4.2);
      tl.fromTo('#m29-hl2', { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.55, ease: 'power2.out' }, 4.75);
      `
    };
  }
  // sid === "43" (Interactive Comment Debate Card — zero outro/subscribe)
  return {
    body: `
    <div class="cm-canvas" data-layout-allow-overlap>
      <div class="cm-grid-bg" data-layout-allow-overlap></div>
      <div class="cm-corner tl" data-layout-allow-overlap></div><div class="cm-corner tr" data-layout-allow-overlap></div>
      <div class="cm-corner bl" data-layout-allow-overlap></div><div class="cm-corner br" data-layout-allow-overlap></div>
      <div class="fm-stage" data-layout-allow-overlap data-layout-allow-overflow>
        <svg viewBox="0 0 324 400">
          <g transform="translate(24,58)"><g id="m43-wrap">
            <rect x="5" y="5" width="276" height="288" rx="18" fill="#136636"/>
            <rect x="0" y="0" width="276" height="288" rx="18" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3"/>
            <g id="m43-q1">
              <rect x="18" y="22" width="240" height="72" rx="14" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2"/>
              <text x="138" y="52" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F0F0F">KỶ NIỆM ĐÁNG NHỚ</text>
              <text x="138" y="74" text-anchor="middle" font-size="13.5" font-weight="800" fill="#E85A1F">VỚI CHIẾC iPHONE 4?</text>
            </g>
            <g id="m43-q2">
              <rect x="18" y="110" width="240" height="72" rx="14" fill="#FFF7D6" stroke="#0F0F0F" stroke-width="2"/>
              <text x="138" y="140" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F0F0F">CHIẾC iPHONE ĐẦU TIÊN</text>
              <text x="138" y="162" text-anchor="middle" font-size="13.5" font-weight="800" fill="#136636">BẠN TỪNG TRÊN TAY?</text>
            </g>
            <g id="m43-cta">
              <rect x="28" y="206" width="220" height="54" rx="27" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
              <text x="138" y="238" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">CHIA SẺ NGAY BÊN DƯỚI</text>
            </g>
          </g></g>
        </svg>
      </div>
    </div>`,
    js: `
    popIn('#m43-wrap', 0.14, { scale: 0.92, y: 20 }, { scale: 1, y: 0 }, 0.42);
    popIn('#m43-q1', 0.90, { scale: 0.88, y: 12 }, { scale: 1, y: 0 }, 0.38);
    popIn('#m43-q2', 3.40, { scale: 0.88, y: 12 }, { scale: 1, y: 0 }, 0.38);
    popIn('#m43-cta', 6.10, { scale: 0.84, y: 14 }, { scale: 1, y: 0 }, 0.42, 'back.out(1.6)');
    `
  };
}

function writeSceneHtml(shot) {
  const sid = shot.shot;
  const dur = Number((Number(shot.voice_out.toFixed(3)) - Number(shot.voice_in.toFixed(3))).toFixed(3));
  const durStr = dur.toFixed(3);
  const cfg = SCENES[sid];
  let innerHtml = "";
  let innerJs = "";

  if (cfg.mode === "motion") {
    const built = buildMotionScene(sid, dur);
    innerHtml = built.body;
    innerJs = built.js;
  } else {
    const flagSvg = cfg.vnFlag
      ? `<svg class="flag-ico" viewBox="0 0 24 16"><rect width="24" height="16" rx="2" fill="#DA251D"/><polygon points="12,3 13.8,8.2 19.2,8.2 14.8,11.3 16.4,16 12,13 7.6,16 9.2,11.3 4.8,8.2 10.2,8.2" fill="#FFCD00" transform="scale(0.85) translate(2,1)"/></svg>`
      : "";
    const sigSvg = cfg.signalBars
      ? `<svg class="sig-ico" viewBox="0 0 32 20"><rect x="0" y="0" width="32" height="20" rx="5" fill="#0F0F0F"/><rect x="4" y="13" width="4" height="4" fill="#FF3B30"/><rect x="10" y="10" width="4" height="7" fill="#FFFFFF" opacity="0.3"/><rect x="16" y="7" width="4" height="10" fill="#FFFFFF" opacity="0.3"/><rect x="22" y="4" width="4" height="13" fill="#FFFFFF" opacity="0.3"/></svg>`
      : "";

    const botToneCls = `pill-${cfg.botTone || "ink"}`;
    const botT = Math.min(dur - 0.65, Math.max(1.2, cfg.botT || dur * 0.45));

    if (cfg.mode === "contain") {
      innerHtml = `
      <div class="cm-canvas cm-dark" data-layout-allow-overlap>
        <img class="v-blur-bg" src="../boards/stills/shot-${sid}.jpg" alt="" data-layout-allow-overlap />
        <div class="v-blur-scrim" data-layout-allow-overlap></div>
        <div id="s${sid}-top" class="pill pill-contain-top" data-layout-allow-overlap data-layout-allow-occlusion>
          <span>${esc(cfg.top)}</span>
        </div>
        <div class="v-big-win" data-layout-allow-overlap>
          <video id="vid_s${sid}" class="clip" data-layout-allow-overlap src="../assets/broll/shot-${sid}.mp4" data-start="0" data-duration="${durStr}" muted playsinline></video>
        </div>
        <div id="s${sid}-bot" class="pill pill-contain-bot ${botToneCls}" data-layout-allow-overlap data-layout-allow-occlusion>
          <span>${esc(cfg.bot)}</span>
        </div>
      </div>`;
    } else {
      const posAttr = cfg.pos ? ` style="object-position:${cfg.pos};"` : "";
      innerHtml = `
      <div class="cm-canvas cm-dark" data-layout-allow-overlap>
        <video id="vid_s${sid}" class="clip v-full" data-layout-allow-overlap src="../assets/broll/shot-${sid}.mp4" data-start="0" data-duration="${durStr}" muted playsinline${posAttr}></video>
        <div class="v-top-grad" data-layout-allow-overlap></div>
        <div class="v-bot-grad" data-layout-allow-overlap></div>
        <div id="s${sid}-top" class="pill pill-cover-top" data-layout-allow-overlap data-layout-allow-occlusion>
          ${flagSvg}<span>${esc(cfg.top)}</span>
        </div>
        <div id="s${sid}-bot" class="pill pill-cover-bot ${botToneCls}" data-layout-allow-overlap data-layout-allow-occlusion>
          ${sigSvg}<span>${esc(cfg.bot)}</span>
        </div>
      </div>`;
    }
    innerJs = `
    popIn('#s${sid}-top', 0.40, { y: -18, scale: 0.94 }, { y: 0, scale: 1 }, 0.36, 'power2.out');
    popIn('#s${sid}-bot', ${botT.toFixed(2)}, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.4)');
    `;
  }

  const htmlOut = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>${esc(shot.note || `Scene ${sid}`)}</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${SCENE_FONTS_CSS}
${COMMON_SCENE_CSS}
</style>
<div id="root" data-composition-id="scene-${sid}" data-width="1080" data-height="1920" data-fps="60" data-duration="${durStr}">
${innerHtml}
</div>
<script>
(function() {
  const host = document.querySelector('#slot-scene-${sid}');
  const scope = (host && host.shadowRoot)
    ? (host.shadowRoot.querySelector('#root') || host.shadowRoot)
    : (document.querySelector('#slot-scene-${sid} #root')
       || document.querySelector('#root[data-composition-id="scene-${sid}"]')
       || document.getElementById('root'));
  if (!scope || typeof gsap === 'undefined') return;
  const q = (sel) => scope.querySelector(sel);
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.16) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };
  const drawStroke = (sel, t, dur = 0.65, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el || typeof el.getTotalLength !== 'function') return;
    const len = Math.ceil(el.getTotalLength()) + 4;
    if (t <= 0.16) {
      tl.fromTo(el, { strokeDasharray: len, strokeDashoffset: len }, { strokeDashoffset: 0, duration: dur, ease }, t);
    } else {
      tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
      tl.to(el, { strokeDashoffset: 0, duration: dur, ease }, t);
    }
  };
${innerJs}
  tl.set(scope, { opacity: 1 }, ${durStr});
  window.__timelines["scene-${sid}"] = tl;
})();
</script>
</template>
</body>
</html>
`;
  fs.writeFileSync(path.join(PROJ, "compositions", `scene-${sid}.html`), htmlOut, "utf8");
}

function writeCaptionsHtml() {
  const cuesCompact = subsData.map((c) => [c.s, c.e, c.text]);
  const captionsOut = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Phụ đề Tiếng Việt (TikTok Safe)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${SCENE_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: transparent; }
  #root {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: transparent;
    pointer-events: none;
  }
  #sub-wrap {
    position: absolute;
    left: 68px;
    right: 164px;
    bottom: 425px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
    pointer-events: none;
    z-index: 10;
  }
  #sub-box {
    font-family: 'Be Vietnam Pro', sans-serif;
    font-size: 38px;
    font-weight: 700;
    line-height: 1.34;
    color: #FFFFFF;
    text-align: center;
    background: rgba(15, 15, 15, 0.86);
    padding: 12px 24px;
    border-radius: 16px;
    border: 2px solid rgba(255, 255, 255, 0.16);
    max-width: 840px;
    word-break: keep-all;
    overflow-wrap: break-word;
    -webkit-font-smoothing: antialiased;
    visibility: hidden;
  }
</style>
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
  <div id="sub-wrap" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>
    <div id="sub-box" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone></div>
  </div>
</div>
<script>
(function() {
  const host = document.querySelector('#slot-captions');
  const scope = (host && host.shadowRoot)
    ? (host.shadowRoot.querySelector('#root') || host.shadowRoot)
    : (document.querySelector('#slot-captions #root')
       || document.querySelector('#root[data-composition-id="captions"]')
       || document.getElementById('root'));
  if (!scope || typeof gsap === 'undefined') return;
  const subBox = scope.querySelector('#sub-box');
  if (!subBox) return;

  const CUES = ${JSON.stringify(cuesCompact)};
  let lastIdx = -999;

  function findCue(t) {
    let lo = 0, hi = CUES.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const c = CUES[mid];
      if (t < c[0]) hi = mid - 1;
      else if (t >= c[1]) lo = mid + 1;
      else return mid;
    }
    return -1;
  }

  function renderSub(t) {
    const idx = findCue(t);
    if (idx === lastIdx) return;
    lastIdx = idx;
    if (idx === -1) {
      subBox.style.visibility = 'hidden';
      subBox.textContent = '';
    } else {
      subBox.textContent = CUES[idx][2];
      subBox.style.visibility = 'visible';
    }
  }

  renderSub(0);
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  const state = { t: 0 };
  tl.to(state, {
    t: ${TOTAL_DUR.toFixed(2)},
    duration: ${TOTAL_DUR.toFixed(2)},
    ease: 'none',
    onUpdate: () => renderSub(state.t),
  }, 0);
  window.__timelines["captions"] = tl;
})();
</script>
</template>
</body>
</html>
`;
  fs.writeFileSync(path.join(PROJ, "compositions", "captions.html"), captionsOut, "utf8");
}

function buildSfxTags() {
  // Subtle non-overlapping SFX cues placed at scene openings and key reveal moments
  const rawSfx = [];
  for (const sh of tlData.shots) {
    const sid = sh.shot;
    const vin = sh.voice_in;
    const dur = sh.dur;
    const cfg = SCENES[sid];
    // Opening whoosh on scene cut (except very first frame and raw archival speeches)
    if (sh.kind !== "raw_archival" && vin > 0.5) {
      rawSfx.push({ src: "assets/sfx/whoosh-short.wav", name: "Whoosh", start: vin + 0.04, dur: 0.36, vol: 0.08 });
    }
    if (cfg.mode !== "motion") {
      const botT = Math.min(dur - 0.65, Math.max(1.2, cfg.botT || dur * 0.45));
      const snd =
        cfg.botTone === "red"
          ? { src: "assets/sfx/error.wav", name: "Alert", dur: 0.36, vol: 0.14 }
          : cfg.botTone === "gold" || cfg.botTone === "green"
          ? { src: "assets/sfx/chime.wav", name: "Chime", dur: 0.50, vol: 0.16 }
          : { src: "assets/sfx/pop.wav", name: "Pop", dur: 0.24, vol: 0.13 };
      rawSfx.push({ ...snd, start: vin + botT });
    } else if (sid === "08") {
      rawSfx.push({ src: "assets/sfx/thump.wav", name: "Impact", start: vin + 3.45, dur: 0.24, vol: 0.12 });
      rawSfx.push({ src: "assets/sfx/error.wav", name: "Leak", start: vin + 5.20, dur: 0.36, vol: 0.15 });
    } else if (sid === "24" || sid === "29" || sid === "43") {
      rawSfx.push({ src: "assets/sfx/sparkle.wav", name: "Sparkle", start: vin + 4.20, dur: 0.60, vol: 0.15 });
    }
  }

  // Assign non-overlapping track-index (2 or 3) strictly within [0, TOTAL_DUR - 0.1]
  rawSfx.sort((a, b) => a.start - b.start);
  const trackEnd = { 2: 0, 3: 0 };
  const tags = [];
  let idx = 1;
  for (const s of rawSfx) {
    if (s.start + s.dur > TOTAL_DUR - 0.15) continue;
    let tr = null;
    if (s.start >= trackEnd[2] + 0.05) tr = 2;
    else if (s.start >= trackEnd[3] + 0.05) tr = 3;
    if (!tr) continue;
    trackEnd[tr] = s.start + s.dur;
    tags.push(
      `  <audio id="sfx-${String(idx++).padStart(3, "0")}" class="clip" src="${s.src}" data-Common-Name="${s.name}" data-start="${s.start.toFixed(3)}" data-duration="${s.dur.toFixed(3)}" data-track-index="${tr}" data-volume="${s.vol.toFixed(2)}"></audio>`
    );
  }
  return tags;
}

function writeIndexHtml() {
  const sceneSlots = tlData.shots.map((sh) => {
    const sid = sh.shot;
    const vin = Number(sh.voice_in.toFixed(3));
    const vout = Number(sh.voice_out.toFixed(3));
    const dur = Number((vout - vin).toFixed(3));
    return `  <div id="slot-scene-${sid}" class="clip" data-Common-Name="${esc(`${sid} — ${sh.note}`)}" data-composition-id="scene-${sid}" data-composition-src="compositions/scene-${sid}.html" data-start="${vin.toFixed(3)}" data-duration="${dur.toFixed(3)}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`;
  });

  const sfxTags = buildSfxTags();

  const indexOut = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>Nhìn Lại iPhone 4 — Documentary 9:16 (1080x1920 @ 60fps)</title>
<style>
${ROOT_FONTS_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #0B0D10; font-family: 'Be Vietnam Pro', sans-serif; }
  #root { position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #0B0D10; }
  .clip[data-composition-src] { position: absolute; inset: 0; width: 1080px; height: 1920px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="1080" data-height="1920" data-fps="60" data-duration="${TOTAL_DUR.toFixed(2)}">
${sceneSlots.join("\n")}
  <div id="slot-captions" class="clip" data-Common-Name="Phụ đề Tiếng Việt (TikTok Safe)" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="5" data-track-kind="captions" data-width="1080" data-height="1920" data-layout-allow-overlap data-layout-allow-safe-zone style="z-index:50;pointer-events:none;"></div>
  <audio id="voice-master" class="clip" src="assets/voice-master-9x16.wav" data-Common-Name="Voice Master 9:16" data-start="0.00" data-duration="${TOTAL_DUR.toFixed(2)}" data-track-index="1" data-volume="1.00"></audio>
${sfxTags.join("\n")}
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
  fs.writeFileSync(path.join(PROJ, "index.html"), indexOut, "utf8");
}

fs.mkdirSync(path.join(PROJ, "compositions"), { recursive: true });
for (const sh of tlData.shots) {
  writeSceneHtml(sh);
}
writeCaptionsHtml();
writeIndexHtml();

console.log(`Built 43 scenes + captions.html + index.html (${TOTAL_DUR}s) in ${PROJ}`);

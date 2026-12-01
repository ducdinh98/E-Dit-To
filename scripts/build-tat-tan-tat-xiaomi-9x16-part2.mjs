import {
  S_MAP,
  FLAGS,
  ICONS,
  regVar,
  queueSfx,
  topPillsHtml,
  buildArticleFrame9x16,
  wrapScene9x16,
  buildCoverScene9x16,
  buildContainScene9x16,
  buildBrollPressScene9x16,
} from "./xiaomi-9x16-lib.mjs";

// ---------------------------------------------------------------------------
// SCENE 25 — Contain + Blurred BG: 14/01/2021 US Blacklist & -11% Drop
// ---------------------------------------------------------------------------
function buildScene25() {
  return buildContainScene9x16({
    num: 25,
    still: "broll-shot-25.jpg",
    broll: "shot-25.mp4",
    pills: [
      { text: "14/01/2021 • CẤM VẬN MỸ", flag: "US", style: "dark", t: 0.1, sfx: "warn" },
      { text: "CỔ PHIẾU RƠI -11%", icon: "alert", style: "orange", t: 7.4, sfx: "slam" },
    ],
    bottomPill: {
      text: "LẦU NĂM GÓC • CẤM NHÀ ĐẦU TƯ MỸ",
      icon: "alert",
      style: "yellow",
      t: 2.2,
      sfx: "pop",
    },
  });
}

// ---------------------------------------------------------------------------
// SCENE 26 — Cover 9:16: 05/2021 Counter-Sue & Court Victory
// ---------------------------------------------------------------------------
function buildScene26() {
  return buildCoverScene9x16({
    num: 26,
    broll: "shot-26.mp4",
    objPos: "50% 45%",
    pills: [
      { text: "KIỆN NGƯỢC CHÍNH PHỦ MỸ", flag: "US", style: "dark", t: 0.1, sfx: "whoosh" },
      { text: "05/2021 • THẮNG KIỆN TÒA LIÊN BANG", icon: "shield", style: "green", t: 7.2, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 27 — Blurred BG + 95% B-Roll + Real Press: Leica 12S Ultra
// ---------------------------------------------------------------------------
function buildScene27() {
  return buildBrollPressScene9x16({
    num: 27,
    still: "broll-shot-27.jpg",
    broll: "shot-27.mp4",
    fit: "cover",
    objPos: "50% 45%",
    pills: [
      { text: "CAO CẤP HÓA • LEICA", icon: "camera", style: "pink", t: 0.1, sfx: "pop" },
      { text: "XIAOMI 12S ULTRA (2022)", icon: "check", style: "dark", t: 4.5, sfx: "ping" },
    ],
    article: { slug: "art-07-mi-12s-leica", tShow: 2.8, tHl: 5.0 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 28 — Contain + Blurred BG: Lights-Out AI Factory 24/7 (NO 10M / 3s!)
// ---------------------------------------------------------------------------
function buildScene28() {
  return buildContainScene9x16({
    num: 28,
    still: "broll-shot-28.jpg",
    broll: "shot-28.mp4",
    pills: [
      { text: "NHÀ MÁY KHÔNG ĐÈN", icon: "bolt", style: "dark", t: 0.1, sfx: "whoosh" },
      { text: "ROBOT AI VẬN HÀNH 24/7", icon: "cpu", style: "orange", t: 1.8, sfx: "ping" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 29 — Cover 9:16: Sunsetting MIUI -> HyperOS (Human x Car x Home)
// ---------------------------------------------------------------------------
function buildScene29() {
  return buildCoverScene9x16({
    num: 29,
    broll: "shot-29.mp4",
    objPos: "50% 48%",
    pills: [
      { text: "KHAI TỬ MIUI → HYPEROS", icon: "bolt", style: "orange", t: 0.1, sfx: "whoosh" },
      { text: "NGƯỜI × XE × NHÀ", icon: "home", style: "green", t: 4.2, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 30 — Full Motion: EV Sports Car + Coins VS Steaming Rice Cooker Chat
// ---------------------------------------------------------------------------
function buildScene30() {
  const sc = S_MAP[30];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 0.9, "pop");
  queueSfx(sc.start, 3.6, "slam");
  queueSfx(sc.start, 5.2, "warn");
  queueSfx(sc.start, 7.6, "ping");

  const vTop = regVar("s30_top", "Cảnh 30 — Phe cược", "HÀNG CHỤC TỶ NHÂN DÂN TỆ");
  const vBot = regVar("s30_bot", "Cảnh 30 — Phe hoài nghi", '"HÃNG NỒI CƠM ĐIỆN');

  const body = `
    ${topPillsHtml("s30", [
      { text: "CƯỢC HÀNG CHỤC TỶ TỆ", icon: "car", style: "orange" },
      { text: '"NỒI CƠM BIẾT GÌ XE?"', icon: "alert", style: "dark" },
    ])}

    <div class="cm9-card" id="s30-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:860px;padding:24px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 824 810" width="824" height="810" data-layout-allow-overlap>
        <!-- Top Speech Bubble Card: EV Sports Car + Yuan Coins -->
        <g id="s30-topcard" data-layout-allow-overlap>
          <rect x="20" y="24" width="760" height="278" rx="28" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <polygon points="84,302 126,302 74,344" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
          <!-- Sleek EV Sports Car Silhouette -->
          <g transform="translate(52,82)">
            <path d="M 16 110 L 52 50 H 196 L 266 94 L 278 128 H 12 Z" fill="#38BDF8" stroke="#0F0F0F" stroke-width="5" stroke-linejoin="round"/>
            <path d="M 74 56 H 180 L 222 92 H 60 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
            <circle cx="72" cy="134" r="26" fill="#0F0F0F"/><circle cx="72" cy="134" r="10" fill="#F5C518"/>
            <circle cx="222" cy="134" r="26" fill="#0F0F0F"/><circle cx="222" cy="134" r="10" fill="#F5C518"/>
            <polygon points="154,104 140,122 152,122 148,136 168,116 154,116" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
          </g>
          <!-- Stacked Gold Yuan Coins -->
          <g transform="translate(362,62)">
            <circle cx="38" cy="40" r="28" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <text x="38" y="50" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">¥</text>
          </g>
          <text x="582" y="138" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">LÔI QUÂN ĐẶT CƯỢC</text>
          <rect x="378" y="168" width="376" height="82" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <text x="566" y="218" text-anchor="middle" data-var-text="${vTop}" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">HÀNG CHỤC TỶ NHÂN DÂN TỆ</text>
        </g>

        <!-- Lightning VS Medallion -->
        <g id="s30-vs" data-layout-allow-overlap>
          <line x1="80" y1="406" x2="744" y2="406" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="14 10"/>
          <circle cx="412" cy="406" r="56" fill="#161618" stroke="#F5C518" stroke-width="6"/>
          <text x="412" y="421" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="40" font-weight="900" fill="#F5C518">VS</text>
        </g>

        <!-- Bottom Speech Bubble Card: Steaming Rice Cooker + Skeptic Quote -->
        <g id="s30-botcard" data-layout-allow-overlap>
          <rect x="44" y="492" width="760" height="290" rx="28" fill="#FBF7EC" stroke="#B83B0B" stroke-width="5.5"/>
          <polygon points="704,492 746,492 758,450" fill="#FBF7EC" stroke="#B83B0B" stroke-width="5" stroke-linejoin="round"/>
          <!-- Steaming Rice Cooker Vector -->
          <g transform="translate(86,544)">
            <path d="M 48 22 Q 58 2 48 -14 M 84 18 Q 94 -2 84 -18 M 120 22 Q 130 2 120 -14" fill="none" stroke="#B83B0B" stroke-width="5" stroke-linecap="round"/>
            <rect x="24" y="46" width="128" height="122" rx="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
            <path d="M 24 76 H 152" stroke="#0F0F0F" stroke-width="4.5"/>
            <rect x="66" y="28" width="44" height="18" rx="6" fill="#0F0F0F"/>
            <circle cx="88" cy="118" r="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/>
            <rect x="74" y="150" width="28" height="8" rx="4" fill="#0F0F0F"/>
          </g>
          <!-- Skeptic Speech Lines -->
          <text x="518" y="590" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#B83B0B">DƯ LUẬN HOÀI NGHI:</text>
          <rect x="284" y="618" width="488" height="122" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
          <text x="528" y="668" text-anchor="middle" data-var-text="${vBot}" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900" fill="#0F0F0F">"HÃNG NỒI CƠM ĐIỆN</text>
          <text x="528" y="706" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900" fill="#0F0F0F">THÌ BIẾT GÌ VỀ Ô TÔ?"</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s30-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s30-p1', 5.0, { y: -14, scale: 0.92 }, { y: 0, scale: 1 }, 0.36);
    popIn('#s30-topcard', 0.4, { y: -28, scale: 0.94 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.4)');
    popIn('#s30-vs', 3.4, { scale: 0.5 }, { scale: 1 }, 0.42, 'back.out(1.8)');
    popIn('#s30-botcard', 4.8, { y: 28, scale: 0.94 }, { y: 0, scale: 1 }, 0.46, 'back.out(1.4)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 31 — Contain + Blurred BG: 02/2024 Apple Car Cancelled (> $10B Burned)
// ---------------------------------------------------------------------------
function buildScene31() {
  return buildContainScene9x16({
    num: 31,
    still: "broll-shot-31.jpg",
    broll: "shot-31.mp4",
    pills: [
      { text: "02/2024 • APPLE CAR HỦY", icon: "alert", style: "dark", t: 0.1, sfx: "warn" },
      { text: "ĐỐT > 10 TỶ USD", icon: "bolt", style: "orange", t: 3.4, sfx: "slam" },
    ],
    bottomPill: {
      text: "10 NĂM DỰ ÁN TITAN → ĐÓNG CỬA",
      icon: "alert",
      style: "yellow",
      t: 2.0,
      sfx: "pop",
    },
  });
}

// ---------------------------------------------------------------------------
// SCENE 32 — Cover 9:16: 03/2024 Xiaomi SU7 Passes Tesla in China
// ---------------------------------------------------------------------------
function buildScene32() {
  return buildCoverScene9x16({
    num: 32,
    broll: "shot-32.mp4",
    objPos: "50% 48%",
    pills: [
      { text: "03/2024 • XIAOMI SU7 RA MẮT", icon: "car", style: "orange", t: 0.1, sfx: "whoosh" },
      { text: "> 135.000 XE • VƯỢT TESLA", icon: "check", style: "green", t: 9.2, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 33 — Blurred BG + 95% B-Roll + Real Press: SU7 Ultra (PA1 Prototype)
// ---------------------------------------------------------------------------
function buildScene33() {
  return buildBrollPressScene9x16({
    num: 33,
    still: "broll-shot-33.jpg",
    broll: "shot-33.mp4",
    fit: "cover",
    objPos: "50% 50%",
    pills: [
      { text: "1.548 HP • 529.900 TỆ", icon: "bolt", style: "yellow", t: 0.1, sfx: "slam" },
      { text: 'NÜRBURGRING 6\'22"091', flag: "DE", style: "dark", t: 8.2, sfx: "ding" },
    ],
    article: { slug: "art-08-mi-su7-ultra", tShow: 2.4, tHl: 7.0 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 34 — Cover 9:16: YU7 835km + Sky Nomad (Multi-Clip)
// ---------------------------------------------------------------------------
function buildScene34() {
  return buildCoverScene9x16({
    num: 34,
    still: "broll-shot-34a.jpg",
    videos: [
      { file: "shot-34a.mp4", start: 0, dur: 6.5 },
      { file: "shot-34b.mp4", start: 6.3, dur: 6.45 },
    ],
    objPos: "50% 50%",
    pills: [
      { text: "YU7 (2025) • 835 KM / LẦN SẠC", icon: "car", style: "orange", t: 0.1, sfx: "whoosh" },
      { text: "SKY NOMAD (2026) • DU MỤC", icon: "bolt", style: "green", t: 6.5, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 35 — Full Motion: Stacked Revenue Bar + 2 CnEVPost Articles
// ---------------------------------------------------------------------------
function buildScene35() {
  const sc = S_MAP[35];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 1.0, "click");
  queueSfx(sc.start, 4.2, "ping");
  queueSfx(sc.start, 6.2, "ding");

  const art1 = buildArticleFrame9x16("art-09-cnevpost-500k", {
    id: "s35-art1",
    left: 44,
    top: 758,
    width: 416,
    shadow: "green",
  });
  const art2 = buildArticleFrame9x16("art-10-cnevpost-oct2026", {
    id: "s35-art2",
    left: 484,
    top: 758,
    width: 416,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s35", [
      { text: "500K XE • 50.168 (10/2026)", icon: "car", style: "orange" },
      { text: "XE ĐIỆN & AI CHIẾM 23%", icon: "bolt", style: "green" },
    ])}

    <div class="cm9-card" id="s35-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:486px;padding:20px;box-shadow:9px 9px 0 #136636;">
      <svg viewBox="0 0 832 440" width="832" height="440" data-layout-allow-overlap>
        <text x="416" y="42" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#136636">CƠ CẤU DOANH THU TẬP ĐOÀN (DBS 2026)</text>

        <!-- 4 Vector Device Icons Above Each Bar Segment -->
        <g id="s35-icons" data-layout-allow-overlap>
          <!-- Phone -->
          <rect x="148" y="72" width="44" height="74" rx="8" fill="#161618" stroke="#0F0F0F" stroke-width="3.5"/>
          <rect x="156" y="84" width="28" height="44" rx="4" fill="#FBF7EC"/>
          <!-- IoT Smart Home -->
          <path d="M 408 122 L 444 84 L 480 122 V 146 H 408 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="434" y="124" width="20" height="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
          <!-- EV Car -->
          <path d="M 604 128 L 622 96 H 684 L 704 122 V 142 H 604 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="626" cy="144" r="9" fill="#0F0F0F"/><circle cx="682" cy="144" r="9" fill="#0F0F0F"/>
        </g>

        <!-- Stacked Revenue Battery Segments -->
        <g id="s35-bars" data-layout-allow-overlap>
          <rect x="24" y="168" width="320" height="122" rx="12" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="184" y="220" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">SMARTPHONE</text>
          <text x="184" y="260" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900" fill="#B83B0B">41%</text>

          <rect x="348" y="168" width="210" height="122" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="453" y="220" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900">IOT / NHÀ</text>
          <text x="453" y="260" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">27%</text>

          <rect x="562" y="168" width="184" height="122" rx="12" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="654" y="220" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900">EV &amp; AI</text>
          <text x="654" y="260" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">23%</text>

          <rect x="750" y="168" width="60" height="122" rx="12" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="780" y="240" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#EFE9D9">8%</text>
        </g>

        <!-- Bottom Milestone Callout -->
        <g id="s35-foot" data-layout-allow-overlap>
          <rect x="24" y="324" width="786" height="84" rx="16" fill="#161618" stroke="#0F0F0F" stroke-width="4"/>
          <text x="417" y="376" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#F5C518">500.000 XE XUẤT XƯỞNG • HẾT PHỤ THUỘC ĐIỆN THOẠI</text>
        </g>
      </svg>
    </div>

    ${art1}
    ${art2}`;

  const js = `
    popIn('#s35-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s35-p1', 4.6, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s35-bars', 0.4, { scaleX: 0.85 }, { scaleX: 1 }, 0.45, 'power3.out');
    popIn('#s35-icons', 1.2, { y: -16 }, { y: 0 }, 0.4);
    popIn('#s35-art1', 1.4, { y: 20 }, { y: 0 }, 0.42);
    popIn('#s35-art2', 2.6, { y: 20 }, { y: 0 }, 0.42);
    sweepHL('.s35-art1-hl', 2.0);
    sweepHL('.s35-art2-hl', 3.4);
    popIn('#s35-foot', 6.0, { y: 18 }, { y: 0 }, 0.4);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 36 — Blurred BG + 95% B-Roll (Multi-Clip) + Real Press: XRING O1 Silicon
// ---------------------------------------------------------------------------
function buildScene36() {
  return buildBrollPressScene9x16({
    num: 36,
    still: "broll-shot-36a.jpg",
    videos: [
      { file: "shot-36a.mp4", start: 0, dur: 9.8 },
      { file: "shot-36b.mp4", start: 9.6, dur: 6.45 },
    ],
    fit: "cover",
    objPos: "50% 45%",
    pills: [
      { text: "05/2025 • CHIP XRING O1", icon: "cpu", style: "orange", t: 0.1, sfx: "whoosh" },
      { text: "TỰ CHỦ SILICON → Ô TÔ", icon: "car", style: "green", t: 9.6, sfx: "ding" },
    ],
    article: { slug: "art-11-mi-xring-o1", tShow: 3.0, tHl: 5.5 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 37 — Full Motion: Student Study Desk + Open-Unlock X-Ray Phone + Mi Band
// ---------------------------------------------------------------------------
function buildScene37() {
  const sc = S_MAP[37];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 2.2, "click");
  queueSfx(sc.start, 7.2, "pop");
  queueSfx(sc.start, 11.4, "pop");
  queueSfx(sc.start, 16.5, "ping");

  const body = `
    ${topPillsHtml("s37", [
      { text: "VIỆT NAM TRƯỚC 2017", flag: "VN", style: "yellow" },
      { text: "XÁCH TAY • UP ROM • SẠC • MI BAND", icon: "phone", style: "orange" },
    ])}

    <div class="cm9-card" id="s37-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:860px;padding:24px;box-shadow:10px 10px 0 #136636;">
      <svg viewBox="0 0 824 810" width="824" height="810" data-layout-allow-overlap>
        <text x="412" y="42" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#136636">BÀN HỌC SINH VIÊN VIỆT NAM • KỶ NGUYÊN XÁCH TAY</text>

        <!-- Desk Surface & USB Cable -->
        <rect x="24" y="644" width="776" height="82" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
        <path id="s37-cable" d="M 164 590 C 164 634 330 634 352 590" fill="none" stroke="#0F0F0F" stroke-width="9" stroke-linecap="round"/>

        <!-- Center Hero: Open-Unlock Bootloader X-Ray Smartphone -->
        <g id="s37-phone" data-layout-allow-overlap>
          <rect x="292" y="96" width="240" height="496" rx="34" fill="#161618" stroke="#0F0F0F" stroke-width="5.5"/>
          <rect x="312" y="132" width="200" height="414" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="3"/>
          <!-- Open Padlock Vector -->
          <path d="M 382 228 V 196 A 30 30 0 0 1 440 184" fill="none" stroke="#F5C518" stroke-width="9" stroke-linecap="round"/>
          <rect x="366" y="228" width="92" height="72" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="412" cy="264" r="10" fill="#0F0F0F"/>
          <text x="412" y="346" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#F5C518">BOOTLOADER</text>
          <text x="412" y="382" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#EFE9D9">ĐÃ MỞ KHÓA</text>
          <!-- Flashing Progress Bar -->
          <rect x="336" y="424" width="152" height="24" rx="12" fill="#0F0F0F"/>
          <rect id="s37-prog" x="340" y="428" width="124" height="16" rx="8" fill="#F5C518"/>
          <text x="412" y="492" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900" fill="#EFE9D9">UP ROM TIẾNG VIỆT</text>
        </g>

        <!-- Left Object Card: Sleek Powerbank w/ Bolt -->
        <g id="s37-bank" data-layout-allow-overlap>
          <rect x="28" y="236" width="224" height="354" rx="28" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="74" y="276" width="132" height="166" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <polygon points="152,306 112,364 138,364 128,412 168,354 142,354" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
          <!-- 4 LED dots -->
          <circle cx="110" cy="468" r="6" fill="#F5C518"/><circle cx="130" cy="468" r="6" fill="#F5C518"/><circle cx="150" cy="468" r="6" fill="#F5C518"/><circle cx="170" cy="468" r="6" fill="#F5C518"/>
          <text x="140" y="522" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900">SẠC DỰ PHÒNG</text>
          <text x="140" y="556" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">10.000 mAh</text>
        </g>

        <!-- Right Object Card: Mi Band Wearable -->
        <g id="s37-band" data-layout-allow-overlap>
          <rect x="572" y="236" width="224" height="354" rx="28" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="646" y="268" width="76" height="206" rx="38" fill="#161618" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="658" y="316" width="52" height="110" rx="18" fill="#38BDF8" stroke="#0F0F0F" stroke-width="3"/>
          <path d="M 674 374 L 682 358 L 690 384 L 698 368" fill="none" stroke="#0F0F0F" stroke-width="3.5" stroke-linecap="round"/>
          <text x="684" y="522" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900">MI BAND</text>
          <text x="684" y="556" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900">VÒNG ĐEO TAY</text>
        </g>

        <text x="412" y="698" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900">DIỄN ĐÀN CÔNG NGHỆ • BÁN XÁCH TAY TRƯỚC KHI CHÍNH HÃNG</text>
      </svg>
    </div>`;

  const js = `
    popIn('#s37-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s37-p1', 6.8, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s37-phone', 0.4, { scale: 0.9 }, { scale: 1 }, 0.45, 'back.out(1.4)');
    popIn('#s37-bank', 7.0, { x: -24, scale: 0.9 }, { x: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    popIn('#s37-band', 11.2, { x: 24, scale: 0.9 }, { x: 0, scale: 1 }, 0.44, 'back.out(1.5)');
    drawStroke('#s37-cable', 15.8, 0.7);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 38 — Blurred BG + 95% B-Roll + Real Press: 15/03/2017 Official Entry VN
// ---------------------------------------------------------------------------
function buildScene38() {
  return buildBrollPressScene9x16({
    num: 38,
    still: "broll-shot-38.jpg",
    broll: "shot-38.mp4",
    fit: "cover",
    objPos: "50% 42%",
    pills: [
      { text: "15/03/2017 • CHÍNH THỨC VÀO VN", flag: "VN", style: "green", t: 0.1, sfx: "whoosh" },
      { text: "2,99TR • 4,69TR • 16,99TR", icon: "phone", style: "yellow", t: 7.4, sfx: "ding" },
    ],
    article: { slug: "art-12-dantri-2017", tShow: 2.2, tHl: 4.5 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 39 — Blurred BG + 95% B-Roll + Real Press: 06/01/2018 Crescent Mall
// ---------------------------------------------------------------------------
function buildScene39() {
  return buildBrollPressScene9x16({
    num: 39,
    still: "broll-shot-39.jpg",
    broll: "shot-39.mp4",
    fit: "cover",
    objPos: "50% 45%",
    pills: [
      { text: "06/01/2018 • CRESCENT MALL Q.7", flag: "VN", style: "orange", t: 0.1, sfx: "whoosh" },
      { text: "HÀNG NGHÌN NGƯỜI XẾP HÀNG", icon: "check", style: "yellow", t: 4.4, sfx: "pop" },
    ],
    article: { slug: "art-13-vnexpress-2018", tShow: 1.8, tHl: 3.4 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 40 — Full Motion: Looming Samsung Skyscraper vs Student Cap & Rocket
// ---------------------------------------------------------------------------
function buildScene40() {
  const sc = S_MAP[40];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 1.4, "slam");
  queueSfx(sc.start, 4.4, "ding");

  const body = `
    ${topPillsHtml("s40", [
      { text: "MÁY GIÁ RẺ SINH VIÊN", icon: "phone", style: "yellow" },
      { text: "THOÁT CÁI BÓNG SAMSUNG", icon: "bolt", style: "orange" },
    ])}

    <div class="cm9-card" id="s40-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:860px;padding:24px;box-shadow:10px 10px 0 #E85A1F;">
      <svg viewBox="0 0 824 810" width="824" height="810" data-layout-allow-overlap>
        <line x1="36" y1="688" x2="788" y2="688" stroke="#0F0F0F" stroke-width="5"/>

        <!-- Looming Dark Samsung Skyscraper Monolith -->
        <g id="s40-tower" data-layout-allow-overlap>
          <polygon points="348,144 636,144 636,688 348,688" fill="#161618" stroke="#0F0F0F" stroke-width="5"/>
          <g fill="#2A2A2E">
            <rect x="380" y="192" width="54" height="44" rx="4"/><rect x="462" y="192" width="54" height="44" rx="4"/><rect x="544" y="192" width="54" height="44" rx="4"/>
            <rect x="380" y="264" width="54" height="44" rx="4"/><rect x="462" y="264" width="54" height="44" rx="4"/><rect x="544" y="264" width="54" height="44" rx="4"/>
            <rect x="380" y="336" width="54" height="44" rx="4"/><rect x="462" y="336" width="54" height="44" rx="4"/><rect x="544" y="336" width="54" height="44" rx="4"/>
          </g>
          <text x="492" y="476" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="42" font-weight="900" fill="#F5C518">SAMSUNG</text>
          <text x="492" y="534" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="800" fill="#EFE9D9">CÁI BÓNG KHỔNG LỒ</text>
        </g>

        <!-- Small Student Budget Phone + Graduation Cap -->
        <g id="s40-stu" data-layout-allow-overlap>
          <rect x="58" y="458" width="186" height="230" rx="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <polygon points="96,436 151,402 206,436 151,468" fill="#0F0F0F"/>
          <rect x="142" y="438" width="8" height="28" fill="#E85A1F"/>
          <text x="151" y="544" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900">GIÁ RẺ</text>
          <text x="151" y="586" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">SINH VIÊN</text>
          <text x="151" y="636" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800" fill="#B83B0B">NHIỀU NĂM</text>
        </g>

        <!-- Breakthrough Orange Rocket Trajectory -->
        <path id="s40-arc" d="M 152 392 C 232 140 448 58 724 96" fill="none" stroke="#E85A1F" stroke-width="18" stroke-linecap="round"/>
        <g id="s40-head" data-layout-allow-overlap>
          <polygon points="758,104 690,62 698,132" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="614" y="156" width="186" height="92" rx="18" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="707" y="212" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#F5C518">2024–2026</text>
        </g>
        <text x="412" y="758" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="27" font-weight="900" fill="#B83B0B">BỨT PHÁ KHỎI ĐỊNH KIẾN "MÁY GIÁ RẺ"</text>
      </svg>
    </div>`;

  const js = `
    popIn('#s40-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s40-p1', 4.3, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s40-stu', 0.3, { y: 20 }, { y: 0 }, 0.4);
    popIn('#s40-tower', 1.4, { scaleY: 0.8, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.5);
    drawStroke('#s40-arc', 4.0, 0.8);
    popIn('#s40-head', 4.5, { scale: 0.6 }, { scale: 1 }, 0.42, 'back.out(1.7)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 41 — Blurred BG + 95% B-Roll + Real Press: 100 TTBH & Mijia (PA1)
// ---------------------------------------------------------------------------
function buildScene41() {
  return buildBrollPressScene9x16({
    num: 41,
    still: "broll-shot-41.jpg",
    broll: "shot-41.mp4",
    fit: "cover",
    objPos: "50% 45%",
    pills: [
      { text: "100 TRUNG TÂM BẢO HÀNH", icon: "shield", style: "green", t: 0.1, sfx: "whoosh" },
      { text: "MỞ ĐẠI LÝ GIA DỤNG MIJIA", icon: "home", style: "orange", t: 10.6, sfx: "ding" },
    ],
    article: { slug: "art-14-sggp-2025", tShow: 2.2, tHl: 4.5 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 42 — Cover 9:16: Dual Pincer Redmi Note 17 & 17T / 18 Pro Max (Multi-Clip)
// ---------------------------------------------------------------------------
function buildScene42() {
  return buildCoverScene9x16({
    num: 42,
    still: "broll-shot-42a.jpg",
    videos: [
      { file: "shot-42a.mp4", start: 0, dur: 8.1 },
      { file: "shot-42b.mp4", start: 7.9, dur: 6.64 },
    ],
    objPos: "50% 45%",
    pills: [
      { text: "NOTE 17 • PIN 10.000 mAh", icon: "bolt", style: "yellow", t: 0.1, sfx: "whoosh" },
      { text: "17T & 18 PRO MAX • LEICA", icon: "camera", style: "pink", t: 7.9, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 43 — Full Motion: Twin Trophy Bars Q2 (21%) -> Q3 (27%) + 2 Real Papers
// ---------------------------------------------------------------------------
function buildScene43() {
  const sc = S_MAP[43];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 1.4, "pop");
  queueSfx(sc.start, 5.2, "ding");
  queueSfx(sc.start, 7.6, "sparkle");

  const art1 = buildArticleFrame9x16("art-15-sggp-2026", {
    id: "s43-art1",
    left: 44,
    top: 758,
    width: 416,
    shadow: "green",
  });
  const art2 = buildArticleFrame9x16("art-01-vneconomy", {
    id: "s43-art2",
    left: 484,
    top: 758,
    width: 416,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s43", [
      { text: "Q2/2026: TOP 2 VN (21%)", flag: "VN", style: "yellow" },
      { text: "Q3/2026: #1 VIỆT NAM (27%)", flag: "VN", style: "green" },
    ])}

    <div class="cm9-card" id="s43-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:486px;padding:20px;box-shadow:9px 9px 0 #0F0F0F;">
      <svg viewBox="0 0 832 440" width="832" height="440" data-layout-allow-overlap>
        <line x1="60" y1="386" x2="772" y2="386" stroke="#0F0F0F" stroke-width="5"/>

        <!-- Q2/2026 Column (21% #2) -->
        <g id="s43-q2" data-layout-allow-overlap>
          <rect x="116" y="182" width="214" height="204" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="223" cy="126" r="40" fill="#E8E1CE" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="223" y="138" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">#2</text>
          <text x="223" y="264" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="52" font-weight="900">21%</text>
          <text x="223" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900">Q2/2026</text>
        </g>

        <!-- Growth Arrow -->
        <path id="s43-arrow" d="M 358 192 L 458 118" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round"/>
        <polygon id="s43-ahead" points="484,100 426,104 452,148" fill="#136636"/>

        <!-- Q3/2026 Column (27% #1 + Crown + VN Star Flag) -->
        <g id="s43-q3" data-layout-allow-overlap>
          <rect x="492" y="114" width="234" height="272" rx="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5.5"/>
          <!-- VN Flag -->
          <g transform="translate(520,30)">
            <rect width="74" height="50" rx="7" fill="#DA251D" stroke="#0F0F0F" stroke-width="3.5"/>
            <polygon points="37,10 41.5,23.5 55.5,23.5 44.2,31.8 48.5,45.2 37,37 25.5,45.2 29.8,31.8 18.5,23.5 32.5,23.5" fill="#FFFF00"/>
          </g>
          <!-- Crown -->
          <polygon points="618,80 634,36 656,58 678,36 694,80" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" stroke-linejoin="round"/>
          <text x="609" y="218" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="60" font-weight="900">27%</text>
          <rect x="520" y="248" width="178" height="48" rx="10" fill="#136636" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="609" y="281" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#F5C518">#1 (+50%)</text>
          <text x="609" y="346" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900">Q3/2026</text>
        </g>

        <text x="416" y="426" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#136636">SỐ LIỆU SGGP &amp; VNECONOMY • ĐỘC QUYỀN THỊ PHẦN</text>
      </svg>
    </div>

    ${art1}
    ${art2}`;

  const js = `
    popIn('#s43-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s43-p1', 5.2, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s43-q2', 0.5, { scaleY: 0.4, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.5, 'back.out(1.4)');
    drawStroke('#s43-arrow', 4.6, 0.5);
    popIn('#s43-ahead', 4.9, { scale: 0.6 }, { scale: 1 }, 0.35);
    popIn('#s43-q3', 5.0, { scaleY: 0.4, transformOrigin: 'bottom center' }, { scaleY: 1 }, 0.55, 'back.out(1.5)');
    popIn('#s43-art1', 1.4, { y: 20 }, { y: 0 }, 0.42);
    popIn('#s43-art2', 5.8, { y: 20 }, { y: 0 }, 0.42);
    sweepHL('.s43-art1-hl', 2.2);
    sweepHL('.s43-art2-hl', 6.5);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 44 — Full Motion: 3 Illustrated Proof Icons + Stamp + 2 Official Sources (PA1: 94!)
// ---------------------------------------------------------------------------
function buildScene44() {
  const sc = S_MAP[44];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 2.0, "pop");
  queueSfx(sc.start, 6.4, "pop");
  queueSfx(sc.start, 11.4, "pop");
  queueSfx(sc.start, 17.5, "slam");

  const art1 = buildArticleFrame9x16("art-16-mi-q1-2026", {
    id: "s44-art1",
    left: 44,
    top: 758,
    width: 416,
    shadow: "green",
  });
  const art2 = buildArticleFrame9x16("art-15b-sggp-94baohanh", {
    id: "s44-art2",
    left: 484,
    top: 758,
    width: 416,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s44", [
      { text: "99,1 TỶ TỆ • TOP 3 47 QG", icon: "check", style: "yellow" },
      { text: "94 ĐIỂM BẢO HÀNH VN", flag: "VN", style: "green" },
    ])}

    <div class="cm9-card" id="s44-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:486px;padding:18px;box-shadow:9px 9px 0 #136636;">
      <svg viewBox="0 0 836 444" width="836" height="444" data-layout-allow-overlap>
        <!-- Card 1: Yuan Stacks (99.1B CNY Q1/2026) -->
        <g id="s44-c1" data-layout-allow-overlap>
          <rect x="16" y="20" width="252" height="270" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="66" y="48" width="152" height="58" rx="12" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <text x="142" y="88" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#B83B0B">¥ 99,1B</text>
          <text x="142" y="176" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="32" font-weight="900">99,1 TỶ TỆ</text>
          <text x="142" y="220" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800">DOANH THU</text>
          <text x="142" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">Q1/2026</text>
        </g>

        <!-- Card 2: Globe Top 3 / 47 Countries -->
        <g id="s44-c2" data-layout-allow-overlap>
          <rect x="292" y="20" width="252" height="270" rx="22" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="418" cy="82" r="40" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="4"/>
          <ellipse cx="418" cy="82" rx="18" ry="40" fill="none" stroke="#0F0F0F" stroke-width="2.5"/>
          <line x1="378" y1="82" x2="458" y2="82" stroke="#0F0F0F" stroke-width="2.5"/>
          <text x="418" y="176" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">47 QUỐC GIA</text>
          <text x="418" y="220" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900" fill="#136636">TOP 3 THẾ GIỚI</text>
          <text x="418" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800">TOÀN CẦU</text>
        </g>

        <!-- Card 3: Service Shield 94 (PA1) -->
        <g id="s44-c3" data-layout-allow-overlap>
          <rect x="568" y="20" width="252" height="270" rx="22" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 694 40 L 740 54 V 86 C 740 112 718 128 694 136 C 670 128 648 112 648 86 V 54 Z" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <text x="694" y="102" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900" fill="#F5C518">94</text>
          <text x="694" y="176" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">94 ĐIỂM BH</text>
          <text x="694" y="220" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800">CHÍNH HÃNG VN</text>
          <text x="694" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900">SGGP 08/2026</text>
        </g>

        <!-- Bottom Stamp -->
        <g id="s44-stamp" data-layout-allow-overlap>
          <rect x="68" y="324" width="700" height="92" rx="18" fill="#161618" stroke="#B83B0B" stroke-width="5"/>
          <text x="418" y="382" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="29" font-weight="900" fill="#F5C518">KHÔNG PHẢI "GIÁ RẺ ĂN MAY"</text>
        </g>
      </svg>
    </div>

    ${art1}
    ${art2}`;

  const js = `
    popIn('#s44-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s44-p1', 11.2, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s44-c1', 1.8, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    popIn('#s44-c2', 6.2, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    popIn('#s44-c3', 11.2, { y: 18, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    popIn('#s44-art1', 2.4, { y: 20 }, { y: 0 }, 0.42);
    popIn('#s44-art2', 11.6, { y: 20 }, { y: 0 }, 0.42);
    sweepHL('.s44-art1-hl', 3.0);
    sweepHL('.s44-art2-hl', 12.2);
    popIn('#s44-stamp', 17.4, { scale: 0.8 }, { scale: 1 }, 0.45, 'back.out(1.6)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 45 — Cover 9:16: 16 Years from Millet Porridge to 1548HP & Chip (Multi-Clip)
// ---------------------------------------------------------------------------
function buildScene45() {
  return buildCoverScene9x16({
    num: 45,
    still: "broll-shot-45b.jpg",
    videos: [
      { file: "shot-45a.mp4", start: 0, dur: 4.5 },
      { file: "shot-45b.mp4", start: 4.3, dur: 5.99 },
    ],
    objPos: "50% 45%",
    pills: [
      { text: "2010: BÁT CHÁO KÊ BẮC KINH", icon: "bowl", style: "yellow", t: 0.1, sfx: "whoosh" },
      { text: "2026: 1.548 HP & CHIP TỰ CHỦ", icon: "bolt", style: "orange", t: 4.3, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 46 — Full Motion: Apple vs Samsung vs Xiaomi Emblem Crests + 3 DNA Medallions
// ---------------------------------------------------------------------------
function buildScene46() {
  const sc = S_MAP[46];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 2.0, "pop");
  queueSfx(sc.start, 5.2, "pop");
  queueSfx(sc.start, 8.8, "ping");
  queueSfx(sc.start, 13.5, "ding");

  const body = `
    ${topPillsHtml("s46", [
      { text: "APPLE vs SAMSUNG vs XIAOMI", icon: "cpu", style: "dark" },
      { text: "LẮNG NGHE • BIÊN ≤ 5% • TÁI SINH", icon: "check", style: "orange" },
    ])}

    <div class="cm9-card" id="s46-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:860px;padding:24px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 824 810" width="824" height="810" data-layout-allow-overlap>
        <text x="412" y="42" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#136636">SO SÁNH TRIẾT LÝ 3 ĐẾ CHẾ CÔNG NGHỆ</text>

        <!-- Crest 1: Apple (Padlock Closed Ecosystem) -->
        <g id="s46-a1" data-layout-allow-overlap>
          <rect x="20" y="76" width="242" height="286" rx="26" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 114 142 V 120 A 26 26 0 0 1 166 120 V 142" fill="none" stroke="#161618" stroke-width="10"/>
          <rect x="98" y="142" width="84" height="68" rx="14" fill="#161618"/>
          <circle cx="140" cy="176" r="9" fill="#F5C518"/>
          <text x="141" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">APPLE</text>
          <text x="141" y="298" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#262626">HỆ SINH THÁI</text>
          <text x="141" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">KHÉP KÍN</text>
        </g>

        <!-- Crest 2: Samsung (Factory Chip Supply Chain) -->
        <g id="s46-a2" data-layout-allow-overlap>
          <rect x="291" y="76" width="242" height="286" rx="26" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="370" y="114" width="84" height="84" rx="14" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="392" y="136" width="40" height="40" rx="6" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/>
          <path d="M 392 98 V 114 M 432 98 V 114 M 392 198 V 214 M 432 198 V 214 M 354 140 H 370 M 354 172 H 370 M 454 140 H 470 M 454 172 H 470" stroke="#0F0F0F" stroke-width="4.5" stroke-linecap="round"/>
          <text x="412" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">SAMSUNG</text>
          <text x="412" y="298" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#262626">CHUỖI CUNG ỨNG</text>
          <text x="412" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#136636">LINH KIỆN</text>
        </g>

        <!-- Crest 3: Xiaomi (Winged Bolt Democratizer) -->
        <g id="s46-a3" data-layout-allow-overlap>
          <rect x="562" y="76" width="242" height="286" rx="26" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5.5"/>
          <polygon points="702,102 648,166 680,166 668,216 722,150 690,150" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" stroke-linejoin="round"/>
          <text x="683" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">XIAOMI</text>
          <text x="683" y="298" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900">PHỔ CẬP</text>
          <text x="683" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">NHANH NHẤT</text>
        </g>

        <!-- Connector Branches to 3 DNA Circular Wax Medallions -->
        <path id="s46-wires" d="M 683 362 C 630 436 180 398 148 470 M 683 362 C 610 436 412 406 412 470 M 683 362 V 470" fill="none" stroke="#B83B0B" stroke-width="6" stroke-dasharray="12 8"/>

        <!-- Medallion 1: Listening (Megaphone/Ear Icon) -->
        <g id="s46-d1" data-layout-allow-overlap>
          <circle cx="148" cy="606" r="118" fill="#F5C518" stroke="#0F0F0F" stroke-width="5.5"/>
          <path d="M 104 584 H 148 L 184 556 V 624 L 148 596 H 104 Z" fill="#0F0F0F"/>
          <path d="M 196 574 Q 214 590 196 606" fill="none" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
          <text x="148" y="662" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900">LẮNG NGHE</text>
          <text x="148" y="692" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800">MI FAN</text>
        </g>

        <!-- Medallion 2: 5% Cap -->
        <g id="s46-d2" data-layout-allow-overlap>
          <circle cx="412" cy="606" r="118" fill="#136636" stroke="#0F0F0F" stroke-width="5.5"/>
          <text x="412" y="600" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="50" font-weight="900" fill="#F5C518">≤ 5%</text>
          <text x="412" y="652" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900" fill="#EFE9D9">KHÓA BIÊN</text>
          <text x="412" y="684" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800" fill="#F5C518">PHẦN CỨNG</text>
        </g>

        <!-- Medallion 3: Phoenix Rebirth -->
        <g id="s46-d3" data-layout-allow-overlap>
          <circle cx="676" cy="606" r="118" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5.5"/>
          <path d="M 676 524 C 712 552 712 600 676 618 C 640 600 640 552 676 524 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <path d="M 676 548 C 694 566 694 592 676 604 C 658 592 658 566 676 548 Z" fill="#E85A1F"/>
          <text x="676" y="662" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900">TÁI SINH</text>
          <text x="676" y="692" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800">SAU CÚ NGÃ</text>
        </g>

        <text x="412" y="776" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#136636">DNA ĐỘC NHẤT CỦA ĐẾ CHẾ XIAOMI</text>
      </svg>
    </div>`;

  const js = `
    popIn('#s46-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s46-p1', 9.2, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s46-a1', 0.5, { y: 18 }, { y: 0 }, 0.4);
    popIn('#s46-a2', 2.6, { y: 18 }, { y: 0 }, 0.4);
    popIn('#s46-a3', 5.0, { y: 18, scale: 0.94 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    popIn('#s46-wires', 8.6, { scaleY: 0.2, transformOrigin: 'top center' }, { scaleY: 1 }, 0.45, 'power2.out');
    popIn('#s46-d1', 9.0, { scale: 0.7 }, { scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s46-d2', 11.4, { scale: 0.7 }, { scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s46-d3', 13.6, { scale: 0.7 }, { scale: 1 }, 0.42, 'back.out(1.6)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 47 — Full Motion: Millet Grain Sprouting Vines into Human x Car x Home
// ---------------------------------------------------------------------------
function buildScene47() {
  const sc = S_MAP[47];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 2.8, "sparkle");
  queueSfx(sc.start, 5.5, "ding");

  const body = `
    ${topPillsHtml("s47", [
      { text: "HẠT KÊ 2010 NỞ RỘ", icon: "bowl", style: "yellow" },
      { text: "ĐIỆN THOẠI • NGÔI NHÀ • XE ĐIỆN", icon: "home", style: "green" },
    ])}

    <div class="cm9-card" id="s47-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:860px;padding:24px;box-shadow:10px 10px 0 #136636;">
      <svg viewBox="0 0 824 810" width="824" height="810" data-layout-allow-overlap>
        <!-- Golden Millet Seed Root -->
        <g id="s47-seed" data-layout-allow-overlap>
          <ellipse cx="412" cy="116" rx="184" ry="70" fill="#F5C518" stroke="#0F0F0F" stroke-width="5.5"/>
          <text x="412" y="108" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">HẠT KÊ 2010</text>
          <text x="412" y="148" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#B83B0B">KHỞI NGUỒN BẮC KINH</text>
        </g>

        <!-- Leafy Sprouting Green Vines -->
        <path id="s47-vines" d="M 412 186 C 280 264 156 266 146 392 M 412 186 V 392 M 412 186 C 544 264 668 266 678 392" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round"/>

        <!-- Card 1: Smartphone -->
        <g id="s47-o1" data-layout-allow-overlap>
          <rect x="20" y="392" width="242" height="330" rx="28" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="92" y="428" width="98" height="168" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="108" y="452" width="66" height="106" rx="8" fill="#161618"/>
          <circle cx="141" cy="576" r="6" fill="#0F0F0F"/>
          <text x="141" y="654" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="27" font-weight="900">ĐIỆN THOẠI</text>
          <text x="141" y="690" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900" fill="#0F0F0F">HUMAN</text>
        </g>

        <!-- Card 2: Smart Home -->
        <g id="s47-o2" data-layout-allow-overlap>
          <rect x="291" y="392" width="242" height="330" rx="28" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 336 510 L 412 436 L 488 510 V 586 H 336 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5" stroke-linejoin="round"/>
          <rect x="392" y="532" width="40" height="54" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="412" y="654" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="27" font-weight="900" fill="#F5C518">NGÔI NHÀ</text>
          <text x="412" y="690" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900" fill="#EFE9D9">HOME</text>
        </g>

        <!-- Card 3: Electric Car -->
        <g id="s47-o3" data-layout-allow-overlap>
          <rect x="562" y="392" width="242" height="330" rx="28" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 594 542 L 624 478 H 732 L 772 522 V 566 H 594 Z" fill="#38BDF8" stroke="#0F0F0F" stroke-width="4.5" stroke-linejoin="round"/>
          <circle cx="634" cy="570" r="20" fill="#0F0F0F"/><circle cx="732" cy="570" r="20" fill="#0F0F0F"/>
          <text x="683" y="654" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="27" font-weight="900">XE ĐIỆN</text>
          <text x="683" y="690" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900">CAR</text>
        </g>

        <text x="412" y="776" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#136636">HỆ SINH THÁI TOÀN DIỆN • NGƯỜI × XE × NHÀ</text>
      </svg>
    </div>`;

  const js = `
    popIn('#s47-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s47-p1', 4.2, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s47-seed', 0.3, { scale: 0.7 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    drawStroke('#s47-vines', 2.4, 0.8);
    popIn('#s47-o1', 3.4, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s47-o2', 4.6, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s47-o3', 5.8, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 48 — Outro #136636 Green (9.82s, YT Outro cut): 3 Polaroid Cards + Comment Q
// ---------------------------------------------------------------------------
function buildScene48() {
  const sc = S_MAP[48];
  queueSfx(sc.start, 0.08, "sparkle");
  queueSfx(sc.start, 2.8, "pop");
  queueSfx(sc.start, 4.4, "pop");
  queueSfx(sc.start, 5.8, "ding");

  const vQ = regVar("s48_q", "Cảnh 48 — Câu hỏi kết", "MÓN XIAOMI ĐẦU TIÊN CỦA BẠN LÀ GÌ?");
  const vC = regVar("s48_c", "Cảnh 48 — Bình luận", "CHIA SẺ NGAY Ở BÌNH LUẬN NHÁ!");

  const body = `
    ${topPillsHtml("s48", [
      { text: "REDMI • SẠC • MI BAND", icon: "phone", style: "yellow" },
      { text: "CHIA SẺ Ở BÌNH LUẬN", icon: "check", style: "orange" },
    ])}

    <div class="cm9-card" id="s48-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:860px;padding:24px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 824 810" width="824" height="810" data-layout-allow-overlap>
        <!-- Top Yellow Question Banner -->
        <g id="s48-qbox" data-layout-allow-overlap>
          <rect x="24" y="26" width="776" height="106" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <text x="412" y="92" text-anchor="middle" data-var-text="${vQ}" font-family="Be Vietnam Pro, sans-serif" font-size="31" font-weight="900">MÓN XIAOMI ĐẦU TIÊN CỦA BẠN LÀ GÌ?</text>
        </g>

        <!-- Polaroid Card 1: Redmi Dual-Cam -->
        <g id="s48-c1" data-layout-allow-overlap>
          <rect x="20" y="176" width="242" height="404" rx="24" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="76" y="216" width="130" height="236" rx="20" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <circle cx="110" cy="252" r="12" fill="#161618"/><circle cx="110" cy="286" r="12" fill="#161618"/>
          <text x="141" y="512" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="32" font-weight="900">REDMI</text>
          <text x="141" y="550" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="800" fill="#B83B0B">ĐIỆN THOẠI</text>
        </g>

        <!-- Polaroid Card 2: Powerbank Bolt + LEDs -->
        <g id="s48-c2" data-layout-allow-overlap>
          <rect x="291" y="176" width="242" height="404" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="342" y="216" width="140" height="236" rx="20" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5"/>
          <polygon points="424,254 382,318 410,318 400,374 442,310 414,310" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
          <circle cx="388" cy="422" r="6" fill="#136636"/><circle cx="404" cy="422" r="6" fill="#136636"/><circle cx="420" cy="422" r="6" fill="#136636"/><circle cx="436" cy="422" r="6" fill="#136636"/>
          <text x="412" y="512" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="32" font-weight="900">SẠC PIN</text>
          <text x="412" y="550" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900" fill="#0F0F0F">DỰ PHÒNG</text>
        </g>

        <!-- Polaroid Card 3: Mi Band Wearable -->
        <g id="s48-c3" data-layout-allow-overlap>
          <rect x="562" y="176" width="242" height="404" rx="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="642" y="212" width="82" height="244" rx="41" fill="#161618" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="654" y="266" width="58" height="130" rx="20" fill="#38BDF8" stroke="#0F0F0F" stroke-width="3"/>
          <path d="M 670 332 L 680 314 L 688 346 L 698 326" fill="none" stroke="#0F0F0F" stroke-width="4" stroke-linecap="round"/>
          <text x="683" y="512" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="32" font-weight="900">MI BAND</text>
          <text x="683" y="550" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900">VÒNG ĐEO TAY</text>
        </g>

        <!-- Bottom Speech Bubble Comment Callout -->
        <g id="s48-cta" data-layout-allow-overlap>
          <rect x="54" y="636" width="716" height="114" rx="24" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <text x="412" y="706" text-anchor="middle" data-var-text="${vC}" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#EFE9D9">CHIA SẺ NGAY Ở BÌNH LUẬN NHÁ!</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s48-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s48-p1', 5.2, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s48-qbox', 0.3, { y: -18 }, { y: 0 }, 0.42);
    popIn('#s48-c1', 2.4, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s48-c2', 3.8, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s48-c3', 5.2, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s48-cta', 6.4, { scale: 0.88 }, { scale: 1 }, 0.45, 'back.out(1.6)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js, "", "cm9-outro");
}

export const BUILDERS_9X16_PART2 = [
  buildScene25, buildScene26, buildScene27, buildScene28,
  buildScene29, buildScene30, buildScene31, buildScene32,
  buildScene33, buildScene34, buildScene35, buildScene36,
  buildScene37, buildScene38, buildScene39, buildScene40,
  buildScene41, buildScene42, buildScene43, buildScene44,
  buildScene45, buildScene46, buildScene47, buildScene48,
];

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
// SCENE 01 — Full Motion: 10x10 Waffle + Trophy Podium + VnEconomy Highlighted
// ---------------------------------------------------------------------------
function buildScene01() {
  const sc = S_MAP[1];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 0.5, "pop");
  queueSfx(sc.start, 3.5, "click");
  queueSfx(sc.start, 6.8, "ping");
  queueSfx(sc.start, 9.6, "ding");

  const cells = [];
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const idx = r * 10 + c;
      const x = 32 + c * 31;
      const y = 30 + r * 31;
      cells.push(
        `<rect class="waffle-cell ${idx < 27 ? "is-xi" : ""}" x="${x}" y="${y}" width="25" height="25" rx="6" fill="#E8E1CE" stroke="#0F0F0F" stroke-width="2" data-layout-allow-overlap/>`
      );
    }
  }

  const art = buildArticleFrame9x16("art-01-vneconomy", {
    id: "s01-art",
    left: 68,
    top: 745,
    width: 780,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s01", [
      { text: "#1 VIỆT NAM • 27%", flag: "VN" },
      { text: "+50% TĂNG TRƯỞNG", style: "orange" },
    ])}

    <div class="cm9-card" id="s01-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:242px;width:872px;height:476px;padding:18px;box-shadow:9px 9px 0 #0F0F0F;">
      <svg viewBox="0 0 840 436" width="836" height="434" data-layout-allow-overlap>
        <rect x="14" y="12" width="346" height="346" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
        ${cells.join("")}
        <text x="187" y="400" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="23" font-weight="900" fill="#B83B0B">27% THỊ PHẦN Q3/2026</text>

        <!-- 3-Step Sports Podium w/ Trophy Cup & VN Flag -->
        <g id="s01-podium" data-layout-allow-overlap>
          <!-- #2 Samsung -->
          <rect x="404" y="254" width="112" height="106" rx="12" fill="#E8E1CE" stroke="#0F0F0F" stroke-width="4"/>
          <text x="460" y="302" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#262626">#2</text>
          <text x="460" y="334" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#262626">SAMSUNG</text>

          <!-- #3 Apple -->
          <rect x="692" y="280" width="112" height="80" rx="12" fill="#E8E1CE" stroke="#0F0F0F" stroke-width="4"/>
          <text x="748" y="318" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#262626">#3</text>
          <text x="748" y="346" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#262626">APPLE</text>

          <!-- #1 Xiaomi -->
          <rect x="524" y="152" width="160" height="208" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>
          <!-- Golden Trophy Cup -->
          <path d="M578 96 H630 L620 132 H588 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/>
          <rect x="596" y="132" width="16" height="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
          <rect x="582" y="144" width="44" height="8" rx="4" fill="#0F0F0F"/>
          <!-- VN Flag SVG above trophy -->
          <g transform="translate(574,36)">
            <rect width="60" height="40" rx="5" fill="#DA251D" stroke="#0F0F0F" stroke-width="2.5"/>
            <polygon points="30,8 33.6,18.8 45,18.8 35.8,25.5 39.3,36.2 30,29.6 20.7,36.2 24.2,25.5 15,18.8 26.4,18.8" fill="#FFFF00"/>
          </g>
          <text x="604" y="214" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="42" font-weight="900" fill="#F5C518">27%</text>
          <text x="604" y="256" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#EFE9D9">XIAOMI #1</text>
          <rect x="538" y="280" width="132" height="44" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
          <text x="604" y="310" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">+50% YoY</text>
        </g>
        <text x="598" y="400" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18.5" font-weight="900" fill="#136636">OMDIA Q3/2026 • VƯỢT SAMSUNG &amp; APPLE</text>
      </svg>
    </div>

    ${art}`;

  const js = `
    popIn('#s01-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s01-p1', 9.2, { y: -14, scale: 0.92 }, { y: 0, scale: 1 }, 0.36);
    popIn('#s01-art', 0.35, { y: 24 }, { y: 0 }, 0.44);
    sweepHL('.s01-art-hl', 3.4);
    qa('.waffle-cell.is-xi').forEach((cell, i) => {
      tl.to(cell, { fill: '#E85A1F', duration: 0.14 }, 6.3 + i * 0.032);
    });
    popIn('#s01-podium', 6.8, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.4)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 02 — B-roll + VnExpress Press (Patched A1)
// ---------------------------------------------------------------------------
function buildScene02() {
  return buildBrollPressScene9x16({
    num: 2,
    still: "broll-shot-02a.jpg",
    videos: [
      { file: "shot-02a.mp4", start: 0, dur: 8.6 },
      { file: "shot-02b.mp4", start: 8.4, dur: 2.07 },
    ],
    fit: "cover",
    objPos: "50% 40%",
    pills: [
      { text: "18 PRO MAX ≈ IPHONE", icon: "phone", t: 4.8, sfx: "ping" },
      { text: "GIA DỤNG MIJIA", style: "pink", icon: "home", t: 8.4, sfx: "pop" },
    ],
    article: { slug: "art-02-vnexpress-18promax", tShow: 4.2, tHl: 5.1 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 03 — Cover 9:16: XRING O1 + >50k EVs
// ---------------------------------------------------------------------------
function buildScene03() {
  return buildCoverScene9x16({
    num: 3,
    videos: [
      { file: "shot-03a.mp4", start: 0, dur: 2.0 },
      { file: "shot-03b.mp4", start: 1.9, dur: 3.4 },
      { file: "shot-03c.mp4", start: 5.15, dur: 5.04 },
    ],
    objPos: "50% 48%",
    pills: [
      { text: "CHIP XRING O1", icon: "cpu", t: 0.3, sfx: "pop" },
      { text: "> 50.000 XE (10/2026)", style: "green", icon: "car", t: 2.3, sfx: "ping" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 04 — Full Motion (18.30s — Shopee cut!): Fanned Sources + Pocket Watch + 0 Sponsor Shield
// ---------------------------------------------------------------------------
function buildScene04() {
  const sc = S_MAP[4];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 1.5, "click");
  queueSfx(sc.start, 7.2, "swipe");
  queueSfx(sc.start, 13.6, "ding");

  const body = `
    ${topPillsHtml("s04", [
      { text: "QUAY NGƯỢC 04/2010", flag: "VN" },
      { text: "KHÔNG NHẬN TÀI TRỢ", style: "green", icon: "shield" },
    ])}

    <div class="cm9-card" id="s04-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #E85A1F;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <text x="410" y="54" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="38" font-weight="900" fill="#B83B0B">2026 ← 04 / 2010</text>

        <!-- Center Mechanical Pocket Watch -->
        <rect x="380" y="88" width="60" height="28" rx="8" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
        <circle cx="410" cy="306" r="190" fill="#0F0F0F"/>
        <circle cx="410" cy="306" r="176" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="410" cy="306" r="154" fill="none" stroke="#0F0F0F" stroke-width="3.5" stroke-dasharray="5 16"/>
        <path id="s04-arc" d="M 530 226 A 144 144 0 1 0 530 386" fill="none" stroke="#E85A1F" stroke-width="11" stroke-linecap="round"/>
        <polygon points="530,386 504,362 548,358" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
        <g id="s04-hmin" data-layout-allow-overlap><line x1="410" y1="306" x2="410" y2="180" stroke="#0F0F0F" stroke-width="9" stroke-linecap="round"/></g>
        <g id="s04-hhr" data-layout-allow-overlap><line x1="410" y1="306" x2="495" y2="258" stroke="#136636" stroke-width="11" stroke-linecap="round"/></g>
        <circle cx="410" cy="306" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <text x="410" y="405" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900" fill="#136636">04 / 2010</text>

        <!-- Bottom Left: Multi-Source Fanned Dossier Icon -->
        <g id="s04-docs" data-layout-allow-overlap>
          <rect x="44" y="558" width="330" height="290" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="74" y="588" width="120" height="150" rx="12" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <line x1="94" y1="620" x2="174" y2="620" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="94" y1="646" x2="174" y2="646" stroke="#B83B0B" stroke-width="5"/>
          <line x1="94" y1="672" x2="156" y2="672" stroke="#0F0F0F" stroke-width="5"/>
          <text x="209" y="794" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900">TỔNG HỢP ĐA NGUỒN</text>
          <text x="209" y="828" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800" fill="#262626">Góp ý ở phần comment</text>
        </g>

        <!-- Bottom Right: Independent Shield Seal -->
        <g id="s04-shield" data-layout-allow-overlap>
          <rect x="434" y="558" width="342" height="290" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M605 588 L675 612 V676 C675 724 642 758 605 772 C568 758 535 724 535 676 V612 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5" stroke-linejoin="round"/>
          <path d="M575 678 L597 700 L638 654" fill="none" stroke="#136636" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="605" y="824" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#EFE9D9">0 TÀI TRỢ • ĐỘC LẬP</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s04-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s04-p1', 13.5, { y: -14 }, { y: 0 }, 0.36);
    drawStroke('#s04-arc', 1.4, 1.2);
    tl.set(['#s04-hmin', '#s04-hhr'], { svgOrigin: '410 306' }, 0);
    tl.to('#s04-hmin', { rotation: -720, duration: 3.4, ease: 'power2.inOut' }, 1.4);
    tl.to('#s04-hhr', { rotation: -180, duration: 3.4, ease: 'power2.inOut' }, 1.4);
    popIn('#s04-docs', 7.1, { y: 24 }, { y: 0 }, 0.45);
    popIn('#s04-shield', 13.5, { scale: 0.88 }, { scale: 1 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 05 — Cover 9:16: 06/04/2010 Beijing Lei Jun & 7 Co-founders
// ---------------------------------------------------------------------------
function buildScene05() {
  return buildCoverScene9x16({
    num: 5,
    broll: "shot-05.mp4",
    objPos: "52% 28%",
    pills: [
      { text: "06/04/2010 • BẮC KINH", flag: "CN", t: 0.25, sfx: "pop" },
      { text: "LÔI QUÂN & 7 CỘNG SỰ", style: "orange", icon: "bowl", t: 4.0, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 06 — Full Motion: Steaming Bowl + Mobile Globe + Mission Rocket
// ---------------------------------------------------------------------------
function buildScene06() {
  const sc = S_MAP[6];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 2.0, "pop");
  queueSfx(sc.start, 5.2, "click");
  queueSfx(sc.start, 6.8, "ding");

  const body = `
    ${topPillsHtml("s06", [
      { text: "TIỂU MỄ: HẠT KÊ NHỎ", icon: "bowl" },
      { text: "MOBILE INTERNET", style: "green" },
    ])}

    <div class="cm9-card" id="s06-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <rect x="200" y="24" width="420" height="120" rx="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
        <text x="410" y="98" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="52" font-weight="900">小米 • XIAOMI</text>

        <path id="s06-l1" d="M 320 144 L 200 248" stroke="#0F0F0F" stroke-width="7"/>
        <path id="s06-l2" d="M 500 144 L 620 248" stroke="#136636" stroke-width="7"/>

        <!-- Left Card: Steaming Ceramic Millet Bowl -->
        <g id="s06-bowl" data-layout-allow-overlap>
          <rect x="24" y="248" width="368" height="580" rx="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M134 388 Q148 354 134 334 M208 378 Q222 344 208 324 M282 388 Q296 354 282 334" fill="none" stroke="#B83B0B" stroke-width="7" stroke-linecap="round"/>
          <ellipse cx="208" cy="456" rx="116" ry="32" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="170" cy="452" r="8" fill="#E85A1F"/><circle cx="208" cy="444" r="8" fill="#E85A1F"/><circle cx="246" cy="456" r="8" fill="#E85A1F"/>
          <path d="M92 456 H324 C324 562 270 612 208 612 C146 612 92 562 92 456 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <text x="208" y="692" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="38" font-weight="900">TIỂU MỄ</text>
          <text x="208" y="744" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="800" fill="#B83B0B">HẠT KÊ NHỎ</text>
        </g>

        <!-- Right Top: Globe + Mobile Internet -->
        <g id="s06-net" data-layout-allow-overlap>
          <rect x="424" y="248" width="372" height="274" rx="24" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="516" cy="385" r="54" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="4.5"/>
          <ellipse cx="516" cy="385" rx="22" ry="54" fill="none" stroke="#0F0F0F" stroke-width="3.5"/>
          <line x1="462" y1="385" x2="570" y2="385" stroke="#0F0F0F" stroke-width="3.5"/>
          <text x="680" y="372" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#F5C518">MOBILE</text>
          <text x="680" y="416" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#EFE9D9">INTERNET</text>
        </g>

        <!-- Right Bottom: Rocket Target Mission Impossible -->
        <g id="s06-mis" data-layout-allow-overlap>
          <rect x="424" y="554" width="372" height="274" rx="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <polygon points="484,742 522,638 560,742 522,718" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="680" y="678" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900">MISSION</text>
          <text x="680" y="720" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900">IMPOSSIBLE</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s06-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s06-p1', 5.8, { y: -14 }, { y: 0 }, 0.36);
    drawStroke('#s06-l1', 1.8, 0.5);
    popIn('#s06-bowl', 2.0, { scale: 0.9 }, { scale: 1 }, 0.45, 'back.out(1.4)');
    drawStroke('#s06-l2', 5.0, 0.5);
    popIn('#s06-net', 5.8, { x: 24 }, { x: 0 }, 0.42);
    popIn('#s06-mis', 6.8, { x: 24 }, { x: 0 }, 0.42);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 07 — Full Motion: Fulcrum Balance Scale (Diamond+Phone vs Cracked Phone -> Keystone)
// ---------------------------------------------------------------------------
function buildScene07() {
  const sc = S_MAP[7];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 5.8, "slam");
  queueSfx(sc.start, 11.7, "warn");
  queueSfx(sc.start, 17.5, "ding");

  const body = `
    ${topPillsHtml("s07", [
      { text: "NGHỊCH LÝ NĂM 2010" },
      { text: "CẤU HÌNH CAO GIÁ TỐT", style: "orange" },
    ])}

    <div class="cm9-card" id="s07-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:20px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 830 900" width="830" height="900" data-layout-allow-overlap>
        <rect x="400" y="180" width="30" height="470" rx="10" fill="#0F0F0F"/>
        <rect x="270" y="636" width="290" height="34" rx="14" fill="#0F0F0F"/>

        <g id="s07-beam" data-layout-allow-overlap>
          <rect x="70" y="176" width="690" height="22" rx="11" fill="#0F0F0F"/>
          <circle cx="415" cy="187" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>

          <!-- Left Pan: Diamond + Sleek Flagship Phone -->
          <line x1="150" y1="198" x2="60" y2="395" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="150" y1="198" x2="240" y2="395" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 35 395 H 265 C 245 450 55 450 35 395 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <polygon points="88,285 130,285 150,316 109,370 68,316" fill="#38BDF8" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="168" y="274" width="66" height="106" rx="10" fill="#161618" stroke="#0F0F0F" stroke-width="4"/>
          <text x="150" y="492" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#B83B0B">GIÁ XA XỈ TRÊN TRỜI</text>

          <!-- Right Pan: Cracked Phone + Warning Triangle -->
          <line x1="680" y1="198" x2="590" y2="395" stroke="#0F0F0F" stroke-width="5"/>
          <line x1="680" y1="198" x2="770" y2="395" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 565 395 H 795 C 775 450 585 450 565 395 Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="606" y="274" width="66" height="106" rx="10" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
          <polyline points="618,295 650,322 622,342 654,364" fill="none" stroke="#B83B0B" stroke-width="5"/>
          <polygon points="722,285 764,370 680,370" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="680" y="492" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#B83B0B">NỘI ĐỊA • GIẬT LAG</text>
        </g>

        <g id="s07-gap" data-layout-allow-overlap>
          <rect x="65" y="704" width="700" height="150" rx="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <text x="415" y="766" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">KHOẢNG TRỐNG KHỔNG LỒ Ở GIỮA</text>
          <text x="415" y="818" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">CẤU HÌNH FLAGSHIP • GIÁ TIẾP CẬN</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s07-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s07-p1', 17.5, { y: -14 }, { y: 0 }, 0.36);
    tl.set('#s07-beam', { svgOrigin: '415 187', rotation: 0 }, 0);
    tl.to('#s07-beam', { rotation: -9, duration: 0.7, ease: 'back.out(1.4)' }, 5.7);
    tl.to('#s07-beam', { rotation: 6, duration: 0.7, ease: 'back.out(1.4)' }, 11.6);
    tl.to('#s07-beam', { rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' }, 17.4);
    popIn('#s07-gap', 17.4, { scale: 0.86, y: 24 }, { scale: 1, y: 0 }, 0.5, 'back.out(1.5)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 08 — Full Motion: Factory Padlock vs Switch Lever -> Code Window + Gear
// ---------------------------------------------------------------------------
function buildScene08() {
  const sc = S_MAP[8];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 1.3, "warn");
  queueSfx(sc.start, 4.1, "click");
  queueSfx(sc.start, 6.2, "ding");

  const body = `
    ${topPillsHtml("s08", [
      { text: "KHÔNG MUA NHÀ MÁY" },
      { text: "01 • LÀM PHẦN MỀM TRƯỚC", style: "green" },
    ])}

    <div class="cm9-card" id="s08-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:20px;box-shadow:10px 10px 0 #136636;">
      <svg viewBox="0 0 830 900" width="830" height="900" data-layout-allow-overlap>
        <path d="M 35 450 H 235" stroke="#0F0F0F" stroke-width="18" stroke-linecap="round"/>
        <path d="M 235 450 C 310 450 310 210 410 210 H 460" fill="none" stroke="#9A9484" stroke-width="16" stroke-dasharray="18 14"/>
        <path id="s08-pipe" d="M 235 450 C 310 450 310 690 410 690 H 460" fill="none" stroke="#136636" stroke-width="18" stroke-linecap="round"/>

        <circle cx="235" cy="450" r="38" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <g id="s08-lever" data-layout-allow-overlap>
          <line x1="235" y1="450" x2="235" y2="330" stroke="#E85A1F" stroke-width="14" stroke-linecap="round"/>
          <circle cx="235" cy="324" r="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
        </g>

        <!-- Top Box: Factory Silhouette + Bolted Red Padlock -->
        <g id="s08-fac" data-layout-allow-overlap>
          <rect x="440" y="74" width="365" height="270" rx="22" fill="#EFE9D9" stroke="#B83B0B" stroke-width="5"/>
          <polygon points="478,242 478,162 528,196 528,154 578,196 578,154 628,196 628,242" fill="#9A9484" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="668" y="160" width="90" height="78" rx="12" fill="#B83B0B" stroke="#0F0F0F" stroke-width="4.5"/>
          <path d="M688 160 V132 A25 25 0 0 1 738 132 V160" fill="none" stroke="#0F0F0F" stroke-width="8"/>
          <text x="622" y="306" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#B83B0B">✕ CHƯA MUA DÂY CHUYỀN</text>
        </g>

        <!-- Bottom Box: Code Terminal + Software Gear Reactor -->
        <g id="s08-sw" data-layout-allow-overlap>
          <rect x="440" y="534" width="365" height="296" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="478" y="576" width="146" height="114" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5"/>
          <polyline points="504,616 530,634 504,652" fill="none" stroke="#E85A1F" stroke-width="7" stroke-linecap="round"/>
          <line x1="546" y1="652" x2="594" y2="652" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
          <circle cx="710" cy="634" r="46" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <circle cx="710" cy="634" r="18" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <text x="622" y="756" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#F5C518">LÀM PHẦN MỀM TRƯỚC</text>
          <text x="622" y="796" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#EFE9D9">Gom Mi Fan trước phần cứng</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s08-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s08-p1', 6.1, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s08-fac', 1.2, { scale: 0.92 }, { scale: 1 }, 0.42);
    tl.set('#s08-lever', { svgOrigin: '235 450', rotation: -35 }, 0);
    tl.to('#s08-lever', { rotation: 135, duration: 0.65, ease: 'back.out(1.6)' }, 4.1);
    drawStroke('#s08-pipe', 4.3, 0.9);
    popIn('#s08-sw', 6.0, { scale: 0.9 }, { scale: 1 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 09 — Contain 95%: 16/08/2010 MIUI V1 & 100 Forum Users
// ---------------------------------------------------------------------------
function buildScene09() {
  return buildContainScene9x16({
    num: 9,
    still: "broll-shot-09.jpg",
    broll: "shot-09.mp4",
    pills: [
      { text: "16/08/2010 • MIUI V1", icon: "phone", t: 0.2, sfx: "pop" },
      { text: "100 NGƯỜI ĐẦU TIÊN", style: "orange", t: 8.2, sfx: "ping" },
    ],
    bottomPill: {
      text: "LẬP DIỄN ĐÀN LẮNG NGHE 100 NGƯỜI DÙNG",
      style: "green",
      icon: "check",
      t: 8.4,
    },
  });
}

// ---------------------------------------------------------------------------
// SCENE 10 — Full Motion: Orbital Radio Hub + 6 Drawn User Avatars + >100K Fans
// ---------------------------------------------------------------------------
function buildScene10() {
  const sc = S_MAP[10];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 1.8, "click");
  queueSfx(sc.start, 7.8, "ding");

  const pts = [
    [415, 130], [670, 275], [670, 565], [415, 710], [160, 565], [160, 275],
  ];
  const avatars = pts
    .map(
      ([x, y], i) => `
      <g id="s10-av-${i}" data-layout-allow-overlap transform="translate(${x},${y})">
        <circle r="54" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
        <circle cy="-12" r="16" fill="#0F0F0F"/>
        <path d="M-26,30 C-26,8 26,8 26,30" fill="#0F0F0F"/>
      </g>`
    )
    .join("");

  const body = `
    ${topPillsHtml("s10", [
      { text: "CẬP NHẬT MỖI THỨ 6" },
      { text: "> 100.000 MI FAN", style: "green" },
    ])}

    <div class="cm9-card" id="s10-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:20px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 830 900" width="830" height="900" data-layout-allow-overlap>
        <circle cx="415" cy="420" r="290" fill="none" stroke="#0F0F0F" stroke-width="5" stroke-dasharray="16 12"/>
        <circle cx="415" cy="420" r="200" fill="none" stroke="#E85A1F" stroke-width="4" stroke-dasharray="10 10"/>

        <g id="s10-hub" data-layout-allow-overlap>
          <circle cx="415" cy="420" r="126" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="372" y="348" width="86" height="62" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="415" y="388" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">THỨ 6</text>
          <text x="415" y="452" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">MIUI OTA</text>
        </g>

        ${avatars}

        <g id="s10-foot" data-layout-allow-overlap>
          <rect x="44" y="794" width="742" height="84" rx="18" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="415" y="846" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#F5C518">&gt; 100.000 MI FAN • 0 ĐIỆN THOẠI BÁN RA</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s10-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s10-p1', 7.8, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s10-hub', 0.25, { scale: 0.86 }, { scale: 1 }, 0.45, 'back.out(1.4)');
    [0,1,2,3,4,5].forEach(i => popIn('#s10-av-' + i, 1.5 + i * 0.42, { scale: 0.4 }, { scale: 1 }, 0.35, 'back.out(1.7)'));
    popIn('#s10-foot', 7.9, { y: 20 }, { y: 0 }, 0.42);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 11 — Cover 9:16: 08/2011 Steve Jobs of China & Xiaomi Mi 1
// ---------------------------------------------------------------------------
function buildScene11() {
  return buildCoverScene9x16({
    num: 11,
    videos: [
      { file: "shot-11a.mp4", start: 0, dur: 9.1 },
      { file: "shot-11b.mp4", start: 8.9, dur: 4.6 },
    ],
    objPos: "50% 35%",
    pills: [
      { text: '08/2011 • "STEVE JOBS TQ"', flag: "CN", t: 2.0, sfx: "pop" },
      { text: "XIAOMI MI 1", style: "orange", icon: "phone", t: 10.2, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 12 — Full Motion: Qualcomm Chip + 4-Drum Odometer 1.999 + Halved Price Bars
// ---------------------------------------------------------------------------
function buildScene12() {
  const sc = S_MAP[12];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 2.0, "click");
  queueSfx(sc.start, 5.8, "slam");
  queueSfx(sc.start, 9.5, "ding");

  const body = `
    ${topPillsHtml("s12", [
      { text: "1.999 TỆ (~314 USD)", icon: "cpu" },
      { text: "RẺ BẰNG 1/2 GIÁ", style: "green" },
    ])}

    <div class="cm9-card" id="s12-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <!-- Top Silicon Qualcomm Chip w/ Pins -->
        <g id="s12-chip" data-layout-allow-overlap transform="translate(150,20)">
          <line x1="80" y1="0" x2="80" y2="112" stroke="#0F0F0F" stroke-width="5"/><line x1="170" y1="0" x2="170" y2="112" stroke="#0F0F0F" stroke-width="5"/><line x1="260" y1="0" x2="260" y2="112" stroke="#0F0F0F" stroke-width="5"/><line x1="350" y1="0" x2="350" y2="112" stroke="#0F0F0F" stroke-width="5"/><line x1="440" y1="0" x2="440" y2="112" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="20" y="16" width="480" height="80" rx="14" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="260" y="66" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="27" font-weight="900">CHIP LÕI KÉP QUALCOMM</text>
        </g>

        <!-- 4-Drum Mechanical Odometer -->
        <g id="s12-odo" data-layout-allow-overlap>
          <rect x="24" y="176" width="772" height="240" rx="26" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="54" y="210" width="110" height="170" rx="16" fill="#161618"/><text id="s12-d1" x="109" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="108" font-weight="900" fill="#F5C518">1</text>
          <text x="178" y="360" font-family="Be Vietnam Pro, sans-serif" font-size="88" font-weight="900">.</text>
          <rect x="198" y="210" width="110" height="170" rx="16" fill="#161618"/><text id="s12-d2" x="253" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="108" font-weight="900" fill="#F5C518">9</text>
          <rect x="318" y="210" width="110" height="170" rx="16" fill="#161618"/><text id="s12-d3" x="373" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="108" font-weight="900" fill="#F5C518">9</text>
          <rect x="438" y="210" width="110" height="170" rx="16" fill="#161618"/><text id="s12-d4" x="493" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="108" font-weight="900" fill="#F5C518">9</text>
          <text x="676" y="280" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="46" font-weight="900">TỆ</text>
          <rect x="578" y="308" width="196" height="66" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="676" y="352" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">~314 USD</text>
        </g>

        <!-- Halved Price Comparison -->
        <g id="s12-bars" data-layout-allow-overlap>
          <rect x="24" y="510" width="380" height="90" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="214" y="566" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#EFE9D9">MI 1 • 1/2 GIÁ (1.999 TỆ)</text>
          <rect x="24" y="636" width="772" height="90" rx="16" fill="#FBF7EC" stroke="#B83B0B" stroke-width="4.5"/>
          <text x="410" y="692" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#B83B0B">iPHONE 4 / SAMSUNG (~4.000+ TỆ)</text>
          <line x1="410" y1="480" x2="410" y2="758" stroke="#B83B0B" stroke-width="6" stroke-dasharray="12 8"/>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s12-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s12-p1', 9.4, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s12-chip', 1.8, { y: -20 }, { y: 0 }, 0.4);
    popIn('#s12-odo', 5.2, { scale: 0.9 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    popIn('#s12-bars', 9.2, { y: 24 }, { y: 0 }, 0.45);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 13 — Full Motion: 3 Slashed Middlemen Icons (Shop/TV/Agency) -> Flash Sale Funnel -> Cash
// ---------------------------------------------------------------------------
function buildScene13() {
  const sc = S_MAP[13];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 6.7, "warn");
  queueSfx(sc.start, 8.8, "warn");
  queueSfx(sc.start, 10.6, "warn");
  queueSfx(sc.start, 12.2, "ping");
  queueSfx(sc.start, 19.0, "ding");

  const body = `
    ${topPillsHtml("s13", [
      { text: "FLASH SALE • MI.COM", icon: "bolt" },
      { text: "CHÁY HÀNG • 0 TỒN KHO", style: "green" },
    ])}

    <div class="cm9-card" id="s13-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #136636;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <!-- Top Row: 3 Crossed-Out Middlemen Icons -->
        <g id="s13-c1" data-layout-allow-overlap>
          <rect x="20" y="34" width="240" height="220" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
          <path d="M74 114 L92 74 H188 L206 114 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/>
          <rect x="92" y="114" width="96" height="58" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
          <line x1="48" y1="192" x2="232" y2="62" stroke="#B83B0B" stroke-width="10" stroke-linecap="round"/>
          <text x="140" y="226" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">✕ MẶT BẰNG</text>
        </g>

        <g id="s13-c2" data-layout-allow-overlap>
          <rect x="290" y="34" width="240" height="220" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="352" y="96" width="116" height="74" rx="10" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="4"/>
          <line x1="392" y1="70" x2="410" y2="96" stroke="#0F0F0F" stroke-width="4.5"/><line x1="428" y1="70" x2="410" y2="96" stroke="#0F0F0F" stroke-width="4.5"/>
          <line x1="318" y1="192" x2="502" y2="62" stroke="#B83B0B" stroke-width="10" stroke-linecap="round"/>
          <text x="410" y="226" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">✕ QUẢNG CÁO TV</text>
        </g>

        <g id="s13-c3" data-layout-allow-overlap>
          <rect x="560" y="34" width="240" height="220" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="626" y="96" width="108" height="70" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <path d="M660 96 V80 H700 V96" fill="none" stroke="#0F0F0F" stroke-width="4"/>
          <line x1="588" y1="192" x2="772" y2="62" stroke="#B83B0B" stroke-width="10" stroke-linecap="round"/>
          <text x="680" y="226" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">✕ ĐẠI LÝ</text>
        </g>

        <!-- Center Funnel Chute w/ Bolt -->
        <g id="s13-fun" data-layout-allow-overlap>
          <polygon points="140,310 680,310 500,560 320,560" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <polygon points="424,344 374,424 416,424 402,504 462,408 420,408" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="320" y="560" width="180" height="70" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
        </g>

        <!-- Bottom Instant Cash Stack + Zero Stock -->
        <g id="s13-cash" data-layout-allow-overlap>
          <rect x="64" y="660" width="692" height="190" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="104" y="700" width="120" height="90" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="164" y="762" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="48" font-weight="900">$</text>
          <text x="486" y="742" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900" fill="#EFE9D9">CHÁY HÀNG VÀI PHÚT • FOMO</text>
          <text x="486" y="794" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#F5C518">TIỀN MẶT TỨC THÌ • 0 TỒN KHO</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s13-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s13-p1', 15.0, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s13-c1', 6.5, { scale: 0.88 }, { scale: 1 }, 0.38);
    popIn('#s13-c2', 8.6, { scale: 0.88 }, { scale: 1 }, 0.38);
    popIn('#s13-c3', 10.4, { scale: 0.88 }, { scale: 1 }, 0.38);
    popIn('#s13-fun', 11.8, { y: -20, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s13-cash', 15.2, { y: 24 }, { y: 0 }, 0.45, 'back.out(1.4)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 14 — Contain 95%: Mi 2 >10M Units & Redmi (2013)
// ---------------------------------------------------------------------------
function buildScene14() {
  return buildContainScene9x16({
    num: 14,
    still: "broll-shot-14.jpg",
    broll: "shot-14.mp4",
    pills: [
      { text: "MI 2 • > 10 TRIỆU MÁY", icon: "phone", t: 3.1, sfx: "pop" },
      { text: "REDMI CẤP SỐ NHÂN", style: "pink", t: 10.2, sfx: "ding" },
    ],
    bottomPill: {
      text: "CƠN BÃO DOANH SỐ NĂM 2012 – 2013",
      style: "green",
      icon: "bolt",
      t: 5.5,
    },
  });
}

// ---------------------------------------------------------------------------
// SCENE 15 — Full Motion: Rocket Ascending Curve Smashing Samsung Barrier
// ---------------------------------------------------------------------------
function buildScene15() {
  const sc = S_MAP[15];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 5.4, "ping");
  queueSfx(sc.start, 9.6, "ding");

  const body = `
    ${topPillsHtml("s15", [
      { text: "#1 TRUNG QUỐC (2014)", flag: "CN" },
      { text: "TOP 4 TOÀN CẦU (2015)", style: "green" },
    ])}

    <div class="cm9-card" id="s15-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #0F0F0F;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <line x1="90" y1="740" x2="770" y2="740" stroke="#0F0F0F" stroke-width="7"/>
        <line x1="90" y1="80" x2="90" y2="740" stroke="#0F0F0F" stroke-width="7"/>

        <!-- Samsung Barrier Line -->
        <line x1="96" y1="430" x2="760" y2="430" stroke="#262626" stroke-width="7" stroke-dasharray="18 12"/>
        <text x="116" y="400" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#262626">SAMSUNG (#1 CŨ TẠI TRUNG QUỐC)</text>

        <!-- Ascending Rocket Growth Path -->
        <path id="s15-line" d="M 110 700 C 260 660 390 540 530 300 L 700 130" fill="none" stroke="#E85A1F" stroke-width="18" stroke-linecap="round"/>

        <!-- Rocket Icon at Top -->
        <g id="s15-rocket" data-layout-allow-overlap transform="translate(708,122) rotate(-42)">
          <polygon points="-34,-18 46,0 -34,18 -18,0" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <circle cx="0" cy="0" r="8" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        </g>

        <g id="s15-m14" data-layout-allow-overlap>
          <circle cx="530" cy="300" r="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="290" y="196" width="380" height="78" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="480" y="246" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">#1 TRUNG QUỐC (2014)</text>
        </g>

        <g id="s15-m15" data-layout-allow-overlap>
          <rect x="440" y="34" width="350" height="72" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="615" y="80" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#EFE9D9">TOP 4 TOÀN CẦU (2015)</text>
        </g>

        <text x="140" y="796" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900">2010</text>
        <text x="530" y="796" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#B83B0B">2014</text>
        <text x="720" y="796" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#136636">2015</text>
      </svg>
    </div>`;

  const js = `
    popIn('#s15-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s15-p1', 9.6, { y: -14 }, { y: 0 }, 0.36);
    drawStroke('#s15-line', 1.1, 8.2, 'power1.inOut');
    popIn('#s15-m14', 5.3, { scale: 0.8 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    popIn('#s15-rocket', 9.0, { scale: 0.6 }, { scale: 1 }, 0.4, 'back.out(1.6)');
    popIn('#s15-m15', 9.6, { scale: 0.8 }, { scale: 1 }, 0.45, 'back.out(1.6)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 16 — Full Motion (USER UPGRADE): Detailed Cracked Phone + Microchip + Conveyor + Pressure Gauge
// ---------------------------------------------------------------------------
function buildScene16() {
  const sc = S_MAP[16];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 8.5, "warn");
  queueSfx(sc.start, 15.2, "slam");
  queueSfx(sc.start, 17.5, "warn");
  queueSfx(sc.start, 22.0, "warn");

  const body = `
    ${topPillsHtml("s16", [
      { text: "KHỦNG HOẢNG CUNG ỨNG 2016", style: "orange", icon: "alert" },
      { text: "THIẾU MÀN & CHIP", style: "pink" },
    ])}

    <div class="cm9-card" id="s16-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #B83B0B;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <!-- Flashing Red Alarm Beacon -->
        <g id="s16-alarm" data-layout-allow-overlap>
          <rect x="44" y="30" width="66" height="58" rx="14" fill="#B83B0B" stroke="#0F0F0F" stroke-width="4.5"/>
          <line x1="26" y1="20" x2="42" y2="34" stroke="#B83B0B" stroke-width="5" stroke-linecap="round"/>
          <line x1="112" y1="34" x2="128" y2="20" stroke="#B83B0B" stroke-width="5" stroke-linecap="round"/>
          <text x="148" y="68" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#B83B0B">CHUỖI CUNG ỨNG QUÁ TẢI (2016)</text>
        </g>

        <!-- Crate 1: Cracked Smartphone Display Panel w/ Red X -->
        <g id="s16-c1" data-layout-allow-overlap>
          <rect x="34" y="138" width="356" height="310" rx="22" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="146" y="164" width="114" height="176" rx="16" fill="#161618" stroke="#0F0F0F" stroke-width="4.5"/>
          <rect x="158" y="180" width="90" height="134" rx="8" fill="#FBF7EC"/>
          <polyline points="172,196 218,242 180,266 226,298" fill="none" stroke="#B83B0B" stroke-width="6" stroke-linecap="round"/>
          <circle cx="272" cy="186" r="28" fill="#DC2626" stroke="#0F0F0F" stroke-width="4"/>
          <path d="M259 173 L285 199 M285 173 L259 199" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
          <text x="212" y="408" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">THIẾU MÀN HÌNH</text>
        </g>

        <!-- Crate 2: Detailed Silicon Microchip w/ Pins & Yellow Warning Triangle -->
        <g id="s16-c2" data-layout-allow-overlap>
          <rect x="430" y="138" width="356" height="310" rx="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <g transform="translate(524,166)">
            <line x1="28" y1="0" x2="28" y2="160" stroke="#0F0F0F" stroke-width="6"/><line x1="76" y1="0" x2="76" y2="160" stroke="#0F0F0F" stroke-width="6"/><line x1="124" y1="0" x2="124" y2="160" stroke="#0F0F0F" stroke-width="6"/>
            <line x1="0" y1="48" x2="156" y2="48" stroke="#0F0F0F" stroke-width="6"/><line x1="0" y1="108" x2="156" y2="108" stroke="#0F0F0F" stroke-width="6"/>
            <rect x="20" y="20" width="116" height="116" rx="16" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="5"/>
            <rect x="48" y="48" width="60" height="60" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          </g>
          <polygon points="710,162 748,224 672,224" fill="#F5C518" stroke="#0F0F0F" stroke-width="4" stroke-linejoin="round"/>
          <line x1="710" y1="184" x2="710" y2="202" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="710" cy="212" r="3" fill="#0F0F0F"/>
          <text x="608" y="408" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">THIẾU CHIP</text>
        </g>

        <!-- Metallic Conveyor Belt Track w/ Rotating Rollers -->
        <rect x="28" y="472" width="764" height="72" rx="36" fill="#161618" stroke="#0F0F0F" stroke-width="5"/>
        ` + [90, 250, 410, 570, 730].map((cx) => `<circle cx="${cx}" cy="508" r="20" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>`).join("") + `

        <!-- Overheat Redline Pressure Gauge -->
        <g id="s16-gauge" data-layout-allow-overlap>
          <rect x="34" y="576" width="356" height="292" rx="22" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 100 756 A 112 112 0 0 1 324 756" fill="none" stroke="#B83B0B" stroke-width="24" stroke-linecap="round"/>
          <path d="M 100 756 A 112 112 0 0 1 212 644" fill="none" stroke="#136636" stroke-width="24" stroke-linecap="round"/>
          <g id="s16-needle" data-layout-allow-overlap><line x1="212" y1="756" x2="122" y2="756" stroke="#0F0F0F" stroke-width="10" stroke-linecap="round"/></g>
          <circle cx="212" cy="756" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="212" y="832" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#B83B0B">ÁP LỰC 100% QUÁ TẢI</text>
        </g>

        <!-- Right Card: Consumer Trust Drop -->
        <g id="s16-drop" data-layout-allow-overlap>
          <rect x="430" y="576" width="356" height="292" rx="22" fill="#161618" stroke="#B83B0B" stroke-width="5"/>
          <polygon points="608,616 654,696 562,696" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <line x1="608" y1="642" x2="608" y2="668" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="608" cy="681" r="4" fill="#0F0F0F"/>
          <text x="608" y="762" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#F5C518">BỰC BỘI &amp; MẤT NIỀM TIN</text>
          <text x="608" y="814" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#EFE9D9">Có tiền cũng không có máy</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s16-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s16-p1', 17.3, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s16-alarm', 8.5, { scale: 0.9 }, { scale: 1 }, 0.4);
    tl.set('#s16-needle', { svgOrigin: '212 756', rotation: 0 }, 0);
    tl.to('#s16-needle', { rotation: 168, duration: 1.5, ease: 'power3.out' }, 15.0);
    popIn('#s16-c1', 17.3, { y: -26, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s16-c2', 18.1, { y: -26, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s16-drop', 21.8, { scale: 0.9 }, { scale: 1 }, 0.45);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 17 — Full Motion: Radar City Skyline + Shopfront Pins (OPPO/vivo) + IMD Article
// ---------------------------------------------------------------------------
function buildScene17() {
  const sc = S_MAP[17];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 5.0, "ping");
  queueSfx(sc.start, 10.5, "pop");

  const pins = [
    [420, 44], [640, 120], [640, 320], [420, 396], [200, 320], [200, 120],
  ];
  const shops = pins
    .map(
      ([cx, cy], i) => `
      <g id="s17-sh-${i}" data-layout-allow-overlap transform="translate(${cx - 32},${cy - 26})">
        <rect width="64" height="52" rx="9" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/>
        <path d="M-4,12 H68 L60,0 H4 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
        <rect x="20" y="24" width="24" height="28" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.5"/>
      </g>`
    )
    .join("");

  const art = buildArticleFrame9x16("art-04-imd-comeback", {
    id: "s17-art",
    left: 68,
    top: 748,
    width: 780,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s17", [
      { text: "OPPO & VIVO BAO VÂY", style: "pink", flag: "CN" },
      { text: "XIAOMI 0 TIỆM OFFLINE", style: "orange" },
    ])}

    <div class="cm9-card" id="s17-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:476px;padding:16px;box-shadow:9px 9px 0 #E85A1F;">
      <svg viewBox="0 0 840 440" width="836" height="436" data-layout-allow-overlap>
        <circle cx="420" cy="220" r="196" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4" stroke-dasharray="14 10"/>
        <circle cx="420" cy="220" r="96" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4.5"/>
        <!-- City Skyline inside inner circle -->
        <rect x="374" y="168" width="24" height="58" fill="#161618"/><rect x="404" y="148" width="28" height="78" fill="#0F0F0F"/><rect x="438" y="176" width="22" height="50" fill="#262626"/>
        <text x="420" y="266" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">ONLINE BÃO HÒA</text>
        ${shops}
        <text x="420" y="432" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="900" fill="#136636">NÔNG THÔN BAO VÂY THÀNH THỊ • &gt; 100.000 TIỆM TỈNH LẺ</text>
      </svg>
    </div>

    ${art}`;

  const js = `
    popIn('#s17-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s17-p1', 15.0, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s17-art', 1.2, { y: 24 }, { y: 0 }, 0.42);
    sweepHL('.s17-art-hl', 3.4);
    [0,1,2,3,4,5].forEach(i => popIn('#s17-sh-' + i, 4.9 + i * 0.55, { scale: 0.4 }, { scale: 1 }, 0.36, 'back.out(1.7)'));
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 18 — Contain Counterpoint + CKGSB Highlighted Newspaper
// ---------------------------------------------------------------------------
function buildScene18() {
  return buildBrollPressScene9x16({
    num: 18,
    still: "broll-shot-18.jpg",
    broll: "shot-18.mp4",
    fit: "contain",
    pills: [
      { text: "MẤT NGÔI VƯƠNG 2016", style: "pink", flag: "CN", t: 2.5, sfx: "warn" },
      { text: '"BONG BÓNG ĐÃ VỠ?"', t: 7.4, sfx: "slam" },
    ],
    article: { slug: "art-03-ckgsb-2016", tShow: 4.1, tHl: 4.7 },
  });
}

// ---------------------------------------------------------------------------
// SCENE 19 — Full Motion: Lei Jun Bust + OLED / Lens / CPU Icons
// ---------------------------------------------------------------------------
function buildScene19() {
  const sc = S_MAP[19];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 8.4, "slam");
  queueSfx(sc.start, 10.9, "click");
  queueSfx(sc.start, 14.2, "ding");

  const body = `
    ${topPillsHtml("s19", [
      { text: "01 • ĐÀM PHÁN CUNG ỨNG" },
      { text: "SAMSUNG • SONY • QCOM", style: "green" },
    ])}

    <div class="cm9-card" id="s19-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:248px;width:872px;height:960px;padding:24px;box-shadow:10px 10px 0 #E85A1F;">
      <svg viewBox="0 0 820 900" width="820" height="900" data-layout-allow-overlap>
        <!-- Lei Jun Executive Portrait Badge -->
        <g id="s19-lei" data-layout-allow-overlap>
          <circle cx="170" cy="430" r="126" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="170" cy="390" r="38" fill="#0F0F0F"/>
          <path d="M 102 496 C 102 442 238 442 238 496" fill="#0F0F0F"/>
          <text x="170" y="608" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">LÔI QUÂN</text>
          <text x="170" y="646" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#B83B0B">BÃI NHIỆM LÃNH ĐẠO CŨ</text>
        </g>

        <path id="s19-w1" d="M 296 430 C 356 430 356 170 436 170" fill="none" stroke="#136636" stroke-width="10"/>
        <path id="s19-w2" d="M 296 430 H 436" fill="none" stroke="#136636" stroke-width="10"/>
        <path id="s19-w3" d="M 296 430 C 356 430 356 690 436 690" fill="none" stroke="#136636" stroke-width="10"/>

        <!-- 3 Hardware Component Cards w/ Icons -->
        <g id="s19-s1" data-layout-allow-overlap>
          <rect x="436" y="70" width="356" height="200" rx="22" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="468" y="108" width="76" height="122" rx="12" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="664" y="156" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">SAMSUNG</text>
          <text x="664" y="198" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#136636">MÀN HÌNH OLED</text>
        </g>

        <g id="s19-s2" data-layout-allow-overlap>
          <rect x="436" y="330" width="356" height="200" rx="22" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="506" cy="430" r="42" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5"/><circle cx="506" cy="430" r="18" fill="#161618"/>
          <text x="664" y="416" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">SONY</text>
          <text x="664" y="458" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#136636">CẢM BIẾN ẢNH</text>
        </g>

        <g id="s19-s3" data-layout-allow-overlap>
          <rect x="436" y="590" width="356" height="200" rx="22" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="468" y="650" width="76" height="76" rx="12" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
          <text x="664" y="676" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900">QUALCOMM</text>
          <text x="664" y="718" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#136636">VI XỬ LÝ LÕI</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s19-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s19-p1', 12.2, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s19-lei', 8.2, { scale: 0.9 }, { scale: 1 }, 0.45);
    drawStroke('#s19-w1', 10.7, 0.7);
    drawStroke('#s19-w2', 11.0, 0.7);
    drawStroke('#s19-w3', 11.3, 0.7);
    popIn('#s19-s1', 12.1, { x: 24 }, { x: 0 }, 0.36);
    popIn('#s19-s2', 12.7, { x: 24 }, { x: 0 }, 0.36);
    popIn('#s19-s3', 13.3, { x: 24 }, { x: 0 }, 0.36);
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 20 — Cover 9:16: Mi MIX Ceramic Unibody (Patched A2)
// ---------------------------------------------------------------------------
function buildScene20() {
  return buildCoverScene9x16({
    num: 20,
    broll: "shot-20.mp4",
    objPos: "50% 45%",
    pills: [
      { text: "MI MIX • GỐM NGUYÊN KHỐI", icon: "phone", t: 7.5, sfx: "ping" },
      { text: "TRƯỚC IPHONE X 1 NĂM", style: "pink", t: 11.6, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 21 — Cover 9:16: Mi Home Retail Counterattack & #1 India
// ---------------------------------------------------------------------------
function buildScene21() {
  return buildCoverScene9x16({
    num: 21,
    videos: [
      { file: "shot-21a.mp4", start: 0, dur: 12.6 },
      { file: "shot-21b.mp4", start: 12.4, dur: 11.8 },
    ],
    objPos: "50% 45%",
    pills: [
      { text: "> 1.800 TIỆM MI HOME", icon: "home", t: 15.2, sfx: "ping" },
      { text: "#1 ẤN ĐỘ (Q1/2018)", style: "green", flag: "IN", t: 21.0, sfx: "ding" },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 22 — Contain 95%: HKEX IPO Hong Kong 07/2018
// ---------------------------------------------------------------------------
function buildScene22() {
  return buildContainScene9x16({
    num: 22,
    still: "broll-shot-22.jpg",
    broll: "shot-22.mp4",
    pills: [
      { text: "07/2018 • IPO HỒNG KÔNG", flag: "CN", t: 1.5, sfx: "pop" },
      { text: "LỜI THỀ ĐIỀU LỆ", style: "orange", t: 8.0, sfx: "slam" },
    ],
    bottomPill: {
      text: "NIÊM YẾT SÀN HKEX & GHI THẲNG VÀO ĐIỀU LỆ",
      style: "green",
      icon: "shield",
      t: 3.5,
    },
  });
}

// ---------------------------------------------------------------------------
// SCENE 23 — Full Motion: 5% Steel Lock Gauge (< 1% below 5%) + TechCrunch Highlighted
// ---------------------------------------------------------------------------
function buildScene23() {
  const sc = S_MAP[23];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 4.6, "slam");
  queueSfx(sc.start, 7.5, "ping");
  queueSfx(sc.start, 12.2, "ding");

  const art = buildArticleFrame9x16("art-05-techcrunch-5pct", {
    id: "s23-art",
    left: 68,
    top: 748,
    width: 780,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s23", [
      { text: "KHÓA TRẦN ≤ 5% / NĂM" },
      { text: "THỰC TẾ 2018 < 1%", style: "green" },
    ])}

    <div class="cm9-card" id="s23-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:476px;padding:18px;box-shadow:9px 9px 0 #136636;">
      <svg viewBox="0 0 830 436" width="830" height="436" data-layout-allow-overlap>
        <text x="415" y="42" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900">THƯỚC ĐO BIÊN LỢI NHUẬN PHẦN CỨNG</text>

        <rect x="65" y="210" width="700" height="58" rx="14" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4.5"/>
        <rect x="65" y="210" width="350" height="58" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4.5"/>

        <text x="72" y="308" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">0%</text>
        <text x="415" y="308" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#B83B0B">TRẦN 5% / NĂM</text>
        <text x="760" y="308" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">10%</text>

        <g id="s23-lock" data-layout-allow-overlap>
          <line x1="415" y1="138" x2="415" y2="278" stroke="#B83B0B" stroke-width="10" stroke-linecap="round"/>
          <rect x="335" y="82" width="160" height="54" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="415" y="118" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">KHÓA ≤ 5%</text>
        </g>

        <!-- Needle at < 1% strictly LEFT of 5% -->
        <g id="s23-act" data-layout-allow-overlap>
          <polygon points="124,205 104,170 144,170" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="40" y="82" width="240" height="78" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <text x="160" y="114" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="900" fill="#EFE9D9">THỰC TẾ 2018</text>
          <text x="160" y="146" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#F5C518">CHỈ DƯỚI 1%</text>
        </g>

        <!-- Refund Coin Circle -->
        <g id="s23-coin" data-layout-allow-overlap>
          <circle cx="670" cy="116" r="38" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="670" y="129" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="36" font-weight="900">$</text>
        </g>

        <rect x="65" y="344" width="700" height="68" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <text x="415" y="388" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900">VƯỢT 5% → HOÀN TRẢ PHẦN DƯ CHO NGƯỜI DÙNG</text>
      </svg>
    </div>

    ${art}`;

  const js = `
    popIn('#s23-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s23-p1', 12.1, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s23-art', 0.35, { y: 24 }, { y: 0 }, 0.42);
    sweepHL('.s23-art-hl', 4.3);
    popIn('#s23-lock', 4.5, { y: -22, scale: 0.86 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s23-coin', 7.3, { scale: 0.7 }, { scale: 1 }, 0.4, 'back.out(1.5)');
    popIn('#s23-act', 12.1, { y: -20, scale: 0.86 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.6)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 24 — Full Motion: Iron Prison Iceberg + Profit Siphon to Apple Vault + Kristal Lens
// ---------------------------------------------------------------------------
function buildScene24() {
  const sc = S_MAP[24];
  queueSfx(sc.start, 0.08, "whoosh");
  queueSfx(sc.start, 3.6, "slam");
  queueSfx(sc.start, 8.6, "ping");
  queueSfx(sc.start, 11.4, "warn");

  const art = buildArticleFrame9x16("art-06-kristal-5pct", {
    id: "s24-art",
    left: 68,
    top: 748,
    width: 780,
    shadow: "orange",
  });

  const body = `
    ${topPillsHtml("s24", [
      { text: "NHÀ TÙ BIÊN LỢI NHUẬN 5%", style: "orange" },
      { text: "LỢI NHUẬN → APPLE", style: "dark" },
    ])}

    <div class="cm9-card" id="s24-stage" data-layout-allow-overlap style="position:absolute;left:44px;top:244px;width:872px;height:476px;padding:18px;box-shadow:9px 9px 0 #E85A1F;">
      <svg viewBox="0 0 830 436" width="830" height="436" data-layout-allow-overlap>
        <path d="M 24 204 Q 100 184 180 204 T 340 204 T 500 204 T 660 204 T 806 204" fill="none" stroke="#136636" stroke-width="7"/>

        <!-- Surface Peak w/ Phone Stack & Prison Bars -->
        <g id="s24-surf" data-layout-allow-overlap>
          <polygon points="100,192 220,40 480,40 580,192" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="172" y="68" width="54" height="98" rx="9" fill="#161618"/>
          <line x1="158" y1="48" x2="158" y2="184" stroke="#0F0F0F" stroke-width="7"/>
          <line x1="208" y1="48" x2="208" y2="184" stroke="#0F0F0F" stroke-width="7"/>
          <line x1="258" y1="48" x2="258" y2="184" stroke="#0F0F0F" stroke-width="7"/>
          <text x="405" y="132" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900">BIÊN ≤ 5%</text>
        </g>

        <!-- Storm Cloud w/ Bolt -->
        <g id="s24-storm" data-layout-allow-overlap>
          <path d="M620 112 H766 C788 112 788 68 750 68 C742 36 680 36 672 68 C628 62 602 90 620 112 Z" fill="#161618"/>
          <polygon points="694,112 666,156 692,156 680,192 726,140 698,140" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
        </g>

        <!-- Underwater: Coin Siphon Pipe -> Dark Apple Vault -->
        <g id="s24-vault" data-layout-allow-overlap>
          <path id="s24-pipe" d="M 164 226 V 332 H 460" fill="none" stroke="#B83B0B" stroke-width="16" stroke-linecap="round"/>
          <polygon points="476,332 436,304 436,360" fill="#B83B0B"/>
          <circle cx="270" cy="332" r="28" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/><text x="270" y="343" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900">$</text>
          <rect x="492" y="236" width="292" height="172" rx="20" fill="#161618" stroke="#0F0F0F" stroke-width="5"/>
          <circle cx="554" cy="322" r="28" fill="none" stroke="#F5C518" stroke-width="5"/>
          <text x="678" y="314" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900" fill="#EFE9D9">APPLE</text>
          <text x="678" y="358" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800" fill="#F5C518">KÉT LỢI NHUẬN</text>
        </g>
      </svg>
    </div>

    ${art}`;

  const js = `
    popIn('#s24-p0', 0.06, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s24-p1', 8.5, { y: -14 }, { y: 0 }, 0.36);
    popIn('#s24-art', 0.35, { y: 24 }, { y: 0 }, 0.42);
    sweepHL('.s24-art-hl', 2.0);
    popIn('#s24-surf', 3.4, { scale: 0.92 }, { scale: 1 }, 0.42);
    popIn('#s24-vault', 8.2, { y: 20 }, { y: 0 }, 0.45);
    drawStroke('#s24-pipe', 8.5, 0.7);
    popIn('#s24-storm', 11.4, { scale: 0.85 }, { scale: 1 }, 0.4, 'back.out(1.6)');
  `;
  return wrapScene9x16(sc.num, sc.title, sc.dur, body, js);
}

export const BUILDERS_9X16_PART1 = [
  buildScene01, buildScene02, buildScene03, buildScene04,
  buildScene05, buildScene06, buildScene07, buildScene08,
  buildScene09, buildScene10, buildScene11, buildScene12,
  buildScene13, buildScene14, buildScene15, buildScene16,
  buildScene17, buildScene18, buildScene19, buildScene20,
  buildScene21, buildScene22, buildScene23, buildScene24,
];

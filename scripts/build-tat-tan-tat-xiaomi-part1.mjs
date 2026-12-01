import {
  FLAGS,
  ICONS,
  regVar,
  queueSfx,
  buildArticleFrame,
  wrapScene,
  buildWayBScene,
} from "./xiaomi-lib.mjs";

export const TIMELINE_PART1 = [
  { num: 1, title: "Nghich ly Top 1 VN 27%", start: 0.0, dur: 12.32 },
  { num: 2, title: "Xiaomi 18 Pro Max va Mijia", start: 12.32, dur: 10.47 },
  { num: 3, title: "Chip XRING O1 va O to dien", start: 22.79, dur: 10.19 },
  { num: 4, title: "Quay nguoc 04/2010 & Shopee", start: 32.98, dur: 30.05 },
  { num: 5, title: "06/04/2010 Bat chao ke", start: 63.03, dur: 14.2 },
  { num: 6, title: "Giai ma ten goi Xiaomi", start: 77.23, dur: 8.25 },
  { num: 7, title: "Nghich ly smartphone 2010", start: 85.48, dur: 24.95 },
  { num: 8, title: "Nuoc co lam phan mem truoc", start: 110.43, dur: 7.45 },
  { num: 9, title: "16/08/2010 MIUI v1 & 100 user", start: 117.88, dur: 11.05 },
  { num: 10, title: "Cap nhat Thu 6 & 100k Mi Fan", start: 128.93, dur: 14.0 },
  { num: 11, title: "08/2011 Steve Jobs TQ & Mi 1", start: 142.93, dur: 13.5 },
  { num: 12, title: "Gia 1.999 te re bang 1/2", start: 156.43, dur: 13.4 },
  { num: 13, title: "Bi quyet Flash Sale 0 ton kho", start: 169.83, dur: 21.45 },
  { num: 14, title: "Mi 2 10 trieu may & Redmi", start: 191.28, dur: 13.45 },
  { num: 15, title: "Vuot Samsung #1 TQ & Top 4", start: 204.73, dur: 12.05 },
  { num: 16, title: "Khung hoang cung ung 2016", start: 216.78, dur: 23.55 },
  { num: 17, title: "OPPO vivo danh up offline", start: 240.33, dur: 18.4 },
  { num: 18, title: "Doanh so lao doc 2016", start: 258.73, dur: 10.0 },
  { num: 19, title: "Quyet dinh 1 Dam phan cung ung", start: 268.73, dur: 15.7 },
  { num: 20, title: "Mi MIX gom nguyen khoi", start: 284.43, dur: 15.82 },
  { num: 21, title: "Chuoi Mi Home & #1 An Do", start: 300.25, dur: 24.2 },
  { num: 22, title: "IPO Hong Kong 07/2018", start: 324.45, dur: 11.0 },
  { num: 23, title: "Loi the 5% & thuc te < 1%", start: 335.45, dur: 13.9 },
  { num: 24, title: "Nha tu bien loi nhuan 5%", start: 349.35, dur: 13.0 },
];

function headerHtml(prefix, kicker, datePill, { kickerStyle = "", flags = [] } = {}) {
  const kKey = regVar(`${prefix}_kicker`, `Cảnh ${prefix.slice(1)} — Nhãn tiêu đề`, kicker);
  const dKey = regVar(`${prefix}_date`, `Cảnh ${prefix.slice(1)} — Mốc thời gian`, datePill);
  const fHtml = flags.map((f) => FLAGS[f] || "").join("");
  return `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker ${kickerStyle}" id="${prefix}-kicker" data-layout-allow-overlap data-layout-allow-occlusion>
        ${fHtml}<span data-var-text="${kKey}">${kicker}</span>
      </div>
      <div class="cm-date-pill" id="${prefix}-date" data-layout-allow-overlap data-layout-allow-occlusion>
        <span data-var-text="${dKey}">${datePill}</span>
      </div>
    </div>`;
}

// ---------------------------------------------------------------------------
// SCENE 01 — Top 1 VN 27% (+50%) + Omdia/VnEconomy real highlighted screenshot
// ---------------------------------------------------------------------------
function buildScene01(t) {
  const k1 = regVar("s01_kicker", "Cảnh 01 — Nhãn tiêu đề", "CHẤN ĐỘNG THỊ TRƯỜNG VIỆT NAM");
  const d1 = regVar("s01_date", "Cảnh 01 — Mốc thời gian", "QUÝ 3 / 2026");
  const s1_stat = regVar("s01_stat", "Cảnh 01 — Chỉ số chính", "27% THỊ PHẦN • #1 VIỆT NAM");
  const s1_yoy = regVar("s01_yoy", "Cảnh 01 — Tăng trưởng", "+50% TĂNG TRƯỞNG");
  const s1_vs = regVar("s01_vs", "Cảnh 01 — So sánh đối thủ", "VƯỢT MẶT SAMSUNG & APPLE");
  const s1_src = regVar("s01_src", "Cảnh 01 — Nguồn báo", "BÁO CÁO OMDIA / VNECONOMY");

  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 0.65, "pop");
  queueSfx(t.start, 3.6, "click");
  queueSfx(t.start, 6.8, "ping");
  queueSfx(t.start, 9.6, "ding");
  queueSfx(t.start, 10.9, "slam");

  // Build 10x10 waffle grid rects (first 27 are Xiaomi share)
  const cells = [];
  for (let r = 0; r < 10; r++) {
    for (let c = 0; c < 10; c++) {
      const idx = r * 10 + c;
      const x = 18 + c * 32;
      const y = 18 + r * 32;
      cells.push(
        `<rect id="waffle-${idx}" class="waffle-cell ${idx < 27 ? "is-xi" : ""}" x="${x}" y="${y}" width="26" height="26" rx="6" fill="#E8E1CE" stroke="#0F0F0F" stroke-width="2.2" data-layout-allow-overlap/>`
      );
    }
  }

  const art = buildArticleFrame("art-01-vneconomy", {
    id: "s01-art",
    left: 68,
    top: 120,
    width: 850,
    shadow: "orange",
  });

  const body = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker" id="s01-kicker" data-layout-allow-overlap data-layout-allow-occlusion>
        ${FLAGS.VN}<span data-var-text="${k1}">CHẤN ĐỘNG THỊ TRƯỜNG VIỆT NAM</span>
      </div>
      <div class="cm-date-pill" id="s01-date" data-layout-allow-overlap data-layout-allow-occlusion>
        <span data-var-text="${d1}">QUÝ 3 / 2026</span>
      </div>
    </div>

    ${art}

    <div class="cm-card green-shadow" id="s01-src-pill" data-layout-allow-overlap style="position:absolute;left:68px;top:698px;width:850px;display:flex;align-items:center;justify-content:space-between;padding:16px 24px;">
      <div style="display:flex;align-items:center;gap:12px;">
        ${ICONS.shield}
        <span style="font-size:24px;font-weight:900;" data-var-text="${s1_src}">BÁO CÁO OMDIA / VNECONOMY</span>
      </div>
      <span class="cm-card yellow" style="padding:6px 14px;font-size:18px;font-weight:900;box-shadow:3px 3px 0 #0F0F0F;border-width:3px;">LẦN ĐẦU TRONG LỊCH SỬ</span>
    </div>

    <div class="cm-card" id="s01-right-panel" data-layout-allow-overlap style="position:absolute;left:954px;top:120px;width:898px;height:668px;padding:28px;box-shadow:10px 10px 0 #0F0F0F;display:flex;flex-direction:column;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:28px;">
        <svg viewBox="0 0 356 356" width="340" height="340" data-layout-allow-overlap style="flex-shrink:0;background:#FBF7EC;border:4px solid #0F0F0F;border-radius:18px;">
          ${cells.join("")}
        </svg>
        <div style="display:flex;flex-direction:column;gap:18px;flex:1;">
          <div class="cm-card yellow" id="s01-badge-27" data-layout-allow-overlap style="padding:18px 22px;box-shadow:6px 6px 0 #0F0F0F;">
            <div style="font-size:58px;font-weight:900;line-height:1.05;color:#0F0F0F;">27%</div>
            <div style="font-size:22px;font-weight:900;margin-top:6px;" data-var-text="${s1_stat}">27% THỊ PHẦN • #1 VIỆT NAM</div>
          </div>
          <div class="cm-card green" id="s01-badge-50" data-layout-allow-overlap style="padding:18px 22px;box-shadow:6px 6px 0 #0F0F0F;">
            <div style="font-size:46px;font-weight:900;line-height:1.05;">+50%</div>
            <div style="font-size:21px;font-weight:800;margin-top:4px;" data-var-text="${s1_yoy}">+50% TĂNG TRƯỞNG</div>
          </div>
        </div>
      </div>

      <div id="s01-podium" data-layout-allow-overlap style="display:flex;align-items:center;gap:14px;padding:16px 20px;background:#EFE9D9;border:4px solid #0F0F0F;border-radius:16px;">
        <div class="cm-card" style="background:#E85A1F;color:#0F0F0F;padding:12px 18px;box-shadow:4px 4px 0 #0F0F0F;display:flex;align-items:center;gap:10px;flex:1.25;">
          ${FLAGS.VN}
          <div>
            <div style="font-size:15px;font-weight:900;">HẠNG #1</div>
            <div style="font-size:24px;font-weight:900;">XIAOMI (27%)</div>
          </div>
        </div>
        <div style="font-size:28px;font-weight:900;color:#B83B0B;">&#9658;</div>
        <div class="cm-card" style="padding:12px 18px;box-shadow:4px 4px 0 #0F0F0F;flex:1;opacity:0.85;">
          <div style="font-size:15px;font-weight:800;color:#262626;" data-var-text="${s1_vs}">VƯỢT MẶT SAMSUNG &amp; APPLE</div>
          <div style="font-size:21px;font-weight:900;margin-top:2px;">SAMSUNG &bull; APPLE</div>
        </div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card orange" id="s01-foot" data-layout-allow-overlap style="flex:1;max-width:1100px;padding:16px 26px;text-align:center;font-size:28px;font-weight:900;">
        TỪ "GIÁ RẺ CẤU HÌNH CAO" LÊN ĐỈNH #1 SMARTPHONE VIỆT NAM
      </div>
    </div>`;

  const js = `
    popIn('#s01-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s01-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s01-art', 0.35, { x: -30, scale: 0.95 }, { x: 0, scale: 1 }, 0.45, 'power3.out');
    popIn('#s01-src-pill', 0.85, { y: 18 }, { y: 0 }, 0.38);
    popIn('#s01-right-panel', 0.50, { x: 30, scale: 0.96 }, { x: 0, scale: 1 }, 0.45, 'power3.out');
    sweepHL('.s01-art-hl', 3.4);

    // Light up 27 Xiaomi squares on waffle grid around "27%" (6.8s)
    const xiCells = qa('.waffle-cell.is-xi');
    xiCells.forEach((cell, idx) => {
      tl.to(cell, { fill: '#E85A1F', duration: 0.14, ease: 'power1.out' }, 6.45 + idx * 0.032);
    });
    popIn('#s01-badge-27', 6.8, { scale: 0.86 }, { scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s01-badge-50', 9.4, { scale: 0.86 }, { scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s01-podium', 10.6, { y: 20, scale: 0.95 }, { y: 0, scale: 1 }, 0.38, 'back.out(1.4)');
    popIn('#s01-foot', 1.8, { y: 22 }, { y: 0 }, 0.40);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 02 — Way B: Xiaomi 18 Pro Max vs iPhone & Mijia (Patched A1)
// ---------------------------------------------------------------------------
function buildScene02(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-02a.mp4", start: 0, dur: 8.6 },
      { file: "shot-02b.mp4", start: 8.4, dur: 2.07 },
    ],
    kicker: "LỘT XÁC ĐỊNH VỊ THƯƠNG HIỆU",
    datePill: "2026",
    flags: ["VN"],
    shadow: "orange",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-02-vnexpress-18promax",
      right: 68,
      top: 112,
      width: 730,
      shadow: "ink",
      tShow: 4.5,
      tHl: 5.2,
    },
    cornerBadges: [
      {
        text: "XIAOMI 18 PRO MAX • GIÁ NGANG IPHONE",
        top: 642,
        left: 90,
        bg: "#F5C518",
        icon: "phone",
        t: 5.1,
        sfx: "ping",
      },
      {
        text: "PHỦ KÍN GIA DỤNG MIJIA",
        top: 642,
        right: 90,
        bg: "#F06CA8",
        icon: "home",
        t: 8.45,
        sfx: "pop",
      },
    ],
    bottomCards: [
      {
        title: "TỪ MÁC 'GIÁ RẺ CẤU HÌNH CAO'",
        sub: "Định kiến cũ kỹ từ thập kỷ trước",
        variant: "green-shadow",
        t: 1.8,
      },
      {
        title: "FLAGSHIP NGANG GIÁ IPHONE",
        sub: "Xiaomi 18 Pro Max hai màn hình",
        variant: "yellow",
        t: 5.3,
      },
      {
        title: "GIA DỤNG THÔNG MINH MIJIA",
        sub: "Tủ lạnh • Máy giặt • Điều hòa",
        variant: "pink",
        t: 8.6,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 03 — Way B: Chip XRING O1 + >50k EVs + 1 Bat chao ke Bac Kinh
// ---------------------------------------------------------------------------
function buildScene03(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-03a.mp4", start: 0, dur: 2.0 },
      { file: "shot-03b.mp4", start: 1.9, dur: 3.4 },
      { file: "shot-03c.mp4", start: 5.15, dur: 5.04 },
    ],
    kicker: "TỪ SILICON ĐẾN BỐN BÁNH XE",
    datePill: "10 / 2026",
    shadow: "green",
    winRect: { left: 190, top: 108, width: 1320, height: 742 },
    cornerBadges: [
      {
        text: "CHIP TỰ LÀM XRING O1",
        top: 134,
        left: 88,
        bg: "#F5C518",
        icon: "cpu",
        t: 0.38,
        sfx: "pop",
      },
      {
        text: "> 50.000 Ô TÔ ĐIỆN (10/2026)",
        top: 230,
        right: 68,
        bg: "#136636",
        icon: "car",
        t: 2.35,
        sfx: "ping",
      },
    ],
    stamp: {
      text: "KHỞI NGUỒN: 1 BÁT CHÁO KÊ (BẮC KINH • -16 NĂM)",
      top: 720,
      left: 340,
      rot: -3,
      color: "#B83B0B",
      t: 7.4,
      sfx: "slam",
    },
    bottomCards: [
      {
        title: "TOÀN BỘ ĐẾ CHẾ KHỞI ĐẦU TỪ 06/04/2010",
        sub: "Một văn phòng nhỏ tại Bắc Kinh với đúng 1 bát cháo kê",
        icon: "bowl",
        variant: "yellow",
        maxWidth: 1080,
        t: 7.6,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 04 — Full Motion (Ad-lib B1): Rewind 2026 -> 04/2010, Multi-source, No Sponsor, Shopee
// ---------------------------------------------------------------------------
function buildScene04(t) {
  const s_title = regVar("s04_title", "Cảnh 04 — Tiêu đề", "QUAY NGƯỢC DÒNG THỜI GIAN");
  const s_nospon = regVar("s04_nospon", "Cảnh 04 — Cam kết độc lập", "KHÔNG NHẬN TÀI TRỢ TỪ XIAOMI");
  const s_shop = regVar("s04_shop", "Cảnh 04 — YouTube Shopping", "YOUTUBE SHOPPING × SHOPEE");

  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 1.5, "click");
  queueSfx(t.start, 7.8, "swipe");
  queueSfx(t.start, 13.8, "slam");
  queueSfx(t.start, 18.0, "whoosh");
  queueSfx(t.start, 22.3, "ding");

  const body = `
    ${headerHtml("s04", "LỜI MỞ ĐẦU & MINH BẠCH", "2026 ← 04/2010", { flags: ["VN"] })}

    <!-- LEFT COLUMN: Mechanical Rewind Pocket Watch + Multi-Source Stack -->
    <div class="cm-card" id="s04-left" data-layout-allow-overlap style="position:absolute;left:68px;top:116px;width:856px;height:790px;padding:26px;box-shadow:10px 10px 0 #E85A1F;display:flex;flex-direction:column;justify-content:space-between;">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <span style="font-size:30px;font-weight:900;" data-var-text="${s_title}">QUAY NGƯỢC DÒNG THỜI GIAN</span>
        <span class="cm-card yellow" style="padding:6px 14px;font-size:20px;font-weight:900;box-shadow:3px 3px 0 #0F0F0F;border-width:3px;">16 NĂM LỊCH SỬ</span>
      </div>

      <div style="display:flex;justify-content:center;align-items:center;position:relative;" data-layout-allow-overlap>
        <svg viewBox="0 0 420 380" width="420" height="360" data-layout-allow-overlap>
          <text x="210" y="28" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#B83B0B">2026 ← 04 / 2010</text>
          <!-- Winding crown -->
          <rect x="192" y="48" width="36" height="20" rx="6" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="210" cy="212" r="140" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="4"/>
          <circle cx="210" cy="212" r="130" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <!-- Outer tick marks -->
          <circle cx="210" cy="212" r="114" fill="none" stroke="#0F0F0F" stroke-width="3" stroke-dasharray="4 14"/>
          <!-- Counter-clockwise rewind arc -->
          <path id="s04-rewind-arc" d="M 300 160 A 104 104 0 1 0 300 264" fill="none" stroke="#E85A1F" stroke-width="8" stroke-linecap="round"/>
          <polygon points="300,264 282,246 314,242" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
          <!-- Hands spinning counter-clockwise -->
          <g id="s04-hand-min" data-layout-allow-overlap>
            <line x1="210" y1="212" x2="210" y2="122" stroke="#0F0F0F" stroke-width="7" stroke-linecap="round"/>
          </g>
          <g id="s04-hand-hr" data-layout-allow-overlap>
            <line x1="210" y1="212" x2="268" y2="178" stroke="#136636" stroke-width="9" stroke-linecap="round"/>
          </g>
          <circle cx="210" cy="212" r="11" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="210" y="286" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#136636">04 / 2010</text>
        </svg>
      </div>

      <div id="s04-sources" data-layout-allow-overlap style="display:flex;gap:14px;">
        <div class="cm-card yellow" style="flex:1;padding:14px 18px;box-shadow:5px 5px 0 #0F0F0F;">
          <div style="font-size:21px;font-weight:900;">TỔNG HỢP ĐA NGUỒN</div>
          <div class="cm-sub" style="margin-top:4px;font-size:17px;">Báo cáo tài chính • Tư liệu báo chí</div>
        </div>
        <div class="cm-card pink" id="s04-comment-box" data-layout-allow-overlap style="flex:1;padding:14px 18px;box-shadow:5px 5px 0 #0F0F0F;">
          <div style="font-size:21px;font-weight:900;">ĐÍNH CHÍNH Ở COMMENT</div>
          <div class="cm-sub" style="margin-top:4px;font-size:17px;">Góp ý thêm bên dưới video</div>
        </div>
      </div>
    </div>

    <!-- RIGHT COLUMN: Independence Seal + YouTube Shopping x Shopee Cursor Mockup -->
    <div style="position:absolute;left:956px;top:116px;width:896px;height:790px;display:flex;flex-direction:column;justify-content:space-between;" data-layout-allow-overlap>
      <div class="cm-card orange" id="s04-nospon-card" data-layout-allow-overlap style="padding:20px 26px;box-shadow:8px 8px 0 #0F0F0F;display:flex;align-items:center;justify-content:space-between;">
        <div style="display:flex;align-items:center;gap:14px;">
          ${ICONS.shield}
          <div>
            <div style="font-size:28px;font-weight:900;" data-var-text="${s_nospon}">KHÔNG NHẬN TÀI TRỢ TỪ XIAOMI</div>
            <div class="cm-sub" style="font-size:19px;">Phân tích độc lập 100% — Không bên thứ ba chi phối</div>
          </div>
        </div>
      </div>

      <div class="cm-card" id="s04-yt-frame" data-layout-allow-overlap style="flex:1;margin-top:20px;padding:24px;box-shadow:10px 10px 0 #136636;display:flex;flex-direction:column;justify-content:space-between;position:relative;">
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <span style="font-size:24px;font-weight:900;" data-var-text="${s_shop}">YOUTUBE SHOPPING × SHOPEE</span>
          <span class="cm-card yellow" style="padding:6px 14px;font-size:18px;font-weight:900;box-shadow:3px 3px 0 #0F0F0F;border-width:3px;">VOUCHER ĐỘC QUYỀN</span>
        </div>

        <svg viewBox="0 0 820 420" width="820" height="410" data-layout-allow-overlap>
          <!-- Player screen -->
          <rect x="20" y="16" width="780" height="368" rx="18" fill="#161618" stroke="#0F0F0F" stroke-width="5"/>
          <!-- Play emblem -->
          <polygon points="390,145 390,215 450,180" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4" stroke-linejoin="round"/>
          <!-- Seek bar -->
          <rect x="44" y="284" width="732" height="10" rx="5" fill="#3A3A3D"/>
          <rect x="44" y="284" width="260" height="10" rx="5" fill="#E85A1F"/>
          <!-- Bottom-left Shopping Bag Tag Button -->
          <g id="s04-shop-btn" data-layout-allow-overlap>
            <rect x="44" y="310" width="380" height="54" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <path d="M68 328 H76 L80 347 H98 L101 334 H78" fill="none" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
            <text x="114" y="344" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900" fill="#0F0F0F">XEM SẢN PHẨM • SHOPEE</text>
          </g>
          <!-- Voucher pop badge inside mockup -->
          <g id="s04-voucher-pop" data-layout-allow-overlap>
            <rect x="456" y="210" width="320" height="150" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/>
            <text x="616" y="258" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#0F0F0F">VOUCHER ĐỘC QUYỀN</text>
            <text x="616" y="294" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800" fill="#0F0F0F">YOUTUBE × SHOPEE</text>
            <text x="616" y="330" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#0F0F0F">ẤN LINK ĐỂ ỦNG HỘ KÊNH</text>
          </g>
          <!-- Animated Cursor -->
          <g id="s04-cursor" data-layout-allow-overlap>
            <polygon points="0,0 0,34 10,25 18,40 24,37 16,22 29,21" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/>
          </g>
        </svg>

        <div style="font-size:21px;font-weight:800;text-align:center;color:#136636;">
          CHỈ CẦN ẤN VÀO LINK Ở GÓC DƯỚI LÀ ĐÃ ỦNG HỘ KÊNH RỒI
        </div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s04-start-pill" data-layout-allow-overlap style="max-width:760px;padding:12px 30px;text-align:center;font-size:24px;font-weight:900;">
        BẮT ĐẦU HÀNH TRÌNH TỪ BẮC KINH THÁNG 04 / 2010
      </div>
    </div>`;

  const js = `
    popIn('#s04-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s04-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s04-left', 0.25, { x: -24 }, { x: 0 }, 0.45);
    drawStroke('#s04-rewind-arc', 1.4, 1.2, 'power2.out');
    // Rewind clock hands COUNTER-CLOCKWISE (negative degrees!)
    tl.set(['#s04-hand-min', '#s04-hand-hr'], { svgOrigin: '210 212' }, 0);
    tl.to('#s04-hand-min', { rotation: -720, duration: 3.4, ease: 'power2.inOut' }, 1.4);
    tl.to('#s04-hand-hr', { rotation: -180, duration: 3.4, ease: 'power2.inOut' }, 1.4);

    popIn('#s04-sources', 7.6, { y: 20 }, { y: 0 }, 0.42);
    popIn('#s04-comment-box', 11.4, { scale: 0.9 }, { scale: 1 }, 0.38, 'back.out(1.6)');
    popIn('#s04-nospon-card', 13.7, { scale: 0.92, y: -14 }, { scale: 1, y: 0 }, 0.45, 'back.out(1.5)');
    popIn('#s04-yt-frame', 16.5, { y: 26, scale: 0.95 }, { y: 0, scale: 1 }, 0.48);

    // Cursor glides from center-top of screen down-left to Shopping button
    tl.set('#s04-cursor', { x: 640, y: 120, autoAlpha: 0 }, 0);
    tl.to('#s04-cursor', { autoAlpha: 1, duration: 0.25 }, 17.8);
    tl.to('#s04-cursor', { x: 260, y: 332, duration: 1.5, ease: 'power2.inOut' }, 18.0);
    // Click ripple & voucher popup at 22.0s
    tl.to('#s04-shop-btn', { scale: 0.94, transformOrigin: '234px 337px', duration: 0.12 }, 22.0);
    tl.to('#s04-shop-btn', { scale: 1, duration: 0.2, ease: 'back.out(2)' }, 22.15);
    popIn('#s04-voucher-pop', 22.25, { scale: 0.78, y: 20 }, { scale: 1, y: 0 }, 0.45, 'back.out(1.6)');
    popIn('#s04-start-pill', 28.0, { y: 18 }, { y: 0 }, 0.38);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 05 — Way B: 06/04/2010 Beijing, Lei Jun 40yo + 7 Co-founders + Bowl
// ---------------------------------------------------------------------------
function buildScene05(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-05.mp4",
    kicker: "KHỞI NGUỒN TẠI BẮC KINH",
    datePill: "06 / 04 / 2010",
    flags: ["CN"],
    shadow: "orange",
    winRect: { left: 68, top: 108, width: 1200, height: 675 },
    sideCards: [
      {
        title: "LÔI QUÂN • 40 TUỔI",
        sub: "Doanh nhân phần mềm tự do tài chính sau IPO Kingsoft",
        top: 112,
        right: 68,
        width: 560,
        variant: "orange-shadow",
        t: 3.7,
        sfx: "pop",
      },
      {
        title: "CÙNG 7 CỘNG SỰ ĐỒNG SÁNG LẬP",
        sub: "Văn phòng khiêm tốn tại Bắc Kinh",
        top: 326,
        right: 68,
        width: 560,
        variant: "yellow",
        t: 9.5,
        sfx: "click",
      },
      {
        title: "NÂNG BÁT CHÁO KÊ KHAI TRƯƠNG",
        sub: "Khởi động startup mang tên Xiaomi",
        icon: "bowl",
        top: 520,
        right: 68,
        width: 560,
        variant: "green",
        t: 10.8,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "NGÀY 06 THÁNG 04 NĂM 2010 — HẠT GIỐNG ĐẦU TIÊN TẠI BẮC KINH",
        icon: "bowl",
        variant: "green-shadow",
        maxWidth: 1120,
        t: 0.4,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 06 — Full Motion (#31 character-dossier-card): Decoding 小米 XIAOMI
// ---------------------------------------------------------------------------
function buildScene06(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 2.0, "pop");
  queueSfx(t.start, 5.1, "click");
  queueSfx(t.start, 6.2, "ding");

  const body = `
    ${headerHtml("s06", "Ý NGHĨA TÊN GỌI THƯƠNG HIỆU", "TIỂU MỄ & MI", { flags: ["CN"] })}

    <svg viewBox="0 0 1920 900" width="1920" height="900" style="position:absolute;left:0;top:110px;" data-layout-allow-overlap>
      <path id="s06-line-l" d="M 960 220 C 760 220 740 430 560 470" fill="none" stroke="#0F0F0F" stroke-width="6" stroke-linecap="round"/>
      <path id="s06-line-r1" d="M 960 220 C 1150 220 1160 320 1280 320" fill="none" stroke="#E85A1F" stroke-width="6" stroke-linecap="round"/>
      <path id="s06-line-r2" d="M 960 220 C 1150 220 1160 560 1280 560" fill="none" stroke="#136636" stroke-width="6" stroke-linecap="round"/>
    </svg>

    <div class="cm-card orange" id="s06-hub" data-layout-allow-overlap style="position:absolute;left:700px;top:150px;width:520px;text-align:center;padding:24px 30px;box-shadow:10px 10px 0 #0F0F0F;z-index:10;">
      <div style="font-size:66px;font-weight:900;letter-spacing:0.03em;">小米 &bull; XIAOMI</div>
      <div style="font-size:22px;font-weight:800;margin-top:6px;">HAI TẦNG Ý NGHĨA CỐT LÕI</div>
    </div>

    <div class="cm-card yellow" id="s06-left" data-layout-allow-overlap style="position:absolute;left:110px;top:430px;width:580px;padding:28px;box-shadow:10px 10px 0 #0F0F0F;">
      <div style="display:flex;align-items:center;gap:14px;">
        ${ICONS.bowl}
        <div style="font-size:38px;font-weight:900;">TIỂU MỄ = HẠT KÊ NHỎ</div>
      </div>
      <div style="font-size:24px;font-weight:700;margin-top:14px;line-height:1.3;">
        Triết lý khiêm nhường: khởi đầu nhỏ bé nhưng sức sống bền bỉ, nhân rộng thành cánh đồng.
      </div>
    </div>

    <div class="cm-card" id="s06-r1" data-layout-allow-overlap style="position:absolute;left:1210px;top:330px;width:600px;padding:26px;box-shadow:9px 9px 0 #E85A1F;">
      <div style="font-size:18px;font-weight:900;color:#B83B0B;">CHỮ "MI" THỨ NHẤT</div>
      <div style="font-size:38px;font-weight:900;margin-top:6px;">MOBILE INTERNET</div>
      <div class="cm-sub" style="margin-top:8px;font-size:21px;">Đặt cược toàn lực vào kỷ nguyên Internet di động.</div>
    </div>

    <div class="cm-card green" id="s06-r2" data-layout-allow-overlap style="position:absolute;left:1210px;top:575px;width:600px;padding:26px;box-shadow:9px 9px 0 #0F0F0F;">
      <div style="font-size:18px;font-weight:900;color:#F5C518;">CHỮ "MI" THỨ HAI</div>
      <div style="font-size:38px;font-weight:900;margin-top:6px;">MISSION IMPOSSIBLE</div>
      <div class="cm-sub" style="margin-top:8px;font-size:21px;">Nhiệm vụ bất khả thi: thách thức mọi gã khổng lồ.</div>
    </div>`;

  const js = `
    popIn('#s06-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s06-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s06-hub', 0.25, { scale: 0.88 }, { scale: 1 }, 0.45, 'back.out(1.4)');
    drawStroke('#s06-line-l', 1.8, 0.7);
    popIn('#s06-left', 2.0, { x: -30, scale: 0.94 }, { x: 0, scale: 1 }, 0.45, 'back.out(1.4)');
    drawStroke('#s06-line-r1', 5.0, 0.6);
    popIn('#s06-r1', 5.8, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.42, 'back.out(1.4)');
    drawStroke('#s06-line-r2', 6.4, 0.6);
    popIn('#s06-r2', 7.0, { x: 30, scale: 0.94 }, { x: 0, scale: 1 }, 0.42, 'back.out(1.4)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 07 — Full Motion (#11 balance-scale-vs): 2010 Smartphone Paradox
// ---------------------------------------------------------------------------
function buildScene07(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 5.8, "slam");
  queueSfx(t.start, 11.7, "warn");
  queueSfx(t.start, 17.5, "ping");
  queueSfx(t.start, 21.1, "ding");

  const body = `
    ${headerHtml("s07", "NGHỊCH LÝ THỊ TRƯỜNG SMARTPHONE", "NĂM 2010")}

    <svg viewBox="0 0 1920 760" width="1920" height="760" style="position:absolute;left:0;top:70px;" data-layout-allow-overlap>
      <!-- Center Pillar -->
      <polygon points="910,660 1010,660 980,580 940,580" fill="#0F0F0F"/>
      <rect x="946" y="210" width="28" height="390" rx="8" fill="#0F0F0F"/>
      <rect x="780" y="655" width="360" height="24" rx="12" fill="#0F0F0F"/>

      <!-- Tilting Balance Beam & Pans inside rotating group -->
      <g id="s07-beam" data-layout-allow-overlap>
        <rect x="330" y="208" width="1260" height="20" rx="10" fill="#0F0F0F"/>
        <circle cx="960" cy="218" r="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>

        <!-- Left Pan (Luxury High Price) -->
        <line x1="410" y1="228" x2="310" y2="395" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="410" y1="228" x2="510" y2="395" stroke="#0F0F0F" stroke-width="5"/>
        <path d="M 270 395 H 550 C 530 440 290 440 270 395 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <rect id="s07-left-card" x="230" y="295" width="360" height="100" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5" data-layout-allow-overlap/>
        <text x="410" y="335" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">iPHONE 4 • HTC • SAMSUNG</text>
        <text x="410" y="370" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#B83B0B">GIÁ XA XỈ TRÊN TRỜI</text>

        <!-- Right Pan (Cheap Laggy Domestic) -->
        <line x1="1510" y1="228" x2="1410" y2="395" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="1510" y1="228" x2="1610" y2="395" stroke="#0F0F0F" stroke-width="5"/>
        <path d="M 1370 395 H 1650 C 1630 440 1390 440 1370 395 Z" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
        <rect id="s07-right-card" x="1330" y="295" width="360" height="100" rx="16" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5" data-layout-allow-overlap/>
        <text x="1510" y="335" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">NỘI ĐỊA GIÁ RẺ</text>
        <text x="1510" y="370" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#B83B0B">DÙNG VÀI THÁNG GIẬT LAG</text>
      </g>
    </svg>

    <div class="cm-card orange" id="s07-gap-card" data-layout-allow-overlap style="position:absolute;left:530px;top:605px;width:860px;padding:24px 32px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;z-index:12;">
      <div style="font-size:20px;font-weight:900;">KHOẢNG TRỐNG KHỔNG LỒ LÔI QUÂN NHÌN THẤY</div>
      <div style="font-size:36px;font-weight:900;margin-top:6px;">CẤU HÌNH FLAGSHIP • GIÁ DỄ TIẾP CẬN</div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card green" id="s07-bot" data-layout-allow-overlap style="max-width:1050px;padding:15px 28px;font-size:24px;font-weight:900;text-align:center;">
        MỞ RA ĐẠI DƯƠNG XANH GIỮA HÀNG XA XỈ VÀ HÀNG KÉM CHẤT LƯỢNG
      </div>
    </div>`;

  const js = `
    popIn('#s07-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s07-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    tl.set('#s07-beam', { svgOrigin: '960 218', rotation: 0 }, 0);
    // Tilt left down when luxury side weighs in
    tl.to('#s07-beam', { rotation: -10, duration: 0.7, ease: 'back.out(1.4)' }, 5.7);
    // Tilt right slightly as laggy side weighs in
    tl.to('#s07-beam', { rotation: 6, duration: 0.7, ease: 'back.out(1.4)' }, 11.6);
    // Balance horizontally when Xiaomi gap solution locks in
    tl.to('#s07-beam', { rotation: 0, duration: 0.8, ease: 'elastic.out(1, 0.5)' }, 17.5);
    popIn('#s07-gap-card', 17.5, { scale: 0.82, y: 30 }, { scale: 1, y: 0 }, 0.5, 'back.out(1.5)');
    popIn('#s07-bot', 21.0, { y: 20 }, { y: 0 }, 0.42);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 08 — Full Motion (#7 svg-pipeline-machine): Lock Hardware, Software First
// ---------------------------------------------------------------------------
function buildScene08(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 1.35, "warn");
  queueSfx(t.start, 4.2, "click");
  queueSfx(t.start, 6.3, "ding");

  const body = `
    ${headerHtml("s08", "NƯỚC CỜ THIÊN TÀI 2010", "CHIẾN LƯỢC KHÁC BIỆT")}

    <svg viewBox="0 0 1920 740" width="1920" height="740" style="position:absolute;left:0;top:125px;" data-layout-allow-overlap>
      <!-- Left Input Hub -->
      <rect x="90" y="290" width="320" height="160" rx="22" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
      <text x="250" y="362" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">STARTUP XIAOMI</text>
      <text x="250" y="402" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#B83B0B">NGÃ RẼ 2010</text>

      <!-- Pipe Junction -->
      <path d="M 410 370 H 680" stroke="#0F0F0F" stroke-width="14" stroke-linecap="round"/>
      <!-- Upper Branch: Hardware Factory (Locked) -->
      <path d="M 680 370 C 780 370 780 175 940 175 H 1120" fill="none" stroke="#9A9484" stroke-width="14" stroke-dasharray="18 14"/>
      <rect x="1120" y="95" width="660" height="160" rx="22" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
      <text x="1450" y="162" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#262626">MUA NHÀ MÁY PHẦN CỨNG</text>
      <text x="1450" y="205" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#B83B0B">✕ TỐN VỐN KHỔNG LỒ • CHẬM CHÂN</text>

      <!-- Red Padlock Stamp on Upper Branch -->
      <g id="s08-lock" data-layout-allow-overlap>
        <rect x="880" y="122" width="180" height="106" rx="16" fill="#FBF7EC" stroke="#B83B0B" stroke-width="5"/>
        <text x="970" y="185" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#B83B0B">KHÓA LẠI</text>
      </g>

      <!-- Lower Branch: Software First (Active Green/Orange Flow) -->
      <path id="s08-sw-pipe" d="M 680 370 C 780 370 780 565 940 565 H 1120" fill="none" stroke="#136636" stroke-width="16" stroke-linecap="round"/>
      <!-- Lever Hub -->
      <circle cx="680" cy="370" r="34" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
      <g id="s08-lever" data-layout-allow-overlap>
        <line x1="680" y1="370" x2="680" y2="270" stroke="#E85A1F" stroke-width="12" stroke-linecap="round"/>
        <circle cx="680" cy="264" r="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
      </g>

      <g id="s08-sw-box" data-layout-allow-overlap>
        <rect x="1120" y="475" width="660" height="185" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
        <text x="1450" y="546" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="38" font-weight="900" fill="#F5C518">01 • LÀM PHẦN MỀM TRƯỚC</text>
        <text x="1450" y="598" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="800" fill="#EFE9D9">Gom cộng đồng trước khi sản xuất máy</text>
      </g>
    </svg>`;

  const js = `
    popIn('#s08-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s08-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s08-lock', 1.3, { scale: 1.4 }, { scale: 1 }, 0.36, 'back.out(1.6)');
    tl.set('#s08-lever', { svgOrigin: '680 370', rotation: -35 }, 0);
    tl.to('#s08-lever', { rotation: 135, duration: 0.65, ease: 'back.out(1.6)' }, 4.2);
    drawStroke('#s08-sw-pipe', 4.4, 0.9, 'power2.out');
    popIn('#s08-sw-box', 6.1, { scale: 0.9, x: 24 }, { scale: 1, x: 0 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 09 — Way B: 16/08/2010 MIUI v1 & 100 First Forum Users
// ---------------------------------------------------------------------------
function buildScene09(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-09.mp4",
    kicker: "PHÁT PHÁO ĐẦU TIÊN: MIUI V1",
    datePill: "16 / 08 / 2010",
    shadow: "green",
    winRect: { left: 150, top: 108, width: 1200, height: 720 },
    sideCards: [
      {
        title: "ROM TÙY BIẾN ANDROID",
        sub: "Giao diện mượt mà & dễ sử dụng",
        top: 130,
        right: 68,
        width: 470,
        variant: "yellow",
        t: 3.1,
        sfx: "pop",
      },
      {
        title: "DIỄN ĐÀN LẮNG NGHE",
        sub: "Đúng 100 người dùng đầu tiên",
        top: 340,
        right: 68,
        width: 470,
        variant: "green",
        t: 8.4,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "16/08/2010 — TUNG MIUI V1 & XÂY CỘNG ĐỒNG TỪ 100 NGƯỜI ĐẦU TIÊN",
        icon: "check",
        variant: "orange-shadow",
        maxWidth: 1120,
        t: 1.5,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 10 — Full Motion (#12 constellation-flowchart): Orange Friday & >100k Mi Fan
// ---------------------------------------------------------------------------
function buildScene10(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 1.8, "click");
  queueSfx(t.start, 7.8, "ding");
  queueSfx(t.start, 12.2, "slam");

  const items = [
    { x: 180, y: 170, label: "YÊU CẦU GIAO DIỆN" },
    { x: 180, y: 400, label: "TỐI ƯU PIN" },
    { x: 180, y: 630, label: "TÍNH NĂNG MỚI" },
    { x: 1370, y: 170, label: "FONT & NGÔN NGỮ" },
    { x: 1370, y: 400, label: "CỬA HÀNG THEME" },
    { x: 1370, y: 630, label: "BẢO MẬT & TỐC ĐỘ" },
  ];

  const nodesHtml = items
    .map(
      (it, idx) => `
    <div class="cm-card" id="s10-n-${idx}" data-layout-allow-overlap style="position:absolute;left:${it.x}px;top:${it.y}px;width:360px;padding:18px 22px;text-align:center;font-size:24px;font-weight:900;box-shadow:6px 6px 0 #0F0F0F;">
      ${it.label}
    </div>`
    )
    .join("");

  const body = `
    ${headerHtml("s10", "CHIẾN THUẬT CẬP NHẬT HÀNG TUẦN", "ORANGE FRIDAY")}

    <svg viewBox="0 0 1920 820" width="1920" height="820" style="position:absolute;left:0;top:95px;" data-layout-allow-overlap>
      <path id="s10-p0" d="M 540 115 L 740 315" stroke="#E85A1F" stroke-width="5" fill="none"/>
      <path id="s10-p1" d="M 540 345 L 740 345" stroke="#E85A1F" stroke-width="5" fill="none"/>
      <path id="s10-p2" d="M 540 575 L 740 375" stroke="#E85A1F" stroke-width="5" fill="none"/>
      <path id="s10-p3" d="M 1370 115 L 1180 315" stroke="#136636" stroke-width="5" fill="none"/>
      <path id="s10-p4" d="M 1370 345 L 1180 345" stroke="#136636" stroke-width="5" fill="none"/>
      <path id="s10-p5" d="M 1370 575 L 1180 375" stroke="#136636" stroke-width="5" fill="none"/>
    </svg>

    <div class="cm-card orange" id="s10-hub" data-layout-allow-overlap style="position:absolute;left:670px;top:300px;width:580px;padding:30px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;z-index:10;">
      <div style="font-size:20px;font-weight:900;">MỖI THỨ 6 HÀNG TUẦN (OTA)</div>
      <div style="font-size:48px;font-weight:900;margin-top:6px;">MIUI CẬP NHẬT</div>
      <div style="font-size:22px;font-weight:800;margin-top:8px;">Làm bạn cùng người dùng theo yêu cầu cộng đồng</div>
    </div>

    ${nodesHtml}

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s10-fan" data-layout-allow-overlap style="flex:1.2;max-width:720px;padding:18px 26px;text-align:center;font-size:28px;font-weight:900;">
        GOM VỀ HÀNG TRĂM NGÀN MI FAN TRUNG THÀNH
      </div>
      <div class="cm-card dark" id="s10-zero" data-layout-allow-overlap style="flex:1;max-width:580px;padding:18px 26px;text-align:center;font-size:26px;font-weight:900;">
        DÙ CHƯA BÁN 1 CHIẾC ĐIỆN THOẠI NÀO
      </div>
    </div>`;

  const js = `
    popIn('#s10-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s10-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s10-hub', 0.25, { scale: 0.9 }, { scale: 1 }, 0.45, 'back.out(1.4)');
    [0,1,2,3,4,5].forEach((i) => {
      popIn('#s10-n-' + i, 1.4 + i * 0.35, { scale: 0.9 }, { scale: 1 }, 0.34);
      drawStroke('#s10-p' + i, 1.6 + i * 0.35, 0.5);
    });
    popIn('#s10-fan', 7.8, { y: 22, scale: 0.92 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.5)');
    popIn('#s10-zero', 12.1, { scale: 1.15 }, { scale: 1 }, 0.38, 'back.out(1.6)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 11 — Way B: 08/2011 "Steve Jobs of China" & Xiaomi Mi 1
// ---------------------------------------------------------------------------
function buildScene11(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-11a.mp4", start: 0, dur: 9.1 },
      { file: "shot-11b.mp4", start: 8.9, dur: 4.6 },
    ],
    kicker: "SÂN KHẤU ĐỊNH MỆNH",
    datePill: "08 / 2011",
    flags: ["CN"],
    shadow: "orange",
    winRect: { left: 160, top: 108, width: 1260, height: 730 },
    sideCards: [
      {
        title: "ÁO PHÔNG ĐEN • QUẦN JEANS",
        sub: "Phong thái thuyết trình gây chấn động",
        top: 130,
        right: 68,
        width: 420,
        variant: "orange-shadow",
        t: 3.3,
        sfx: "pop",
      },
      {
        title: '"STEVE JOBS CỦA TRUNG QUỐC"',
        sub: "Truyền thông phương Tây đặt biệt danh",
        top: 340,
        right: 68,
        width: 420,
        variant: "yellow",
        t: 7.4,
        sfx: "ping",
      },
    ],
    bottomCards: [
      {
        title: "TRÌNH LÀNG CHIẾC ĐIỆN THOẠI ĐẦU TAY: XIAOMI MI 1",
        icon: "phone",
        variant: "green",
        maxWidth: 1040,
        t: 10.6,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 12 — Full Motion (#24 odometer-slot-ticker): 1.999 Yuan = 1/2 Price
// ---------------------------------------------------------------------------
function buildScene12(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 2.2, "click");
  queueSfx(t.start, 5.8, "slam");
  queueSfx(t.start, 9.5, "ding");

  const body = `
    ${headerHtml("s12", "CÚ SỐC GIÁ BÁN PHÁ ĐẢO THỊ TRƯỜNG", "XIAOMI MI 1 • 2011")}

    <div class="cm-card" id="s12-cpu" data-layout-allow-overlap style="position:absolute;left:510px;top:124px;width:900px;padding:16px 26px;display:flex;align-items:center;justify-content:center;gap:14px;box-shadow:6px 6px 0 #0F0F0F;">
      ${ICONS.cpu}
      <span style="font-size:28px;font-weight:900;">VI XỬ LÝ LÕI KÉP QUALCOMM MẠNH NHẤT THỜI ĐIỂM ĐÓ</span>
    </div>

    <!-- Center 4-Drum Mechanical Odometer -->
    <div class="cm-card orange" id="s12-odo" data-layout-allow-overlap style="position:absolute;left:360px;top:248px;width:1200px;padding:34px 40px;box-shadow:12px 12px 0 #0F0F0F;display:flex;align-items:center;justify-content:space-between;gap:28px;">
      <div style="display:flex;align-items:center;gap:14px;">
        <div class="cm-card" style="padding:18px 26px;font-size:96px;font-weight:900;background:#0F0F0F;color:#F5C518;box-shadow:none;" id="s12-d1">1</div>
        <span style="font-size:74px;font-weight:900;">.</span>
        <div class="cm-card" style="padding:18px 26px;font-size:96px;font-weight:900;background:#0F0F0F;color:#F5C518;box-shadow:none;" id="s12-d2">9</div>
        <div class="cm-card" style="padding:18px 26px;font-size:96px;font-weight:900;background:#0F0F0F;color:#F5C518;box-shadow:none;" id="s12-d3">9</div>
        <div class="cm-card" style="padding:18px 26px;font-size:96px;font-weight:900;background:#0F0F0F;color:#F5C518;box-shadow:none;" id="s12-d4">9</div>
      </div>
      <div style="text-align:left;">
        <div style="font-size:48px;font-weight:900;">NHÂN DÂN TỆ</div>
        <div class="cm-card yellow" id="s12-usd" data-layout-allow-overlap style="display:inline-block;margin-top:10px;padding:10px 22px;font-size:34px;font-weight:900;box-shadow:5px 5px 0 #0F0F0F;">
          ~314 USD
        </div>
      </div>
    </div>

    <!-- Price Comparison Bars -->
    <div class="cm-card" id="s12-comp" data-layout-allow-overlap style="position:absolute;left:260px;top:600px;width:1400px;padding:28px 34px;box-shadow:10px 10px 0 #136636;display:flex;flex-direction:column;gap:20px;">
      <div style="display:flex;align-items:center;gap:20px;">
        <div style="width:360px;font-size:26px;font-weight:900;">XIAOMI MI 1</div>
        <div style="flex:1;background:#E8E1CE;height:52px;border-radius:12px;border:3.5px solid #0F0F0F;overflow:hidden;position:relative;">
          <div id="s12-bar-xi" style="width:48%;height:100%;background:#136636;display:flex;align-items:center;padding-left:20px;color:#EFE9D9;font-size:24px;font-weight:900;">1.999 TỆ — RẺ BẰNG 1/2 GIÁ</div>
        </div>
      </div>
      <div style="display:flex;align-items:center;gap:20px;">
        <div style="width:360px;font-size:26px;font-weight:900;">iPHONE 4 / SAMSUNG</div>
        <div style="flex:1;background:#E8E1CE;height:52px;border-radius:12px;border:3.5px solid #0F0F0F;overflow:hidden;position:relative;">
          <div id="s12-bar-rival" style="width:96%;height:100%;background:#B83B0B;display:flex;align-items:center;padding-left:20px;color:#EFE9D9;font-size:24px;font-weight:900;">~4.000+ TỆ (CÙNG CẤU HÌNH)</div>
        </div>
      </div>
    </div>`;

  const js = `
    popIn('#s12-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s12-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s12-cpu', 1.8, { y: -18 }, { y: 0 }, 0.4);
    popIn('#s12-odo', 5.2, { scale: 0.88, y: 20 }, { scale: 1, y: 0 }, 0.45, 'back.out(1.6)');
    ['#s12-d1','#s12-d2','#s12-d3','#s12-d4'].forEach((d, idx) => {
      tl.fromTo(q(d), { y: -36 }, { y: 0, duration: 0.35, ease: 'bounce.out' }, 5.75 + idx * 0.08);
    });
    popIn('#s12-usd', 7.9, { scale: 0.86 }, { scale: 1 }, 0.35, 'back.out(1.5)');
    popIn('#s12-comp', 9.2, { y: 24 }, { y: 0 }, 0.42);
    tl.fromTo(q('#s12-bar-xi'), { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.65, ease: 'power2.out' }, 9.45);
    tl.fromTo(q('#s12-bar-rival'), { scaleX: 0, transformOrigin: 'left center' }, { scaleX: 1, duration: 0.75, ease: 'power2.out' }, 9.65);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 13 — Full Motion (#22 funnel-sankey-flow): Flash Sale & Zero Inventory
// ---------------------------------------------------------------------------
function buildScene13(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 6.7, "warn");
  queueSfx(t.start, 8.8, "warn");
  queueSfx(t.start, 10.6, "warn");
  queueSfx(t.start, 12.2, "ping");
  queueSfx(t.start, 15.3, "sparkle");
  queueSfx(t.start, 19.2, "ding");

  const body = `
    ${headerHtml("s13", "BÍ QUYẾT BÁN GIÁ SÁT SƯỜN", "DIRECT-TO-CONSUMER")}

    <svg viewBox="0 0 1920 760" width="1920" height="760" style="position:absolute;left:0;top:70px;" data-layout-allow-overlap>
      <path id="s13-flow-1" d="M 600 410 H 830" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round"/>
      <path id="s13-flow-2" d="M 1220 410 C 1300 410 1300 240 1390 240" fill="none" stroke="#E85A1F" stroke-width="10" stroke-linecap="round"/>
      <path id="s13-flow-3" d="M 1220 410 C 1300 410 1300 570 1390 570" fill="none" stroke="#136636" stroke-width="10" stroke-linecap="round"/>
    </svg>

    <!-- Left Column: Cut 3 Middlemen -->
    <div style="position:absolute;left:68px;top:145px;width:540px;display:flex;flex-direction:column;gap:24px;" data-layout-allow-overlap>
      <div class="cm-card" id="s13-cut1" data-layout-allow-overlap style="padding:20px 24px;display:flex;align-items:center;gap:14px;">
        ${ICONS.broken}
        <div>
          <div style="font-size:26px;font-weight:900;color:#B83B0B;">KHÔNG THUÊ MẶT BẰNG</div>
          <div class="cm-sub">Cắt toàn bộ chi phí cửa hàng vật lý</div>
        </div>
      </div>
      <div class="cm-card" id="s13-cut2" data-layout-allow-overlap style="padding:20px 24px;display:flex;align-items:center;gap:14px;">
        ${ICONS.broken}
        <div>
          <div style="font-size:26px;font-weight:900;color:#B83B0B;">KHÔNG QUẢNG CÁO TV</div>
          <div class="cm-sub">Truyền miệng hoàn toàn qua Mi Fan</div>
        </div>
      </div>
      <div class="cm-card" id="s13-cut3" data-layout-allow-overlap style="padding:20px 24px;display:flex;align-items:center;gap:14px;">
        ${ICONS.broken}
        <div>
          <div style="font-size:26px;font-weight:900;color:#B83B0B;">KHÔNG TRUNG GIAN ĐẠI LÝ</div>
          <div class="cm-sub">Bán trực tuyến trực tiếp (D2C)</div>
        </div>
      </div>
    </div>

    <!-- Center Funnel Hub -->
    <div class="cm-card yellow" id="s13-hub" data-layout-allow-overlap style="position:absolute;left:760px;top:370px;width:480px;padding:30px;text-align:center;box-shadow:10px 10px 0 #E85A1F;">
      <div style="font-size:20px;font-weight:900;">MỞ BÁN TỪNG ĐỢT NHỎ</div>
      <div style="font-size:44px;font-weight:900;margin-top:8px;">FLASH SALE</div>
      <div style="font-size:24px;font-weight:900;margin-top:6px;color:#136636;">WEBSITE MI.COM</div>
    </div>

    <!-- Right Outcomes -->
    <div class="cm-card pink" id="s13-out1" data-layout-allow-overlap style="position:absolute;left:1370px;top:210px;width:480px;padding:28px;box-shadow:9px 9px 0 #0F0F0F;">
      <div style="font-size:32px;font-weight:900;">CHÁY HÀNG TRONG VÀI PHÚT</div>
      <div class="cm-sub" style="margin-top:8px;font-size:22px;">Tạo hiệu ứng khan hiếm FOMO cực đại</div>
    </div>
    <div class="cm-card green" id="s13-out2" data-layout-allow-overlap style="position:absolute;left:1370px;top:520px;width:480px;padding:28px;box-shadow:9px 9px 0 #0F0F0F;">
      <div style="font-size:32px;font-weight:900;">TIỀN MẶT TỨC THÌ</div>
      <div class="cm-sub" style="margin-top:8px;font-size:22px;">Dòng tiền dương ngay • 0 lo tồn kho</div>
    </div>`;

  const js = `
    popIn('#s13-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s13-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s13-cut1', 5.8, { x: -24 }, { x: 0 }, 0.42);
    popIn('#s13-cut2', 8.4, { x: -24 }, { x: 0 }, 0.42);
    popIn('#s13-cut3', 10.2, { x: -24 }, { x: 0 }, 0.42);
    drawStroke('#s13-flow-1', 11.4, 0.7);
    popIn('#s13-hub', 11.8, { scale: 0.88 }, { scale: 1 }, 0.45, 'back.out(1.5)');
    drawStroke('#s13-flow-2', 14.8, 0.6);
    popIn('#s13-out1', 15.1, { x: 26 }, { x: 0 }, 0.42, 'back.out(1.4)');
    drawStroke('#s13-flow-3', 18.7, 0.6);
    popIn('#s13-out2', 19.0, { x: 26 }, { x: 0 }, 0.42, 'back.out(1.4)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 14 — Way B: Mi 2 (>10M / 1 year) & Redmi (2013 exponential boom)
// ---------------------------------------------------------------------------
function buildScene14(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-14.mp4",
    kicker: "CƠN BÃO GIÁ RẺ LAN RỘNG",
    datePill: "2012 – 2013",
    shadow: "yellow",
    winRect: { left: 120, top: 108, width: 1240, height: 730 },
    sideCards: [
      {
        title: "XIAOMI MI 2 (2012)",
        sub: "Bán sạch > 10 triệu chiếc chỉ trong 1 năm",
        top: 140,
        right: 68,
        width: 460,
        variant: "yellow",
        t: 3.1,
        sfx: "pop",
      },
      {
        title: "THƯƠNG HIỆU CON REDMI (2013)",
        sub: "Doanh số bùng nổ theo cấp số nhân",
        top: 400,
        right: 68,
        width: 460,
        variant: "pink",
        t: 10.2,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "> 10 TRIỆU MÁY / NĂM + DÒNG REDMI CHÂM NGÒI TĂNG TRƯỞNG CẤP SỐ NHÂN",
        variant: "green-shadow",
        maxWidth: 1120,
        t: 5.7,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 15 — Full Motion (#10 svg-dataviz-chart): 2014 #1 China & 2015 Top 4 Global
// ---------------------------------------------------------------------------
function buildScene15(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 5.5, "ping");
  queueSfx(t.start, 7.6, "ding");
  queueSfx(t.start, 10.6, "sparkle");

  const body = `
    ${headerHtml("s15", "KỲ TÍCH CHỈ SAU 4 NĂM", "2014 – 2015", { flags: ["CN"] })}

    <div class="cm-card" id="s15-chart-wrap" data-layout-allow-overlap style="position:absolute;left:90px;top:116px;width:1740px;height:750px;padding:24px 36px;box-shadow:12px 12px 0 #0F0F0F;">
      <svg viewBox="0 0 1660 670" width="1660" height="670" data-layout-allow-overlap>
        <!-- Grid lines -->
        <line x1="140" y1="560" x2="1560" y2="560" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="140" y1="70" x2="140" y2="560" stroke="#0F0F0F" stroke-width="5"/>
        <line x1="140" y1="310" x2="1560" y2="310" stroke="#9A9484" stroke-width="3" stroke-dasharray="10 10"/>

        <!-- Samsung Benchmark Line -->
        <path id="s15-sam-line" d="M 220 290 C 560 280 900 285 1280 305" fill="none" stroke="#262626" stroke-width="7" stroke-dasharray="14 10"/>
        <text x="230" y="268" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#262626">SAMSUNG (#1 CŨ TẠI TRUNG QUỐC)</text>

        <!-- Xiaomi Rocket Growth Curve -->
        <path id="s15-xi-line" d="M 220 530 C 480 510 680 420 1040 190 L 1460 110" fill="none" stroke="#E85A1F" stroke-width="12" stroke-linecap="round"/>

        <!-- Milestone Dots & Labels -->
        <circle cx="220" cy="530" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <text x="220" y="615" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#0F0F0F">2010 (CHÁO KÊ)</text>

        <circle cx="620" cy="435" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
        <text x="620" y="615" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#0F0F0F">2012 (MI 2)</text>

        <g id="s15-m2014" data-layout-allow-overlap>
          <circle cx="1040" cy="190" r="18" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="820" y="92" width="440" height="72" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="1040" y="138" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#0F0F0F">#1 TRUNG QUỐC (2014)</text>
          <text x="1040" y="615" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#B83B0B">2014 (VƯỢT SAMSUNG)</text>
        </g>

        <g id="s15-m2015" data-layout-allow-overlap>
          <circle cx="1460" cy="110" r="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <rect x="1250" y="18" width="380" height="72" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <text x="1440" y="64" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#EFE9D9">TOP 4 TOÀN CẦU (2015)</text>
          <text x="1460" y="615" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#136636">2015</text>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card orange" id="s15-bot" data-layout-allow-overlap style="max-width:980px;padding:14px 28px;font-size:25px;font-weight:900;text-align:center;">
        CHỈ 4 NĂM SAU BÁT CHÁO KÊ: VƯỢT MẶT SAMSUNG TẠI TRUNG QUỐC
      </div>
    </div>`;

  const js = `
    popIn('#s15-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s15-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    drawStroke('#s15-sam-line', 0.6, 1.0);
    drawStroke('#s15-xi-line', 1.2, 8.2, 'power1.inOut');
    popIn('#s15-m2014', 5.4, { scale: 0.8 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    popIn('#s15-m2015', 9.6, { scale: 0.8 }, { scale: 1 }, 0.45, 'back.out(1.6)');
    popIn('#s15-bot', 3.0, { y: 20 }, { y: 0 }, 0.38);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 16 — Full Motion (#17 overwhelm-to-clarity): 2016 Supply Chain Overload
// ---------------------------------------------------------------------------
function buildScene16(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 8.6, "warn");
  queueSfx(t.start, 15.2, "slam");
  queueSfx(t.start, 17.5, "warn");
  queueSfx(t.start, 22.1, "warn");

  const body = `
    ${headerHtml("s16", "CÁI GIÁ CỦA VIỆC CHẠY QUÁ NHANH", "KHỦNG HOẢNG 2016", { kickerStyle: "orange" })}

    <div class="cm-card" id="s16-stage" data-layout-allow-overlap style="position:absolute;left:90px;top:120px;width:1740px;height:690px;padding:30px;box-shadow:12px 12px 0 #B83B0B;">
      <svg viewBox="0 0 1680 460" width="1680" height="450" data-layout-allow-overlap>
        <!-- Conveyor Track -->
        <rect x="60" y="290" width="1140" height="58" rx="28" fill="#161618" stroke="#0F0F0F" stroke-width="5"/>
        <circle cx="110" cy="319" r="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <circle cx="380" cy="319" r="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <circle cx="650" cy="319" r="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <circle cx="920" cy="319" r="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
        <circle cx="1150" cy="319" r="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>

        <!-- Jammed Crates -->
        <g id="s16-crate1" data-layout-allow-overlap>
          <rect x="130" y="160" width="270" height="122" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <text x="265" y="212" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#0F0F0F">ĐƠN ĐẶT HÀNG</text>
          <text x="265" y="250" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#B83B0B">TĂNG QUÁ NÓNG</text>
        </g>

        <g id="s16-crate2" data-layout-allow-overlap>
          <rect x="440" y="128" width="320" height="154" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
          <text x="600" y="192" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">THIẾU MÀN HÌNH</text>
          <text x="600" y="236" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#0F0F0F">DÂY CHUYỀN ĐỨNG HÌNH</text>
        </g>

        <g id="s16-crate3" data-layout-allow-overlap>
          <rect x="800" y="128" width="320" height="154" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <text x="960" y="192" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="32" font-weight="900" fill="#0F0F0F">THIẾU CHIP</text>
          <text x="960" y="236" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#0F0F0F">KHÔNG CÓ MÁY ĐỂ BÁN</text>
        </g>

        <!-- Pressure Gauge on Right -->
        <g id="s16-gauge" data-layout-allow-overlap>
          <rect x="1250" y="40" width="390" height="320" rx="22" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <path d="M 1315 245 A 130 130 0 0 1 1575 245" fill="none" stroke="#B83B0B" stroke-width="26" stroke-linecap="round"/>
          <path d="M 1315 245 A 130 130 0 0 1 1445 115" fill="none" stroke="#136636" stroke-width="26" stroke-linecap="round"/>
          <g id="s16-needle" data-layout-allow-overlap>
            <line x1="1445" y1="245" x2="1340" y2="245" stroke="#0F0F0F" stroke-width="9" stroke-linecap="round"/>
          </g>
          <circle cx="1445" cy="245" r="15" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="1445" y="315" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#B83B0B">CHUỖI CUNG ỨNG QUÁ TẢI</text>
        </g>
      </svg>

      <div id="s16-trust" data-layout-allow-overlap style="display:flex;gap:24px;margin-top:24px;">
        <div class="cm-card yellow" style="flex:1;padding:20px 26px;font-size:26px;font-weight:900;">
          HIỆU ỨNG KHAN HIẾM ĐẢO CHIỀU: CÓ TIỀN CŨNG KHÔNG MUA ĐƯỢC MÁY
        </div>
        <div class="cm-card dark" id="s16-trust-drop" data-layout-allow-overlap style="flex:1;padding:20px 26px;font-size:26px;font-weight:900;border-color:#B83B0B;">
          FOMO BIẾN THÀNH BỰC BỘI &amp; MẤT NIỀM TIN
        </div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card orange" style="max-width:1060px;padding:15px 28px;font-size:24px;font-weight:900;text-align:center;">
        VẤN ĐỀ THỨ NHẤT (2016): ĐỨT GÃY NGUỒN CUNG LINH KIỆN CỐT LÕI
      </div>
    </div>`;

  const js = `
    popIn('#s16-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s16-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s16-crate1', 6.5, { x: -40 }, { x: 0 }, 0.45);
    tl.set('#s16-needle', { svgOrigin: '1445 245', rotation: 0 }, 0);
    tl.to('#s16-needle', { rotation: 170, duration: 1.4, ease: 'power3.out' }, 15.0);
    popIn('#s16-crate2', 17.3, { y: -30, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s16-crate3', 18.1, { y: -30, scale: 0.9 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s16-trust-drop', 21.8, { scale: 0.9 }, { scale: 1 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 17 — Full Motion (#15 geo-map-radar) + Real IMD Article (dark_bg: true)
// ---------------------------------------------------------------------------
function buildScene17(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 5.0, "ping");
  queueSfx(t.start, 10.2, "pop");
  queueSfx(t.start, 16.0, "slam");

  const pins = [
    [220, 120], [500, 95], [760, 120], [880, 260],
    [860, 440], [720, 560], [500, 585], [260, 560],
    [130, 430], [140, 260],
  ];
  const pinsSvg = pins
    .map(
      ([x, y], i) => `
      <g class="s17-pin" id="s17-pin-${i}" data-layout-allow-overlap>
        <circle cx="${x}" cy="${y}" r="22" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
        <circle cx="${x}" cy="${y}" r="8" fill="#F5C518"/>
      </g>`
    )
    .join("");

  const art = buildArticleFrame("art-04-imd-comeback", {
    id: "s17-art",
    right: 68,
    top: 120,
    width: 720,
    shadow: "green",
  });

  const body = `
    ${headerHtml("s17", "ĐÒN ĐÁNH ÚP TỪ ĐỐI THỦ ĐỒNG HƯƠNG", "OPPO & VIVO 2016", { kickerStyle: "pink", flags: ["CN"] })}

    <!-- Left Radar Strategy Map -->
    <div class="cm-card" id="s17-map" data-layout-allow-overlap style="position:absolute;left:68px;top:120px;width:1030px;height:710px;padding:20px;box-shadow:10px 10px 0 #E85A1F;">
      <svg viewBox="0 0 1000 660" width="990" height="650" data-layout-allow-overlap>
        <circle cx="500" cy="340" r="280" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4" stroke-dasharray="14 10"/>
        <circle cx="500" cy="340" r="145" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="5"/>
        <text x="500" y="328" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#0F0F0F">THÀNH PHỐ LỚN</text>
        <text x="500" y="366" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#B83B0B">ONLINE BÃO HÒA</text>
        ${pinsSvg}
        <text x="500" y="644" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#136636">NÔNG THÔN BAO VÂY THÀNH THỊ • >100.000 TIỆM OFFLINE</text>
      </svg>
    </div>

    ${art}

    <div class="cm-card yellow" id="s17-right-card" data-layout-allow-overlap style="position:absolute;right:68px;top:616px;width:720px;padding:20px 26px;box-shadow:8px 8px 0 #0F0F0F;">
      <div style="font-size:26px;font-weight:900;">HOA HỒNG CAO CHO CHỦ TIỆM TỈNH LẺ</div>
      <div class="cm-sub" style="margin-top:6px;font-size:20px;">Trong khi Xiaomi gần như không có cửa hàng vật lý để chống đỡ</div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card dark" id="s17-bot" data-layout-allow-overlap style="max-width:1040px;padding:14px 28px;font-size:25px;font-weight:900;text-align:center;">
        XIAOMI BỊ BAO VÂY BỞI MẠNG LƯỚI BÁN LẺ OFFLINE CỦA OPPO &amp; VIVO
      </div>
    </div>`;

  const js = `
    popIn('#s17-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s17-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s17-art', 1.2, { x: 24 }, { x: 0 }, 0.45);
    sweepHL('.s17-art-hl', 3.4);
    qa('.s17-pin').forEach((p, i) => {
      popIn(p, 5.0 + i * 0.42, { scale: 0.4 }, { scale: 1 }, 0.32, 'back.out(1.7)');
    });
    popIn('#s17-right-card', 10.4, { y: 20 }, { y: 0 }, 0.42);
    popIn('#s17-bot', 15.6, { y: 20 }, { y: 0 }, 0.4);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 18 — Way B: 2016 Sales Drop + Real CKGSB Highlighted Newspaper
// ---------------------------------------------------------------------------
function buildScene18(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-18.mp4",
    kicker: "CÚ RƠI TỰ DO NĂM 2016",
    datePill: "06 / 2016",
    flags: ["CN"],
    shadow: "pink",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-03-ckgsb-2016",
      right: 68,
      top: 112,
      width: 730,
      shadow: "ink",
      tShow: 4.1,
      tHl: 4.7,
    },
    bottomCards: [
      {
        title: "DOANH SỐ 2016 LAO DỐC • MẤT SẠCH NGÔI VƯƠNG TRUNG QUỐC",
        icon: "alert",
        variant: "pink",
        t: 2.8,
        sfx: "warn",
      },
      {
        title: 'BÁO CHÍ QUỐC TẾ: "BONG BÓNG XIAOMI ĐÃ VỠ?"',
        variant: "yellow",
        t: 7.4,
        sfx: "slam",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 19 — Full Motion (#14 spatial-timeline-domino): 3 Decisions & Pillar 01
// ---------------------------------------------------------------------------
function buildScene19(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 2.2, "ping");
  queueSfx(t.start, 8.5, "slam");
  queueSfx(t.start, 10.9, "click");
  queueSfx(t.start, 14.5, "ding");

  const body = `
    ${headerHtml("s19", "CUỘC LỘT XÁC PHƯỢNG HOÀNG TÁI SINH", "3 QUYẾT ĐỊNH SỐNG CÒN")}

    <!-- Top 3 Pillars Row -->
    <div style="position:absolute;left:90px;top:120px;width:1740px;display:flex;gap:24px;" data-layout-allow-overlap>
      <div class="cm-card orange" id="s19-p1" data-layout-allow-overlap style="flex:1.3;padding:24px 28px;box-shadow:8px 8px 0 #0F0F0F;">
        <div style="font-size:18px;font-weight:900;">QUYẾT ĐỊNH 01</div>
        <div style="font-size:32px;font-weight:900;margin-top:4px;">TÁI CẤU TRÚC CHUỖI CUNG ỨNG</div>
      </div>
      <div class="cm-card" id="s19-p2" data-layout-allow-overlap style="flex:0.85;padding:24px 28px;opacity:0.7;">
        <div style="font-size:18px;font-weight:900;color:#262626;">QUYẾT ĐỊNH 02</div>
        <div style="font-size:26px;font-weight:900;margin-top:4px;">THIẾT KẾ ĐỘT PHÁ</div>
      </div>
      <div class="cm-card" id="s19-p3" data-layout-allow-overlap style="flex:0.85;padding:24px 28px;opacity:0.7;">
        <div style="font-size:18px;font-weight:900;color:#262626;">QUYẾT ĐỊNH 03</div>
        <div style="font-size:26px;font-weight:900;margin-top:4px;">PHẢN CÔNG OFFLINE</div>
      </div>
    </div>

    <!-- Negotiation Bridge SVG & Cards -->
    <svg viewBox="0 0 1920 520" width="1920" height="520" style="position:absolute;left:0;top:300px;" data-layout-allow-overlap>
      <path id="s19-b1" d="M 590 220 C 780 220 820 80 1180 80" fill="none" stroke="#136636" stroke-width="8"/>
      <path id="s19-b2" d="M 590 220 H 1180" fill="none" stroke="#136636" stroke-width="8"/>
      <path id="s19-b3" d="M 590 220 C 780 220 820 360 1180 360" fill="none" stroke="#136636" stroke-width="8"/>
    </svg>

    <div class="cm-card yellow" id="s19-lei" data-layout-allow-overlap style="position:absolute;left:90px;top:380px;width:520px;padding:30px;box-shadow:10px 10px 0 #0F0F0F;">
      <div style="font-size:22px;font-weight:900;color:#B83B0B;">BÃI NHIỆM LÃNH ĐẠO CŨ</div>
      <div style="font-size:36px;font-weight:900;margin-top:8px;">LÔI QUÂN TỰ ĐÀM PHÁN</div>
      <div class="cm-sub" style="margin-top:10px;font-size:21px;">Trực tiếp ngồi bàn tròn với các nhà cung cấp linh kiện lõi</div>
    </div>

    <div style="position:absolute;left:1180px;top:315px;width:650px;display:flex;flex-direction:column;gap:22px;" data-layout-allow-overlap>
      <div class="cm-card" id="s19-sup1" data-layout-allow-overlap style="padding:20px 26px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:30px;font-weight:900;">SAMSUNG</span>
        <span style="font-size:22px;font-weight:800;color:#136636;">MÀN HÌNH &amp; BỘ NHỚ</span>
      </div>
      <div class="cm-card" id="s19-sup2" data-layout-allow-overlap style="padding:20px 26px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:30px;font-weight:900;">SONY</span>
        <span style="font-size:22px;font-weight:800;color:#136636;">CẢM BIẾN CAMERA</span>
      </div>
      <div class="cm-card" id="s19-sup3" data-layout-allow-overlap style="padding:20px 26px;display:flex;justify-content:space-between;align-items:center;">
        <span style="font-size:30px;font-weight:900;">QUALCOMM</span>
        <span style="font-size:22px;font-weight:800;color:#136636;">VI XỬ LÝ FLAGSHIP</span>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card green" id="s19-bot" data-layout-allow-overlap style="max-width:860px;padding:14px 28px;font-size:26px;font-weight:900;text-align:center;">
        GIẢI QUYẾT DỨT ĐIỂM CƠN KHÁT HÀNG TRÊN TOÀN HỆ THỐNG
      </div>
    </div>`;

  const js = `
    popIn('#s19-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s19-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s19-p1', 2.0, { y: -20 }, { y: 0 }, 0.4);
    popIn('#s19-p2', 2.25, { y: -20 }, { y: 0 }, 0.4);
    popIn('#s19-p3', 2.5, { y: -20 }, { y: 0 }, 0.4);
    popIn('#s19-lei', 8.3, { x: -30 }, { x: 0 }, 0.45);
    drawStroke('#s19-b1', 10.8, 0.7);
    drawStroke('#s19-b2', 11.1, 0.7);
    drawStroke('#s19-b3', 11.4, 0.7);
    popIn('#s19-sup1', 12.2, { x: 26 }, { x: 0 }, 0.36);
    popIn('#s19-sup2', 12.8, { x: 26 }, { x: 0 }, 0.36);
    popIn('#s19-sup3', 13.4, { x: 26 }, { x: 0 }, 0.36);
    popIn('#s19-bot', 14.3, { y: 20 }, { y: 0 }, 0.42);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 20 — Way B: Mi MIX Bezel-less Ceramic (Patched A2: gốm nguyên khối)
// ---------------------------------------------------------------------------
function buildScene20(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-20.mp4",
    kicker: "QUYẾT ĐỊNH 02: ĐẬP TAN ĐỊNH KIẾN NHÁI APPLE",
    datePill: "10 / 2016",
    shadow: "pink",
    winRect: { left: 130, top: 108, width: 1260, height: 730 },
    sideCards: [
      {
        title: "PHILIPPE STARCK",
        sub: "Nhà thiết kế huyền thoại người Pháp",
        top: 140,
        right: 68,
        width: 440,
        variant: "yellow",
        t: 5.9,
        sfx: "pop",
      },
      {
        title: "XIAOMI MI MIX",
        sub: "Màn hình không viền 3 cạnh • Thân GỐM nguyên khối",
        top: 370,
        right: 68,
        width: 440,
        variant: "pink",
        t: 9.0,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "ĐI TRƯỚC THẾ GIỚI 1 NĂM — TRƯỚC CẢ KHI IPHONE X RA MẮT",
        icon: "sparkle",
        variant: "green",
        maxWidth: 1080,
        t: 11.7,
        sfx: "sparkle",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 21 — Way B: Mi Home Offline Counterattack & #1 India Q1/2018
// ---------------------------------------------------------------------------
function buildScene21(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-21a.mp4", start: 0, dur: 12.6 },
      { file: "shot-21b.mp4", start: 12.4, dur: 11.8 },
    ],
    kicker: "QUYẾT ĐỊNH 03: PHẢN CÔNG MẶT TRẬN OFFLINE",
    datePill: "2018 – 2019",
    flags: ["CN", "IN"],
    shadow: "green",
    winRect: { left: 100, top: 108, width: 1240, height: 720 },
    sideCards: [
      {
        title: "400 CỬA HÀNG MI HOME",
        sub: "Mở thần tốc đến tháng 05/2018",
        top: 120,
        right: 68,
        width: 490,
        variant: "green-shadow",
        t: 15.5,
        sfx: "pop",
      },
      {
        title: "> 1.800 CỬA HÀNG MI HOME",
        sub: "Phủ rộng khắp vào cuối năm 2019",
        top: 325,
        right: 68,
        width: 490,
        variant: "yellow",
        t: 18.2,
        sfx: "ping",
      },
      {
        title: "TOP 1 THỊ TRƯỜNG ẤN ĐỘ",
        sub: "Đánh chiếm ngôi vương ngay Quý 1/2018",
        flag: "IN",
        top: 530,
        right: 68,
        width: 490,
        variant: "orange",
        t: 21.4,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "BÁN ĐỒ GIA DỤNG THÔNG MINH GIÁ TỐT ĐỂ KÉO KHÁCH GHÉ MI HOME MỖI TUẦN",
        icon: "home",
        variant: "green-shadow",
        maxWidth: 1160,
        t: 7.4,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 22 — Way B: IPO Hong Kong 07/2018 (HKEX)
// ---------------------------------------------------------------------------
function buildScene22(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-22.mp4",
    kicker: "ĐỈNH CAO MÀN PHỤC SINH",
    datePill: "07 / 2018 • HKEX",
    shadow: "orange",
    winRect: { left: 180, top: 108, width: 1320, height: 742 },
    stamp: {
      text: "LỜI THỀ CHƯA TỪNG CÓ TRONG ĐIỀU LỆ",
      top: 150,
      right: 110,
      rot: -5,
      color: "#B83B0B",
      t: 8.0,
      sfx: "slam",
    },
    bottomCards: [
      {
        title: "IPO SÀN CHỨNG KHOÁN HỒNG KÔNG — ĐƯA LỜI THỀ LỊCH SỬ VÀO ĐIỀU LỆ",
        variant: "yellow",
        maxWidth: 1160,
        t: 2.0,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 23 — Full Motion (#18) + Real TechCrunch Highlighted: <=5% & 2018 < 1%
// ---------------------------------------------------------------------------
function buildScene23(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 4.6, "slam");
  queueSfx(t.start, 7.5, "ping");
  queueSfx(t.start, 12.6, "ding");

  const art = buildArticleFrame("art-05-techcrunch-5pct", {
    id: "s23-art",
    left: 68,
    top: 120,
    width: 920,
    shadow: "orange",
  });

  // Gauge geometry: Horizontal meter 0% (x=70) -> 5% (x=420) -> 10% (x=770)
  // 2018 Actual (<1%) needle strictly settles at x=126 (~0.8%), clearly BELOW 5% lock!
  const body = `
    ${headerHtml("s23", "BẢN CAM KẾT TRONG ĐIỀU LỆ CÔNG TY", "LỜI THỀ 5%")}

    ${art}

    <div class="cm-card" id="s23-meter-box" data-layout-allow-overlap style="position:absolute;left:1020px;top:120px;width:832px;height:620px;padding:28px;box-shadow:10px 10px 0 #136636;display:flex;flex-direction:column;justify-content:space-between;">
      <div style="font-size:28px;font-weight:900;text-align:center;">THƯỚC ĐO BIÊN LỢI NHUẬN PHẦN CỨNG</div>

      <svg viewBox="0 0 800 320" width="776" height="310" data-layout-allow-overlap>
        <!-- Scale bar 0% to 10% -->
        <rect x="60" y="150" width="680" height="44" rx="12" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="4"/>
        <!-- Safe <=5% zone -->
        <rect x="60" y="150" width="340" height="44" rx="12" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
        <!-- Forbidden >5% zone -->
        <rect x="400" y="150" width="340" height="44" rx="12" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4" opacity="0.35"/>

        <!-- Labels 0%, 5% LOCK, 10% -->
        <text x="65" y="232" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">0%</text>
        <text x="400" y="232" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#B83B0B">TRẦN TỐI ĐA 5% / NĂM</text>
        <text x="735" y="232" text-anchor="end" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">10%</text>

        <!-- Hard Steel Lock Barrier at 5% (x=400) -->
        <g id="s23-lock-bar" data-layout-allow-overlap>
          <line x1="400" y1="90" x2="400" y2="205" stroke="#B83B0B" stroke-width="10" stroke-linecap="round"/>
          <rect x="330" y="42" width="140" height="46" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <text x="400" y="72" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="21" font-weight="900" fill="#0F0F0F">KHÓA ≤ 5%</text>
        </g>

        <!-- Pointer settling at < 1% (x=115) well LEFT/BELOW 5% -->
        <g id="s23-actual" data-layout-allow-overlap>
          <polygon points="115,146 97,114 133,114" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
          <rect x="36" y="42" width="248" height="64" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
          <text x="160" y="70" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="900" fill="#EFE9D9">THỰC TẾ 2018</text>
          <text x="160" y="96" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#F5C518">CHỈ DƯỚI 1%</text>
        </g>
      </svg>

      <div class="cm-card yellow" id="s23-refund" data-layout-allow-overlap style="padding:16px 22px;text-align:center;font-size:23px;font-weight:900;">
        NẾU VƯỢT QUÁ 5% → HOÀN TRẢ PHẦN DƯ CHO NGƯỜI DÙNG
      </div>
    </div>

    <div class="cm-card green" id="s23-src" data-layout-allow-overlap style="position:absolute;left:68px;top:750px;width:920px;padding:14px 24px;font-size:22px;font-weight:900;text-align:center;">
      TECHCRUNCH (25/04/2018): CAM KẾT MÃI MÃI KHÔNG VƯỢT QUÁ 5% BIÊN LỢI NHUẬN RÒNG
    </div>`;

  const js = `
    popIn('#s23-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s23-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s23-art', 0.35, { x: -24 }, { x: 0 }, 0.45);
    popIn('#s23-src', 0.55, { y: 18 }, { y: 0 }, 0.38);
    popIn('#s23-meter-box', 0.50, { x: 24 }, { x: 0 }, 0.45);
    sweepHL('.s23-art-hl', 4.4);
    popIn('#s23-lock-bar', 4.6, { y: -26, scale: 0.85 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.6)');
    popIn('#s23-refund', 7.4, { scale: 0.9 }, { scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s23-actual', 12.2, { y: -22, scale: 0.85 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.6)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 24 — Full Motion (#25 iceberg) + Real Kristal Lens: Profit Prison & Apple
// ---------------------------------------------------------------------------
function buildScene24(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 3.6, "slam");
  queueSfx(t.start, 8.6, "ping");
  queueSfx(t.start, 11.7, "warn");

  const art = buildArticleFrame("art-06-kristal-5pct", {
    id: "s24-art",
    left: 68,
    top: 120,
    width: 820,
    shadow: "ink",
  });

  const body = `
    ${headerHtml("s24", "MẶT TRÁI CỦA LỜI THỀ 5%", "BẪY BIÊN LỢI NHUẬN")}

    ${art}

    <div class="cm-card" id="s24-ice" data-layout-allow-overlap style="position:absolute;left:924px;top:120px;width:928px;height:750px;padding:24px;box-shadow:10px 10px 0 #E85A1F;">
      <svg viewBox="0 0 880 690" width="880" height="690" data-layout-allow-overlap>
        <!-- Surface Water Line -->
        <line x1="20" y1="265" x2="860" y2="265" stroke="#136636" stroke-width="5" stroke-dasharray="14 10"/>

        <!-- Surface: Huge Volume, Locked in 5% Cage -->
        <g id="s24-surface" data-layout-allow-overlap>
          <rect x="60" y="65" width="760" height="170" rx="20" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <text x="440" y="128" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">BÁN HÀNG CHỤC TRIỆU MÁY • ĐỘ PHỦ KHỔNG LỒ</text>
          <!-- Prison bars overlay tag -->
          <rect x="190" y="152" width="500" height="62" rx="12" fill="#161618" stroke="#0F0F0F" stroke-width="4"/>
          <text x="440" y="191" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="25" font-weight="900" fill="#F5C518">"NHÀ TÙ BIÊN LỢI NHUẬN ≤ 5%"</text>
        </g>

        <!-- Depth: Industry Profit Flowing to Apple -->
        <g id="s24-depth" data-layout-allow-overlap>
          <rect x="60" y="305" width="760" height="215" rx="20" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>
          <text x="275" y="375" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#262626">PHẦN LỚN LỢI NHUẬN NGÀNH</text>
          <path id="s24-arrow" d="M 140 420 H 470" stroke="#B83B0B" stroke-width="12" stroke-linecap="round"/>
          <polygon points="470,420 442,398 442,442" fill="#B83B0B"/>
          <rect x="515" y="335" width="265" height="150" rx="18" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="4"/>
          <text x="647" y="405" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="40" font-weight="900" fill="#EFE9D9">APPLE</text>
          <text x="647" y="446" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="18" font-weight="800" fill="#F5C518">CHẢY VÀO TÚI</text>
        </g>

        <!-- Geopolitical Storm Incoming -->
        <g id="s24-storm" data-layout-allow-overlap>
          <rect x="110" y="555" width="660" height="105" rx="18" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <polygon points="156,580 138,610 154,610 148,634 174,598 158,598" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/>
          <text x="454" y="618" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">BÃO ĐỊA CHÍNH TRỊ ĐANG ẬP TỚI</text>
        </g>
      </svg>
    </div>

    <div class="cm-card yellow" id="s24-art-cap" data-layout-allow-overlap style="position:absolute;left:68px;top:698px;width:820px;padding:16px 24px;font-size:22px;font-weight:900;text-align:center;">
      KRISTAL LENS: LỜI THỀ 5% TẠO QUY MÔ NHƯNG KHÓA CHẶT BIÊN LỢI NHUẬN
    </div>`;

  const js = `
    popIn('#s24-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s24-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s24-art', 0.35, { x: -24 }, { x: 0 }, 0.45);
    popIn('#s24-art-cap', 0.55, { y: 18 }, { y: 0 }, 0.38);
    sweepHL('.s24-art-hl', 2.2);
    popIn('#s24-surface', 3.4, { y: -20, scale: 0.94 }, { y: 0, scale: 1 }, 0.45);
    popIn('#s24-depth', 8.2, { y: 20 }, { y: 0 }, 0.45);
    drawStroke('#s24-arrow', 8.7, 0.7);
    popIn('#s24-storm', 11.4, { scale: 0.88 }, { scale: 1 }, 0.42, 'back.out(1.6)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

export const BUILDERS_PART1 = [
  buildScene01,
  buildScene02,
  buildScene03,
  buildScene04,
  buildScene05,
  buildScene06,
  buildScene07,
  buildScene08,
  buildScene09,
  buildScene10,
  buildScene11,
  buildScene12,
  buildScene13,
  buildScene14,
  buildScene15,
  buildScene16,
  buildScene17,
  buildScene18,
  buildScene19,
  buildScene20,
  buildScene21,
  buildScene22,
  buildScene23,
  buildScene24,
];

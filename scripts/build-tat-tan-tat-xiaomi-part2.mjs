import {
  FLAGS,
  ICONS,
  regVar,
  queueSfx,
  buildArticleFrame,
  wrapScene,
  buildWayBScene,
} from "./xiaomi-lib.mjs";

export const TIMELINE_PART2 = [
  { num: 25, title: "14/01/2021 Danh sach den My", start: 362.35, dur: 14.3 },
  { num: 26, title: "Kien nguoc & thang My 05/2021", start: 376.65, dur: 14.45 },
  { num: 27, title: "Cao cap hoa & Leica 12S Ultra", start: 391.1, dur: 15.95 },
  { num: 28, title: "Nha may khong anh den AI 24/7", start: 407.05, dur: 5.9 },
  { num: 29, title: "Khai tu MIUI sang HyperOS", start: 412.95, dur: 9.95 },
  { num: 30, title: "Dat cuoc o to dien vs Noi com", start: 422.9, dur: 10.25 },
  { num: 31, title: "02/2024 Apple Car huy bo", start: 433.15, dur: 7.55 },
  { num: 32, title: "03/2024 Xiaomi SU7 vuot Tesla", start: 440.7, dur: 20.15 },
  { num: 33, title: "SU7 Ultra 1548HP Nurburgring", start: 460.85, dur: 17.35 },
  { num: 34, title: "SUV YU7 835km & Sky Nomad", start: 478.2, dur: 12.75 },
  { num: 35, title: "500k xe & EV/AI 23% doanh thu", start: 490.95, dur: 9.55 },
  { num: 36, title: "Chip tu lam XRING O1 05/2025", start: 500.5, dur: 16.05 },
  { num: 37, title: "VN truoc 2017 Xach tay up ROM", start: 516.55, dur: 22.8 },
  { num: 38, title: "15/03/2017 Chinh thuc vao VN", start: 539.35, dur: 15.15 },
  { num: 39, title: "06/01/2018 Mi Store Crescent Mall", start: 554.5, dur: 9.9 },
  { num: 40, title: "Thoat mac gia re & cai bong Sam", start: 564.4, dur: 7.55 },
  { num: 41, title: "3 mui nhon VN 100 TTBH & Mijia", start: 571.95, dur: 20.15 },
  { num: 42, title: "2 gong kim Redmi Note 17 & 18PM", start: 592.1, dur: 14.55 },
  { num: 43, title: "Top 2 Q2 -> Top 1 Q3/2026 VN 27%", start: 606.65, dur: 13.15 },
  { num: 44, title: "Tong ket 99,1 ty te & 94 diem BH", start: 619.8, dur: 22.8 },
  { num: 45, title: "16 nam tu chao ke den 1548HP", start: 642.6, dur: 10.3 },
  { num: 46, title: "Apple vs Samsung vs Xiaomi", start: 652.9, dur: 19.05 },
  { num: 47, title: "Hat ke no thanh Nguoi x Xe x Nha", start: 671.95, dur: 8.7 },
  { num: 48, title: "Mon do dau tien & Loi cam on", start: 680.65, dur: 16.33 },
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
// SCENE 25 — Way B: 14/01/2021 US DoD Blacklist (-11% Stock Drop)
// ---------------------------------------------------------------------------
function buildScene25(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-25.mp4",
    kicker: "CƠN BÃO ĐỊA CHÍNH TRỊ TỪ WASHINGTON",
    kickerStyle: "orange",
    datePill: "14 / 01 / 2021",
    flags: ["US"],
    shadow: "pink",
    winRect: { left: 100, top: 108, width: 1220, height: 720 },
    sideCards: [
      {
        title: "DANH SÁCH ĐEN BỘ QUỐC PHÒNG MỸ",
        sub: "Cấm nhà đầu tư Mỹ mua cổ phiếu Xiaomi",
        flag: "US",
        top: 130,
        right: 68,
        width: 510,
        variant: "orange-shadow",
        t: 4.5,
        sfx: "warn",
      },
      {
        title: "CỔ PHIẾU RƠI TỰ DO -11%",
        sub: "Mất giá mạnh chỉ trong đúng 1 phiên",
        icon: "alert",
        top: 380,
        right: 68,
        width: 510,
        variant: "pink",
        t: 11.1,
        sfx: "slam",
      },
    ],
    bottomCards: [
      {
        title: "NHỮNG NGÀY CUỐI NHIỆM KỲ TRUMP: XIAOMI BỊ ĐƯA VÀO DANH SÁCH ĐEN QUÂN ĐỘI",
        flag: "US",
        variant: "dark",
        maxWidth: 1180,
        t: 2.0,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 26 — Way B: Counter-Sue US Govt 29/01/2021 & Win 05/2021
// ---------------------------------------------------------------------------
function buildScene26(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-26.mp4",
    kicker: "CHIẾN THẮNG PHÁP LÝ HIẾM HOI",
    datePill: "01/2021 → 05/2021",
    flags: ["US", "CN"],
    shadow: "green",
    winRect: { left: 100, top: 108, width: 1220, height: 720 },
    sideCards: [
      {
        title: "29/01/2021: KIỆN NGƯỢC CHÍNH PHỦ MỸ",
        sub: "Kiện trực tiếp Bộ Quốc phòng & Tài chính ra tòa liên bang",
        flag: "US",
        top: 130,
        right: 68,
        width: 510,
        variant: "yellow",
        t: 1.5,
        sfx: "pop",
      },
      {
        title: "THÁNG 05/2021: THẮNG KIỆN LỊCH SỬ",
        sub: "Tòa án Mỹ phán quyết gỡ bỏ hoàn toàn khỏi danh sách đen",
        icon: "check",
        top: 390,
        right: 68,
        width: 510,
        variant: "green",
        t: 10.6,
        sfx: "ding",
      },
    ],
    stamp: {
      text: "CHÍNH THỨC GỠ KHỎI DANH SÁCH ĐEN",
      top: 665,
      left: 220,
      rot: -3,
      color: "#136636",
      t: 11.4,
      sfx: "slam",
    },
    bottomCards: [
      {
        title: "CHỈ 15 NGÀY SAU ĐỂ PHẢN ĐÒN PHÁP LÝ — BẢO VỆ QUYỀN TIẾP CẬN LINH KIỆN & VỐN",
        variant: "green-shadow",
        maxWidth: 1180,
        t: 4.2,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 27 — Way B: Premium Pivot & Leica Partnership + Real News
// ---------------------------------------------------------------------------
function buildScene27(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-27.mp4",
    kicker: "CHIẾN LƯỢC CAO CẤP HÓA",
    datePill: "2020 – 07/2022",
    flags: ["DE"],
    shadow: "orange",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-07-mi-12s-leica",
      right: 68,
      top: 112,
      width: 730,
      shadow: "ink",
      tShow: 8.6,
      tHl: 10.1,
    },
    bottomCards: [
      {
        title: "TRÁNH VẾT XE ĐỔ HUAWEI → KHỞI ĐẦU TỪ MI 10 PRO (2020)",
        variant: "green-shadow",
        t: 2.3,
      },
      {
        title: "07/2022: HỢP TÁC LEICA TRÊN XIAOMI 12S ULTRA",
        icon: "camera",
        flag: "DE",
        variant: "yellow",
        t: 8.8,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 28 — Way A Fullscreen: Dark Factory AI 24/7 (NO 10M / 3s per C1!)
// ---------------------------------------------------------------------------
function buildScene28(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-28.mp4",
    wayA: true,
    kicker: "NHÀ MÁY KHÔNG ÁNH ĐÈN",
    kickerStyle: "cream",
    datePill: "TỰ ĐỘNG HÓA 100%",
    cornerBadges: [
      {
        text: "VẬN HÀNH 24/7 BẰNG ROBOT AI",
        bottom: 48,
        left: 68,
        bg: "#F5C518",
        icon: "cpu",
        t: 0.4,
        sfx: "ping",
      },
      {
        text: "KHÔNG CẦN CÔNG NHÂN",
        bottom: 48,
        right: 68,
        bg: "#E85A1F",
        t: 2.6,
        sfx: "pop",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 29 — Way B: End MIUI 13 Years -> HyperOS Human x Car x Home
// ---------------------------------------------------------------------------
function buildScene29(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-29.mp4",
    kicker: "KỶ NGUYÊN HỆ ĐIỀU HÀNH THỐNG NHẤT",
    datePill: "CUỐI 2023",
    shadow: "green",
    winRect: { left: 100, top: 108, width: 1220, height: 720 },
    sideCards: [
      {
        title: "KHAI TỬ MIUI SAU 13 NĂM",
        sub: "Khép lại biểu tượng phần mềm từ 2010",
        top: 130,
        right: 68,
        width: 510,
        variant: "pink",
        t: 1.9,
        sfx: "warn",
      },
      {
        title: "CHUYỂN SANG HYPEROS",
        sub: "Nền tảng hợp nhất toàn tập đoàn",
        top: 375,
        right: 68,
        width: 510,
        variant: "yellow",
        t: 4.7,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "KẾT NỐI HỆ SINH THÁI TOÀN DIỆN: NGƯỜI × XE × NHÀ",
        icon: "home",
        variant: "green",
        maxWidth: 1080,
        t: 7.4,
        sfx: "sparkle",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 30 — Full Motion (#34 chat-debate-thread): Lei Jun Bet vs Rice Cooker Mockery
// ---------------------------------------------------------------------------
function buildScene30(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 1.0, "slam");
  queueSfx(t.start, 6.4, "warn");

  const body = `
    ${headerHtml("s30", "CANH BẠC CUỐI CÙNG CỦA LÔI QUÂN", "NGÀNH Ô TÔ ĐIỆN")}

    <div class="cm-card orange" id="s30-lei" data-layout-allow-overlap style="position:absolute;left:90px;top:155px;width:820px;height:560px;padding:34px;box-shadow:12px 12px 0 #0F0F0F;display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="cm-card yellow" style="display:inline-block;padding:8px 18px;font-size:22px;font-weight:900;box-shadow:4px 4px 0 #0F0F0F;">TUYÊN BỐ LỊCH SỬ</div>
        <div style="font-size:46px;font-weight:900;margin-top:24px;line-height:1.18;">
          ĐẶT CƯỢC TOÀN BỘ DANH TIẾNG CẢ ĐỜI VÀO XE ĐIỆN
        </div>
      </div>
      <div class="cm-card" style="padding:22px 26px;display:flex;align-items:center;gap:18px;">
        ${ICONS.car}
        <div>
          <div style="font-size:30px;font-weight:900;">VỐN BAN ĐẦU: HÀNG CHỤC TỶ TỆ</div>
          <div class="cm-sub" style="font-size:20px;">Đặt cược tất tay ở tuổi ngoài 50</div>
        </div>
      </div>
    </div>

    <div class="cm-card dark" id="s30-vs" data-layout-allow-overlap style="position:absolute;left:885px;top:375px;width:150px;padding:18px;text-align:center;font-size:44px;font-weight:900;color:#F5C518;z-index:14;">
      VS
    </div>

    <div class="cm-card" id="s30-mock" data-layout-allow-overlap style="position:absolute;right:90px;top:155px;width:820px;height:560px;padding:34px;box-shadow:12px 12px 0 #B83B0B;display:flex;flex-direction:column;justify-content:space-between;">
      <div>
        <div class="cm-card pink" style="display:inline-block;padding:8px 18px;font-size:22px;font-weight:900;box-shadow:4px 4px 0 #0F0F0F;">DƯ LUẬN HOÀI NGHI &amp; CƯỜI NHẠO</div>
        <div style="font-size:42px;font-weight:900;margin-top:26px;line-height:1.22;color:#B83B0B;">
          "MỘT HÃNG ĐIỆN THOẠI &amp; NỒI CƠM ĐIỆN THÌ BIẾT GÌ VỀ Ô TÔ?"
        </div>
      </div>
      <div style="display:flex;gap:16px;">
        <div class="cm-card yellow" style="flex:1;padding:16px 20px;display:flex;align-items:center;gap:12px;">
          ${ICONS.phone}
          <span style="font-size:22px;font-weight:900;">HÃNG ĐIỆN THOẠI</span>
        </div>
        <div class="cm-card yellow" style="flex:1;padding:16px 20px;display:flex;align-items:center;gap:12px;">
          ${ICONS.bowl}
          <span style="font-size:22px;font-weight:900;">NỒI CƠM ĐIỆN</span>
        </div>
      </div>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card green" id="s30-bot" data-layout-allow-overlap style="max-width:960px;padding:16px 28px;font-size:26px;font-weight:900;text-align:center;">
        NHỮNG NGHI NGỜ LỚN NHẤT TRƯỚC GIỜ XIAOMI BƯỚC VÀO ĐƯỜNG ĐUA BỐN BÁNH
      </div>
    </div>`;

  const js = `
    popIn('#s30-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s30-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s30-lei', 0.85, { x: -34 }, { x: 0 }, 0.45, 'back.out(1.4)');
    popIn('#s30-vs', 5.8, { scale: 0.5 }, { scale: 1 }, 0.38, 'back.out(1.8)');
    popIn('#s30-mock', 6.3, { x: 34 }, { x: 0 }, 0.45, 'back.out(1.4)');
    popIn('#s30-bot', 7.5, { y: 20 }, { y: 0 }, 0.4);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 31 — Way B: 02/2024 Apple Car Cancelled (10 years, >$10B burned)
// ---------------------------------------------------------------------------
function buildScene31(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-31.mp4",
    kicker: "CÚ RÚT LUI CHẤN ĐỘNG TỪ APPLE",
    kickerStyle: "pink",
    datePill: "02 / 2024",
    flags: ["US"],
    shadow: "pink",
    winRect: { left: 160, top: 108, width: 1320, height: 730 },
    stamp: {
      text: "APPLE CAR HỦY BỎ • 10 NĂM • > $10 TỶ USD",
      top: 150,
      right: 110,
      rot: -4,
      color: "#B83B0B",
      t: 3.8,
      sfx: "slam",
    },
    bottomCards: [
      {
        title: "THÁNG 02/2024: APPLE TUYÊN BỐ DỪNG CUỘC CHƠI XE ĐIỆN SAU 10 NĂM ĐỐT TIỀN",
        icon: "broken",
        variant: "pink",
        maxWidth: 1200,
        t: 2.0,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 32 — Way B: 03/2024 Xiaomi SU7 (>135k units, passes Tesla Model 3 CN)
// ---------------------------------------------------------------------------
function buildScene32(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-32.mp4",
    kicker: "ĐÚNG 1 THÁNG SAU: ĐẾ CHẾ SU7 RA TRẬN",
    datePill: "03 / 2024",
    flags: ["CN"],
    shadow: "orange",
    winRect: { left: 100, top: 108, width: 1220, height: 720 },
    sideCards: [
      {
        title: "SEDAN THỂ THAO XIAOMI SU7",
        sub: "Ra mắt tháng 03/2024 gây bão toàn cầu",
        icon: "car",
        top: 125,
        right: 68,
        width: 510,
        variant: "orange-shadow",
        t: 5.7,
        sfx: "pop",
      },
      {
        title: "> 135.000 XE GIAO TRONG 2024",
        sub: "Đạt kỷ lục ngay trong năm đầu tiên",
        top: 340,
        right: 68,
        width: 510,
        variant: "yellow",
        t: 13.1,
        sfx: "ping",
      },
      {
        title: "VƯỢT TESLA MODEL 3 (TRUNG QUỐC)",
        sub: "Nhiều lần vượt mặt đối thủ Mỹ về doanh số",
        flag: "CN",
        top: 550,
        right: 68,
        width: 510,
        variant: "green",
        t: 17.5,
        sfx: "ding",
      },
    ],
    bottomCards: [
      {
        title: "KẾT NỐI LIỀN MẠCH GIỮA ĐIỆN THOẠI & NHÀ THÔNG MINH XIAOMI",
        variant: "green-shadow",
        maxWidth: 1120,
        t: 10.2,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 33 — Way A Fullscreen: SU7 Ultra 1.548HP Nurburgring 6'22"091 + Real Press
// ---------------------------------------------------------------------------
function buildScene33(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-33.mp4",
    wayA: true,
    kicker: "QUÁI VẬT ĐƯỜNG ĐUA XIAOMI SU7 ULTRA",
    datePill: "02 / 2025",
    flags: ["DE"],
    article: {
      slug: "art-08-mi-su7-ultra",
      right: 68,
      top: 112,
      width: 680,
      shadow: "ink",
      tShow: 4.3,
      tHl: 8.0,
    },
    cornerBadges: [
      {
        text: "1.548 MÃ LỰC • 529.900 TỆ",
        top: 120,
        left: 68,
        bg: "#F5C518",
        icon: "bolt",
        t: 6.2,
        sfx: "ping",
      },
      {
        text: "SU7 ULTRA PROTOTYPE • NÜRBURGRING 6'22\"091",
        bottom: 44,
        left: 68,
        bg: "#136636",
        flag: "DE",
        t: 13.4,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 34 — Way B: SUV YU7 835km (2025) & Sky Nomad EREV (2026)
// ---------------------------------------------------------------------------
function buildScene34(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-34a.mp4", start: 0, dur: 6.5 },
      { file: "shot-34b.mp4", start: 6.3, dur: 6.45 },
    ],
    kicker: "MỞ RỘNG ĐỘI HÌNH SUV ĐIỆN",
    datePill: "2025 – 2026",
    shadow: "green",
    winRect: { left: 100, top: 108, width: 1220, height: 720 },
    sideCards: [
      {
        title: "SUV XIAOMI YU7 (GIỮA 2025)",
        sub: "Tầm hoạt động lên tới 835 km",
        icon: "bolt",
        top: 140,
        right: 68,
        width: 510,
        variant: "yellow",
        t: 1.4,
        sfx: "pop",
      },
      {
        title: "SUV SKY NOMAD EREV (2026)",
        sub: "Dòng SUV mở rộng tầm hoạt động",
        icon: "car",
        top: 400,
        right: 68,
        width: 510,
        variant: "pink",
        t: 7.4,
        sfx: "ping",
      },
    ],
    bottomCards: [
      {
        title: "BÀN ĐẠP ĐƯA MẢNG XE ĐIỆN XIAOMI CHẠM MỐC 500.000 XE GIAO LŨY KẾ",
        variant: "green",
        maxWidth: 1160,
        t: 11.2,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 35 — Full Motion + 2 Real CnEVPost Articles: 500k, 50,168 Oct/26, 23% Revenue
// ---------------------------------------------------------------------------
function buildScene35(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 2.2, "ping");
  queueSfx(t.start, 6.2, "ding");

  const art09 = buildArticleFrame("art-09-cnevpost-500k", {
    id: "s35-a09",
    left: 68,
    top: 114,
    width: 660,
    shadow: "green",
  });
  const art10 = buildArticleFrame("art-10-cnevpost-oct2026", {
    id: "s35-a10",
    left: 68,
    top: 564,
    width: 660,
    shadow: "orange",
  });

  const body = `
    ${headerHtml("s35", "QUY MÔ ĐẾ CHẾ XE ĐIỆN TÍNH TỚI 11/2026", "500K XE & 23%")}

    ${art09}
    ${art10}

    <div class="cm-card" id="s35-panel" data-layout-allow-overlap style="position:absolute;left:764px;top:114px;width:1088px;height:882px;padding:30px;box-shadow:12px 12px 0 #0F0F0F;display:flex;flex-direction:column;justify-content:space-between;">
      <div style="display:flex;gap:18px;">
        <div class="cm-card yellow" id="s35-m1" data-layout-allow-overlap style="flex:1;padding:22px;">
          <div style="font-size:19px;font-weight:900;">ĐẦU THÁNG 12 / 2025</div>
          <div style="font-size:48px;font-weight:900;margin-top:6px;">500.000 XE</div>
          <div class="cm-sub" style="font-size:20px;">Cán mốc giao lũy kế</div>
        </div>
        <div class="cm-card pink" id="s35-m2" data-layout-allow-overlap style="flex:1;padding:22px;">
          <div style="font-size:19px;font-weight:900;">RIÊNG THÁNG 10 / 2026</div>
          <div style="font-size:48px;font-weight:900;margin-top:6px;">50.168 XE</div>
          <div class="cm-sub" style="font-size:20px;">Giao trong 1 tháng</div>
        </div>
      </div>

      <!-- Revenue Mix Bar -->
      <div style="background:#EFE9D9;border:4px solid #0F0F0F;border-radius:18px;padding:26px;" data-layout-allow-overlap>
        <div style="font-size:26px;font-weight:900;margin-bottom:18px;">CƠ CẤU DOANH THU TẬP ĐOÀN XIAOMI (2026)</div>
        <div style="display:flex;height:78px;border:4px solid #0F0F0F;border-radius:14px;overflow:hidden;font-weight:900;">
          <div style="width:41%;background:#FBF7EC;display:flex;align-items:center;justify-content:center;font-size:22px;border-right:3px solid #0F0F0F;">SMARTPHONE 41%</div>
          <div style="width:27%;background:#F5C518;display:flex;align-items:center;justify-content:center;font-size:22px;border-right:3px solid #0F0F0F;">IOT 27%</div>
          <div id="s35-ev-seg" style="width:24%;background:#E85A1F;color:#0F0F0F;display:flex;align-items:center;justify-content:center;font-size:22px;border-right:3px solid #0F0F0F;">XE ĐIỆN &amp; AI 23%</div>
          <div style="width:8%;background:#136636;color:#EFE9D9;display:flex;align-items:center;justify-content:center;font-size:18px;">8%</div>
        </div>
      </div>

      <div class="cm-card orange" id="s35-share-call" data-layout-allow-overlap style="padding:24px 28px;display:flex;align-items:center;justify-content:space-between;">
        <div>
          <div style="font-size:20px;font-weight:900;">TRỤ CỘT TĂNG TRƯỞNG MỚI</div>
          <div style="font-size:38px;font-weight:900;margin-top:4px;">XE ĐIỆN &amp; AI CHIẾM 23% TỔNG DOANH THU</div>
        </div>
        ${ICONS.car}
      </div>
    </div>`;

  const js = `
    popIn('#s35-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s35-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s35-a09', 0.25, { x: -24 }, { x: 0 }, 0.4);
    sweepHL('.s35-a09-hl', 0.65);
    popIn('#s35-a10', 1.9, { x: -24 }, { x: 0 }, 0.4);
    sweepHL('.s35-a10-hl', 2.4);
    popIn('#s35-m1', 0.35, { y: -18 }, { y: 0 }, 0.38);
    popIn('#s35-m2', 2.2, { y: -18 }, { y: 0 }, 0.38);
    popIn('#s35-share-call', 6.1, { y: 20, scale: 0.94 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 36 — Way B: XRING O1 Chip (05/2025) + Real Press Xiaomi Global
// ---------------------------------------------------------------------------
function buildScene36(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-36a.mp4", start: 0, dur: 9.8 },
      { file: "shot-36b.mp4", start: 9.6, dur: 6.45 },
    ],
    kicker: "KỶ NIỆM 15 NĂM • TỰ CHỦ CÔNG NGHỆ LÕI",
    datePill: "05 / 2025",
    shadow: "orange",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-11-mi-xring-o1",
      right: 68,
      top: 112,
      width: 730,
      shadow: "ink",
      tShow: 8.3,
      tHl: 9.1,
    },
    bottomCards: [
      {
        title: "CHIP TỰ THIẾT KẾ XRING O1 • XIAOMI 15S PRO & PAD 7 ULTRA",
        icon: "cpu",
        variant: "yellow",
        t: 8.4,
        sfx: "ping",
      },
      {
        title: "TỰ CHỦ TỪ SILICON ĐẾN BỐN BÁNH XE",
        icon: "shield",
        variant: "green",
        t: 13.0,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 37 — Full Motion (#20 zoom-out-workspace-reveal): Pre-2017 VN Tech Fans
// ---------------------------------------------------------------------------
function buildScene37(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 7.4, "pop");
  queueSfx(t.start, 16.9, "click");
  queueSfx(t.start, 20.1, "ding");

  const body = `
    ${headerHtml("s37", "HÀNH TRÌNH CHINH PHỤC VIỆT NAM", "TRƯỚC NĂM 2017", { flags: ["VN"] })}

    <div class="cm-card" id="s37-desk-card" data-layout-allow-overlap style="position:absolute;left:90px;top:120px;width:1740px;height:750px;padding:24px;box-shadow:12px 12px 0 #136636;overflow:hidden;">
      <svg viewBox="0 0 1680 690" width="1680" height="690" data-layout-allow-overlap>
        <g id="s37-cam" data-layout-allow-overlap>
          <!-- Desk surface -->
          <rect x="40" y="540" width="1600" height="120" rx="18" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="5"/>

          <!-- Center Phone: Bootloader Unlock & Flash International ROM -->
          <rect x="650" y="65" width="380" height="530" rx="34" fill="#161618" stroke="#0F0F0F" stroke-width="6"/>
          <rect x="678" y="96" width="324" height="450" rx="20" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
          <text x="840" y="152" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#B83B0B">HÀNG XÁCH TAY NỘI ĐỊA</text>

          <g id="s37-unlock" data-layout-allow-overlap>
            <rect x="706" y="190" width="268" height="92" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
            <text x="840" y="232" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">MỞ KHÓA</text>
            <text x="840" y="264" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#0F0F0F">BOOTLOADER</text>
          </g>

          <g id="s37-rom" data-layout-allow-overlap>
            <rect x="706" y="315" width="268" height="110" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
            <text x="840" y="362" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="900" fill="#F5C518">THỨC ĐÊM</text>
            <text x="840" y="398" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#EFE9D9">CÀI ROM QUỐC TẾ</text>
          </g>

          <!-- Left Object: Powerbank -->
          <g id="s37-pbank" data-layout-allow-overlap>
            <rect x="130" y="210" width="380" height="270" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
            <rect x="160" y="242" width="320" height="120" rx="12" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
            <text x="320" y="294" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#0F0F0F">SẠC DỰ PHÒNG</text>
            <text x="320" y="334" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#136636">GIÁ RẺ KHÓ TIN</text>
            <text x="320" y="432" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#0F0F0F">TRUYỀN TAY NHAU</text>
          </g>

          <!-- Right Object: Mi Band -->
          <g id="s37-miband" data-layout-allow-overlap>
            <rect x="1170" y="210" width="380" height="270" rx="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/>
            <rect x="1200" y="242" width="320" height="120" rx="12" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="4"/>
            <text x="1360" y="296" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#F5C518">MI BAND</text>
            <text x="1360" y="334" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="20" font-weight="800" fill="#EFE9D9">VÒNG ĐEO TAY QUỐC DÂN</text>
            <text x="1360" y="432" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#0F0F0F">SINH VIÊN &amp; DÂN TECH</text>
          </g>
        </g>
      </svg>
    </div>

    <div class="cm-lower-banner" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s37-bot" data-layout-allow-overlap style="max-width:1180px;padding:15px 28px;font-size:24px;font-weight:900;text-align:center;">
        CHƯA CẦN VĂN PHÒNG CHÍNH THỨC — CỘNG ĐỒNG FAN VIỆT ĐÃ ĐÔNG ĐẢO TỪ TRƯỚC 2017
      </div>
    </div>`;

  const js = `
    popIn('#s37-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s37-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    tl.set('#s37-cam', { svgOrigin: '840 345', scale: 1.32 }, 0);
    // Zoom out desk reveal around 14.5s as voice shifts to full community desk
    tl.to('#s37-cam', { scale: 1.0, duration: 1.8, ease: 'power2.inOut' }, 14.5);
    popIn('#s37-unlock', 16.8, { scale: 0.88 }, { scale: 1 }, 0.4, 'back.out(1.5)');
    popIn('#s37-rom', 18.0, { scale: 0.88 }, { scale: 1 }, 0.4, 'back.out(1.5)');
    popIn('#s37-pbank', 19.8, { x: -30 }, { x: 0 }, 0.42);
    popIn('#s37-miband', 21.0, { x: 30 }, { x: 0 }, 0.42);
    popIn('#s37-bot', 7.3, { y: 20 }, { y: 0 }, 0.42);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 38 — Way B: 15/03/2017 Digiworld Entry + Real Dan Tri Newspaper
// ---------------------------------------------------------------------------
function buildScene38(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-38.mp4",
    kicker: "CHÍNH THỨC ĐẶT CHÂN VÀO VIỆT NAM",
    datePill: "15 / 03 / 2017",
    flags: ["VN"],
    shadow: "orange",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-12-dantri-2017",
      right: 68,
      top: 112,
      width: 730,
      shadow: "ink",
      tShow: 2.2,
      tHl: 3.1,
    },
    bottomCards: [
      {
        title: "REDMI 4A • 2,99 TRIỆU",
        sub: "Bắt tay nhà phân phối Digiworld",
        variant: "green-shadow",
        t: 7.1,
        sfx: "pop",
      },
      {
        title: "REDMI NOTE 4 • 4,69 TRIỆU",
        sub: "Gây náo loạn phân khúc tầm trung",
        variant: "yellow",
        t: 9.7,
        sfx: "click",
      },
      {
        title: "XIAOMI MI MIX • 16,99 TRIỆU",
        sub: "Siêu phẩm không viền trình làng VN",
        variant: "pink",
        t: 12.8,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 39 — Way B: 06/01/2018 First Mi Store Crescent Mall + Real VnExpress
// ---------------------------------------------------------------------------
function buildScene39(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-39.mp4",
    kicker: "MI STORE ỦY QUYỀN ĐẦU TIÊN TẠI VIỆT NAM",
    datePill: "06 / 01 / 2018",
    flags: ["VN"],
    shadow: "green",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-13-vnexpress-2018",
      right: 68,
      top: 112,
      width: 730,
      shadow: "orange",
      tShow: 2.6,
      tHl: 3.8,
    },
    bottomCards: [
      {
        title: "KHAI TRƯƠNG TẠI CRESCENT MALL (TP.HCM)",
        flag: "VN",
        variant: "green-shadow",
        t: 2.7,
      },
      {
        title: "HÀNG NGHÌN NGƯỜI XẾP HÀNG KÍN LỐI — CHẤN ĐỘNG BÁN LẺ VN",
        variant: "yellow",
        t: 6.3,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 40 — Full Motion: Breaking Out of "Cheap Student Phone" vs Samsung Shadow
// ---------------------------------------------------------------------------
function buildScene40(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 3.3, "slam");
  queueSfx(t.start, 6.2, "ping");

  const body = `
    ${headerHtml("s40", "GIỚI HẠN CỦA MÁC GIÁ RẺ", "BƯỚC NGOẶT TẤT YẾU", { flags: ["VN"] })}

    <div class="cm-card" id="s40-stage" data-layout-allow-overlap style="position:absolute;left:90px;top:120px;width:1740px;height:740px;padding:30px;box-shadow:12px 12px 0 #0F0F0F;">
      <svg viewBox="0 0 1680 670" width="1680" height="670" data-layout-allow-overlap>
        <!-- Left trapped box: Cheap phone for students -->
        <rect x="80" y="340" width="470" height="240" rx="20" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <text x="315" y="430" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">"MÁY GIÁ RẺ</text>
        <text x="315" y="476" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="30" font-weight="900" fill="#0F0F0F">CHO SINH VIÊN"</text>
        <text x="315" y="530" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="22" font-weight="800" fill="#B83B0B">KHÔNG ĐỦ ĐỂ LÊN TOP 1</text>

        <!-- Center/Right Giant Monolith: Samsung Shadow -->
        <g id="s40-sam" data-layout-allow-overlap>
          <rect x="650" y="95" width="600" height="485" rx="24" fill="#161618" stroke="#0F0F0F" stroke-width="6"/>
          <text x="950" y="295" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="38" font-weight="900" fill="#EFE9D9">CÁI BÓNG KHỔNG LỒ</text>
          <text x="950" y="355" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="44" font-weight="900" fill="#F5C518">SAMSUNG VIỆT NAM</text>
        </g>

        <!-- Breakthrough arrow 2024-2026 -->
        <g id="s40-break" data-layout-allow-overlap>
          <path d="M 320 320 C 560 120 1180 60 1480 95" fill="none" stroke="#E85A1F" stroke-width="14" stroke-linecap="round"/>
          <polygon points="1495,97 1452,70 1456,120" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3"/>
          <rect x="1290" y="160" width="340" height="140" rx="18" fill="#136636" stroke="#0F0F0F" stroke-width="5"/>
          <text x="1460" y="218" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#F5C518">BƯỚC NGOẶT</text>
          <text x="1460" y="262" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="32" font-weight="900" fill="#EFE9D9">2024 – 2026</text>
        </g>
      </svg>
    </div>`;

  const js = `
    popIn('#s40-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s40-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s40-sam', 3.2, { scale: 0.9, y: 20 }, { scale: 1, y: 0 }, 0.45);
    popIn('#s40-break', 6.1, { scale: 0.88, x: -20 }, { scale: 1, x: 0 }, 0.45, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 41 — Way B: 3 Pillars VN 2024-2026 (Store 09/2025, 100 TTBH [A3 PA1], Mijia)
// ---------------------------------------------------------------------------
function buildScene41(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    broll: "shot-41.mp4",
    kicker: "CHIẾN DỊCH 3 MŨI NHỌN TẠI VIỆT NAM",
    datePill: "2024 – 2026",
    flags: ["VN"],
    shadow: "green",
    winRect: { left: 68, top: 112, width: 1010, height: 568 },
    article: {
      slug: "art-14-sggp-2025",
      right: 68,
      top: 112,
      width: 730,
      shadow: "orange",
      tShow: 4.0,
      tHl: 5.0,
    },
    bottomCards: [
      {
        title: "01 • XIAOMI STORE TRỰC TIẾP",
        sub: "Crescent Mall (09/2025)",
        variant: "green-shadow",
        t: 3.8,
        sfx: "pop",
      },
      {
        title: "02 • 100 TRUNG TÂM BẢO HÀNH",
        sub: "Phủ kín mạng lưới hậu mãi toàn quốc",
        variant: "yellow",
        t: 10.3,
        sfx: "ping",
      },
      {
        title: "03 • GIA DỤNG LỚN MIJIA",
        sub: "Tủ lạnh • Máy giặt sấy • Máy lạnh",
        icon: "home",
        variant: "pink",
        t: 12.8,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 42 — Way B: Dual Pincer Strategy (Redmi Note 17 & 17T/18 Pro Max Leica)
// ---------------------------------------------------------------------------
function buildScene42(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-42a.mp4", start: 0, dur: 8.1 },
      { file: "shot-42b.mp4", start: 7.9, dur: 6.65 },
    ],
    kicker: "CHIẾN LƯỢC ĐÁNH HAI GỌNG KÌM",
    datePill: "2026 LINEUP",
    flags: ["VN", "DE"],
    shadow: "orange",
    winRect: { left: 480, top: 118, width: 960, height: 670 },
    sideCards: [
      {
        title: "REDMI NOTE 17 SERIES",
        sub: "Pin 10.000 mAh • Tăng trưởng +160% sau 10 ngày lên kệ",
        icon: "bolt",
        top: 180,
        left: 68,
        width: 390,
        variant: "yellow",
        t: 2.7,
        sfx: "pop",
      },
      {
        title: "17T & 18 PRO MAX LEICA",
        sub: "Chinh phục nhóm khách hàng cao cấp chịu chi",
        icon: "camera",
        top: 180,
        right: 68,
        width: 390,
        variant: "pink",
        t: 9.4,
        sfx: "ping",
      },
    ],
    bottomCards: [
      {
        title: "GIỮ VỮNG PHÂN KHÚC QUỐC DÂN ĐỒNG THỜI BỨT PHÁ LÊN FLAGSHIP CAO CẤP",
        variant: "green",
        maxWidth: 1180,
        t: 7.8,
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 43 — Full Motion (#10) + 2 Real Newspapers: Q2 21% Top 2 -> Q3/2026 #1 VN 27%
// ---------------------------------------------------------------------------
function buildScene43(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 1.5, "pop");
  queueSfx(t.start, 5.4, "ding");
  queueSfx(t.start, 9.6, "sparkle");

  const art15 = buildArticleFrame("art-15-sggp-2026", {
    id: "s43-a15",
    left: 68,
    top: 114,
    width: 660,
    shadow: "green",
  });
  const art01 = buildArticleFrame("art-01-vneconomy", {
    id: "s43-a01",
    left: 68,
    top: 564,
    width: 660,
    shadow: "orange",
  });

  const body = `
    ${headerHtml("s43", "QUẢ NGỌT TẠI THỊ TRƯỜNG VIỆT NAM", "TOP 2 → #1 VN", { flags: ["VN"] })}

    ${art15}
    ${art01}

    <div class="cm-card" id="s43-chart" data-layout-allow-overlap style="position:absolute;left:764px;top:114px;width:1088px;height:882px;padding:30px;box-shadow:12px 12px 0 #0F0F0F;display:flex;flex-direction:column;justify-content:space-between;">
      <div style="font-size:32px;font-weight:900;text-align:center;">THỊ PHẦN SMARTPHONE XIAOMI TẠI VIỆT NAM (2026)</div>

      <svg viewBox="0 0 1000 580" width="1000" height="580" data-layout-allow-overlap>
        <line x1="90" y1="485" x2="920" y2="485" stroke="#0F0F0F" stroke-width="5"/>

        <!-- Q2/2026 Bar: 21% (Top 2) -->
        <g id="s43-bar1" data-layout-allow-overlap>
          <rect x="200" y="210" width="230" height="275" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
          <text x="315" y="188" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="44" font-weight="900" fill="#0F0F0F">21%</text>
          <text x="315" y="340" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="28" font-weight="900" fill="#0F0F0F">TOP 2</text>
          <text x="315" y="534" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#0F0F0F">QUÝ 2 / 2026</text>
        </g>

        <!-- Growth Arrow between bars -->
        <path id="s43-arrow" d="M 445 205 L 555 120" stroke="#136636" stroke-width="8" stroke-linecap="round"/>
        <polygon points="562,115 532,116 549,141" fill="#136636"/>

        <!-- Q3/2026 Bar: 27% (#1 Vietnam, +50% YoY) -->
        <g id="s43-bar2" data-layout-allow-overlap>
          <rect x="570" y="110" width="250" height="375" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
          <text x="695" y="88" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="48" font-weight="900" fill="#B83B0B">27% (+50%)</text>
          <text x="695" y="275" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="34" font-weight="900" fill="#0F0F0F">HẠNG #1</text>
          <text x="695" y="320" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="24" font-weight="900" fill="#0F0F0F">VIỆT NAM</text>
          <text x="695" y="534" text-anchor="middle" font-family="Be Vietnam Pro, sans-serif" font-size="26" font-weight="900" fill="#B83B0B">QUÝ 3 / 2026</text>
        </g>
      </svg>

      <div class="cm-card green" id="s43-omdia" data-layout-allow-overlap style="padding:18px 26px;text-align:center;font-size:25px;font-weight:900;">
        CHÍNH THỨC SOÁN NGÔI TOP 1 VIỆT NAM (+50% CÙNG KỲ THEO BÁO CÁO OMDIA)
      </div>
    </div>`;

  const js = `
    popIn('#s43-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s43-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s43-a15', 0.3, { x: -24 }, { x: 0 }, 0.4);
    sweepHL('.s43-a15-hl', 1.8);
    popIn('#s43-bar1', 1.4, { y: 30, scale: 0.92 }, { y: 0, scale: 1 }, 0.45, 'back.out(1.4)');
    drawStroke('#s43-arrow', 5.0, 0.5);
    popIn('#s43-a01', 5.1, { x: -24 }, { x: 0 }, 0.4);
    sweepHL('.s43-a01-hl', 7.8);
    popIn('#s43-bar2', 5.4, { y: 40, scale: 0.92 }, { y: 0, scale: 1 }, 0.5, 'back.out(1.6)');
    popIn('#s43-omdia', 9.6, { y: 18 }, { y: 0 }, 0.4);
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 44 — Full Motion (#8) + 2 Real Articles: 99.1B, Top 3 47 Markets, 94 Points [PA1]
// ---------------------------------------------------------------------------
function buildScene44(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 4.4, "pop");
  queueSfx(t.start, 7.0, "click");
  queueSfx(t.start, 11.8, "ping");
  queueSfx(t.start, 16.4, "ding");
  queueSfx(t.start, 20.6, "slam");

  const art16 = buildArticleFrame("art-16-mi-q1-2026", {
    id: "s44-a16",
    left: 68,
    top: 114,
    width: 660,
    shadow: "orange",
  });
  const art15b = buildArticleFrame("art-15b-sggp-94baohanh", {
    id: "s44-a15b",
    left: 68,
    top: 564,
    width: 660,
    shadow: "green",
  });

  const body = `
    ${headerHtml("s44", "BỨC TRANH TOÀN CẢNH TỚI THÁNG 11/2026", "KHÔNG PHẢI ĂN MAY", { flags: ["VN"] })}

    ${art16}
    ${art15b}

    <div style="position:absolute;left:764px;top:114px;width:1088px;height:882px;display:flex;flex-direction:column;justify-content:space-between;" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s44-c1" data-layout-allow-overlap style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:19px;font-weight:900;">DOANH THU QUÝ 1 / 2026</div>
          <div style="font-size:44px;font-weight:900;margin-top:4px;">99,1 TỶ NHÂN DÂN TỆ</div>
        </div>
        ${ICONS.shield}
      </div>

      <div class="cm-card" id="s44-c2" data-layout-allow-overlap style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:19px;font-weight:900;color:#136636;">VỊ THẾ TOÀN CẦU</div>
          <div style="font-size:38px;font-weight:900;margin-top:4px;">TOP 3 THẾ GIỚI • TOP 3 TẠI 47 QUỐC GIA</div>
        </div>
        ${ICONS.check}
      </div>

      <div class="cm-card pink" id="s44-c3" data-layout-allow-overlap style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:19px;font-weight:900;">HẬU MÃI &amp; HỆ SINH THÁI TẠI VIỆT NAM</div>
          <div style="font-size:36px;font-weight:900;margin-top:4px;">94 ĐIỂM BẢO HÀNH (SGGP 08/2026) &amp; MIJIA</div>
        </div>
        ${ICONS.home}
      </div>

      <div class="cm-card orange" id="s44-c4" data-layout-allow-overlap style="padding:22px 28px;display:flex;justify-content:space-between;align-items:center;">
        <div>
          <div style="font-size:19px;font-weight:900;">CỘT MỐC LỊCH SỬ TẠI VIỆT NAM</div>
          <div style="font-size:42px;font-weight:900;margin-top:4px;">#1 THỊ PHẦN SMARTPHONE (27%)</div>
        </div>
        ${FLAGS.VN}
      </div>

      <div class="cm-card dark" id="s44-c5" data-layout-allow-overlap style="padding:20px 28px;text-align:center;font-size:30px;font-weight:900;color:#F5C518;border-color:#B83B0B;">
        ✕ KHÔNG CÒN LÀ "HIỆN TƯỢNG GIÁ RẺ ĂN MAY"
      </div>
    </div>`;

  const js = `
    popIn('#s44-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s44-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s44-a16', 0.3, { x: -24 }, { x: 0 }, 0.4);
    sweepHL('.s44-a16-hl', 3.8);
    popIn('#s44-c1', 4.3, { x: 26 }, { x: 0 }, 0.42);
    popIn('#s44-c2', 6.9, { x: 26 }, { x: 0 }, 0.42);
    popIn('#s44-a15b', 11.4, { x: -24 }, { x: 0 }, 0.4);
    sweepHL('.s44-a15b-hl', 12.1);
    popIn('#s44-c3', 11.7, { x: 26 }, { x: 0 }, 0.42);
    popIn('#s44-c4', 16.3, { x: 26 }, { x: 0 }, 0.42, 'back.out(1.4)');
    popIn('#s44-c5', 20.5, { scale: 0.9 }, { scale: 1 }, 0.42, 'back.out(1.6)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 45 — Way B: 16 Years Journey (2010 Bowl -> 2026 1.548HP & In-house Chip)
// ---------------------------------------------------------------------------
function buildScene45(t) {
  return buildWayBScene({
    num: t.num,
    title: t.title,
    start: t.start,
    dur: t.dur,
    videos: [
      { file: "shot-45a.mp4", start: 0, dur: 4.5 },
      { file: "shot-45b.mp4", start: 4.3, dur: 6.0 },
    ],
    kicker: "CHẶNG ĐƯỜNG 16 NĂM (2010 – 2026)",
    datePill: "NHÌN LẠI BẢN CHẤT",
    shadow: "orange",
    winRect: { left: 160, top: 108, width: 1600, height: 730 },
    bottomCards: [
      {
        title: "2010: BÁT CHÁO KÊ",
        icon: "bowl",
        variant: "green-shadow",
        t: 2.2,
      },
      {
        title: "2026: SIÊU XE 1.548 MÃ LỰC & CHIP TỰ THIẾT KẾ",
        icon: "bolt",
        variant: "yellow",
        t: 4.4,
        sfx: "ping",
      },
      {
        title: "XIAOMI THẬT SỰ LÀ CÔNG TY NHƯ THẾ NÀO?",
        variant: "orange",
        t: 8.3,
        sfx: "ding",
      },
    ],
  });
}

// ---------------------------------------------------------------------------
// SCENE 46 — Full Motion (#30 detective-evidence-board): Apple vs Samsung vs Xiaomi
// ---------------------------------------------------------------------------
function buildScene46(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 0.45, "pop");
  queueSfx(t.start, 2.9, "pop");
  queueSfx(t.start, 5.4, "ding");
  queueSfx(t.start, 10.9, "click");
  queueSfx(t.start, 12.2, "click");
  queueSfx(t.start, 17.3, "slam");

  const body = `
    ${headerHtml("s46", "CHÂN DUNG ĐẾ CHẾ SAU 16 NĂM", "BẢN SẮC XIAOMI")}

    <svg viewBox="0 0 1920 760" width="1920" height="760" style="position:absolute;left:0;top:120px;" data-layout-allow-overlap>
      <path id="s46-w1" d="M 1480 218 C 1380 390 420 350 360 470" fill="none" stroke="#B83B0B" stroke-width="6" stroke-dasharray="12 8"/>
      <path id="s46-w2" d="M 1480 218 C 1280 390 980 390 960 470" fill="none" stroke="#B83B0B" stroke-width="6" stroke-dasharray="12 8"/>
      <path id="s46-w3" d="M 1480 218 L 1540 470" fill="none" stroke="#B83B0B" stroke-width="6" stroke-dasharray="12 8"/>
    </svg>

    <!-- Top 3 Archetypes -->
    <div style="position:absolute;left:90px;top:135px;width:1740px;display:flex;gap:24px;" data-layout-allow-overlap>
      <div class="cm-card" id="s46-apple" data-layout-allow-overlap style="flex:0.85;padding:28px;">
        <div style="font-size:20px;font-weight:900;color:#262626;">APPLE</div>
        <div style="font-size:32px;font-weight:900;margin-top:8px;">BẬC THẦY TINH GIẢN KHÉP KÍN</div>
      </div>
      <div class="cm-card" id="s46-sam" data-layout-allow-overlap style="flex:0.9;padding:28px;">
        <div style="font-size:20px;font-weight:900;color:#262626;">SAMSUNG</div>
        <div style="font-size:32px;font-weight:900;margin-top:8px;">CHIẾN BINH NẮM LINH KIỆN CỐT LÕI</div>
      </div>
      <div class="cm-card orange" id="s46-xi" data-layout-allow-overlap style="flex:1.25;padding:28px;box-shadow:10px 10px 0 #0F0F0F;">
        <div style="font-size:20px;font-weight:900;">XIAOMI</div>
        <div style="font-size:34px;font-weight:900;margin-top:8px;">KẺ PHỔ CẬP HÓA CÔNG NGHỆ CAO CẤP NHANH NHẤT THẾ GIỚI</div>
      </div>
    </div>

    <!-- Bottom 3 DNA Pillars connected to Xiaomi -->
    <div style="position:absolute;left:90px;top:585px;width:1740px;display:flex;gap:24px;" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s46-d1" data-layout-allow-overlap style="flex:1;padding:26px;">
        <div style="font-size:20px;font-weight:900;color:#B83B0B;">ADN 01</div>
        <div style="font-size:28px;font-weight:900;margin-top:6px;">LẮNG NGHE NGƯỜI DÙNG</div>
        <div class="cm-sub" style="margin-top:8px;">Kiến trúc sư chuỗi cung ứng &amp; hệ sinh thái bậc thầy</div>
      </div>
      <div class="cm-card green" id="s46-d2" data-layout-allow-overlap style="flex:1;padding:26px;">
        <div style="font-size:20px;font-weight:900;color:#F5C518;">ADN 02</div>
        <div style="font-size:28px;font-weight:900;margin-top:6px;">DÁM KHÓA BIÊN 5%</div>
        <div class="cm-sub" style="margin-top:8px;">Chấp nhận lợi nhuận thấp để đổi lấy niềm tin đại chúng</div>
      </div>
      <div class="cm-card pink" id="s46-d3" data-layout-allow-overlap style="flex:1;padding:26px;">
        <div style="font-size:20px;font-weight:900;">ADN 03</div>
        <div style="font-size:28px;font-weight:900;margin-top:6px;">TỰ ĐẬP ĐI XÂY LẠI TỪ 0</div>
        <div class="cm-sub" style="margin-top:8px;">Đủ bản lĩnh tái sinh khi bị dồn vào chân tường</div>
      </div>
    </div>`;

  const js = `
    popIn('#s46-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s46-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s46-apple', 0.4, { y: -20 }, { y: 0 }, 0.42);
    popIn('#s46-sam', 2.8, { y: -20 }, { y: 0 }, 0.42);
    popIn('#s46-xi', 5.3, { scale: 0.9, y: -20 }, { scale: 1, y: 0 }, 0.45, 'back.out(1.5)');
    drawStroke('#s46-w1', 10.4, 0.5);
    popIn('#s46-d1', 10.7, { y: 24 }, { y: 0 }, 0.42);
    drawStroke('#s46-w2', 11.9, 0.5);
    popIn('#s46-d2', 12.1, { y: 24 }, { y: 0 }, 0.42);
    drawStroke('#s46-w3', 16.5, 0.5);
    popIn('#s46-d3', 16.8, { y: 24 }, { y: 0 }, 0.42, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 47 — Full Motion (#12): Little Millet Seed -> Human x Car x Home Field
// ---------------------------------------------------------------------------
function buildScene47(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 2.2, "sparkle");
  queueSfx(t.start, 4.3, "pop");
  queueSfx(t.start, 5.4, "pop");
  queueSfx(t.start, 6.9, "ding");

  const body = `
    ${headerHtml("s47", "TỪ HẠT KÊ NHỎ ĐẾN CÁNH ĐỒNG BAO LA", "2010 → TƯƠNG LAI")}

    <svg viewBox="0 0 1920 780" width="1920" height="780" style="position:absolute;left:0;top:110px;" data-layout-allow-overlap>
      <path id="s47-b1" d="M 960 220 C 720 220 560 390 360 440" fill="none" stroke="#E85A1F" stroke-width="8"/>
      <path id="s47-b2" d="M 960 220 V 440" fill="none" stroke="#136636" stroke-width="8"/>
      <path id="s47-b3" d="M 960 220 C 1200 220 1360 390 1560 440" fill="none" stroke="#136636" stroke-width="8"/>
    </svg>

    <div class="cm-card yellow" id="s47-seed" data-layout-allow-overlap style="position:absolute;left:690px;top:155px;width:540px;padding:26px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;z-index:10;">
      <div style="display:flex;align-items:center;justify-content:center;gap:12px;">
        ${ICONS.bowl}
        <span style="font-size:38px;font-weight:900;">HẠT KÊ NHỎ (2010)</span>
      </div>
      <div class="cm-sub" style="margin-top:8px;font-size:22px;">Nở rộ thành cánh đồng hệ sinh thái bao la</div>
    </div>

    <div class="cm-card orange" id="s47-c1" data-layout-allow-overlap style="position:absolute;left:110px;top:525px;width:520px;padding:28px;text-align:center;box-shadow:9px 9px 0 #0F0F0F;">
      <div style="display:flex;justify-content:center;margin-bottom:10px;">${ICONS.phone}</div>
      <div style="font-size:34px;font-weight:900;">ĐIỆN THOẠI TRÊN TAY</div>
      <div class="cm-sub" style="margin-top:8px;font-size:21px;">Mặt trận khởi đầu của mọi kết nối</div>
    </div>

    <div class="cm-card green" id="s47-c2" data-layout-allow-overlap style="position:absolute;left:700px;top:525px;width:520px;padding:28px;text-align:center;box-shadow:9px 9px 0 #0F0F0F;">
      <div style="display:flex;justify-content:center;margin-bottom:10px;">${ICONS.home}</div>
      <div style="font-size:34px;font-weight:900;">NGÔI NHÀ BẠN Ở</div>
      <div class="cm-sub" style="margin-top:8px;font-size:21px;">Gia dụng thông minh phủ khắp mái ấm</div>
    </div>

    <div class="cm-card pink" id="s47-c3" data-layout-allow-overlap style="position:absolute;left:1290px;top:525px;width:520px;padding:28px;text-align:center;box-shadow:9px 9px 0 #0F0F0F;">
      <div style="display:flex;justify-content:center;margin-bottom:10px;">${ICONS.car}</div>
      <div style="font-size:34px;font-weight:900;">CHIẾC XE BẠN LÁI</div>
      <div class="cm-sub" style="margin-top:8px;font-size:21px;">Đồng hành trên mọi cung đường tương lai</div>
    </div>`;

  const js = `
    popIn('#s47-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s47-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s47-seed', 0.25, { scale: 0.88 }, { scale: 1 }, 0.45, 'back.out(1.4)');
    drawStroke('#s47-b1', 2.2, 0.7);
    drawStroke('#s47-b2', 2.4, 0.7);
    drawStroke('#s47-b3', 2.6, 0.7);
    popIn('#s47-c1', 4.2, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s47-c2', 5.3, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
    popIn('#s47-c3', 6.8, { y: 26, scale: 0.92 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js);
}

// ---------------------------------------------------------------------------
// SCENE 48 — Closing Plate (#136636 Deep Green — Ad-lib B2): First Xiaomi Item & Outro
// ---------------------------------------------------------------------------
function buildScene48(t) {
  queueSfx(t.start, 0.08, "whoosh");
  queueSfx(t.start, 3.1, "pop");
  queueSfx(t.start, 4.0, "pop");
  queueSfx(t.start, 5.0, "pop");
  queueSfx(t.start, 6.4, "click");
  queueSfx(t.start, 9.8, "ding");
  queueSfx(t.start, 13.1, "sparkle");

  const body = `
    ${headerHtml("s48", "GIAO LƯU CÙNG KHÁN GIẢ", "2010 – 2026", { flags: ["VN"] })}

    <div style="position:absolute;left:120px;top:138px;width:1680px;display:flex;flex-direction:column;gap:28px;" data-layout-allow-overlap>
      <div class="cm-card yellow" id="s48-q" data-layout-allow-overlap style="padding:26px 36px;text-align:center;box-shadow:10px 10px 0 #0F0F0F;">
        <div style="font-size:48px;font-weight:900;">MÓN ĐỒ XIAOMI ĐẦU TIÊN BẠN TỪNG MUA LÀ GÌ?</div>
      </div>

      <div style="display:flex;gap:28px;" data-layout-allow-overlap>
        <div class="cm-card" id="s48-i1" data-layout-allow-overlap style="flex:1;padding:28px;text-align:center;box-shadow:8px 8px 0 #E85A1F;">
          <div style="display:flex;justify-content:center;margin-bottom:12px;">${ICONS.phone}</div>
          <div style="font-size:34px;font-weight:900;">ĐIỆN THOẠI REDMI</div>
          <div class="cm-sub" style="margin-top:6px;">Huyền thoại cấu hình cao giá rẻ</div>
        </div>
        <div class="cm-card orange" id="s48-i2" data-layout-allow-overlap style="flex:1;padding:28px;text-align:center;box-shadow:8px 8px 0 #0F0F0F;">
          <div style="display:flex;justify-content:center;margin-bottom:12px;">${ICONS.bolt}</div>
          <div style="font-size:34px;font-weight:900;">SẠC DỰ PHÒNG</div>
          <div class="cm-sub" style="margin-top:6px;">Vật bất ly thân một thời sinh viên</div>
        </div>
        <div class="cm-card pink" id="s48-i3" data-layout-allow-overlap style="flex:1;padding:28px;text-align:center;box-shadow:8px 8px 0 #0F0F0F;">
          <div style="display:flex;justify-content:center;margin-bottom:12px;">${ICONS.check}</div>
          <div style="font-size:34px;font-weight:900;">VÒNG TAY MI BAND</div>
          <div class="cm-sub" style="margin-top:6px;">Thiết bị đeo quốc dân của Mi Fan</div>
        </div>
      </div>

      <div class="cm-card" id="s48-cmt" data-layout-allow-overlap style="padding:20px 30px;text-align:center;font-size:30px;font-weight:900;box-shadow:8px 8px 0 #F5C518;">
        CHIA SẺ KỶ NIỆM CỦA BẠN NGAY DƯỚI PHẦN BÌNH LUẬN NHÁ!
      </div>

      <div class="cm-card yellow" id="s48-thanks" data-layout-allow-overlap style="padding:28px 36px;text-align:center;box-shadow:12px 12px 0 #0F0F0F;">
        <div style="font-size:44px;font-weight:900;">CẢM ƠN CÁC BẠN ĐÃ XEM &amp; ĐĂNG KÝ KÊNH</div>
        <div style="font-size:26px;font-weight:800;margin-top:8px;color:#136636;">TẠM BIỆT MỌI NGƯỜI &bull; HẸN GẶP LẠI Ở VIDEO LẦN SAU</div>
      </div>
    </div>`;

  const js = `
    popIn('#s48-kicker', 0.06, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s48-date', 0.12, { y: -14 }, { y: 0 }, 0.35);
    popIn('#s48-q', 0.4, { scale: 0.92 }, { scale: 1 }, 0.42, 'back.out(1.4)');
    popIn('#s48-i1', 3.05, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.4, 'back.out(1.5)');
    popIn('#s48-i2', 3.95, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.4, 'back.out(1.5)');
    popIn('#s48-i3', 4.95, { y: 24, scale: 0.9 }, { y: 0, scale: 1 }, 0.4, 'back.out(1.5)');
    popIn('#s48-cmt', 6.3, { y: 20 }, { y: 0 }, 0.42);
    popIn('#s48-thanks', 9.7, { scale: 0.88, y: 24 }, { scale: 1, y: 0 }, 0.5, 'back.out(1.5)');
  `;
  return wrapScene(t.num, t.title, t.dur, body, js, "", "cm-outro");
}

export const BUILDERS_PART2 = [
  buildScene25,
  buildScene26,
  buildScene27,
  buildScene28,
  buildScene29,
  buildScene30,
  buildScene31,
  buildScene32,
  buildScene33,
  buildScene34,
  buildScene35,
  buildScene36,
  buildScene37,
  buildScene38,
  buildScene39,
  buildScene40,
  buildScene41,
  buildScene42,
  buildScene43,
  buildScene44,
  buildScene45,
  buildScene46,
  buildScene47,
  buildScene48,
];

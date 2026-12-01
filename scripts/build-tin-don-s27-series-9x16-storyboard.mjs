import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve("videos/tin-don-s27-series-9x16");
const BOARDS_DIR = path.join(ROOT, "boards");
const STILLS_DIR = path.join(BOARDS_DIR, "stills");
const FONTS_CSS_PATH = path.join(ROOT, "assets/fonts/fonts-subcomp.css");
const PARTS_CACHE_DIR = "D:/cache/tin-don-s27-series-9x16/sb-parts";
const CHROME_PROFILE = "D:/cache/chrome-sb916-s27";
const CHROME_EXE = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";

fs.mkdirSync(BOARDS_DIR, { recursive: true });
fs.mkdirSync(PARTS_CACHE_DIR, { recursive: true });
fs.mkdirSync(CHROME_PROFILE, { recursive: true });

if (!fs.existsSync(CHROME_EXE)) {
  throw new Error(`Missing Chrome executable at ${CHROME_EXE}`);
}

const rawFontsCss = fs.readFileSync(FONTS_CSS_PATH, "utf8");
const localFontsCss = rawFontsCss.replace(/url\('\.\//g, "url('../assets/fonts/");

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Inline SVG mini-icons (NO unicode checkmarks/emojis)
const MINI_SVG = {
  check: `<svg width="13" height="13" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:5px;"><circle cx="12" cy="12" r="10.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/><path d="M7.5 12.2 L10.6 15.2 L16.8 8.8" fill="none" stroke="#EFE9D9" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  bolt: `<svg width="13" height="13" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:5px;"><polygon points="14,2 5,13 11,13 9,22 19,10 13,10" fill="#F5C518" stroke="#0F0F0F" stroke-width="2" stroke-linejoin="round"/></svg>`,
  flame: `<svg width="13" height="13" viewBox="0 0 24 24" style="vertical-align:-2px;margin-right:5px;"><circle cx="12" cy="12" r="9" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.2"/><circle cx="12" cy="12" r="4" fill="#F5C518"/></svg>`,
  kr: `<svg width="16" height="11" viewBox="0 0 60 40" style="vertical-align:-1px;margin-right:5px;border-radius:2px;border:1px solid #0F0F0F;"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="9" fill="#DC2626"/><path d="M21 20 A9 9 0 0 0 39 20 A4.5 4.5 0 0 1 30 20 A4.5 4.5 0 0 0 21 20 Z" fill="#1D4ED8"/></svg>`,
};

// 11 DISTINCT 9:16 FULL-MOTION INLINE SVG METAPHORS (ZERO stacked box wire repetition, ZERO emojis)
const FM_SVGS = {
  // #01: Surgical Blueprint Grid & Pipette Drip Dropper
  fm01: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <!-- Top Pipette + Drip (+5% cũ) -->
    <rect x="26" y="12" width="308" height="106" rx="18" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5"/>
    <rect x="44" y="26" width="54" height="78" rx="10" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="3"/>
    <circle cx="58" cy="40" r="4.5" fill="#0F0F0F"/><circle cx="58" cy="52" r="4.5" fill="#0F0F0F"/><circle cx="58" cy="64" r="4.5" fill="#0F0F0F"/>
    <!-- Pipette angled -->
    <g transform="translate(132,20) rotate(28)">
      <rect x="0" y="0" width="22" height="14" rx="7" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
      <rect x="4" y="14" width="14" height="32" rx="4" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.5"/>
      <polygon points="7,46 15,46 11,58" fill="#136636" stroke="#0F0F0F" stroke-width="2"/>
    </g>
    <path d="M108 78 C108 78 101 90 108 94 C115 90 108 78 108 78 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/>
    <text x="150" y="54" class="t-bvp" font-size="14" fill="#0F0F0F">NHIỀU THẾ HỆ TRƯỚC</text>
    <rect x="150" y="64" width="166" height="34" rx="9" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="233" y="86" text-anchor="middle" class="t-bvp" font-size="14.5" fill="#8F2900">+5% NHỎ GIỌT</text>

    <!-- Arrow transition -->
    <polygon points="180,144 166,128 174,128 174,120 186,120 186,128 194,128" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>

    <!-- Blueprint Drafting Board -->
    <rect x="26" y="156" width="308" height="224" rx="22" fill="#E85A1F" transform="translate(6,6)"/>
    <rect x="26" y="156" width="308" height="224" rx="22" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
    <g stroke="rgba(239,233,217,0.18)" stroke-width="1.2">
      <line x1="26" y1="200" x2="334" y2="200"/><line x1="26" y1="244" x2="334" y2="244"/><line x1="26" y1="288" x2="334" y2="288"/><line x1="26" y1="332" x2="334" y2="332"/>
      <line x1="88" y1="156" x2="88" y2="380"/><line x1="150" y1="156" x2="150" y2="380"/><line x1="212" y1="156" x2="212" y2="380"/><line x1="274" y1="156" x2="274" y2="380"/>
    </g>
    <!-- Blueprint Phone Silhouette with Camera Bar -->
    <rect x="52" y="182" width="112" height="174" rx="18" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-dasharray="6 4"/>
    <rect x="64" y="196" width="88" height="44" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
    <circle cx="82" cy="218" r="10" fill="#0F0F0F"/><circle cx="108" cy="218" r="10" fill="#0F0F0F"/>
    <!-- Caliper measurement arc -->
    <path d="M182 192 H310" stroke="#EFE9D9" stroke-width="2.5"/>
    <circle cx="182" cy="192" r="4" fill="#F5C518"/><circle cx="310" cy="192" r="4" fill="#F5C518"/>
    <text x="246" y="230" text-anchor="middle" class="t-bvp" font-size="22" fill="#F5C518">ĐẠI PHẪU</text>
    <text x="246" y="258" text-anchor="middle" class="t-bvp" font-size="20" fill="#EFE9D9">GALAXY S27</text>
    <text x="246" y="284" text-anchor="middle" class="t-bvp" font-size="14" fill="#FFE373">LỚN NHẤT NHIỀU NĂM</text>
    <rect x="184" y="308" width="126" height="40" rx="20" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
    <text x="247" y="334" text-anchor="middle" class="t-bvp" font-size="16" fill="#0F0F0F">ĐẦU 2027</text>
  </svg>`,

  // #03: Mechanical Balance Scale (Mong chờ vs Cắt gọt)
  fm03: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="34" y="14" width="292" height="50" rx="25" fill="#0F0F0F"/>
    <text x="180" y="45" text-anchor="middle" class="t-bvp" font-size="17" fill="#F5C518">S27 PRO &amp; S27 ULTRA</text>

    <!-- Fulcrum Pillar & Base -->
    <rect x="122" y="314" width="116" height="24" rx="10" fill="#0F0F0F"/>
    <polygon points="180,148 164,316 196,316" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="4" stroke-linejoin="round"/>
    <!-- Tilted Balance Beam -->
    <g transform="rotate(-7 180 148)">
      <rect x="46" y="140" width="268" height="16" rx="8" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/>
      <circle cx="180" cy="148" r="14" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/>
      <circle cx="62" cy="148" r="7" fill="#0F0F0F"/>
      <circle cx="298" cy="148" r="7" fill="#0F0F0F"/>
    </g>

    <!-- Left Tray (Heavier, tilted slightly lower at x=68, y=162..265) -->
    <line x1="65" y1="162" x2="36" y2="230" stroke="#0F0F0F" stroke-width="3"/>
    <line x1="65" y1="162" x2="118" y2="230" stroke="#0F0F0F" stroke-width="3"/>
    <rect x="20" y="226" width="130" height="72" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="3.8"/>
    <circle cx="85" cy="249" r="13" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
    <path d="M79 249 L83.5 253.5 L92 245" fill="none" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/>
    <text x="85" y="282" text-anchor="middle" class="t-bvp" font-size="14" fill="#EFE9D9">MONG CHỜ</text>

    <!-- Right Tray (Orange Cutbacks) -->
    <line x1="295" y1="134" x2="246" y2="206" stroke="#0F0F0F" stroke-width="3"/>
    <line x1="295" y1="134" x2="338" y2="206" stroke="#0F0F0F" stroke-width="3"/>
    <rect x="210" y="202" width="130" height="72" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.8"/>
    <circle cx="275" cy="225" r="13" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.5"/>
    <path d="M270 220 L280 230 M280 220 L270 230" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/>
    <text x="275" y="258" text-anchor="middle" class="t-bvp" font-size="14" fill="#0F0F0F">CẮT GỌT</text>

    <rect x="34" y="348" width="292" height="40" rx="12" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="180" y="373" text-anchor="middle" class="t-bvp" font-size="14" fill="#0F0F0F">TỔNG HỢP TIN MỚI NHẤT</text>
  </svg>`,

  // #04: Fanned Source Receipt Deck + Ink Stamp
  fm04: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <!-- Fanned Receipts Back -->
    <g transform="translate(180,145) rotate(-9)">
      <rect x="-118" y="-92" width="236" height="176" rx="16" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5"/>
    </g>
    <g transform="translate(180,145) rotate(7)">
      <rect x="-118" y="-92" width="236" height="176" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3.5"/>
    </g>
    <!-- Front Main Source Card -->
    <rect x="52" y="42" width="256" height="186" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <rect x="130" y="28" width="100" height="24" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
    <text x="180" y="44" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#0F0F0F">ĐA NGUỒN</text>
    <text x="180" y="84" text-anchor="middle" class="t-bvp" font-size="17" fill="#0F0F0F">TỔNG HỢP RÒ RỈ</text>
    <rect x="74" y="98" width="212" height="28" rx="8" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2"/>
    <text x="180" y="117" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#0F0F0F">SammyGuru • Tom's Guide</text>
    <rect x="74" y="134" width="212" height="28" rx="8" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2"/>
    <text x="180" y="153" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#0F0F0F">Notebookcheck • 3C • Meeco</text>
    <rect x="74" y="172" width="212" height="36" rx="10" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="180" y="195" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#EFE9D9">ĐÍNH CHÍNH BÊN DƯỚI</text>

    <!-- Giant Rotated Ink Stamp -->
    <g transform="translate(180,312) rotate(-7)">
      <rect x="-140" y="-40" width="280" height="80" rx="16" fill="#0F0F0F" transform="translate(5,5)"/>
      <rect x="-140" y="-40" width="280" height="80" rx="16" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4.5"/>
      <rect x="-131" y="-31" width="262" height="62" rx="10" fill="none" stroke="#0F0F0F" stroke-width="2.5" stroke-dasharray="6 4"/>
      <text x="0" y="7" text-anchor="middle" class="t-bvp" font-size="21" fill="#0F0F0F">KHÔNG NHÀ TÀI TRỢ</text>
    </g>
  </svg>`,

  // #08: Stepped Elevation Podium & Chasm Gap + Evidence Clipping
  fm08: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <!-- Highlighted Newspaper Slips -->
    <rect x="24" y="12" width="312" height="66" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
    <rect x="38" y="23" width="136" height="22" rx="6" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
    <text x="106" y="38" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#0F0F0F">NOTEBOOKCHECK</text>
    <rect x="182" y="23" width="140" height="22" rx="6" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/>
    <text x="252" y="38" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#0F0F0F">ANDROID CENTRAL</text>
    <text x="180" y="64" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">"Tin vui Pro &amp; Ultra — Tin buồn S27 &amp; S27+"</text>

    <!-- High Podium (Right) -->
    <rect x="196" y="114" width="140" height="252" rx="16" fill="#E85A1F" transform="translate(5,5)"/>
    <rect x="196" y="114" width="140" height="252" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="4"/>
    <rect x="208" y="128" width="116" height="44" rx="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="266" y="155" text-anchor="middle" class="t-bvp" font-size="15" fill="#0F0F0F">TIN VUI</text>
    <text x="266" y="204" text-anchor="middle" class="t-bvp" font-size="18" fill="#EFE9D9">S27 PRO</text>
    <text x="266" y="229" text-anchor="middle" class="t-bvp" font-size="18" fill="#EFE9D9">&amp; ULTRA</text>
    <text x="266" y="266" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#FFE373">DỒN PHẦN CỨNG</text>
    <text x="266" y="286" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#FFE373">XỊN NHẤT</text>

    <!-- Low Sunken Slab (Left) -->
    <rect x="24" y="270" width="136" height="96" rx="16" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="4"/>
    <text x="92" y="302" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#8F2900">TIN BUỒN</text>
    <text x="92" y="326" text-anchor="middle" class="t-bvp" font-size="16" fill="#0F0F0F">S27 &amp; S27+</text>
    <text x="92" y="348" text-anchor="middle" class="t-bvp" font-size="12" fill="#2A2A2A">TIÊU CHUẨN</text>

    <!-- Vertical Gap Ruler in the Chasm -->
    <line x1="178" y1="126" x2="178" y2="270" stroke="#E85A1F" stroke-width="4.5" stroke-dasharray="6 4"/>
    <polygon points="178,116 170,132 186,132" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/>
    <polygon points="178,278 170,262 186,262" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/>
    <rect x="26" y="182" width="144" height="44" rx="10" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3"/>
    <text x="98" y="201" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">KHOẢNG CÁCH</text>
    <text x="98" y="218" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#0F0F0F">RỘNG HƠN BAO GIỜ</text>
  </svg>`,

  // #10: Split Chat Debate Thread + 3 Tech Fixes Wrench Badge
  fm10: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="22" y="14" width="316" height="270" rx="22" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <rect x="22" y="14" width="316" height="44" rx="18" fill="#0F0F0F"/>
    <text x="180" y="42" text-anchor="middle" class="t-bvp" font-size="15" fill="#F5C518">CỘNG ĐỒNG CHIA 2 PHE</text>

    <!-- Left Green Bubble -->
    <rect x="38" y="76" width="218" height="62" rx="16" fill="#136636" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="54" y="102" class="t-bvp" font-size="13.5" fill="#FFE373">PHE KHEN</text>
    <text x="54" y="124" class="t-bvp" font-size="15.5" fill="#EFE9D9">Mới mẻ, nổi bật hơn</text>

    <!-- Right Pink Bubble -->
    <rect x="104" y="152" width="218" height="62" rx="16" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="120" y="178" class="t-bvp" font-size="13.5" fill="#0F0F0F">PHE CHÊ</text>
    <text x="120" y="200" class="t-bvp" font-size="15.5" fill="#0F0F0F">Khá thô, hơi lạ mắt</text>

    <rect x="52" y="228" width="256" height="38" rx="19" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="180" y="252" text-anchor="middle" class="t-bvp" font-size="13" fill="#0F0F0F">GIỚI PHÂN TÍCH GIẢI THÍCH</text>

    <!-- Bottom Highlight Wrench Card -->
    <rect x="22" y="302" width="316" height="82" rx="18" fill="#E85A1F" transform="translate(5,5)"/>
    <rect x="22" y="302" width="316" height="82" rx="18" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
    <text x="180" y="336" text-anchor="middle" class="t-bvp" font-size="17" fill="#0F0F0F">GIẢI QUYẾT TRIỆT ĐỂ</text>
    <text x="180" y="365" text-anchor="middle" class="t-bvp" font-size="19" fill="#8F2900">3 BÀI TOÁN KỸ THUẬT</text>
  </svg>`,

  // #14: Dual Battery Cylinders + 60W Speedometer Gauge (PA1 STRICT: NO "công suất")
  fm14: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="44" y="8" width="272" height="38" rx="19" fill="#0F0F0F"/>
    <text x="180" y="32" text-anchor="middle" class="t-bvp" font-size="14" fill="#F5C518">CHỨNG NHẬN 3C • 11/2026</text>

    <!-- Left Battery Cell: S27 Ultra -->
    <rect x="64" y="56" width="52" height="12" rx="5" fill="#0F0F0F"/>
    <rect x="24" y="66" width="132" height="162" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <rect x="34" y="84" width="112" height="134" rx="12" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="90" y="114" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#FFE373">S27 ULTRA</text>
    <text x="90" y="148" text-anchor="middle" class="t-bvp" font-size="25" fill="#EFE9D9">5.700</text>
    <text x="90" y="168" text-anchor="middle" class="t-bvp" font-size="13" fill="#EFE9D9">mAh</text>
    <rect x="40" y="182" width="100" height="24" rx="6" fill="#F5C518"/>
    <text x="90" y="198" text-anchor="middle" class="t-bvp" font-size="11" fill="#0F0F0F">ĐỊNH MỨC: 5.534</text>

    <!-- Right Battery Cell: S27 Pro -->
    <rect x="244" y="56" width="52" height="12" rx="5" fill="#0F0F0F"/>
    <rect x="204" y="66" width="132" height="162" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <rect x="214" y="100" width="112" height="118" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="270" y="128" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#0F0F0F">S27 PRO</text>
    <text x="270" y="158" text-anchor="middle" class="t-bvp" font-size="24" fill="#0F0F0F">5.240</text>
    <text x="270" y="176" text-anchor="middle" class="t-bvp" font-size="13" fill="#0F0F0F">mAh</text>
    <rect x="220" y="186" width="100" height="24" rx="6" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="1.5"/>
    <text x="270" y="202" text-anchor="middle" class="t-bvp" font-size="11" fill="#0F0F0F">ĐỊNH MỨC: 5.087</text>

    <!-- Semicircle 60W Speedometer Gauge -->
    <rect x="34" y="244" width="292" height="142" rx="20" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <path d="M90 342 A90 90 0 0 1 270 342" fill="none" stroke="#CFC6AE" stroke-width="22" stroke-linecap="round"/>
    <path d="M90 342 A90 90 0 0 1 262 308" fill="none" stroke="#E85A1F" stroke-width="22" stroke-linecap="round"/>
    <line x1="180" y1="342" x2="248" y2="294" stroke="#0F0F0F" stroke-width="5" stroke-linecap="round"/>
    <circle cx="180" cy="342" r="9" fill="#0F0F0F"/>
    <text x="88" y="366" text-anchor="middle" class="t-bvp" font-size="12" fill="#2A2A2A">45W CŨ</text>
    <text x="180" y="318" text-anchor="middle" class="t-bvp" font-size="28" fill="#136636">60W</text>
    <text x="272" y="366" text-anchor="middle" class="t-bvp" font-size="13" fill="#8F2900">SẠC NHANH</text>
  </svg>`,

  // #16: Isometric X-Ray Exploded Phone Layers
  fm16: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="30" y="12" width="300" height="44" rx="22" fill="#0F0F0F"/>
    <text x="180" y="40" text-anchor="middle" class="t-bvp" font-size="15.5" fill="#F5C518">GIẢI PHẪU CHIP BÊN TRONG</text>

    <!-- Top Stack: S27 ULTRA (Snapdragon) -->
    <rect x="24" y="72" width="312" height="148" rx="18" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5"/>
    <polygon points="40,122 98,98 142,122 84,146" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="2.5"/>
    <polygon points="40,148 98,124 142,148 84,172" fill="#0F0F0F"/>
    <polygon points="40,174 98,150 142,174 84,198" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
    <rect x="78" y="138" width="28" height="22" rx="4" fill="#F5C518" stroke="#EFE9D9" stroke-width="1.5"/>
    <text x="156" y="114" class="t-bvp" font-size="15" fill="#0F0F0F">GALAXY S27 ULTRA</text>
    <rect x="156" y="128" width="160" height="36" rx="10" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="236" y="152" text-anchor="middle" class="t-bvp" font-size="15" fill="#0F0F0F">SNAPDRAGON</text>
    <text x="156" y="188" class="t-bvp" font-size="12.5" fill="#8F2900">ĐỘC QUYỀN TOÀN CẦU</text>

    <!-- Bottom Stack: S27 PRO (Exynos 2700) -->
    <rect x="24" y="236" width="312" height="148" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
    <polygon points="40,286 98,262 142,286 84,310" fill="#CFC6AE" stroke="#0F0F0F" stroke-width="2.5"/>
    <polygon points="40,312 98,288 142,312 84,336" fill="#0F0F0F"/>
    <polygon points="40,338 98,314 142,338 84,362" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <rect x="78" y="302" width="28" height="22" rx="4" fill="#F06CA8" stroke="#EFE9D9" stroke-width="1.5"/>
    <text x="156" y="278" class="t-bvp" font-size="15" fill="#0F0F0F">GALAXY S27 PRO</text>
    <rect x="156" y="292" width="160" height="36" rx="10" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <text x="236" y="316" text-anchor="middle" class="t-bvp" font-size="15" fill="#EFE9D9">EXYNOS 2700</text>
    <text x="156" y="352" class="t-bvp" font-size="12.5" fill="#136636">CÂY NHÀ LÁ VƯỜN</text>
  </svg>`,

  // #19: Circular Silicon Wafer Pipe Manifold & Shut-Off Valve
  fm19: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <!-- Top Circular Silicon Wafer -->
    <circle cx="180" cy="70" r="56" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
    <g stroke="rgba(15,15,15,0.22)" stroke-width="1.5">
      <line x1="140" y1="50" x2="220" y2="50"/><line x1="130" y1="70" x2="230" y2="70"/><line x1="140" y1="90" x2="220" y2="90"/>
      <line x1="160" y1="22" x2="160" y2="118"/><line x1="180" y1="16" x2="180" y2="124"/><line x1="200" y1="22" x2="200" y2="118"/>
    </g>
    <rect x="74" y="48" width="212" height="44" rx="10" fill="#0F0F0F"/>
    <text x="180" y="68" text-anchor="middle" class="t-bvp" font-size="13" fill="#F5C518">SAMSUNG FOUNDRY</text>
    <text x="180" y="84" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#EFE9D9">SẢN LƯỢNG EXYNOS 2700</text>

    <!-- Manifold Pipe Paths -->
    <path d="M140 126 V168 H56 V228" fill="none" stroke="#136636" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M166 126 V228" fill="none" stroke="#136636" stroke-width="10" stroke-linecap="round"/>
    <path d="M196 126 V168 H242 V228" fill="none" stroke="#136636" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M220 126 V150 H308 V228" fill="none" stroke="#DC2626" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="10 7"/>

    <!-- Red Shut-Off Valve Wheel on Ultra Branch -->
    <circle cx="308" cy="184" r="18" fill="#DC2626" stroke="#0F0F0F" stroke-width="3.5"/>
    <path d="M300 176 L316 192 M316 176 L300 192" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/>

    <!-- 3 Open Green Outputs + 1 Blocked -->
    <rect x="20" y="232" width="76" height="84" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="58" y="266" text-anchor="middle" class="t-bvp" font-size="14" fill="#EFE9D9">S27</text>
    <text x="58" y="294" text-anchor="middle" class="t-bvp" font-size="12" fill="#FFE373">ĐỦ</text>

    <rect x="106" y="232" width="76" height="84" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="144" y="266" text-anchor="middle" class="t-bvp" font-size="14" fill="#EFE9D9">S27+</text>
    <text x="144" y="294" text-anchor="middle" class="t-bvp" font-size="12" fill="#FFE373">ĐỦ</text>

    <rect x="192" y="232" width="76" height="84" rx="14" fill="#136636" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="230" y="266" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#EFE9D9">S27 PRO</text>
    <text x="230" y="294" text-anchor="middle" class="t-bvp" font-size="12" fill="#FFE373">ĐỦ</text>

    <rect x="278" y="232" width="66" height="84" rx="14" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.2"/>
    <text x="311" y="266" text-anchor="middle" class="t-bvp" font-size="13" fill="#0F0F0F">ULTRA</text>
    <text x="311" y="294" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#0F0F0F">NGHẼN</text>

    <rect x="24" y="334" width="312" height="46" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
    <text x="180" y="362" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#8F2900">CHƯA ĐỦ GÁNH DOANH SỐ ULTRA</text>
  </svg>`,

  // #20: Dual VS Tachometer Arena + Sforum
  fm20: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="44" y="8" width="272" height="32" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.8"/>
    <text x="180" y="29" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">NGUỒN: SFORUM • PHÂN CẤP CHIP</text>

    <!-- Upper Meter: S27 Pro -->
    <rect x="28" y="52" width="304" height="140" rx="20" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <path d="M56 164 A54 54 0 0 1 164 164" fill="none" stroke="#CFC6AE" stroke-width="14" stroke-linecap="round"/>
    <path d="M56 164 A54 54 0 0 1 142 122" fill="none" stroke="#136636" stroke-width="14" stroke-linecap="round"/>
    <line x1="110" y1="164" x2="138" y2="128" stroke="#0F0F0F" stroke-width="4" stroke-linecap="round"/>
    <circle cx="110" cy="164" r="6" fill="#0F0F0F"/>
    <text x="184" y="92" class="t-bvp" font-size="17" fill="#136636">S27 PRO</text>
    <text x="184" y="118" class="t-bvp" font-size="13.5" fill="#0F0F0F">Exynos 2700 hoặc</text>
    <text x="184" y="138" class="t-bvp" font-size="13.5" fill="#0F0F0F">SD 8 Elite Gen 6</text>
    <rect x="184" y="148" width="132" height="28" rx="8" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="2"/>
    <text x="250" y="167" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">BẢN TIÊU CHUẨN</text>

    <!-- VS Circle -->
    <circle cx="180" cy="212" r="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/>
    <text x="180" y="219" text-anchor="middle" class="t-bvp" font-size="18" fill="#0F0F0F">VS</text>

    <!-- Lower Meter: S27 Ultra Extreme -->
    <rect x="28" y="232" width="304" height="154" rx="20" fill="#E85A1F" transform="translate(5,5)"/>
    <rect x="28" y="232" width="304" height="154" rx="20" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="4"/>
    <path d="M56 352 A54 54 0 0 1 164 352" fill="none" stroke="#2D3139" stroke-width="14" stroke-linecap="round"/>
    <path d="M56 352 A54 54 0 0 1 164 352" fill="none" stroke="#E85A1F" stroke-width="14" stroke-linecap="round"/>
    <line x1="110" y1="352" x2="156" y2="338" stroke="#F5C518" stroke-width="4.5" stroke-linecap="round"/>
    <circle cx="110" cy="352" r="6" fill="#F5C518"/>
    <text x="184" y="274" class="t-bvp" font-size="18" fill="#F5C518">S27 ULTRA</text>
    <text x="184" y="300" class="t-bvp" font-size="14" fill="#EFE9D9">SD 8 Elite Extreme</text>
    <text x="184" y="320" class="t-bvp" font-size="14" fill="#EFE9D9">Xung nhịp cao nhất</text>
    <rect x="184" y="334" width="132" height="30" rx="8" fill="#F06CA8" stroke="#EFE9D9" stroke-width="2"/>
    <text x="250" y="354" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">LỰA CHỌN DUY NHẤT</text>
  </svg>`,

  // #24: 6-Row Compact Spec Comparison Ledger (Page 5 PDF)
  fm24: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="18" y="10" width="324" height="378" rx="18" fill="#E85A1F" transform="translate(5,5)"/>
    <rect x="18" y="10" width="324" height="378" rx="18" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="4"/>
    <!-- Table Header -->
    <rect x="18" y="10" width="324" height="48" rx="14" fill="#0F0F0F"/>
    <text x="72" y="40" text-anchor="middle" class="t-bvp" font-size="12" fill="#E4DCC4">HẠNG MỤC</text>
    <text x="180" y="40" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#F06CA8">S27 PRO</text>
    <text x="288" y="40" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#F5C518">S27 ULTRA</text>
    <line x1="126" y1="58" x2="126" y2="388" stroke="#0F0F0F" stroke-width="2.5"/>
    <line x1="234" y1="58" x2="234" y2="388" stroke="#0F0F0F" stroke-width="2.5"/>

    <!-- Row 1: Man hinh -->
    <text x="72" y="88" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">MÀN HÌNH</text>
    <text x="180" y="88" text-anchor="middle" class="t-bvp" font-size="13" fill="#0F0F0F">6,5 INCH</text>
    <text x="288" y="88" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#136636">6,9" SÁNG HƠN</text>
    <line x1="22" y1="112" x2="338" y2="112" stroke="#CFC6AE" stroke-width="2"/>

    <!-- Row 2: Chip -->
    <text x="72" y="138" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">VI XỬ LÝ</text>
    <text x="180" y="134" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#0F0F0F">Exynos 2700</text>
    <text x="180" y="150" text-anchor="middle" class="t-bvp" font-size="11" fill="#2A2A2A">Gen 6 Chuẩn</text>
    <text x="288" y="134" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#8F2900">SD 8 Elite</text>
    <text x="288" y="150" text-anchor="middle" class="t-bvp" font-size="11" fill="#8F2900">Extreme 2nm</text>
    <line x1="22" y1="166" x2="338" y2="166" stroke="#CFC6AE" stroke-width="2"/>

    <!-- Row 3: Cam sau -->
    <text x="72" y="192" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">CAM SAU</text>
    <text x="180" y="188" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">200+50 MP</text>
    <text x="180" y="205" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#8F2900">Tele 10MP 3x</text>
    <text x="288" y="188" text-anchor="middle" class="t-bvp" font-size="12" fill="#136636">200+50 MP</text>
    <text x="288" y="205" text-anchor="middle" class="t-bvp" font-size="11.5" fill="#136636">Tele 50MP 5x</text>
    <line x1="22" y1="222" x2="338" y2="222" stroke="#CFC6AE" stroke-width="2"/>

    <!-- Row 4: Selfie -->
    <text x="72" y="250" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">SELFIE</text>
    <text x="180" y="250" text-anchor="middle" class="t-bvp" font-size="13" fill="#0F0F0F">16 MP MỚI</text>
    <text x="288" y="250" text-anchor="middle" class="t-bvp" font-size="13" fill="#0F0F0F">16 MP MỚI</text>
    <line x1="22" y1="274" x2="338" y2="274" stroke="#CFC6AE" stroke-width="2"/>

    <!-- Row 5: Pin & Sac -->
    <text x="72" y="302" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">PIN &amp; SẠC</text>
    <text x="180" y="302" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#0F0F0F">5.240 • 60W</text>
    <text x="288" y="302" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#136636">5.700 • 60W</text>
    <line x1="22" y1="328" x2="338" y2="328" stroke="#CFC6AE" stroke-width="2"/>

    <!-- Row 6: S Pen -->
    <text x="72" y="358" text-anchor="middle" class="t-bvp" font-size="12" fill="#0F0F0F">BÚT S PEN</text>
    <circle cx="180" cy="354" r="11" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.2"/>
    <path d="M175 349 L185 359 M185 349 L175 359" stroke="#0F0F0F" stroke-width="2.5" stroke-linecap="round"/>
    <circle cx="288" cy="354" r="11" fill="#136636" stroke="#0F0F0F" stroke-width="2.2"/>
    <path d="M283 354 L287 358 L294 350" fill="none" stroke="#EFE9D9" stroke-width="2.5" stroke-linecap="round"/>
  </svg>`,

  // #26: Closing Finale Dark Green Gear Conveyor & Verdict Stamp
  fm26: `
  <svg viewBox="0 0 360 400" class="fm-svg">
    <rect x="20" y="14" width="320" height="44" rx="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/>
    <text x="180" y="42" text-anchor="middle" class="t-bvp" font-size="15.5" fill="#0F0F0F">MÁY HIỆN TẠI VẪN DÙNG ỔN?</text>

    <!-- Conveyor Rail & 3 Gears -->
    <rect x="22" y="206" width="316" height="22" rx="11" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3.5"/>
    <circle cx="62" cy="217" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
    <circle cx="180" cy="217" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>
    <circle cx="298" cy="217" r="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/>

    <!-- 3 Green Checkpoints Sitting on Conveyor -->
    <rect x="22" y="84" width="98" height="114" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
    <circle cx="71" cy="114" r="14" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <path d="M64 114 L69 119 L78 109" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round"/>
    <text x="71" y="152" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#0F0F0F">PIN LỚN</text>
    <text x="71" y="172" text-anchor="middle" class="t-bvp" font-size="12.5" fill="#136636">&gt;5.000 mAh</text>

    <rect x="131" y="84" width="98" height="114" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
    <circle cx="180" cy="114" r="14" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <path d="M173 114 L178 119 L187 109" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round"/>
    <text x="180" y="152" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#0F0F0F">SẠC NHANH</text>
    <text x="180" y="172" text-anchor="middle" class="t-bvp" font-size="14" fill="#8F2900">60W</text>

    <rect x="240" y="84" width="98" height="114" rx="14" fill="#FBF7EC" stroke="#0F0F0F" stroke-width="3.5"/>
    <circle cx="289" cy="114" r="14" fill="#136636" stroke="#0F0F0F" stroke-width="2.5"/>
    <path d="M282 114 L287 119 L296 109" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round"/>
    <text x="289" y="152" text-anchor="middle" class="t-bvp" font-size="13.5" fill="#0F0F0F">GỌN 6,5"</text>
    <text x="289" y="172" text-anchor="middle" class="t-bvp" font-size="13" fill="#136636">200 MP</text>

    <!-- Finale Rotated Verdict Stamp -->
    <g transform="translate(180,316) rotate(-5)">
      <rect x="-146" y="-42" width="292" height="84" rx="18" fill="#0F0F0F" transform="translate(5,5)"/>
      <rect x="-146" y="-42" width="292" height="84" rx="18" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5"/>
      <text x="0" y="-6" text-anchor="middle" class="t-bvp" font-size="19" fill="#0F0F0F">XỨNG ĐÁNG CHỜ</text>
      <text x="0" y="23" text-anchor="middle" class="t-bvp" font-size="17" fill="#0F0F0F">S27 PRO &amp; S27 ULTRA</text>
    </g>
  </svg>`,
};

// 26 Scenes grouped into 7 visual storyboard rows (Parts 1..6 = 4 scenes each, Part 7 = 2 scenes)
const PARTS = [
  {
    id: "part-01",
    title: "Phần 1 · Mở Đầu & Miễn Trừ Trách Nhiệm (Không CTA)",
    range: "00:00.00 – 00:47.50",
    cards: [
      {
        id: "01", tc: "00:00.00 – 00:08.80", mode: "fm",
        svg: FM_SVGS.fm01,
        topPill: "ĐẦU NĂM 2027", topBg: "#F5C518",
        sub: "Samsung được cho là sẽ thực hiện<br>một cuộc đại phẫu thuật lớn nhất",
        footDesc: "Full Motion SVG #1 · Bàn vẽ đại phẫu & ống nhỏ giọt +5%",
      },
      {
        id: "02", tc: "00:08.80 – 00:20.75", mode: "contain",
        still: "broll-shot-02.jpg",
        topPill: "4 PHIÊN BẢN (+S27 PRO)", topBg: "#F5C518",
        botPill: "PIN PHÁ 5.000 mAh • SẠC 60W", botBg: "#EFE9D9", botShadow: "#136636",
        sub: "lần đầu mở rộng đội hình đến<br>tận 4 phiên bản với Galaxy S27 Pro",
        footDesc: "Khung 95% (giữ trọn 4 máy) · 4 phiên bản & nâng cấp lớn",
      },
      {
        id: "03", tc: "00:20.75 – 00:35.00", mode: "fm",
        svg: FM_SVGS.fm03,
        topPill: "MONG CHỜ HAY CẮT GỌT?", topBg: "#E85A1F",
        sub: "bộ đôi Galaxy S27 Pro và Ultra<br>có gì để cho chúng ta mong chờ?",
        footDesc: "Full Motion SVG #2 · Cân cơ học đối sánh Mong chờ vs Cắt gọt",
      },
      {
        id: "04", tc: "00:35.00 – 00:47.50", mode: "fm",
        svg: FM_SVGS.fm04,
        topPill: "CÔNG BỐ NGUỒN TỔNG HỢP", topBg: "#F06CA8",
        sub: "video này không được bất kỳ bên<br>nào tài trợ. Bắt đầu vào video nhá.",
        footDesc: "Full Motion SVG #3 · Xấp nguồn & mộc Không tài trợ (đã cắt CTA)",
      },
    ],
  },
  {
    id: "part-02",
    title: "Phần 2 · Chiến Lược Galaxy S27 Pro (6,5\" Đánh iPhone Pro)",
    range: "00:47.50 – 01:54.95",
    cards: [
      {
        id: "05", tc: "00:47.50 – 01:05.15", mode: "cover", pos: "50% 45%",
        still: "broll-shot-06.jpg",
        topPill: "RA ĐỜI GALAXY S27 PRO", topBg: "#F5C518",
        botPill: "ULTRA CŨ: TO • NẶNG • CẤN TAY", botBg: "#E85A1F", botShadow: "#0F0F0F",
        sub: "nếu muốn camera 200 MP thì bắt<br>buộc phải mua bản Ultra to nặng",
        footDesc: "Full 9:16 Cover · Trên tay mô hình S27 Ultra & S27 Pro",
      },
      {
        id: "06", tc: "01:05.15 – 01:24.73", mode: "contain",
        still: "broll-shot-07.jpg",
        topPill: "ĐỐI THỦ: iPHONE PRO", topBg: "#F06CA8",
        botPill: "S27 • S27+ • S27 PRO • ULTRA", botBg: "#EFE9D9", botShadow: "#E85A1F",
        sub: "tạo đối thủ ngang cơ trực diện<br>với dòng iPhone Pro của Apple",
        footDesc: "Khung 95% (giữ đủ 4 máy ngang) · Định vị giữa S27+ & Ultra",
      },
      {
        id: "07", tc: "01:24.73 – 01:37.75", mode: "contain",
        still: "broll-shot-08.jpg",
        topPill: "S27 PRO: 6,5\" VỪA TAY", topBg: "#136636", topColor: "#EFE9D9",
        botPill: "S27 ULTRA: 6,9\" KHỔNG LỒ", botBg: "#F5C518", botShadow: "#0F0F0F",
        sub: "màn hình chỉ là 6,5 inch khá vừa<br>tay hơn so với 6,9 inch khổng lồ",
        footDesc: "Khung 95% (so 2 máy cạnh nhau) · Kích thước 6,5\" vs 6,9\"",
      },
      {
        id: "08", tc: "01:37.75 – 01:54.95", mode: "fm",
        svg: FM_SVGS.fm08,
        topPill: "PHÂN TẦNG RÕ RỆT", topBg: "#F5C518",
        sub: "dồn nâng cấp xịn nhất cho Pro &<br>Ultra, nới rộng khoảng cách bản thường",
        footDesc: "Full Motion SVG #4 · Bục nâng tách vực + báo Notebookcheck",
      },
    ],
  },
  {
    id: "part-03",
    title: "Phần 3 · Cụm Camera Thanh Ngang & Privacy Display",
    range: "01:54.95 – 02:54.77",
    cards: [
      {
        id: "09", tc: "01:54.95 – 02:16.09", mode: "contain",
        still: "broll-shot-10.jpg",
        topPill: "ĐẢO CAMERA THANH NGANG", topBg: "#F5C518",
        botPill: "TIN TỪ MINT & SAMMOBILE", botBg: "#EFE9D9", botShadow: "#E85A1F",
        sub: "chuyển sang sử dụng cụm đảo<br>camera lớn dạng thanh ngang",
        footDesc: "Khung 95% (giữ nhãn Desk wobble) · Thiết kế camera thanh ngang",
      },
      {
        id: "10", tc: "02:16.09 – 02:26.07", mode: "fm",
        svg: FM_SVGS.fm10,
        topPill: "TRANH LUẬN KHEN CHÊ", topBg: "#F06CA8",
        sub: "không chỉ lạ mắt hơn mà còn giải<br>quyết 3 bài toán kỹ thuật lớn",
        footDesc: "Full Motion SVG #5 · Khung chat 2 phe & 3 bài toán kỹ thuật",
      },
      {
        id: "11", tc: "02:26.07 – 02:40.21", mode: "contain",
        still: "broll-shot-12.jpg",
        topPill: "TĂNG KHÔNG GIAN • BỚT CẬP KÊNH", topBg: "#136636", topColor: "#EFE9D9",
        botPill: "GẮN NAM CHÂM KHÔNG CẤN", botBg: "#F5C518", botShadow: "#0F0F0F",
        sub: "gắn phụ kiện nam châm từ tính<br>mà không bị cấn vào ống kính",
        footDesc: "Khung 95% (giữ trọn chữ Qi2) · Mặt phẳng & nam châm lưng",
      },
      {
        id: "12", tc: "02:40.21 – 02:54.77", mode: "contain",
        still: "broll-shot-13.jpg",
        topPill: "6,9\" SÁNG HƠN • BÚT S PEN", topBg: "#F5C518",
        botPill: "PRIVACY DISPLAY NÂNG CẤP", botBg: "#EFE9D9", botShadow: "#136636",
        sub: "nâng cấp công nghệ màn hình chống<br>nhìn trộm Privacy Display nơi công cộng",
        footDesc: "Khung 95% (giữ chữ 6.9\" LTPO) · Quy tắc A2: không chèn S Pen Pro",
      },
    ],
  },
  {
    id: "part-04",
    title: "Phần 4 · Cú Nhảy Vọt Pin 5.700 mAh, Sạc 60W & Chip 2nm",
    range: "02:54.77 – 04:04.40",
    cards: [
      {
        id: "13", tc: "02:54.77 – 03:11.65", mode: "contain",
        still: "broll-shot-14.jpg",
        topPill: "HÃNG TQ: 6.000–7.000 mAh", topBg: "#E85A1F",
        botPill: "SAMSUNG CŨ: 5.000 mAh • 45W", botBg: "#EFE9D9", botShadow: "#0F0F0F",
        sub: "cú nhảy vọt pin 5.700 mAh và 60W<br>khiến cho hội SamFan vỡ òa",
        footDesc: "Khung 95% (giữ nhãn 60W / 5700mAh) · Phá mốc pin 5.000 mAh",
      },
      {
        id: "14", tc: "03:11.65 – 03:37.99", mode: "fm",
        svg: FM_SVGS.fm14,
        topPill: "MỞ KHÓA GIỚI HẠN NĂNG LƯỢNG", topBg: "#136636", topColor: "#EFE9D9",
        sub: "S27 Ultra 5.700 mAh, S27 Pro<br>5.240 mAh và sạc nhanh đến 60W",
        footDesc: "Full Motion SVG #6 · Ống pin thủy tinh & đồng hồ 60W (A1=PA1)",
      },
      {
        id: "15", tc: "03:37.99 – 03:55.59", mode: "contain",
        still: "broll-shot-16.jpg",
        topPill: "+700 mAh • CHIP 2nm TIẾT KIỆM", topBg: "#F5C518",
        botPill: "ĐỌ NGANG IPHONE 18 PRO MAX", botBg: "#F06CA8", botShadow: "#0F0F0F",
        sub: "thời gian sử dụng thực tế có thể<br>đọ ngang iPhone 18 Pro Max luôn",
        footDesc: "Khung 95% (giữ số 5391/5567 mAh) · Ad-lib B2 giữ nguyên",
      },
      {
        id: "16", tc: "03:55.59 – 04:04.40", mode: "fm",
        svg: FM_SVGS.fm16,
        topPill: "CUỘC CHIẾN CHIP XỬ LÝ", topBg: "#E85A1F",
        sub: "vì sao Ultra độc quyền Snapdragon<br>còn Pro sẽ dùng Exynos 2700?",
        footDesc: "Full Motion SVG #7 · Giải phẫu X-Ray tách lớp 3 tầng chip",
      },
    ],
  },
  {
    id: "part-05",
    title: "Phần 5 · Exynos 2700, Samsung Foundry & Phân Cấp Chip",
    range: "04:04.40 – 05:21.63",
    cards: [
      {
        id: "17", tc: "04:04.40 – 04:19.33", mode: "cover", pos: "48% 50%",
        still: "broll-shot-18.jpg",
        topPill: "EXYNOS 2700 • SAMSUNG TỰ LÀM", topBg: "#136636", topColor: "#EFE9D9",
        botPill: "HIỆU NĂNG CỰC KỲ ẤN TƯỢNG", botBg: "#F5C518", botShadow: "#0F0F0F",
        sub: "nhiều tin đồn Exynos 2700 đạt hiệu<br>năng cực kỳ ấn tượng trên GAA",
        footDesc: "Full 9:16 Cover · Cấu trúc bóng bán dẫn 3D GAA & S27 Pro",
      },
      {
        id: "18", tc: "04:19.33 – 04:32.59", mode: "contain",
        still: "broll-shot-19.jpg",
        topPill: `${MINI_SVG.kr}MEECO • 25–26/11`, topBg: "#EFE9D9",
        botPill: "SNAPDRAGON 8 ELITE EXTREME 2nm", botBg: "#E85A1F", botShadow: "#0F0F0F",
        sub: "theo báo cáo trên diễn đàn Meeco<br>Hàn Quốc ngày 25–26 tháng 11",
        footDesc: "Khung 95% (giữ trọn nhãn Snapdragon) · Quy tắc A3: chỉ Meeco",
      },
      {
        id: "19", tc: "04:32.59 – 04:46.50", mode: "fm",
        svg: FM_SVGS.fm19,
        topPill: "NÚT THẮT SẢN LƯỢNG 2nm", topBg: "#F5C518",
        sub: "Samsung Foundry mới đủ Exynos<br>cho bộ ba S27, S27+ và S27 Pro",
        footDesc: "Full Motion SVG #8 · Đĩa silicon & van khóa đỏ S27 Ultra",
      },
      {
        id: "20", tc: "04:46.50 – 05:02.29", mode: "fm",
        svg: FM_SVGS.fm20,
        topPill: "HAI TẦNG HIỆU NĂNG", topBg: "#F06CA8",
        sub: "sức mạnh tối đa bản Extreme chỉ<br>có trên Galaxy S27 Ultra mà thôi",
        footDesc: "Full Motion SVG #9 · Đồng hồ tua máy VS kép + nguồn Sforum",
      },
    ],
  },
  {
    id: "part-06",
    title: "Phần 6 · So Kè Camera 200 MP, Tele 5x vs 3x & Bảng Tổng Kết",
    range: "05:02.29 – 06:36.05",
    cards: [
      {
        id: "21", tc: "05:02.29 – 05:21.63", mode: "contain",
        still: "broll-shot-22.jpg",
        topPill: "SELFIE 16 MP MỚI (CẢ 2 MÁY)", topBg: "#F5C518",
        botPill: "PRO: CHÍNH 200 MP + RỘNG 50 MP", botBg: "#136636", botColor: "#EFE9D9", botShadow: "#0F0F0F",
        sub: "S27 Pro được bê nguyên cảm biến<br>200 MP và góc rộng 50 MP từ Ultra",
        footDesc: "Khung 95% (giữ thẻ 200 MP main) · Cận camera S27 Pro",
      },
      {
        id: "22", tc: "05:21.63 – 05:45.25", mode: "contain",
        still: "broll-shot-23.jpg",
        topPill: "ULTRA: TELE 50 MP • ZOOM 5X", topBg: "#136636", topColor: "#EFE9D9",
        botPill: "PRO: TELE 10 MP • 3X (S26 ULTRA)", botBg: "#E85A1F", botShadow: "#0F0F0F",
        sub: "Ultra tele 50 MP zoom quang 5x<br>còn Pro hạ xuống tele 10 MP 3x",
        footDesc: "Khung 95% (giữ nhãn 200MP · 5X Periscope) · Phân tách tele",
      },
      {
        id: "23", tc: "05:45.25 – 06:05.15", mode: "contain",
        still: "broll-shot-24.jpg",
        topPill: "1X & RỘNG: PRO ≈ ULTRA (9/10)", topBg: "#EFE9D9",
        botPill: "CONCERT • ZOOM XA: ULTRA HƠN", botBg: "#F5C518", botShadow: "#E85A1F",
        sub: "chụp 1x hay góc rộng gần như chín<br>mười, còn đi đu concert Ultra hơn",
        footDesc: "Khung 95% (giữ đủ 5 cột zoom) · Nhu cầu thực tế",
      },
      {
        id: "24", tc: "06:05.15 – 06:36.05", mode: "fm",
        svg: FM_SVGS.fm24,
        topPill: "TỔNG KẾT S27 PRO & ULTRA", topBg: "#F5C518",
        sub: "Samsung thực sự lắng nghe thị<br>trường với cả S27 Pro và S27 Ultra",
        footDesc: "Full Motion SVG #10 · Bảng so sánh 6 thông số S27 Pro vs Ultra",
      },
    ],
  },
  {
    id: "part-07",
    title: "Phần 7 · Chọn S26 Ultra Ngay Hay Chờ S27? (Kết Thúc Không Outro)",
    range: "06:36.05 – 07:09.65",
    cards: [
      {
        id: "25", tc: "06:36.05 – 06:53.05", mode: "contain",
        still: "broll-shot-26.jpg",
        topPill: "LINH KIỆN & CHIP 2nm TĂNG GIÁ", topBg: "#E85A1F",
        botPill: "CẦN NGAY + TIẾT KIỆM → S26 ULTRA", botBg: "#136636", botColor: "#EFE9D9", botShadow: "#F5C518",
        sub: "cần máy ngay lập tức và tối ưu ví<br>tiền thì S26 Ultra hiện tại quá ngon",
        footDesc: "Khung 95% (giữ đủ 5 màu S27 Ultra) · Kèm S26 Ultra thực tế",
      },
      {
        id: "26", tc: "06:53.05 – 07:09.65", mode: "fm", darkGreen: true,
        svg: FM_SVGS.fm26,
        topPill: "CHỐT ĐƠN CHO HỘI CHỜ ĐỢI", topBg: "#F5C518",
        sub: "chờ thêm vài tháng cho S27 Pro và<br>S27 Ultra chắc chắn là xứng đáng.",
        footDesc: "Full Motion SVG #11 (Nền xanh đậm #136636) · Kết trọn bộ phim",
      },
    ],
  },
];

function renderCardHtml(card) {
  let canvasInner = "";
  let canvasCls = "v-canvas";
  let tagCls = "tag-contain";
  let tagLabel = "Khung 95%";

  if (card.mode === "fm") {
    canvasCls += card.darkGreen ? " fm-bg-green" : " fm-bg-cream";
    tagCls = "tag-fm";
    tagLabel = "Full Motion SVG";
    canvasInner = `
      <div class="v-pill-top" style="background:${card.topBg};${card.topColor ? `color:${card.topColor};` : ""}">${card.topPill}</div>
      <div class="fm-stage">${card.svg}</div>
    `;
  } else if (card.mode === "cover") {
    tagCls = "tag-cover";
    tagLabel = "Full 9:16";
    canvasInner = `
      <img class="v-cover" src="./stills/${esc(card.still)}" style="object-position:${card.pos || "50% 50%"};" />
      <div class="v-scrim-top"></div>
      <div class="v-scrim-bot"></div>
      <div class="v-pill-top" style="background:${card.topBg};${card.topColor ? `color:${card.topColor};` : ""}">${card.topPill}</div>
      <div class="v-pill-bot" style="background:${card.botBg};${card.botColor ? `color:${card.botColor};` : ""}box-shadow:3px 3px 0 ${card.botShadow || "#0F0F0F"};">${card.botPill}</div>
    `;
  } else {
    canvasInner = `
      <img class="v-blur-bg" src="./stills/${esc(card.still)}" />
      <div class="v-scrim-top"></div>
      <div class="v-scrim-bot"></div>
      <div class="v-big-win">
        <img src="./stills/${esc(card.still)}" />
      </div>
      <div class="v-pill-top" style="background:${card.topBg};${card.topColor ? `color:${card.topColor};` : ""}">${card.topPill}</div>
      <div class="v-pill-bot" style="background:${card.botBg};${card.botColor ? `color:${card.botColor};` : ""}box-shadow:3px 3px 0 ${card.botShadow || "#0F0F0F"};">${card.botPill}</div>
    `;
  }

  return `
    <div class="shot-card">
      <div class="${canvasCls}">
        ${canvasInner}
        <div class="v-rail-safe" title="Né cột icon phải TikTok"></div>
        <div class="v-sub">${card.sub}</div>
      </div>
      <div class="card-foot">
        <div class="foot-row1">
          <span class="shot-id">#${card.id}</span>
          <span class="shot-tc">${card.tc}</span>
          <span class="tag ${tagCls}">${tagLabel}</span>
        </div>
        <div class="foot-desc">${esc(card.footDesc)}</div>
      </div>
    </div>
  `;
}

const SHARED_CSS = `
  ${localFontsCss}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
    padding: 24px 32px 32px;
    width: 1440px;
  }
  .page-header {
    border: 4px solid #0F0F0F;
    border-radius: 20px;
    background: #E4DCC4;
    box-shadow: 9px 9px 0 #E85A1F;
    padding: 16px 24px;
    margin-bottom: 22px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 18px;
  }
  .page-header h1 {
    font-size: 22px;
    font-weight: 900;
    line-height: 1.22;
    text-transform: uppercase;
  }
  .page-header p {
    margin-top: 5px;
    font-size: 13px;
    font-weight: 700;
    color: #2A2A2A;
  }
  .legend { display: flex; gap: 8px; flex-wrap: wrap; justify-content: flex-end; }
  .tag {
    display: inline-block;
    font-size: 11px;
    font-weight: 800;
    padding: 3px 9px;
    border-radius: 999px;
    border: 2px solid #0F0F0F;
    color: #0F0F0F;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .tag-cover { background: #F06CA8; }
  .tag-contain { background: #F5C518; }
  .tag-fm { background: #136636; color: #EFE9D9; }
  .chapter-block { margin-bottom: 26px; }
  .ch-head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 4px solid #0F0F0F;
    padding-bottom: 7px;
    margin-bottom: 14px;
  }
  .ch-head h2 {
    font-size: 19px;
    font-weight: 900;
    text-transform: uppercase;
  }
  .ch-count {
    font-family: 'JetBrains Mono', monospace;
    font-size: 12.5px;
    font-weight: 700;
    background: #0F0F0F;
    color: #F5C518;
    padding: 4px 12px;
    border-radius: 999px;
  }
  .grid-4 {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 18px;
  }
  .shot-card { display: flex; flex-direction: column; gap: 7px; }
  .v-canvas {
    position: relative;
    width: 100%;
    aspect-ratio: 9 / 16;
    border-radius: 18px;
    border: 3.5px solid #0F0F0F;
    box-shadow: 6px 6px 0 #E85A1F;
    overflow: hidden;
    background: #0F0F0F;
  }
  .fm-bg-cream { background: #EFE9D9; }
  .fm-bg-green { background: #136636; }
  .v-cover {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  .v-blur-bg {
    position: absolute;
    inset: -24px;
    width: calc(100% + 48px);
    height: calc(100% + 48px);
    object-fit: cover;
    filter: blur(14px) brightness(0.45);
  }
  .v-scrim-top {
    position: absolute;
    left: 0; right: 0; top: 0; height: 22%;
    background: linear-gradient(180deg, rgba(15,15,15,0.62) 0%, rgba(15,15,15,0) 100%);
    z-index: 2;
  }
  .v-scrim-bot {
    position: absolute;
    left: 0; right: 0; bottom: 0; height: 42%;
    background: linear-gradient(0deg, rgba(15,15,15,0.74) 0%, rgba(15,15,15,0) 100%);
    z-index: 2;
  }
  .v-big-win {
    position: absolute;
    left: 2.8%;
    right: 2.8%;
    top: 22%;
    bottom: 39%;
    border-radius: 14px;
    border: 3px solid #0F0F0F;
    box-shadow: 5px 5px 0 #E85A1F;
    background: #0F0F0F;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 4;
  }
  .v-big-win img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
  .v-pill-top {
    position: absolute;
    top: 8.8%;
    left: 5%;
    max-width: 82%;
    padding: 5px 11px;
    border-radius: 999px;
    border: 2.5px solid #0F0F0F;
    box-shadow: 3px 3px 0 #0F0F0F;
    color: #0F0F0F;
    font-size: 10.5px;
    font-weight: 900;
    line-height: 1.15;
    text-transform: uppercase;
    z-index: 8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .v-pill-bot {
    position: absolute;
    bottom: 31.8%;
    left: 5%;
    max-width: 78%;
    padding: 5px 11px;
    border-radius: 10px;
    border: 2.5px solid #0F0F0F;
    color: #0F0F0F;
    font-size: 10px;
    font-weight: 800;
    line-height: 1.18;
    z-index: 8;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .fm-stage {
    position: absolute;
    left: 2.5%;
    right: 2.5%;
    top: 15.8%;
    bottom: 30%;
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 5;
  }
  .fm-svg { width: 100%; height: 100%; overflow: visible; }
  .t-bvp { font-family: 'Be Vietnam Pro', sans-serif; font-weight: 900; }
  .v-rail-safe {
    position: absolute;
    right: 2%;
    top: 40%;
    width: 11%;
    height: 36%;
    border-radius: 8px;
    border: 1.5px dashed rgba(255, 255, 255, 0.25);
    pointer-events: none;
    z-index: 6;
  }
  .v-sub {
    position: absolute;
    bottom: 22.1%;
    left: 6.3%;
    right: 15.2%;
    margin: 0 auto;
    width: fit-content;
    max-width: 78.5%;
    background: rgba(15, 15, 15, 0.88);
    border: 1.5px solid rgba(255, 255, 255, 0.18);
    border-radius: 8px;
    padding: 4px 8px;
    color: #FFFFFF;
    font-size: 9.5px;
    font-weight: 700;
    line-height: 1.28;
    text-align: center;
    z-index: 12;
  }
  .card-foot {
    background: #E4DCC4;
    border: 2.5px solid #0F0F0F;
    border-radius: 12px;
    padding: 7px 10px;
  }
  .foot-row1 {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 5px;
  }
  .shot-id { font-family: 'JetBrains Mono', monospace; font-weight: 700; font-size: 12.5px; }
  .shot-tc { font-family: 'JetBrains Mono', monospace; font-size: 10.5px; color: #2A2A2A; }
  .foot-desc {
    margin-top: 4px;
    font-size: 10.5px;
    font-weight: 700;
    color: #0F0F0F;
    line-height: 1.24;
  }
`;

const PAGE_HEADER_HTML = `
  <header class="page-header">
    <div>
      <h1>Storyboard 9:16 · Tổng Hợp Galaxy S27 Pro &amp; Galaxy S27 Ultra (1080×1920 @ 60fps)</h1>
      <p>26 Cảnh liên tục (00:00.00 – 07:09.65 · Đã cắt CTA &amp; Outro) · 2 Full 9:16 Cover + 13 Khung 95% Contain + 11 Full Motion SVG Độc Bản · Phụ đề Be Vietnam Pro (Bottom 425px, Né Phải 164px)</p>
    </div>
    <div class="legend">
      <span class="tag tag-cover">2 Full 9:16 Cover</span>
      <span class="tag tag-contain">13 Khung 95% Contain</span>
      <span class="tag tag-fm">11 Full Motion SVG</span>
    </div>
  </header>
`;

const fullSectionsHtml = PARTS.map((part) => `
  <section class="chapter-block" id="${part.id}">
    <div class="ch-head">
      <h2>${part.title}</h2>
      <span class="ch-count">${part.cards.length} cảnh · ${part.range}</span>
    </div>
    <div class="grid-4">
      ${part.cards.map(renderCardHtml).join("\n")}
    </div>
  </section>
`).join("\n");

const fullDocHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<title>Storyboard 9:16 — Galaxy S27 Pro &amp; Galaxy S27 Ultra</title>
<style>
${SHARED_CSS}
</style>
</head>
<body>
${PAGE_HEADER_HTML}
${fullSectionsHtml}
</body>
</html>
`;

fs.writeFileSync(path.join(BOARDS_DIR, "storyboard.html"), fullDocHtml, "utf8");

// Render each part cleanly to PNG via headless Chrome (1440px wide, tight height)
const baseHref = `file:///${BOARDS_DIR.replace(/\\/g, "/")}/`;
for (let i = 0; i < PARTS.length; i++) {
  const part = PARTS[i];
  const isFirst = i === 0;
  const partHtmlPath = path.join(PARTS_CACHE_DIR, `${part.id}.html`);
  const outPngPath = path.join(BOARDS_DIR, `storyboard-9x16-${part.id}.png`);
  const winHeight = isFirst ? 915 : 790;

  const partHtml = `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<base href="${baseHref}" />
<title>${part.title}</title>
<style>
${SHARED_CSS}
body { padding: 20px 32px 20px; }
.chapter-block { margin-bottom: 0; }
</style>
</head>
<body>
${isFirst ? PAGE_HEADER_HTML : ""}
  <section class="chapter-block">
    <div class="ch-head">
      <h2>${part.title}</h2>
      <span class="ch-count">${part.cards.length} cảnh · ${part.range}</span>
    </div>
    <div class="grid-4">
      ${part.cards.map(renderCardHtml).join("\n")}
    </div>
  </section>
</body>
</html>
`;
  fs.writeFileSync(partHtmlPath, partHtml, "utf8");

  execFileSync(CHROME_EXE, [
    "--headless=new",
    "--disable-gpu",
    "--no-sandbox",
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    `--user-data-dir=${CHROME_PROFILE}`,
    `--window-size=1440,${winHeight}`,
    `--screenshot=${outPngPath}`,
    `file:///${partHtmlPath.replace(/\\/g, "/")}`,
  ], { stdio: "pipe" });
}

const outFiles = fs.readdirSync(BOARDS_DIR).filter((f) => /^storyboard-9x16-part-\d+\.png$/.test(f)).sort();
console.log(JSON.stringify({ status: "ok", pngs: outFiles.length, files: outFiles }, null, 2));

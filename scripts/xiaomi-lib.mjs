import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve("videos/tat-tan-tat-xiaomi");
export const COMP_DIR = path.join(ROOT, "compositions");
export const BROLL_DIR = path.join(ROOT, "assets/broll");
export const ART_DIR = path.join(ROOT, "assets/articles");
export const SFX_DIR = path.join(ROOT, "assets/sfx");
export const TOTAL_DUR = 696.98;

export const HIGHLIGHTS = JSON.parse(
  fs.readFileSync(path.join(ART_DIR, "highlights.json"), "utf-8")
);

export const SFX_SPEC_MAP = {
  whoosh: { file: "whoosh-short.wav", dur: 0.36, vol: 0.09, label: "Whoosh" },
  swipe: { file: "whoosh-short.wav", dur: 0.32, vol: 0.08, label: "Swipe" },
  pop: { file: "pop.wav", dur: 0.24, vol: 0.16, label: "Pop" },
  click: { file: "click-soft.wav", dur: 0.20, vol: 0.15, label: "Click" },
  key: { file: "key-press.wav", dur: 0.18, vol: 0.15, label: "Key Press" },
  ding: { file: "chime.wav", dur: 0.50, vol: 0.22, label: "Chime" },
  ping: { file: "ping.wav", dur: 0.45, vol: 0.23, label: "Ping" },
  notify: { file: "notification.wav", dur: 0.55, vol: 0.20, label: "Notify" },
  sparkle: { file: "sparkle.wav", dur: 0.60, vol: 0.18, label: "Sparkle" },
  slam: { file: "thump.wav", dur: 0.24, vol: 0.07, label: "Slam" },
  warn: { file: "error.wav", dur: 0.36, vol: 0.16, label: "Warning" },
};

export const COMP_VARS = [];
export function regVar(key, label, defVal) {
  COMP_VARS.push({ id: key, type: "string", label, default: String(defVal) });
  return key;
}

export const RAW_SFX_EVENTS = [];
export function queueSfx(sceneStart, tLocal, kind) {
  const spec = SFX_SPEC_MAP[kind];
  if (!spec) throw new Error(`Unknown SFX kind: ${kind}`);
  const start = Number((sceneStart + Math.max(0.02, tLocal)).toFixed(3));
  if (start + spec.dur > TOTAL_DUR - 0.04) return;
  RAW_SFX_EVENTS.push({
    start,
    dur: spec.dur,
    vol: spec.vol,
    file: spec.file,
    label: spec.label,
  });
}

export const FLAGS = {
  VN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Vietnam Flag"><rect width="60" height="40" rx="5" fill="#DA251D" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="30,8 33.6,18.8 45,18.8 35.8,25.5 39.3,36.2 30,29.6 20.7,36.2 24.2,25.5 15,18.8 26.4,18.8" fill="#FFFF00"/></svg>`,
  US: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="US Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><g fill="#B91C1C"><rect y="2" width="60" height="3.2"/><rect y="8.4" width="60" height="3.2"/><rect y="14.8" width="60" height="3.2"/><rect y="21.2" width="60" height="3.2"/><rect y="27.6" width="60" height="3.2"/><rect y="34" width="60" height="3.2"/></g><rect width="27" height="21.5" rx="3" fill="#1E3A8A" stroke="#0F0F0F" stroke-width="2"/><g fill="#FFFFFF"><circle cx="6.5" cy="5.5" r="1.3"/><circle cx="13.5" cy="5.5" r="1.3"/><circle cx="20.5" cy="5.5" r="1.3"/><circle cx="10" cy="10.7" r="1.3"/><circle cx="17" cy="10.7" r="1.3"/><circle cx="6.5" cy="16" r="1.3"/><circle cx="13.5" cy="16" r="1.3"/><circle cx="20.5" cy="16" r="1.3"/></g></svg>`,
  CN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="China Flag"><rect width="60" height="40" rx="5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="12,6.5 13.7,11.6 19,11.6 14.7,14.7 16.3,19.8 12,16.7 7.7,19.8 9.3,14.7 5,11.6 10.3,11.6" fill="#F5C518"/><circle cx="23.5" cy="7.5" r="1.7" fill="#F5C518"/><circle cx="26" cy="12" r="1.7" fill="#F5C518"/><circle cx="24" cy="17" r="1.7" fill="#F5C518"/><circle cx="20" cy="20.5" r="1.7" fill="#F5C518"/></svg>`,
  DE: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="Germany Flag"><rect width="60" height="40" rx="5" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="2.5"/><rect x="1.2" y="13.5" width="57.6" height="13" fill="#DC2626"/><rect x="1.2" y="26.5" width="57.6" height="12.3" rx="2" fill="#F5C518"/><rect x="1.2" y="1.2" width="57.6" height="37.6" rx="4" fill="none" stroke="#0F0F0F" stroke-width="2"/></svg>`,
  IN: `<svg class="cm-flag" viewBox="0 0 60 40" width="42" height="28" aria-label="India Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><rect x="1.2" y="1.2" width="57.6" height="12.5" rx="2" fill="#FF9933"/><rect x="1.2" y="26.3" width="57.6" height="12.5" rx="2" fill="#138808"/><circle cx="30" cy="20" r="4.5" fill="none" stroke="#000080" stroke-width="2"/></svg>`,
};

export const ICONS = {
  alert: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 30,28 2,28" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="11" x2="16" y2="19" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="#0F0F0F"/></svg>`,
  shield: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 L27 7 V15 C27 22.5 22 27.5 16 29.5 C10 27.5 5 22.5 5 15 V7 Z" fill="#136636" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 16 L14.5 19.5 L21.5 12" fill="none" stroke="#EFE9D9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cpu: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="7" y="7" width="18" height="18" rx="3" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11.5" y="11.5" width="9" height="9" rx="1.5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><path d="M11 3 V7 M16 3 V7 M21 3 V7 M11 25 V29 M16 25 V29 M21 25 V29 M3 11 H7 M3 16 H7 M3 21 H7 M25 11 H29 M25 16 H29 M25 21 H29" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  bowl: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M5 15 H27 C27 22 22 27 16 27 C10 27 5 22 5 15 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 15 C9 11 23 11 25 15" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2"/><path d="M11 8 Q13 5 11 3 M16 7 Q18 4 16 2 M21 8 Q23 5 21 3" fill="none" stroke="#B83B0B" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  car: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M4 18 L8 10 H22 L28 16 V22 H4 Z" fill="#38BDF8" stroke="#0F0F0F" stroke-width="2.4" stroke-linejoin="round"/><circle cx="10" cy="23" r="3.2" fill="#0F0F0F"/><circle cx="22" cy="23" r="3.2" fill="#0F0F0F"/></svg>`,
  home: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M4 15 L16 5 L28 15 V27 H4 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/><rect x="13" y="18" width="6" height="9" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/></svg>`,
  phone: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="8" y="3" width="16" height="26" rx="3.5" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.6"/><rect x="10.5" y="6" width="11" height="17" rx="1.5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="1.8"/><circle cx="16" cy="25.8" r="1.4" fill="#0F0F0F"/></svg>`,
  broken: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.6"/><path d="M11 11 L21 21 M21 11 L11 21" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/></svg>`,
  check: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><path d="M10 16.5 L14.2 20.5 L22 12" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  camera: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="8" width="26" height="18" rx="4" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="17" r="5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.4"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#0F0F0F"/></svg>`,
  bolt: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="18,3 7,17 15,17 13,29 25,14 17,14" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
  cart: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M4 6 H8 L11 20 H25 L28 10 H10" fill="none" stroke="#0F0F0F" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12.5" cy="25" r="2.3" fill="#0F0F0F"/><circle cx="23.5" cy="25" r="2.3" fill="#0F0F0F"/></svg>`,
};

export const FONT_FACE_SUBCOMP_CSS = fs
  .readFileSync(path.join(ROOT, "assets/fonts/fonts-subcomp.css"), "utf-8")
  .replace(/url\('\.\//g, "url('../assets/fonts/");

export const FONT_FACE_ROOT_CSS = fs
  .readFileSync(path.join(ROOT, "assets/fonts/fonts-root.css"), "utf-8")
  .replace(/url\('\.\//g, "url('assets/fonts/");

export const BASE_CSS = `
  ${FONT_FACE_SUBCOMP_CSS}
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { width: 100%; height: 100%; overflow: hidden; background: #EFE9D9; font-family: 'Be Vietnam Pro', sans-serif; }
  #root {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
    line-height: 1.18;
    -webkit-font-smoothing: antialiased;
  }
  .cm-canvas {
    position: relative;
    width: 1920px;
    height: 1080px;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm-canvas.cm-outro { background: #136636; color: #EFE9D9; }
  .cm-canvas.cm-dark { background: #0F0F0F; color: #EFE9D9; }
  .cm-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 64px 64px;
    pointer-events: none;
  }
  .cm-canvas.cm-outro .cm-grid-bg {
    background-image:
      linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px);
  }
  .cm-corner {
    position: absolute;
    width: 34px;
    height: 34px;
    border-color: #0F0F0F;
    border-style: solid;
    pointer-events: none;
    z-index: 4;
  }
  .cm-canvas.cm-outro .cm-corner { border-color: #EFE9D9; }
  .cm-corner.tl { top: 26px; left: 26px; border-width: 4px 0 0 4px; border-top-left-radius: 12px; }
  .cm-corner.tr { top: 26px; right: 26px; border-width: 4px 4px 0 0; border-top-right-radius: 12px; }
  .cm-corner.bl { bottom: 26px; left: 26px; border-width: 0 0 4px 4px; border-bottom-left-radius: 12px; }
  .cm-corner.br { bottom: 26px; right: 26px; border-width: 0 4px 4px 0; border-bottom-right-radius: 12px; }

  .cm-header {
    position: absolute;
    top: 32px;
    left: 68px;
    right: 68px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    z-index: 12;
  }
  .cm-kicker {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #F5C518;
    color: #0F0F0F;
    border: 3.5px solid #0F0F0F;
    border-radius: 14px;
    padding: 8px 20px;
    font-size: 22px;
    font-weight: 800;
    letter-spacing: 0.015em;
    box-shadow: 5px 5px 0 #0F0F0F;
    line-height: 1.18;
  }
  .cm-kicker.dark { background: #136636; color: #EFE9D9; }
  .cm-kicker.orange { background: #E85A1F; color: #0F0F0F; }
  .cm-kicker.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-kicker.cream { background: #FBF7EC; color: #0F0F0F; }

  .cm-date-pill {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: #0F0F0F;
    color: #EFE9D9;
    border: 3.5px solid #0F0F0F;
    border-radius: 999px;
    padding: 8px 22px;
    font-size: 22px;
    font-weight: 800;
    box-shadow: 5px 5px 0 #E85A1F;
    line-height: 1.18;
  }

  .cm-wayb-win {
    position: absolute;
    border-radius: 22px;
    border: 5px solid #0F0F0F;
    overflow: hidden;
    background: #141414;
    box-shadow: 12px 12px 0 #E85A1F;
    z-index: 2;
  }
  .cm-wayb-win.shadow-green { box-shadow: 12px 12px 0 #136636; }
  .cm-wayb-win.shadow-yellow { box-shadow: 12px 12px 0 #F5C518; }
  .cm-wayb-win.shadow-pink { box-shadow: 12px 12px 0 #F06CA8; }
  .cm-wayb-win.shadow-ink { box-shadow: 12px 12px 0 #0F0F0F; }
  .cm-wayb-win video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .cm-art-frame {
    position: absolute;
    border-radius: 20px;
    border: 5px solid #0F0F0F;
    overflow: hidden;
    background: #FFFFFF;
    box-shadow: 10px 10px 0 #E85A1F;
    z-index: 8;
  }
  .cm-art-frame.shadow-green { box-shadow: 10px 10px 0 #136636; }
  .cm-art-frame.shadow-ink { box-shadow: 10px 10px 0 #0F0F0F; }
  .cm-art-frame img {
    width: 100%;
    height: 100%;
    display: block;
  }
  .cm-hl-bar {
    position: absolute;
    background: #F5C518;
    mix-blend-mode: multiply;
    border-radius: 6px;
    pointer-events: none;
    z-index: 3;
  }
  .cm-hl-bar.darkbg {
    background: rgba(245, 197, 24, 0.34);
    mix-blend-mode: normal;
    border: 2.5px solid #F5C518;
  }

  .cm-card {
    background: #FBF7EC;
    color: #0F0F0F;
    border: 4px solid #0F0F0F;
    border-radius: 18px;
    padding: 16px 22px;
    box-shadow: 7px 7px 0 #0F0F0F;
    line-height: 1.2;
  }
  .cm-card.orange-shadow { box-shadow: 7px 7px 0 #E85A1F; }
  .cm-card.green-shadow { box-shadow: 7px 7px 0 #136636; }
  .cm-card.yellow { background: #F5C518; color: #0F0F0F; }
  .cm-card.orange { background: #E85A1F; color: #0F0F0F; }
  .cm-card.pink { background: #F06CA8; color: #0F0F0F; }
  .cm-card.green { background: #136636; color: #EFE9D9; }
  .cm-card.dark { background: #161618; color: #EFE9D9; }

  .cm-h1 { font-size: 46px; font-weight: 900; line-height: 1.15; letter-spacing: -0.015em; }
  .cm-h2 { font-size: 30px; font-weight: 800; line-height: 1.18; }
  .cm-body { font-size: 24px; font-weight: 700; line-height: 1.24; }
  .cm-sub { font-size: 18px; font-weight: 700; line-height: 1.24; color: #262626; }
  .cm-card.green .cm-sub, .cm-card.dark .cm-sub { color: #E4DCC4; }
  .cm-card.pink .cm-sub, .cm-card.orange .cm-sub, .cm-card.yellow .cm-sub { color: #0F0F0F; }
  .cm-orange-ink { color: #B83B0B; }
  .cm-green-ink { color: #136636; }

  .cm-lower-banner {
    position: absolute;
    left: 68px;
    right: 68px;
    bottom: 24px;
    display: flex;
    align-items: stretch;
    justify-content: center;
    gap: 18px;
    z-index: 12;
  }
  .cm-float-badge {
    position: absolute;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 12px 20px;
    border-radius: 16px;
    border: 4px solid #0F0F0F;
    font-size: 22px;
    font-weight: 800;
    line-height: 1.18;
    box-shadow: 6px 6px 0 #0F0F0F;
    z-index: 12;
  }
  .cm-stamp {
    position: absolute;
    border: 5px solid #B83B0B;
    color: #B83B0B;
    background: #FBF7EC;
    border-radius: 14px;
    padding: 10px 22px;
    font-size: 25px;
    font-weight: 900;
    letter-spacing: 0.03em;
    line-height: 1.15;
    box-shadow: 6px 6px 0 #0F0F0F;
    z-index: 13;
  }
  .cm-flag { display: inline-block; vertical-align: middle; flex-shrink: 0; }
`;

export const POPIN_FN = `
  const popIn = (sel, t, fromVars = { y: 20, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.20) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };
  const showAt = (sel, t) => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    tl.set(el, { autoAlpha: 0 }, 0);
    tl.to(el, { autoAlpha: 1, duration: 0.3, ease: 'power2.out' }, t);
  };
  const drawStroke = (sel, t, dur = 0.75, ease = 'power2.out') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el || !el.getTotalLength) return;
    const len = Math.ceil(el.getTotalLength());
    tl.set(el, { strokeDasharray: len, strokeDashoffset: len }, 0);
    tl.to(el, { strokeDashoffset: 0, duration: dur, ease }, t);
  };
  const sweepHL = (sel, t) => {
    const els = typeof sel === 'string' ? qa(sel) : [sel];
    els.forEach((el, idx) => {
      if (!el) return;
      tl.set(el, { scaleX: 0, transformOrigin: 'left center' }, 0);
      tl.to(el, { scaleX: 1, duration: 0.42, ease: 'power2.out' }, t + idx * 0.22);
    });
  };`;

export function buildArticleFrame(slug, opts = {}) {
  const meta = HIGHLIGHTS[slug];
  if (!meta) throw new Error(`Missing highlights.json entry for ${slug}`);
  const w = opts.width || 700;
  const h = opts.height || Math.round((w * 840) / 1280);
  const id = opts.id || `art-${slug}`;
  const darkBg = Boolean(meta.dark_bg);
  const shadowCls =
    opts.shadow === "green"
      ? "shadow-green"
      : opts.shadow === "ink"
        ? "shadow-ink"
        : "";
  const pos = [];
  if (opts.left !== undefined) pos.push(`left:${opts.left}px`);
  if (opts.right !== undefined) pos.push(`right:${opts.right}px`);
  if (opts.top !== undefined) pos.push(`top:${opts.top}px`);
  if (opts.bottom !== undefined) pos.push(`bottom:${opts.bottom}px`);

  const bars = (meta.boxes || [])
    .map((b, i) => {
      const padX = 0.4;
      const padY = 0.35;
      const lPct = Math.max(0, b.xPct - padX).toFixed(2);
      const tPct = Math.max(0, b.yPct - padY).toFixed(2);
      const wPct = Math.min(100 - lPct, b.wPct + padX * 2).toFixed(2);
      const hPct = Math.min(100 - tPct, b.hPct + padY * 2).toFixed(2);
      return `<div class="cm-hl-bar ${id}-hl ${darkBg ? "darkbg" : ""}" id="${id}-hl-${i}" data-layout-allow-overlap data-layout-allow-occlusion style="left:${lPct}%;top:${tPct}%;width:${wPct}%;height:${hPct}%;"></div>`;
    })
    .join("");

  return `<div class="cm-art-frame ${shadowCls}" id="${id}" data-layout-allow-overlap data-layout-allow-occlusion style="${pos.join(";")};width:${w}px;height:${h}px;${opts.zIndex ? `z-index:${opts.zIndex};` : ""}">
    <img src="../assets/articles/${slug}.png" alt="${meta.source}" data-layout-allow-overlap />
    ${bars}
  </div>`;
}

export function wrapScene(num, title, dur, bodyHtml, jsBody, extraCss = "", rootClass = "") {
  const numStr = String(num).padStart(2, "0");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1920, height=1080" />
<title>${numStr} — ${title}</title>
<link rel="stylesheet" href="../assets/fonts/fonts-subcomp.css" />
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>${BASE_CSS}${extraCss}</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1920" data-height="1080" data-fps="60" data-duration="${dur.toFixed(2)}">
  <div class="cm-canvas${rootClass ? " " + rootClass : ""}" data-layout-allow-overlap>
    <div class="cm-grid-bg" data-layout-allow-overlap></div>
    <div class="cm-corner tl" data-layout-allow-overlap></div>
    <div class="cm-corner tr" data-layout-allow-overlap></div>
    <div class="cm-corner bl" data-layout-allow-overlap></div>
    <div class="cm-corner br" data-layout-allow-overlap></div>
    ${bodyHtml}
  </div>
</div>
<script>
(function() {
  const host = document.querySelector('#slot-scene-${numStr}');
  const scope = (host && host.shadowRoot)
    ? (host.shadowRoot.querySelector('#root') || host.shadowRoot)
    : (document.querySelector('#slot-scene-${numStr} #root')
       || document.querySelector('#root[data-composition-id="scene-${numStr}"]')
       || document.getElementById('root'));
  if (!scope || typeof gsap === 'undefined') return;
  const q = (sel) => scope.querySelector(sel);
  const qa = (sel) => Array.from(scope.querySelectorAll(sel));
  window.__timelines = window.__timelines || {};
  const tl = gsap.timeline({ paused: true });
  ${POPIN_FN}
  ${jsBody}
  tl.set(scope, { opacity: 1 }, ${dur.toFixed(2)});
  window.__timelines["scene-${numStr}"] = tl;
})();
</script>
</template>
</body>
</html>
`;
}

export function buildWayBScene(spec) {
  const {
    num,
    title,
    start,
    dur,
    videos, // array of { file, start, dur } OR single string spec.broll
    broll,
    kicker,
    kickerStyle = "",
    datePill,
    flags = [],
    shadow = "orange",
    winRect = { left: 180, top: 102, width: 1560, height: 878 },
    cornerBadges = [],
    bottomCards = [],
    sideCards = [],
    article = null, // { slug, left, right, top, bottom, width, tShow, tHl }
    stamp = null,
    extraHtml = "",
    extraJs = "",
    extraCss = "",
    wayA = false,
  } = spec;

  const numStr = String(num).padStart(2, "0");
  const prefix = `s${numStr}`;
  const shadowClass =
    shadow === "green"
      ? "shadow-green"
      : shadow === "yellow"
        ? "shadow-yellow"
        : shadow === "pink"
          ? "shadow-pink"
          : shadow === "ink"
            ? "shadow-ink"
            : "";

  const kickerKey = regVar(`${prefix}_kicker`, `Cảnh ${numStr} — Nhãn tiêu đề`, kicker);
  const dateKey = regVar(`${prefix}_date`, `Cảnh ${numStr} — Mốc thời gian`, datePill);
  const flagsHtml = flags.map((f) => FLAGS[f] || "").join("");

  const headerHtml = `
    <div class="cm-header" data-layout-allow-overlap>
      <div class="cm-kicker ${kickerStyle}" id="${prefix}-kicker" data-layout-allow-overlap data-layout-allow-occlusion>
        ${flagsHtml}
        <span data-var-text="${kickerKey}">${kicker}</span>
      </div>
      <div class="cm-date-pill" id="${prefix}-date" data-layout-allow-overlap data-layout-allow-occlusion>
        <span data-var-text="${dateKey}">${datePill}</span>
      </div>
    </div>`;

  const vidList = videos || [{ file: broll, start: 0, dur }];
  const vidTags = vidList
    .map(
      (v, vi) =>
        `<video id="vid_wb_${numStr}_${vi}" class="clip" data-layout-allow-overlap src="../assets/broll/${v.file}" data-start="${Number(v.start).toFixed(2)}"${v.start > 0 ? ' data-hf-media-start-basis="local"' : ""} data-duration="${Number(v.dur).toFixed(2)}" muted playsinline></video>`
    )
    .join("\n      ");

  const winHtml = wayA
    ? `<div id="${prefix}-win" data-layout-allow-overlap style="position:absolute;inset:0;width:1920px;height:1080px;overflow:hidden;z-index:1;">
      ${vidTags}
    </div>`
    : `<div class="cm-wayb-win ${shadowClass}" id="${prefix}-win" data-layout-allow-overlap style="left:${winRect.left}px;top:${winRect.top}px;width:${winRect.width}px;height:${winRect.height}px;">
      ${vidTags}
    </div>`;

  const cornerHtml = cornerBadges
    .map((b, idx) => {
      const bKey = regVar(`${prefix}_cb${idx + 1}`, `Cảnh ${numStr} — Thẻ nổi ${idx + 1}`, b.text);
      const bg = b.bg || "#F5C518";
      const fg = bg === "#136636" || bg === "#161618" || bg === "#0F0F0F" ? "#EFE9D9" : "#0F0F0F";
      const iconHtml = (b.flag ? FLAGS[b.flag] || "" : "") + (b.icon ? ICONS[b.icon] || "" : "");
      const pos = [];
      if (b.top !== undefined) pos.push(`top:${b.top}px`);
      if (b.left !== undefined) pos.push(`left:${b.left}px`);
      if (b.right !== undefined) pos.push(`right:${b.right}px`);
      if (b.bottom !== undefined) pos.push(`bottom:${b.bottom}px`);
      if (b.maxWidth !== undefined) pos.push(`max-width:${b.maxWidth}px`);
      return `<div class="cm-float-badge" id="${prefix}-cb-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="${pos.join(";")};background:${bg};color:${fg};">
        ${iconHtml}<span data-var-text="${bKey}">${b.text}</span>
      </div>`;
    })
    .join("\n");

  const sideHtml = sideCards
    .map((c, idx) => {
      const tKey = regVar(`${prefix}_sc_t${idx + 1}`, `Cảnh ${numStr} — Thẻ cạnh ${idx + 1}`, c.title);
      const sKey = c.sub ? regVar(`${prefix}_sc_s${idx + 1}`, `Cảnh ${numStr} — Phụ đề cạnh ${idx + 1}`, c.sub) : null;
      const cls = c.variant || "orange-shadow";
      const pos = [];
      if (c.top !== undefined) pos.push(`top:${c.top}px`);
      if (c.bottom !== undefined) pos.push(`bottom:${c.bottom}px`);
      if (c.left !== undefined) pos.push(`left:${c.left}px`);
      if (c.right !== undefined) pos.push(`right:${c.right}px`);
      if (c.width !== undefined) pos.push(`width:${c.width}px`);
      return `<div class="cm-card ${cls}" id="${prefix}-sc-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;${pos.join(";")};padding:16px 20px;z-index:12;">
        <div style="display:flex;align-items:center;gap:10px;font-size:${c.fontSize || 28}px;font-weight:900;line-height:1.15;">
          ${c.flag ? FLAGS[c.flag] : ""}${c.icon ? ICONS[c.icon] : ""}
          <span data-var-text="${tKey}">${c.title}</span>
        </div>
        ${c.sub ? `<div class="cm-sub" style="margin-top:6px;font-size:18px;" data-var-text="${sKey}">${c.sub}</div>` : ""}
      </div>`;
    })
    .join("\n");

  const bottomHtml =
    bottomCards.length > 0
      ? `<div class="cm-lower-banner" id="${prefix}-lower" data-layout-allow-overlap data-layout-allow-occlusion>
          ${bottomCards
            .map((c, idx) => {
              const tKey = regVar(`${prefix}_bc_t${idx + 1}`, `Cảnh ${numStr} — Thẻ đáy ${idx + 1}`, c.title);
              const sKey = c.sub ? regVar(`${prefix}_bc_s${idx + 1}`, `Cảnh ${numStr} — Phụ đề đáy ${idx + 1}`, c.sub) : null;
              const cls = c.variant || "green-shadow";
              const wStyle = c.flex ? `flex:${c.flex};` : "flex:1;";
              return `<div class="cm-card ${cls}" id="${prefix}-bc-${idx}" data-layout-allow-overlap data-layout-allow-occlusion style="${wStyle}max-width:${c.maxWidth || 920}px;padding:14px 22px;display:flex;align-items:center;gap:14px;">
                ${c.flag ? FLAGS[c.flag] : ""}${c.icon ? ICONS[c.icon] : ""}
                <div style="min-width:0;">
                  <div style="font-size:${c.fontSize || 24}px;font-weight:900;line-height:1.18;" data-var-text="${tKey}">${c.title}</div>
                  ${c.sub ? `<div class="cm-sub" style="margin-top:4px;font-size:18px;" data-var-text="${sKey}">${c.sub}</div>` : ""}
                </div>
              </div>`;
            })
            .join("")}
        </div>`
      : "";

  const artId = article ? `${prefix}-art` : null;
  const artHtml = article ? buildArticleFrame(article.slug, { ...article, id: artId }) : "";

  const stampHtml = stamp
    ? (() => {
        const stKey = regVar(`${prefix}_stamp`, `Cảnh ${numStr} — Dấu mộc`, stamp.text);
        return `<div class="cm-stamp" id="${prefix}-stamp" data-layout-allow-overlap data-layout-allow-occlusion style="top:${stamp.top}px;${stamp.left !== undefined ? `left:${stamp.left}px;` : `right:${stamp.right}px;`}color:${stamp.color || "#B83B0B"};border-color:${stamp.color || "#B83B0B"};">
          <span data-var-text="${stKey}">${stamp.text}</span>
        </div>`;
      })()
    : "";

  const bodyHtml = `${winHtml}\n${headerHtml}\n${artHtml}\n${extraHtml}\n${cornerHtml}\n${sideHtml}\n${bottomHtml}\n${stampHtml}`;

  queueSfx(start, 0.08, "whoosh");
  const animLines = [];
  if (!wayA) {
    animLines.push(`tl.fromTo(q('#${prefix}-win'), { scale: 0.96 }, { scale: 1, duration: 0.45, ease: 'power3.out' }, 0);`);
  }
  // Crossfade multiple video clips smoothly inside window
  if (vidList.length > 1) {
    vidList.forEach((v, vi) => {
      if (vi > 0) {
        animLines.push(`tl.set(q('#vid_wb_${numStr}_${vi}'), { autoAlpha: 0 }, 0);`);
        animLines.push(`tl.to(q('#vid_wb_${numStr}_${vi}'), { autoAlpha: 1, duration: 0.25, ease: 'power1.inOut' }, ${v.start.toFixed(2)});`);
      }
    });
  }
  animLines.push(
    `popIn('#${prefix}-kicker', 0.06, { y: -14, scale: 0.96 }, { y: 0, scale: 1 }, 0.36, 'power2.out');`,
    `popIn('#${prefix}-date', 0.14, { y: -14, scale: 0.96 }, { y: 0, scale: 1 }, 0.36, 'power2.out');`
  );

  if (article) {
    const tShow = Math.min(dur - 0.8, Math.max(0.25, article.tShow ?? 0.5));
    const tHl = Math.min(dur - 0.5, Math.max(tShow + 0.3, article.tHl ?? tShow + 0.45));
    queueSfx(start, tShow, "pop");
    animLines.push(`popIn('#${artId}', ${tShow.toFixed(2)}, { y: 24, scale: 0.94 }, { y: 0, scale: 1 }, 0.44, 'back.out(1.35)');`);
    animLines.push(`sweepHL('.${artId}-hl', ${tHl.toFixed(2)});`);
  }

  cornerBadges.forEach((b, idx) => {
    const tCue = Math.min(dur - 0.5, Math.max(0.25, b.t ?? 0.6 + idx * 1.4));
    queueSfx(start, tCue, b.sfx || "pop");
    animLines.push(
      `popIn('#${prefix}-cb-${idx}', ${tCue.toFixed(2)}, { scale: 0.86, y: 14 }, { scale: 1, y: 0 }, 0.38, 'back.out(1.5)');`
    );
  });

  sideCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.5, Math.max(0.25, c.t ?? 1.0 + idx * 1.2));
    queueSfx(start, tCue, c.sfx || "click");
    animLines.push(
      `popIn('#${prefix}-sc-${idx}', ${tCue.toFixed(2)}, { x: 26, scale: 0.95 }, { x: 0, scale: 1 }, 0.40, 'back.out(1.35)');`
    );
  });

  bottomCards.forEach((c, idx) => {
    const tCue = Math.min(dur - 0.45, Math.max(0.25, c.t ?? 0.8 + idx * 1.8));
    queueSfx(start, tCue, c.sfx || (idx === 0 ? "pop" : "click"));
    animLines.push(
      `popIn('#${prefix}-bc-${idx}', ${tCue.toFixed(2)}, { y: 22, scale: 0.94 }, { y: 0, scale: 1 }, 0.40, 'back.out(1.4)');`
    );
  });

  if (stamp) {
    const tSt = Math.min(dur - 0.4, Math.max(0.4, stamp.t ?? dur * 0.55));
    queueSfx(start, tSt, stamp.sfx || "slam");
    animLines.push(
      `popIn('#${prefix}-stamp', ${tSt.toFixed(2)}, { scale: 1.5, rotation: ${(stamp.rot || -5) - 6} }, { scale: 1, rotation: ${stamp.rot || -5} }, 0.32, 'back.out(1.7)');`
    );
  }

  if (extraJs) animLines.push(extraJs);
  return wrapScene(num, title, dur, bodyHtml, animLines.join("\n  "), extraCss, wayA ? "cm-dark" : "");
}

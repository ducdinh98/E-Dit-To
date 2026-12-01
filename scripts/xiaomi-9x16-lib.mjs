import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve("videos/tat-tan-tat-xiaomi-9x16");
export const COMP_DIR = path.join(ROOT, "compositions");
export const CACHE_9X16 = "D:/cache/tat-tan-tat-xiaomi-9x16";

export const TL_DATA = JSON.parse(
  fs.readFileSync(path.join(CACHE_9X16, "timeline_9x16.json"), "utf-8")
);
export const TOTAL_DUR = Number(TL_DATA.total_dur.toFixed(2));
export const SCENES_9X16 = TL_DATA.scenes;
export const S_MAP = Object.fromEntries(SCENES_9X16.map((s) => [s.num, s]));

export const HIGHLIGHTS = JSON.parse(
  fs.readFileSync(path.join(ROOT, "assets/articles/highlights.json"), "utf-8")
);

export const FONT_FACE_SUBCOMP_CSS = fs
  .readFileSync(path.join(ROOT, "assets/fonts/fonts-subcomp.css"), "utf-8")
  .replace(/url\('\.\//g, "url('../assets/fonts/");

export const FONT_FACE_ROOT_CSS = fs
  .readFileSync(path.join(ROOT, "assets/fonts/fonts-root.css"), "utf-8")
  .replace(/url\('\.\//g, "url('assets/fonts/");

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
  VN: `<svg class="cm-flag" viewBox="0 0 60 40" width="38" height="25" aria-label="Vietnam Flag"><rect width="60" height="40" rx="5" fill="#DA251D" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="30,8 33.6,18.8 45,18.8 35.8,25.5 39.3,36.2 30,29.6 20.7,36.2 24.2,25.5 15,18.8 26.4,18.8" fill="#FFFF00"/></svg>`,
  US: `<svg class="cm-flag" viewBox="0 0 60 40" width="38" height="25" aria-label="US Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><g fill="#B91C1C"><rect y="2" width="60" height="3.2"/><rect y="8.4" width="60" height="3.2"/><rect y="14.8" width="60" height="3.2"/><rect y="21.2" width="60" height="3.2"/><rect y="27.6" width="60" height="3.2"/><rect y="34" width="60" height="3.2"/></g><rect width="27" height="21.5" rx="3" fill="#1E3A8A" stroke="#0F0F0F" stroke-width="2"/><g fill="#FFFFFF"><circle cx="6.5" cy="5.5" r="1.3"/><circle cx="13.5" cy="5.5" r="1.3"/><circle cx="20.5" cy="5.5" r="1.3"/><circle cx="10" cy="10.7" r="1.3"/><circle cx="17" cy="10.7" r="1.3"/><circle cx="6.5" cy="16" r="1.3"/><circle cx="13.5" cy="16" r="1.3"/><circle cx="20.5" cy="16" r="1.3"/></g></svg>`,
  CN: `<svg class="cm-flag" viewBox="0 0 60 40" width="38" height="25" aria-label="China Flag"><rect width="60" height="40" rx="5" fill="#DC2626" stroke="#0F0F0F" stroke-width="2.5"/><polygon points="12,6.5 13.7,11.6 19,11.6 14.7,14.7 16.3,19.8 12,16.7 7.7,19.8 9.3,14.7 5,11.6 10.3,11.6" fill="#F5C518"/><circle cx="23.5" cy="7.5" r="1.7" fill="#F5C518"/><circle cx="26" cy="12" r="1.7" fill="#F5C518"/><circle cx="24" cy="17" r="1.7" fill="#F5C518"/><circle cx="20" cy="20.5" r="1.7" fill="#F5C518"/></svg>`,
  DE: `<svg class="cm-flag" viewBox="0 0 60 40" width="38" height="25" aria-label="Germany Flag"><rect width="60" height="40" rx="5" fill="#0F0F0F" stroke="#0F0F0F" stroke-width="2.5"/><rect x="1.2" y="13.5" width="57.6" height="13" fill="#DC2626"/><rect x="1.2" y="26.5" width="57.6" height="12.3" rx="2" fill="#F5C518"/><rect x="1.2" y="1.2" width="57.6" height="37.6" rx="4" fill="none" stroke="#0F0F0F" stroke-width="2"/></svg>`,
  IN: `<svg class="cm-flag" viewBox="0 0 60 40" width="38" height="25" aria-label="India Flag"><rect width="60" height="40" rx="5" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/><rect x="1.2" y="1.2" width="57.6" height="12.5" rx="2" fill="#FF9933"/><rect x="1.2" y="26.3" width="57.6" height="12.5" rx="2" fill="#138808"/><circle cx="30" cy="20" r="4.5" fill="none" stroke="#000080" stroke-width="2"/></svg>`,
};

export const ICONS = {
  alert: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="16,3 30,28 2,28" fill="#F5C518" stroke="#0F0F0F" stroke-width="3" stroke-linejoin="round"/><line x1="16" y1="11" x2="16" y2="19" stroke="#0F0F0F" stroke-width="3" stroke-linecap="round"/><circle cx="16" cy="23.5" r="1.8" fill="#0F0F0F"/></svg>`,
  shield: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M16 3 L27 7 V15 C27 22.5 22 27.5 16 29.5 C10 27.5 5 22.5 5 15 V7 Z" fill="#136636" stroke="#0F0F0F" stroke-width="2.8" stroke-linejoin="round"/><path d="M11 16 L14.5 19.5 L21.5 12" fill="none" stroke="#EFE9D9" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  cpu: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="7" y="7" width="18" height="18" rx="3" fill="#4FA7F5" stroke="#0F0F0F" stroke-width="2.6"/><rect x="11.5" y="11.5" width="9" height="9" rx="1.5" fill="#F5C518" stroke="#0F0F0F" stroke-width="2"/><path d="M11 3 V7 M16 3 V7 M21 3 V7 M11 25 V29 M16 25 V29 M21 25 V29 M3 11 H7 M3 16 H7 M3 21 H7 M25 11 H29 M25 16 H29 M25 21 H29" stroke="#0F0F0F" stroke-width="2.4" stroke-linecap="round"/></svg>`,
  bowl: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M5 15 H27 C27 22 22 27 16 27 C10 27 5 22 5 15 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.5" stroke-linejoin="round"/><path d="M7 15 C9 11 23 11 25 15" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2"/><path d="M11 8 Q13 5 11 3 M16 7 Q18 4 16 2 M21 8 Q23 5 21 3" fill="none" stroke="#B83B0B" stroke-width="2.2" stroke-linecap="round"/></svg>`,
  car: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M4 18 L8 10 H22 L28 16 V22 H4 Z" fill="#38BDF8" stroke="#0F0F0F" stroke-width="2.4" stroke-linejoin="round"/><circle cx="10" cy="23" r="3.2" fill="#0F0F0F"/><circle cx="22" cy="23" r="3.2" fill="#0F0F0F"/></svg>`,
  home: `<svg viewBox="0 0 32 32" width="24" height="24"><path d="M4 15 L16 5 L28 15 V27 H4 Z" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.6" stroke-linejoin="round"/><rect x="13" y="18" width="6" height="9" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2"/></svg>`,
  phone: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="8" y="3" width="16" height="26" rx="3.5" fill="#E85A1F" stroke="#0F0F0F" stroke-width="2.6"/><rect x="10.5" y="6" width="11" height="17" rx="1.5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="1.8"/><circle cx="16" cy="25.8" r="1.4" fill="#0F0F0F"/></svg>`,
  check: `<svg viewBox="0 0 32 32" width="24" height="24"><circle cx="16" cy="16" r="12.5" fill="#136636" stroke="#0F0F0F" stroke-width="2.6"/><path d="M10 16.5 L14.2 20.5 L22 12" fill="none" stroke="#EFE9D9" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  camera: `<svg viewBox="0 0 32 32" width="24" height="24"><rect x="3" y="8" width="26" height="18" rx="4" fill="#F06CA8" stroke="#0F0F0F" stroke-width="2.6"/><circle cx="16" cy="17" r="5" fill="#EFE9D9" stroke="#0F0F0F" stroke-width="2.4"/><rect x="11" y="4" width="10" height="4" rx="1.5" fill="#0F0F0F"/></svg>`,
  bolt: `<svg viewBox="0 0 32 32" width="24" height="24"><polygon points="18,3 7,17 15,17 13,29 25,14 17,14" fill="#F5C518" stroke="#0F0F0F" stroke-width="2.4" stroke-linejoin="round"/></svg>`,
};

export const BASE_CSS_9X16 = `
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
  .cm9-canvas {
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #EFE9D9;
    color: #0F0F0F;
    font-family: 'Be Vietnam Pro', sans-serif;
  }
  .cm9-canvas.cm9-outro { background: #136636; color: #EFE9D9; }
  .cm9-canvas.cm9-dark { background: #0F0F0F; color: #EFE9D9; }
  .cm9-grid-bg {
    position: absolute;
    inset: 0;
    background-image:
      linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px);
    background-size: 56px 56px;
    pointer-events: none;
  }
  .cm9-canvas.cm9-outro .cm9-grid-bg {
    background-image:
      linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px),
      linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px);
  }
  .cm9-top-pills {
    position: absolute;
    top: 138px;
    left: 44px;
    right: 164px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
    z-index: 15;
  }
  .cm9-pill {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: #F5C518;
    color: #0F0F0F;
    border: 3.5px solid #0F0F0F;
    border-radius: 999px;
    padding: 8px 17px;
    font-size: 21px;
    font-weight: 900;
    line-height: 1.16;
    box-shadow: 5px 5px 0 #0F0F0F;
  }
  .cm9-pill.orange { background: #E85A1F; color: #0F0F0F; }
  .cm9-pill.pink { background: #F06CA8; color: #0F0F0F; }
  .cm9-pill.green { background: #136636; color: #EFE9D9; }
  .cm9-pill.cream { background: #FBF7EC; color: #0F0F0F; }
  .cm9-pill.dark { background: #161618; color: #F5C518; }

  .cm9-win {
    position: absolute;
    border-radius: 22px;
    border: 5px solid #0F0F0F;
    overflow: hidden;
    background: #111111;
    box-shadow: 10px 10px 0 #E85A1F;
    z-index: 5;
  }
  .cm9-win.yellow-border { border-color: #F5C518; }
  .cm9-win.shadow-green { box-shadow: 10px 10px 0 #136636; }
  .cm9-win.shadow-pink { box-shadow: 10px 10px 0 #F06CA8; }
  .cm9-win video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    display: block;
  }
  .cm9-blur-bg {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
    object-fit: cover;
    filter: blur(22px) brightness(0.36);
    z-index: 1;
    pointer-events: none;
  }
  .cm9-scrim-top {
    position: absolute;
    left: 0;
    right: 0;
    top: 0;
    height: 360px;
    background: linear-gradient(to bottom, rgba(0,0,0,0.72), transparent);
    z-index: 4;
    pointer-events: none;
  }
  .cm9-scrim-bot {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 640px;
    background: linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.42) 55%, transparent 100%);
    z-index: 4;
    pointer-events: none;
  }

  .cm9-art-frame {
    position: absolute;
    border-radius: 18px;
    border: 4.5px solid #0F0F0F;
    overflow: hidden;
    background: #FFFFFF;
    box-shadow: 8px 8px 0 #136636;
    z-index: 8;
  }
  .cm9-art-frame.orange-shadow { box-shadow: 8px 8px 0 #E85A1F; }
  .cm9-art-frame img {
    width: 100%;
    height: 100%;
    display: block;
  }
  .cm-hl-bar {
    position: absolute;
    background: #F5C518;
    mix-blend-mode: multiply;
    border-radius: 5px;
    pointer-events: none;
    z-index: 3;
  }
  .cm-hl-bar.darkbg {
    background: rgba(245, 197, 24, 0.36);
    mix-blend-mode: normal;
    border: 2px solid #F5C518;
  }

  .cm9-card {
    background: #FBF7EC;
    color: #0F0F0F;
    border: 4.5px solid #0F0F0F;
    border-radius: 20px;
    padding: 20px;
    box-shadow: 8px 8px 0 #0F0F0F;
    line-height: 1.18;
  }
  .cm9-card.orange-shadow { box-shadow: 8px 8px 0 #E85A1F; }
  .cm9-card.green-shadow { box-shadow: 8px 8px 0 #136636; }
  .cm9-card.yellow { background: #F5C518; color: #0F0F0F; }
  .cm9-card.orange { background: #E85A1F; color: #0F0F0F; }
  .cm9-card.pink { background: #F06CA8; color: #0F0F0F; }
  .cm9-card.green { background: #136636; color: #EFE9D9; }
  .cm9-card.dark { background: #161618; color: #EFE9D9; }
  .cm-flag { display: inline-block; vertical-align: middle; flex-shrink: 0; }
`;

export const POPIN_FN = `
  const popIn = (sel, t, fromVars = { y: 18, scale: 0.92 }, toVars = { y: 0, scale: 1 }, dur = 0.38, ease = 'back.out(1.4)') => {
    const el = typeof sel === 'string' ? q(sel) : sel;
    if (!el) return;
    if (t <= 0.20) {
      tl.fromTo(el, fromVars, { ...toVars, duration: dur, ease }, t);
    } else {
      tl.set(el, { autoAlpha: 0 }, 0);
      tl.fromTo(el, { autoAlpha: 1, ...fromVars }, { autoAlpha: 1, ...toVars, duration: dur, ease, immediateRender: false }, t);
    }
  };
  const drawStroke = (sel, t, dur = 0.7, ease = 'power2.out') => {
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

export function buildArticleFrame9x16(slug, opts = {}) {
  const meta = HIGHLIGHTS[slug];
  if (!meta) throw new Error(`Missing highlights.json entry for ${slug}`);
  const w = opts.width || 780;
  const h = Math.round((w * 840) / 1280);
  const id = opts.id || `art-${slug}`;
  const darkBg = Boolean(meta.dark_bg);
  const shadowCls = opts.shadow === "orange" ? "orange-shadow" : "";
  const pos = [];
  if (opts.left !== undefined) pos.push(`left:${opts.left}px`);
  if (opts.top !== undefined) pos.push(`top:${opts.top}px`);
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

  return `<div class="cm9-art-frame ${shadowCls}" id="${id}" data-layout-allow-overlap data-layout-allow-occlusion style="${pos.join(";")};width:${w}px;height:${h}px;">
    <img src="../assets/articles/${slug}.png" alt="${meta.source}" data-layout-allow-overlap />
    ${bars}
  </div>`;
}

export function topPillsHtml(prefix, pills = []) {
  const items = pills
    .map((p, idx) => {
      const key = regVar(`${prefix}_p${idx + 1}`, `Cảnh ${prefix.slice(1)} — Nhãn ${idx + 1}`, p.text);
      const cls = p.style || (idx === 1 ? "orange" : "");
      const iconHtml = (p.flag ? FLAGS[p.flag] || "" : "") + (p.icon ? ICONS[p.icon] || "" : "");
      return `<div class="cm9-pill ${cls}" id="${prefix}-p${idx}" data-layout-allow-overlap data-layout-allow-occlusion>
        ${iconHtml}<span data-var-text="${key}">${p.text}</span>
      </div>`;
    })
    .join("\n");
  return `<div class="cm9-top-pills" data-layout-allow-overlap>${items}</div>`;
}

export function wrapScene9x16(num, title, dur, bodyHtml, jsBody, extraCss = "", rootClass = "") {
  const numStr = String(num).padStart(2, "0");
  return `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=1080, height=1920" />
<title>${numStr} — ${title}</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>${BASE_CSS_9X16}${extraCss}</style>
<div id="root" data-composition-id="scene-${numStr}" data-width="1080" data-height="1920" data-fps="60" data-duration="${dur.toFixed(2)}">
  <div class="cm9-canvas${rootClass ? " " + rootClass : ""}" data-layout-allow-overlap>
    ${rootClass.includes("cm9-dark") ? "" : '<div class="cm9-grid-bg" data-layout-allow-overlap></div>'}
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

function makeVidTags(numStr, vidList, fit, objPos) {
  return vidList
    .map(
      (v, vi) =>
        `<video id="vid_9x16_${numStr}_${vi}" class="clip" data-layout-allow-overlap data-layout-allow-overflow src="../assets/broll/${v.file}" data-start="${Number(v.start).toFixed(2)}"${v.start > 0 ? ' data-hf-media-start-basis="local"' : ""} data-duration="${Number(v.dur).toFixed(2)}" style="object-fit:${fit};object-position:${objPos};" muted playsinline></video>`
    )
    .join("\n      ");
}

function makeVidSwitchJs(numStr, vidList) {
  if (vidList.length <= 1) return "";
  return vidList
    .slice(1)
    .map(
      (v, idx) =>
        `tl.set(q('#vid_9x16_${numStr}_${idx + 1}'), { autoAlpha: 0 }, 0);\n  tl.to(q('#vid_9x16_${numStr}_${idx + 1}'), { autoAlpha: 1, duration: 0.25, ease: 'power1.inOut' }, ${v.start.toFixed(2)});`
    )
    .join("\n  ");
}

// Mode 1: Full-bleed 9:16 Cover Action/Showcase + max 1-2 short pills
export function buildCoverScene9x16(spec) {
  const sc = S_MAP[spec.num];
  const { start, dur, title } = sc;
  const numStr = String(spec.num).padStart(2, "0");
  const prefix = `s${numStr}`;
  const vidList = spec.videos || [{ file: spec.broll, start: 0, dur }];
  const vidTags = makeVidTags(numStr, vidList, "cover", spec.objPos || "50% 42%");

  queueSfx(start, 0.08, "whoosh");
  const animLines = [];
  if (vidList.length > 1) animLines.push(makeVidSwitchJs(numStr, vidList));

  spec.pills.forEach((p, i) => {
    const tCue = Math.min(dur - 0.5, Math.max(0.06, p.t ?? 0.1 + i * 2.2));
    queueSfx(start, tCue, p.sfx || (i === 0 ? "pop" : "ping"));
    animLines.push(`popIn('#${prefix}-p${i}', ${tCue.toFixed(2)}, { y: -14, scale: 0.94 }, { y: 0, scale: 1 }, 0.36);`);
  });

  const bodyHtml = `
    <div style="position:absolute;inset:0;width:1080px;height:1920px;overflow:hidden;z-index:1;" data-layout-allow-overlap>
      ${vidTags}
    </div>
    <div class="cm9-scrim-top" data-layout-allow-overlap></div>
    <div class="cm9-scrim-bot" data-layout-allow-overlap></div>
    ${topPillsHtml(prefix, spec.pills)}`;

  return wrapScene9x16(spec.num, title, dur, bodyHtml, animLines.join("\n  "), "", "cm9-dark");
}

// Mode 2: Blurred Static BG + Large ~95% Rounded Contain Window (preserves horizontal text)
export function buildContainScene9x16(spec) {
  const sc = S_MAP[spec.num];
  const { start, dur, title } = sc;
  const numStr = String(spec.num).padStart(2, "0");
  const prefix = `s${numStr}`;
  const vidList = spec.videos || [{ file: spec.broll, start: 0, dur }];
  const vidTags = makeVidTags(numStr, vidList, "contain", "50% 50%");

  queueSfx(start, 0.08, "whoosh");
  const animLines = [
    `tl.fromTo(q('#${prefix}-win'), { scale: 0.95 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);`,
  ];
  if (vidList.length > 1) animLines.push(makeVidSwitchJs(numStr, vidList));

  spec.pills.forEach((p, i) => {
    const tCue = Math.min(dur - 0.5, Math.max(0.06, p.t ?? 0.1 + i * 2.0));
    queueSfx(start, tCue, p.sfx || "pop");
    animLines.push(`popIn('#${prefix}-p${i}', ${tCue.toFixed(2)}, { y: -14 }, { y: 0 }, 0.36);`);
  });

  const botPillHtml = spec.bottomPill
    ? (() => {
        const bKey = regVar(`${prefix}_bp`, `Cảnh ${numStr} — Thẻ đáy`, spec.bottomPill.text);
        queueSfx(start, Math.min(dur - 0.5, spec.bottomPill.t ?? 1.8), spec.bottomPill.sfx || "ding");
        animLines.push(
          `popIn('#${prefix}-bp', ${Math.min(dur - 0.5, spec.bottomPill.t ?? 1.8).toFixed(2)}, { y: 18 }, { y: 0 }, 0.4);`
        );
        return `<div class="cm9-pill ${spec.bottomPill.style || "green"}" id="${prefix}-bp" data-layout-allow-overlap data-layout-allow-occlusion style="position:absolute;top:1060px;left:44px;max-width:860px;font-size:27px;padding:14px 24px;z-index:12;">
          ${spec.bottomPill.icon ? ICONS[spec.bottomPill.icon] : ""}<span data-var-text="${bKey}">${spec.bottomPill.text}</span>
        </div>`;
      })()
    : "";

  const bodyHtml = `
    <img class="cm9-blur-bg" src="../stills/${spec.still}" alt="bg" data-layout-allow-overlap />
    ${topPillsHtml(prefix, spec.pills)}
    <div class="cm9-win yellow-border" id="${prefix}-win" data-layout-allow-overlap style="left:27px;top:365px;width:1026px;height:610px;">
      ${vidTags}
    </div>
    ${botPillHtml}`;

  return wrapScene9x16(spec.num, title, dur, bodyHtml, animLines.join("\n  "), "", "cm9-dark");
}

// Mode 3: Blurred BG + ~95% B-Roll Window + Real Highlighted Newspaper Screenshot (all y <= 1280px!)
export function buildBrollPressScene9x16(spec) {
  const sc = S_MAP[spec.num];
  const { start, dur, title } = sc;
  const numStr = String(spec.num).padStart(2, "0");
  const prefix = `s${numStr}`;
  const vidList = spec.videos || [{ file: spec.broll, start: 0, dur }];
  const vidTags = makeVidTags(numStr, vidList, spec.fit || "cover", spec.objPos || "50% 45%");
  const artId = `${prefix}-art`;
  // Width 770 -> height 505px; top 768 -> bottom = 1273px (strictly above bottom=425 subtitle box!)
  const artHtml = buildArticleFrame9x16(spec.article.slug, {
    id: artId,
    left: 68,
    top: 768,
    width: 770,
    shadow: "orange",
  });

  queueSfx(start, 0.08, "whoosh");
  const tShow = Math.min(dur - 0.8, Math.max(0.25, spec.article.tShow ?? 2.0));
  const tHl = Math.min(dur - 0.45, Math.max(tShow + 0.3, spec.article.tHl ?? tShow + 0.6));
  queueSfx(start, tShow, "pop");

  const animLines = [
    `tl.fromTo(q('#${prefix}-win'), { scale: 0.96 }, { scale: 1, duration: 0.42, ease: 'power3.out' }, 0);`,
    `popIn('#${artId}', ${tShow.toFixed(2)}, { y: 22, scale: 0.95 }, { y: 0, scale: 1 }, 0.42, 'back.out(1.3)');`,
    `sweepHL('.${artId}-hl', ${tHl.toFixed(2)});`,
  ];
  if (vidList.length > 1) animLines.push(makeVidSwitchJs(numStr, vidList));

  spec.pills.forEach((p, i) => {
    const tCue = Math.min(dur - 0.5, Math.max(0.06, p.t ?? 0.1 + i * 2.2));
    queueSfx(start, tCue, p.sfx || "ping");
    animLines.push(`popIn('#${prefix}-p${i}', ${tCue.toFixed(2)}, { y: -14 }, { y: 0 }, 0.36);`);
  });

  const bodyHtml = `
    <img class="cm9-blur-bg" src="../stills/${spec.still}" alt="bg" data-layout-allow-overlap />
    ${topPillsHtml(prefix, spec.pills)}
    <div class="cm9-win" id="${prefix}-win" data-layout-allow-overlap style="left:27px;top:248px;width:1026px;height:496px;">
      ${vidTags}
    </div>
    ${artHtml}`;

  return wrapScene9x16(spec.num, title, dur, bodyHtml, animLines.join("\n  "), "", "cm9-dark");
}

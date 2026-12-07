import fs from "node:fs";
import path from "node:path";

const PROJ = path.resolve("videos/demo-dark-story-9x16");
const COMP_DIR = path.join(PROJ, "compositions");
const BOARDS_DIR = path.join(PROJ, "boards");
fs.mkdirSync(COMP_DIR, { recursive: true });
fs.mkdirSync(BOARDS_DIR, { recursive: true });

const legacyS2 = path.join(COMP_DIR, "scene-02-human.html");
if (fs.existsSync(legacyS2)) fs.unlinkSync(legacyS2);

const WIDTH = 1080;
const HEIGHT = 1920;
const FPS = 60;
const DURATION = 61.0;

fs.writeFileSync(
  path.join(PROJ, "package.json"),
  JSON.stringify({ name: "demo-dark-story-9x16", private: true, version: "1.0.0", dependencies: {} }, null, 2),
  "utf8"
);

fs.writeFileSync(
  path.join(PROJ, "hyperframes.json"),
  JSON.stringify(
    {
      name: "demo-dark-story-9x16",
      title: "Creative Mode 9:16 (60fps) — Hũ Gạo & Vùng An Toàn",
      version: "1.0.0",
      entry: "index.html",
      width: WIDTH,
      height: HEIGHT,
      fps: FPS,
      duration: DURATION,
    },
    null,
    2
  ),
  "utf8"
);

function fontCss(relPrefix) {
  const blocks = [];
  const vn = "U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+0300-0301,U+0303-0304,U+0308-0309,U+0323,U+0329,U+1EA0-1EF9,U+20AB";
  const lat = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD";
  for (const w of [600, 700, 800, 900]) {
    for (const [sub, r] of [["vietnamese", vn], ["latin", lat]]) {
      blocks.push(`@font-face{font-family:'Be Vietnam Pro';font-style:normal;font-weight:${w};font-display:block;src:url('${relPrefix}fonts/be-vietnam-pro-${w}-${sub}.woff2') format('woff2');unicode-range:${r};}`);
    }
  }
  for (const w of [700, 800]) {
    for (const [sub, r] of [["vietnamese", vn], ["latin", lat]]) {
      blocks.push(`@font-face{font-family:'JetBrains Mono';font-style:normal;font-weight:${w};font-display:block;src:url('${relPrefix}fonts/jetbrains-mono-${w}-${sub}.woff2') format('woff2');unicode-range:${r};}`);
    }
  }
  return blocks.join("\n");
}

const CM_SHARED_CSS = `
  .cm-grid { position:absolute; inset:0; pointer-events:none; background-image:linear-gradient(to right, rgba(15,15,15,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(15,15,15,0.055) 1px, transparent 1px); background-size:64px 64px; }
  .cm-grid-dark { position:absolute; inset:0; pointer-events:none; background-image:linear-gradient(to right, rgba(239,233,217,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(239,233,217,0.09) 1px, transparent 1px); background-size:64px 64px; }
  .cm-corner { position:absolute; width:34px; height:34px; border-color:#0F0F0F; border-style:solid; pointer-events:none; z-index:4; }
  .cm-corner.cream { border-color:#EFE9D9; }
  .cm-corner.tl { top:165px; left:52px; border-width:4px 0 0 4px; border-top-left-radius:14px; }
  .cm-corner.tr { top:165px; right:52px; border-width:4px 4px 0 0; border-top-right-radius:14px; }
  .cm-corner.bl { top:1265px; left:52px; border-width:0 0 4px 4px; border-bottom-left-radius:14px; }
  .cm-corner.br { top:1265px; right:52px; border-width:0 4px 4px 0; border-bottom-right-radius:14px; }
`;

const CM_CORNERS_HTML = `
  <div class="cm-corner tl" data-layout-allow-overlap></div>
  <div class="cm-corner tr" data-layout-allow-overlap></div>
  <div class="cm-corner bl" data-layout-allow-overlap></div>
  <div class="cm-corner br" data-layout-allow-overlap></div>
`;

let seed = 88421;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}

const grainDots = [];
for (let i = 0; i < 210; i++) {
  const gx = 274 + Math.round(rand() * 532);
  const gy = 18 + Math.round(rand() * 645);
  const rot = Math.round(rand() * 180);
  const pick = rand();
  const col = pick < 0.56 ? "#FFFFFF" : (pick < 0.84 ? "#F5C518" : "#E4DCC4");
  grainDots.push(`<ellipse cx="${gx}" cy="${gy}" rx="6.2" ry="2.8" fill="${col}" stroke="#0F0F0F" stroke-width="1.3" transform="rotate(${rot} ${gx} ${gy})"/>`);
}

function cmSunburstPolygons(cx, cy, r = 920, count = 14) {
  const polys = [];
  for (let i = 0; i < count; i++) {
    const a1 = ((i * 360) / count) * (Math.PI / 180);
    const a2 = ((i * 360) / count + 12) * (Math.PI / 180);
    const col = i % 2 === 0 ? "#F5C518" : "#E85A1F";
    polys.push(`<polygon points="${cx},${cy} ${Math.round(cx + Math.cos(a1) * r)},${Math.round(cy + Math.sin(a1) * r)} ${Math.round(cx + Math.cos(a2) * r)},${Math.round(cy + Math.sin(a2) * r)}" fill="${col}" stroke="#0F0F0F" stroke-width="3"/>`);
  }
  return polys.join("");
}

// 1:1 Stage Coordinate Space Dual-Pass Seamless Neo-Brutalist Kinematic Humanoid SVG Rig
// Pass 1 (shadow, dx=+7, dy=+7): solid #C8BFA8 paper hard-offset shadow
// Pass 2 (ink, dx=0, dy=0): thick #0F0F0F black outer contour
// Pass 3 (body, dx=0, dy=0): 100% borderless #FFFFFF body & #E4DCC4 back limbs + face + phone prop
function buildCmHumanPass(p, mode) {
  const isBody = mode === "body";
  const prefix = isBody ? `${p}-body` : `${p}-${mode}`;
  const mainCol = isBody ? "#FFFFFF" : (mode === "ink" ? "#0F0F0F" : "#C8BFA8");
  const backCol = isBody ? "#E4DCC4" : (mode === "ink" ? "#0F0F0F" : "#C8BFA8");
  const wAdd = isBody ? 0 : 10;
  const headR = isBody ? 44 : 49;
  const pelvisR = isBody ? 11.5 : 16.5;
  const footRx = isBody ? 18 : 22;
  const footRy = isBody ? 8.5 : 12.5;
  const handR = isBody ? 9 : 13;
  const faceHtml = isBody
    ? `<g id="${p}-eyes-open"><circle cx="14" cy="-6" r="4.8" fill="#0F0F0F"/><circle cx="29" cy="-6" r="4.8" fill="#0F0F0F"/><path d="M9,-15 Q16,-19 21,-15" fill="none" stroke="#0F0F0F" stroke-width="2.8" stroke-linecap="round"/></g><g id="${p}-eyes-focus" opacity="0"><circle cx="14" cy="-5" r="4.8" fill="#0F0F0F"/><circle cx="29" cy="-5" r="4.8" fill="#0F0F0F"/><line x1="8" y1="-16" x2="21" y2="-12" stroke="#0F0F0F" stroke-width="3.8" stroke-linecap="round"/><line x1="35" y1="-16" x2="24" y2="-12" stroke="#0F0F0F" stroke-width="3.8" stroke-linecap="round"/></g><g id="${p}-eyes-blink" opacity="0"><path d="M9,-5 Q15,-10 21,-5" fill="none" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round"/><path d="M24,-5 Q29,-10 34,-5" fill="none" stroke="#0F0F0F" stroke-width="3.2" stroke-linecap="round"/></g><path id="${p}-mouth-smile" d="M10,12 Q21,23 32,12" fill="none" stroke="#0F0F0F" stroke-width="3.8" stroke-linecap="round" opacity="0"/><path id="${p}-mouth-flat" d="M12,14 Q21,12 30,15" fill="none" stroke="#0F0F0F" stroke-width="3.4" stroke-linecap="round"/>`
    : "";
  const phoneHtml = isBody
    ? `<rect id="${p}-phone-prop" x="-16" y="44" width="22" height="36" rx="5" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5" opacity="0"/>`
    : "";

  return `<g id="${prefix}-pelvis"${mode === "shadow" ? ' opacity="0.72"' : ""}>
    <g transform="translate(-3,2)"><g id="${prefix}-thigh-l"><line x1="0" y1="0" x2="0" y2="86" stroke="${backCol}" stroke-width="${18 + wAdd}" stroke-linecap="round"/><g transform="translate(0,86)"><g id="${prefix}-shin-l"><line x1="0" y1="0" x2="0" y2="84" stroke="${backCol}" stroke-width="${16 + wAdd}" stroke-linecap="round"/><ellipse cx="10" cy="86" rx="${footRx}" ry="${footRy}" fill="${backCol}"/></g></g></g></g>
    <g id="${prefix}-torso">
      <g transform="translate(-3,-104)"><g id="${prefix}-uarm-l"><line x1="0" y1="0" x2="0" y2="66" stroke="${backCol}" stroke-width="${14 + wAdd}" stroke-linecap="round"/><g transform="translate(0,66)"><g id="${prefix}-farm-l"><line x1="0" y1="0" x2="0" y2="60" stroke="${backCol}" stroke-width="${12 + wAdd}" stroke-linecap="round"/><circle cx="0" cy="62" r="${handR}" fill="${backCol}"/></g></g></g></g>
      <circle cx="0" cy="0" r="${pelvisR}" fill="${mainCol}"/>
      <line x1="0" y1="0" x2="0" y2="-118" stroke="${mainCol}" stroke-width="${23 + wAdd}" stroke-linecap="round"/>
      <g transform="translate(0,-120)"><g id="${prefix}-head"><g transform="translate(0,-38)"><circle cx="0" cy="0" r="${headR}" fill="${mainCol}"/>${faceHtml}</g></g></g>
      <g transform="translate(3,-104)"><g id="${prefix}-uarm-r"><line x1="0" y1="0" x2="0" y2="66" stroke="${mainCol}" stroke-width="${16 + wAdd}" stroke-linecap="round"/><g transform="translate(0,66)"><g id="${prefix}-farm-r"><line x1="0" y1="0" x2="0" y2="60" stroke="${mainCol}" stroke-width="${14 + wAdd}" stroke-linecap="round"/><circle cx="0" cy="62" r="${handR}" fill="${mainCol}"/>${phoneHtml}</g></g></g></g>
    </g>
    <g transform="translate(3,2)"><g id="${prefix}-thigh-r"><line x1="0" y1="0" x2="0" y2="86" stroke="${mainCol}" stroke-width="${20 + wAdd}" stroke-linecap="round"/><g transform="translate(0,86)"><g id="${prefix}-shin-r"><line x1="0" y1="0" x2="0" y2="84" stroke="${mainCol}" stroke-width="${18 + wAdd}" stroke-linecap="round"/><ellipse cx="10" cy="86" rx="${footRx}" ry="${footRy}" fill="${mainCol}"/></g></g></g></g>
  </g>`;
}

function buildCmHumanSvg(p) {
  return `<svg id="${p}-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none;z-index:8;" data-layout-allow-overlap data-layout-allow-overflow>
    ${buildCmHumanPass(p, "shadow")}
    ${buildCmHumanPass(p, "ink")}
    ${buildCmHumanPass(p, "body")}
  </svg>`;
}

const RIG_JS_HELPERS = `
  function bSel(p, b) { return [q('#'+p+'-shadow-'+b), q('#'+p+'-ink-'+b), q('#'+p+'-body-'+b)]; }
  function initRig(p, px, py, sc) {
    tl.set(q('#'+p+'-shadow-pelvis'), { x: px + 7, y: py + 7, scale: sc }, 0);
    tl.set(q('#'+p+'-ink-pelvis'),    { x: px, y: py, scale: sc }, 0);
    tl.set(q('#'+p+'-body-pelvis'),   { x: px, y: py, scale: sc }, 0);
    ['torso','head','uarm-l','farm-l','uarm-r','farm-r','thigh-l','shin-l','thigh-r','shin-r'].forEach((b) => tl.set(bSel(p, b), { svgOrigin: '0 0' }, 0));
  }
  function setPelvis(p, vars, t) {
    const sv = { ...vars };
    if (sv.x !== undefined) sv.x += 7;
    if (sv.y !== undefined) sv.y += 7;
    tl.set(q('#'+p+'-shadow-pelvis'), sv, t);
    tl.set([q('#'+p+'-ink-pelvis'), q('#'+p+'-body-pelvis')], vars, t);
  }
  function movePelvis(p, vars, t) {
    const sv = { ...vars };
    if (sv.x !== undefined) sv.x += 7;
    if (sv.y !== undefined) sv.y += 7;
    tl.to(q('#'+p+'-shadow-pelvis'), sv, t);
    tl.to([q('#'+p+'-ink-pelvis'), q('#'+p+'-body-pelvis')], vars, t);
  }
`;

// ============================================================================
// SUB-COMP 1: scene-01-jar.html (0.0s -> 38.2s @ 60fps, Creative Mode)
// ============================================================================
const dayValues = [1,2,4,6,8,11,14,17,20,23,27,31,35,39,43,47,51,55,59,62,65,67,70,73,76,80,84,88,92,96,99,104,109,114,118,120];
const dayBadgeElements = dayValues.map((v, i) => `<span id="day-txt-${i}" class="day-txt" data-layout-allow-overlap data-layout-allow-occlusion>DAY ${v}</span>`).join("");

const scene01Html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Scene 01 — Creative Mode Rice Jar Parable (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:#EFE9D9; color:#0F0F0F; font-family:'Be Vietnam Pro',sans-serif; }
  ${CM_SHARED_CSS}
  #cam-kitchen { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  .kicker-chip { position:absolute; top:180px; left:96px; padding:10px 20px; border-radius:12px; background:#0F0F0F; color:#EFE9D9; font-family:'JetBrains Mono',monospace; font-weight:800; font-size:22px; letter-spacing:0.12em; z-index:16; }
  .day-badge { position:absolute; top:170px; left:686px; width:246px; height:68px; background:#F5C518; border:4px solid #0F0F0F; border-radius:14px; box-shadow:6px 6px 0 #0F0F0F; display:flex; align-items:center; justify-content:center; z-index:16; }
  .day-txt { position:absolute; font-family:'JetBrains Mono',monospace; font-weight:800; font-size:30px; letter-spacing:0.06em; color:#0F0F0F; opacity:0; }
  #rat-rig { position:absolute; left:0; top:0; width:225px; height:225px; transform-origin:50% 90%; pointer-events:none; z-index:9; }
  .rat-pose { position:absolute; inset:0; width:225px; height:225px; object-fit:contain; display:block; }
  #rat-ghost-wrap { position:absolute; left:427px; top:428px; width:225px; height:225px; pointer-events:none; opacity:0; z-index:7; }
  #rat-ghost-img { width:225px; height:225px; object-fit:contain; display:block; }
  #cat-wrap { position:absolute; left:725px; top:920px; width:310px; height:310px; pointer-events:none; opacity:0; transform-origin:70% 80%; z-index:12; }
  #cat-img { width:310px; height:310px; object-fit:contain; display:block; }
  .danger-tag { position:absolute; left:48px; top:-56px; padding:8px 18px; border-radius:12px; background:#F06CA8; border:4px solid #0F0F0F; box-shadow:5px 5px 0 #0F0F0F; color:#0F0F0F; font-family:'Be Vietnam Pro',sans-serif; font-weight:900; font-size:22px; letter-spacing:0.06em; transform:rotate(-5deg); }
</style>
<div id="root" data-composition-id="scene-01-jar" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="38.2" data-layout-allow-overflow>
  <div class="cm-grid" data-layout-allow-overlap></div>
  ${CM_CORNERS_HTML}
  <div id="cam-kitchen" data-layout-allow-overflow>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <defs>
        <clipPath id="cmJarClip"><rect x="256" y="590" width="568" height="695" rx="24"/></clipPath>
      </defs>
      <g id="paradise-rays" opacity="0" data-layout-allow-overlap data-layout-allow-overflow><g opacity="0.88">${cmSunburstPolygons(540, 520, 760, 14)}</g></g>
      <rect x="270" y="604" width="568" height="695" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
      <rect x="256" y="590" width="568" height="695" rx="24" fill="#FAF6EC" stroke="#0F0F0F" stroke-width="5"/>
      <g clip-path="url(#cmJarClip)">
        <g id="rice-column" data-layout-allow-overlap>
          <rect x="256" y="630" width="568" height="710" fill="#F4EAD2"/>
          <rect x="742" y="630" width="82" height="710" fill="#E4DCC4"/>
          <g id="rice-grains" transform="translate(0,635)">${grainDots.join("")}</g>
          <rect x="256" y="622" width="568" height="24" fill="#FFFDF7" stroke="#0F0F0F" stroke-width="4.5"/>
          <line x1="256" y1="646" x2="824" y2="646" stroke="#F5C518" stroke-width="6"/>
        </g>
      </g>
      <rect x="110" y="1285" width="860" height="14" rx="7" fill="#0F0F0F"/>
    </svg>

    <div id="rat-ghost-wrap" data-layout-allow-overlap data-layout-allow-occlusion><img id="rat-ghost-img" src="../assets/cm_illos/cm_rat_ghost.png" alt="" data-layout-allow-overlap/></div>
    <div id="rat-rig" data-layout-allow-overlap data-layout-allow-occlusion>
      <img id="pose-leap" class="rat-pose" src="../assets/cm_illos/cm_rat_leap.png" alt="" data-layout-allow-overlap/>
      <img id="pose-happy" class="rat-pose" src="../assets/cm_illos/cm_rat_happy.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
      <img id="pose-sleep" class="rat-pose" src="../assets/cm_illos/cm_rat_sleep.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
      <img id="pose-worry" class="rat-pose" src="../assets/cm_illos/cm_rat_worry.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
      <img id="pose-weak" class="rat-pose" src="../assets/cm_illos/cm_rat_weak.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
    </div>
    <div id="cat-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="danger-tag" data-layout-allow-overlap data-layout-allow-occlusion>DANGER!</div>
      <img id="cat-img" src="../assets/cm_illos/cm_cat_peek.png" alt="" data-layout-allow-overlap/>
    </div>

    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:11;">
      <g id="splash-grains" opacity="0" fill="#FFFDF7" stroke="#0F0F0F" stroke-width="2"><ellipse cx="485" cy="596" rx="9" ry="4.5"/><ellipse cx="520" cy="575" rx="8" ry="4"/><ellipse cx="572" cy="578" rx="9" ry="4.5"/><ellipse cx="606" cy="598" rx="8" ry="4"/></g>
      <g id="paradise-sparkles" opacity="0" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"><polygon points="392,430 402,452 424,462 402,472 392,494 382,472 360,462 382,452"/><polygon points="692,415 700,433 718,441 700,449 692,467 684,449 666,441 684,433"/></g>
      <g id="sleep-zs" opacity="0" fill="#0F0F0F" font-family="JetBrains Mono,monospace" font-weight="800"><text x="630" y="500" font-size="28">z</text><text x="660" y="462" font-size="34">z</text><text x="694" y="420" font-size="42">Z</text></g>
      <rect x="256" y="590" width="568" height="695" rx="24" fill="none" stroke="#0F0F0F" stroke-width="6"/>
      <rect x="274" y="616" width="12" height="638" rx="6" fill="#FFFFFF" opacity="0.72"/>
      <g id="jar-ruler" opacity="0" stroke="#0F0F0F" stroke-width="3.5" stroke-linecap="round"><line x1="264" y1="650" x2="306" y2="650"/><line x1="264" y1="755" x2="294" y2="755"/><line x1="264" y1="860" x2="306" y2="860"/><line x1="264" y1="965" x2="294" y2="965"/><line x1="264" y1="1070" x2="306" y2="1070"/></g>
      <g id="rice-plaque" transform="translate(284,686)" data-layout-allow-overlap><rect x="0" y="0" width="154" height="58" rx="14" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/><text x="77" y="40" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="30" letter-spacing="2">RICE</text></g>
      <g id="thought-bubble" opacity="0" data-layout-allow-overlap><rect x="260" y="295" width="320" height="114" rx="22" fill="#0F0F0F"/><rect x="252" y="287" width="320" height="114" rx="22" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4"/><circle cx="468" cy="422" r="14" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3.5"/><circle cx="494" cy="450" r="8" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3"/><path d="M328,358 C328,330 374,322 396,344 L404,358 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="3.5"/><path d="M430,342 L500,342 L486,368 L444,368 Z" fill="#E85A1F" stroke="#0F0F0F" stroke-width="3.5"/></g>
      <g id="callout-one-step" opacity="0" data-layout-allow-overlap><line x1="854" y1="590" x2="854" y2="638" stroke="#0F0F0F" stroke-width="4" stroke-dasharray="7,6"/><line x1="840" y1="590" x2="868" y2="590" stroke="#0F0F0F" stroke-width="4"/><line x1="840" y1="638" x2="868" y2="638" stroke="#0F0F0F" stroke-width="4"/><rect x="880" y="590" width="166" height="48" rx="24" ry="24" fill="#136636" stroke="#0F0F0F" stroke-width="4"/><text x="963" y="622" text-anchor="middle" fill="#EFE9D9" font-family="JetBrains Mono,monospace" font-weight="800" font-size="18">ONE STEP</text></g>
      <g id="callout-needs" opacity="0" data-layout-allow-overlap>
        <polyline points="420,565 315,432 230,432" fill="none" stroke="#0F0F0F" stroke-width="4"/><circle cx="420" cy="565" r="7" fill="#F06CA8" stroke="#0F0F0F" stroke-width="3"/><rect x="86" y="406" width="144" height="48" rx="24" ry="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/><text x="158" y="438" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="22">BED</text>
        <polyline points="635,540 735,382 818,382" fill="none" stroke="#0F0F0F" stroke-width="4"/><circle cx="635" cy="540" r="7" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="3"/><rect x="818" y="356" width="166" height="48" rx="24" ry="24" fill="#136636" stroke="#0F0F0F" stroke-width="4"/><text x="901" y="388" text-anchor="middle" fill="#EFE9D9" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="22">SAFETY</text>
        <polyline points="655,585 748,476 818,476" fill="none" stroke="#0F0F0F" stroke-width="4"/><circle cx="655" cy="585" r="7" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/><rect x="818" y="450" width="150" height="48" rx="24" ry="24" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/><text x="893" y="482" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="22">FOOD</text>
      </g>
      <g id="bracket-easy" opacity="0" data-layout-allow-overlap><line x1="226" y1="590" x2="226" y2="672" stroke="#136636" stroke-width="4" stroke-dasharray="7,6"/><line x1="212" y1="590" x2="240" y2="590" stroke="#136636" stroke-width="4"/><line x1="212" y1="672" x2="240" y2="672" stroke="#136636" stroke-width="4"/><rect x="24" y="606" width="184" height="50" rx="25" ry="25" fill="#136636" stroke="#0F0F0F" stroke-width="4"/><text x="116" y="638" text-anchor="middle" fill="#EFE9D9" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="17">ONE EASY STEP</text></g>
      <g id="bracket-high" opacity="0" data-layout-allow-overlap><line x1="854" y1="590" x2="854" y2="1040" stroke="#B83B0B" stroke-width="4" stroke-dasharray="8,6"/><line x1="840" y1="590" x2="868" y2="590" stroke="#B83B0B" stroke-width="4"/><line x1="840" y1="1040" x2="868" y2="1040" stroke="#B83B0B" stroke-width="4"/><rect x="876" y="790" width="156" height="52" rx="26" ry="26" fill="#B83B0B" stroke="#0F0F0F" stroke-width="4"/><text x="954" y="823" text-anchor="middle" fill="#FFFFFF" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="19">TOO HIGH</text></g>
      <g id="strength-meter" opacity="0" data-layout-allow-overlap><rect x="366" y="906" width="360" height="106" rx="16" fill="#0F0F0F"/><rect x="358" y="898" width="360" height="106" rx="16" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="4"/><text x="538" y="942" text-anchor="middle" fill="#B83B0B" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="24" letter-spacing="2">STRENGTH</text><rect x="382" y="960" width="312" height="24" rx="12" ry="12" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="3"/><rect id="strength-fill" x="385" y="963" width="210" height="18" rx="9" ry="9" fill="#B83B0B"/></g>
      <g id="label-wide-open" opacity="0" data-layout-allow-overlap><rect x="424" y="454" width="232" height="52" rx="26" ry="26" fill="#0F0F0F"/><text x="540" y="489" text-anchor="middle" fill="#F5C518" font-family="JetBrains Mono,monospace" font-weight="800" font-size="24" letter-spacing="2">WIDE OPEN</text><line x1="540" y1="506" x2="540" y2="582" stroke="#0F0F0F" stroke-width="4"/><polygon points="528,572 552,572 540,590" fill="#0F0F0F"/></g>
      <g id="label-comfort-glass" opacity="0" transform="translate(540,860)" data-layout-allow-overlap><rect x="-195" y="-50" width="402" height="108" rx="18" fill="#0F0F0F"/><rect x="-203" y="-58" width="402" height="108" rx="18" fill="#F06CA8" stroke="#0F0F0F" stroke-width="5"/><text x="-2" y="8" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="40" letter-spacing="2">COMFORT TRAP</text></g>
    </svg>
  </div>
  <div class="kicker-chip" data-layout-allow-overlap data-layout-allow-occlusion>PARABLE // 01</div>
  <div id="day-badge" class="day-badge" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>${dayBadgeElements}</div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  function showPose(id, t) {
    ['#pose-leap','#pose-happy','#pose-sleep','#pose-worry','#pose-weak'].forEach((p) => tl.set(q(p), { opacity: p === id ? 1 : 0 }, t));
  }
  tl.set(q('#cam-kitchen'), { scale: 1.0, y: 0 }, 0);
  tl.set(q('#rat-rig'), { x: 118, y: 318, scaleX: 0.9, scaleY: 0.9, rotation: 0 }, 0);
  tl.set(q('#paradise-rays'), { opacity: 0, rotation: 0, svgOrigin: '540 520' }, 0);
  tl.set(q('#cat-wrap'), { x: 260, y: 0, opacity: 0 }, 0);
  showPose('#pose-happy', 0);

  tl.to(q('#rat-rig'), { scaleX: 1.16, scaleY: 0.78, duration: 0.18, ease: 'power2.in' }, 0.18);
  showPose('#pose-leap', 0.36);
  tl.to(q('#rat-rig'), { x: 295, scaleX: 0.90, scaleY: 1.12, rotation: -12, duration: 0.65, ease: 'none' }, 0.36);
  tl.to(q('#rat-rig'), { y: 185, duration: 0.32, ease: 'power2.out' }, 0.36);
  tl.to(q('#rat-rig'), { x: 427, duration: 0.68, ease: 'none' }, 1.01);
  tl.to(q('#rat-rig'), { y: 428, rotation: 6, duration: 0.68, ease: 'power2.in' }, 1.01);
  tl.to(q('#rat-rig'), { scaleX: 1.24, scaleY: 0.75, rotation: 0, duration: 0.09, ease: 'power2.out' }, 1.69);
  tl.fromTo(q('#splash-grains'), { opacity: 0, y: 12, scale: 0.7 }, { opacity: 1, y: -14, scale: 1.15, duration: 0.25, ease: 'power2.out' }, 1.69);
  tl.to(q('#splash-grains'), { opacity: 0, y: 8, duration: 0.32, ease: 'power1.in' }, 1.94);
  showPose('#pose-happy', 1.78);
  tl.to(q('#rat-rig'), { scaleX: 1.0, scaleY: 1.0, duration: 0.42, ease: 'elastic.out(1, 0.5)' }, 1.78);
  tl.to(q('#cam-kitchen'), { scale: 1.03, y: 14, duration: 18.0, ease: 'sine.inOut' }, 1.8);

  tl.to(q('#paradise-rays'), { opacity: 1, duration: 0.35 }, 3.65);
  tl.to(q('#paradise-rays'), { rotation: 54, svgOrigin: '540 520', duration: 2.3, ease: 'none' }, 3.65);
  tl.fromTo(q('#paradise-sparkles'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1.08, duration: 0.4, ease: 'back.out(1.6)' }, 3.80);
  tl.to(q('#rat-rig'), { y: 410, scaleY: 1.05, duration: 0.28, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 3.70);
  tl.to(q('#paradise-rays'), { opacity: 0, duration: 0.40 }, 5.45);
  tl.to(q('#paradise-sparkles'), { opacity: 0, duration: 0.35 }, 5.45);

  tl.fromTo(q('#thought-bubble'), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.30, ease: 'back.out(1.6)' }, 5.30);
  tl.to(q('#thought-bubble'), { opacity: 0, duration: 0.25 }, 6.75);
  tl.to(q('#cat-wrap'), { opacity: 1, x: 0, duration: 0.50, ease: 'power2.out' }, 6.75);
  tl.to(q('#cat-wrap'), { rotation: -2.5, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 7.25);
  tl.to(q('#cat-wrap'), { opacity: 0, x: 240, duration: 0.42, ease: 'power2.in' }, 8.05);

  tl.to(q('#rat-rig'), { y: 440, scaleY: 0.94, scaleX: 1.05, duration: 0.24, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 8.16);
  showPose('#pose-sleep', 9.15);
  tl.to(q('#rat-rig'), { y: 442, scaleY: 1.04, duration: 0.65, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 9.20);
  tl.fromTo(q('#sleep-zs'), { opacity: 0, y: 12 }, { opacity: 1, y: -14, duration: 0.9, ease: 'sine.out' }, 9.25);
  tl.to(q('#sleep-zs'), { opacity: 0, duration: 0.22 }, 10.30);
  showPose('#pose-happy', 10.50);
  tl.fromTo(q('#rat-rig'), { scaleY: 0.88, scaleX: 1.1 }, { scaleY: 1.0, scaleX: 1.0, y: 428, duration: 0.35, ease: 'back.out(1.6)' }, 10.50);

  tl.fromTo(q('#callout-one-step'), { opacity: 0, x: 16 }, { opacity: 1, x: 0, duration: 0.35 }, 11.60);
  tl.to(q('#callout-one-step'), { opacity: 0, duration: 0.30 }, 15.10);
  tl.fromTo(q('#callout-needs'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 16.45);
  tl.to(q('#callout-needs'), { opacity: 0, duration: 0.35 }, 18.85);

  tl.to(q('#day-badge'), { opacity: 1, duration: 0.30 }, 19.45);
  const dayTimes = ${JSON.stringify(dayValues.map((_, i) => +(19.55 + (i / (dayValues.length - 1)) * 12.15).toFixed(2)))};
  dayTimes.forEach((t, i) => {
    const nt = i < dayTimes.length - 1 ? dayTimes[i + 1] : 37.85;
    tl.set(q('#day-txt-' + i), { opacity: 1 }, t);
    tl.set(q('#day-txt-' + i), { opacity: 0 }, nt);
  });
  tl.to(q('#day-badge'), { opacity: 0, duration: 0.30 }, 37.55);

  tl.to(q('#rice-column'), { y: 255, duration: 5.5, ease: 'power1.inOut' }, 21.10);
  tl.to(q('#rat-rig'), { y: 683, duration: 5.5, ease: 'power1.inOut' }, 21.10);

  showPose('#pose-worry', 25.40);
  tl.to(q('#jar-ruler'), { opacity: 1, duration: 0.40 }, 25.40);
  tl.fromTo(q('#rat-ghost-wrap'), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1.0, duration: 0.45 }, 26.35);
  tl.fromTo(q('#bracket-easy'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 26.85);
  tl.to(q('#bracket-easy'), { opacity: 0, duration: 0.25 }, 28.45);

  tl.to(q('#rice-column'), { y: 415, duration: 2.2, ease: 'power2.inOut' }, 26.70);
  tl.to(q('#rat-rig'), { y: 843, duration: 2.2, ease: 'power2.inOut' }, 26.70);
  tl.fromTo(q('#bracket-high'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 28.70);

  tl.to(q('#rat-rig'), { scaleX: 1.16, scaleY: 0.78, duration: 0.16, ease: 'power2.in' }, 29.05);
  showPose('#pose-leap', 29.22);
  tl.to(q('#rat-rig'), { y: 640, scaleX: 0.9, scaleY: 1.12, rotation: -18, duration: 0.44, ease: 'power2.out' }, 29.22);
  tl.to(q('#rat-rig'), { x: 435, duration: 0.06, yoyo: true, repeat: 3 }, 29.66);
  tl.to(q('#rat-rig'), { y: 843, x: 427, rotation: 0, scaleX: 1.18, scaleY: 0.80, duration: 0.42, ease: 'power2.in' }, 29.85);
  showPose('#pose-worry', 30.25);
  tl.to(q('#rat-rig'), { scaleX: 1.0, scaleY: 1.0, duration: 0.35, ease: 'elastic.out(1, 0.5)' }, 30.25);

  tl.to(q('#rice-column'), { y: 640, duration: 1.3, ease: 'power2.in' }, 31.10);
  tl.to(q('#rat-rig'), { y: 1110, duration: 1.3, ease: 'power2.in' }, 31.10);
  showPose('#pose-weak', 32.35);
  tl.to(q('#rat-rig'), { x: 425, y: 1122, scaleX: 1.05, scaleY: 0.95, duration: 0.30, ease: 'power2.out' }, 32.35);
  tl.to(q('#bracket-high'), { opacity: 0, duration: 0.25 }, 32.30);
  tl.to(q('#rat-ghost-wrap'), { opacity: 0, duration: 0.35 }, 32.30);

  tl.fromTo(q('#strength-meter'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3 }, 33.45);
  tl.to(q('#strength-fill'), { width: 18, duration: 1.1, ease: 'power2.inOut' }, 33.75);
  tl.to(q('#strength-meter'), { opacity: 0, duration: 0.25 }, 35.20);

  tl.to(q('#cam-kitchen'), { scale: 0.97, y: 0, duration: 2.2, ease: 'power2.out' }, 35.30);
  tl.fromTo(q('#label-wide-open'), { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.35 }, 35.35);
  tl.fromTo(q('#label-comfort-glass'), { opacity: 0, scale: 1.18, rotation: -6 }, { opacity: 1, scale: 1, rotation: -4, duration: 0.35, ease: 'back.out(1.6)' }, 36.85);
  tl.to(root, { opacity: 0, duration: 0.30 }, 37.85);
  tl.set(root, { opacity: 0 }, 38.2);
  window.__timelines["scene-01-jar"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "scene-01-jar.html"), scene01Html, "utf8");

// ============================================================================
// SUB-COMP 2: scene-02-comfort.html (37.8s -> 47.7s, dur = 9.9s @ 60fps)
// ============================================================================
const scene02ComfortHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Scene 02 — Creative Mode Comfort Zone & Office (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; color:#0F0F0F; font-family:'Be Vietnam Pro',sans-serif; }
  ${CM_SHARED_CSS}
  .act-layer { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:#EFE9D9; }
  .act-layer.alt { background:#E4DCC4; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  .kicker-chip { position:absolute; top:180px; left:96px; padding:10px 20px; border-radius:12px; background:#0F0F0F; color:#EFE9D9; font-family:'JetBrains Mono',monospace; font-weight:800; font-size:22px; letter-spacing:0.12em; z-index:16; }
  #sofa-prop { position:absolute; left:170px; top:880px; width:690px; height:398px; object-fit:contain; display:block; z-index:4; pointer-events:none; }
  #office-prop { position:absolute; left:195px; top:765px; width:650px; height:520px; object-fit:contain; display:block; z-index:4; pointer-events:none; }
</style>
<div id="root" data-composition-id="scene-02-comfort" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="9.9" data-layout-allow-overflow>
  <!-- Living Room Sofa & Acrylic Box -->
  <div id="act-living" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid" data-layout-allow-overlap></div>
    ${CM_CORNERS_HTML}
    <div class="kicker-chip" data-layout-allow-overlap data-layout-allow-occlusion>PARABLE // 02</div>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:3;">
      <rect x="142" y="797" width="780" height="488" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
      <rect x="130" y="785" width="780" height="488" rx="24" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="5"/>
      <line x1="520" y1="450" x2="290" y2="515" stroke="#0F0F0F" stroke-width="4"/><line x1="520" y1="450" x2="750" y2="515" stroke="#0F0F0F" stroke-width="4"/><circle cx="520" cy="450" r="9" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
      <rect x="234" y="523" width="588" height="86" rx="16" fill="#0F0F0F"/>
      <rect x="226" y="515" width="588" height="86" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
      <text x="520" y="572" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="38" letter-spacing="3">COMFORT ZONE</text>
      <g id="popcorn-prop" data-layout-allow-overlap><polygon points="468,1010 524,1010 514,1086 478,1086" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3.5"/><line x1="487" y1="1012" x2="489" y2="1084" stroke="#E85A1F" stroke-width="7"/><line x1="505" y1="1012" x2="503" y2="1084" stroke="#E85A1F" stroke-width="7"/><circle cx="484" cy="1002" r="10" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"/><circle cx="504" cy="998" r="11" fill="#FFFDF7" stroke="#0F0F0F" stroke-width="3"/></g>
    </svg>
    <img id="sofa-prop" src="../assets/cm_illos/cm_sofa_prop.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion/>
    ${buildCmHumanSvg("liv")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:11;">
      <g id="phone-pings" opacity="0">
        <circle cx="525" cy="836" r="24" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/><path d="M525,846 C525,846 513,837 513,830 C513,826 516,823 520,823 C522,823 525,825 525,827 C525,825 528,823 530,823 C534,823 537,826 537,830 C537,837 525,846 525,846 Z" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="2.5"/>
        <circle cx="570" cy="778" r="22" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/><rect x="559" y="769" width="22" height="15" rx="4" fill="#0F0F0F"/><polygon points="565,784 562,791 572,784" fill="#0F0F0F"/>
        <circle cx="496" cy="730" r="18" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="3.5"/><path d="M490,730 L495,735 L504,724" fill="none" stroke="#EFE9D9" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <rect x="130" y="785" width="780" height="488" rx="24" fill="none" stroke="#0F0F0F" stroke-width="6"/>
      <line x1="154" y1="812" x2="154" y2="1244" stroke="#E4DCC4" stroke-width="6" stroke-linecap="round" opacity="0.85"/>
      <g id="cobwebs" stroke="#0F0F0F" stroke-width="3" fill="none" stroke-dasharray="320" stroke-dashoffset="320" opacity="0.85">
        <path d="M136,804 L276,804 M136,804 L250,874 M136,804 L200,926 M136,804 L136,954"/><path d="M184,804 Q174,842 136,852 M232,804 Q214,870 136,902"/>
        <path d="M904,804 L764,804 M904,804 L790,874 M904,804 L840,926 M904,804 L904,954"/><path d="M856,804 Q866,842 904,852 M808,804 Q826,870 904,902"/>
      </g>
    </svg>
  </div>
  <!-- Office Cut ("A job with no growth") -->
  <div id="act-office" class="act-layer alt" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid" data-layout-allow-overlap></div>
    ${CM_CORNERS_HTML}
    <div class="kicker-chip" data-layout-allow-overlap data-layout-allow-occlusion>WORK // FLATLINE</div>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:3;">
      <rect x="142" y="762" width="780" height="523" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
      <rect x="130" y="750" width="780" height="523" rx="24" fill="#FAF6EC" stroke="#0F0F0F" stroke-width="5"/>
      <rect x="526" y="646" width="356" height="66" rx="33" ry="33" fill="#0F0F0F"/><rect x="520" y="640" width="356" height="66" rx="33" ry="33" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4.5"/><text x="698" y="683" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="28" letter-spacing="2">NO GROWTH</text>
    </svg>
    <img id="office-prop" src="../assets/cm_illos/cm_office_prop.png" alt="" data-layout-allow-overlap data-layout-allow-occlusion/>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:6;">
      <path id="flatline-wave" d="M528,892 L552,882 L578,900 L604,884 L630,898 L658,888" fill="none" stroke="#E85A1F" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="300" stroke-dashoffset="300"/>
    </svg>
    ${buildCmHumanSvg("off")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:11;">
      <rect x="130" y="750" width="780" height="523" rx="24" fill="none" stroke="#0F0F0F" stroke-width="6"/>
    </svg>
  </div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
${RIG_JS_HELPERS}
  initRig('liv', 395, 1110, 1.15);
  initRig('off', 390, 1085, 1.10);

  tl.set(bSel('liv', 'thigh-l'), { rotation: -82 }, 0); tl.set(bSel('liv', 'shin-l'), { rotation: 82 }, 0);
  tl.set(bSel('liv', 'thigh-r'), { rotation: -88 }, 0); tl.set(bSel('liv', 'shin-r'), { rotation: 88 }, 0);
  tl.set(bSel('liv', 'uarm-l'), { rotation: 15 }, 0); tl.set(bSel('liv', 'farm-l'), { rotation: -45 }, 0);
  tl.set(bSel('liv', 'uarm-r'), { rotation: -20 }, 0); tl.set(bSel('liv', 'farm-r'), { rotation: -78 }, 0);

  tl.to(q('#act-living'), { opacity: 1, duration: 0.35 }, 0.15);
  tl.to(bSel('liv', 'uarm-r'), { rotation: -58, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.50);
  tl.to(bSel('liv', 'farm-r'), { rotation: -88, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.50);
  tl.to(bSel('liv', 'head'), { rotation: -6, duration: 0.35, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 0.50);

  tl.set(bSel('off', 'torso'), { rotation: 14 }, 2.30); tl.set(bSel('off', 'head'), { rotation: 12 }, 2.30);
  tl.set(bSel('off', 'thigh-l'), { rotation: -84 }, 2.30); tl.set(bSel('off', 'shin-l'), { rotation: 84 }, 2.30);
  tl.set(bSel('off', 'thigh-r'), { rotation: -88 }, 2.30); tl.set(bSel('off', 'shin-r'), { rotation: 88 }, 2.30);
  tl.set(bSel('off', 'uarm-l'), { rotation: -52 }, 2.30); tl.set(bSel('off', 'farm-l'), { rotation: -48 }, 2.30);
  tl.set(bSel('off', 'uarm-r'), { rotation: -45 }, 2.30); tl.set(bSel('off', 'farm-r'), { rotation: -55 }, 2.30);

  tl.to(q('#act-living'), { opacity: 0, duration: 0.18 }, 2.35);
  tl.to(q('#act-office'), { opacity: 1, duration: 0.18 }, 2.40);
  tl.to(q('#flatline-wave'), { strokeDashoffset: 0, duration: 1.25, ease: 'none' }, 2.45);
  tl.to(bSel('off', 'farm-l'), { rotation: -36, duration: 0.10, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 2.45);
  tl.to(bSel('off', 'farm-r'), { rotation: -66, duration: 0.10, yoyo: true, repeat: 11, ease: 'sine.inOut' }, 2.50);
  tl.to(q('#act-office'), { opacity: 0, duration: 0.18 }, 3.85);
  tl.to(q('#act-living'), { opacity: 1, duration: 0.18 }, 3.90);

  tl.set(q('#popcorn-prop'), { opacity: 0 }, 3.88);
  tl.set(q('#liv-phone-prop'), { opacity: 1 }, 3.88);
  tl.set(bSel('liv', 'torso'), { rotation: 10 }, 3.88);
  tl.set(bSel('liv', 'head'), { rotation: 15 }, 3.88);
  tl.set(bSel('liv', 'uarm-r'), { rotation: -35 }, 3.88);
  tl.set(bSel('liv', 'farm-r'), { rotation: -86 }, 3.88);
  tl.to(bSel('liv', 'farm-r'), { rotation: -96, duration: 0.35, yoyo: true, repeat: 9, ease: 'sine.inOut' }, 4.00);
  tl.set(q('#liv-eyes-open'), { opacity: 0 }, 5.10); tl.set(q('#liv-eyes-blink'), { opacity: 1 }, 5.10);
  tl.set(q('#liv-eyes-open'), { opacity: 1 }, 5.24); tl.set(q('#liv-eyes-blink'), { opacity: 0 }, 5.24);
  tl.fromTo(q('#phone-pings'), { opacity: 0, y: 12 }, { opacity: 1, y: -14, duration: 0.55, yoyo: true, repeat: 5, ease: 'sine.inOut' }, 4.00);
  tl.to(q('#cobwebs'), { strokeDashoffset: 0, duration: 2.6, ease: 'power2.out' }, 5.40);
  tl.to(root, { opacity: 0, duration: 0.20 }, 9.65);
  tl.set(root, { opacity: 0 }, 9.9);
  window.__timelines["scene-02-comfort"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "scene-02-comfort.html"), scene02ComfortHtml, "utf8");

// ============================================================================
// SUB-COMP 3: scene-03-montage.html (47.5s -> 51.35s, dur = 3.85s @ 60fps)
// ============================================================================
const scene03MontageHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Scene 03 — Creative Mode +1% Montage (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; color:#0F0F0F; font-family:'Be Vietnam Pro',sans-serif; }
  ${CM_SHARED_CSS}
  .act-layer { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:#EFE9D9; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  .montage-hud { position:absolute; top:215px; left:120px; width:840px; display:flex; flex-direction:column; align-items:center; gap:18px; z-index:16; }
  .plus-one-box { padding:10px 44px; border-radius:20px; background:#F5C518; border:5px solid #0F0F0F; box-shadow:10px 10px 0 #E85A1F, 10px 10px 0 4px #0F0F0F; }
  .plus-one { font-family:'Be Vietnam Pro',sans-serif; font-weight:900; font-size:94px; line-height:1.05; color:#0F0F0F; letter-spacing:-0.02em; }
  .montage-pill-wrap { position:relative; width:500px; height:60px; display:flex; align-items:center; justify-content:center; }
  .montage-pill { position:absolute; padding:10px 28px; border-radius:999px; background:#0F0F0F; border:4px solid #0F0F0F; color:#EFE9D9; font-family:'JetBrains Mono',monospace; font-weight:800; font-size:22px; letter-spacing:0.08em; white-space:nowrap; }
</style>
<div id="root" data-composition-id="scene-03-montage" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="3.85" data-layout-allow-overflow>
  <!-- Beat 1: Training -->
  <div id="m-gym" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid" data-layout-allow-overlap></div>
    ${CM_CORNERS_HTML}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:2;">
      <rect x="130" y="1215" width="820" height="70" rx="16" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
    </svg>
    ${buildCmHumanSvg("gym")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:11;">
      <g id="lifter-bar"><line x1="230" y1="772" x2="850" y2="772" stroke="#0F0F0F" stroke-width="14" stroke-linecap="round"/><rect x="242" y="706" width="44" height="132" rx="10" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/><rect x="294" y="724" width="32" height="96" rx="8" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/><rect x="794" y="706" width="44" height="132" rx="10" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/><rect x="754" y="724" width="32" height="96" rx="8" fill="#F5C518" stroke="#0F0F0F" stroke-width="4.5"/></g>
    </svg>
  </div>
  <!-- Beat 2: Building My Business -->
  <div id="m-biz" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid" data-layout-allow-overlap></div>
    ${CM_CORNERS_HTML}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:2;">
      <rect x="120" y="1215" width="840" height="70" rx="16" fill="#E4DCC4" stroke="#0F0F0F" stroke-width="5"/>
      <rect x="357" y="547" width="600" height="420" rx="20" fill="#0F0F0F"/>
      <rect x="345" y="535" width="600" height="420" rx="20" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="5"/><text x="645" y="598" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="34">MY BUSINESS</text>
      <rect x="382" y="636" width="138" height="58" rx="12" fill="#F5C518" stroke="#0F0F0F" stroke-width="4"/><text x="451" y="674" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="22">PLAN</text>
      <rect x="382" y="714" width="138" height="58" rx="12" fill="#F06CA8" stroke="#0F0F0F" stroke-width="4"/><text x="451" y="752" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="22">BUILD</text>
      <path id="biz-chart-line" d="M545,890 L635,862 L715,838 L805,772 L910,660" fill="none" stroke="#136636" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="600" stroke-dashoffset="600"/>
    </svg>
    ${buildCmHumanSvg("biz")}
  </div>
  <!-- Beat 3: Morning Run (Geometric Sunrise Landscape) -->
  <div id="m-run" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid" data-layout-allow-overlap></div>
    ${CM_CORNERS_HTML}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:2;">
      <defs><clipPath id="cmRunRoadClip"><rect x="110" y="660" width="860" height="625" rx="24"/></clipPath></defs>
      <rect x="110" y="660" width="860" height="625" rx="24" fill="#FAF6EC" stroke="#0F0F0F" stroke-width="5"/>
      <g clip-path="url(#cmRunRoadClip)">
        <line x1="780" y1="860" x2="780" y2="795" stroke="#E85A1F" stroke-width="6" stroke-linecap="round"/>
        <line x1="710" y1="885" x2="665" y2="840" stroke="#E85A1F" stroke-width="6" stroke-linecap="round"/>
        <line x1="850" y1="885" x2="895" y2="840" stroke="#E85A1F" stroke-width="6" stroke-linecap="round"/>
        <path d="M680,1040 A100,100 0 0,1 880,1040 Z" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/>
        <path d="M110,1040 Q290,985 470,1035 T820,1025 L970,1040 L970,1135 L110,1135 Z" fill="#1F8A4C" stroke="#0F0F0F" stroke-width="5"/>
        <rect x="110" y="1135" width="860" height="150" rx="12" fill="#0F0F0F"/>
        <g id="run-road-lines" stroke="#F5C518" stroke-width="7" stroke-dasharray="64,54"><line x1="130" y1="1210" x2="1280" y2="1210"/></g>
      </g>
      <rect x="110" y="660" width="860" height="625" rx="24" fill="none" stroke="#0F0F0F" stroke-width="5"/>
    </svg>
    ${buildCmHumanSvg("run")}
  </div>
  <div class="montage-hud" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="plus-one-box" data-layout-allow-overlap data-layout-allow-occlusion><div class="plus-one" data-layout-allow-overlap data-layout-allow-occlusion>+1%</div></div>
    <div class="montage-pill-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
      <div id="pill-gym" class="montage-pill" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>01 // TRAINING</div>
      <div id="pill-biz" class="montage-pill" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>02 // MY BUSINESS</div>
      <div id="pill-run" class="montage-pill" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>03 // MORNING RUN</div>
    </div>
  </div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
${RIG_JS_HELPERS}
  initRig('gym', 540, 1020, 1.20);
  initRig('biz', 255, 1020, 1.20);
  initRig('run', 485, 1055, 1.20);

  // Beat 1: 0.0 -> 1.22s
  tl.set(q('#m-gym'), { opacity: 1 }, 0); tl.set(q('#pill-gym'), { opacity: 1 }, 0);
  tl.set(bSel('gym', 'uarm-l'), { rotation: 135 }, 0); tl.set(bSel('gym', 'farm-l'), { rotation: 35 }, 0);
  tl.set(bSel('gym', 'uarm-r'), { rotation: -135 }, 0); tl.set(bSel('gym', 'farm-r'), { rotation: -35 }, 0);
  tl.set(bSel('gym', 'thigh-l'), { rotation: 16 }, 0); tl.set(bSel('gym', 'shin-l'), { rotation: -6 }, 0);
  tl.set(bSel('gym', 'thigh-r'), { rotation: -16 }, 0); tl.set(bSel('gym', 'shin-r'), { rotation: 6 }, 0);
  tl.set(q('#gym-eyes-open'), { opacity: 0 }, 0); tl.set(q('#gym-eyes-focus'), { opacity: 1 }, 0);
  tl.set(q('#gym-mouth-flat'), { opacity: 0 }, 0); tl.set(q('#gym-mouth-smile'), { opacity: 1 }, 0);
  movePelvis('gym', { y: 1052, duration: 0.20, ease: 'power2.in' }, 0.05);
  tl.to(q('#lifter-bar'), { y: 34, duration: 0.20, ease: 'power2.in' }, 0.05);
  movePelvis('gym', { y: 1008, duration: 0.38, ease: 'back.out(1.6)' }, 0.25);
  tl.to(q('#lifter-bar'), { y: -12, duration: 0.38, ease: 'back.out(1.6)' }, 0.25);
  tl.set(q('#m-gym'), { opacity: 0 }, 1.22); tl.set(q('#pill-gym'), { opacity: 0 }, 1.22);

  // Beat 2: 1.22 -> 2.45s
  tl.set(q('#m-biz'), { opacity: 1 }, 1.22); tl.set(q('#pill-biz'), { opacity: 1 }, 1.22);
  tl.set(bSel('biz', 'uarm-l'), { rotation: 18 }, 1.22); tl.set(bSel('biz', 'farm-l'), { rotation: -26 }, 1.22);
  tl.set(bSel('biz', 'uarm-r'), { rotation: -95 }, 1.22); tl.set(bSel('biz', 'farm-r'), { rotation: -18 }, 1.22);
  tl.set(bSel('biz', 'thigh-l'), { rotation: 12 }, 1.22); tl.set(bSel('biz', 'thigh-r'), { rotation: -14 }, 1.22);
  tl.set(q('#biz-mouth-flat'), { opacity: 0 }, 1.22); tl.set(q('#biz-mouth-smile'), { opacity: 1 }, 1.22);
  tl.to(q('#biz-chart-line'), { strokeDashoffset: 0, duration: 0.88, ease: 'power2.out' }, 1.30);
  tl.to(bSel('biz', 'uarm-r'), { rotation: -135, duration: 0.88, ease: 'power2.out' }, 1.30);
  tl.set(q('#m-biz'), { opacity: 0 }, 2.45); tl.set(q('#pill-biz'), { opacity: 0 }, 2.45);

  // Beat 3: 2.45 -> 3.85s
  tl.set(q('#m-run'), { opacity: 1 }, 2.45); tl.set(q('#pill-run'), { opacity: 1 }, 2.45);
  tl.set(bSel('run', 'torso'), { rotation: 13 }, 2.45); tl.set(bSel('run', 'head'), { rotation: -7 }, 2.45);
  tl.set(q('#run-eyes-open'), { opacity: 0 }, 2.45); tl.set(q('#run-eyes-focus'), { opacity: 1 }, 2.45);
  tl.set(q('#run-mouth-flat'), { opacity: 0 }, 2.45); tl.set(q('#run-mouth-smile'), { opacity: 1 }, 2.45);
  tl.set(bSel('run', 'thigh-r'), { rotation: -46 }, 2.45); tl.set(bSel('run', 'shin-r'), { rotation: 32 }, 2.45);
  tl.set(bSel('run', 'thigh-l'), { rotation: 42 }, 2.45); tl.set(bSel('run', 'shin-l'), { rotation: 66 }, 2.45);
  tl.set(bSel('run', 'uarm-r'), { rotation: 42 }, 2.45); tl.set(bSel('run', 'farm-r'), { rotation: -84 }, 2.45);
  tl.set(bSel('run', 'uarm-l'), { rotation: -48 }, 2.45); tl.set(bSel('run', 'farm-l'), { rotation: -78 }, 2.45);
  tl.to(bSel('run', 'thigh-r'), { rotation: 42, duration: 0.22, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 2.48);
  tl.to(bSel('run', 'thigh-l'), { rotation: -46, duration: 0.22, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 2.48);
  tl.to(bSel('run', 'shin-r'), { rotation: 66, duration: 0.22, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 2.48);
  tl.to(bSel('run', 'shin-l'), { rotation: 32, duration: 0.22, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 2.48);
  tl.to(bSel('run', 'uarm-r'), { rotation: -48, duration: 0.22, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 2.48);
  tl.to(bSel('run', 'uarm-l'), { rotation: 42, duration: 0.22, yoyo: true, repeat: 4, ease: 'sine.inOut' }, 2.48);
  movePelvis('run', { y: 1038, duration: 0.11, yoyo: true, repeat: 9, ease: 'sine.inOut' }, 2.48);
  tl.to(q('#run-road-lines'), { x: -240, duration: 1.25, ease: 'none' }, 2.45);
  tl.to(root, { opacity: 0, duration: 0.20 }, 3.65);
  tl.set(root, { opacity: 0 }, 3.85);
  window.__timelines["scene-03-montage"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "scene-03-montage.html"), scene03MontageHtml, "utf8");

// ============================================================================
// SUB-COMP 4: scene-04-climb-cta.html (51.15s -> 61.0s, dur = 9.85s @ 60fps)
// ============================================================================
const scene04ClimbHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Scene 04 — Creative Mode Climb Out & Green Closing Plate (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; color:#0F0F0F; font-family:'Be Vietnam Pro',sans-serif; }
  ${CM_SHARED_CSS}
  .act-layer { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:#EFE9D9; }
  .act-layer.outro { background:#136636; color:#EFE9D9; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  .kicker-chip { position:absolute; top:180px; left:96px; padding:10px 20px; border-radius:12px; background:#0F0F0F; color:#EFE9D9; font-family:'JetBrains Mono',monospace; font-weight:800; font-size:22px; letter-spacing:0.12em; z-index:16; }
  .kicker-chip.outro-k { background:#F5C518; color:#0F0F0F; border:4px solid #0F0F0F; box-shadow:6px 6px 0 #0F0F0F; top:485px; left:96px; transform:rotate(-3deg); }
  .end-card-wrap { position:absolute; top:590px; left:90px; width:820px; background:#EFE9D9; border:6px solid #0F0F0F; box-shadow:12px 12px 0 #E85A1F, 12px 12px 0 4px #0F0F0F; border-radius:24px; padding:40px 44px; display:flex; align-items:center; gap:32px; z-index:16; }
  .end-avatar { width:132px; height:132px; border-radius:999px; background:#F5C518; border:5px solid #0F0F0F; display:flex; flex-direction:column; align-items:center; justify-content:center; flex-shrink:0; }
  .end-avatar-txt { font-family:'Be Vietnam Pro',sans-serif; font-weight:900; font-size:34px; color:#0F0F0F; line-height:1.05; }
  .end-meta { display:flex; flex-direction:column; align-items:flex-start; gap:18px; flex:1; }
  .end-channel { font-family:'Be Vietnam Pro',sans-serif; font-weight:900; font-size:34px; color:#0F0F0F; line-height:1.15; letter-spacing:-0.01em; }
  .follow-btn { position:relative; width:310px; height:68px; border-radius:999px; background:#F5C518; border:4px solid #0F0F0F; box-shadow:6px 6px 0 #0F0F0F; display:flex; align-items:center; justify-content:center; }
  .follow-btn-done { position:absolute; inset:0; border-radius:999px; background:#0F0F0F; display:flex; align-items:center; justify-content:center; gap:10px; color:#EFE9D9; font-family:'Be Vietnam Pro',sans-serif; font-weight:900; font-size:25px; }
  .follow-label { color:#0F0F0F; font-family:'Be Vietnam Pro',sans-serif; font-weight:900; font-size:26px; }
</style>
<div id="root" data-composition-id="scene-04-climb-cta" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="9.85" data-layout-allow-overflow>
  <!-- Climb Out Victory -->
  <div id="act-climb" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid" data-layout-allow-overlap></div>
    ${CM_CORNERS_HTML}
    <div class="kicker-chip" data-layout-allow-overlap data-layout-allow-occlusion>ACTION // BREAKOUT</div>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:2;">
      <g id="climb-sunburst" opacity="0" data-layout-allow-overflow><g opacity="0.88">${cmSunburstPolygons(815, 1060, 880, 14)}</g></g>
      <rect x="122" y="797" width="550" height="488" rx="24" fill="#E85A1F" stroke="#0F0F0F" stroke-width="5"/>
      <rect x="110" y="785" width="550" height="488" rx="24" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="5"/>
      <line x1="385" y1="450" x2="185" y2="515" stroke="#0F0F0F" stroke-width="4"/><line x1="385" y1="450" x2="585" y2="515" stroke="#0F0F0F" stroke-width="4"/><circle cx="385" cy="450" r="9" fill="#E85A1F" stroke="#0F0F0F" stroke-width="4"/>
      <rect x="132" y="523" width="522" height="84" rx="16" fill="#0F0F0F"/>
      <rect x="124" y="515" width="522" height="84" rx="16" fill="#F5C518" stroke="#0F0F0F" stroke-width="5"/><text x="385" y="570" text-anchor="middle" fill="#0F0F0F" font-family="Be Vietnam Pro,sans-serif" font-weight="900" font-size="36" letter-spacing="2">COMFORT ZONE</text>
    </svg>
    ${buildCmHumanSvg("clm")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" style="z-index:11;">
      <g id="victory-sparkles" opacity="0" fill="#F5C518" stroke="#0F0F0F" stroke-width="3"><polygon points="698,865 707,887 729,896 707,905 698,927 689,905 667,896 689,887"/><polygon points="932,860 939,878 957,885 939,892 932,910 925,892 907,885 925,878"/></g>
    </svg>
  </div>
  <!-- Closing Plate (#136636 Signature Green Verdict & Follow CTA) -->
  <div id="act-endcard" class="act-layer outro" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="cm-grid-dark" data-layout-allow-overlap></div>
    <div class="cm-corner tl cream" data-layout-allow-overlap></div>
    <div class="cm-corner tr cream" data-layout-allow-overlap></div>
    <div class="cm-corner bl cream" data-layout-allow-overlap></div>
    <div class="cm-corner br cream" data-layout-allow-overlap></div>
    <div class="kicker-chip outro-k" data-layout-allow-overlap data-layout-allow-occlusion>YOUR MOVE // 01%</div>
    <div id="end-card-box" class="end-card-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="end-avatar" data-layout-allow-overlap data-layout-allow-occlusion><svg width="46" height="32" viewBox="0 0 46 32"><path d="M4,28 L8,8 L18,18 L23,4 L28,18 L38,8 L42,28 Z" fill="#0F0F0F"/></svg><div class="end-avatar-txt" data-layout-allow-overlap data-layout-allow-occlusion>+1%</div></div>
      <div class="end-meta" data-layout-allow-overlap data-layout-allow-occlusion>
        <div class="end-channel" data-layout-allow-overlap data-layout-allow-occlusion>CREATIVE PARABLES</div>
        <div id="follow-btn" class="follow-btn" data-layout-allow-overlap data-layout-allow-occlusion>
          <span id="follow-txt-pre" class="follow-label" data-layout-allow-overlap data-layout-allow-occlusion>+ FOLLOW</span>
          <div id="follow-done" class="follow-btn-done" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion><span>FOLLOWING</span><svg width="26" height="26" viewBox="0 0 26 26"><path id="follow-check" d="M5,13 L11,19 L21,7" fill="none" stroke="#F5C518" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="30" stroke-dashoffset="30"/></svg></div>
        </div>
      </div>
    </div>
    <svg id="cta-cursor" width="60" height="60" viewBox="0 0 60 60" style="position:absolute;left:720px;top:900px;opacity:0;z-index:20;" data-layout-allow-overlap><path d="M12,6 L12,46 L22,36 L30,52 L37,48 L29,32 L44,32 Z" fill="#FFFFFF" stroke="#0F0F0F" stroke-width="3.5" stroke-linejoin="round"/></svg>
  </div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
${RIG_JS_HELPERS}
  initRig('clm', 405, 1110, 1.18);
  tl.set(bSel('clm', 'uarm-l'), { rotation: 125 }, 0); tl.set(bSel('clm', 'farm-l'), { rotation: 22 }, 0);
  tl.set(bSel('clm', 'uarm-r'), { rotation: -125 }, 0); tl.set(bSel('clm', 'farm-r'), { rotation: -22 }, 0);
  tl.set(bSel('clm', 'thigh-l'), { rotation: 10 }, 0); tl.set(bSel('clm', 'thigh-r'), { rotation: -10 }, 0);
  tl.set(q('#clm-mouth-flat'), { opacity: 0 }, 0); tl.set(q('#clm-mouth-smile'), { opacity: 1 }, 0);
  tl.set(q('#climb-sunburst'), { opacity: 0, rotation: 0, svgOrigin: '815 1060' }, 0);

  tl.to(q('#act-climb'), { opacity: 1, duration: 0.22 }, 0.10);
  movePelvis('clm', { x: 660, y: 895, duration: 0.48, ease: 'power2.out' }, 0.28);
  tl.to(bSel('clm', 'thigh-r'), { rotation: -50, duration: 0.48, ease: 'power2.out' }, 0.28);
  tl.to(bSel('clm', 'shin-r'), { rotation: 72, duration: 0.48, ease: 'power2.out' }, 0.28);
  movePelvis('clm', { x: 815, y: 1115, duration: 0.46, ease: 'power2.in' }, 0.76);
  tl.to(bSel('clm', 'thigh-r'), { rotation: -12, duration: 0.46, ease: 'power2.in' }, 0.76);
  tl.to(bSel('clm', 'shin-r'), { rotation: 0, duration: 0.46, ease: 'power2.in' }, 0.76);
  tl.to(bSel('clm', 'thigh-l'), { rotation: 12, duration: 0.46, ease: 'power2.in' }, 0.76);
  movePelvis('clm', { y: 1138, duration: 0.10, ease: 'power2.out' }, 1.22);
  movePelvis('clm', { y: 1110, duration: 0.35, ease: 'elastic.out(1, 0.5)' }, 1.32);
  tl.to(bSel('clm', 'uarm-l'), { rotation: 146, duration: 0.35, ease: 'back.out(1.6)' }, 1.26);
  tl.to(bSel('clm', 'uarm-r'), { rotation: -146, duration: 0.35, ease: 'back.out(1.6)' }, 1.26);
  tl.to(bSel('clm', 'farm-l'), { rotation: 12, duration: 0.35 }, 1.26); tl.to(bSel('clm', 'farm-r'), { rotation: -12, duration: 0.35 }, 1.26);
  tl.to(q('#climb-sunburst'), { opacity: 1, duration: 0.40 }, 1.30);
  tl.to(q('#climb-sunburst'), { rotation: 64, svgOrigin: '815 1060', duration: 4.1, ease: 'none' }, 1.30);
  tl.fromTo(q('#victory-sparkles'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.1, duration: 0.45, ease: 'back.out(1.6)' }, 1.45);
  tl.to(q('#act-climb'), { opacity: 0, duration: 0.35 }, 5.20);

  tl.to(q('#act-endcard'), { opacity: 1, duration: 0.35 }, 5.35);
  tl.fromTo(q('#end-card-box'), { y: 26, scale: 0.96 }, { y: 0, scale: 1, duration: 0.45, ease: 'power2.out' }, 5.45);
  tl.to(q('#cta-cursor'), { opacity: 1, duration: 0.20 }, 6.45);
  tl.to(q('#cta-cursor'), { x: -200, y: -155, duration: 0.65, ease: 'power2.inOut' }, 6.65);
  tl.to(q('#follow-btn'), { scale: 0.93, duration: 0.10, yoyo: true, repeat: 1 }, 7.40);
  tl.set(q('#follow-txt-pre'), { opacity: 0 }, 7.50);
  tl.to(q('#follow-done'), { opacity: 1, duration: 0.22 }, 7.50);
  tl.to(q('#follow-check'), { strokeDashoffset: 0, duration: 0.28, ease: 'power2.out' }, 7.57);
  tl.set(root, { opacity: 1 }, 9.85);
  window.__timelines["scene-04-climb-cta"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "scene-04-climb-cta.html"), scene04ClimbHtml, "utf8");

// ============================================================================
// SUB-COMP 5: captions.html — TikTok Safe Zone Neo-Brutalist Ink Caption Card
// ============================================================================
const PHRASES = [
  { s: 0.00, e: 2.35, words: [["A",0.00],["rat",0.14,1],["fell",0.38],["into",0.66],["a",0.90],["jar",1.06,1],["full",1.28],["of",1.74],["rice.",1.90]] },
  { s: 2.75, e: 4.90, words: [["And",2.86],["for",2.90],["him,",3.04],["it",3.70],["was",3.88],["paradise.",4.00,1]] },
  { s: 5.20, e: 6.60, words: [["No",5.28],["more",5.38],["searching",5.58],["for",5.78],["food,",6.06,1]] },
  { s: 6.75, e: 7.90, words: [["no",6.84],["more",6.98],["danger.",7.16,1]] },
  { s: 8.10, e: 9.65, words: [["He",8.16],["just",8.22],["ate,",8.42,1],["slept,",9.02,1]] },
  { s: 9.72, e: 11.15, words: [["and",9.78],["did",9.82],["it",10.00],["again",10.12,1],["the",10.32],["next",10.46],["day.",10.62]] },
  { s: 11.40, e: 13.15, words: [["The",11.46],["top",11.50,1],["of",11.72],["the",11.84],["jar",11.94],["was",12.14],["right",12.34],["there.",12.64]] },
  { s: 13.35, e: 14.95, words: [["He",13.40],["could",13.50],["have",13.62],["climbed",13.70,1],["out",13.88,1],["anytime.",14.12]] },
  { s: 15.25, e: 16.25, words: [["But",15.36],["why",15.42,1],["would",15.62],["he?",15.84]] },
  { s: 16.38, e: 18.70, words: [["Everything",16.42,1],["he",16.66],["needed",16.96],["was",17.26],["right",17.46],["under",17.78],["his",18.04],["feet.",18.22]] },
  { s: 18.95, e: 20.65, words: [["But",19.00],["here's",19.12],["what",19.48],["he",19.58],["didn't",19.68],["notice.",20.00,1]] },
  { s: 21.00, e: 23.35, words: [["Every",21.06],["day",21.16],["he",21.44],["ate,",21.62],["the",22.34],["rice",22.38,1],["got",22.56],["lower.",22.80]] },
  { s: 23.65, e: 26.05, words: [["And",23.74],["every",23.74],["day,",24.06],["he",24.72],["sank",24.88,1],["a",25.04],["little",25.24],["deeper.",25.48,1]] },
  { s: 26.35, e: 28.70, words: [["Getting",26.40],["out",26.50,1],["went",26.78],["from",26.96],["one",27.16],["easy",27.44,1],["step",27.62,1],["to",28.00],["a",28.42],["jump.",28.56]] },
  { s: 28.72, e: 31.30, words: [["Then",28.76],["to",29.46],["a",29.96],["jump",30.08,1],["he",30.26],["couldn't",30.46],["make.",30.80]] },
  { s: 31.55, e: 33.55, words: [["One",31.62],["day,",31.80],["the",32.42],["rice",32.60,1],["was",32.76],["gone.",32.96]] },
  { s: 33.82, e: 35.05, words: [["And",33.88],["so",33.92],["was",34.12],["his",34.28],["strength.",34.40,2]] },
  { s: 35.32, e: 36.75, words: [["The",35.40],["jar",35.44],["never",35.64,1],["trapped",35.86],["him.",36.22]] },
  { s: 36.90, e: 38.05, words: [["His",37.00],["comfort",37.06,1],["did.",37.46]] },
  { s: 38.20, e: 40.10, words: [["For",38.26],["us,",38.50,1],["the",39.00],["jar",39.16],["looks",39.34],["different.",39.54]] },
  { s: 40.30, e: 41.55, words: [["A",40.34],["job",40.44],["with",40.64],["no",40.86,2],["growth.",41.04,2]] },
  { s: 41.80, e: 43.25, words: [["A",41.86],["phone",41.90,1],["you",42.14],["can't",42.38],["put",42.62],["down.",42.74]] },
  { s: 43.42, e: 45.65, words: [["Your",43.48],["comfort",43.60,1],["zone",43.86,1],["is",44.14],["a",44.38],["nice",44.48],["place",44.70],["to",45.02],["rest.",45.18]] },
  { s: 45.85, e: 47.45, words: [["It's",45.92],["a",46.04],["terrible",46.06,2],["place",46.44],["to",46.84],["stay.",47.02]] },
  { s: 47.68, e: 50.85, words: [["Do",47.72],["something",47.90],["that",48.24],["will",48.54],["put",48.68],["you",48.88],["1%",49.06,1],["better",49.80,1],["than",50.08],["yesterday.",50.34]] },
  { s: 51.30, e: 55.60, words: [["Climb",51.38,1],["out",51.66,1],["while",51.80],["the",52.22],["jump",52.36],["is",52.54],["still",52.76],["small.",53.02]] },
  { s: 56.85, e: 60.80, words: [["Follow",56.98,1],["for",57.46],["more",57.76],["stories",58.02],["that",58.54],["make",58.78],["you",59.02],["climb",59.26,1],["out.",59.54,1]] },
];

const capLinesHtml = PHRASES.map((p, pi) => {
  const spans = p.words.map((w, wi) => {
    const cls = w[2] === 1 ? "w g" : (w[2] === 2 ? "w c" : "w");
    return `<span id="w-${pi}-${wi}" class="${cls}" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>${w[0]}</span>`;
  }).join(" ");
  return `<div id="phr-${pi}" class="cap-phrase" data-layout-allow-overlap data-layout-allow-occlusion>${spans}</div>`;
}).join("\n    ");

const capTweens = PHRASES.map((p, pi) => {
  const firstStart = p.words.length > 0 ? Math.max(p.s, p.words[0][1]) : p.s;
  const wt = p.words.map((w, wi) => `tl.fromTo(q('#w-${pi}-${wi}'),{opacity:0,y:6},{opacity:1,y:0,duration:0.12,ease:'power2.out'},${w[1].toFixed(2)});`).join(" ");
  return `tl.set(q('#phr-${pi}'),{opacity:1},${firstStart.toFixed(2)}); ${wt} tl.to(q('#phr-${pi}'),{opacity:0,duration:0.12,ease:'power1.in'},${(p.e - 0.12).toFixed(2)});`;
}).join("\n  ");

const captionsCompHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Creative Mode TikTok Safe Zone Ink Captions</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; pointer-events:none; }
  .cap-band { position:absolute; left:68px; width:812px; top:1320px; height:140px; display:flex; align-items:center; justify-content:center; }
  .cap-phrase { position:absolute; display:flex; flex-wrap:wrap; align-items:center; justify-content:center; gap:0.10em 0.24em; padding:14px 26px; border-radius:16px; background:#0F0F0F; border:3px solid #EFE9D9; box-shadow:6px 6px 0 #E85A1F; max-width:812px; opacity:0; font-family:'Be Vietnam Pro',sans-serif; font-weight:800; font-size:35px; line-height:1.28; text-align:center; color:#EFE9D9; }
  .w { display:inline-block; }
  .w.g { color:#F5C518; }
  .w.c { color:#F06CA8; }
</style>
<div id="root" data-composition-id="captions-overlay" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="${DURATION}" data-layout-allow-overlap data-layout-allow-occlusion>
  <div class="cap-band" data-layout-allow-overlap data-layout-allow-occlusion data-layout-allow-safe-zone>
    ${capLinesHtml}
  </div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
  ${capTweens}
  tl.set(root, { opacity: 1 }, ${DURATION});
  window.__timelines["captions-overlay"] = tl;
})();
</script>
</template>
</body>
</html>`;
fs.writeFileSync(path.join(COMP_DIR, "captions.html"), captionsCompHtml, "utf8");

// SFX tracks
const SFX_SPEC = {
  whoosh: { src: "assets/sfx/whoosh-short.wav", dur: 0.36, vol: 0.14, name: "Whoosh" },
  pop:    { src: "assets/sfx/pop.wav",          dur: 0.24, vol: 0.16, name: "Pop" },
  spark:  { src: "assets/sfx/sparkle.wav",      dur: 0.45, vol: 0.18, name: "Sparkle" },
  click:  { src: "assets/sfx/click-soft.wav",   dur: 0.20, vol: 0.22, name: "Click" },
  chime:  { src: "assets/sfx/chime.wav",        dur: 0.50, vol: 0.18, name: "Chime" },
};
const rawSfx = [];
function qSfx(t, kind) {
  const sp = SFX_SPEC[kind];
  if (!sp || t < 0 || t + sp.dur > DURATION) return;
  rawSfx.push({ start: +t.toFixed(3), end: +(t + sp.dur).toFixed(3), ...sp });
}
qSfx(0.40, "whoosh"); qSfx(3.75, "spark"); qSfx(5.38, "pop"); qSfx(16.45, "pop");
qSfx(26.40, "whoosh"); qSfx(37.95, "whoosh"); qSfx(47.55, "pop"); qSfx(48.75, "pop");
qSfx(50.00, "pop"); qSfx(52.30, "chime"); qSfx(58.55, "click");
rawSfx.sort((a, b) => a.start - b.start);
const trackEnds = [0, 0, 0];
const packedSfx = rawSfx.map((item, idx) => {
  let tr = 0;
  for (let i = 0; i < trackEnds.length; i++) {
    if (trackEnds[i] <= item.start + 0.005) { tr = i; break; }
    if (i === trackEnds.length - 1) tr = i;
  }
  trackEnds[tr] = item.end + 0.01;
  return { ...item, id: `sfx-${String(idx + 1).padStart(2, "0")}`, track: tr + 3 };
});
const sfxTags = packedSfx.map((s) => `  <audio id="${s.id}" class="clip" src="${s.src}" data-Common-Name="${s.name}" data-start="${s.start.toFixed(3)}" data-duration="${s.dur.toFixed(3)}" data-track-index="${s.track}" data-volume="${s.vol}"></audio>`).join("\n");

const vars = [
  { id: "jar_label", type: "string", label: "Nhãn hũ gạo (Hồi 1–2)", default: "RICE" },
  { id: "zone_label", type: "string", label: "Bảng Vùng An Toàn (Hồi 3)", default: "COMFORT ZONE" },
  { id: "montage_stat", type: "string", label: "Con số tiến bộ (Hồi 4)", default: "+1%" },
  { id: "end_channel", type: "string", label: "Tên kênh End-Card", default: "CREATIVE PARABLES" },
  { id: "cta_btn", type: "string", label: "Nút kêu gọi (CTA)", default: "+ FOLLOW" },
  { id: "bg_paper", type: "color", label: "Màu nền giấy kem (Creative Mode)", default: "#EFE9D9" },
  { id: "accent_orange", type: "color", label: "Màu nhấn Cam (Hard Shadow)", default: "#E85A1F" },
];

const indexHtml = `<!doctype html>
<html lang="en" data-composition-variables='${JSON.stringify(vars)}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=${WIDTH}, height=${HEIGHT}" />
<title>Creative Mode 9:16 (60fps) — Hũ Gạo & Vùng An Toàn</title>
<style>
${fontCss("assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  html, body { width:100%; height:100%; overflow:hidden; background:#EFE9D9; font-family:'Be Vietnam Pro',sans-serif; }
  #root { position:relative; width:100%; height:100%; overflow:hidden; background:#EFE9D9; }
  .clip[data-composition-src] { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="${DURATION}">
  <div id="slot-s1" class="clip" data-Common-Name="Hồi 1-2: Hũ Gạo Creative Mode" data-composition-id="scene-01-jar" data-composition-src="compositions/scene-01-jar.html" data-start="0.00" data-duration="38.20" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-s2" class="clip" data-Common-Name="Hồi 3: Comfort Zone & Office" data-composition-id="scene-02-comfort" data-composition-src="compositions/scene-02-comfort.html" data-start="37.80" data-duration="9.90" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-s3" class="clip" data-Common-Name="Hồi 4A: +1% Montage" data-composition-id="scene-03-montage" data-composition-src="compositions/scene-03-montage.html" data-start="47.50" data-duration="3.85" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-s4" class="clip" data-Common-Name="Hồi 4B: Climb Out & Green Verdict" data-composition-id="scene-04-climb-cta" data-composition-src="compositions/scene-04-climb-cta.html" data-start="51.15" data-duration="9.85" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-cap" class="clip" data-Common-Name="Phụ đề Hộp Mực Creative Mode" data-composition-id="captions-overlay" data-composition-src="compositions/captions.html" data-start="0.00" data-duration="${DURATION.toFixed(2)}" data-track-index="1" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <audio id="voice-story" class="clip" src="audio/story-master.wav" data-Common-Name="Lời thoại & Nhạc nền gốc" data-start="0.00" data-duration="${DURATION.toFixed(2)}" data-track-index="2" data-volume="1.00"></audio>
${sfxTags}
</div>
<script>
window.__timelines = window.__timelines || {};
const tl = gsap.timeline({ paused: true });
tl.set(document.getElementById('root'), { opacity: 1 }, ${DURATION});
window.__timelines["main"] = tl;
</script>
</body>
</html>`;
fs.writeFileSync(path.join(PROJ, "index.html"), indexHtml, "utf8");
console.log(JSON.stringify({ status: "ok", style: "creative-mode", fps: FPS, subCompositions: 5, phrases: PHRASES.length, sfx: packedSfx.length }, null, 2));

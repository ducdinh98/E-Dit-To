import fs from "node:fs";
import path from "node:path";

const PROJ = path.resolve("videos/demo-dark-story-9x16");
const COMP_DIR = path.join(PROJ, "compositions");
const BOARDS_DIR = path.join(PROJ, "boards");
fs.mkdirSync(COMP_DIR, { recursive: true });
fs.mkdirSync(BOARDS_DIR, { recursive: true });

// Remove legacy scene-02-human.html if present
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
      title: "Dark-Gold Storytelling 9:16 (60fps) — Hũ Gạo & Vùng An Toàn",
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
  for (const w of [600, 700]) {
    for (const [sub, r] of [["vietnamese", vn], ["latin", lat]]) {
      blocks.push(`@font-face{font-family:'Lora';font-style:normal;font-weight:${w};font-display:block;src:url('${relPrefix}fonts/lora-${w}-${sub}.woff2') format('woff2');unicode-range:${r};}`);
    }
  }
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

let seed = 88421;
function rand() {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}

const grainDots = [];
for (let i = 0; i < 230; i++) {
  const gx = 294 + Math.round(rand() * 492);
  const gy = 14 + Math.round(rand() * 710);
  const depth = gy / 735;
  const rot = Math.round(rand() * 180);
  const col = depth < 0.24 ? (rand() > 0.3 ? "#FAF2DC" : "#D4C39A") : (depth < 0.48 ? "#7C6C54" : "#3E3428");
  const op = Math.max(0.06, (0.72 - depth * 0.65) * (0.5 + rand() * 0.5)).toFixed(2);
  grainDots.push(`<ellipse cx="${gx}" cy="${gy}" rx="4.6" ry="2.0" fill="${col}" opacity="${op}" transform="rotate(${rot} ${gx} ${gy})"/>`);
}

const dustMotes = [];
for (let i = 0; i < 20; i++) {
  const dx = 290 + Math.round(rand() * 500);
  const dy = 260 + Math.round(rand() * 1020);
  const r = (1.5 + rand() * 2.4).toFixed(1);
  const op = (0.25 + rand() * 0.42).toFixed(2);
  dustMotes.push(`<circle cx="${dx}" cy="${dy}" r="${r}" fill="#F2C14E" opacity="${op}"/>`);
}

function sunburstPolygons(cx, cy, r = 920, count = 14) {
  const polys = [];
  for (let i = 0; i < count; i++) {
    const a1 = ((i * 360) / count) * (Math.PI / 180);
    const a2 = ((i * 360) / count + 11) * (Math.PI / 180);
    polys.push(`<polygon points="${cx},${cy} ${Math.round(cx + Math.cos(a1) * r)},${Math.round(cy + Math.sin(a1) * r)} ${Math.round(cx + Math.cos(a2) * r)},${Math.round(cy + Math.sin(a2) * r)}" fill="#F2C14E"/>`);
  }
  return polys.join("");
}

// 1:1 Stage Coordinate Space Dual-Pass Seamless Rim+Body Kinematic Humanoid SVG Rig
function buildHumanPass(p, mode) {
  // mode: 'halo' | 'rim' | 'body'
  const isBody = mode === "body";
  const prefix = isBody ? `${p}-body` : `${p}-${mode}`;
  const mainCol = isBody ? "#F5F0E6" : "#E5A93C";
  const backCol = isBody ? "#EAE3D5" : "#D69A32";
  const wAdd = mode === "halo" ? 14 : (mode === "rim" ? 6 : 0);
  const headR = mode === "halo" ? 51 : (mode === "rim" ? 47 : 44);
  const pelvisR = mode === "halo" ? 18.5 : (mode === "rim" ? 14.5 : 11.5);
  const footRx = mode === "halo" ? 23 : (mode === "rim" ? 20 : 18);
  const footRy = mode === "halo" ? 12 : (mode === "rim" ? 10 : 8.5);
  const handR = mode === "halo" ? 14 : (mode === "rim" ? 11 : 9);
  const faceHtml = isBody
    ? `<g id="${p}-eyes-open"><circle cx="14" cy="-6" r="4.8" fill="#12100E"/><circle cx="29" cy="-6" r="4.8" fill="#12100E"/><path d="M9,-15 Q16,-19 21,-15" fill="none" stroke="#12100E" stroke-width="2.5" stroke-linecap="round"/></g><g id="${p}-eyes-focus" opacity="0"><circle cx="14" cy="-5" r="4.8" fill="#12100E"/><circle cx="29" cy="-5" r="4.8" fill="#12100E"/><line x1="8" y1="-16" x2="21" y2="-12" stroke="#12100E" stroke-width="3.5" stroke-linecap="round"/><line x1="35" y1="-16" x2="24" y2="-12" stroke="#12100E" stroke-width="3.5" stroke-linecap="round"/></g><g id="${p}-eyes-blink" opacity="0"><path d="M9,-5 Q15,-10 21,-5" fill="none" stroke="#12100E" stroke-width="3" stroke-linecap="round"/><path d="M24,-5 Q29,-10 34,-5" fill="none" stroke="#12100E" stroke-width="3" stroke-linecap="round"/></g><path id="${p}-mouth-smile" d="M10,12 Q21,23 32,12" fill="none" stroke="#12100E" stroke-width="3.5" stroke-linecap="round" opacity="0"/><path id="${p}-mouth-flat" d="M12,14 Q21,12 30,15" fill="none" stroke="#12100E" stroke-width="3" stroke-linecap="round"/>`
    : "";
  const phoneHtml = isBody
    ? `<rect id="${p}-phone-prop" x="-16" y="44" width="22" height="36" rx="5" fill="#DCEEFF" stroke="#E5A93C" stroke-width="2.5" opacity="0"/>`
    : "";

  return `<g id="${prefix}-pelvis"${mode === "halo" ? ' opacity="0.22"' : (mode === "rim" ? ' opacity="0.95"' : "")}>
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

function buildKinematicHumanSvg(p) {
  return `<svg id="${p}-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}" width="${WIDTH}" height="${HEIGHT}" style="position:absolute;left:0;top:0;overflow:visible;pointer-events:none;" data-layout-allow-overlap data-layout-allow-overflow>
    ${buildHumanPass(p, "halo")}
    ${buildHumanPass(p, "rim")}
    ${buildHumanPass(p, "body")}
  </svg>`;
}

const RIG_JS_HELPERS = `
  function bSel(p, b) { return [q('#'+p+'-halo-'+b), q('#'+p+'-rim-'+b), q('#'+p+'-body-'+b)]; }
  function initRig(p, px, py, sc) {
    tl.set(q('#'+p+'-halo-pelvis'), { x: px + 5, y: py - 2, scale: sc }, 0);
    tl.set(q('#'+p+'-rim-pelvis'),  { x: px + 5, y: py - 2, scale: sc }, 0);
    tl.set(q('#'+p+'-body-pelvis'), { x: px, y: py, scale: sc }, 0);
    ['torso','head','uarm-l','farm-l','uarm-r','farm-r','thigh-l','shin-l','thigh-r','shin-r'].forEach((b) => tl.set(bSel(p, b), { svgOrigin: '0 0' }, 0));
  }
  function setPelvis(p, vars, t) {
    const rv = { ...vars };
    if (rv.x !== undefined) rv.x += 5;
    if (rv.y !== undefined) rv.y -= 2;
    tl.set([q('#'+p+'-halo-pelvis'), q('#'+p+'-rim-pelvis')], rv, t);
    tl.set(q('#'+p+'-body-pelvis'), vars, t);
  }
  function movePelvis(p, vars, t) {
    const rv = { ...vars };
    if (rv.x !== undefined) rv.x += 5;
    if (rv.y !== undefined) rv.y -= 2;
    tl.to([q('#'+p+'-halo-pelvis'), q('#'+p+'-rim-pelvis')], rv, t);
    tl.to(q('#'+p+'-body-pelvis'), vars, t);
  }
`;

// ============================================================================
// SUB-COMP 1: scene-01-jar.html (0.0s -> 38.2s @ 60fps, ~215 lines)
// ============================================================================
const dayValues = [1,2,4,6,8,11,14,17,20,23,27,31,35,39,43,47,51,55,59,62,65,67,70,73,76,80,84,88,92,96,99,104,109,114,118,120];
const dayBadgeElements = dayValues.map((v, i) => `<span id="day-txt-${i}" class="day-txt" data-layout-allow-overlap data-layout-allow-occlusion>DAY ${v}</span>`).join("");

const scene01Html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Scene 01 — The Rice Jar Parable (60fps Hybrid)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:#12100E; color:#F5F0E6; font-family:'Be Vietnam Pro',sans-serif; }
  #cam-kitchen { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; }
  .plate-bg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; object-fit:cover; display:block; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  #rat-rig { position:absolute; left:0; top:0; width:215px; height:215px; transform-origin:50% 90%; pointer-events:none; }
  .rat-pose { position:absolute; inset:0; width:215px; height:215px; object-fit:contain; display:block; }
  #rat-ghost-wrap { position:absolute; left:433px; top:502px; width:212px; height:212px; pointer-events:none; opacity:0; }
  #rat-ghost-img { width:212px; height:212px; object-fit:contain; display:block; }
  #cat-wrap { position:absolute; left:740px; top:1040px; width:350px; height:420px; pointer-events:none; opacity:0; transform-origin:70% 80%; }
  #cat-img { width:350px; height:420px; object-fit:contain; display:block; }
  .day-badge { position:absolute; top:168px; left:726px; width:226px; height:68px; background:rgba(18,15,12,0.92); border:2px solid #E5A93C; border-radius:14px; display:flex; align-items:center; justify-content:center; z-index:16; }
  .day-txt { position:absolute; font-family:'Lora',serif; font-weight:700; font-size:31px; letter-spacing:0.04em; color:#E5A93C; opacity:0; }
</style>
<div id="root" data-composition-id="scene-01-jar" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="38.2" data-layout-allow-overflow>
  <div id="cam-kitchen" data-layout-allow-overflow>
    <img class="plate-bg" src="../assets/plates/bg_kitchen.png" alt="" data-layout-allow-overlap/>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <defs>
        <linearGradient id="lampCone" x1="0.5" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#E5A93C" stop-opacity="0.22"/><stop offset="65%" stop-color="#E5A93C" stop-opacity="0.06"/><stop offset="100%" stop-color="#E5A93C" stop-opacity="0"/></linearGradient>
        <linearGradient id="riceChiaroscuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FAF2DC"/><stop offset="14%" stop-color="#C8B793"/><stop offset="34%" stop-color="#4A3E2F"/><stop offset="62%" stop-color="#1D1712"/><stop offset="100%" stop-color="#13100D"/></linearGradient>
        <linearGradient id="glassWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.18"/><stop offset="10%" stop-color="#FFFFFF" stop-opacity="0.04"/><stop offset="88%" stop-color="#FFFFFF" stop-opacity="0.02"/><stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.16"/></linearGradient>
        <clipPath id="jarInteriorClip"><rect x="284" y="676" width="512" height="736" rx="18"/></clipPath>
      </defs>
      <polygon points="540,425 120,1415 960,1415" fill="url(#lampCone)"/>
      <g id="dust-group">${dustMotes.join("")}</g>
      <rect x="74" y="578" width="60" height="28" rx="4" fill="#EAE2CE" opacity="0.88"/><text x="104" y="597" text-anchor="middle" fill="#3B2808" font-family="Lora,serif" font-weight="700" font-size="11">SUGAR</text>
      <rect x="195" y="578" width="62" height="28" rx="4" fill="#EAE2CE" opacity="0.88"/><text x="226" y="597" text-anchor="middle" fill="#3B2808" font-family="Lora,serif" font-weight="700" font-size="11">BEANS</text>
      <circle id="moon-phase-cover" cx="928" cy="398" r="46" fill="#0B192C" opacity="0"/>
      <g id="paradise-rays" opacity="0" data-layout-allow-overlap data-layout-allow-overflow><g opacity="0.20">${sunburstPolygons(540, 585, 820, 14)}</g></g>
      <ellipse cx="540" cy="676" rx="256" ry="24" fill="rgba(255,255,255,0.03)" stroke="#8E8371" stroke-width="2.5"/>
      <rect x="284" y="676" width="512" height="736" rx="18" fill="rgba(18,16,14,0.35)"/>
      <g clip-path="url(#jarInteriorClip)">
        <g id="rice-column" data-layout-allow-overlap>
          <rect x="284" y="692" width="512" height="750" fill="url(#riceChiaroscuro)"/>
          <g id="rice-grains" transform="translate(0,692)">${grainDots.join("")}</g>
          <ellipse cx="540" cy="692" rx="256" ry="26" fill="#FAF2DC"/><ellipse cx="540" cy="692" rx="224" ry="17" fill="#FFF8E8" opacity="0.55"/>
        </g>
      </g>
    </svg>
    <div id="rat-ghost-wrap" data-layout-allow-overlap data-layout-allow-occlusion><img id="rat-ghost-img" src="../assets/sprites/rat_ghost.png" alt="" data-layout-allow-overlap/></div>
    <div id="rat-rig" data-layout-allow-overlap data-layout-allow-occlusion>
      <img id="pose-leap" class="rat-pose" src="../assets/sprites/rat_leap.png" alt="" data-layout-allow-overlap/>
      <img id="pose-happy" class="rat-pose" src="../assets/sprites/rat_happy.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
      <img id="pose-sleep" class="rat-pose" src="../assets/sprites/rat_sleep.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
      <img id="pose-worry" class="rat-pose" src="../assets/sprites/rat_worry.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
      <img id="pose-weak" class="rat-pose" src="../assets/sprites/rat_weak.png" alt="" style="opacity:0;" data-layout-allow-overlap/>
    </div>
    <div id="cat-wrap" data-layout-allow-overlap data-layout-allow-occlusion><img id="cat-img" src="../assets/sprites/cat_peek.png" alt="" data-layout-allow-overlap/></div>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <g id="splash-grains" opacity="0" fill="#FAF2DC"><ellipse cx="490" cy="660" rx="6" ry="3"/><ellipse cx="515" cy="642" rx="5" ry="2.5"/><ellipse cx="565" cy="645" rx="6" ry="3"/><ellipse cx="595" cy="662" rx="5" ry="2.5"/></g>
      <g id="paradise-sparkles" opacity="0" fill="#F2C14E"><path d="M402,535 L408,553 L426,559 L408,565 L402,583 L396,565 L378,559 L396,553 Z"/><path d="M684,510 L689,525 L704,530 L689,535 L684,550 L679,535 L664,530 L679,525 Z"/><path d="M545,445 L549,457 L561,461 L549,465 L545,477 L541,465 L529,461 L541,457 Z"/></g>
      <g id="sleep-zs" opacity="0" fill="#E5A93C" font-family="Lora,serif" font-weight="700"><text x="615" y="570" font-size="24">z</text><text x="642" y="535" font-size="30">z</text><text x="676" y="495" font-size="36">Z</text></g>
      <rect x="284" y="676" width="512" height="736" rx="18" fill="url(#glassWall)" stroke="#B8AC97" stroke-width="3.5"/>
      <path d="M284,676 A256,24 0 0,0 796,676" fill="none" stroke="#F5F0E6" stroke-width="4.5"/>
      <line x1="302" y1="712" x2="302" y2="1382" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" opacity="0.16"/>
      <g id="jar-ruler" opacity="0" stroke="#C7BEB0" stroke-width="2.5"><line x1="292" y1="730" x2="334" y2="730"/><line x1="292" y1="840" x2="322" y2="840"/><line x1="292" y1="950" x2="334" y2="950"/><line x1="292" y1="1060" x2="322" y2="1060"/><line x1="292" y1="1170" x2="334" y2="1170"/></g>
      <g id="rice-plaque" data-layout-allow-overlap><rect x="302" y="750" width="160" height="56" rx="12" fill="#EAE2CE" stroke="#C8922A" stroke-width="3"/><text x="382" y="789" text-anchor="middle" fill="#3B2808" font-family="Lora,serif" font-weight="700" font-size="29" letter-spacing="2">RICE</text></g>
      <g id="thought-bubble" opacity="0" data-layout-allow-overlap><ellipse cx="430" cy="390" rx="164" ry="66" fill="#F5F0E6" stroke="#E5A93C" stroke-width="3"/><circle cx="482" cy="472" r="14" fill="#F5F0E6"/><circle cx="504" cy="498" r="8" fill="#F5F0E6"/><path d="M362,405 C362,381 396,373 416,389 C428,393 432,405 426,411 L362,411 Z" fill="#3B2808"/><circle cx="422" cy="387" r="10" fill="#3B2808"/><path d="M466,399 L526,399 L514,417 L478,417 Z" fill="#C8922A"/></g>
      <g id="callout-one-step" opacity="0" data-layout-allow-overlap><line x1="826" y1="676" x2="826" y2="726" stroke="#E5A93C" stroke-width="3" stroke-dasharray="6,6"/><line x1="814" y1="676" x2="838" y2="676" stroke="#E5A93C" stroke-width="3"/><line x1="814" y1="726" x2="838" y2="726" stroke="#E5A93C" stroke-width="3"/><rect x="850" y="678" width="154" height="44" rx="999" fill="#1A1510" stroke="#E5A93C" stroke-width="2"/><text x="927" y="707" text-anchor="middle" fill="#F5F0E6" font-family="Lora,serif" font-weight="700" font-size="18">ONE STEP</text></g>
      <g id="callout-needs" opacity="0" data-layout-allow-overlap><polyline points="440,658 340,542 230,542" fill="none" stroke="#E5A93C" stroke-width="2.5"/><circle cx="440" cy="658" r="5" fill="#F2C14E"/><text x="220" y="532" text-anchor="end" fill="#E5A93C" font-family="Lora,serif" font-weight="700" font-size="23">BED</text><polyline points="622,624 730,492 830,492" fill="none" stroke="#E5A93C" stroke-width="2.5"/><circle cx="622" cy="624" r="5" fill="#F2C14E"/><text x="840" y="482" fill="#E5A93C" font-family="Lora,serif" font-weight="700" font-size="23">SAFETY</text><polyline points="642,668 745,585 830,585" fill="none" stroke="#E5A93C" stroke-width="2.5"/><circle cx="642" cy="668" r="5" fill="#F2C14E"/><text x="840" y="575" fill="#E5A93C" font-family="Lora,serif" font-weight="700" font-size="23">FOOD</text></g>
      <g id="bracket-easy" opacity="0" data-layout-allow-overlap><line x1="252" y1="676" x2="252" y2="762" stroke="#E5A93C" stroke-width="3" stroke-dasharray="7,6"/><line x1="238" y1="676" x2="266" y2="676" stroke="#E5A93C" stroke-width="3"/><line x1="238" y1="762" x2="266" y2="762" stroke="#E5A93C" stroke-width="3"/><rect x="48" y="696" width="176" height="46" rx="999" fill="#1A1510" stroke="#E5A93C" stroke-width="2"/><text x="136" y="725" text-anchor="middle" fill="#F5F0E6" font-family="Be Vietnam Pro,sans-serif" font-weight="700" font-size="16">ONE EASY STEP</text></g>
      <g id="bracket-high" opacity="0" data-layout-allow-overlap><line x1="828" y1="676" x2="828" y2="1120" stroke="#E56B55" stroke-width="3" stroke-dasharray="8,6"/><line x1="814" y1="676" x2="842" y2="676" stroke="#E56B55" stroke-width="3"/><line x1="814" y1="1120" x2="842" y2="1120" stroke="#E56B55" stroke-width="3"/><rect x="852" y="878" width="152" height="48" rx="999" fill="#2A1410" stroke="#F0806B" stroke-width="2.5"/><text x="928" y="908" text-anchor="middle" fill="#FF9885" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="18">TOO HIGH</text></g>
      <g id="strength-meter" opacity="0" data-layout-allow-overlap><rect x="380" y="1008" width="320" height="44" rx="10" fill="#1B1611" stroke="#E56B55" stroke-width="2"/><text x="540" y="1037" text-anchor="middle" fill="#FF9885" font-family="Lora,serif" font-weight="700" font-size="22" letter-spacing="2">STRENGTH</text><rect x="380" y="1064" width="320" height="22" rx="999" fill="#211A16" stroke="#6E5A4F" stroke-width="2"/><rect id="strength-fill" x="384" y="1068" width="210" height="14" rx="999" fill="#E56B55"/></g>
      <g id="label-wide-open" opacity="0" data-layout-allow-overlap><text x="540" y="570" text-anchor="middle" fill="#E5A93C" font-family="Lora,serif" font-weight="700" font-size="26" letter-spacing="3">WIDE OPEN</text><line x1="540" y1="585" x2="540" y2="672" stroke="#E5A93C" stroke-width="2.5"/><circle cx="540" cy="672" r="6" fill="#E5A93C"/></g>
      <g id="label-comfort-glass" opacity="0" data-layout-allow-overlap><text x="540" y="950" text-anchor="middle" fill="#E5A93C" font-family="Lora,serif" font-weight="700" font-size="52" letter-spacing="6" opacity="0.88">COMFORT</text></g>
    </svg>
  </div>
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
  tl.set(q('#rat-rig'), { x: 145, y: 400, scaleX: 0.9, scaleY: 0.9, rotation: 0 }, 0);
  tl.set(q('#paradise-rays'), { opacity: 0, rotation: 0, svgOrigin: '540 585' }, 0);
  tl.set(q('#cat-wrap'), { x: 260, y: 0, opacity: 0 }, 0);
  showPose('#pose-happy', 0);
  tl.to(q('#dust-group'), { y: -36, duration: 38.0, ease: 'none' }, 0);

  tl.to(q('#rat-rig'), { scaleX: 1.16, scaleY: 0.78, duration: 0.18, ease: 'power2.in' }, 0.18);
  showPose('#pose-leap', 0.36);
  tl.to(q('#rat-rig'), { x: 310, scaleX: 0.90, scaleY: 1.12, rotation: -12, duration: 0.65, ease: 'none' }, 0.36);
  tl.to(q('#rat-rig'), { y: 260, duration: 0.32, ease: 'power2.out' }, 0.36);
  tl.to(q('#rat-rig'), { x: 432, duration: 0.68, ease: 'none' }, 1.01);
  tl.to(q('#rat-rig'), { y: 498, rotation: 6, duration: 0.68, ease: 'power2.in' }, 1.01);
  tl.to(q('#rat-rig'), { scaleX: 1.24, scaleY: 0.75, rotation: 0, duration: 0.09, ease: 'power2.out' }, 1.69);
  tl.fromTo(q('#splash-grains'), { opacity: 0, y: 12, scale: 0.7 }, { opacity: 1, y: -14, scale: 1.15, duration: 0.25, ease: 'power2.out' }, 1.69);
  tl.to(q('#splash-grains'), { opacity: 0, y: 8, duration: 0.32, ease: 'power1.in' }, 1.94);
  showPose('#pose-happy', 1.78);
  tl.to(q('#rat-rig'), { scaleX: 1.0, scaleY: 1.0, duration: 0.42, ease: 'elastic.out(1, 0.5)' }, 1.78);
  tl.to(q('#cam-kitchen'), { scale: 1.04, y: 16, duration: 18.0, ease: 'sine.inOut' }, 1.8);

  tl.to(q('#paradise-rays'), { opacity: 1, duration: 0.35 }, 3.65);
  tl.to(q('#paradise-rays'), { rotation: 54, svgOrigin: '540 585', duration: 2.3, ease: 'none' }, 3.65);
  tl.fromTo(q('#paradise-sparkles'), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1.08, duration: 0.4, ease: 'back.out(1.6)' }, 3.80);
  tl.to(q('#rat-rig'), { y: 480, scaleY: 1.05, duration: 0.28, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 3.70);
  tl.to(q('#paradise-rays'), { opacity: 0, duration: 0.40 }, 5.45);
  tl.to(q('#paradise-sparkles'), { opacity: 0, duration: 0.35 }, 5.45);

  tl.fromTo(q('#thought-bubble'), { scale: 0.7, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.30, ease: 'back.out(1.6)' }, 5.30);
  tl.to(q('#thought-bubble'), { opacity: 0, duration: 0.25 }, 6.75);
  tl.to(q('#cat-wrap'), { opacity: 1, x: 0, duration: 0.50, ease: 'power2.out' }, 6.75);
  tl.to(q('#cat-wrap'), { rotation: -2.5, duration: 0.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 7.25);
  tl.to(q('#cat-wrap'), { opacity: 0, x: 240, duration: 0.42, ease: 'power2.in' }, 8.05);

  tl.to(q('#rat-rig'), { y: 510, scaleY: 0.94, scaleX: 1.05, duration: 0.24, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 8.16);
  showPose('#pose-sleep', 9.15);
  tl.to(q('#rat-rig'), { y: 512, scaleY: 1.04, duration: 0.65, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 9.20);
  tl.fromTo(q('#sleep-zs'), { opacity: 0, y: 12 }, { opacity: 1, y: -14, duration: 0.9, ease: 'sine.out' }, 9.25);
  tl.to(q('#sleep-zs'), { opacity: 0, duration: 0.22 }, 10.30);
  showPose('#pose-happy', 10.50);
  tl.fromTo(q('#rat-rig'), { scaleY: 0.88, scaleX: 1.1 }, { scaleY: 1.0, scaleX: 1.0, y: 498, duration: 0.35, ease: 'back.out(1.6)' }, 10.50);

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

  tl.to(q('#moon-phase-cover'), { opacity: 0.55, duration: 10.0, ease: 'none' }, 20.5);
  tl.to(q('#rice-column'), { y: 270, duration: 5.5, ease: 'power1.inOut' }, 21.10);
  tl.to(q('#rat-rig'), { y: 768, duration: 5.5, ease: 'power1.inOut' }, 21.10);

  showPose('#pose-worry', 25.40);
  tl.to(q('#jar-ruler'), { opacity: 1, duration: 0.40 }, 25.40);
  tl.fromTo(q('#rat-ghost-wrap'), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1.0, duration: 0.45 }, 26.35);
  tl.fromTo(q('#bracket-easy'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 26.85);
  tl.to(q('#bracket-easy'), { opacity: 0, duration: 0.25 }, 28.45);

  tl.to(q('#rice-column'), { y: 450, duration: 2.2, ease: 'power2.inOut' }, 26.70);
  tl.to(q('#rat-rig'), { y: 948, duration: 2.2, ease: 'power2.inOut' }, 26.70);
  tl.fromTo(q('#bracket-high'), { opacity: 0 }, { opacity: 1, duration: 0.35 }, 28.70);

  tl.to(q('#rat-rig'), { scaleX: 1.16, scaleY: 0.78, duration: 0.16, ease: 'power2.in' }, 29.05);
  showPose('#pose-leap', 29.22);
  tl.to(q('#rat-rig'), { y: 720, scaleX: 0.9, scaleY: 1.12, rotation: -18, duration: 0.44, ease: 'power2.out' }, 29.22);
  tl.to(q('#rat-rig'), { x: 440, duration: 0.06, yoyo: true, repeat: 3 }, 29.66);
  tl.to(q('#rat-rig'), { y: 948, x: 432, rotation: 0, scaleX: 1.18, scaleY: 0.80, duration: 0.42, ease: 'power2.in' }, 29.85);
  showPose('#pose-worry', 30.25);
  tl.to(q('#rat-rig'), { scaleX: 1.0, scaleY: 1.0, duration: 0.35, ease: 'elastic.out(1, 0.5)' }, 30.25);

  tl.to(q('#rice-column'), { y: 724, duration: 1.3, ease: 'power2.in' }, 31.10);
  tl.to(q('#rat-rig'), { y: 1215, duration: 1.3, ease: 'power2.in' }, 31.10);
  showPose('#pose-weak', 32.35);
  tl.to(q('#rat-rig'), { x: 418, y: 1245, scaleX: 1.05, scaleY: 0.95, duration: 0.30, ease: 'power2.out' }, 32.35);
  tl.to(q('#bracket-high'), { opacity: 0, duration: 0.25 }, 32.30);
  tl.to(q('#rat-ghost-wrap'), { opacity: 0, duration: 0.35 }, 32.30);

  tl.fromTo(q('#strength-meter'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.3 }, 33.45);
  tl.to(q('#strength-fill'), { width: 18, duration: 1.1, ease: 'power2.inOut' }, 33.75);
  tl.to(q('#strength-meter'), { opacity: 0, duration: 0.25 }, 35.20);

  tl.to(q('#cam-kitchen'), { scale: 0.96, y: 0, duration: 2.2, ease: 'power2.out' }, 35.30);
  tl.fromTo(q('#label-wide-open'), { opacity: 0, y: -12 }, { opacity: 1, y: 0, duration: 0.35 }, 35.35);
  tl.fromTo(q('#label-comfort-glass'), { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.40 }, 36.85);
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
<title>Scene 02 — Human Comfort Zone & Office (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; color:#F5F0E6; font-family:'Be Vietnam Pro',sans-serif; }
  .act-layer { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; }
  .plate-bg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; object-fit:cover; display:block; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
</style>
<div id="root" data-composition-id="scene-02-comfort" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="9.9" data-layout-allow-overflow>
  <!-- Living Room Sofa & Glass Cage -->
  <div id="act-living" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="plate-bg" src="../assets/plates/bg_living.png" alt="" data-layout-allow-overlap/>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <ellipse cx="565" cy="960" rx="400" ry="34" fill="rgba(255,255,255,0.03)" stroke="#9A8F7D" stroke-width="2.5"/>
      <line x1="565" y1="640" x2="340" y2="715" stroke="#C8922A" stroke-width="2.5"/><line x1="565" y1="640" x2="790" y2="715" stroke="#C8922A" stroke-width="2.5"/><circle cx="565" cy="640" r="7" fill="#E5A93C"/>
      <rect x="268" y="710" width="594" height="84" rx="14" fill="#EAE2CE" stroke="#C8922A" stroke-width="3.5"/><text x="565" y="765" text-anchor="middle" fill="#3B2808" font-family="Lora,serif" font-weight="700" font-size="38" letter-spacing="4">COMFORT ZONE</text>
      <g id="popcorn-prop" data-layout-allow-overlap><polygon points="478,1165 534,1165 524,1240 488,1240" fill="#F5F0E6" stroke="#C8922A" stroke-width="3"/><line x1="497" y1="1167" x2="499" y2="1238" stroke="#C62828" stroke-width="6"/><line x1="515" y1="1167" x2="513" y2="1238" stroke="#C62828" stroke-width="6"/><circle cx="494" cy="1157" r="10" fill="#F2C14E"/><circle cx="512" cy="1153" r="11" fill="#F5F0E6"/></g>
    </svg>
    ${buildKinematicHumanSvg("liv")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <g id="phone-pings" opacity="0">
        <circle cx="536" cy="995" r="22" fill="#EAE2CE" stroke="#C8922A" stroke-width="2.5"/><path d="M536,1004 C536,1004 525,996 525,989 C525,985 528,982 532,982 C534,982 536,984 536,986 C536,984 538,982 540,982 C544,982 547,985 547,989 C547,996 536,1004 536,1004 Z" fill="#E56B55"/>
        <circle cx="574" cy="942" r="20" fill="#EAE2CE" stroke="#C8922A" stroke-width="2.5"/><rect x="564" y="934" width="20" height="14" rx="4" fill="#C8922A"/><polygon points="569,948 566,954 575,948" fill="#C8922A"/>
        <circle cx="512" cy="895" r="17" fill="#EAE2CE" stroke="#C8922A" stroke-width="2"/><path d="M512,902 C512,902 503,895 503,890 C503,887 506,884 509,884 C510,884 512,886 512,888 C512,886 514,884 515,884 C518,884 521,887 521,890 C521,895 512,902 512,902 Z" fill="#E56B55"/>
      </g>
      <rect x="165" y="960" width="800" height="450" rx="28" fill="rgba(255,255,255,0.03)" stroke="#C7BEB0" stroke-width="3.5"/>
      <path d="M165,960 A400,34 0 0,0 965,960" fill="none" stroke="#EAE2CE" stroke-width="4"/>
      <g id="cobwebs" stroke="#C7BEB0" stroke-width="2" fill="none" stroke-dasharray="320" stroke-dashoffset="320" opacity="0.72">
        <path d="M172,976 L310,976 M172,976 L285,1046 M172,976 L235,1098 M172,976 L172,1126"/><path d="M220,976 Q210,1014 172,1024 M268,976 Q250,1042 172,1074"/>
        <path d="M958,976 L820,976 M958,976 L845,1046 M958,976 L895,1098 M958,976 L958,1126"/><path d="M910,976 Q920,1014 958,1024 M862,976 Q880,1042 958,1074"/>
      </g>
    </svg>
  </div>
  <!-- Office Cut ("A job with no growth") -->
  <div id="act-office" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="plate-bg" src="../assets/plates/bg_office.png" alt="" data-layout-allow-overlap/>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <rect x="595" y="852" width="380" height="68" rx="999" fill="#1E1312" stroke="#E56B55" stroke-width="3"/><text x="785" y="896" text-anchor="middle" fill="#FF9885" font-family="Lora,serif" font-weight="700" font-size="30" letter-spacing="2">NO GROWTH</text>
      <path id="flatline-wave" d="M652,1108 L692,1095 L732,1118 L774,1098 L816,1115 L858,1100 L900,1112 L978,1106" fill="none" stroke="#6E92B5" stroke-width="5" stroke-linecap="round" stroke-dasharray="400" stroke-dashoffset="400"/>
    </svg>
    ${buildKinematicHumanSvg("off")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}"><rect x="200" y="920" width="790" height="540" rx="28" fill="rgba(255,255,255,0.03)" stroke="#8F9FAD" stroke-width="3.5"/></svg>
  </div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
${RIG_JS_HELPERS}
  initRig('liv', 415, 1218, 1.22);
  initRig('off', 475, 1345, 1.18);

  tl.set(bSel('liv', 'thigh-l'), { rotation: -82 }, 0); tl.set(bSel('liv', 'shin-l'), { rotation: 82 }, 0);
  tl.set(bSel('liv', 'thigh-r'), { rotation: -88 }, 0); tl.set(bSel('liv', 'shin-r'), { rotation: 88 }, 0);
  tl.set(bSel('liv', 'uarm-l'), { rotation: 15 }, 0); tl.set(bSel('liv', 'farm-l'), { rotation: -45 }, 0);
  tl.set(bSel('liv', 'uarm-r'), { rotation: -20 }, 0); tl.set(bSel('liv', 'farm-r'), { rotation: -85 }, 0);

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
<title>Scene 03 — +1% Better Than Yesterday Montage (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; color:#F5F0E6; font-family:'Be Vietnam Pro',sans-serif; }
  .act-layer { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; }
  .plate-bg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; object-fit:cover; display:block; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  .montage-hud { position:absolute; top:275px; left:120px; width:840px; display:flex; flex-direction:column; align-items:center; gap:14px; z-index:16; }
  .plus-one { font-family:'Lora',serif; font-weight:700; font-size:96px; line-height:1.04; color:#F2C14E; text-shadow:0 4px 20px rgba(0,0,0,0.75); }
  .montage-pill-wrap { position:relative; width:460px; height:58px; display:flex; align-items:center; justify-content:center; }
  .montage-pill { position:absolute; padding:10px 28px; border-radius:999px; background:#1B1611; border:2px solid #E5A93C; color:#F5F0E6; font-family:'Be Vietnam Pro',sans-serif; font-weight:800; font-size:23px; letter-spacing:0.08em; white-space:nowrap; }
</style>
<div id="root" data-composition-id="scene-03-montage" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="3.85" data-layout-allow-overflow>
  <!-- Beat 1: Training -->
  <div id="m-gym" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <defs><radialGradient id="gymGlow" cx="50%" cy="48%" r="52%"><stop offset="0%" stop-color="#E5A93C" stop-opacity="0.20"/><stop offset="100%" stop-color="#12100E" stop-opacity="0"/></radialGradient></defs>
      <rect width="${WIDTH}" height="${HEIGHT}" fill="#12100E"/><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#gymGlow)"/><rect x="0" y="1310" width="1080" height="610" fill="#1C1712"/>
    </svg>
    ${buildKinematicHumanSvg("gym")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <g id="lifter-bar"><line x1="250" y1="816" x2="830" y2="816" stroke="#C7BEB0" stroke-width="12" stroke-linecap="round"/><rect x="256" y="756" width="38" height="120" rx="8" fill="#E5A93C"/><rect x="302" y="771" width="28" height="90" rx="6" fill="#8C6E3B"/><rect x="786" y="756" width="38" height="120" rx="8" fill="#E5A93C"/><rect x="750" y="771" width="28" height="90" rx="6" fill="#8C6E3B"/></g>
    </svg>
  </div>
  <!-- Beat 2: Building My Business -->
  <div id="m-biz" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <rect width="${WIDTH}" height="${HEIGHT}" fill="#12100E"/><rect x="0" y="1310" width="1080" height="610" fill="#1C1712"/>
      <rect x="365" y="545" width="600" height="430" rx="18" fill="#EAE2CE" stroke="#C8922A" stroke-width="4"/><text x="665" y="608" text-anchor="middle" fill="#3B2808" font-family="Lora,serif" font-weight="700" font-size="34">MY BUSINESS</text>
      <rect x="400" y="646" width="132" height="56" rx="8" fill="#F2C14E" stroke="#C8922A" stroke-width="2"/><text x="466" y="683" text-anchor="middle" fill="#3B2808" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="22">PLAN</text>
      <rect x="400" y="724" width="132" height="56" rx="8" fill="#F2C14E" stroke="#C8922A" stroke-width="2"/><text x="466" y="761" text-anchor="middle" fill="#3B2808" font-family="Be Vietnam Pro,sans-serif" font-weight="800" font-size="22">BUILD</text>
      <path id="biz-chart-line" d="M555,905 L645,880 L725,860 L815,795 L935,680" fill="none" stroke="#C8922A" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="600" stroke-dashoffset="600"/>
    </svg>
    ${buildKinematicHumanSvg("biz")}
  </div>
  <!-- Beat 3: Morning Run -->
  <div id="m-run" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="plate-bg" src="../assets/plates/bg_sunrise.png" alt="" data-layout-allow-overlap/>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}"><g id="run-road-lines" stroke="#E5A93C" stroke-width="5" stroke-dasharray="64,54" opacity="0.65"><line x1="0" y1="1380" x2="1400" y2="1380"/></g></svg>
    ${buildKinematicHumanSvg("run")}
  </div>
  <div class="montage-hud" data-layout-allow-overlap data-layout-allow-occlusion>
    <div class="plus-one" data-layout-allow-overlap data-layout-allow-occlusion>+1%</div>
    <div class="montage-pill-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
      <div id="pill-gym" class="montage-pill" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>TRAINING</div>
      <div id="pill-biz" class="montage-pill" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>BUILDING MY BUSINESS</div>
      <div id="pill-run" class="montage-pill" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>MORNING RUN</div>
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
  initRig('gym', 540, 1085, 1.28);
  initRig('biz', 270, 1075, 1.28);
  initRig('run', 495, 1185, 1.32);

  // Beat 1: 0.0 -> 1.22s local
  tl.set(q('#m-gym'), { opacity: 1 }, 0); tl.set(q('#pill-gym'), { opacity: 1 }, 0);
  tl.set(bSel('gym', 'uarm-l'), { rotation: 135 }, 0); tl.set(bSel('gym', 'farm-l'), { rotation: 35 }, 0);
  tl.set(bSel('gym', 'uarm-r'), { rotation: -135 }, 0); tl.set(bSel('gym', 'farm-r'), { rotation: -35 }, 0);
  tl.set(bSel('gym', 'thigh-l'), { rotation: 16 }, 0); tl.set(bSel('gym', 'shin-l'), { rotation: -6 }, 0);
  tl.set(bSel('gym', 'thigh-r'), { rotation: -16 }, 0); tl.set(bSel('gym', 'shin-r'), { rotation: 6 }, 0);
  tl.set(q('#gym-eyes-open'), { opacity: 0 }, 0); tl.set(q('#gym-eyes-focus'), { opacity: 1 }, 0);
  tl.set(q('#gym-mouth-flat'), { opacity: 0 }, 0); tl.set(q('#gym-mouth-smile'), { opacity: 1 }, 0);
  movePelvis('gym', { y: 1118, duration: 0.20, ease: 'power2.in' }, 0.05);
  tl.to(q('#lifter-bar'), { y: 34, duration: 0.20, ease: 'power2.in' }, 0.05);
  movePelvis('gym', { y: 1072, duration: 0.38, ease: 'back.out(1.6)' }, 0.25);
  tl.to(q('#lifter-bar'), { y: -14, duration: 0.38, ease: 'back.out(1.6)' }, 0.25);
  tl.set(q('#m-gym'), { opacity: 0 }, 1.22); tl.set(q('#pill-gym'), { opacity: 0 }, 1.22);

  // Beat 2: 1.22 -> 2.45s local
  tl.set(q('#m-biz'), { opacity: 1 }, 1.22); tl.set(q('#pill-biz'), { opacity: 1 }, 1.22);
  tl.set(bSel('biz', 'uarm-l'), { rotation: 18 }, 1.22); tl.set(bSel('biz', 'farm-l'), { rotation: -26 }, 1.22);
  tl.set(bSel('biz', 'uarm-r'), { rotation: -95 }, 1.22); tl.set(bSel('biz', 'farm-r'), { rotation: -18 }, 1.22);
  tl.set(bSel('biz', 'thigh-l'), { rotation: 12 }, 1.22); tl.set(bSel('biz', 'thigh-r'), { rotation: -14 }, 1.22);
  tl.set(q('#biz-mouth-flat'), { opacity: 0 }, 1.22); tl.set(q('#biz-mouth-smile'), { opacity: 1 }, 1.22);
  tl.to(q('#biz-chart-line'), { strokeDashoffset: 0, duration: 0.88, ease: 'power2.out' }, 1.30);
  tl.to(bSel('biz', 'uarm-r'), { rotation: -135, duration: 0.88, ease: 'power2.out' }, 1.30);
  tl.set(q('#m-biz'), { opacity: 0 }, 2.45); tl.set(q('#pill-biz'), { opacity: 0 }, 2.45);

  // Beat 3: 2.45 -> 3.85s local (Sinusoidal Multi-Joint Run!)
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
  movePelvis('run', { y: 1168, duration: 0.11, yoyo: true, repeat: 9, ease: 'sine.inOut' }, 2.48);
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
<title>Scene 04 — Climb Out Victory & Follow End-Card (60fps)</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; color:#F5F0E6; font-family:'Be Vietnam Pro',sans-serif; }
  .act-layer { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; }
  .plate-bg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; object-fit:cover; display:block; }
  svg.full-svg { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; display:block; }
  .end-card-wrap { position:absolute; top:670px; left:140px; width:800px; background:#181410; border:2.5px solid #E5A93C; border-radius:24px; padding:40px 44px; display:flex; align-items:center; gap:32px; z-index:16; }
  .end-avatar { width:128px; height:128px; border-radius:999px; background:#12100E; border:2.5px solid #E5A93C; display:flex; flex-direction:column; align-items:center; justify-content:center; flex-shrink:0; }
  .end-avatar-txt { font-family:'Lora',serif; font-weight:700; font-size:32px; color:#E5A93C; line-height:1.05; }
  .end-meta { display:flex; flex-direction:column; align-items:flex-start; gap:18px; flex:1; }
  .end-channel { font-family:'Lora',serif; font-weight:700; font-size:30px; color:#F5F0E6; line-height:1.25; }
  .follow-btn { position:relative; width:300px; height:66px; border-radius:999px; background:#E5A93C; border:2px solid #E5A93C; display:flex; align-items:center; justify-content:center; }
  .follow-btn-done { position:absolute; inset:0; border-radius:999px; background:#231D15; border:2px solid #E5A93C; display:flex; align-items:center; justify-content:center; gap:10px; color:#E5A93C; font-family:'Be Vietnam Pro',sans-serif; font-weight:800; font-size:25px; }
  .follow-label { color:#12100E; font-family:'Be Vietnam Pro',sans-serif; font-weight:800; font-size:26px; }
</style>
<div id="root" data-composition-id="scene-04-climb-cta" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="9.85" data-layout-allow-overflow>
  <!-- Climb Out Victory -->
  <div id="act-climb" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <img class="plate-bg" src="../assets/plates/bg_living.png" alt="" data-layout-allow-overlap/>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <g id="climb-sunburst" opacity="0" data-layout-allow-overflow><g opacity="0.22">${sunburstPolygons(855, 1140, 960, 14)}</g></g>
      <ellipse cx="435" cy="960" rx="295" ry="30" fill="rgba(255,255,255,0.03)" stroke="#9A8F7D" stroke-width="2.5"/>
      <line x1="435" y1="640" x2="210" y2="715" stroke="#C8922A" stroke-width="2.5"/><line x1="435" y1="640" x2="660" y2="715" stroke="#C8922A" stroke-width="2.5"/><circle cx="435" cy="640" r="7" fill="#E5A93C"/>
      <rect x="138" y="710" width="594" height="84" rx="14" fill="#EAE2CE" stroke="#C8922A" stroke-width="3.5"/><text x="435" y="765" text-anchor="middle" fill="#3B2808" font-family="Lora,serif" font-weight="700" font-size="38" letter-spacing="4">COMFORT ZONE</text>
      <rect x="140" y="960" width="590" height="450" rx="28" fill="rgba(255,255,255,0.03)" stroke="#C7BEB0" stroke-width="3.5"/>
      <path d="M140,960 A295,30 0 0,0 730,960" fill="none" stroke="#EAE2CE" stroke-width="4"/>
    </svg>
    ${buildKinematicHumanSvg("clm")}
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}">
      <g id="victory-sparkles" opacity="0" fill="#F2C14E"><path d="M745,985 L751,1003 L769,1009 L751,1015 L745,1033 L739,1015 L721,1009 L739,1003 Z"/><path d="M965,975 L970,989 L984,994 L970,999 L965,1013 L960,999 L946,994 L960,989 Z"/></g>
    </svg>
  </div>
  <!-- End-Card Follow CTA -->
  <div id="act-endcard" class="act-layer" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion>
    <svg class="full-svg" viewBox="0 0 ${WIDTH} ${HEIGHT}"><defs><radialGradient id="cardGlow" cx="50%" cy="44%" r="48%"><stop offset="0%" stop-color="#E5A93C" stop-opacity="0.16"/><stop offset="100%" stop-color="#12100E" stop-opacity="0"/></radialGradient></defs><rect width="${WIDTH}" height="${HEIGHT}" fill="#12100E"/><rect width="${WIDTH}" height="${HEIGHT}" fill="url(#cardGlow)"/></svg>
    <div id="end-card-box" class="end-card-wrap" data-layout-allow-overlap data-layout-allow-occlusion>
      <div class="end-avatar" data-layout-allow-overlap data-layout-allow-occlusion><svg width="46" height="32" viewBox="0 0 46 32"><path d="M4,28 L8,8 L18,18 L23,4 L28,18 L38,8 L42,28 Z" fill="#E5A93C"/></svg><div class="end-avatar-txt" data-layout-allow-overlap data-layout-allow-occlusion>+1%</div></div>
      <div class="end-meta" data-layout-allow-overlap data-layout-allow-occlusion>
        <div class="end-channel" data-layout-allow-overlap data-layout-allow-occlusion>Dark-Gold Parables</div>
        <div id="follow-btn" class="follow-btn" data-layout-allow-overlap data-layout-allow-occlusion>
          <span id="follow-txt-pre" class="follow-label" data-layout-allow-overlap data-layout-allow-occlusion>+ Follow</span>
          <div id="follow-done" class="follow-btn-done" style="opacity:0;" data-layout-allow-overlap data-layout-allow-occlusion><span>Following</span><svg width="26" height="26" viewBox="0 0 26 26"><path id="follow-check" d="M5,13 L11,19 L21,7" fill="none" stroke="#E5A93C" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="30" stroke-dashoffset="30"/></svg></div>
        </div>
      </div>
    </div>
    <svg id="cta-cursor" width="60" height="60" viewBox="0 0 60 60" style="position:absolute;left:720px;top:940px;opacity:0;z-index:20;" data-layout-allow-overlap><path d="M12,6 L12,46 L22,36 L30,52 L37,48 L29,32 L44,32 Z" fill="#F5F0E6" stroke="#12100E" stroke-width="3" stroke-linejoin="round"/></svg>
  </div>
</div>
<script>
(function(){
  window.__timelines = window.__timelines || {};
  const root = document.getElementById('root');
  const q = (s) => root.querySelector(s);
  const tl = gsap.timeline({ paused: true });
${RIG_JS_HELPERS}
  initRig('clm', 460, 1235, 1.24);
  tl.set(bSel('clm', 'uarm-l'), { rotation: 125 }, 0); tl.set(bSel('clm', 'farm-l'), { rotation: 22 }, 0);
  tl.set(bSel('clm', 'uarm-r'), { rotation: -125 }, 0); tl.set(bSel('clm', 'farm-r'), { rotation: -22 }, 0);
  tl.set(bSel('clm', 'thigh-l'), { rotation: 10 }, 0); tl.set(bSel('clm', 'thigh-r'), { rotation: -10 }, 0);
  tl.set(q('#clm-mouth-flat'), { opacity: 0 }, 0); tl.set(q('#clm-mouth-smile'), { opacity: 1 }, 0);
  tl.set(q('#climb-sunburst'), { opacity: 0, rotation: 0, svgOrigin: '855 1140' }, 0);

  tl.to(q('#act-climb'), { opacity: 1, duration: 0.22 }, 0.10);
  movePelvis('clm', { x: 700, y: 970, duration: 0.48, ease: 'power2.out' }, 0.28);
  tl.to(bSel('clm', 'thigh-r'), { rotation: -50, duration: 0.48, ease: 'power2.out' }, 0.28);
  tl.to(bSel('clm', 'shin-r'), { rotation: 72, duration: 0.48, ease: 'power2.out' }, 0.28);
  movePelvis('clm', { x: 855, y: 1245, duration: 0.46, ease: 'power2.in' }, 0.76);
  tl.to(bSel('clm', 'thigh-r'), { rotation: -12, duration: 0.46, ease: 'power2.in' }, 0.76);
  tl.to(bSel('clm', 'shin-r'), { rotation: 0, duration: 0.46, ease: 'power2.in' }, 0.76);
  tl.to(bSel('clm', 'thigh-l'), { rotation: 12, duration: 0.46, ease: 'power2.in' }, 0.76);
  movePelvis('clm', { y: 1270, duration: 0.10, ease: 'power2.out' }, 1.22);
  movePelvis('clm', { y: 1240, duration: 0.35, ease: 'elastic.out(1, 0.5)' }, 1.32);
  tl.to(bSel('clm', 'uarm-l'), { rotation: 146, duration: 0.35, ease: 'back.out(1.6)' }, 1.26);
  tl.to(bSel('clm', 'uarm-r'), { rotation: -146, duration: 0.35, ease: 'back.out(1.6)' }, 1.26);
  tl.to(bSel('clm', 'farm-l'), { rotation: 12, duration: 0.35 }, 1.26); tl.to(bSel('clm', 'farm-r'), { rotation: -12, duration: 0.35 }, 1.26);
  tl.to(q('#climb-sunburst'), { opacity: 1, duration: 0.40 }, 1.30);
  tl.to(q('#climb-sunburst'), { rotation: 64, svgOrigin: '855 1140', duration: 4.1, ease: 'none' }, 1.30);
  tl.fromTo(q('#victory-sparkles'), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1.1, duration: 0.45, ease: 'back.out(1.6)' }, 1.45);
  tl.to(q('#act-climb'), { opacity: 0, duration: 0.35 }, 5.20);

  tl.to(q('#act-endcard'), { opacity: 1, duration: 0.35 }, 5.35);
  tl.fromTo(q('#end-card-box'), { y: 26, scale: 0.96 }, { y: 0, scale: 1, duration: 0.45, ease: 'power2.out' }, 5.45);
  tl.to(q('#cta-cursor'), { opacity: 1, duration: 0.20 }, 6.45);
  tl.to(q('#cta-cursor'), { x: -165, y: -125, duration: 0.65, ease: 'power2.inOut' }, 6.65);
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
// SUB-COMP 5: captions.html — Box-Free Word-by-Word Floating Lora Captions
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
  const wt = p.words.map((w, wi) => `tl.fromTo(q('#w-${pi}-${wi}'),{opacity:0,y:8},{opacity:1,y:0,duration:0.14,ease:'power2.out'},${w[1].toFixed(2)});`).join(" ");
  return `tl.set(q('#phr-${pi}'),{opacity:1},${p.s.toFixed(2)}); ${wt} tl.to(q('#phr-${pi}'),{opacity:0,duration:0.14,ease:'power1.in'},${(p.e - 0.14).toFixed(2)});`;
}).join("\n  ");

const captionsCompHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>Box-Free Word-by-Word Floating Serif Captions</title>
<script src="../assets/vendor/gsap.min.js"></script>
</head>
<body>
<template>
<style>
${fontCss("../assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  #root { position:relative; width:${WIDTH}px; height:${HEIGHT}px; overflow:hidden; background:transparent; pointer-events:none; }
  .cap-band { position:absolute; left:130px; width:820px; top:1165px; height:175px; display:flex; align-items:center; justify-content:center; }
  .cap-phrase { position:absolute; inset:0; display:flex; flex-wrap:wrap; align-items:center; align-content:center; justify-content:center; gap:0.12em 0.26em; opacity:0; font-family:'Lora',serif; font-weight:700; font-size:44px; line-height:1.32; text-align:center; color:#F5F0E6; text-shadow:0 2px 6px #000000,0 5px 18px rgba(0,0,0,0.94); }
  .w { display:inline-block; }
  .w.g { color:#E5A93C; }
  .w.c { color:#FF8D78; }
</style>
<div id="root" data-composition-id="captions-overlay" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="${DURATION}" data-layout-allow-overlap data-layout-allow-occlusion>
  <div class="cap-band" data-layout-allow-overlap data-layout-allow-occlusion>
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
  { id: "end_channel", type: "string", label: "Tên kênh End-Card", default: "Dark-Gold Parables" },
  { id: "cta_btn", type: "string", label: "Nút kêu gọi (CTA)", default: "+ Follow" },
  { id: "bg_obsidian", type: "color", label: "Màu nền đêm (Obsidian)", default: "#12100E" },
  { id: "accent_gold", type: "color", label: "Màu vàng nhấn (Gold)", default: "#E5A93C" },
];

const indexHtml = `<!doctype html>
<html lang="en" data-composition-variables='${JSON.stringify(vars)}'>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=${WIDTH}, height=${HEIGHT}" />
<title>Dark-Gold Storytelling 9:16 (60fps) — Hũ Gạo & Vùng An Toàn</title>
<style>
${fontCss("assets/")}
  * { box-sizing:border-box; margin:0; padding:0; }
  html, body { width:100%; height:100%; overflow:hidden; background:#12100E; font-family:'Be Vietnam Pro',sans-serif; }
  #root { position:relative; width:100%; height:100%; overflow:hidden; background:#12100E; }
  .clip[data-composition-src] { position:absolute; inset:0; width:${WIDTH}px; height:${HEIGHT}px; }
</style>
<script src="assets/vendor/gsap.min.js"></script>
</head>
<body>
<div id="root" data-composition-id="main" data-width="${WIDTH}" data-height="${HEIGHT}" data-fps="${FPS}" data-duration="${DURATION}">
  <div id="slot-s1" class="clip" data-Common-Name="Hồi 1-2: Hũ Gạo 60fps" data-composition-id="scene-01-jar" data-composition-src="compositions/scene-01-jar.html" data-start="0.00" data-duration="38.20" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-s2" class="clip" data-Common-Name="Hồi 3: Comfort Zone & Office" data-composition-id="scene-02-comfort" data-composition-src="compositions/scene-02-comfort.html" data-start="37.80" data-duration="9.90" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-s3" class="clip" data-Common-Name="Hồi 4A: +1% Montage" data-composition-id="scene-03-montage" data-composition-src="compositions/scene-03-montage.html" data-start="47.50" data-duration="3.85" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-s4" class="clip" data-Common-Name="Hồi 4B: Climb Out & Follow CTA" data-composition-id="scene-04-climb-cta" data-composition-src="compositions/scene-04-climb-cta.html" data-start="51.15" data-duration="9.85" data-track-index="0" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
  <div id="slot-cap" class="clip" data-Common-Name="Phụ đề Lora Hiện Từng Từ" data-composition-id="captions-overlay" data-composition-src="compositions/captions.html" data-start="0.00" data-duration="${DURATION.toFixed(2)}" data-track-index="1" data-width="${WIDTH}" data-height="${HEIGHT}"></div>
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
console.log(JSON.stringify({ status: "ok", fps: FPS, subCompositions: 5, phrases: PHRASES.length, sfx: packedSfx.length }, null, 2));

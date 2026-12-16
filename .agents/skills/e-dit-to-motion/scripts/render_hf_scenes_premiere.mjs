import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, statSync, readdirSync } from 'node:fs';
import { join, extname, basename, resolve, dirname } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import http from 'node:http';

function getArg(name, defVal = null) {
  const idx = process.argv.indexOf(name);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : defVal;
}

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log(
    'Usage: node render_hf_scenes_premiere.mjs --project <dir> --out-dir <Media/Scenes> ' +
      '[--cache-dir <D:\\cache\\...>] [--fps auto|30|60|30000/1001] [--scale auto|1|2] ' +
      '[--cap-workers 6] [--enc-workers 3] [--hf-parallel 3] [--hf-workers 4] [--all-prores] [--force-alpha a,b] [--force-opaque c,d] ' +
      '[--manifest <manifest.json>]'
  );
  process.exit(0);
}

const projDir = resolve(getArg('--project'));
const outDir = resolve(getArg('--out-dir'));
const projName = basename(projDir);
const workCacheDir = resolve(getArg('--cache-dir', `D:/cache/${projName}/premiere_scenes`));
const capWorkers = Math.max(1, parseInt(getArg('--cap-workers', '6'), 10));
const encWorkers = Math.max(1, parseInt(getArg('--enc-workers', '3'), 10));
const hfParallel = Math.max(1, parseInt(getArg('--hf-parallel', '3'), 10));
const hfWorkers = Math.max(1, parseInt(getArg('--hf-workers', '4'), 10));
const allProres = process.argv.includes('--all-prores');
const forceAlpha = new Set((getArg('--force-alpha', '') || '').split(',').map((s) => s.trim()).filter(Boolean));
const forceOpaque = new Set((getArg('--force-opaque', '') || '').split(',').map((s) => s.trim()).filter(Boolean));
const manifestPath = getArg('--manifest') ? resolve(getArg('--manifest')) : join(outDir, '_scenes_manifest.json');
const resumeExisting = process.argv.includes('--resume-existing');

function findNpxSubpath(relSubpath) {
  const roots = ['D:/cache/npm-cache/_npx'];
  for (const r of roots) {
    if (!existsSync(r)) continue;
    try {
      for (const ent of readdirSync(r, { withFileTypes: true })) {
        if (!ent.isDirectory()) continue;
        const cand = join(r, ent.name, 'node_modules', relSubpath);
        if (existsSync(cand)) return cand;
      }
    } catch {}
  }
  return null;
}

const require = createRequire(import.meta.url);
const puppeteerCandidates = [
  'D:/cache/npm-cache/_npx/ac3b1248114d4dbf/node_modules/puppeteer-core',
  findNpxSubpath('puppeteer-core'),
  join(projDir, 'node_modules/puppeteer-core'),
].filter(Boolean);
const puppeteerPath = puppeteerCandidates.find((p) => existsSync(p)) || 'puppeteer-core';
const puppeteer = require(puppeteerPath);

const chromeCandidates = [
  'D:/cache/hyperframes/chrome/chrome-headless-shell/win64-152.0.7977.30/chrome-headless-shell-win64/chrome-headless-shell.exe',
  'D:/cache/puppeteer/chrome/win64-131.0.6778.204/chrome-win64/chrome.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
];
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) throw new Error('Chrome executable not found in expected paths!');

const hfFramesCache = 'D:/cache/hf-render-cache';
function resolveHfCli() {
  const fixed = 'D:/cache/npm-cache/_npx/ac3b1248114d4dbf/node_modules/hyperframes/dist/cli.js';
  if (existsSync(fixed)) return fixed;
  return findNpxSubpath('hyperframes/dist/cli.js');
}

function decodeHtmlEntities(str) {
  return String(str)
    .replace(/&quot;/g, '"')
    .replace(/&#34;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

function getAttr(tag, attrName) {
  const re = new RegExp(`\\b${attrName}\\s*=\\s*(?:"([^"]*)"|'([^']*)')`, 'i');
  const m = tag.match(re);
  if (!m) return null;
  return decodeHtmlEntities(m[1] !== undefined ? m[1] : m[2]);
}

function parseFpsSpec(rawFps) {
  const s = String(rawFps || '30').trim();
  if (s.includes('/')) {
    const [n, d] = s.split('/').map(Number);
    if (n > 0 && d > 0) {
      return { fpsNum: Math.round(n / 1000) || Math.round(n / d), isNtsc: d === 1001, fps: n / d, fpsExpr: `${n}/${d}` };
    }
  }
  const f = parseFloat(s);
  if (Math.abs(f - 29.97) < 0.015) return { fpsNum: 30, isNtsc: true, fps: 30000 / 1001, fpsExpr: '30000/1001' };
  if (Math.abs(f - 59.94) < 0.015) return { fpsNum: 60, isNtsc: true, fps: 60000 / 1001, fpsExpr: '60000/1001' };
  if (Math.abs(f - 23.976) < 0.015) return { fpsNum: 24, isNtsc: true, fps: 24000 / 1001, fpsExpr: '24000/1001' };
  const n = Math.max(1, Math.round(f || 30));
  return { fpsNum: n, isNtsc: false, fps: n, fpsExpr: String(n) };
}

function parseTopVideoIntervals(html) {
  const intervals = [];
  const vidRe = /<video\b[^>]*>/gi;
  let vm;
  while ((vm = vidRe.exec(html)) !== null) {
    const tag = vm[0];
    const st = parseFloat(getAttr(tag, 'data-start') || '0');
    const dur = parseFloat(getAttr(tag, 'data-duration') || '0');
    const tr = parseInt(getAttr(tag, 'data-track-index') ?? getAttr(tag, 'data-track') ?? '0', 10);
    if (dur > 0) intervals.push({ start: st, end: st + dur, track: tr });
  }
  return intervals;
}

function hasOpaqueBackgroundCss(rawSceneHtml) {
  const rootMatch = rawSceneHtml.match(/(?:#root|\.shot-layer)\s*\{([^}]*)\}/gi) || [];
  for (const blk of rootMatch) {
    const bg = blk.match(/background(?:-color)?\s*:\s*([^;!}]+)/i);
    if (bg) {
      const v = bg[1].trim().toLowerCase();
      if (v && !v.includes('transparent') && v !== 'none' && !/^rgba\([^)]*,\s*0(?:\.0+)?\s*\)$/.test(v)) {
        return true;
      }
    }
  }
  return false;
}

function detectAlphaFromPngs(pngPaths) {
  const uniq = Array.from(new Set(pngPaths.filter((p) => p && existsSync(p))));
  if (!uniq.length) return false;
  const py =
    'import sys; from PIL import Image; ' +
    'print("1" if any(Image.open(p).convert("RGBA").getextrema()[3][0] < 250 for p in sys.argv[1:]) else "0")';
  const r = spawnSync('python', ['-c', py, ...uniq], { encoding: 'utf8' });
  if (r.status !== 0) {
    throw new Error(`Alpha detection Python check failed: ${r.stderr}`);
  }
  return r.stdout.trim() === '1';
}

function runCommandAsync(cmd, args, opts = {}) {
  return new Promise((resolvePromise, reject) => {
    const needShell = process.platform === 'win32' && /\.(cmd|bat)$/i.test(cmd);
    const p = spawn(cmd, args, { stdio: ['ignore', 'pipe', 'pipe'], ...(needShell ? { shell: true } : {}), ...opts });
    let out = '', err = '';
    p.stdout.on('data', (c) => { out += c.toString(); });
    p.stderr.on('data', (c) => { err += c.toString(); });
    p.on('close', (code) => (code === 0 ? resolvePromise({ out, err }) : reject(new Error(`${cmd} failed (${code}):\n${err || out}`))));
  });
}

async function encodeProResAlpha(ffconcatPath, outMov, frames, fpsExpr) {
  await runCommandAsync('ffmpeg', [
    '-y', '-hide_banner', '-loglevel', 'error', '-threads', '3',
    '-f', 'concat', '-safe', '0', '-i', ffconcatPath,
    '-vf', `scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le,fps=${fpsExpr}`,
    '-frames:v', String(frames),
    '-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le',
    '-alpha_bits', '16', '-qscale:v', '11', '-vendor', 'apl0',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', fpsExpr, '-an', outMov,
  ]);
  const chk = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=pix_fmt,width,height', '-of', 'json', outMov], { encoding: 'utf8' });
  const st = JSON.parse(chk.stdout).streams[0];
  if (!['yuva444p10le', 'yuva444p12le'].includes(st.pix_fmt)) {
    throw new Error(`Alpha missing in ${outMov}: ${st.pix_fmt}`);
  }
  return st;
}

async function encodeH264Opaque(ffconcatPath, outMp4, frames, fpsExpr, gopFps) {
  const commonIn = [
    '-y', '-hide_banner', '-loglevel', 'error', '-threads', '3',
    '-f', 'concat', '-safe', '0', '-i', ffconcatPath,
    '-vf', `scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,fps=${fpsExpr}`,
    '-frames:v', String(frames),
    '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
    '-r', fpsExpr, '-an',
  ];
  try {
    await runCommandAsync('ffmpeg', [
      ...commonIn, '-c:v', 'h264_nvenc', '-preset', 'p4', '-cq', '14', '-g', String(gopFps), '-bf', '0', '-movflags', '+faststart', outMp4,
    ]);
  } catch {
    await runCommandAsync('ffmpeg', [
      ...commonIn, '-c:v', 'libx264', '-preset', 'fast', '-crf', '14', '-g', String(gopFps), '-bf', '0', '-threads', '0', '-movflags', '+faststart', outMp4,
    ]);
  }
  const chk = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=pix_fmt,width,height', '-of', 'json', outMp4], { encoding: 'utf8' });
  return JSON.parse(chk.stdout).streams[0];
}

function getHyperframesResolutionFlag(baseW, baseH, capScale) {
  if (Math.round(capScale) !== 2) return null;
  if (baseW === 1920 && baseH === 1080) return 'landscape-4k';
  if (baseW === 1080 && baseH === 1920) return 'portrait-4k';
  if (baseW === 1080 && baseH === 1080) return 'square-4k';
  return null;
}

mkdirSync(outDir, { recursive: true });
rmSync(workCacheDir, { recursive: true, force: true });
mkdirSync(workCacheDir, { recursive: true });

const startTimeMs = Date.now();
const indexHtml = readFileSync(join(projDir, 'index.html'), 'utf8');
let hfConfig = {};
const hfConfigPath = join(projDir, 'hyperframes.json');
if (existsSync(hfConfigPath)) {
  try {
    hfConfig = JSON.parse(readFileSync(hfConfigPath, 'utf8'));
  } catch {}
}

const mainTagMatch =
  indexHtml.match(/<div\b[^>]*data-composition-id="main"[^>]*>/i) ||
  indexHtml.match(/<div\b[^>]*id="(?:main|root)"[^>]*>/i);
const mainTag = mainTagMatch ? mainTagMatch[0] : '';

const baseW = parseInt(getArg('--width') || getAttr(mainTag, 'data-width') || String(hfConfig.width || 1920), 10);
const baseH = parseInt(getArg('--height') || getAttr(mainTag, 'data-height') || String(hfConfig.height || 1080), 10);

const fpsArg = getArg('--fps', 'auto');
const fpsSpec = parseFpsSpec(fpsArg === 'auto' ? (getAttr(mainTag, 'data-fps') || hfConfig.fps || 30) : fpsArg);
const { fpsNum: FPS_NUM, isNtsc: IS_NTSC, fps: FPS, fpsExpr: FPS_EXPR } = fpsSpec;

const scaleArg = getArg('--scale', 'auto');
const capScale = scaleArg !== 'auto' ? parseFloat(scaleArg) : 1;
const outW = Math.round(baseW * capScale);
const outH = Math.round(baseH * capScale);
console.log(`Smart Hybrid Scene Export: ${baseW}x${baseH} @ ${capScale}x -> ${outW}x${outH}, fps=${FPS_EXPR}`);

let compVars = [];
const varsMatch =
  indexHtml.match(/\bdata-composition-variables='([\s\S]*?)'/i) ||
  indexHtml.match(/\bdata-composition-variables="([\s\S]*?)"/i);
if (varsMatch) {
  try {
    compVars = JSON.parse(decodeHtmlEntities(varsMatch[1]));
  } catch (err) {
    console.warn('Warning: Could not parse data-composition-variables:', err.message);
  }
}
const textVars = Object.fromEntries(compVars.filter((v) => v.type === 'string').map((v) => [v.id, v.default]));
const cssVarLines = compVars.filter((v) => v.type === 'color').map((v) => `--${v.id}: ${v.default};`).join(' ');

// Collect inline @font-face & stylesheet links from index.html head
const headMatch = indexHtml.match(/<head\b[^>]*>([\s\S]*?)<\/head>/i);
const headHtml = headMatch ? headMatch[1] : '';
const fontFaceBlocks = (headHtml.match(/@font-face\s*\{[^}]+\}/gi) || []).join('\n').replace(
  /url\(\s*(['"]?)(?:\.\.\/)?(assets|audio|vendor)\//gi,
  'url($1/$2/'
);
const headCssLinks = [];
const linkRe = /<link\b[^>]*rel=["']stylesheet["'][^>]*href=["']([^"']+)["'][^>]*>/gi;
let lm;
while ((lm = linkRe.exec(headHtml)) !== null) {
  const href = lm[1].replace(/^(?:\.\.\/)?(assets|audio|vendor)\//i, '/$1/');
  if (!/fonts-subcomp\.css/i.test(href)) headCssLinks.push(href);
}
if (existsSync(join(projDir, 'assets', 'fonts', 'fonts-root.css')) && !headCssLinks.includes('/assets/fonts/fonts-root.css')) {
  headCssLinks.unshift('/assets/fonts/fonts-root.css');
}

const topVideos = parseTopVideoIntervals(indexHtml);
const tagRegex = /<div\b[^>]*data-composition-src="([^"]+)"[^>]*>/gi;
const scenes = [];
let m;
while ((m = tagRegex.exec(indexHtml)) !== null) {
  const tag = m[0];
  const srcRel = decodeHtmlEntities(m[1]).replace(/\\/g, '/');
  const id = getAttr(tag, 'data-composition-id') || basename(srcRel, extname(srcRel));
  const start = parseFloat(getAttr(tag, 'data-start') || '0');
  const duration = parseFloat(getAttr(tag, 'data-duration') || '0');
  const trackIdx = parseInt(getAttr(tag, 'data-track-index') ?? getAttr(tag, 'data-track') ?? '1', 10);
  const label = getAttr(tag, 'data-label') || getAttr(tag, 'data-Common-Name') || id;
  if (!(duration > 0)) continue;
  const rawHtml = readFileSync(join(projDir, srcRel), 'utf8');
  const isHeavyRuntime = /<video\b/i.test(rawHtml) || /THREE\.|three(?:\.min)?\.js/i.test(rawHtml) || /lottie/i.test(rawHtml);
  const overlapsLowerVideo = topVideos.some((v) => v.track < trackIdx && v.start < start + duration && v.end > start);
  const opaqueBg = hasOpaqueBackgroundCss(rawHtml);
  scenes.push({
    id,
    file: srcRel,
    start,
    duration,
    frames: Math.max(1, Math.round(duration * FPS)),
    track: Number.isNaN(trackIdx) ? 1 : trackIdx,
    label,
    rawHtml,
    isHeavyRuntime,
    overlapsLowerVideo,
    opaqueBg,
  });
}

if (!scenes.length) {
  console.log('No mounted sub-composition scenes found in index.html.');
  writeFileSync(
    manifestPath,
    JSON.stringify({ sequence: { width: outW, height: outH, fps: FPS_NUM, ntsc: IS_NTSC, fps_expr: FPS_EXPR }, scenes: [] }, null, 2),
    'utf8'
  );
  rmSync(workCacheDir, { recursive: true, force: true });
  process.exit(0);
}

const localGsapCandidates = [
  join(projDir, 'assets', 'vendor', 'gsap.min.js'),
  join(projDir, 'vendor', 'gsap.min.js'),
  'D:/cache/hf-render-cache/gsap.min.js',
];
const gsapSrcPath = localGsapCandidates.find((p) => existsSync(p));
let gsapJs;
if (gsapSrcPath) {
  gsapJs = readFileSync(gsapSrcPath, 'utf8');
} else {
  gsapJs = await (await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js')).text();
  mkdirSync('D:/cache/hf-render-cache', { recursive: true });
  writeFileSync('D:/cache/hf-render-cache/gsap.min.js', gsapJs, 'utf8');
}

function probeExistingScene(sc, modeHint) {
  const tryOrder = modeHint === 'alpha' ? ['mov'] : modeHint === 'opaque' ? ['mp4'] : ['mov', 'mp4'];
  for (const ext of tryOrder) {
    const fp = join(outDir, `${sc.id}.${ext}`);
    if (!existsSync(fp)) continue;
    const chk = spawnSync(
      'ffprobe',
      ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=codec_name,pix_fmt,width,height,nb_frames', '-of', 'json', fp],
      { encoding: 'utf8' }
    );
    if (chk.status !== 0) continue;
    try {
      const st = (JSON.parse(chk.stdout).streams || [])[0];
      if (!st) continue;
      const nf = Number(st.nb_frames);
      if (Number(st.width) !== outW || Number(st.height) !== outH || !Number.isFinite(nf) || nf < sc.frames || nf > sc.frames + 2) continue;
      if (ext === 'mov' && ['yuva444p10le', 'yuva444p12le'].includes(st.pix_fmt)) {
        return { fp, mode: 'alpha', codec: 'prores_4444' };
      }
      if (ext === 'mp4' && st.codec_name === 'h264') {
        return { fp, mode: 'opaque', codec: 'h264_cfr' };
      }
    } catch {}
  }
  return null;
}

const allPureScenes = scenes.filter((s) => !s.isHeavyRuntime);
const allHeavyScenes = scenes.filter((s) => s.isHeavyRuntime);
const pureScenes = [];
const heavyScenes = [];
for (const sc of allPureScenes) {
  const hint = (allProres || forceAlpha.has(sc.id)) ? 'alpha' : (forceOpaque.has(sc.id) ? 'opaque' : 'auto');
  const prev = resumeExisting ? probeExistingScene(sc, hint) : null;
  if (prev) {
    sc.outputPath = prev.fp;
    sc.mode = prev.mode;
    sc.codec = prev.codec;
    console.log(`[Resume Pure] ${basename(prev.fp)} (${sc.frames}f, ${sc.codec})`);
  } else {
    pureScenes.push(sc);
  }
}
for (const sc of allHeavyScenes) {
  const isAlpha = allProres || forceAlpha.has(sc.id) || (!forceOpaque.has(sc.id) && sc.overlapsLowerVideo && !sc.opaqueBg);
  const prev = resumeExisting ? probeExistingScene(sc, isAlpha ? 'alpha' : 'opaque') : null;
  if (prev) {
    sc.outputPath = prev.fp;
    sc.mode = prev.mode;
    sc.codec = prev.codec;
    console.log(`[Resume Heavy] ${basename(prev.fp)} (${sc.frames}f, ${sc.codec})`);
  } else {
    heavyScenes.push(sc);
  }
}
console.log(`Found ${scenes.length} scenes: ${pureScenes.length} Puppeteer HTML/SVG to render, ${heavyScenes.length} HyperFrames video/3D/Lottie to render (${scenes.length - pureScenes.length - heavyScenes.length} resumed).`);

// 1. Capture & Smart-Encode Pure HTML/SVG/Caption Scenes
if (pureScenes.length > 0) {
  const buildSceneHtml = (sceneRelPath, sceneId) => {
    const raw = readFileSync(join(projDir, sceneRelPath), 'utf8');
    const tplMatch = raw.match(/<template\b[^>]*>([\s\S]*?)<\/template>/i);
    let inner = tplMatch ? tplMatch[1] : raw;
    inner = inner
      .replace(/<link\b[^>]*fonts-subcomp\.css[^>]*>/gi, '')
      .replace(/(["'(])(?:\.\.\/)?(assets|audio|vendor)\//gi, '$1/$2/');
    const cssLinksHtml = headCssLinks.map((h) => `<link rel="stylesheet" href="${h}" />`).join('');
    return `<!doctype html><html lang="vi"><head><meta charset="UTF-8" />${cssLinksHtml}<script>${gsapJs}</script><style>:root{${cssVarLines}}${fontFaceBlocks}*{box-sizing:border-box;margin:0;padding:0;}html,body{width:${baseW}px;height:${baseH}px;background:transparent!important;overflow:hidden;position:relative;}#root{width:${baseW}px;height:${baseH}px;position:relative;overflow:hidden;}</style></head><body><script>window.__timelines={};</script>${inner}<script>(function(){const vars=${JSON.stringify(textVars)};document.querySelectorAll('[data-var-text]').forEach(el=>{const k=el.getAttribute('data-var-text');if(k&&Object.prototype.hasOwnProperty.call(vars,k))el.textContent=vars[k];});})();window.__sceneTl=(window.__timelines&&window.__timelines[${JSON.stringify(sceneId)}])||Object.values(window.__timelines||{})[0];window.__getTweenWindows=function(){const tl=window.__sceneTl;if(!tl||typeof tl.getChildren!=='function')return[];const toRoot=(c,t)=>{let p=c.parent;while(p&&p!==tl){const ts=(typeof p.timeScale==='function'&&p.timeScale())||1;t=(typeof p.startTime==='function'?p.startTime():0)+t/ts;p=p.parent;}return t;};return tl.getChildren(true,true,false).filter(c=>typeof c.startTime==='function'&&typeof c.endTime==='function').map(c=>{const s=toRoot(c,c.startTime());const e=toRoot(c,c.endTime());return{start:Math.min(s,e),end:Math.max(s,e)};}).filter(w=>Number.isFinite(w.start));};window.__seekScene=function(t){if(window.__sceneTl&&typeof window.__sceneTl.seek==='function')window.__sceneTl.seek(t,false);};</script></body></html>`;
  };

  const MIME = {
    '.html': 'text/html; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.woff2': 'font/woff2',
    '.svg': 'image/svg+xml',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.webp': 'image/webp',
    '.json': 'application/json',
  };

  const server = http.createServer((req, res) => {
    const p = decodeURIComponent((req.url || '/').split('?')[0]);
    if (p.startsWith('/__scene/')) {
      const rest = p.slice('/__scene/'.length);
      const qIdx = rest.indexOf('::');
      const relPath = qIdx >= 0 ? rest.slice(0, qIdx) : rest;
      const scObj = pureScenes.find((s) => s.file === relPath);
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(buildSceneHtml(relPath, scObj ? scObj.id : ''));
      return;
    }
    const relAsset = p.replace(/^\/+/, '');
    const fp = join(projDir, relAsset);
    if (existsSync(fp) && statSync(fp).isFile()) {
      res.writeHead(200, { 'Content-Type': MIME[extname(fp).toLowerCase()] || 'application/octet-stream' });
      res.end(readFileSync(fp));
      return;
    }
    res.writeHead(404);
    res.end();
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    args: [
      '--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=d3d11',
      '--enable-gpu-rasterization', '--enable-zero-copy', '--ignore-gpu-blocklist', '--font-render-hinting=none',
    ],
  });

  const hasBeVietnam = /Be Vietnam Pro/i.test(indexHtml) || existsSync(join(projDir, 'assets', 'fonts', 'fonts-root.css'));
  const capQueue = [...pureScenes];
  let capDone = 0;
  await Promise.all(
    Array.from({ length: Math.min(capWorkers, pureScenes.length) }, async () => {
      while (capQueue.length > 0) {
        const sc = capQueue.shift();
        if (!sc) break;
        const page = await browser.newPage();
        await page.setViewport({ width: baseW, height: baseH, deviceScaleFactor: capScale });
        await page.goto(`http://127.0.0.1:${port}/__scene/${encodeURIComponent(sc.file).replace(/%2F/g, '/')}`, {
          waitUntil: 'networkidle0',
          timeout: 60000,
        });
        await page.evaluate(async (checkViet) => {
          if (!document.fonts) return;
          if (checkViet) {
            await Promise.allSettled([
              document.fonts.load('700 24px "Be Vietnam Pro"'),
              document.fonts.load('900 48px "Be Vietnam Pro"'),
              document.fonts.load('700 20px "JetBrains Mono"'),
            ]);
          }
          await document.fonts.ready;
        }, hasBeVietnam || /Be Vietnam Pro/i.test(sc.rawHtml));

        let windows = await page.evaluate(() => window.__getTweenWindows());
        if (windows.length === 0 && /@keyframes|animation:|onUpdate\s*:/.test(sc.rawHtml)) {
          windows = [{ start: 0, end: sc.duration }];
        }
        const frameFiles = new Array(sc.frames);
        let lastPng = null, lastDone = -1;
        for (let f = 0; f < sc.frames; f++) {
          const lt = f / FPS;
          let inTw = false, comp = 0;
          for (const w of windows) {
            if (lt >= w.start - 0.05 && lt <= w.end + 0.05) inTw = true;
            if (lt > w.end + 0.05) comp++;
          }
          if (f === 0 || f === sc.frames - 1 || inTw || comp !== lastDone || !lastPng) {
            const pngPath = join(workCacheDir, `${sc.id}-f${String(f).padStart(5, '0')}.png`);
            await page.evaluate((t) => {
              window.__seekScene(t);
              return new Promise((r) => requestAnimationFrame(() => r()));
            }, lt);
            await page.screenshot({ path: pngPath, type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: baseW, height: baseH } });
            lastPng = pngPath;
            lastDone = comp;
          }
          frameFiles[f] = lastPng;
        }
        sc.samplePngs = [frameFiles[0], frameFiles[Math.floor(frameFiles.length / 2)], frameFiles[frameFiles.length - 1]];

        const lines = ['ffconcat version 1.0'];
        let prev = 0, runStart = 0;
        for (let f = 1; f <= sc.frames; f++) {
          if (f === sc.frames || frameFiles[f] !== frameFiles[runStart]) {
            const dur = (f / FPS - prev).toFixed(6);
            prev += Number(dur);
            lines.push(`file '${frameFiles[runStart].replace(/\\/g, '/')}'`, `duration ${dur}`);
            runStart = f;
          }
        }
        lines.push(`file '${frameFiles[sc.frames - 1].replace(/\\/g, '/')}'`);
        sc.ffconcatPath = join(workCacheDir, `${sc.id}.ffconcat`);
        writeFileSync(sc.ffconcatPath, lines.join('\n'), 'utf8');
        await page.close();
        capDone++;
        console.log(`[Capture ${capDone}/${pureScenes.length}] ${sc.id} (${sc.frames}f)`);
      }
    })
  );
  await browser.close();
  server.close();

  const encQueue = [...pureScenes];
  let encDone = 0;
  await Promise.all(
    Array.from({ length: Math.min(encWorkers, pureScenes.length) }, async () => {
      while (encQueue.length > 0) {
        const sc = encQueue.shift();
        if (!sc) break;
        const isAlpha = allProres || forceAlpha.has(sc.id) || (!forceOpaque.has(sc.id) && detectAlphaFromPngs(sc.samplePngs));
        if (isAlpha) {
          const outMov = join(outDir, `${sc.id}.mov`);
          await encodeProResAlpha(sc.ffconcatPath, outMov, sc.frames, FPS_EXPR);
          sc.outputPath = outMov;
          sc.mode = 'alpha';
          sc.codec = 'prores_4444';
          encDone++;
          console.log(`[Encode ${encDone}/${pureScenes.length}] ${sc.id}.mov (ProRes Alpha, ${(statSync(outMov).size / 1e6).toFixed(2)} MB)`);
        } else {
          const outMp4 = join(outDir, `${sc.id}.mp4`);
          await encodeH264Opaque(sc.ffconcatPath, outMp4, sc.frames, FPS_EXPR, FPS_NUM);
          sc.outputPath = outMp4;
          sc.mode = 'opaque';
          sc.codec = 'h264_cfr';
          encDone++;
          console.log(`[Encode ${encDone}/${pureScenes.length}] ${sc.id}.mp4 (H.264 CFR, ${(statSync(outMp4).size / 1e6).toFixed(2)} MB)`);
        }
      }
    })
  );
}

// 2. Render Heavy Embedded-<video> / Three.js / Lottie Sub-Compositions via HyperFrames CLI (parallel pool)
const escapeHtmlAttr = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/'/g, '&#39;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const varsHtmlAttr = compVars.length ? ` data-composition-variables='${escapeHtmlAttr(JSON.stringify(compVars))}'` : '';
const hfTmpDir = 'D:\\cache\\hf-tmp';
mkdirSync(hfTmpDir, { recursive: true });
const hfSpawnEnv = { ...process.env, TEMP: hfTmpDir, TMP: hfTmpDir };

const heavyQueue = [...heavyScenes];
let heavyDone = 0;
let heavyStarted = 0;
await Promise.all(
  Array.from({ length: Math.min(hfParallel, heavyScenes.length) }, async (_, workerIdx) => {
    if (workerIdx > 0) {
      await new Promise((r) => setTimeout(r, workerIdx * 1500));
    }
    while (heavyQueue.length > 0) {
      const sc = heavyQueue.shift();
      if (!sc) break;
      const startIdx = ++heavyStarted;
      const isAlpha = allProres || forceAlpha.has(sc.id) || (!forceOpaque.has(sc.id) && sc.overlapsLowerVideo && !sc.opaqueBg);
      const fmt = isAlpha ? 'mov' : 'mp4';
      const tmpOut = join(workCacheDir, `${sc.id}_hf.${fmt}`);
      const finalOut = join(outDir, `${sc.id}.${fmt}`);
      const sceneCacheDir = join(hfFramesCache, `${projName}_${sc.id}`);
      mkdirSync(sceneCacheDir, { recursive: true });

      let targetCompRel = sc.file;
      let soloAbsPath = null;
      const tplMatch = sc.rawHtml.match(/<template\b[^>]*>([\s\S]*?)<\/template>/i);
      if (tplMatch) {
        const fileDirPosix = dirname(sc.file).replace(/\\/g, '/');
        const depth = fileDirPosix === '.' || !fileDirPosix ? 0 : fileDirPosix.split('/').filter(Boolean).length;
        const relToRoot = '../'.repeat(depth);
        const soloBase = `.hf-solo-${sc.id.replace(/[^a-zA-Z0-9_-]/g, '_')}.html`;
        targetCompRel = fileDirPosix === '.' ? soloBase : `${fileDirPosix}/${soloBase}`;
        soloAbsPath = join(projDir, targetCompRel);

        const soloFonts = fontFaceBlocks.replace(/url\(\s*(['"]?)\/((?:assets|audio|vendor)\/)/gi, `url($1${relToRoot}$2`);
        const soloCssLinks = headCssLinks
          .map((h) => `<link rel="stylesheet" href="${h.replace(/^\/+/, relToRoot)}" />`)
          .join('');
        let soloInner = tplMatch[1].replace(/<link\b[^>]*fonts-subcomp\.css[^>]*>/gi, '');

        const rootTagRe = /<([a-z0-9-]+)\b([^>]*\b(?:id=["']root["']|data-composition-id=)[^>]*)>/i;
        soloInner = soloInner.replace(rootTagRe, (full, tagName, attrs) => {
          let extra = '';
          if (!/\bdata-composition-id\s*=/i.test(attrs)) extra += ` data-composition-id="${sc.id}"`;
          if (!/\bdata-width\s*=/i.test(attrs)) extra += ` data-width="${baseW}"`;
          if (!/\bdata-height\s*=/i.test(attrs)) extra += ` data-height="${baseH}"`;
          if (!/\bdata-fps\s*=/i.test(attrs)) extra += ` data-fps="${FPS_EXPR}"`;
          if (!/\bdata-duration\s*=/i.test(attrs)) extra += ` data-duration="${sc.duration}"`;
          return `<${tagName}${attrs}${extra}>`;
        });

        if (Object.keys(textVars).length > 0) {
          const bindScript = `<script>(function(){const v=${JSON.stringify(textVars)};document.querySelectorAll('[data-var-text]').forEach(el=>{const k=el.getAttribute('data-var-text');if(k&&Object.prototype.hasOwnProperty.call(v,k))el.textContent=v[k];});})();</script>`;
          if (/<script\b/i.test(soloInner)) {
            soloInner = soloInner.replace(/<script\b/i, `${bindScript}<script`);
          } else {
            soloInner += bindScript;
          }
        }

        const soloHtml = `<!doctype html><html lang="vi"${varsHtmlAttr}><head><meta charset="UTF-8" />${soloCssLinks}<script>${gsapJs}</script><style>:root{${cssVarLines}}${soloFonts}*{box-sizing:border-box;margin:0;padding:0;}html,body{width:${baseW}px;height:${baseH}px;background:${isAlpha ? 'transparent' : '#000'};overflow:hidden;position:relative;}#root{width:${baseW}px;height:${baseH}px;position:relative;overflow:hidden;}</style></head><body>${soloInner}</body></html>`;
        writeFileSync(soloAbsPath, soloHtml, 'utf8');
      }

      const hfArgs = [
        'render', projDir,
        '-c', targetCompRel,
        '--fps', FPS_EXPR,
        '--frames-cache-dir', sceneCacheDir,
        '--browser-gpu', '--workers', String(hfWorkers), '--no-low-memory-mode', '--sdr',
        '--format', fmt,
        '--output', tmpOut,
      ];
      if (!isAlpha) hfArgs.push('--gpu', '--crf', '14');
      const resFlag = getHyperframesResolutionFlag(baseW, baseH, capScale);
      if (resFlag) hfArgs.push('--resolution', resFlag);

      console.log(`[HyperFrames Scene ${startIdx}/${heavyScenes.length}] Rendering ${sc.id} (${fmt}, w=${hfWorkers})...`);
      try {
        const resolvedHfCli = resolveHfCli();
        if (resolvedHfCli) {
          await runCommandAsync(process.execPath, [resolvedHfCli, ...hfArgs], { env: hfSpawnEnv });
        } else {
          await runCommandAsync('npx.cmd', ['--yes', 'hyperframes@0.8.181', ...hfArgs], { env: hfSpawnEnv });
        }
      } finally {
        if (soloAbsPath) rmSync(soloAbsPath, { force: true });
        rmSync(sceneCacheDir, { recursive: true, force: true });
      }

      // Strip embedded audio so Premiere audio tracks stay separate without duplication
      await runCommandAsync('ffmpeg', [
        '-y', '-hide_banner', '-loglevel', 'error', '-i', tmpOut, '-c:v', 'copy', '-an', finalOut,
      ]);
      sc.outputPath = finalOut;
      sc.mode = isAlpha ? 'alpha' : 'opaque';
      sc.codec = isAlpha ? 'prores_4444' : 'h264_cfr';
      const doneNum = ++heavyDone;
      console.log(`[HyperFrames Scene ${doneNum}/${heavyScenes.length}] -> ${basename(finalOut)} (${(statSync(finalOut).size / 1e6).toFixed(2)} MB)`);
    }
  })
);

const manifest = {
  project_name: projName,
  sequence: {
    width: outW,
    height: outH,
    fps: FPS_NUM,
    ntsc: IS_NTSC,
    fps_expr: FPS_EXPR,
    exact_fps: FPS,
  },
  scenes: scenes.map((s) => ({
    id: s.id,
    file: s.file,
    label: s.label,
    start: s.start,
    duration: s.duration,
    frames: s.frames,
    track: s.track,
    mode: s.mode,
    codec: s.codec,
    output_path: s.outputPath,
  })),
};
writeFileSync(manifestPath, JSON.stringify(manifest, null, 2), 'utf8');
rmSync(workCacheDir, { recursive: true, force: true });
console.log(`ALL ${scenes.length} SCENES COMPLETE in ${((Date.now() - startTimeMs) / 1000).toFixed(1)}s -> ${manifestPath}`);

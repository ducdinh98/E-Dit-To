import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { spawnSync, spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import http from 'node:http';

const require = createRequire(import.meta.url);
const puppeteer = require('D:/cache/npm-cache/_npx/ac3b1248114d4dbf/node_modules/puppeteer-core');

const projDir = 'F:/App nha lam/motion-video-demo/videos/poco-x8-pro-max';
const compDir = join(projDir, 'compositions');
const assetsDir = join(projDir, 'assets');

const outAlphaDir = 'F:/Poco X8 Pro Max/Premiere-Project/Media/Motion-4K-Alpha';
const workCacheDir = 'D:/cache/poco-x8-pro-max/premiere_alpha_frames';
const gsapCachePath = 'D:/cache/poco-x8-pro-max/render_4k/gsap.min.js';

const chromeCandidates = [
  'D:/cache/hyperframes/chrome/chrome-headless-shell/win64-152.0.7977.30/chrome-headless-shell-win64/chrome-headless-shell.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) throw new Error('Chrome executable not found!');

const FPS = 30;
mkdirSync(outAlphaDir, { recursive: true });
rmSync(workCacheDir, { recursive: true, force: true });
mkdirSync(workCacheDir, { recursive: true });

const startTimeMs = Date.now();

// 1. Parse composition variables & 20 scenes from index.html
const indexHtml = readFileSync(join(projDir, 'index.html'), 'utf8');
const varsMatch = indexHtml.match(/data-composition-variables='([^']+)'/);
const compVars = varsMatch ? JSON.parse(varsMatch[1].replace(/&#39;/g, "'")) : [];
const textVars = Object.fromEntries(compVars.filter((v) => v.type === 'string').map((v) => [v.id, v.default]));
const cssVarLines = compVars.filter((v) => v.type === 'color').map((v) => `--${v.id}: ${v.default};`).join(' ');

const tagRegex = /<div\b[^>]*data-composition-src="compositions\/(scene-\d+\.html)"[^>]*>/g;
const scenes = [];
let m;
while ((m = tagRegex.exec(indexHtml)) !== null) {
  const tag = m[0];
  const file = m[1];
  const idMatch = tag.match(/\bdata-composition-id="([^"]+)"/);
  const startMatch = tag.match(/\bdata-start="([^"]+)"/);
  const durMatch = tag.match(/\bdata-duration="([^"]+)"/);
  if (idMatch && startMatch && durMatch) {
    const start = parseFloat(startMatch[1]);
    const duration = parseFloat(durMatch[1]);
    const frames = Math.round(duration * FPS);
    scenes.push({ id: idMatch[1], file, start, duration, frames });
  }
}
console.log(`Loaded ${scenes.length} scenes for 4K ProRes 4444 Alpha export.`);

// 2. Load GSAP + start local HTTP asset/font server
let gsapJs;
if (existsSync(gsapCachePath)) {
  gsapJs = readFileSync(gsapCachePath, 'utf8');
} else {
  gsapJs = await (await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js')).text();
  writeFileSync(gsapCachePath, gsapJs, 'utf8');
}

function buildStandaloneSceneHtml(sceneFile) {
  const raw = readFileSync(join(compDir, sceneFile), 'utf8');
  const tplMatch = raw.match(/<template>([\s\S]*?)<\/template>/i);
  let inner = tplMatch ? tplMatch[1] : raw;
  inner = inner.replace(/<link\b[^>]*fonts-subcomp\.css[^>]*>/gi, '');
  const varsJson = JSON.stringify(textVars);
  return `<!doctype html>
<html lang="vi">
<head>
  <meta charset="UTF-8" />
  <link rel="stylesheet" href="/assets/fonts/fonts-root.css" />
  <script>${gsapJs}</script>
  <style>
    :root { ${cssVarLines} }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    html, body {
      width: 1920px;
      height: 1080px;
      margin: 0;
      padding: 0;
      background: transparent !important;
      overflow: hidden;
    }
    #root {
      position: relative;
      width: 1920px;
      height: 1080px;
      overflow: hidden;
      background: transparent;
    }
  </style>
</head>
<body>
  <script>window.__timelines = {};</script>
  ${inner}
  <script>
    (function() {
      const vars = ${varsJson};
      document.querySelectorAll('[data-var-text]').forEach(el => {
        const k = el.getAttribute('data-var-text');
        if (k && Object.prototype.hasOwnProperty.call(vars, k)) {
          el.textContent = vars[k];
        }
      });
    })();
    window.__sceneTl = Object.values(window.__timelines)[0];
    window.__getTweenWindows = function() {
      const tl = window.__sceneTl;
      if (!tl) return [];
      return tl.getChildren(true, true, false)
        .filter(c => typeof c.duration === 'function' && c.duration() > 0)
        .map(c => ({ start: c.startTime(), end: c.endTime() }));
    };
    window.__seekScene = function(t) {
      if (window.__sceneTl) window.__sceneTl.seek(t, false);
    };
  </script>
</body>
</html>`;
}

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json',
};

const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || '/').split('?')[0]);
  if (urlPath.startsWith('/__scene/')) {
    const file = urlPath.slice('/__scene/'.length);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(buildStandaloneSceneHtml(file));
    return;
  }
  if (urlPath.startsWith('/assets/')) {
    const rel = urlPath.slice('/assets/'.length);
    const fp = join(assetsDir, rel);
    if (existsSync(fp) && statSync(fp).isFile()) {
      res.writeHead(200, { 'Content-Type': MIME[extname(fp).toLowerCase()] || 'application/octet-stream' });
      res.end(readFileSync(fp));
      return;
    }
  }
  res.writeHead(404);
  res.end('Not found');
});

await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
const { port } = server.address();

// 3. Phase A: 8-Worker GPU Chrome 4K Alpha PNG capture per scene
console.log('Phase A: Capturing 4K Alpha PNG frames across 20 scenes (8 GPU Chrome workers)...');
const browser = await puppeteer.launch({
  executablePath: chromePath,
  args: [
    '--no-sandbox',
    '--disable-setuid-sandbox',
    '--use-gl=angle',
    '--use-angle=d3d11',
    '--enable-gpu-rasterization',
    '--enable-zero-copy',
    '--ignore-gpu-blocklist',
    '--font-render-hinting=none',
  ],
});

let capDone = 0;
async function captureScene(scene) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });
  await page.goto(`http://127.0.0.1:${port}/__scene/${scene.file}`, { waitUntil: 'networkidle0', timeout: 60000 });

  const fontOk = await page.evaluate(async () => {
    if (!document.fonts) return false;
    await Promise.all([
      document.fonts.load('900 48px "Be Vietnam Pro"'),
      document.fonts.load('700 24px "Be Vietnam Pro"'),
      document.fonts.load('800 20px "JetBrains Mono"'),
      document.fonts.ready,
    ]);
    return (
      document.fonts.check('900 48px "Be Vietnam Pro"') &&
      document.fonts.check('800 20px "JetBrains Mono"')
    );
  });
  if (!fontOk) throw new Error(`Font check failed in ${scene.file}`);

  const windows = await page.evaluate(() => window.__getTweenWindows());
  const frameFiles = new Array(scene.frames);
  let lastPng = null;
  let lastDoneCnt = -1;
  let uniq = 0;

  for (let f = 0; f < scene.frames; f++) {
    const localT = f / FPS;
    let inTween = false;
    let doneCnt = 0;
    for (const w of windows) {
      if (localT >= w.start - 0.05 && localT <= w.end + 0.05) inTween = true;
      if (localT > w.end + 0.05) doneCnt++;
    }
    const need = f === 0 || f === scene.frames - 1 || inTween || doneCnt !== lastDoneCnt || !lastPng;
    if (need) {
      const pngPath = join(workCacheDir, `${scene.id}-f${String(f).padStart(5, '0')}.png`);
      await page.evaluate(
        (t) => {
          window.__seekScene(t);
          return new Promise((r) => requestAnimationFrame(() => r()));
        },
        localT
      );
      await page.screenshot({
        path: pngPath,
        type: 'png',
        omitBackground: true,
        clip: { x: 0, y: 0, width: 1920, height: 1080 },
      });
      lastPng = pngPath;
      lastDoneCnt = doneCnt;
      uniq++;
    }
    frameFiles[f] = lastPng;
  }

  // Write scene relative RLE ffconcat (0 .. scene.frames)
  const lines = ['ffconcat version 1.0'];
  let prevTime = 0;
  let runStart = 0;
  for (let f = 1; f <= scene.frames; f++) {
    if (f === scene.frames || frameFiles[f] !== frameFiles[runStart]) {
      const targetTime = f / FPS;
      const segDur = (targetTime - prevTime).toFixed(6);
      prevTime += Number(segDur);
      lines.push(`file '${frameFiles[runStart].replace(/\\/g, '/')}'`);
      lines.push(`duration ${segDur}`);
      runStart = f;
    }
  }
  lines.push(`file '${frameFiles[scene.frames - 1].replace(/\\/g, '/')}'`);
  scene.ffconcatPath = join(workCacheDir, `${scene.id}.ffconcat`);
  writeFileSync(scene.ffconcatPath, lines.join('\n'), 'utf8');

  await page.close();
  capDone++;
  console.log(`[Capture ${capDone}/${scenes.length}] ${scene.id}: ${uniq} unique frames -> ${scene.frames} total frames (${((Date.now() - startTimeMs) / 1000).toFixed(1)}s)`);
}

const capQueue = [...scenes];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (capQueue.length > 0) {
      const s = capQueue.shift();
      if (s) await captureScene(s);
    }
  })
);
await browser.close();
server.close();

// 4. Phase B: Encode 4 ProRes 4444 Alpha .mov clips in parallel
console.log('\nPhase B: Encoding 20 ProRes 4444 Alpha 4K .mov clips (4 parallel workers)...');
let encDone = 0;
async function encodeAlphaMov(scene) {
  const outMov = join(outAlphaDir, `${scene.id}.mov`);
  await new Promise((resolve, reject) => {
    const args = [
      '-y', '-hide_banner', '-loglevel', 'error',
      '-threads', '3',
      '-f', 'concat', '-safe', '0', '-i', scene.ffconcatPath,
      '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le,fps=30',
      '-frames:v', String(scene.frames),
      '-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le',
      '-alpha_bits', '16', '-qscale:v', '11', '-vendor', 'apl0',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709',
      '-r', '30', '-an',
      outMov,
    ];
    const p = spawn('ffmpeg', args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let err = '';
    p.stderr.on('data', (c) => { err += c.toString(); });
    p.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ProRes encode failed on ${scene.id} (code ${code}): ${err}`));
    });
  });
  encDone++;
  const mb = (statSync(outMov).size / 1e6).toFixed(1);
  console.log(`[ProRes 4444 ${encDone}/${scenes.length}] ${scene.id}.mov (${scene.frames}f, ${mb} MB) [${((Date.now() - startTimeMs) / 1000).toFixed(1)}s]`);
}

const encQueue = [...scenes];
await Promise.all(
  Array.from({ length: 4 }, async () => {
    while (encQueue.length > 0) {
      const s = encQueue.shift();
      if (s) await encodeAlphaMov(s);
    }
  })
);

console.log(`\nALL 20 PRORES 4444 ALPHA MOV CLIPS COMPLETE in ${((Date.now() - startTimeMs) / 1000).toFixed(1)}s!`);

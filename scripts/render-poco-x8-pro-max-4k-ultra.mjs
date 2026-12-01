import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import http from 'node:http';
import { SR, wav } from 'file:///C:/Users/Cong%20Duc/.gemini/config/skills/motion-studio/scripts/sound.js';

const require = createRequire(import.meta.url);
const puppeteer = require('D:/cache/npm-cache/_npx/ac3b1248114d4dbf/node_modules/puppeteer-core');

const projDir = 'F:/App nha lam/motion-video-demo/videos/poco-x8-pro-max';
const compDir = join(projDir, 'compositions');
const assetsDir = join(projDir, 'assets');

const workCacheDir = 'D:/cache/poco-x8-pro-max/render_4k';
const framesDir = join(workCacheDir, 'frames_4k');
const progressPath = join(workCacheDir, 'progress_render.json');
const sfxMasterPath = join(workCacheDir, 'sfx-master.wav');
const concatListPath = join(workCacheDir, 'ffconcat_4k.txt');
const transPngPath = join(workCacheDir, 'transparent-4k.png');
const gsapCachePath = join(workCacheDir, 'gsap.min.js');

const masterSourceVideo = join(workCacheDir, 'source_4k.mp4');
const outFinalPath = 'F:/Poco X8 Pro Max/Poco-X8-Pro-Max-Final.mp4';

const chromeCandidates = [
  'D:/cache/hyperframes/chrome/chrome-headless-shell/win64-152.0.7977.30/chrome-headless-shell-win64/chrome-headless-shell.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) throw new Error('Chrome executable not found!');

const ffmpeg = 'ffmpeg';
const FPS = 30;
const TOTAL_DUR = 685.360181;
const TOTAL_FRAMES = Math.round(TOTAL_DUR * FPS); // 20561 exact match
const phase2Only = process.argv.includes('--phase2-only') && existsSync(concatListPath) && existsSync(sfxMasterPath) && existsSync(transPngPath);

if (!phase2Only) {
  rmSync(framesDir, { recursive: true, force: true });
  mkdirSync(framesDir, { recursive: true });
}

const startTimeMs = Date.now();
function writeProgress(state) {
  try {
    writeFileSync(progressPath, JSON.stringify({ startTimeMs, updatedAtMs: Date.now(), totalFrames: TOTAL_FRAMES, ...state }));
  } catch {}
}

if (!phase2Only) {
// 1. Reusable 3840x2160 transparent frame for pass-through segments
console.log('Generating reusable 3840x2160 transparent RGBA frame...');
const tp = spawnSync(ffmpeg, [
  '-y', '-f', 'lavfi',
  '-i', 'color=c=black@0.0:s=3840x2160,format=rgba',
  '-frames:v', '1',
  transPngPath,
], { encoding: 'utf8' });
if (tp.status !== 0) throw new Error('Failed generating transparent-4k.png: ' + tp.stderr);

// 2. Parse composition variables & scenes from index.html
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
  const idMatch = tag.match(/\bid="([^"]+)"/);
  const startMatch = tag.match(/\bdata-start="([^"]+)"/);
  const durMatch = tag.match(/\bdata-duration="([^"]+)"/);
  if (idMatch && startMatch && durMatch) {
    const start = parseFloat(startMatch[1]);
    const duration = parseFloat(durMatch[1]);
    scenes.push({
      id: idMatch[1],
      file,
      start,
      duration,
      startFrame: Math.round(start * FPS),
      endFrame: Math.min(TOTAL_FRAMES, Math.round((start + duration) * FPS)),
    });
  }
}
console.log(`Loaded ${scenes.length} scenes covering ${TOTAL_DUR}s (${TOTAL_FRAMES} frames @ ${FPS}fps).`);

// 3. Mix 20 SFX WAVs into exact 48kHz master WAV at gain 0.35
console.log('Mixing 20 SFX tracks into master WAV...');
{
  const totalSamples = Math.ceil(TOTAL_DUR * SR);
  const masterL = new Float64Array(totalSamples);
  const masterR = new Float64Array(totalSamples);
  const sfxGain = 0.35;

  for (let i = 0; i < scenes.length; i++) {
    const pad = String(i + 1).padStart(2, '0');
    const sfxFile = join(assetsDir, `sfx-s${pad}.wav`);
    if (!existsSync(sfxFile)) continue;
    const buf = readFileSync(sfxFile);
    const dataIdx = buf.indexOf(Buffer.from('data'));
    const dataOffset = dataIdx >= 0 ? dataIdx + 8 : 44;
    const sampleFrames = Math.floor((buf.length - dataOffset) / 4);
    const startSample = Math.round(scenes[i].start * SR);
    for (let j = 0; j < sampleFrames && startSample + j < totalSamples; j++) {
      const off = dataOffset + j * 4;
      masterL[startSample + j] += (buf.readInt16LE(off) / 32768) * sfxGain;
      masterR[startSample + j] += (buf.readInt16LE(off + 2) / 32768) * sfxGain;
    }
  }
  for (let k = 0; k < totalSamples; k++) {
    if (masterL[k] > 0.98) masterL[k] = 0.98;
    if (masterL[k] < -0.98) masterL[k] = -0.98;
    if (masterR[k] > 0.98) masterR[k] = 0.98;
    if (masterR[k] < -0.98) masterR[k] = -0.98;
  }
  writeFileSync(sfxMasterPath, wav([masterL, masterR]));
  console.log('Saved synced SFX master WAV:', sfxMasterPath);
}

// 4. Load GSAP (cached in D:\cache) + build standalone scene HTML + local HTTP server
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
    const html = buildStandaloneSceneHtml(file);
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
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
console.log(`Local asset/font server listening at http://127.0.0.1:${port}`);

// 5. Phase 1: Parallel 8-Worker GPU Chrome 4K Capture
console.log('Launching 8-Worker HeadlessChrome with Hardware GPU at 4K (3840x2160)...');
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

const frameToFile = new Array(TOTAL_FRAMES).fill(transPngPath);
let capturedUniqueCount = 0;
let processedSceneFrames = 0;
let completedScenes = 0;
const captureStartMs = Date.now();

async function renderSceneWorker(scene) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1920, height: 1080, deviceScaleFactor: 2 });
  await page.goto(`http://127.0.0.1:${port}/__scene/${scene.file}`, {
    waitUntil: 'networkidle0',
    timeout: 60000,
  });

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
  if (!fontOk) {
    throw new Error(`Font assertion failed in ${scene.file}!`);
  }

  const windows = await page.evaluate(() => window.__getTweenWindows());
  let lastUniquePngPath = null;
  let lastCompletedCount = -1;
  let sceneUnique = 0;

  for (let f = scene.startFrame; f < scene.endFrame; f++) {
    const globalT = f / FPS;
    const localT = Math.max(0, globalT - scene.start);

    let inActiveTween = false;
    let completedCount = 0;
    for (const w of windows) {
      if (localT >= w.start - 0.05 && localT <= w.end + 0.05) inActiveTween = true;
      if (localT > w.end + 0.05) completedCount++;
    }

    const needCapture =
      f === scene.startFrame ||
      f === scene.endFrame - 1 ||
      inActiveTween ||
      completedCount !== lastCompletedCount ||
      lastUniquePngPath === null;

    if (needCapture) {
      const pngPath = join(framesDir, `${scene.id}-f${String(f).padStart(6, '0')}.png`);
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
      lastUniquePngPath = pngPath;
      lastCompletedCount = completedCount;
      sceneUnique++;
      capturedUniqueCount++;
    }

    frameToFile[f] = lastUniquePngPath;
    processedSceneFrames++;
  }

  await page.close();
  completedScenes++;
  const elapsed = ((Date.now() - captureStartMs) / 1000).toFixed(1);
  console.log(`[${completedScenes}/${scenes.length}] ${scene.file}: ${sceneUnique} unique 4K frames (${elapsed}s)`);
}

const CONCURRENCY = 8;
const queue = [...scenes];
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length > 0) {
      const s = queue.shift();
      if (!s) break;
      await renderSceneWorker(s);
    }
  })
);
await browser.close();
server.close();

const captureElapsedSec = ((Date.now() - captureStartMs) / 1000).toFixed(1);
console.log(`Phase 1 complete: ${capturedUniqueCount} unique 4K frames across ${scenes.length} scenes in ${captureElapsedSec}s.`);

// 6. Zero-drift ffconcat schedule for 20,561 frames
{
  const lines = ['ffconcat version 1.0'];
  let prevTime = 0;
  let runStart = 0;
  for (let f = 1; f <= TOTAL_FRAMES; f++) {
    if (f === TOTAL_FRAMES || frameToFile[f] !== frameToFile[runStart]) {
      const targetTime = f / FPS;
      const segDur = (targetTime - prevTime).toFixed(6);
      prevTime += Number(segDur);
      lines.push(`file '${frameToFile[runStart].replace(/\\/g, '/')}'`);
      lines.push(`duration ${segDur}`);
      runStart = f;
    }
  }
  lines.push(`file '${frameToFile[TOTAL_FRAMES - 1].replace(/\\/g, '/')}'`);
  writeFileSync(concatListPath, lines.join('\n'), 'utf8');
  console.log(`Saved ffconcat schedule with ${(lines.length - 2) / 2} RLE segments.`);
}
} else {
  console.log('Reusing pre-captured 4K overlay frames & ffconcat_4k.txt (--phase2-only)...');
}

// 7. Phase 2: Full-GPU CUDA overlay_cuda + h264_nvenc 4K 30fps Encode straight to Final path
console.log('Starting Phase 2: CUDA overlay_cuda + h264_nvenc 4K 30fps ->', outFinalPath);
const encodeStartMs = Date.now();

const ffArgs = [
  '-y',
  '-reinit_filter', '0',
  '-hwaccel', 'cuda',
  '-thread_queue_size', '64',
  '-i', masterSourceVideo,
  '-reinit_filter', '0',
  '-threads', '12',
  '-thread_queue_size', '64',
  '-f', 'concat',
  '-safe', '0',
  '-i', concatListPath,
  '-thread_queue_size', '64',
  '-i', sfxMasterPath,
  '-filter_complex',
  '[0:v]format=yuv420p[bg];[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,fps=30[ov];[bg][ov]overlay=0:0:eof_action=pass,format=yuv420p[vout];[0:a]aresample=48000,volume=1.0[a0];[2:a]aresample=48000,volume=1.0[a1];[a0][a1]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]',
  '-map', '[vout]',
  '-map', '[aout]',
  '-c:v', 'h264_nvenc',
  '-preset', 'p5',
  '-tune', 'hq',
  '-rc', 'vbr',
  '-cq', '17',
  '-b:v', '45M',
  '-maxrate', '68M',
  '-bufsize', '96M',
  '-profile:v', 'high',
  '-colorspace', 'bt709',
  '-color_primaries', 'bt709',
  '-color_trc', 'bt709',
  '-r', '30',
  '-c:a', 'aac',
  '-b:a', '256k',
  '-ar', '48000',
  '-ac', '2',
  '-shortest',
  '-movflags', '+faststart',
  outFinalPath,
];

await new Promise((resolve, reject) => {
  const proc = spawn(ffmpeg, ffArgs, { stdio: ['ignore', 'pipe', 'pipe'] });
  let tailErr = '';
  let lastLogSec = 0;
  proc.stderr.on('data', (chunk) => {
    const str = chunk.toString();
    tailErr = (tailErr + str).slice(-4000);
    const fMatch = str.match(/frame=\s*(\d+)/);
    const fpsMatch = str.match(/fps=\s*([\d.]+)/);
    if (fMatch) {
      const doneF = parseInt(fMatch[1], 10);
      const encFps = fpsMatch ? parseFloat(fpsMatch[1]) : 0;
      const nowSec = Math.floor((Date.now() - encodeStartMs) / 1000);
      if (nowSec >= lastLogSec + 5 || doneF >= TOTAL_FRAMES) {
        lastLogSec = nowSec;
        const pct = ((doneF / TOTAL_FRAMES) * 100).toFixed(1);
        console.log(`Encode: ${doneF}/${TOTAL_FRAMES} (${pct}%) @ ${encFps} fps [${nowSec}s]`);
      }
      writeProgress({ phase: 'encode_cuda', doneFrames: doneF, encFps });
    }
  });
  proc.on('close', (code) => {
    if (code === 0) resolve();
    else reject(new Error(`FFmpeg CUDA encode failed (code ${code}):\n${tailErr}`));
  });
});

writeProgress({ phase: 'complete', doneFrames: TOTAL_FRAMES, isCompleted: true });
console.log(`ALL DONE in ${((Date.now() - startTimeMs) / 1000).toFixed(1)}s! Output: ${outFinalPath} (${statSync(outFinalPath).size} bytes)`);

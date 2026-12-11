import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, basename, dirname, resolve } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import http from 'node:http';
import { SR, wav } from '../../motion-studio/scripts/sound.js';

function getArg(name, defVal = null) {
  const idx = process.argv.indexOf(name);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : defVal;
}

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('Usage: node render_4k_ultra.mjs --project <dir> --source <source_4k.mp4> --output <final.mp4> [--cache-dir <D:\\cache\\...>] [--sfx-gain 0.35] [--concurrency 8] [--phase2-only]');
  process.exit(0);
}

const projDir = resolve(getArg('--project'));
const masterSourceVideo = resolve(getArg('--source'));
const outFinalPath = resolve(getArg('--output'));
const projName = basename(projDir);
const workCacheDir = resolve(getArg('--cache-dir', `D:/cache/${projName}/render_4k`));
const sfxGain = parseFloat(getArg('--sfx-gain', '0.35'));
const CONCURRENCY = parseInt(getArg('--concurrency', '8'), 10);
const phase2Flag = process.argv.includes('--phase2-only');

const compDir = join(projDir, 'compositions');
const assetsDir = join(projDir, 'assets');
const framesDir = join(workCacheDir, 'frames_4k');
const sfxMasterPath = join(workCacheDir, 'sfx-master.wav');
const concatListPath = join(workCacheDir, 'ffconcat_4k.txt');
const transPngPath = join(workCacheDir, 'transparent-4k.png');
const gsapCachePath = join(workCacheDir, 'gsap.min.js');

const require = createRequire(import.meta.url);
const puppeteer = require('D:/cache/npm-cache/_npx/ac3b1248114d4dbf/node_modules/puppeteer-core');
const chromeCandidates = [
  'D:/cache/hyperframes/chrome/chrome-headless-shell/win64-152.0.7977.30/chrome-headless-shell-win64/chrome-headless-shell.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) throw new Error('Chrome executable not found!');

const probe = spawnSync('ffprobe', [
  '-v', 'error', '-select_streams', 'v:0',
  '-show_entries', 'stream=width,height,r_frame_rate,nb_frames,duration:stream_tags=rotate:stream_side_data=rotation',
  '-of', 'json', masterSourceVideo,
], { encoding: 'utf8' });
if (probe.status !== 0) throw new Error('ffprobe failed on ' + masterSourceVideo);
const vStream = JSON.parse(probe.stdout).streams[0];
const [rNum, rDen = 1] = String(vStream.r_frame_rate || '30/1').split('/').map(Number);
const FPS_EXPR = rDen === 1 ? String(rNum) : `${rNum}/${rDen}`;
const FPS = rNum / rDen;
const TOTAL_FRAMES = parseInt(vStream.nb_frames, 10) || Math.round(parseFloat(vStream.duration) * FPS);
const TOTAL_DUR = TOTAL_FRAMES / FPS;
let rawW = parseInt(vStream.width, 10) || 3840;
let rawH = parseInt(vStream.height, 10) || 2160;
const rotRaw = (vStream.tags && vStream.tags.rotate) || (vStream.side_data_list && vStream.side_data_list.find((s) => s.rotation !== undefined)?.rotation) || 0;
const rotDeg = ((Math.round(Number(rotRaw)) % 360) + 360) % 360;
const outW = (rotDeg === 90 || rotDeg === 270) ? rawH : rawW;
const outH = (rotDeg === 90 || rotDeg === 270) ? rawW : rawH;

const phase2Only = phase2Flag && existsSync(concatListPath) && existsSync(sfxMasterPath) && existsSync(transPngPath);
mkdirSync(workCacheDir, { recursive: true });
mkdirSync(dirname(outFinalPath), { recursive: true });
if (!phase2Only) {
  rmSync(framesDir, { recursive: true, force: true });
  mkdirSync(framesDir, { recursive: true });
}

const startTimeMs = Date.now();
const indexHtml = readFileSync(join(projDir, 'index.html'), 'utf8');
let hfConfig = {};
const hfConfigPath = join(projDir, 'hyperframes.json');
if (existsSync(hfConfigPath)) {
  try {
    hfConfig = JSON.parse(readFileSync(hfConfigPath, 'utf8'));
  } catch {}
}
const htmlWMatch = indexHtml.match(/\bdata-width="(\d+)"/i);
const htmlHMatch = indexHtml.match(/\bdata-height="(\d+)"/i);
const baseW = parseInt(getArg('--width', htmlWMatch ? htmlWMatch[1] : String(hfConfig.width || (outH > outW ? 1080 : 1920))), 10);
const baseH = parseInt(getArg('--height', htmlHMatch ? htmlHMatch[1] : String(hfConfig.height || (outH > outW ? 1920 : 1080))), 10);
const capScale = outW / baseW;
const fontsCssPath = join(assetsDir, 'fonts', 'fonts-root.css');
const hasBrandFonts = existsSync(fontsCssPath) && /Be Vietnam Pro/i.test(readFileSync(fontsCssPath, 'utf8'));
console.log(`Overlay match: HTML ${baseW}x${baseH} @ ${capScale}x -> ${outW}x${outH}`);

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

if (!phase2Only) {
  const tp = spawnSync('ffmpeg', ['-y', '-f', 'lavfi', '-i', `color=c=black@0.0:s=${outW}x${outH},format=rgba`, '-frames:v', '1', transPngPath], { encoding: 'utf8' });
  if (tp.status !== 0) throw new Error('transparent-4k.png failed: ' + tp.stderr);

  const totalSamples = Math.ceil(TOTAL_DUR * SR);
  const masterL = new Float64Array(totalSamples);
  const masterR = new Float64Array(totalSamples);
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
    masterL[k] = Math.max(-0.98, Math.min(0.98, masterL[k]));
    masterR[k] = Math.max(-0.98, Math.min(0.98, masterR[k]));
  }
  writeFileSync(sfxMasterPath, wav([masterL, masterR]));

  const gsapJs = existsSync(gsapCachePath)
    ? readFileSync(gsapCachePath, 'utf8')
    : await (await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js')).text();
  if (!existsSync(gsapCachePath)) writeFileSync(gsapCachePath, gsapJs, 'utf8');

  const buildSceneHtml = (sceneFile) => {
    const raw = readFileSync(join(compDir, sceneFile), 'utf8');
    const tplMatch = raw.match(/<template>([\s\S]*?)<\/template>/i);
    let inner = (tplMatch ? tplMatch[1] : raw).replace(/<link\b[^>]*fonts-subcomp\.css[^>]*>/gi, '');
    return `<!doctype html><html lang="vi"><head><meta charset="UTF-8" /><link rel="stylesheet" href="/assets/fonts/fonts-root.css" /><script>${gsapJs}</script><style>:root{${cssVarLines}}*{box-sizing:border-box;margin:0;padding:0;}html,body,#root{width:${baseW}px;height:${baseH}px;background:transparent!important;overflow:hidden;position:relative;}</style></head><body><script>window.__timelines={};</script>${inner}<script>(function(){const vars=${JSON.stringify(textVars)};document.querySelectorAll('[data-var-text]').forEach(el=>{const k=el.getAttribute('data-var-text');if(k&&Object.prototype.hasOwnProperty.call(vars,k))el.textContent=vars[k];});})();window.__sceneTl=Object.values(window.__timelines)[0];window.__getTweenWindows=function(){const tl=window.__sceneTl;return tl?tl.getChildren(true,true,false).filter(c=>typeof c.duration==='function'&&c.duration()>0).map(c=>({start:c.startTime(),end:c.endTime()})):[];};window.__seekScene=function(t){if(window.__sceneTl)window.__sceneTl.seek(t,false);};</script></body></html>`;
  };

  const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg' };
  const server = http.createServer((req, res) => {
    const p = decodeURIComponent((req.url || '/').split('?')[0]);
    if (p.startsWith('/__scene/')) {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(buildSceneHtml(p.slice('/__scene/'.length)));
      return;
    }
    if (p.startsWith('/assets/')) {
      const fp = join(assetsDir, p.slice('/assets/'.length));
      if (existsSync(fp) && statSync(fp).isFile()) {
        res.writeHead(200, { 'Content-Type': MIME[extname(fp).toLowerCase()] || 'application/octet-stream' });
        res.end(readFileSync(fp));
        return;
      }
    }
    res.writeHead(404); res.end();
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  const { port } = server.address();

  const browser = await puppeteer.launch({
    executablePath: chromePath,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--use-gl=angle', '--use-angle=d3d11', '--enable-gpu-rasterization', '--enable-zero-copy', '--ignore-gpu-blocklist', '--font-render-hinting=none'],
  });

  const frameToFile = new Array(TOTAL_FRAMES).fill(transPngPath);
  const queue = [...scenes];
  let doneCnt = 0;
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => {
    while (queue.length > 0) {
      const sc = queue.shift();
      if (!sc) break;
      const page = await browser.newPage();
      await page.setViewport({ width: baseW, height: baseH, deviceScaleFactor: capScale });
      await page.goto(`http://127.0.0.1:${port}/__scene/${sc.file}`, { waitUntil: 'networkidle0', timeout: 60000 });
      const fontOk = await page.evaluate(async (requireBrandFonts) => {
        if (!document.fonts) return false;
        if (requireBrandFonts) {
          await Promise.all([document.fonts.load('900 48px "Be Vietnam Pro"'), document.fonts.load('700 24px "Be Vietnam Pro"'), document.fonts.load('800 20px "JetBrains Mono"'), document.fonts.ready]);
          return document.fonts.check('900 48px "Be Vietnam Pro"') && document.fonts.check('800 20px "JetBrains Mono"');
        }
        await document.fonts.ready;
        return true;
      }, hasBrandFonts);
      if (!fontOk) throw new Error(`Font assertion failed in ${sc.file}`);
      const windows = await page.evaluate(() => window.__getTweenWindows());
      let lastPng = null, lastCompleted = -1, uniq = 0;
      for (let f = sc.startFrame; f < sc.endFrame; f++) {
        const lt = Math.max(0, f / FPS - sc.start);
        let inTw = false, comp = 0;
        for (const w of windows) {
          if (lt >= w.start - 0.05 && lt <= w.end + 0.05) inTw = true;
          if (lt > w.end + 0.05) comp++;
        }
        if (f === sc.startFrame || f === sc.endFrame - 1 || inTw || comp !== lastCompleted || !lastPng) {
          const pngPath = join(framesDir, `${sc.id}-f${String(f).padStart(6, '0')}.png`);
          await page.evaluate((t) => { window.__seekScene(t); return new Promise((r) => requestAnimationFrame(() => r())); }, lt);
          await page.screenshot({ path: pngPath, type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: baseW, height: baseH } });
          lastPng = pngPath; lastCompleted = comp; uniq++;
        }
        frameToFile[f] = lastPng;
      }
      await page.close();
      doneCnt++;
      console.log(`[${doneCnt}/${scenes.length}] ${sc.file}: ${uniq} unique 4K frames`);
    }
  }));
  await browser.close();
  server.close();

  const lines = ['ffconcat version 1.0'];
  let prevTime = 0, runStart = 0;
  for (let f = 1; f <= TOTAL_FRAMES; f++) {
    if (f === TOTAL_FRAMES || frameToFile[f] !== frameToFile[runStart]) {
      const segDur = (f / FPS - prevTime).toFixed(6);
      prevTime += Number(segDur);
      lines.push(`file '${frameToFile[runStart].replace(/\\/g, '/')}'`, `duration ${segDur}`);
      runStart = f;
    }
  }
  lines.push(`file '${frameToFile[TOTAL_FRAMES - 1].replace(/\\/g, '/')}'`);
  writeFileSync(concatListPath, lines.join('\n'), 'utf8');
}

const ffArgs = [
  '-y', '-reinit_filter', '0', '-hwaccel', 'cuda', '-thread_queue_size', '64', '-i', masterSourceVideo,
  '-reinit_filter', '0', '-threads', '12', '-thread_queue_size', '64', '-f', 'concat', '-safe', '0', '-i', concatListPath,
  '-thread_queue_size', '64', '-i', sfxMasterPath,
  '-filter_complex', `[0:v]format=yuv420p[bg];[1:v]scale=out_color_matrix=bt709:out_range=tv,format=yuva420p,fps=${FPS_EXPR}[ov];[bg][ov]overlay=0:0:eof_action=pass,format=yuv420p[vout];[0:a]aresample=48000,volume=1.0[a0];[2:a]aresample=48000,volume=1.0[a1];[a0][a1]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[aout]`,
  '-map', '[vout]', '-map', '[aout]',
  '-c:v', 'h264_nvenc', '-preset', 'p5', '-tune', 'hq', '-rc', 'vbr', '-cq', '17', '-b:v', '45M', '-maxrate', '68M', '-bufsize', '96M', '-profile:v', 'high',
  '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', FPS_EXPR,
  '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-ac', '2', '-shortest', '-movflags', '+faststart', outFinalPath,
];

await new Promise((resolvePromise, reject) => {
  const proc = spawn('ffmpeg', ffArgs, { stdio: ['ignore', 'pipe', 'pipe'] });
  let tailErr = '', lastLog = 0;
  proc.stderr.on('data', (c) => {
    const s = c.toString();
    tailErr = (tailErr + s).slice(-3000);
    const fm = s.match(/frame=\s*(\d+)/);
    if (fm) {
      const now = Math.floor((Date.now() - startTimeMs) / 1000);
      if (now >= lastLog + 10) {
        lastLog = now;
        console.log(`Encode: ${fm[1]}/${TOTAL_FRAMES} [${now}s]`);
      }
    }
  });
  proc.on('close', (code) => (code === 0 ? resolvePromise() : reject(new Error(`FFmpeg failed (${code}):\n${tailErr}`))));
});

console.log(`ALL DONE in ${((Date.now() - startTimeMs) / 1000).toFixed(1)}s -> ${outFinalPath}`);

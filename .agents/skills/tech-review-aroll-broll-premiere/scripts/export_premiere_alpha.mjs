import { mkdirSync, rmSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, extname, basename, resolve } from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import http from 'node:http';

function getArg(name, defVal = null) {
  const idx = process.argv.indexOf(name);
  return idx >= 0 && process.argv[idx + 1] ? process.argv[idx + 1] : defVal;
}

if (process.argv.includes('--help') || process.argv.includes('-h')) {
  console.log('Usage: node export_premiere_alpha.mjs --project <dir> --out-dir <Motion-4K-Alpha> [--cache-dir <D:\\cache\\...>] [--cap-workers 8] [--enc-workers 4] [--fps 30] [--ntsc] [--width 1920] [--height 1080] [--scale 2] [--out-width 3840] [--out-height 2160]');
  process.exit(0);
}

const projDir = resolve(getArg('--project'));
const outAlphaDir = resolve(getArg('--out-dir'));
const projName = basename(projDir);
const workCacheDir = resolve(getArg('--cache-dir', `D:/cache/${projName}/premiere_alpha_frames`));
const capWorkers = parseInt(getArg('--cap-workers', '8'), 10);
const encWorkers = parseInt(getArg('--enc-workers', '4'), 10);

const compDir = join(projDir, 'compositions');
const assetsDir = join(projDir, 'assets');
const gsapCachePath = join(workCacheDir, 'gsap.min.js');

const require = createRequire(import.meta.url);
const puppeteer = require('D:/cache/npm-cache/_npx/ac3b1248114d4dbf/node_modules/puppeteer-core');
const chromeCandidates = [
  'D:/cache/hyperframes/chrome/chrome-headless-shell/win64-152.0.7977.30/chrome-headless-shell-win64/chrome-headless-shell.exe',
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
];
const chromePath = chromeCandidates.find((p) => existsSync(p));
if (!chromePath) throw new Error('Chrome executable not found!');

const fpsNum = parseInt(getArg('--fps', '30'), 10);
const isNtsc = process.argv.includes('--ntsc');
const FPS = isNtsc ? (fpsNum * 1000) / 1001 : fpsNum;
const FPS_EXPR = isNtsc ? `${fpsNum * 1000}/1001` : String(fpsNum);
mkdirSync(outAlphaDir, { recursive: true });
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
const htmlWMatch = indexHtml.match(/\bdata-width="(\d+)"/i);
const htmlHMatch = indexHtml.match(/\bdata-height="(\d+)"/i);
const baseW = parseInt(getArg('--width', htmlWMatch ? htmlWMatch[1] : String(hfConfig.width || 1920)), 10);
const baseH = parseInt(getArg('--height', htmlHMatch ? htmlHMatch[1] : String(hfConfig.height || 1080)), 10);
const outWArg = getArg('--out-width');
const scaleArg = getArg('--scale');
const capScale = scaleArg
  ? parseFloat(scaleArg)
  : outWArg
    ? parseFloat(outWArg) / baseW
    : (Math.max(baseW, baseH) >= 3840 ? 1 : 2);
const outW = Math.round(baseW * capScale);
const outH = Math.round(baseH * capScale);
console.log(`Canvas: logical ${baseW}x${baseH} @ scale ${capScale}x -> ${outW}x${outH} ProRes 4444 Alpha`);

const varsMatch = indexHtml.match(/data-composition-variables='([^']+)'/);
const compVars = varsMatch ? JSON.parse(varsMatch[1].replace(/&#39;/g, "'")) : [];
const textVars = Object.fromEntries(compVars.filter((v) => v.type === 'string').map((v) => [v.id, v.default]));
const cssVarLines = compVars.filter((v) => v.type === 'color').map((v) => `--${v.id}: ${v.default};`).join(' ');
const fontsCssPath = join(assetsDir, 'fonts', 'fonts-root.css');
const hasBrandFonts = existsSync(fontsCssPath) && /Be Vietnam Pro/i.test(readFileSync(fontsCssPath, 'utf8'));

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
    scenes.push({
      id: idMatch[1],
      file,
      start: parseFloat(startMatch[1]),
      duration: parseFloat(durMatch[1]),
      frames: Math.round(parseFloat(durMatch[1]) * FPS),
    });
  }
}

const gsapJs = await (await fetch('https://cdn.jsdelivr.net/npm/gsap@3.14.2/dist/gsap.min.js')).text();
writeFileSync(gsapCachePath, gsapJs, 'utf8');

const buildSceneHtml = (sceneFile) => {
  const raw = readFileSync(join(compDir, sceneFile), 'utf8');
  const tplMatch = raw.match(/<template>([\s\S]*?)<\/template>/i);
  const inner = (tplMatch ? tplMatch[1] : raw).replace(/<link\b[^>]*fonts-subcomp\.css[^>]*>/gi, '');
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

const capQueue = [...scenes];
let capDone = 0;
await Promise.all(Array.from({ length: capWorkers }, async () => {
  while (capQueue.length > 0) {
    const sc = capQueue.shift();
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
    if (!fontOk) throw new Error(`Font check failed in ${sc.file}`);
    const windows = await page.evaluate(() => window.__getTweenWindows());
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
        await page.evaluate((t) => { window.__seekScene(t); return new Promise((r) => requestAnimationFrame(() => r())); }, lt);
        await page.screenshot({ path: pngPath, type: 'png', omitBackground: true, clip: { x: 0, y: 0, width: baseW, height: baseH } });
        lastPng = pngPath; lastDone = comp;
      }
      frameFiles[f] = lastPng;
    }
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
    console.log(`[Capture ${capDone}/${scenes.length}] ${sc.id} (${sc.frames}f)`);
  }
}));
await browser.close();
server.close();

const encQueue = [...scenes];
let encDone = 0;
await Promise.all(Array.from({ length: encWorkers }, async () => {
  while (encQueue.length > 0) {
    const sc = encQueue.shift();
    if (!sc) break;
    const outMov = join(outAlphaDir, `${sc.id}.mov`);
    await new Promise((resolvePromise, reject) => {
      const p = spawn('ffmpeg', [
        '-y', '-hide_banner', '-loglevel', 'error', '-threads', '3',
        '-f', 'concat', '-safe', '0', '-i', sc.ffconcatPath,
        '-vf', `scale=out_color_matrix=bt709:out_range=tv,format=yuva444p10le,fps=${FPS_EXPR}`,
        '-frames:v', String(sc.frames),
        '-c:v', 'prores_ks', '-profile:v', '4444', '-pix_fmt', 'yuva444p10le',
        '-alpha_bits', '16', '-qscale:v', '11', '-vendor', 'apl0',
        '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-r', FPS_EXPR, '-an', outMov,
      ], { stdio: ['ignore', 'pipe', 'pipe'] });
      let err = '';
      p.stderr.on('data', (c) => { err += c.toString(); });
      p.on('close', (code) => (code === 0 ? resolvePromise() : reject(new Error(err))));
    });
    const chk = spawnSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=pix_fmt,width,height', '-of', 'json', outMov], { encoding: 'utf8' });
    const st = JSON.parse(chk.stdout).streams[0];
    if (!['yuva444p10le', 'yuva444p12le'].includes(st.pix_fmt)) throw new Error(`Alpha missing in ${outMov}: ${st.pix_fmt}`);
    encDone++;
    console.log(`[ProRes 4444 ${encDone}/${scenes.length}] ${sc.id}.mov (${(statSync(outMov).size / 1e6).toFixed(1)} MB)`);
  }
}));

rmSync(workCacheDir, { recursive: true, force: true });
console.log(`ALL ${scenes.length} PRORES 4444 ALPHA MOV CLIPS COMPLETE in ${((Date.now() - startTimeMs) / 1000).toFixed(1)}s!`);

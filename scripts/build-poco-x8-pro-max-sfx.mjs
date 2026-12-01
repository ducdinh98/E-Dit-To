import { mkdirSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mediaTools } from 'file:///C:/Users/Cong%20Duc/.gemini/config/skills/motion-studio/scripts/lib.mjs';
import { SR, renderEffects, wav } from 'file:///C:/Users/Cong%20Duc/.gemini/config/skills/motion-studio/scripts/sound.js';

const work = 'F:/App nha lam/motion-video-demo/videos/poco-x8-pro-max';
const assetsDir = join(work, 'assets');
const sfxDir = join(assetsDir, 'sfx');
mkdirSync(assetsDir, { recursive: true });
for (const f of readdirSync(assetsDir)) {
  if (f.startsWith('sfx-s') && f.endsWith('.wav')) unlinkSync(join(assetsDir, f));
}

const { ffmpeg } = mediaTools();
const db = (x) => Math.pow(10, x / 20);

function loadSample(filename) {
  const path = join(sfxDir, filename);
  const r = spawnSync(ffmpeg, [
    '-v', 'error', '-i', path,
    '-f', 'f32le', '-ac', '2', '-ar', String(SR), 'pipe:1'
  ], { maxBuffer: 32 * 1024 * 1024, shell: false });
  if (r.status !== 0) throw new Error(`ffmpeg decode failed for ${filename}`);
  const buf = r.stdout;
  const floats = new Float32Array(buf.buffer, buf.byteOffset, Math.floor(buf.byteLength / 4));
  const n = Math.floor(floats.length / 2);
  let L = new Float64Array(n);
  let R = new Float64Array(n);
  let peak = 0;
  for (let i = 0; i < n; i++) {
    L[i] = floats[i * 2];
    R[i] = floats[i * 2 + 1];
    const m = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (m > peak) peak = m;
  }
  const scale = peak > 1e-6 ? 1 / peak : 1;
  for (let i = 0; i < n; i++) { L[i] *= scale; R[i] *= scale; }
  const thresh = db(-38);
  let first = 0;
  for (let i = 0; i < n; i++) {
    if (Math.max(Math.abs(L[i]), Math.abs(R[i])) >= thresh) {
      first = Math.max(0, i - Math.floor(0.004 * SR));
      break;
    }
  }
  L = L.slice(first);
  R = R.slice(first);
  const fi = Math.min(L.length, Math.floor(0.004 * SR));
  for (let i = 0; i < fi; i++) {
    const g = i / fi;
    L[i] *= g;
    R[i] *= g;
  }
  return [L, R];
}

function loadSynth(kind, opts = {}, dur = 0.35) {
  const n = Math.floor(dur * SR);
  const [L, R] = renderEffects([[kind, 0, opts]], n);
  let peak = 0;
  for (let i = 0; i < n; i++) {
    const m = Math.max(Math.abs(L[i]), Math.abs(R[i]));
    if (m > peak) peak = m;
  }
  const s = peak > 1e-6 ? 1 / peak : 1;
  for (let i = 0; i < n; i++) { L[i] *= s; R[i] *= s; }
  return [L, R];
}

const SAMPLES = {
  pop: loadSample('pop.wav'),
  whoosh: loadSample('whoosh-short.wav'),
  click: loadSample('click-soft.wav'),
  tap: loadSample('key-press.wav'),
  ping: loadSample('ping.wav'),
  chime: loadSample('chime.wav'),
  thump: loadSynth('thump', {}, 0.32),
};

function placeSample(bufL, bufR, sampleName, t, { peakDb = -10, pan = 0, maxDur = null } = {}) {
  let [sL, sR] = SAMPLES[sampleName];
  if (maxDur != null) {
    const maxN = Math.min(sL.length, Math.floor(maxDur * SR));
    sL = sL.slice(0, maxN);
    sR = sR.slice(0, maxN);
    const fo = Math.min(maxN, Math.floor(0.05 * SR));
    for (let i = 0; i < fo; i++) {
      const g = 1 - i / fo;
      sL[maxN - fo + i] *= g;
      sR[maxN - fo + i] *= g;
    }
  }
  const gain = db(peakDb);
  const gL = gain * (pan <= 0 ? 1 : 1 - pan * 0.45);
  const gR = gain * (pan >= 0 ? 1 : 1 + pan * 0.45);
  const i0 = Math.max(0, Math.round(t * SR));
  for (let i = 0; i < sL.length && i0 + i < bufL.length; i++) {
    bufL[i0 + i] += sL[i] * gL;
    bufR[i0 + i] += sR[i] * gR;
  }
}

function buildSceneWav(name, durationSec, cues) {
  const n = Math.ceil(durationSec * SR);
  const L = new Float64Array(n);
  const R = new Float64Array(n);
  for (const [sampleName, t, opts] of cues) {
    placeSample(L, R, sampleName, t, opts);
  }
  const ceiling = db(-2.0);
  for (let i = 0; i < n; i++) {
    L[i] = Math.tanh(L[i] / ceiling) * ceiling;
    R[i] = Math.tanh(R[i] / ceiling) * ceiling;
  }
  writeFileSync(join(assetsDir, name), wav([L, R]));
}

const sceneSpecs = [
  ['sfx-s01.wav', 7.5,  [['click', 0.20, { peakDb: -12, pan: -0.3 }], ['pop', 0.45, { peakDb: -10, pan: -0.3 }], ['pop', 1.60, { peakDb: -10, pan: 0.3 }]]],
  ['sfx-s02.wav', 26.2, [['pop', 1.20, { peakDb: -11, pan: 0.3 }], ['whoosh', 16.50, { peakDb: -12, pan: 0.3 }], ['ping', 16.55, { peakDb: -11, maxDur: 0.35 }]]],
  ['sfx-s03.wav', 25.4, [['click', 0.15, { peakDb: -12 }], ['pop', 0.35, { peakDb: -10, pan: 0.25 }], ['pop', 18.80, { peakDb: -11, pan: 0.3 }], ['tap', 20.60, { peakDb: -12, pan: 0.3 }]]],
  ['sfx-s04.wav', 37.4, [['pop', 6.50, { peakDb: -11, pan: -0.3 }], ['ping', 16.50, { peakDb: -10, pan: 0.3, maxDur: 0.4 }]]],
  ['sfx-s05.wav', 24.6, [['click', 0.20, { peakDb: -12 }], ['pop', 5.80, { peakDb: -10, pan: -0.3 }], ['whoosh', 15.20, { peakDb: -11, pan: 0.3 }], ['thump', 15.80, { peakDb: -11 }], ['chime', 19.60, { peakDb: -10, maxDur: 0.5 }]]],
  ['sfx-s06.wav', 55.5, [['pop', 0.40, { peakDb: -11, pan: -0.3 }], ['pop', 20.00, { peakDb: -11, pan: -0.3 }], ['ping', 26.50, { peakDb: -10, pan: -0.3, maxDur: 0.4 }], ['tap', 43.00, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s07.wav', 31.9, [['click', 0.80, { peakDb: -12, pan: 0.3 }], ['ping', 4.50, { peakDb: -10, pan: 0.3, maxDur: 0.38 }], ['pop', 23.50, { peakDb: -10, pan: 0.3 }]]],
  ['sfx-s08.wav', 30.0, [['pop', 1.20, { peakDb: -11, pan: 0.3 }], ['ping', 18.20, { peakDb: -11, pan: 0.3, maxDur: 0.4 }]]],
  ['sfx-s09.wav', 30.1, [['pop', 1.20, { peakDb: -11, pan: -0.3 }], ['click', 18.60, { peakDb: -11 }], ['click', 22.80, { peakDb: -11 }], ['click', 24.40, { peakDb: -11 }]]],
  ['sfx-s10.wav', 55.0, [['click', 0.30, { peakDb: -12 }], ['pop', 4.30, { peakDb: -11 }], ['click', 11.20, { peakDb: -12 }], ['pop', 26.20, { peakDb: -11 }], ['pop', 31.20, { peakDb: -11 }], ['click', 43.80, { peakDb: -12 }]]],
  ['sfx-s11.wav', 17.0, [['pop', 1.80, { peakDb: -10, pan: -0.3 }]]],
  ['sfx-s12.wav', 13.5, [['click', 0.20, { peakDb: -12 }], ['pop', 1.00, { peakDb: -10, pan: -0.25 }], ['pop', 4.50, { peakDb: -10, pan: 0.25 }], ['whoosh', 6.80, { peakDb: -12 }], ['ping', 9.20, { peakDb: -10, maxDur: 0.4 }]]],
  ['sfx-s13.wav', 21.2, [['pop', 6.00, { peakDb: -11, pan: -0.3 }], ['ping', 11.80, { peakDb: -10, pan: 0.3, maxDur: 0.4 }]]],
  ['sfx-s14.wav', 9.0,  [['pop', 0.40, { peakDb: -11, pan: 0.3 }], ['click', 4.50, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s15.wav', 15.6, [['click', 0.20, { peakDb: -12 }], ['pop', 1.20, { peakDb: -11 }], ['tap', 3.20, { peakDb: -12 }], ['tap', 4.20, { peakDb: -12 }], ['tap', 5.20, { peakDb: -12 }], ['thump', 8.00, { peakDb: -12 }], ['chime', 11.20, { peakDb: -10, maxDur: 0.45 }]]],
  ['sfx-s16.wav', 39.9, [['pop', 2.80, { peakDb: -11, pan: -0.3 }], ['tap', 5.40, { peakDb: -11, pan: -0.3 }], ['pop', 16.50, { peakDb: -11, pan: 0.3 }], ['pop', 31.20, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s17.wav', 13.7, [['click', 0.15, { peakDb: -12 }], ['ping', 1.20, { peakDb: -11, maxDur: 0.35 }], ['pop', 2.60, { peakDb: -10, pan: 0.25 }], ['ping', 7.40, { peakDb: -10, pan: 0.25, maxDur: 0.4 }], ['chime', 10.60, { peakDb: -10, maxDur: 0.45 }]]],
  ['sfx-s18.wav', 25.1, [['click', 4.20, { peakDb: -12, pan: 0.3 }], ['tap', 5.40, { peakDb: -11, pan: 0.3 }], ['tap', 6.80, { peakDb: -11, pan: 0.3 }], ['ping', 15.80, { peakDb: -10, pan: 0.3, maxDur: 0.4 }]]],
  ['sfx-s19.wav', 14.7, [['pop', 1.20, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s20.wav', 13.0, [['thump', 0.15, { peakDb: -12 }], ['pop', 1.20, { peakDb: -10, pan: -0.2 }], ['chime', 2.40, { peakDb: -10, maxDur: 0.5 }], ['pop', 8.20, { peakDb: -11, pan: 0.25 }]]],
];

for (const [name, dur, cues] of sceneSpecs) {
  buildSceneWav(name, dur, cues);
}
console.log(`Generated ${sceneSpecs.length} SFX WAV files in ${assetsDir}`);

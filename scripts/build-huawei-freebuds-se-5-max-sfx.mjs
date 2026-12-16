import { mkdirSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mediaTools } from '../.agents/skills/motion-studio/scripts/lib.mjs';
import { SR, renderEffects, wav } from '../.agents/skills/motion-studio/scripts/sound.js';

const work = 'f:/App nha lam/motion-video-demo/videos/huawei-freebuds-se-5-max';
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

function loadSynth(kind, opts = {}, dur = 0.32) {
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
  thump: loadSynth('thump', {}, 0.30),
};

function placeSample(bufL, bufR, sampleName, t, { peakDb = -11, pan = 0, maxDur = null } = {}) {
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
    if (t < durationSec - 0.12) placeSample(L, R, sampleName, t, opts);
  }
  const ceiling = db(-2.0);
  for (let i = 0; i < n; i++) {
    L[i] = Math.tanh(L[i] / ceiling) * ceiling;
    R[i] = Math.tanh(R[i] / ceiling) * ceiling;
  }
  writeFileSync(join(assetsDir, name), wav([L, R]));
}

// Each sfx-sXX.wav duration = round(scene.dur - 0.25, 2) to guarantee >= 0.25s NTSC boundary margin
const sceneSpecs = [
  ['sfx-s01.wav', 2.15, [['pop', 0.15, { peakDb: -11 }]]],
  ['sfx-s02.wav', 5.30, [['chime', 0.15, { peakDb: -12, maxDur: 0.45 }], ['pop', 3.20, { peakDb: -10, pan: -0.2 }]]],
  ['sfx-s03.wav', 3.60, [['pop', 0.20, { peakDb: -11, pan: -0.25 }]]],
  ['sfx-s04.wav', 9.28, [
    ['click', 0.15, { peakDb: -12 }],
    ['pop', 1.70, { peakDb: -11, pan: -0.25 }],
    ['pop', 2.30, { peakDb: -11, pan: 0 }],
    ['pop', 2.75, { peakDb: -11, pan: 0.25 }],
    ['whoosh', 3.60, { peakDb: -11 }],
    ['tap', 5.10, { peakDb: -11, pan: -0.2 }],
    ['tap', 5.45, { peakDb: -11, pan: 0.2 }],
    ['ping', 5.75, { peakDb: -10, maxDur: 0.42 }],
  ]],
  ['sfx-s05.wav', 2.05, [['click', 0.18, { peakDb: -11, pan: -0.2 }]]],
  ['sfx-s06.wav', 3.45, [
    ['thump', 0.12, { peakDb: -11 }],
    ['whoosh', 0.38, { peakDb: -11 }],
    ['tap', 1.34, { peakDb: -12 }],
    ['tap', 1.78, { peakDb: -12 }],
    ['ping', 2.55, { peakDb: -10, maxDur: 0.38 }],
  ]],
  ['sfx-s07.wav', 1.80, [['pop', 0.18, { peakDb: -11 }]]],
  ['sfx-s08.wav', 3.30, [['chime', 0.18, { peakDb: -11, maxDur: 0.42 }]]],
  ['sfx-s09.wav', 5.40, [['pop', 0.20, { peakDb: -11, pan: -0.25 }], ['tap', 2.20, { peakDb: -12, pan: -0.25 }]]],
  ['sfx-s10.wav', 6.76, [
    ['thump', 0.15, { peakDb: -11 }],
    ['click', 1.15, { peakDb: -11 }],
    ['ping', 2.95, { peakDb: -10, maxDur: 0.40 }],
    ['thump', 5.25, { peakDb: -10, pan: -0.2 }],
    ['chime', 6.00, { peakDb: -10, pan: 0.2, maxDur: 0.38 }],
  ]],
  ['sfx-s11.wav', 5.15, [['pop', 0.20, { peakDb: -11 }]]],
  ['sfx-s12.wav', 4.90, [['click', 0.20, { peakDb: -11 }], ['pop', 2.40, { peakDb: -12 }]]],
  ['sfx-s13.wav', 4.30, [
    ['click', 0.15, { peakDb: -12 }],
    ['thump', 1.70, { peakDb: -10, pan: -0.25 }],
    ['ping', 3.20, { peakDb: -10, pan: 0.25, maxDur: 0.42 }],
  ]],
  ['sfx-s14.wav', 3.10, [['pop', 0.20, { peakDb: -11 }]]],
  ['sfx-s15.wav', 5.95, [
    ['click', 0.15, { peakDb: -12 }],
    ['whoosh', 1.75, { peakDb: -11, pan: -0.25 }],
    ['ping', 2.85, { peakDb: -10, pan: 0.25, maxDur: 0.40 }],
    ['tap', 4.30, { peakDb: -12 }],
  ]],
  ['sfx-s16.wav', 8.05, [
    ['pop', 1.60, { peakDb: -10, pan: -0.25 }],
    ['ping', 6.05, { peakDb: -10, pan: 0.25, maxDur: 0.42 }],
  ]],
  ['sfx-s17.wav', 6.82, [
    ['click', 0.15, { peakDb: -12 }],
    ['tap', 1.25, { peakDb: -12 }],
    ['ping', 1.85, { peakDb: -10, maxDur: 0.42 }],
    ['pop', 3.95, { peakDb: -11 }],
    ['whoosh', 5.65, { peakDb: -11 }],
    ['chime', 5.95, { peakDb: -10, maxDur: 0.42 }],
  ]],
  ['sfx-s18.wav', 2.60, [['ping', 0.20, { peakDb: -11, pan: -0.2, maxDur: 0.38 }]]],
  ['sfx-s19.wav', 8.85, [['pop', 0.25, { peakDb: -11, pan: -0.25 }]]],
  ['sfx-s20.wav', 3.75, [['chime', 0.20, { peakDb: -11, maxDur: 0.42 }]]],
  ['sfx-s21.wav', 9.55, [
    ['click', 0.25, { peakDb: -12 }],
    ['pop', 3.50, { peakDb: -11, pan: -0.2 }],
    ['pop', 4.40, { peakDb: -11, pan: 0.2 }],
    ['pop', 6.85, { peakDb: -11, pan: -0.2 }],
    ['ping', 8.20, { peakDb: -10, pan: 0.2, maxDur: 0.45 }],
  ]],
];

for (const [name, dur, cues] of sceneSpecs) {
  buildSceneWav(name, dur, cues);
}
console.log(`Generated ${sceneSpecs.length} SFX WAV files in ${assetsDir}`);

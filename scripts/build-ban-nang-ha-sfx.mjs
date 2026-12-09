import { mkdirSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mediaTools } from '../.agents/skills/motion-studio/scripts/lib.mjs';
import { SR, renderEffects, wav } from '../.agents/skills/motion-studio/scripts/sound.js';

const work = 'f:/App nha lam/motion-video-demo/videos/ban-nang-ha';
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
  ['sfx-s01.wav', 5.55,  [['chime', 0.20, { peakDb: -12, pan: 0.3, maxDur: 0.45 }], ['pop', 1.40, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s02.wav', 12.55, [['click', 0.15, { peakDb: -12 }], ['thump', 1.10, { peakDb: -11, pan: -0.25 }], ['pop', 5.80, { peakDb: -11, pan: -0.25 }], ['whoosh', 9.20, { peakDb: -11, pan: 0.25 }], ['ping', 9.45, { peakDb: -10, pan: 0.25, maxDur: 0.40 }]]],
  ['sfx-s03.wav', 16.35, [['click', 0.20, { peakDb: -12, pan: 0.3 }], ['pop', 0.55, { peakDb: -11, pan: 0.3 }], ['ping', 6.80, { peakDb: -11, pan: 0.3, maxDur: 0.40 }]]],
  ['sfx-s04.wav', 6.95,  [['pop', 0.25, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s05.wav', 8.65,  [['whoosh', 0.25, { peakDb: -12, pan: 0.3 }], ['ping', 1.80, { peakDb: -10, pan: 0.3, maxDur: 0.38 }]]],
  ['sfx-s06.wav', 6.65,  [['pop', 0.25, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s07.wav', 11.15, [['pop', 0.25, { peakDb: -11, pan: -0.3 }], ['tap', 4.60, { peakDb: -12, pan: -0.3 }]]],
  ['sfx-s08.wav', 9.25,  [['click', 0.20, { peakDb: -12, pan: 0.3 }], ['pop', 4.50, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s09.wav', 14.75, [['pop', 0.25, { peakDb: -11, pan: -0.3 }], ['click', 6.30, { peakDb: -12, pan: -0.3 }]]],
  ['sfx-s10.wav', 7.05,  [['pop', 0.25, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s11.wav', 13.05, [['click', 0.25, { peakDb: -12, pan: -0.3 }], ['pop', 6.60, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s12.wav', 12.85, [['click', 0.15, { peakDb: -12 }], ['pop', 3.40, { peakDb: -11, pan: -0.25 }], ['pop', 6.30, { peakDb: -11, pan: 0.0 }], ['pop', 9.00, { peakDb: -11, pan: 0.25 }], ['chime', 11.00, { peakDb: -10, pan: 0.25, maxDur: 0.45 }]]],
  ['sfx-s13.wav', 16.95, [['pop', 0.25, { peakDb: -11, pan: -0.3 }], ['tap', 7.70, { peakDb: -12, pan: -0.3 }]]],
  ['sfx-s14.wav', 14.35, [['click', 0.25, { peakDb: -12, pan: 0.3 }], ['pop', 5.20, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s15.wav', 12.85, [['thump', 0.20, { peakDb: -12 }], ['ping', 2.85, { peakDb: -11, pan: 0.25, maxDur: 0.38 }], ['whoosh', 6.85, { peakDb: -12 }], ['ping', 10.75, { peakDb: -10, pan: 0.25, maxDur: 0.42 }]]],
  ['sfx-s16.wav', 8.65,  [['pop', 0.25, { peakDb: -11, pan: -0.3 }], ['ping', 3.60, { peakDb: -11, pan: -0.3, maxDur: 0.35 }]]],
  ['sfx-s17.wav', 7.15,  [['pop', 0.25, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s18.wav', 11.45, [['whoosh', 0.25, { peakDb: -12, pan: -0.2 }], ['ping', 2.60, { peakDb: -11, pan: 0.25, maxDur: 0.38 }]]],
  ['sfx-s19.wav', 6.75,  [['click', 0.20, { peakDb: -12, pan: 0.3 }], ['pop', 1.40, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s20.wav', 11.45, [['pop', 0.25, { peakDb: -11, pan: -0.3 }], ['click', 5.70, { peakDb: -12, pan: -0.3 }]]],
  ['sfx-s21.wav', 11.75, [['thump', 0.20, { peakDb: -12, pan: -0.2 }], ['tap', 4.60, { peakDb: -11, pan: 0.2 }], ['ping', 8.40, { peakDb: -10, pan: 0.2, maxDur: 0.40 }]]],
  ['sfx-s22.wav', 12.95, [['pop', 0.25, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s23.wav', 22.05, [['chime', 0.25, { peakDb: -12, pan: 0.3, maxDur: 0.45 }], ['pop', 8.00, { peakDb: -11, pan: 0.3 }], ['ping', 14.20, { peakDb: -10, pan: 0.3, maxDur: 0.40 }]]],
  ['sfx-s24.wav', 11.65, [['whoosh', 0.25, { peakDb: -12 }], ['click', 4.55, { peakDb: -11, pan: -0.25 }], ['click', 6.25, { peakDb: -11, pan: 0.25 }]]],
  ['sfx-s25.wav', 10.85, [['chime', 0.20, { peakDb: -12, maxDur: 0.45 }], ['pop', 1.60, { peakDb: -11 }], ['ping', 5.65, { peakDb: -10, pan: 0.2, maxDur: 0.42 }]]],
  ['sfx-s26.wav', 10.15, [['thump', 0.20, { peakDb: -12 }], ['pop', 2.40, { peakDb: -11 }], ['chime', 8.10, { peakDb: -10, maxDur: 0.50 }]]],
];

for (const [name, dur, cues] of sceneSpecs) {
  buildSceneWav(name, dur, cues);
}
console.log(`Generated ${sceneSpecs.length} SFX WAV files in ${assetsDir}`);

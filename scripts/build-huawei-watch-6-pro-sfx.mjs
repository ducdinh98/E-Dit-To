import { mkdirSync, writeFileSync, readdirSync, unlinkSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { mediaTools } from '../.agents/skills/motion-studio/scripts/lib.mjs';
import { SR, wav } from '../.agents/skills/motion-studio/scripts/sound.js';

const work = 'F:/App nha lam/motion-video-demo/videos/huawei-watch-6-pro';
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

const SAMPLES = {
  'pop': loadSample('pop.wav'),
  'whoosh-short': loadSample('whoosh-short.wav'),
  'click-soft': loadSample('click-soft.wav'),
  'key-press': loadSample('key-press.wav'),
  'ping': loadSample('ping.wav'),
  'chime': loadSample('chime.wav'),
  'thump': loadSample('thump.wav'),
  'error': loadSample('error.wav'),
  'sparkle': loadSample('sparkle.wav'),
  'notification': loadSample('notification.wav'),
};

function placeSample(bufL, bufR, sampleName, t, { peakDb = -10, pan = 0, maxDur = null } = {}) {
  let [sL, sR] = SAMPLES[sampleName];
  if (!sL) throw new Error(`Missing SFX sample: ${sampleName}`);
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
  ['sfx-s01.wav', 7.5,  [['pop', 0.6, { peakDb: -10, pan: -0.35 }], ['pop', 4.5, { peakDb: -10, pan: 0.35 }]]],
  ['sfx-s02.wav', 29.5, [['pop', 0.6, { peakDb: -11, pan: -0.3 }], ['ping', 7.2, { peakDb: -10, pan: -0.3, maxDur: 0.38 }], ['chime', 11.3, { peakDb: -11, maxDur: 0.45 }], ['thump', 21.2, { peakDb: -10, pan: -0.25 }]]],
  ['sfx-s03.wav', 23.0, [['whoosh-short', 0.15, { peakDb: -12 }], ['thump', 2.4, { peakDb: -10 }], ['ping', 10.8, { peakDb: -10, maxDur: 0.4 }], ['chime', 14.8, { peakDb: -10, maxDur: 0.5 }], ['sparkle', 21.6, { peakDb: -11, maxDur: 0.55 }]]],
  ['sfx-s04.wav', 16.9, [['pop', 1.4, { peakDb: -10, pan: 0.3 }], ['click-soft', 5.5, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s05.wav', 16.4, [['whoosh-short', 0.15, { peakDb: -12 }], ['ping', 4.7, { peakDb: -10, pan: -0.25, maxDur: 0.4 }], ['thump', 9.1, { peakDb: -10, pan: 0.25 }], ['error', 12.3, { peakDb: -11, pan: 0.25, maxDur: 0.45 }], ['chime', 15.1, { peakDb: -10, pan: 0.25, maxDur: 0.45 }]]],
  ['sfx-s06.wav', 22.3, [['pop', 1.2, { peakDb: -10, pan: -0.3 }], ['click-soft', 12.4, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s07.wav', 15.7, [['pop', 3.5, { peakDb: -11, pan: 0.3 }], ['error', 4.1, { peakDb: -12, pan: 0.3, maxDur: 0.38 }]]],
  ['sfx-s08.wav', 17.8, [['pop', 4.2, { peakDb: -10, pan: -0.3 }], ['click-soft', 9.3, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s09.wav', 24.1, [['pop', 1.6, { peakDb: -10, pan: 0.3 }], ['click-soft', 13.6, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s10.wav', 17.2, [['pop', 1.0, { peakDb: -10, pan: -0.3 }], ['click-soft', 7.3, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s11.wav', 18.2, [['whoosh-short', 0.15, { peakDb: -12 }], ['ping', 2.6, { peakDb: -10, pan: 0.25, maxDur: 0.4 }], ['chime', 5.1, { peakDb: -10, maxDur: 0.5 }], ['click-soft', 8.8, { peakDb: -11, pan: 0.2 }], ['sparkle', 14.5, { peakDb: -10, maxDur: 0.55 }]]],
  ['sfx-s12.wav', 23.9, [['pop', 3.2, { peakDb: -11, pan: 0.3 }], ['click-soft', 5.5, { peakDb: -11, pan: 0.3 }], ['click-soft', 11.1, { peakDb: -11, pan: 0.3 }], ['ping', 19.4, { peakDb: -10, pan: 0.3, maxDur: 0.38 }]]],
  ['sfx-s13.wav', 18.2, [['whoosh-short', 5.3, { peakDb: -11, pan: -0.3 }]]],
  ['sfx-s14.wav', 15.1, [['whoosh-short', 0.15, { peakDb: -12 }], ['key-press', 2.8, { peakDb: -10 }], ['key-press', 3.6, { peakDb: -10 }], ['sparkle', 7.4, { peakDb: -10, maxDur: 0.5 }], ['ping', 13.2, { peakDb: -11, maxDur: 0.4 }]]],
  ['sfx-s15.wav', 11.6, [['whoosh-short', 0.15, { peakDb: -12 }], ['click-soft', 1.7, { peakDb: -11, pan: -0.3 }], ['click-soft', 2.4, { peakDb: -11, pan: 0.3 }], ['click-soft', 3.2, { peakDb: -11 }], ['whoosh-short', 5.4, { peakDb: -10 }], ['chime', 7.5, { peakDb: -10, maxDur: 0.45 }], ['sparkle', 9.8, { peakDb: -10, maxDur: 0.5 }]]],
  ['sfx-s16.wav', 15.9, [['pop', 1.3, { peakDb: -10, pan: -0.3 }], ['ping', 14.1, { peakDb: -10, pan: -0.3, maxDur: 0.38 }]]],
  ['sfx-s17.wav', 21.7, [['pop', 2.7, { peakDb: -10, pan: 0.3 }], ['click-soft', 6.4, { peakDb: -11, pan: 0.3 }], ['click-soft', 7.7, { peakDb: -11, pan: 0.3 }], ['click-soft', 12.6, { peakDb: -11, pan: 0.3 }]]],
  ['sfx-s18.wav', 8.9,  [['pop', 2.2, { peakDb: -10, pan: -0.3 }]]],
  ['sfx-s19.wav', 27.9, [['whoosh-short', 0.15, { peakDb: -12 }], ['ping', 6.4, { peakDb: -10, pan: 0.2, maxDur: 0.4 }], ['ping', 9.9, { peakDb: -10, pan: 0.2, maxDur: 0.4 }], ['chime', 15.0, { peakDb: -10, pan: 0.2, maxDur: 0.45 }], ['sparkle', 19.2, { peakDb: -10, pan: 0.2, maxDur: 0.5 }], ['thump', 25.4, { peakDb: -10 }]]],
  ['sfx-s20.wav', 7.7,  [['ping', 2.0, { peakDb: -10, pan: 0.3, maxDur: 0.4 }], ['sparkle', 5.6, { peakDb: -10, pan: 0.3, maxDur: 0.5 }]]],
  ['sfx-s21.wav', 20.8, [['pop', 1.8, { peakDb: -10, pan: -0.3 }], ['sparkle', 4.5, { peakDb: -10, pan: -0.3, maxDur: 0.5 }]]],
  ['sfx-s22.wav', 25.9, [['pop', 3.0, { peakDb: -10, pan: 0.3 }], ['ping', 11.0, { peakDb: -10, pan: 0.3, maxDur: 0.4 }]]],
  ['sfx-s23.wav', 21.9, [['pop', 1.8, { peakDb: -10, pan: -0.3 }], ['error', 15.4, { peakDb: -11, pan: -0.3, maxDur: 0.42 }]]],
  ['sfx-s24.wav', 39.1, [['pop', 1.2, { peakDb: -10, pan: 0.3 }], ['notification', 27.3, { peakDb: -11, pan: 0.3, maxDur: 0.55 }]]],
  ['sfx-s25.wav', 36.0, [['pop', 5.5, { peakDb: -10, pan: -0.3 }], ['ping', 12.5, { peakDb: -10, pan: -0.3, maxDur: 0.4 }]]],
  ['sfx-s26.wav', 29.1, [['whoosh-short', 0.15, { peakDb: -12 }], ['pop', 4.6, { peakDb: -11, pan: 0.2 }], ['pop', 6.7, { peakDb: -11, pan: 0.3 }], ['ping', 8.9, { peakDb: -10, maxDur: 0.4 }], ['sparkle', 10.4, { peakDb: -10, maxDur: 0.45 }], ['chime', 15.5, { peakDb: -10, maxDur: 0.5 }], ['thump', 24.4, { peakDb: -9 }]]],
];

for (const [name, dur, cues] of sceneSpecs) {
  buildSceneWav(name, dur, cues);
}
console.log(`Generated ${sceneSpecs.length} SFX WAV files in ${assetsDir}`);

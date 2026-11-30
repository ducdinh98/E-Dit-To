import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const INPUT_MP4 = "D:/Youtube HDD/gta 6 pc ai port/GTA6_PC_AI_Port_FINAL_9x16_60fps.mp4";
const OUTPUT_MP4 = "D:/Youtube HDD/gta 6 pc ai port/GTA6_PC_AI_Port_FINAL_9x16_SHORT_60fps.mp4";
const CACHE_DIR = "D:/cache/gta6-pc-ai-port-9x16";
const FILTER_PATH = path.join(CACHE_DIR, "short_filter.txt");

if (!fs.existsSync(INPUT_MP4)) {
  throw new Error(`Missing source 9:16 master MP4: ${INPUT_MP4}`);
}
fs.mkdirSync(CACHE_DIR, { recursive: true });

// 12 verified continuous ranges aligned strictly to speech silence & subtitle cue boundaries
const SEGMENTS = [
  { label: "#01 Hook Facebook 4K 120 FPS", start: 0.00, end: 7.55 },
  { label: "#04 Bóc phốt Reddit Fake 100% -> 0 điểm", start: 34.26, end: 48.56 },
  { label: "#07 Cú twist: Port AI chạy thật trên PC", start: 78.64, end: 92.88 },
  { label: "#14 Top 1 VIctory / CGBJ Build (30 -> 19-23 -> 10 FPS)", start: 189.28, end: 209.35 },
  { label: "#16 Top 2 Belobug Port tối ưu 12GB VRAM", start: 216.20, end: 239.73 },
  { label: "#17 Top 3 AnyPS5 + KytyPS5 dịch thẳng PS5 -> .exe", start: 247.56, end: 269.65 },
  { label: "#19 Take-Two DMCA xóa >3.000 repo GitHub", start: 286.76, end: 303.70 },
  { label: "#22-#23 Drama GitHub 'Happy GTA VImas!' & xóa bài", start: 331.88, end: 364.55 },
  { label: "#25 Phe ủng hộ bức xúc 'thu tiền hai lần'", start: 373.72, end: 386.10 },
  { label: "#28-#30 Phe phản đối (lỗi game, Online/FiveM, $3,79 tỷ)", start: 416.48, end: 464.95 },
  { label: "#32-#35 Lịch PC 2027 + Cảnh báo link giả & X-Ray 3 mã độc", start: 473.48, end: 544.20 },
  { label: "#37 Closing Plate cảm ơn & đăng ký kênh", start: 565.26, end: 572.62 },
];

const totalTarget = SEGMENTS.reduce((sum, s) => sum + (s.end - s.start), 0);

// Build filter_complex graph with 25ms audio micro-fades to avoid clicks at joins
const filterLines = [];
const concatInputs = [];

SEGMENTS.forEach((seg, idx) => {
  const dur = Number((seg.end - seg.start).toFixed(3));
  filterLines.push(`[0:v]trim=start=${seg.start.toFixed(2)}:end=${seg.end.toFixed(2)},setpts=PTS-STARTPTS[v${idx}];`);
  const fades = [];
  if (idx > 0) fades.push("afade=t=in:st=0:d=0.025");
  if (idx < SEGMENTS.length - 1) fades.push(`afade=t=out:st=${(dur - 0.025).toFixed(3)}:d=0.025`);
  const fadeStr = fades.length ? "," + fades.join(",") : "";
  filterLines.push(`[0:a]atrim=start=${seg.start.toFixed(2)}:end=${seg.end.toFixed(2)},asetpts=PTS-STARTPTS${fadeStr}[a${idx}];`);
  concatInputs.push(`[v${idx}][a${idx}]`);
});

filterLines.push(`${concatInputs.join("")}concat=n=${SEGMENTS.length}:v=1:a=1[vout][aout]`);
fs.writeFileSync(FILTER_PATH, filterLines.join("\n"), "utf8");

function runEncode(vCodecArgs) {
  const args = [
    "-y",
    "-i", INPUT_MP4,
    "-filter_complex_script", FILTER_PATH,
    "-map", "[vout]",
    "-map", "[aout]",
    ...vCodecArgs,
    "-pix_fmt", "yuv420p",
    "-r", "60",
    "-g", "60",
    "-c:a", "aac",
    "-b:a", "192k",
    "-ar", "48000",
    "-ac", "2",
    "-movflags", "+faststart",
    OUTPUT_MP4,
  ];
  return spawnSync("ffmpeg", args, { stdio: "inherit" });
}

console.log(`Cutting ${SEGMENTS.length} segments (${totalTarget.toFixed(2)}s target) -> ${OUTPUT_MP4}`);
let res = runEncode(["-c:v", "h264_nvenc", "-preset", "p4", "-cq", "19"]);
let encoderUsed = "h264_nvenc";

if (res.status !== 0) {
  console.warn("h264_nvenc failed, falling back to libx264...");
  res = runEncode(["-c:v", "libx264", "-crf", "18", "-preset", "medium", "-threads", "0"]);
  encoderUsed = "libx264";
}

if (res.status !== 0) {
  throw new Error(`ffmpeg failed with exit code ${res.status}`);
}

const stats = fs.statSync(OUTPUT_MP4);
console.log(JSON.stringify({
  status: "ok",
  encoder: encoderUsed,
  segments: SEGMENTS.length,
  expectedDurationSec: Number(totalTarget.toFixed(2)),
  output: OUTPUT_MP4,
  sizeBytes: stats.size,
}, null, 2));

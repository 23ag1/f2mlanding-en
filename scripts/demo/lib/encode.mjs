// Мастер → ролик для сайта: H.264 yuv420p, +faststart, 60 к/с, и постер (первый кадр).
//
// Здесь же два мягких перехода, которых нет в самих приложениях:
// - «склейки»: где экран меняется мгновенно (переход на другую страницу), старый
//   кадр растворяется в новом за ~0,3 с;
// - шов цикла: последние кадры растворяются в первом, и ролик по кругу идёт без
//   скачка.
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";

const probe = (file) => {
  const out = execFileSync("ffprobe", ["-v", "error", "-count_frames", "-select_streams", "v:0", "-show_entries", "stream=nb_read_frames,r_frame_rate", "-of", "csv=p=0", file]).toString().trim();
  const [rate, n] = out.split(",");
  const [a, b] = rate.split("/").map(Number);
  return { fps: a / (b || 1), frames: Number(n) };
};

/**
 * @param {string} master  мастер-видео записи
 * @param {string} out     итоговый mp4
 * @param {{ crf?: number, cuts?: number[], crossfade?: number, loopFade?: number, poster?: string, maxrate?: string }} o
 */
export function encode(master, out, o = {}) {
  const { fps, frames } = probe(master);
  const cf = Math.round((o.crossfade ?? 0.3) * fps);
  const lf = Math.round((o.loopFade ?? 0.5) * fps);
  // Каждый отрезок — отдельным входом того же файла: со split ffmpeg копил бы в памяти
  // сотни кадров. Метки времени выравниваем (в mkv они округлены до миллисекунды).
  const inputs = [];
  const parts = [];
  const smooth = "A*(P*P*(3-2*P))+B*(1-P*P*(3-2*P))";
  const bounds = [0, ...(o.cuts ?? []), frames];
  const d = cf / fps;
  // Склейки: старый экран держим ещё d секунд и растворяем в новом — длина не меняется.
  bounds.slice(0, -1).forEach((from, i) => {
    const to = bounds[i + 1];
    inputs.push("-i", master);
    const hold = i < bounds.length - 2 ? `,tpad=stop_mode=clone:stop_duration=${d}` : "";
    parts.push(`[${i}:v]trim=start_frame=${from}:end_frame=${to},setpts=N/${fps}/TB${hold}[s${i}]`);
  });
  let cur = "[s0]";
  for (let i = 1; i < bounds.length - 1; i++) {
    parts.push(`${cur}[s${i}]xfade=transition=custom:duration=${d}:offset=${(bounds[i] / fps).toFixed(4)}:expr='${smooth}'[c${i}]`);
    cur = `[c${i}]`;
  }
  // Шов цикла: хвост растворяется в первом кадре, затем первый кадр стоит ещё `hold`
  // кадров, и с его начала — опорный кадр кодека. Иначе последний кадр (сжатый
  // как разностный) мутнее первого (опорного), и на повторе видно «подрезкость».
  inputs.push("-i", master);
  const fi = bounds.length - 1;
  const hold = Math.round((o.loopHold ?? 0.2) * fps);
  const T = (frames - 1) / fps;
  const fadeAt = T - (lf + hold) / fps;
  parts.push(`[${fi}:v]trim=end_frame=1,setpts=PTS-STARTPTS,loop=loop=${lf + hold - 1}:size=1,setpts=N/${fps}/TB[first]`);
  parts.push(`${cur}setpts=PTS-STARTPTS[body]`);
  // Кривая растворения — плавная (smoothstep), а не линейная.
  parts.push(`[body][first]xfade=transition=custom:duration=${lf / fps}:offset=${fadeAt.toFixed(4)}:expr='${smooth}'[x]`);
  parts.push(`[x]trim=end_frame=${frames - 1},format=yuv420p[v]`);
  const keyAt = (T - hold / fps).toFixed(4);
  const args = [
    "-y", "-loglevel", "error", ...inputs,
    "-filter_complex", parts.join(";"), "-map", "[v]",
    "-c:v", "libx264", "-preset", "veryslow", "-tune", "animation",
    "-crf", String(o.crf ?? 26), "-profile:v", "high", "-level:v", "4.2", "-pix_fmt", "yuv420p",
    "-g", String(fps * 10), "-keyint_min", String(fps), "-bf", "3", "-force_key_frames", `0,${keyAt}`,
    ...(o.maxrate ? ["-maxrate", o.maxrate, "-bufsize", o.maxrate] : []),
    "-r", String(fps), "-movflags", "+faststart", "-an", out,
  ];
  execFileSync("ffmpeg", args, { stdio: "inherit" });
  if (o.poster) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", out, "-frames:v", "1", "-c:v", "libwebp", "-quality", "82", "-compression_level", "6", o.poster], { stdio: "inherit" });
  }
  return { bytes: statSync(out).size, frames: frames - 1, seconds: +((frames - 1) / fps).toFixed(2) };
}

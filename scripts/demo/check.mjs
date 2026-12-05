#!/usr/bin/env node
// Проверка готовых роликов: частота, длительность, вес, кодек; где ролик стоит
// (подряд неотличимые кадры) и насколько похожи последний и первый кадр (шов цикла).
//
//   node scripts/demo/check.mjs public/demo/m1.mp4 [ещё файлы]
//
// «Стоит» — паузы сценария на чтение; внутри прокрутки и переходов отрезков
// стоп-кадра быть не должно. Шов: PSNR последнего кадра к первому; выше 40 дБ —
// глазом не отличить.
import { execFileSync } from "node:child_process";
import { statSync } from "node:fs";

/** Вывод ffmpeg целиком (отчёты фильтров идут в stderr, статистика psnr — в stdout). */
const ff = (args) => execFileSync("sh", ["-c", `ffmpeg ${args.map((x) => `'${x.replace(/'/g, "'\\''")}'`).join(" ")} 2>&1 || true`], { encoding: "utf8", maxBuffer: 512 << 20 });

for (const file of process.argv.slice(2)) {
  const info = JSON.parse(execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-count_frames", "-show_entries", "stream=codec_name,profile,level,pix_fmt,width,height,r_frame_rate,nb_read_frames:format=duration", "-of", "json", file], { encoding: "utf8" }));
  const s = info.streams[0];
  const [a, b] = s.r_frame_rate.split("/").map(Number);
  const fps = a / b;
  const n = Number(s.nb_read_frames);
  // mpdecimate помечает каждый кадр: keep — отличается от предыдущего, drop — нет.
  const marks = [...ff(["-v", "debug", "-i", file, "-vf", "mpdecimate", "-f", "null", "-"]).matchAll(/Parsed_mpdecimate.*? (keep|drop) pts:/g)].map((m) => m[1]);
  const still = [];
  let from = -1;
  marks.forEach((k, i) => {
    if (k === "drop" && from < 0) from = i;
    if (k === "keep" && from >= 0) { still.push([from, i - 1]); from = -1; }
  });
  if (from >= 0) still.push([from, marks.length - 1]);
  const drops = marks.filter((k) => k === "drop").length;
  const psnr = /psnr_avg:([\d.inf]+)/.exec(ff(["-v", "info", "-i", file, "-i", file, "-filter_complex",
    `[0:v]select='eq(n\\,${n - 1})',setpts=PTS-STARTPTS[a];[1:v]select='eq(n\\,0)',setpts=PTS-STARTPTS[b];[a][b]psnr=stats_file=-`, "-f", "null", "-"]))?.[1];
  const sec = (f) => (f / fps).toFixed(2);
  const long = still.filter((r) => r[1] - r[0] + 1 >= fps / 4).map((r) => `${sec(r[0])}–${sec(r[1] + 1)}`);
  console.log(`${file}
  ${s.codec_name} ${s.profile} ${s.level / 10} ${s.pix_fmt} ${s.width}×${s.height}, ${fps} к/с, ${n} кадров, ${Number(info.format.duration).toFixed(2)} с, ${(statSync(file).size / 1024).toFixed(0)} КБ
  повторов кадра: ${drops} из ${n}; стоит ≥ 0,25 с: ${long.join(", ") || "нигде"}
  шов цикла, PSNR последнего кадра к первому: ${psnr ?? "не посчитан"} дБ`);
}

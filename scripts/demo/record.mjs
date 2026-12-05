#!/usr/bin/env node
// Запись демо-роликов для public/demo.
//
//   node scripts/demo/record.mjs m1            — записать и закодировать один ролик
//   node scripts/demo/record.mjs all           — все ролики сайта (m1, m2-analytics, m2-ideal, waiter)
//   node scripts/demo/record.mjs m1 --encode   — только перекодировать готовый мастер
//
// Как устроено — scripts/demo/README.md.
import { mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { Recorder } from "./lib/recorder.mjs";
import { encode } from "./lib/encode.mjs";
import { guardFor } from "./lib/browser.mjs";

const root = fileURLToPath(new URL("../../", import.meta.url));
// m2-cvp — черновик, в «все» не входит (см. scenarios/m2.mjs).
const ALL = ["m1", "m2-analytics", "m2-ideal", "waiter"];
const args = process.argv.slice(2);
const names = args[0] === "all" ? ALL : args.filter((a) => !a.startsWith("--"));
const onlyEncode = args.includes("--encode");
const work = process.env.DEMO_WORK || "/tmp/f2m-demo";
mkdirSync(work, { recursive: true });

for (const name of names) {
  const sc = await import(`./scenarios/${name.startsWith("m2-") ? "m2" : name}.mjs`);
  const cfg = sc.config(name);
  const master = `${work}/${name}.master.mkv`;
  const meta = `${work}/${name}.json`;
  if (!onlyEncode) {
    const t0 = Date.now();
    const env = await sc.open(name);
    try {
      const rec = new Recorder(env.page, { out: master, size: cfg.size, guard: guardFor(cfg.banned) });
      await sc.prepare?.(env, name);
      await rec.start();
      const cuts = [];
      await sc.run(rec, env, { name, cut: () => cuts.push(rec.frames) });
      const r = await rec.finish();
      writeFileSync(meta, JSON.stringify({ ...r, cuts }));
      console.log(`${name}: записано ${r.frames} кадров (${r.seconds} с) за ${Math.round((Date.now() - t0) / 1000)} с; склейки ${cuts.join(", ") || "нет"}`);
    } finally {
      await env.close();
    }
  }
  const { cuts } = JSON.parse(readFileSync(meta, "utf8"));
  const out = `${root}public/demo/${name}.mp4`;
  const res = encode(master, out, { crf: cfg.crf, cuts, poster: `${root}public/demo/${name}-poster.webp`, loopFade: cfg.loopFade });
  console.log(`${name}: ${res.frames} кадров, ${res.seconds} с, ${(res.bytes / 1024).toFixed(0)} КБ`);
  if (process.env.DEMO_KEEP !== "1" && !onlyEncode && existsSync(master) && args.includes("--drop-master")) rmSync(master);
}

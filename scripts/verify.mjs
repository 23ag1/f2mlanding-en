/** Полная проверка вёрстки. Запускается detached, пишет отчёт в .verify.log,
 *  поэтому разрыв соединения её не прерывает. */
import { chromium } from "/usr/lib/node_modules/playwright/index.mjs";

const PAGES = ["/", "/for-business/"];
const WIDTHS = [390, 768, 1024, 1152, 1280, 1440, 1512, 1600, 1728, 1920];
const BASE = process.env.SITE_BASE ?? "https://en.f2m.23ag.one";

const b = await chromium.launch();
let problems = 0;

// 1. Горизонтальный скролл
for (const p of PAGES) {
  for (const w of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    const pg = await ctx.newPage();
    await pg.goto(BASE + p, { waitUntil: "networkidle" });
    const r = await pg.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    if (r.sw > r.cw + 1) { problems++; console.log(`СКРОЛЛ ${p} @${w}: ${r.sw}/${r.cw}`); }
    await ctx.close();
  }
}
console.log("горизонтальный скролл: проверено", PAGES.length * WIDTHS.length, "комбинаций");

// 2. Разнобой строк внутри рядов карточек
for (const p of PAGES) {
  for (const w of [1024, 1280, 1440, 1920]) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    const pg = await ctx.newPage();
    await pg.goto(BASE + p, { waitUntil: "networkidle" });
    const bad = await pg.evaluate(() => {
      const out = [];
      for (const grid of document.querySelectorAll("div[class*=grid-cols-]")) {
        const kids = [...grid.children].filter((c) => c.className.includes("rounded-["));
        if (kids.length < 2) continue;
        const rows = new Map();
        for (const c of kids) {
          const t = Math.round(c.getBoundingClientRect().top);
          const key = [...rows.keys()].find((k) => Math.abs(k - t) < 6) ?? t;
          rows.set(key, [...(rows.get(key) || []), c]);
        }
        for (const [, row] of rows) {
          if (row.length < 2) continue;
          // в бенто ячейки намеренно разного размера — выравнивание строк
          // требуем только между равными по ширине соседями
          const widths = row.map((c) => Math.round(c.getBoundingClientRect().width));
          if (new Set(widths).size > 1) continue;
          // крупная ячейка бенто имеет свои поля и кегль — сравнивать её
          // построчно с рядовой некорректно
          const pads = row.map((c) => getComputedStyle(c).paddingTop);
          if (new Set(pads).size > 1) continue;
          /* Что именно должно совпадать. Жалоба звучит как «скачет уровень
             строк», и видит глаз именно ВЕРХ одноимённых строк у соседних
             карточек: заголовок к заголовку, третий пункт к третьему. Низ
             последнего текста для этого не годится — тексты законно разной
             длины, и сравнение по низу ругалось на ровные ряды. */
          const линии = (c) => {
            const пункты = [...c.querySelectorAll("li")];
            const шапка = [...c.querySelectorAll("p,span")].find((x) => x.textContent.trim());
            return [шапка, ...пункты].filter(Boolean).map((el) => Math.round(el.getBoundingClientRect().top));
          };
          const наборы = row.map(линии);
          if (new Set(наборы.map((n) => n.length)).size > 1) continue;
          let spread = 0;
          for (let i = 0; i < наборы[0].length; i++) {
            const ys = наборы.map((n) => n[i]);
            spread = Math.max(spread, Math.max(...ys) - Math.min(...ys));
          }
          if (spread > 2) out.push({ разброс: spread, текст: row[0].textContent.trim().slice(0, 30) });
        }
      }
      return out;
    });
    if (bad.length) { problems += bad.length; console.log(`СТРОКИ ${p} @${w}:`, JSON.stringify(bad)); }
    await ctx.close();
  }
}
console.log("выравнивание строк: проверено");

// 3. Переключатели не меняют размер
for (const w of WIDTHS) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
  const pg = await ctx.newPage();
  await pg.goto(BASE + "/", { waitUntil: "networkidle" });
  const hs = [];
  for (let i = 0; i < 3; i++) {
    await pg.evaluate((i) => document.querySelectorAll("[role=tab]")[i]?.click(), i);
    await pg.waitForTimeout(220);
    hs.push(await pg.evaluate(() => {
      const sec = [...document.querySelectorAll("h2")].find((h) => h.textContent.includes("Три решения работают"))?.closest("section");
      return sec ? Math.round(sec.getBoundingClientRect().height) : 0;
    }));
  }
  const jump = Math.max(...hs) - Math.min(...hs);
  if (jump) { problems++; console.log(`ПЕРЕКЛЮЧАТЕЛЬ @${w}: скачок ${jump}px`); }
  await ctx.close();
}
console.log("переключатель модулей: проверено", WIDTHS.length, "ширин");

// 4. Консоль, битые ответы, якоря
for (const p of PAGES) {
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const pg = await ctx.newPage();
  const errs = [], f4 = [];
  pg.on("pageerror", (e) => errs.push(e.message.slice(0, 70)));
  pg.on("console", (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 70)); });
  pg.on("response", (r) => { if (r.status() >= 400 && r.url().includes("f2m.23ag.one")) f4.push(r.status() + " " + r.url().slice(-40)); });
  await pg.goto(BASE + p, { waitUntil: "networkidle" });
  await pg.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await pg.waitForTimeout(1200);
  const anchors = await pg.evaluate(() => [...document.querySelectorAll('a[href^="#"]')].filter((a) => !document.querySelector(a.getAttribute("href"))).map((a) => a.getAttribute("href")));
  if (errs.length || f4.length || anchors.length) {
    problems += errs.length + f4.length + anchors.length;
    console.log(`${p}: ошибок ${errs.length}, 4xx ${f4.length}, битых якорей ${anchors.length}`);
    [...errs, ...f4, ...anchors].forEach((x) => console.log("   ", x));
  }
  await ctx.close();
}
console.log("консоль, ответы и якоря: проверено");

console.log(problems ? `ИТОГО ПРОБЛЕМ: ${problems}` : "ИТОГО: проблем не найдено");
await b.close();

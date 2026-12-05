// Кабинет M1: обзор, график по дням, период 7/30 дней, карточка гипотезы и назад.
// Окно 1280×800 CSS (окно экрана ноутбука под строкой меню), снимок ×1,5 → 1440×900.
import { playwright, rewrite } from "../lib/browser.mjs";
import { clockScript, ease } from "../lib/recorder.mjs";
import { patchBundle, patchLoose, patchHypotheses, BANNED } from "../fixtures/m1.mjs";

const BASE = process.env.M1_URL || "https://f2mw.23ag.one/cabinet/";
/** Дата на экране кабинета: «на 25 ноя, 20:00». */
const WALL = "2026-11-26T19:40:00+03:00";

export const config = () => ({ size: [1440, 900], crf: 22, banned: BANNED, loopFade: 0.5 });

export async function open() {
  const { chromium } = playwright();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.5, ignoreHTTPSErrors: true });
  await ctx.addInitScript(clockScript({ wall: WALL }));
  // Плашка «пример данных» в шапке — режим стенда, в ролик не берём (место остаётся, вёрстка не едет).
  await ctx.addInitScript(`(() => { const st = document.createElement('style'); st.textContent = 'button[title^="Цифры выдуманы"]{visibility:hidden!important}html,*{scroll-behavior:auto!important}'; const put = () => { if (document.head && !st.isConnected) document.head.appendChild(st); }; put(); new MutationObserver(put).observe(document, { childList: true, subtree: true }); })();`);
  // Подмена данных — только в браузере: сборка, разметка и каталог гипотез переписываются на лету.
  await ctx.route(/\/cabinet\/_next\/static\/chunks\/.*\.js$/, (r) => rewrite(r, patchBundle));
  await ctx.route(/\/cabinet\/(index\.html)?(\?.*)?$/, (r) => rewrite(r, patchLoose));
  await ctx.route(/\/cabinet\/.*\.txt(\?.*)?$/, (r) => rewrite(r, patchLoose));
  await ctx.route(/\/cabinet\/hypotheses\.json/, (r) => rewrite(r, patchHypotheses));
  // Кабинет без ключа ходит только к своим файлам; всё прочее (прод клиента) не пускаем.
  await ctx.route(/f2madmin\.ru/, (r) => r.abort());
  const page = await ctx.newPage();
  await page.goto(BASE + "#/", { waitUntil: "networkidle" });
  await page.getByText("Рекомендации food2mood").first().waitFor();
  await page.waitForTimeout(2500);
  await page.mouse.move(1270, 790);
  await page.waitForTimeout(600);
  return { page, ctx, close: () => browser.close() };
}

const center = async (loc) => {
  const b = await loc.first().boundingBox();
  return [b.x + b.width / 2, b.y + b.height / 2];
};

export async function run(rec, { page }, { cut }) {
  const rest = [1270, 790];
  // 1. Обзор как есть.
  await rec.hold(1400);
  // 2. Ведём по графику: подсказка дня едет за указателем.
  const chart = await page.evaluate(() => {
    const s = [...document.querySelectorAll("svg")].map((e) => e.getBoundingClientRect()).sort((a, b) => b.width * b.height - a.width * a.height)[0];
    return { x: s.x, y: s.y, w: s.width, h: s.height };
  });
  const y = chart.y + chart.h * 0.55;
  const a = [chart.x + chart.w * 0.06, y], b = [chart.x + chart.w * 0.94, y];
  await rec.glide(rest, a, 700, ease.out);
  await rec.glide(a, b, 3200);
  await rec.hold(500);
  await rec.glide(b, [b[0] + 30, chart.y + chart.h + 60], 400, ease.out);
  await rec.hold(500);
  // 3. Период: 7 дней и обратно 30.
  const d7 = page.getByRole("button", { name: "7 дней", exact: true });
  const d30 = page.getByRole("button", { name: "30 дней", exact: true });
  await page.mouse.move(...(await center(d7)));
  await rec.hold(250);
  await page.mouse.click(...(await center(d7)));
  await rec.hold(1900);
  await page.mouse.move(...(await center(d30)));
  await rec.hold(250);
  await page.mouse.click(...(await center(d30)));
  await rec.hold(1700);
  // 4. Карточка гипотезы и назад на обзор.
  const idea = page.getByText("Опора на историю гостя", { exact: true });
  await page.mouse.move(...(await center(idea)));
  await rec.hold(400);
  cut();
  await page.mouse.click(...(await center(idea)));
  await rec.hold(3400);
  const home = page.getByRole("link", { name: "Обзор", exact: true }).or(page.getByRole("button", { name: "Обзор", exact: true }));
  await page.mouse.move(...(await center(home)));
  await rec.hold(400);
  cut();
  await page.mouse.click(...(await center(home)));
  await page.mouse.move(...rest);
  await rec.hold(1800);
}

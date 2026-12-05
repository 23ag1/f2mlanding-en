// Панель M2: ролики аналитики и идеального заказа. Подбор аудитории (m2-cvp) —
// черновик сценария по блюдам и категориям, в `all` не входит: владелец ждёт новый
// сценарий с метками вкуса, а в «Поиске аудитории» стенда метки не выбираются.
// Окно 1088×680 CSS, снимок ×1,5 и масштаб в 1440×900 (16:10, как окно ноутбука).
// На стенде ничего не переключается и не сохраняется: ответы API — из fixtures/m2.mjs,
// запросы на запись до стенда не доходят.
import { playwright } from "../lib/browser.mjs";
import { clockScript, ease } from "../lib/recorder.mjs";
import { installM2, BANNED } from "../fixtures/m2.mjs";

const BASE = process.env.M2_URL || "https://f2mw.23ag.one:5180";
const WALL = "2026-11-26T19:40:00+03:00";
const VIEW = { width: 1088, height: 680 };

export const config = (name) => ({ size: [1440, 900], crf: { "m2-analytics": 23, "m2-cvp": 22, "m2-ideal": 23 }[name] ?? 23, banned: BANNED, loopFade: 0.5 });

// Пульт ролей стенда («пример · Команда food2mood») и его полоса в ролик не попадают.
const STAND_CSS = 'aside[class*="proto-switcher"]{display:none!important}div[class*="shell-module"][class*="__frame"]{height:100dvh!important;bottom:auto!important}html,*{scroll-behavior:auto!important}';

export async function open(name) {
  const { chromium } = playwright();
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEW, deviceScaleFactor: 1.5, ignoreHTTPSErrors: true });
  await ctx.addInitScript(clockScript({ wall: WALL }));
  await ctx.addInitScript(`(() => { const st = document.createElement('style'); st.textContent = ${JSON.stringify(STAND_CSS)}; const put = () => { if (document.head && !st.isConnected) document.head.appendChild(st); }; put(); new MutationObserver(put).observe(document, { childList: true, subtree: true }); })();`);
  await installM2(ctx);
  const page = await ctx.newPage();
  const path = { "m2-analytics": "/analytics", "m2-cvp": "/cvp", "m2-ideal": "/rec" }[name];
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await page.waitForTimeout(2500);
  if (name === "m2-ideal") {
    await page.getByText("Идеальный заказ", { exact: true }).first().click();
    await page.getByText("Закуски и салаты").first().waitFor({ timeout: 30000 });
    await page.waitForTimeout(2000);
  }
  if (name === "m2-analytics") {
    // Периоды заранее в кэше панели: на записи цифры не ждут сети.
    for (const n of ["7 дней", "30 дней", "1 день"]) {
      await page.getByRole("button", { name: n, exact: true }).click();
      await page.waitForTimeout(1200);
    }
  }
  await page.mouse.move(VIEW.width - 4, VIEW.height - 4);
  await page.waitForTimeout(800);
  return { page, ctx, close: () => browser.close() };
}

const center = async (loc) => {
  const b = await loc.first().boundingBox();
  return [b.x + b.width / 2, b.y + b.height / 2];
};
/** Нажать без видимого курсора: навести, дать подсветке проявиться, нажать. */
async function press(rec, page, loc, before = 220) {
  const at = await center(loc);
  // Нажатие за краем окна молча ушло бы мимо — так в прошлый раз пропал выбор «Пасты».
  if (at[0] < 0 || at[1] < 0 || at[0] > VIEW.width || at[1] > VIEW.height) throw new Error(`m2: цель за краем окна (${at.map(Math.round)}): ${loc}`);
  await page.mouse.move(...at);
  await rec.hold(before);
  await page.mouse.click(...at);
}
const REST = [VIEW.width - 4, VIEW.height - 4];
/** Прокручиваемый контейнер страницы панели (или сама страница). */
async function scrollerOf(page) {
  return page.evaluate(() => {
    const cands = [...document.querySelectorAll("main, div, section")].filter((e) => {
      const s = getComputedStyle(e);
      return /(auto|scroll)/.test(s.overflowY) && e.scrollHeight > e.clientHeight + 40 && e.clientHeight > 300;
    }).sort((a, b) => b.clientHeight - a.clientHeight);
    const el = cands[0];
    if (!el) return null;
    el.setAttribute("data-demo-scroll", "");
    return "[data-demo-scroll]";
  });
}

export async function run(rec, { page }, { name }) {
  if (name === "m2-analytics") return analytics(rec, page);
  if (name === "m2-cvp") return audience(rec, page);
  if (name === "m2-ideal") return ideal(rec, page);
}

async function analytics(rec, page) {
  await rec.hold(1300);
  await press(rec, page, page.getByRole("button", { name: "7 дней", exact: true }));
  await page.mouse.move(...REST);
  await rec.hold(2200);
  await press(rec, page, page.getByRole("button", { name: "30 дней", exact: true }));
  await page.mouse.move(...REST);
  await rec.hold(1800);
  // Ведём по часам: подсказка часа едет за указателем.
  const bars = await page.getByRole("group", { name: /по часам/ }).first().boundingBox();
  const y = bars.y + bars.height * 0.7;
  const a = [bars.x + 8, y], b = [bars.x + bars.width - 8, y];
  await rec.glide(REST, a, 600, ease.out);
  await rec.glide(a, b, 3600, ease.inOutSine);
  await rec.hold(400);
  await rec.glide(b, [b[0], bars.y + bars.height + 70], 350, ease.out);
  await rec.hold(500);
  await press(rec, page, page.getByRole("button", { name: "1 день", exact: true }));
  await page.mouse.move(...REST);
  await rec.hold(2000);
}

async function audience(rec, page) {
  await rec.hold(1200);
  await press(rec, page, page.getByText("Поиск аудитории", { exact: true }));
  await page.mouse.move(...REST);
  await rec.hold(1300);
  const row = (cat) => page.getByRole("button", { name: new RegExp("^" + cat) }).locator('xpath=ancestor::*[.//button[contains(., "вся категория")]][1]').getByRole("button", { name: /вся категория/ });
  // Категории из видимой части списка: нажатие ниже края окна в кадр не попадёт.
  await press(rec, page, row("Салаты"), 300);
  await rec.hold(900);
  await press(rec, page, row("Супы"), 300);
  await rec.hold(900);
  await press(rec, page, page.getByRole("button", { name: "Подобрать гостей" }), 300);
  await page.mouse.move(...REST);
  await rec.hold(1200);
  const sc = await scrollerOf(page);
  const top = await page.evaluate((s) => (s ? document.querySelector(s) : document.scrollingElement).scrollTop, sc);
  const table = await page.getByText("Почему подходит").first().boundingBox();
  await rec.scroll(sc, top + Math.max(0, table.y - 110), 1400);
  await rec.hold(2600);
  await rec.scroll(sc, top, 1200);
  await rec.hold(500);
  await press(rec, page, page.getByText("очистить", { exact: true }), 300);
  await rec.hold(500);
  await press(rec, page, page.getByText("Поиск аудитории", { exact: true }), 300);
  await page.mouse.move(...REST);
  await rec.hold(1400);
}

async function ideal(rec, page) {
  await rec.hold(1400);
  const sc = await scrollerOf(page);
  const top = await page.evaluate((s) => (s ? document.querySelector(s) : document.scrollingElement).scrollTop, sc);
  await rec.scroll(sc, top + 360, 1300);
  await rec.hold(1900);
  await rec.scroll(sc, top + 720, 1300);
  await rec.hold(1900);
  await rec.scroll(sc, top, 1700);
  await rec.hold(1500);
}

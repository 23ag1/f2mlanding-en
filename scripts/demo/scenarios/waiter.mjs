// Приложение официанта на телефоне: стол из трёх гостей, официант добавляет
// гостям блюда из подсказок. Окно 402×812 CSS (экран iPhone 16 Pro под строкой
// статуса), снимок ×3 и масштаб в 804×1624. Касания настоящие, отметки касания
// в кадре нет — как и курсора в роликах ноутбука.
import { clockScript } from "../lib/recorder.mjs";
import { harness, BANNED } from "../fixtures/waiter.mjs";

const WALL = "2026-11-26T19:40:00+03:00";

export const config = () => ({ size: [804, 1624], crf: 24, banned: BANNED, loopFade: 0.6 });

export async function open() {
  const { H, open: openTable } = await harness();
  const env = await openTable({ viewport: { width: 402, height: 812 } });
  await env.ctx.addInitScript(clockScript({ wall: WALL }));
  await env.ctx.addInitScript(`(() => { const st = document.createElement('style'); st.textContent = 'html,*{scroll-behavior:auto!important}'; const put = () => { if (document.head && !st.isConnected) document.head.appendChild(st); }; put(); new MutationObserver(put).observe(document, { childList: true, subtree: true }); })();`);
  await H.openFirstOrder(env.page);
  await env.page.waitForTimeout(2500);
  return { page: env.page, ctx: env.ctx, env, close: () => env.browser.close() };
}

async function tap(rec, page, loc, before = 120) {
  const b = await loc.first().boundingBox();
  await rec.hold(before);
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
}

export async function run(rec, { page }) {
  await rec.hold(1300);
  // Гостю 1 — чизкейк из подсказок.
  await tap(rec, page, page.getByRole("button", { name: /Чизкейк/ }));
  await rec.hold(1700);
  // Гость 2: подсказки меняются под него.
  await tap(rec, page, page.getByText("Гость 2", { exact: true }));
  await rec.hold(500);
  const fold = page.getByRole("button", { name: "Свернуть меню" });
  if (await fold.count()) await tap(rec, page, fold, 60);
  await rec.hold(1300);
  await tap(rec, page, page.getByRole("button", { name: /Медовик/ }));
  await rec.hold(2200);
}

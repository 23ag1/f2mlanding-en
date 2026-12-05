// Приложение официанта: стол из трёх гостей с правдоподобным заказом и подсказками.
// Всё — выдуманное: e2e-обвязка приложения (harness.mjs из репозитория официанта)
// отвечает на каждый запрос /api/v1/** сама, до бэка запросы не доходят. Здесь —
// меню, гости, подсказки с метками вкуса и правильное имя добавленного блюда
// (заглушка называла его «Новое <id>» с ценой 100 ₽, и это попадало в кадр).
const HARNESS = process.env.WAITER_HARNESS || "/root/f2m_stand/waiter/e2e/harness.mjs";

const CAT = {
  "Супы": [["Крем-суп из тыквы", 460], ["Том ям с креветкой", 690], ["Борщ", 420]],
  "Горячее": [["Паста карбонара", 680], ["Хачапури по-аджарски", 590], ["Котлеты из индейки", 540]],
  "Салаты": [["Салат «Цезарь»", 560], ["Салат с тунцом", 610], ["Греческий салат", 520]],
  "Десерты": [["Чизкейк «Нью-Йорк»", 390], ["Медовик", 360], ["Тирамису", 410]],
  "Напитки": [["Капучино", 260], ["Лимонад облепиховый", 320], ["Морс клюквенный", 240], ["Чай улун", 290]],
};

export async function harness() {
  // BASE и DSF обвязка читает при загрузке модуля.
  process.env.BASE ||= "https://f2mw.23ag.one";
  process.env.DSF ||= "3";
  const H = await import(HARNESS);
  const D = {};
  let id = 101;
  H.menu.length = 0;
  for (const [cat, list] of Object.entries(CAT)) {
    H.menu.push({ category_name: cat, dishes: list.map(([name, price]) => { const d = { id: id++, category: cat, name, description: "", price, image: null }; D[name] = d; return d; }) });
  }
  const byId = Object.fromEntries(Object.values(D).map((d) => [d.id, d]));
  const line = (cid, name, q = 1) => ({ dish_id: D[name].id, dish_name: name, quantity: q, price: D[name].price, subtotal: D[name].price * q, status: "new", modifiers: [], comment: "", client_id: cid });
  const guest = (g, items) => {
    const cid = 1000 + g;
    const basket = items.map((n) => line(cid, n));
    return { client_id: cid, name: `Гость ${g + 1}`, mood: "", hunger: "normal", checkedIn: true, allergies: [], dislikes: [], basket, total_cost: basket.reduce((s, b) => s + b.subtotal, 0) };
  };
  const guests = [
    guest(0, ["Крем-суп из тыквы", "Паста карбонара", "Капучино"]),
    guest(1, ["Салат «Цезарь»", "Лимонад облепиховый"]),
    guest(2, ["Том ям с креветкой", "Чай улун"]),
  ];
  const rec = (name, tags) => ({ id: D[name].id, name, price: D[name].price, category: D[name].category, tags });
  const RECS = {
    1000: [rec("Чизкейк «Нью-Йорк»", ["гастропара"]), rec("Салат с тунцом", ["любит рыбу"]), rec("Лимонад облепиховый", ["хит"])],
    1001: [rec("Медовик", ["сладкоежка"]), rec("Морс клюквенный", ["любит кислинку"]), rec("Капучино", ["берёт всегда"])],
    1002: [rec("Тирамису", ["сладкоежка"]), rec("Хачапури по-аджарски", ["гастропара"]), rec("Морс клюквенный", ["хит"])],
  };

  async function open(opts = {}) {
    const env = await H.openApp({ guests, ...opts });
    await env.ctx.route("**/api/v1/waiter/recommendations/**", (route) => {
      const m = new URL(route.request().url()).pathname.match(/recommendations\/(\d+)$/);
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ recommendations: m ? RECS[m[1]] || [] : [] }) });
    });
    // Добавление блюда отвечаем сами — с настоящим названием и ценой из меню.
    // Зарегистрировано позже обвязки, поэтому срабатывает первым.
    await env.ctx.route(/\/basket\/(-?\d+)\/(add-operation|modify)(\/terminal)?$/, async (route) => {
      const req = route.request();
      const body = req.postDataJSON?.() ?? {};
      const cid = Number(req.url().match(/\/basket\/(-?\d+)\//)[1]);
      const g = env.state.guests.find((x) => x.client_id === cid);
      const d = byId[body.dish_id];
      const isAdd = req.method() === "POST" && g && d && (body.delta ?? 0) > 0 && (body.new_line || /add-operation/.test(req.url()));
      if (!isAdd) return route.fallback();
      const qty = body.delta ?? 1;
      g.basket.push({ dish_id: d.id, dish_name: d.name, quantity: qty, price: d.price, subtotal: d.price * qty, status: "new", modifiers: body.modifiers ?? [], comment: body.comment || "", client_id: cid, line_id: body.line_id, revision: 1 });
      g.total_cost = g.basket.reduce((s, b) => s + b.subtotal, 0);
      env.state.modifyBody.push(body);
      return route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ success: true, added: true, message: "Корзина обновлена", line: d.name, line_id: body.line_id, revision: 1 }) });
    });
    return env;
  }
  return { H, open };
}

/** Чего не должно быть в кадре официанта. */
export const BANNED = ["Новое ", "100,00 ₽", "Кофемани", "Лесная"];

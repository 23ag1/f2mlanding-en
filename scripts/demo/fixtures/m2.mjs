// Панель M2 на стенде ходит в подставной бэк, но часть его ответов — настоящие:
// «Оценка эффективности» — живые ответы прода клиента за 1, 7 и 30 дней (заменены
// только имена официантов), сегменты гостей — названия из настоящей модели
// клиента, а в подписях и каталоге — имя клиента, его точка и его группы меню.
// Для ролика все ответы /api/v1/admin/* подменяются в браузере выдуманными:
// эффективность, гости, сегменты, меню и подбор аудитории собираются здесь
// целиком, в остальных ответах стенда вычищаются названия. Запросы на запись в
// стенд не уходят вовсе — на них отвечаем сами.
//
// Выдумка — сеть ресторанов среднего размера: ~390 гостей в день, средний чек на
// гостя ~2 200 ₽, вклад рекомендаций ~9–10 % оборота. Внутри каждого ответа цифры
// сходятся: оборот = без рекомендаций + прирост, гости = сумма по часам,
// сценарии = вошедшие гости, «N из M» и проценты считаются из тех же чисел.

import { json } from "../lib/browser.mjs";

// ---------- случайность с семенем: каждый запуск — те же цифры ----------
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r, list) => list[Math.floor(r() * list.length)];
const jitter = (r, k) => 1 + (r() * 2 - 1) * k;
/** Разложить целое total по весам так, чтобы сумма сошлась точно. */
function split(total, weights) {
  const sum = weights.reduce((a, b) => a + b, 0);
  const raw = weights.map((w) => (total * w) / sum);
  const out = raw.map(Math.floor);
  let left = total - out.reduce((a, b) => a + b, 0);
  raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (left-- > 0) out[i]++; });
  return out;
}
const money = (v) => (Math.round(v * 100) / 100).toFixed(2);
const exact = (v) => String(v);

// ---------- меню сети: категории и блюда ----------
const MENU = {
  "Холодные закуски": ["Ростбиф с горчичным соусом", "Паштет из куриной печени", "Сельдь с картофелем", "Хумус с овощами", "Сырная тарелка", "Брускетта с вяленой говядиной", "Тартар из лосося", "Овощи гриль с фетой"],
  "Салаты": ["Цезарь с курицей", "Цезарь с креветками", "Греческий салат", "Оливье с телятиной", "Салат с тунцом", "Тёплый салат с ростбифом", "Салат с печёной свёклой", "Салат из томатов с бурратой", "Салат с уткой", "Витаминный салат", "Салат с киноа"],
  "Супы": ["Борщ со сметаной", "Куриный бульон с лапшой", "Крем-суп из тыквы", "Грибной крем-суп", "Том ям с креветками", "Уха по-фински", "Солянка сборная"],
  "Горячие блюда": ["Бефстроганов с пюре", "Котлеты из индейки", "Стейк из говядины", "Лосось на гриле", "Утиная ножка конфи", "Куриная грудка с овощами", "Щёчки говяжьи томлёные", "Дорадо на гриле", "Плов с бараниной", "Пельмени с говядиной", "Вареники с картофелем", "Бургер с говядиной", "Шницель из телятины", "Треска с пюре из цветной капусты"],
  "Паста": ["Карбонара", "Болоньезе", "Паста с лососем в сливочном соусе", "Паста с белыми грибами", "Феттуччине с курицей", "Паста с морепродуктами", "Лазанья", "Ризотто с грибами", "Паста песто"],
  "Гарниры": ["Картофельное пюре", "Картофель фри", "Овощи на гриле", "Рис с овощами", "Гречка с маслом", "Шпинат со сливками"],
  "Лимонады": ["Лимонад облепиховый", "Лимонад малина-мята", "Лимонад цитрусовый", "Лимонад маракуйя", "Морс клюквенный", "Морс брусничный"],
  "Кофе": ["Эспрессо", "Американо", "Капучино", "Латте", "Флэт уайт", "Раф ванильный", "Какао"],
  "Чай": ["Чай чёрный", "Чай зелёный", "Чай с облепихой", "Чай имбирный", "Чай улун", "Чай травяной"],
  "Вино": ["Шардоне", "Совиньон блан", "Пино гриджио", "Рислинг", "Пино нуар", "Каберне совиньон", "Мерло", "Темпранильо", "Розе", "Шираз", "Мальбек", "Кьянти", "Гевюрцтраминер", "Вионье", "Санджовезе"],
  "Игристое": ["Просекко", "Кава", "Ламбруско", "Брют российский", "Асти"],
  "Коктейли": ["Апероль шприц", "Негрони", "Мохито", "Маргарита", "Олд фэшн", "Космополитен", "Джин-тоник", "Белый русский"],
  "Торты": ["Медовик", "Наполеон", "Чизкейк Нью-Йорк", "Красный бархат", "Морковный торт", "Шоколадный торт"],
  "Десерты": ["Тирамису", "Панна котта", "Шоколадный фондан", "Эклер", "Яблочный штрудель", "Профитроли", "Крем-брюле", "Сорбет ягодный"],
  "Выпечка": ["Круассан", "Синнабон", "Пирожок с капустой", "Слойка с вишней", "Сырники со сметаной", "Блины с творогом"],
  "Детское меню": ["Детские макароны с сыром", "Куриные наггетсы", "Детские котлетки с пюре", "Детский бургер"],
};
const TAGS = [
  ["taste", "taste.sweet", "сладкое"], ["taste", "taste.spicy", "острое"], ["taste", "taste.salty", "солёное"],
  ["taste", "taste.sour", "кислинка"], ["taste", "taste.umami", "умами"], ["texture", "texture.creamy", "Кремовый"],
  ["texture", "texture.crispy", "Хрустящий"], ["texture", "texture.hot_served", "Горячая подача"],
];
export const menuDishes = (() => {
  const r = rng(7);
  const out = [];
  let n = 1;
  for (const [category, names] of Object.entries(MENU)) {
    for (const name of names) {
      const tags = [];
      const k = 1 + Math.floor(r() * 2);
      for (let i = 0; i < k; i++) {
        const [axis, key, label] = pick(r, TAGS);
        if (!tags.some((t) => t.key === key)) tags.push({ axis, key, label });
      }
      out.push({ id: `sku-${n++}`, category, name, tags });
    }
  }
  return out;
})();

// ---------- оценка эффективности ----------
const PERIODS = {
  1: { guests: 386, perGuest: 2214.6, inc: 0.0937, pot: 0.0862, card: 0.784, resp: 73.8, seed: 11, noise: 0.16, fill: -1.4 },
  7: { guests: 2753, perGuest: 2187.3, inc: 0.1012, pot: 0.0905, card: 0.712, resp: 68.4, seed: 17, noise: 0.06, fill: 1.3 },
  30: { guests: 11862, perGuest: 2163.9, inc: 0.0968, pot: 0.0931, card: 0.668, resp: 66.1, seed: 23, noise: 0.03, fill: 2.9 },
  90: { guests: 34917, perGuest: 2149.2, inc: 0.0951, pot: 0.0947, card: 0.659, resp: 65.3, seed: 29, noise: 0.02, fill: 3.4 },
};
/** Гости по часам работы зала: обеденный и вечерний пики. */
const HOUR_W = { 9: 0.25, 10: 0.42, 11: 0.68, 12: 1.22, 13: 1.56, 14: 1.31, 15: 0.83, 16: 0.66, 17: 0.79, 18: 1.14, 19: 1.52, 20: 1.43, 21: 1.06, 22: 0.67, 23: 0.36 };
/** Сценарии — те же, что в «Идеальном заказе» панели. */
const SCEN = [
  { id: "s-base", name: "Базовый", share: 0.46, lpg: 318, cats: ["Горячее", "Напитки б/а"], versions: 1 },
  { id: "6f1c2a9e-1d4b-4c55-9a51-3b8f0e2d7a11", name: "Деловой обед", share: 0.15, lpg: 271, cats: ["Супы", "Горячее"], versions: 2 },
  { id: "8d2e4b17-5c3a-4f0e-b2d9-7a6c1e9f3b22", name: "Пара на ужине", share: 0.12, lpg: 394, cats: ["Алкоголь", "Десерты"], versions: 2 },
  { id: "a3b5c7d9-2e4f-4a61-8c73-9d1e5f7a2b33", name: "Быстрый обед соло", share: 0.11, lpg: 176, cats: ["Горячее", "Напитки б/а"], versions: 1 },
  { id: "c4d6e8fa-3f5a-4b72-9d84-ae2f6a8b3c44", name: "С ребёнком", share: 0.09, lpg: 236, cats: ["Десерты", "Напитки б/а"], versions: 1 },
  { id: "e5f7a9bc-4a6b-4c83-ae95-bf3a7b9c4d55", name: "Завтрак соло", share: 0.07, lpg: 124, cats: ["Напитки б/а", "Десерты"], versions: 1 },
];
const CAT_ID = { "Горячее": "g-1a7c3e", "Напитки б/а": "g-2b8d4f", "Супы": "g-3c9e5a", "Алкоголь": "g-4daf6b", "Десерты": "g-5eb07c" };
const WAITERS = ["Анна Морозова", "Игорь Лебедев", "Мария Волкова", "Дмитрий Орлов", "Ольга Зайцева", "Сергей Никитин", "Елена Карпова", "Артём Белов"];
const TOOLS = ["gastro", "novelty", "standard", "active", "task", "contest"];
const TOOL_SHARE = { gastro: 0.054, novelty: 0.097, standard: 0.162, active: 0.083, task: 0.046, contest: 0.061 };

function periodOf(days) {
  const d = Number(days) || 1;
  return d <= 1 ? 1 : d <= 7 ? 7 : d <= 30 ? 30 : 90;
}

export function efficiency(daysParam) {
  const days = periodOf(daysParam);
  const p = PERIODS[days];
  const r = rng(p.seed);
  // Оборот
  const without = Math.round((p.guests * p.perGuest) / (1 + p.inc));
  const inc = Math.round(without * p.inc * jitter(r, 0.02));
  const current = without + inc;
  const potential = current * p.pot;
  // Гости по часам и наполняемость
  const hoursList = Object.keys(HOUR_W).map(Number);
  const perHour = split(p.guests, hoursList.map((h) => HOUR_W[h] * jitter(r, p.noise)));
  const excluded = Math.round(p.guests * 0.071 * jitter(r, 0.1));
  const included = p.guests - excluded;
  const obsHour = split(included, perHour);
  const fillBase = 72.4 + p.fill + (r() * 2 - 1) * 1.2;
  const fills = hoursList.map((h, i) => {
    const rush = HOUR_W[h] > 1.2 ? -3.1 : HOUR_W[h] < 0.5 ? 2.2 : 0;
    return Math.min(96, Math.max(41, fillBase + rush + (r() * 2 - 1) * (days === 1 ? 9 : 4.5) + (i % 5 === 3 ? -6 : 0)));
  });
  const fillAvg = obsHour.reduce((a, g, i) => a + g * fills[i], 0) / Math.max(1, included);
  // Сценарии: гости вошедших — по долям, деньги — от потерь на гостя
  const scen = SCEN.filter((s) => days > 1 || s.share >= 0.09);
  const sg = split(included, scen.map((s) => s.share * jitter(r, 0.08)));
  const losses = scen.map((s, i) => {
    const loss = sg[i] * s.lpg * jitter(r, 0.07);
    const a = loss * (0.36 + r() * 0.06), b = loss * (0.24 + r() * 0.05);
    return {
      scenario_id: s.id, name: s.name, guests: sg[i], loss: money(loss), versions: days === 1 ? 1 : s.versions,
      realism_pct: exact(+(6 + r() * 5).toFixed(4)),
      top_categories: [{ category_id: CAT_ID[s.cats[0]], loss: money(a), name: s.cats[0] }, { category_id: CAT_ID[s.cats[1]], loss: money(b), name: s.cats[1] }],
    };
  }).filter((s) => s.guests >= 5).sort((a, b) => Number(b.loss) - Number(a.loss));
  const byReason = split(excluded, [0.86, 0.02, 0.12]);
  // Официанты: гости вошедших — по официантам
  const wg = split(included, WAITERS.map(() => jitter(r, 0.35)));
  const waiters = WAITERS.map((name, i) => ({ id: 310400 + i * 37, name, guests: wg[i] }));
  const share = Object.fromEntries(TOOLS.map((t) => [t, TOOL_SHARE[t] * jitter(r, 0.08)]));
  const igsInstruments = TOOLS.map((tool) => {
    const num = Math.round(p.guests * share[tool]);
    return { tool, numerator_guests: num, denominator_guests: p.guests, percentage: ((num / p.guests) * 100).toFixed(2), matched_orders: Math.round(num * 0.61), partial: false };
  });
  const observedTools = TOOLS.map((tool) => {
    const shown = tool === "contest" ? 0 : Math.round(p.guests * (tool === "novelty" ? 3.6 : tool === "active" ? 3.1 : tool === "standard" ? 1.4 : tool === "gastro" ? 0.75 : 0.24) * jitter(r, 0.1));
    const sold = tool === "contest" ? 0 : Math.max(1, Math.round(shown * (tool === "standard" ? 0.021 : tool === "gastro" ? 0.013 : tool === "task" ? 0.018 : 0.005) * jitter(r, 0.2)));
    return { tool, shown, sold, conversion_pct: shown ? exact((sold / shown) * 100) : null, below_average: shown ? sold / shown < 0.01 : null, working: shown ? sold / shown >= 0.01 : null };
  });
  const avgOf = (tool) => { const t = observedTools.find((x) => x.tool === tool); return t.shown ? (t.sold / included) * 100 : 0; };
  const observedWaiters = waiters.map((w) => ({
    waiter_id: w.id, name: w.name, guests: w.guests,
    tools: TOOLS.map((tool) => {
      const shown = Math.round((observedTools.find((x) => x.tool === tool).shown * w.guests) / included);
      const sold = Math.round((observedTools.find((x) => x.tool === tool).sold * w.guests * jitter(r, 0.6)) / included);
      const per100 = w.guests ? (sold / w.guests) * 100 : 0;
      return { tool, shown, sold, per_100_guests: exact(per100), leader_pct: exact(Math.min(100, per100 * 55)), restaurant_average: exact(avgOf(tool)) };
    }),
  }));
  const waiterLosses = waiters.map((w) => {
    const loss = w.guests * 268 * jitter(r, 0.25);
    const s0 = losses[0], s1 = losses[1] ?? losses[0];
    const g0 = Math.round(w.guests * 0.55), g1 = w.guests - g0;
    const l0 = loss * 0.6, l1 = loss - l0;
    return {
      waiter_id: w.id, name: w.name, guests: w.guests, excluded_guests: Math.round(w.guests * 0.04), complete: false,
      loss: money(loss), loss_per_100_guests: money((loss / Math.max(1, w.guests)) * 100),
      top_places: [{ scenario_id: s0.scenario_id, scenario: s0.name, category_id: s0.top_categories[0].category_id, category: s0.top_categories[0].name, loss: money(l0 * 0.4), loss_per_100_guests: money(((l0 * 0.4) / Math.max(1, w.guests)) * 100) }],
      scenarios: [
        { scenario_id: s0.scenario_id, scenario: s0.name, guests: g0, loss: money(l0), loss_per_100_guests: money((l0 / Math.max(1, g0)) * 100), top_places: [{ category_id: s0.top_categories[0].category_id, category: s0.top_categories[0].name, loss_per_100_guests: money(((l0 * 0.4) / Math.max(1, g0)) * 100) }] },
        { scenario_id: s1.scenario_id, scenario: s1.name, guests: g1, loss: money(l1), loss_per_100_guests: money((l1 / Math.max(1, g1)) * 100), top_places: [{ category_id: s1.top_categories[0].category_id, category: s1.top_categories[0].name, loss_per_100_guests: money(((l1 * 0.4) / Math.max(1, g1)) * 100) }] },
      ],
    };
  });
  const closed = Math.round(p.guests * 0.71);
  const body = {
    definition: "mobile_closed_efficiency_v1",
    availability: { turnover: true, recommendations: true, card_revenue: true, guest_count: true, ideal_fill: false, potential: false, maximum: days === 1, tools: false, waiter_tools: false },
    missing: ["captured_tool_tags", "leader_sample_min_five_guests", "qualified_order_owner"],
    turnover: { current: exact(current), without_recommendations: exact(without), with_potential: null, matched_increment: exact(inc), matched_increment_pct: exact((inc / without) * 100), potential_increment: null, potential_increment_pct: null },
    guests: { count: p.guests, fill_pct: null, hours: hoursList.map((hour, i) => ({ hour, guests: perHour[i], fill_pct: null, highlight: false })) },
    recommendations: { matched_revenue: exact(inc), card_revenue: exact(Math.round(inc * p.card)), response_pct: exact(p.resp + (r() * 2 - 1) * 0.6), potential: null, maximum: days === 1 ? exact(Math.round(current * 1.108)) : null, realism_pct: null },
    scenario_losses: losses,
    tools: null,
    observed_tools: observedTools,
    tool_history_complete: false,
    waiters: null,
    observed_waiters: observedWaiters,
    loss_per_100_guests: null,
    loss_per_100_guests_status: "data_unavailable",
    counting: { tool_sales: "distinct_product_per_closed_order_guest_tool", waiter_tool_sales: "distinct_product_per_closed_order_guest_waiter_tool", loss_per_100_guests: "scenario_losses_as_specified" },
    observed_closed_orders: closed,
    scenario_coverage: { total_guests: p.guests, included_guests: included, excluded_guests: excluded, excluded_by_reason: { captured_guest_scenario: byReason[0], qualified_order_owner: byReason[1], leader_sample_min_five_guests: byReason[2] }, complete: false, basis: "last_main_feed_per_guest_partitioned_by_scenario_structure" },
    observed_recommendations: { potential: money(potential), maximum: exact(Math.round(current * 1.31)), fill_pct: exact(fillAvg), fill_included_guests: included, included_guests: included, complete: false },
    observed_hours: hoursList.map((hour, i) => ({ hour, guests: obsHour[i], fill_pct: exact(fills[i]) })),
    exclusions: { test_waiter_ids: [], closed_orders: 0, policy: "test_flag_exact_test_name_or_configured_service_id" },
    scenario_source_counts: { captured_legacy_row_names: Math.round(included * 0.8), reconstructed_closed_check: included - Math.round(included * 0.8) },
    tool_capture_coverage: { web: { known_cards: Math.round(p.guests * 2.1), unknown_cards: 0 }, native: { known_cards: Math.round(p.guests * 9.4), unknown_cards: Math.round(p.guests * 0.03) } },
    waiter_losses: waiterLosses,
    scenario_names: Object.fromEntries(SCEN.map((s) => [s.id, s.name])),
    source: "web_tables+iiko_order_history+native_rec_chain",
    closed_orders: closed,
    line_money: { basis: "menu_price_without_discounts", receipt_lines: 0, menu_price_lines: Math.round(p.guests * 2.6), unpriced_lines: Math.round(p.guests * 0.13) },
    app_orders: Math.round(closed * 0.86),
    web_orders: Math.round(closed * 0.14),
    instrument_execution: days === 1 ? { available: false, reason: "execution_source_unavailable" } : { available: true, basis: "existing_goal_and_contest_rules", tools: { task: { configured: 9, counted_quantity: Math.round(p.guests * 0.031) }, contest: { configured: 2, counted_quantity: Math.round(p.guests * 0.43) } } },
    gastro_proposals: { available: false, reason: "proposal_capture_not_started", coverage_since: null },
    tool_sales_basis: "unique_purchased_product_per_closed_order_guest_and_tool",
  };
  if (days > 1) {
    body.staff_period_basis = "order_opened_day";
    body.instrument_guest_share = {
      available: true, definition: "stand_example_guest_share", denominator_guests: p.guests, total_orders: Math.round(p.guests * 0.69), contest_dish_count: 5,
      instruments: igsInstruments, coverage: { unknown_guest_orders: 0, unknown_item_orders: 0 },
      by_waiter: waiters.map((w) => ({
        waiter_id: w.id, name: w.name, guests: w.guests, orders: Math.round(w.guests * 0.69),
        instruments: TOOLS.map((tool) => {
          const num = Math.round(w.guests * share[tool] * jitter(r, 0.3));
          return { tool, numerator_guests: num, denominator_guests: w.guests, percentage: w.guests ? ((num / w.guests) * 100).toFixed(2) : null, partial: false };
        }),
      })),
    };
  }
  return body;
}

// ---------- гости, сегменты, подбор аудитории ----------
const FIRST_F = ["Анна", "Мария", "Елена", "Ольга", "Наталья", "Ирина", "Татьяна", "Екатерина", "Светлана", "Юлия", "Дарья", "Алина", "Полина", "Ксения", "Виктория", "Марина"];
const FIRST_M = ["Алексей", "Дмитрий", "Сергей", "Андрей", "Михаил", "Иван", "Павел", "Максим", "Артём", "Николай", "Владимир", "Евгений", "Кирилл", "Роман", "Олег", "Георгий"];
const LAST = "АБВГДЕЗИКЛМНОПРСТФХЧШЯ";
const AGES = ["18-24", "25-34", "25-34", "35-44", "35-44", "45-54", "55+"];
export const ARCHETYPES = [
  { archetype_id: "seg-meat", label: "говядина + травы/специи + соусы", top_dims: [{ dim: "beef", value: 0.574 }, { dim: "herb_spice", value: 0.413 }, { dim: "sauce_condiment", value: 0.336 }] },
  { archetype_id: "seg-fish", label: "рыба + овощи + морепродукты", top_dims: [{ dim: "fish", value: 0.522 }, { dim: "vegetable", value: 0.437 }, { dim: "seafood", value: 0.291 }] },
  { archetype_id: "seg-bakery", label: "выпечка + ягоды + чай", top_dims: [{ dim: "grain_bakery", value: 0.493 }, { dim: "berry", value: 0.358 }, { dim: "tea", value: 0.307 }] },
  { archetype_id: "seg-sweet", label: "сладости/шоколад + молочное", top_dims: [{ dim: "sweetener_chocolate", value: 0.631 }, { dim: "dairy", value: 0.379 }] },
  { archetype_id: "seg-cheese", label: "сыр + грибы", top_dims: [{ dim: "cheese", value: 0.548 }, { dim: "mushroom", value: 0.326 }] },
];
const PROFILE_TOTAL = 1284;

function profileAt(i) {
  const r = rng(1000 + i);
  const female = r() < 0.56;
  const fio = `${pick(r, female ? FIRST_F : FIRST_M)} ${LAST[Math.floor(r() * LAST.length)]}.`;
  const user_id = String(100000000 + Math.floor(rng(500 + i)() * 899999999));
  const conf = () => 34 + Math.floor(r() * 42);
  const taste = [];
  if (r() < 0.38) taste.push({ slug: "taste.sweet", label: "сладость", value: r() < 0.5 ? 80 : 30, confidence_pct: conf() });
  if (r() < 0.29) taste.push({ slug: "taste.spicy", label: "острота", value: null, confidence_pct: conf() });
  if (r() < 0.21) taste.push({ slug: "taste.salty", label: "солёность", value: null, confidence_pct: conf() });
  if (r() < 0.16) taste.push({ slug: "taste.sour", label: "кислинка", value: null, confidence_pct: conf() });
  if (r() < 0.12) taste.push({ slug: "taste.umami", label: "умами", value: null, confidence_pct: conf() });
  const groups = [{ key: "taste", title: "ВКУС", confidence_pct: 60, tags: taste }];
  const pr = r();
  if (pr < 0.22) groups.push({ key: "price", title: "ЦЕНОВОЙ СЕГМЕНТ", confidence_pct: 60, tags: [{ slug: "price.premium", label: "премиум", value: null, confidence_pct: conf() }] });
  else if (pr < 0.41) groups.push({ key: "price", title: "ЦЕНОВОЙ СЕГМЕНТ", confidence_pct: 60, tags: [{ slug: "price.economy", label: "эконом", value: null, confidence_pct: conf() }] });
  else if (pr < 0.55) groups.push({ key: "price", title: "ЦЕНОВОЙ СЕГМЕНТ", confidence_pct: 60, tags: [{ slug: "price.mid_check", label: "средний чек", value: null, confidence_pct: conf() }] });
  const co = r();
  const company = co < 0.17 ? "company.family" : co < 0.31 ? "company.sharing" : co < 0.4 ? "company.romantic" : co < 0.52 ? "company.solo_likely" : null;
  if (company) groups.push({ key: "company", title: "КОМПАНИЯ", confidence_pct: 60, tags: [{ slug: company, label: { "company.family": "семья", "company.sharing": "компания", "company.romantic": "романтика", "company.solo_likely": "соло" }[company], value: null, confidence_pct: conf() }] });
  const purchases = 1 + Math.floor(r() * r() * 14);
  const fav = [];
  const nf = purchases < 2 ? 0 : 1 + Math.floor(r() * 2.4);
  for (let k = 0; k < nf; k++) {
    const d = menuDishes[Math.floor(r() * menuDishes.length)];
    if (!fav.some((f) => f.sku === d.id)) fav.push({ sku: d.id, name: d.name, share_pct: 12 + Math.floor(r() * 30), items_count: 1 + Math.floor(r() * purchases), categories: [d.category] });
  }
  const beh = [];
  if (fav.length && r() < 0.45) beh.push({ code: "repeat_favorite", label: "повторяет любимое", share_pct: 18 + Math.floor(r() * 30), evidence: fav[0].name });
  if (r() < 0.24) beh.push({ code: "likes_new_items", label: "пробует новое", share_pct: 15 + Math.floor(r() * 25) });
  const tm = r();
  if (tm < 0.3) beh.push({ code: "time.lunch", label: "чаще обед", share_pct: 40 + Math.floor(r() * 35) });
  else if (tm < 0.58) beh.push({ code: "time.dinner", label: "чаще ужин", share_pct: 40 + Math.floor(r() * 35) });
  else if (tm < 0.66) beh.push({ code: "time.breakfast", label: "чаще завтрак", share_pct: 35 + Math.floor(r() * 30) });
  // Сегмент — когда покупок достаточно: от четырёх всегда, от двух — у части гостей.
  const seg = purchases >= 4 || (purchases >= 2 && r() < 0.5) ? ARCHETYPES[Math.floor(r() * ARCHETYPES.length)] : null;
  return {
    user_id, fio, age: pick(r, AGES), sex: female ? "female" : "male", taste_profile: "", meta: { purchase_ids_count: purchases },
    tags: [], tag_groups: groups, hints: [], favorite_dishes: fav, behavior_patterns: beh,
    _seg: seg ? { archetype_id: seg.archetype_id, label: seg.label, confidence: +(0.42 + r() * 0.5).toFixed(2), status: "assigned" }
      : { archetype_id: null, label: "", confidence: null, status: purchases < 2 ? "no_purchase_history" : "insufficient_signal" },
  };
}
const profiles = Array.from({ length: PROFILE_TOTAL }, (_, i) => profileAt(i));
const byId = new Map(profiles.map((p) => [p.user_id, p]));
const clean = ({ _seg, ...p }) => p;

export function profilesPage(url) {
  const limit = Number(url.searchParams.get("limit")) || 50;
  const offset = Number(url.searchParams.get("offset")) || 0;
  const q = (url.searchParams.get("q") || url.searchParams.get("search") || "").toLowerCase();
  const list = q ? profiles.filter((p) => p.fio.toLowerCase().includes(q) || p.user_id.includes(q)) : profiles;
  return { profiles: list.slice(offset, offset + limit).map(clean), total: offset === 0 ? list.length : null, limit, offset, has_more: offset + limit < list.length, scope: { label: "Все заведения", note: `Известно гостей: ${list.length}` } };
}

export function guestArchetypes(body) {
  const ids = body?.user_ids ?? [];
  return { guests: Object.fromEntries(ids.map((id) => [id, byId.get(String(id))?._seg ?? { archetype_id: null, label: "", confidence: null, status: "no_purchase_history" }])) };
}

/** Подбор аудитории: гости, у которых в любимых есть блюда выбранных категорий или блюда. */
export function dishSegment(body) {
  const echo = (t) => {
    if (!t) return null;
    const items = t.items?.length ? t.items : [{ kind: t.kind || "dish", value: String(t.value ?? ""), label: t.label || "" }];
    const cats = items.filter((i) => i.kind === "category").map((i) => i.value);
    const ids = items.filter((i) => i.kind === "dish").map((i) => i.value);
    const dishes = menuDishes.filter((d) => cats.includes(d.category) || ids.includes(d.id));
    return { kind: t.kind || "dish", value: items[0].value, label: t.label || items.map((i) => i.label).join(" + "), categories: cats, dish_ids: dishes.map((d) => d.id), dishes_count: dishes.length, tags: [], tag_labels: {}, items };
  };
  const target = echo(body?.target) || echo({ kind: "dish", value: body?.dish_id, label: "Блюдо" });
  const anchor = echo(body?.anchor);
  const wanted = new Set(target.dish_ids);
  const scored = profiles.slice(0, 600).map((p) => {
    const hit = p.favorite_dishes.find((f) => wanted.has(f.sku));
    const sameCat = p.favorite_dishes.find((f) => target.categories.includes(f.categories[0]));
    const score = (hit ? 0.55 : 0) + (sameCat ? 0.2 : 0) + (p.tag_groups[0].tags.length ? 0.1 : 0) + rng(Number(p.user_id) % 9973)() * 0.15;
    return { p, hit, sameCat, score };
  }).filter((x) => x.score > 0.3).sort((a, b) => b.score - a.score);
  // Подборка как у бэка: несколько гостей уже брали блюда, остальные подходят по профилю.
  const bought = scored.filter((x) => x.hit).slice(0, 3);
  const rest = scored.filter((x) => !x.hit).slice(0, 9 - bought.length);
  const top = [...bought, ...rest].sort((a, b) => b.score - a.score);
  const guests = top.map(({ p, hit, sameCat, score }) => ({
    guest_id: p.user_id, user_id: p.user_id, name: p.fio, match_score: +Math.min(0.97, score).toFixed(2), already_bought: Boolean(hit),
    reasons: hit ? ["уже покупал блюдо"] : sameCat ? ["берёт блюда этой категории"] : ["совпадает с ЦВП гостя"], matched_tags: p.tag_groups[0].tags.map((t) => t.slug).slice(0, 2),
    favorite_dishes: p.favorite_dishes, behavior_patterns: p.behavior_patterns,
  }));
  return {
    dish: { sku: target.dish_ids[0] ?? "", name: target.label, categories: target.categories }, target, anchor, mode: anchor ? "pair" : "single",
    guests, count: guests.length, profile_pool: 600, profile_total: PROFILE_TOTAL, window_days: 180,
    scope: { label: "Все заведения" }, notes: ["Гостей, которые уже покупали блюдо, не исключаем: помечаем «уже брал»."],
  };
}

// ---------- остальные ответы стенда: вычистить названия ----------
const SCRUB = [
  ["Кофемания Лесная", "Ресторан на Набережной"],
  ["Кофемании Лесной", "Ресторана на Набережной"],
  ["Управляющий Лесной", "Управляющий"],
  ["Кофемания", "Все заведения"],
  ["Кофемании", "сети"],
  ["coffeemania", "restaurant"],
  ["Шеф Супры", "Шеф-повар"],
  ["Супра", "Ресторан на Садовой"],
  ["Пробка", "Ресторан у парка"],
  ["Cake Buro", "Торты"],
  ["Десерты&Фрукты", "Фрукты и ягоды"],
  ["Кф дома ", ""],
  ["Кф ", ""],
  ["Хинкали", "Пельмени"],
  ["Хачапури", "Пирог с сыром"],
  ["Харчо", "Солянка"],
  ["Шоти", "Хлеб"],
  ["Бармалини", "Детский"],
  ["demo: ", ""],
];
export const scrub = (text) => SCRUB.reduce((s, [a, b]) => s.split(a).join(b), text);

/** Подставить ответы API панели. Запись (POST/PUT/PATCH/DELETE) в стенд не уходит. */
export async function installM2(ctx) {
  await ctx.route(/\/api\/v1\/admin\//, async (route) => {
    const req = route.request();
    const url = new URL(req.url());
    const path = url.pathname.replace(/^\/api\/v1\/admin/, "");
    const method = req.method();
    if (method === "GET" && path === "/analytics/efficiency") return json(route, efficiency(url.searchParams.get("days")));
    if (method === "GET" && path === "/cvp-profiles") return json(route, profilesPage(url));
    if (method === "GET" && path === "/archetypes") return json(route, { archetypes: ARCHETYPES, supported: true });
    if (method === "POST" && path === "/archetypes/guests") return json(route, guestArchetypes(req.postDataJSON()));
    if (method === "POST" && path === "/cvp/dish-segment") return json(route, dishSegment(req.postDataJSON()));
    if (method === "GET" && path === "/menu") return json(route, { source: "restaurant", restaurant: "Все заведения", editable: true, count: menuDishes.length, dishes: menuDishes });
    if (method === "GET" && path === "/whoami") return json(route, { role: "team", label: "Все заведения", restaurant_id: "coffeemania", can_switch: true });
    if (method !== "GET") return json(route, { ok: true, success: true });
    // Поток событий меню — пустой и держится открытым на стороне стенда.
    if (path.endsWith("/events")) return route.continue();
    const res = await route.fetch();
    const ct = res.headers()["content-type"] || "";
    if (!ct.includes("json")) return route.fulfill({ response: res });
    return route.fulfill({ status: res.status(), contentType: "application/json", body: scrub(await res.text()) });
  });
}

/** Чего не должно быть в кадре панели. */
export const BANNED = [
  "Кофемани", "Лесная", "Лесной", "Cake Buro", "Десерты&", "Супра", "demo:", "Петров", "900000",
  "906 035", "1 013 495", "1 123 882", "107 460", "110 387", "88 280", "319 гост",
  "6 081 247", "6 721 197", "7 749 776", "639 950", "1 028 579", "390 030", "3 169",
  "20 214 255", "22 347 785", "24 737 134", "2 133 530", "2 389 349", "1 367 480", "15 074",
  "54 820", "29 466", "15 331", "1 092 939", "489 463", "291 084", "396 583", "234 064", "128 188",
  "7 380 гост", "1 955 гост", "1 225 гост", "1 430 гост", "кофеман", "ЗОЖ",
  "молочное + классический кофе", "жирное + молочное", "Вино Белое", "Позиция меню", "Харчо", "Шоти",
];

// Кабинет M1 без ключа показывает «пример данных»: цифры считает сам браузер из
// констант в сборке (demoReport), тексты гипотез — из hypotheses.json. И те и
// другие повторяют порядок настоящих цифр клиента, а названия — его точки,
// модели и блюда. Для ролика подменяем ответы стенда на лету, в браузере:
// - в сборке меняем константы примера (выручка, доли, гости, показы, сессии),
//   названия точек и блюд, имя клиента в подсказках;
// - в hypotheses.json — даты, итоги и числа в текстах гипотез.
// Всё остальное приложение досчитывает само, поэтому цифры сходятся между собой:
// итог = сумма по дням, «N из M», доли сессий в сумме 100.
// Стенд, его код и данные не трогаются.

/** [что, на что, сколько раз должно встретиться]. Не совпало число — сборка
 *  стенда поменялась, и подмена молча не сработала бы: падаем с понятной ошибкой. */
const BUNDLE_RULES = [
  // Точки сети — выдуманные.
  ['name:"Все точки",k:1,share:.058,conv:.112}', 'name:"Все точки",k:1,share:.0463,conv:.0987}', 1],
  ['{id:"nik",name:"Никитская",k:.11,share:.064,conv:.124}', '{id:"nik",name:"Набережная",k:.12,share:.0517,conv:.1094}', 1],
  ['{id:"kut",name:"Кутузовский",k:.09,share:.061,conv:.118}', '{id:"kut",name:"Парковая",k:.08,share:.0489,conv:.1032}', 1],
  ['{id:"cvt",name:"Цветной",k:.07,share:.055,conv:.109}', '{id:"cvt",name:"Сити",k:.07,share:.0441,conv:.0958}', 1],
  ['{id:"pok",name:"Покровка",k:.06,share:.049,conv:.097,lag:!0}', '{id:"pok",name:"Северная",k:.05,share:.0398,conv:.0861,lag:!0}', 1],
  ['{id:"les",name:"Лесная",k:.05,share:.052,conv:.104}', '{id:"les",name:"Заречная",k:.06,share:.0426,conv:.0912}', 1],
  // Прошлый период слабее нынешнего — на другие доли, чем в примере.
  ["n=s?.9:1,i=r.share-.004*!!s,o=r.conv-.002*!!s,d=.083-.006*!!s", "n=s?.87:1,i=r.share-.0031*!!s,o=r.conv-.0017*!!s,d=.077-.0052*!!s", 1],
  // Выручка из рекомендаций за 30 дней, позиции, покупатели.
  ["124e4*_/l", "1067e3*_/l", 1],
  ["rev:124e4*e.k", "rev:1067e3*e.k", 1],
  ["9420*_/l", "8130*_/l", 1],
  ["excludedLines:Math.round(4100*_)", "excludedLines:Math.round(3570*_)", 1],
  ["buyers:Math.round(31200*_/n)", "buyers:Math.round(27650*_/n)", 1],
  // Запросы, гости, показы: 38 650 + 11 870 + 3 780 = 54 300.
  [
    "requests:Math.round(61800*_),guests:Math.round(23400*_),shown_skus:Math.round(352e3*_),avg_shown_skus_per_request:5.7,requests_ok:Math.round(43900*_),requests_partial:Math.round(13600*_),requests_cold_start:Math.round(4300*_)",
    "requests:Math.round(54300*_),guests:Math.round(19870*_),shown_skus:Math.round(298400*_),avg_shown_skus_per_request:5.5,requests_ok:Math.round(38650*_),requests_partial:Math.round(11870*_),requests_cold_start:Math.round(3780*_)",
    1,
  ],
  ["shows:61800*e.k,guests:23400*e.k", "shows:54300*e.k,guests:19870*e.k", 1],
  ["purchase_rows:Math.round(59346*_)", "purchase_rows:Math.round(51873*_)", 1],
  ["menu_price_fallback_rows:Math.round(7100*_)", "menu_price_fallback_rows:Math.round(6240*_)", 1],
  ["orders:Math.round(v[t]/r.share*.9/790)", "orders:Math.round(v[t]/r.share*.9/730)", 1],
  // Сессии и доли моделей: «Распределение сессий».
  ["let a=49400*e", "let a=43170*e", 1],
  ["b=610*v", "b=570*v", 1],
  ["m=610*c", "m=570*c", 1],
  ['["coffeemania_denis_h2_h1_expected_value_v1_20260905",.657,1,1,.41,!0]', '["coffeemania_denis_h2_h1_expected_value_v1_20260905",.671,1,1,.41,!0]', 1],
  ['f=[["cold",.12,.031,.021],["warm",.1,.052,.034],["hot",.78,.094,.061]]', 'f=[["cold",.14,.028,.019],["warm",.11,.049,.031],["hot",.75,.089,.057]]', 1],
  ['["coffeemania_hybrid_weights_v1_20260919","treatment",.255,.116,.049,30]', '["coffeemania_hybrid_weights_v1_20260919","treatment",.214,.109,.046,30]', 1],
  ['["coffeemania_hybrid_weights_v1_20260919","control",.247,.107,.044,30]', '["coffeemania_hybrid_weights_v1_20260919","control",.209,.101,.042,30]', 1],
  // Блюда примера: названия, по которым узнаётся меню клиента.
  ['["Капучино Гранде",', '["Капучино большой",', 1],
  ['["Греко салат",', '["Греческий салат",', 1],
  ['["Домашние котлетки из индейки",', '["Котлеты из индейки",', 1],
  // Имя клиента в подсказках к цифрам.
  ["Кофемания подтвердила", "касса подтвердила", 1],
  ["Кофемания отметила", "касса отметила", 1],
  ["Кофеманией", "кассой", 1],
  ["Кофемании", "кассы", 7],
];

/** Подписи в остальных чанках и в разметке страницы — без счёта вхождений. */
const LOOSE_RULES = [
  ['client:"Кофемания"', 'client:"Ресторан"'],
  ["Кофемания", "касса"],
  ["Кофемании", "кассы"],
  ["Кофеманией", "кассой"],
  ["Никитская", "Набережная"],
  ["Кутузовский", "Парковая"],
  ["Цветной", "Сити"],
  ["Покровка", "Северная"],
  ["Лесная", "Заречная"],
  ["coffeemania_denis_", "f2m_"],
  ["coffeemania_", "f2m_"],
  ["coffeemania", "restaurant"],
];

const count = (s, sub) => s.split(sub).length - 1;

/** Чанк с примером: строгие правила, затем общие. */
export function patchBundle(src) {
  if (!src.includes('"DEMO_VENUES"')) return patchLoose(src);
  let out = src;
  for (const [from, to, n] of BUNDLE_RULES) {
    const c = count(out, from);
    if (c !== n) throw new Error(`M1: в сборке «${from.slice(0, 60)}» встречается ${c} раз, ждали ${n} — стенд пересобран, сверьте правила fixtures/m1.mjs`);
    out = out.split(from).join(to);
  }
  return patchLoose(out);
}

export function patchLoose(src) {
  let out = src;
  for (const [from, to] of LOOSE_RULES) out = out.split(from).join(to);
  return out;
}

// ---------- гипотезы ----------

const SHIFT_DAYS = -12;
const MONTHS = ["января", "февраля", "марта", "апреля", "мая", "июня", "июля", "августа", "сентября", "октября", "ноября", "декабря"];
const shiftDate = (y, m, d) => {
  const t = new Date(Date.UTC(y, m - 1, d) + SHIFT_DAYS * 864e5);
  return [t.getUTCFullYear(), t.getUTCMonth() + 1, t.getUTCDate()];
};
const p2 = (n) => String(n).padStart(2, "0");

/** Все даты в тексте — на SHIFT_DAYS раньше: ISO, «17.10», «1.08», «2–8 октября», «до 8 ноября». */
export function shiftDates(s) {
  return s
    .replace(/\b(20\d\d)-(\d\d)-(\d\d)/g, (_, y, m, d) => { const [Y, M, D] = shiftDate(+y, +m, +d); return `${Y}-${p2(M)}-${p2(D)}`; })
    .replace(/(?<![\d.,])(\d{1,2})\.(\d{2})(?![\d.,])/g, (all, d, m) => {
      if (+m < 1 || +m > 12 || +d < 1 || +d > 31) return all;
      const [, M, D] = shiftDate(2026, +m, +d);
      return `${d.length === 2 ? p2(D) : D}.${p2(M)}`;
    })
    .replace(new RegExp(`(\\d{1,2})(?:[–-](\\d{1,2}))? (${MONTHS.join("|")})`, "g"), (all, a, b, mon) => {
      const m = MONTHS.indexOf(mon) + 1;
      const [, M1, D1] = shiftDate(2026, m, +a);
      if (!b) return `${D1} ${MONTHS[M1 - 1]}`;
      const [, M2, D2] = shiftDate(2026, m, +b);
      return M1 === M2 ? `${D1}–${D2} ${MONTHS[M2 - 1]}` : `${D1} ${MONTHS[M1 - 1]} – ${D2} ${MONTHS[M2 - 1]}`;
    });
}

/** Фразы гипотез с итогами и долями — на выдуманные. Ключ ищется как подстрока. */
const PHRASES = [
  ["№3. Освобождаем кофейные места для еды и фрешей", "№3. Освобождаем места напитков для еды и фрешей"],
  ["Проверку замены кофе отложили", "Проверку замены напитков отложили"],
  ["warm — 90 на 10, hot — 50 на 50.", "warm — 85 на 15, hot — 60 на 40."],
  ["warm 90 на 10", "warm 85 на 15"],
  ["90 из 100 гостей, 10 — для сравнения", "85 из 100 гостей, 15 — для сравнения"],
  ['"50 на 50"', '"60 на 40"'],
  ["у warm для сравнения оставлено 10 %", "у warm для сравнения оставлено 15 %"],
  ["Доля гостей для проверки увеличена с 10 % до 20 %", "Доля гостей для проверки увеличена с 8 % до 16 %"],
  [
    "На 8 ноября: 1034 выдачи с надстройкой и 977 контрольных; 33 и 39 купленных позиций из рекомендаций; доля выручки 0,77 % и 1,06 %. Сигнал кофе сработал 431 раз, десерта — 0 раз.",
    "На 8 ноября: 862 выдачи с надстройкой и 841 контрольная; 27 и 31 купленная позиция из рекомендаций; доля выручки 0,64 % и 0,89 %. Сигнал кофе сработал 357 раз, десерта — ни разу.",
  ],
  ["Только две проверенные связи — грибы и томат к мясу.", "Только две проверенные связи — сыр к вину и ягоды к десерту."],
  ["Разбор: подтверждены только грибы с мясом и томат с мясом.", "Разбор: подтверждены только сыр с вином и ягоды с десертом."],
  ["По просьбе бизнеса", "По решению команды"],
  ["Завершено по просьбе бизнеса", "Завершено по решению команды"],
];

/** Итоги примера в карточках гипотез: другие доли, группы, деньги. */
const DEMO = {
  hybrid: { days: 31, metric: 0.56, ctrl: 4.4, groups: { me: 15730, ctrl: 5280, meL: 347, ctrlL: 103 }, conv: { me: 11.1, ctrl: 10.3 }, avg: { me: 386, ctrl: 409 }, earned: 412300, extra: 35800, segs: { returning: 0.9, regular: -0.1 } },
  combo: { days: 8, metric: 0.5, ctrl: 4.8, groups: { me: 301, ctrl: 287, meL: 15, ctrlL: 13 }, earned: 17600, extra: 1500 },
  pairs: { days: 19, metric: 0.3, ctrl: 4.4, groups: { me: 247, ctrl: 296, meL: 18, ctrlL: 20 }, earned: 11800, extra: 700 },
};
const FINAL = { dessert: 0.4, coffee: 0.3, ideal: 0.2, cvp1: -0.2, revenue: 0.1, pairsold: 0.1, catboost: -0.1, negative: 0.2, value: 0.1, cvp2: 0.2, tea: -0.2, starter: 0.1 };
/** Сколько гипотез в архиве и в работе — тоже число со стенда: две архивные убираем. */
const DROP = new Set(["tea", "starter"]);
/** И одну из идущих переводим в «готовим»: «идут» и «готовим» тоже не те, что на стенде. */
const TO_DEV = new Set(["m1-h9"]);

export function patchHypotheses(text) {
  let s = text;
  for (const [from, to] of PHRASES) s = s.split(from).join(to);
  // Имена моделей — те же замены, что в сборке, иначе гипотезы не найдут свои группы.
  s = s.split("coffeemania_denis_").join("f2m_").split("coffeemania_").join("f2m_");
  s = shiftDates(s);
  const data = JSON.parse(s);
  data.hypotheses = data.hypotheses.filter((h) => !DROP.has(h.id));
  for (const h of data.hypotheses) {
    if (!TO_DEV.has(h.id)) continue;
    h.status = "dev";
    h.status_note = "В разработке";
    delete h.launched;
    delete h.period;
  }
  for (const h of data.hypotheses) {
    const d = h.demo;
    if (!d) continue;
    const n = DEMO[h.id];
    if (n) {
      Object.assign(d, { days: n.days, metric: n.metric, ctrl: n.ctrl, earned: n.earned, extra: n.extra });
      if (d.groups) Object.assign(d.groups, n.groups);
      if (n.conv) d.conv = n.conv;
      if (n.avg) d.avg = n.avg;
      if (d.segs && n.segs) d.segs = d.segs.map((x) => (x[0] in n.segs ? [x[0], x[1], n.segs[x[0]], x[3]] : x));
      if (d.reasons) d.reasons = d.reasons.map((r) => (r[1] === "Покупок достаточно" ? [r[0], r[1], `${n.groups.meL} и ${n.groups.ctrlL} покупок из рекомендаций`] : r));
    } else if (h.id in FINAL) {
      d.final = FINAL[h.id];
    }
  }
  return JSON.stringify(data);
}

/** Чего не должно быть в кадре кабинета (строки как на экране). */
export const BANNED = [
  "Кофемани", "Никитская", "Кутузовский", "Цветной", "Покровка", "Лесная", "coffeemania", "denis",
  "1,40", "5,80", "12,6", "0,40 п.п.", "0,22 п.п.", "352 000", "23 400", "10 568", "83 582", "50 144",
  "16,6", "49,5", "34,0", "+0,70", "0,77", "0,82", "0,84", "0,91", "486 тыс", "+41 тыс", "38-й день",
  "90 на 10", "50 на 50", "Капучино Гранде", "Греко", "21 из 30", "5,60", "4,90",
];

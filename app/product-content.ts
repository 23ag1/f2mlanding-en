import { type Lang } from "./i18n";

/** Содержание страниц продуктов — один каркас, четыре набора текста.
 *
 *  Здесь лежит всё, что рассказывает страница продукта: одна фраза о
 *  продукте, три шага «как это работает», три утверждения «что получает
 *  заведение» и до четырёх особенностей. Цифра результата и полная подпись
 *  берутся из реестра продуктов (`products.ts`), чтобы одно и то же число не
 *  жило в двух местах.
 *
 *  Весь текст — сокращённые формулировки прежних секций разбора
 *  (EngineModule, WaiterModule, AudienceModule, CdpBlock). Ничего нового не
 *  придумано: пятишаговые цепочки сведены к трём шагам, триады «для гостя /
 *  для персонала / для бизнеса» — к трём утверждениям, списки тегов убраны.
 *
 *  Ограничения, которые держат страницу в бюджете 350 слов: фраза продукта —
 *  до 15 слов, заголовок шага — до 4, текст шага — до 20, утверждение — до
 *  10, особенность — до 15. */

export type Step = { title: string; text: string };
export type Feature = { title: string; text: string };

export type ProductStory = {
  /** одна фраза: что продукт делает для гостя, официанта или маркетолога */
  phrase: string;
  /** три шага, как это работает */
  steps: [Step, Step, Step];
  /** три утверждения, что получает заведение */
  gains: [string, string, string];
  /** особенности продукта — заголовок экрана и пункты */
  features?: { lead: string; accent: string; items: Feature[]; /** сколько видно до раскрытия */ visible?: number };
  /** оговорка к измеренной цифре */
  resultNote?: string;
};

const RU: Record<string, ProductStory> = {
  engine: {
    phrase: "Точечные предложения для гостя по правилам, которые задал ресторан.",
    steps: [
      {
        title: "Узнаёт гостя",
        text: "Приложение передаёт идентификатор, движок находит вкусовой профиль и историю заказов.",
      },
      {
        title: "Подбирает предложения",
        text: "Сопоставляет профиль с размеченным меню и правилами ресторана, возвращает точечные предложения.",
      },
      {
        title: "Дополняет корзину",
        text: "Видит, что гость уже выбрал, и предлагает то, что к этому подходит.",
      },
    ],
    gains: [
      "Гость быстрее находит своё блюдо.",
      "Средний чек растёт за счёт уместных дополнений.",
      "Ресторан задаёт правила, движок их соблюдает.",
    ],
    features: {
      lead: "Что ресторан",
      accent: "настраивает сам",
      items: [
        { title: "Идеальный заказ", text: "Целевой состав заказа, к которому движок ведёт подбор дополнений." },
        { title: "Маржинальные блюда", text: "Поднимает выгодные позиции среди тех, что и так подходят гостю." },
        { title: "Гастропары", text: "Задаёт правильные сочетания блюд и напитков." },
        { title: "Go-list и стоп-лист", text: "Усиливает нужное и убирает недоступное." },
      ],
    },
    resultNote: "Сравнение велось с уже работавшей рекомендательной системой, а не с её отсутствием.",
  },

  waiter: {
    phrase: "Подсказки персоналу в двух вариантах: WOW-сервис для лояльности и максимум чека заказа.",
    steps: [
      {
        title: "Открывает стол",
        text: "Официант видит карту лояльности и профиль гостя: вкусы, привычки, ограничения.",
      },
      {
        title: "Выбирает вариант",
        text: "Подсказка идёт либо на лояльность через WOW-сервис, либо на максимум чека заказа.",
      },
      {
        title: "Держит задание",
        text: "На экране смены — задачи, которые выставил управляющий: общие или личные.",
      },
    ],
    gains: [
      "Вариант «WOW-сервис»: подсказки повышают лояльность гостя.",
      "Вариант «Максимум чека»: подсказки поднимают сумму заказа.",
      "Качество рекомендации меньше зависит от стажа официанта.",
    ],
    features: {
      lead: "Что видит",
      accent: "официант",
      items: [
        { title: "Профиль гостя", text: "Вкусы, ограничения и история предпочтений на одном экране." },
        { title: "Привычки гостя", text: "Любимые блюда, напитки и особенности сервиса." },
        { title: "Задания на смену", text: "Управляющий ставит цель и видит, как она выполняется." },
      ],
    },
    resultNote: "Замер за первую неделю работы в приложении сети ресторанов.",
  },

  audiences: {
    phrase: "Отбирает для рассылки только тех гостей, кому это блюдо подойдёт.",
    steps: [
      {
        title: "Размечает меню",
        text: "Блюда получают признаки: ингредиенты, вкусы, текстуры, формат подачи.",
      },
      {
        title: "Собирает профиль",
        text: "История заказов складывается во вкусы: что гость любит и что не берёт никогда.",
      },
      {
        title: "Подбирает аудиторию",
        text: "Сводит блюдо с профилями базы и исключает тех, кому оно не подходит.",
      },
    ],
    gains: [
      "Гость получает меньше ненужных сообщений.",
      "Одна идея превращается в готовую кампанию.",
      "Реакции возвращаются в профиль и уточняют рекомендации.",
    ],
    features: {
      lead: "Как выглядит",
      accent: "отбор",
      items: [
        { title: "Совпадение 94%", text: "Любит креветки, часто заказывает супы, азиатская кухня." },
        { title: "Совпадение 75%", text: "Любит острое, заказывает морепродукты, часто берёт первые блюда." },
        { title: "Совпадение 5%", text: "Любит сладкое, заказывает мясо, исключает рыбу — в рассылку не идёт." },
      ],
    },
  },

  cdp: {
    phrase: "Кастомно интегрируемся с вашей CRM или CDP либо предлагаем собственную версию с настройкой программы лояльности.",
    steps: [
      {
        title: "Идём в вашу систему",
        text: "Подключаемся к CRM или CDP, в которой уже лежат данные о гостях и история покупок.",
      },
      {
        title: "Или ставим свою",
        text: "Своей системы нет — разворачиваем нашу: единый профиль гостя, события и сегменты.",
      },
      {
        title: "Настраиваем лояльность",
        text: "Уровни, бонусы, сертификаты и сценарии коммуникаций под ваше заведение.",
      },
    ],
    gains: [
      "Менять учётную систему и CRM не нужно.",
      "Все модули работают на одном профиле гостя.",
      "Программа лояльности настраивается под заведение.",
    ],
    features: {
      lead: "Что входит",
      accent: "в платформу",
      visible: 4,
      items: [
        { title: "Единый профиль клиента", text: "Сводит данные из разных источников в одну карточку." },
        { title: "Сегментация аудитории", text: "Группы клиентов по общим признакам и поведению." },
        { title: "Менеджер кампаний", text: "Триггерные омниканальные сценарии коммуникаций." },
        { title: "Программа лояльности", text: "Уровни, бонусы, сертификаты и депозиты вместо разрозненных скидок." },
        { title: "Персонализация", text: "Адаптирует сайт и приложение под конкретный сегмент." },
        { title: "Шаблонизатор сообщений", text: "Редактор шаблонов SMS, email и push." },
        { title: "Пиксель", text: "Отслеживает действия клиентов на сайте и фиксирует события." },
        { title: "Аналитика", text: "Показатели работы модулей и отчёты по кампаниям." },
      ],
    },
  },
};

const EN: Record<string, ProductStory> = {
  engine: {
    phrase: "Targeted offers for the guest by the rules the venue sets.",
    steps: [
      { title: "Identifies the guest", text: "The app sends a user id; the engine finds the taste profile and order history." },
      { title: "Builds the offers", text: "Matches the profile against the tagged menu and the venue rules, returns targeted offers." },
      { title: "Completes the cart", text: "Sees what the guest already picked and offers what goes with it." },
    ],
    gains: [
      "The guest finds their dish faster.",
      "The average check grows on relevant add-ons.",
      "The venue sets the rules, the engine follows them.",
    ],
    features: {
      lead: "What the venue",
      accent: "configures itself",
      items: [
        { title: "Ideal order", text: "The target order shape the engine aims for when picking add-ons." },
        { title: "High-margin dishes", text: "Lifts profitable items among those that already suit the guest." },
        { title: "Pairings", text: "Sets the right combinations of dishes and drinks." },
        { title: "Go-list and stop-list", text: "Boosts what should sell and removes what is unavailable." },
      ],
    },
    resultNote: "Compared against a recommender that was already running, not against having none.",
  },
  waiter: {
    phrase: "Staff hints in two modes: WOW service for loyalty, or the maximum check on the order.",
    steps: [
      { title: "Opens the table", text: "The waiter sees the loyalty card and the guest profile: tastes, habits, restrictions." },
      { title: "Picks the mode", text: "The hint goes either for loyalty through WOW service or for the maximum check." },
      { title: "Carries the task", text: "The shift screen holds the tasks a manager has set — shared or personal." },
    ],
    gains: [
      "WOW service mode: hints that raise guest loyalty.",
      "Maximum check mode: hints that raise the order total.",
      "Recommendation quality depends less on seniority.",
    ],
    features: {
      lead: "What the waiter",
      accent: "sees",
      items: [
        { title: "Guest profile", text: "Tastes, restrictions and preference history on one screen." },
        { title: "Guest habits", text: "Favourite dishes, drinks and service details." },
        { title: "Shift tasks", text: "The manager sets a goal and sees how it is going." },
      ],
    },
    resultNote: "Measured over the first week of work in a restaurant chain app.",
  },
  audiences: {
    phrase: "Picks for the mailing only the guests the dish actually suits.",
    steps: [
      { title: "Tags the menu", text: "Dishes get attributes: ingredients, tastes, textures, serving format." },
      { title: "Builds the profile", text: "Order history adds up to tastes: what the guest likes and never takes." },
      { title: "Picks the audience", text: "Matches the dish against the base and excludes those it does not suit." },
    ],
    gains: [
      "The guest gets fewer irrelevant messages.",
      "One idea turns into a ready campaign.",
      "Reactions return to the profile and sharpen recommendations.",
    ],
    features: {
      lead: "What the selection",
      accent: "looks like",
      items: [
        { title: "94% match", text: "Likes prawns, orders soups often, asian cuisine." },
        { title: "75% match", text: "Likes spicy, orders seafood, often takes starters." },
        { title: "5% match", text: "Likes sweets, orders meat, excludes fish — left out of the mailing." },
      ],
    },
  },
  cdp: {
    phrase: "We integrate with your CRM or CDP, or we bring our own version with the loyalty programme set up.",
    steps: [
      { title: "Into your system", text: "We connect to the CRM or CDP that already holds guest data and purchase history." },
      { title: "Or we bring ours", text: "No system of your own — we roll out ours: one guest profile, events and segments." },
      { title: "Loyalty setup", text: "Tiers, bonuses, certificates and communication scenarios for your venue." },
    ],
    gains: [
      "No need to replace your POS or your CRM.",
      "Every module runs on the same guest profile.",
      "The loyalty programme is tuned to the venue.",
    ],
    features: {
      lead: "What the platform",
      accent: "includes",
      visible: 4,
      items: [
        { title: "Single customer profile", text: "Merges data from different sources into one card." },
        { title: "Audience segmentation", text: "Customer groups by shared attributes and behaviour." },
        { title: "Campaign manager", text: "Triggered omnichannel communication scenarios." },
        { title: "Loyalty programme", text: "Tiers, bonuses, certificates and deposits instead of scattered discounts." },
        { title: "Personalisation", text: "Adapts the site and the app to a particular segment." },
        { title: "Message templates", text: "Editor for SMS, email and push templates." },
        { title: "Pixel", text: "Tracks customer actions on the site and records events." },
        { title: "Analytics", text: "Module performance and campaign reports." },
      ],
    },
  },
};

const STORIES = { ru: RU, en: EN } as const;

export function storyFor(lang: Lang, slug: string): ProductStory {
  const story = STORIES[lang][slug];
  if (!story) throw new Error(`Нет содержания для продукта «${slug}» на языке «${lang}»`);
  return story;
}

/** Платформа целиком — для главной и витрины: три шага из шагов аудиторий и
 *  перечня модулей, фраза про ЦВП — с прежней витрины. Новых утверждений нет. */
export const PLATFORM: Record<Lang, { title: string; line: string; steps: [Step, Step, Step] }> = {
  ru: {
    title: "Один вкусовой профиль на все модули",
    line: "Все 3 модуля работают на Цифровых вкусовых профилях (ЦВП) — в них паттерны, привычки и запросы гостей.",
    steps: [
      { title: "Размечаем меню", text: "Блюда получают признаки: ингредиенты, вкусы, текстуры, формат подачи." },
      { title: "Собираем профиль", text: "История заказов складывается во вкусы: что гость любит и что не берёт никогда." },
      { title: "Подсказываем везде", text: "Движок — в меню и приложении, официант — в зале, аудитории — в рассылке." },
    ],
  },
  en: {
    title: "One taste profile for every module",
    line: "All 3 modules run on Digital Taste Profiles (DTP) — the patterns, habits and requests of your guests.",
    steps: [
      { title: "We tag the menu", text: "Dishes get attributes: ingredients, tastes, textures, serving format." },
      { title: "We build the profile", text: "Order history adds up to tastes: what the guest likes and never takes." },
      { title: "We hint everywhere", text: "The engine in the menu and app, the waiter on the floor, audiences in campaigns." },
    ],
  },
};

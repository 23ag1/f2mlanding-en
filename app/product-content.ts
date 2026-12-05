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
};

const STORIES = { ru: RU, en: EN } as const;

export function storyFor(lang: Lang, slug: string): ProductStory {
  const story = STORIES[lang][slug];
  if (!story) throw new Error(`Нет содержания для продукта «${slug}» на языке «${lang}»`);
  return story;
}

/** Платформа целиком — для главной и витрины. Акцент — рекомендательная
 *  система: многоуровневая, на базовых и кастомных ML-моделях, с проверкой
 *  гипотез (владелец, 5.12.2026; гипотезы и сравнение с основной моделью
 *  есть в кабинете M1). */
export const PLATFORM: Record<Lang, { title: string; line: string; steps: [Step, Step, Step] }> = {
  ru: {
    title: "Одна рекомендательная система на все модули",
    line: "Внутри — большая многоуровневая рекомендательная система на ML-моделях. Она работает в трёх наших модулях: в меню, в зале и в рассылке.",
    steps: [
      { title: "Профиль гостя", text: "История заказов складывается во вкусы: что гость любит и что не берёт никогда." },
      {
        title: "Базовые и кастомные модели",
        text: "Многоуровневая система ML-моделей подбирает предложения, а под задачи заведения настраиваются свои модели.",
      },
      { title: "Ваши гипотезы", text: "Предложите гипотезу — проверим её на модели и сравним с основной по выручке." },
    ],
  },
  en: {
    title: "One recommendation system for every module",
    line: "Inside is a large multi-level recommendation system built on ML models. It runs in our three modules: in the menu, on the floor and in campaigns.",
    steps: [
      { title: "Guest profile", text: "Order history adds up to tastes: what the guest likes and never takes." },
      {
        title: "Base and custom models",
        text: "A multi-level system of ML models picks the offers, and custom models are tuned to the venue\u2019s tasks.",
      },
      { title: "Your hypotheses", text: "Propose a hypothesis — we test it on the model and compare it with the main one by revenue." },
    ],
  },
};

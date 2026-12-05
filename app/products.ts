import { type Lang } from "./i18n";
import { RENDERS_3D } from "./renders3d";

/** Реестр модулей.
 *
 *  Каждый модуль — отдельная страница, а не якорь внутри длинного раздела.
 *  Здесь лежит всё, что нужно каркасу страницы и переключателю между
 *  модулями: адрес, короткая и полная подпись, одна фраза о модуле,
 *  один измеренный результат и подпись слота под будущую фотографию.
 *
 *  Перечень один и тот же везде: три модуля плюс CDP. Отдельной строки
 *  «четвёртый продукт» в витрине нет — четвёртый в перечне и есть CDP. */
export type Product = {
  slug: string;
  href: string;
  short: string;
  title: string;
  line: string;
  result?: { value: string; caption: string; status: string };
  /** Подпись пустого слота — пока снятого экрана для модуля нет. */
  photo: string;
  /** Снятый экран. Нет — глава и первый экран остаются без кадра. */
  shot?: ProductShot;
  /** Второй снятый экран того же модуля (напр. другой раздел приложения). */
  shot2?: ProductShot;
};

/** Снятый экран модуля в рамке устройства — якорь главы и первого экрана.
 *
 *  Кадры сняты с самих приложений (`waiter`, `panel-web`) на моковых данных, а
 *  не нарисованы: выдуманных интерфейсов на сайте нет. Размеры лежат здесь, а
 *  не выводятся из файла, — статический экспорт картинки не обрабатывает, а
 *  вёрстке ширина и высота нужны до загрузки, иначе кадр въезжает и двигает
 *  страницу. Рядом с `src` всегда лежит файл `-2x` того же кадра: он уходит в
 *  `srcSet` для плотных экранов. */
export type ProductShot = {
  /** Путь к кадру 1x в /public. Двойной получается заменой `.webp` на `-2x.webp`. */
  src: string;
  /** Ширина и высота кадра 1x, в CSS-пикселях. */
  width: number;
  height: number;
  /** Что на экране — для тех, кто картинку не видит. */
  alt: string;
  /** Подпись под кадром: одна фраза служебным кеглем. */
  caption: string;
  /** Узкий кадр — им телефон подменяет широкий, когда тот на 390 px не читается. */
  narrow?: { src: string; width: number; height: number };
};

const RU: Product[] = [
  {
    slug: "engine",
    href: "/products/engine/",
    short: "Движок",
    title: "Рекомендательный движок",
    line: "Собирает точечные предложения под гостя и подсказывает, чем дополнить корзину — в приложении, на сайте, в электронном меню.",
    result: {
      value: "+10,6%",
      caption: "к среднему чеку в ресторане авторской кухни",
      status: "измерено",
    },
    photo: "экран гостя с персональной выдачей меню — снимок ставится сюда",
    shot: {
      src: "/screens/engine.webp",
      width: 900,
      height: 550,
      alt: "Панель управления на ноутбуке: раздел «Идеальный заказ» и Go-list — правила, по которым движок ранжирует меню",
      caption: "Панель: правила, по которым движок собирает выдачу",
      narrow: { src: "/screens/engine-m.webp", width: 390, height: 509 },
    },
  },
  {
    slug: "waiter",
    href: "/products/waiter/",
    short: "Официант",
    title: "Мобильный официант",
    line: "Показывает официанту вкусы и ограничения гостя до заказа и что предложить дальше.",
    result: {
      value: "+5%",
      caption: "к выручке допродажами в сети кофеен за первую неделю A/B-теста",
      status: "измерено · A/B",
    },
    photo: "планшет официанта у стола во время сервиса — снимок ставится сюда",
    shot: {
      src: "/screens/waiter.webp",
      width: 330,
      height: 684,
      alt: "Приложение официанта на телефоне в светлой теме: карточка стола, у каждого гостя прогресс чека и подсказки движка с объяснением",
      caption: "Карточка стола: подсказки гостю прямо в заказе",
      narrow: { src: "/screens/waiter-m.webp", width: 390, height: 808 },
    },
    shot2: {
      src: "/screens/waiter-orders.webp",
      width: 330,
      height: 684,
      alt: "Приложение официанта на телефоне в тёмной теме: экран «Заказы» — задания на смену и столы зала с разными статусами",
      caption: "Заказы: зал целиком и задание на смену",
      narrow: { src: "/screens/waiter-orders-m.webp", width: 390, height: 808 },
    },
  },
  {
    slug: "audiences",
    href: "/products/audiences/",
    short: "Аудитории",
    title: "Вкусовые аудитории",
    line: "Собирает под предложение тех гостей, которым оно подходит, и исключает остальных.",
    photo: "рассылка на экране телефона гостя — снимок ставится сюда",
    shot: {
      src: "/screens/audiences.webp",
      width: 900,
      height: 550,
      alt: "Панель управления на ноутбуке: подобранная аудитория — семь гостей и причина, по которой каждый подходит",
      caption: "Сборка аудитории: отмечены категории, найдено семь гостей",
      narrow: { src: "/screens/audiences-m.webp", width: 390, height: 509 },
    },
  },
  {
    slug: "cdp",
    href: "/products/cdp/",
    short: "CDP",
    title: "Инструменты CDP",
    line: "Интеграция с вашей CRM или CDP — либо наша версия платформы с настройкой программы лояльности.",
    photo: "панель маркетолога с сегментами — снимок ставится сюда",
    shot: {
      src: "/screens/cdp.webp",
      width: 900,
      height: 550,
      alt: "Панель управления на ноутбуке: отклик на рекомендации — сколько показали, сколько приняли в заказ",
      caption: "Аналитика: путь рекомендации от гостя до выручки",
      narrow: { src: "/screens/cdp-m.webp", width: 390, height: 509 },
    },
  },
];

const EN: Product[] = [
  {
    slug: "engine",
    href: "/products/engine/",
    short: "Engine",
    title: "Recommendation engine",
    line: "Builds targeted offers for the guest and suggests what to add to the basket — in the app, on the site, in the digital menu.",
    result: {
      value: "+10.6%",
      caption: "average check at an author-cuisine restaurant",
      status: "measured",
    },
    photo: "the guest screen with a personal menu ranking — photo goes here",
    shot: {
      src: "/screens/engine.webp",
      width: 900,
      height: 550,
      alt: "The control panel on a laptop: recommendation settings — ideal order, go-list and waiter goals",
      caption: "The panel: the rules the engine builds the ranking from",
      narrow: { src: "/screens/engine-m.webp", width: 390, height: 509 },
    },
  },
  {
    slug: "waiter",
    href: "/products/waiter/",
    short: "Waiter",
    title: "Waiter assistant",
    line: "Shows the waiter the guest tastes and restrictions before the order, and what to offer next.",
    result: {
      value: "+5%",
      caption: "upsell revenue at a coffee chain in the first week of an A/B test",
      status: "measured · A/B",
    },
    photo: "the waiter tablet at the table during service — photo goes here",
    shot: {
      src: "/screens/waiter.webp",
      width: 330,
      height: 684,
      alt: "The waiter app on a phone in dark mode: a table card, per-guest check progress and explained recommendations",
      caption: "The table card: hints for each guest inside the order",
      narrow: { src: "/screens/waiter-m.webp", width: 390, height: 808 },
    },
    shot2: {
      src: "/screens/waiter-orders.webp",
      width: 330,
      height: 684,
      alt: "The waiter app on a phone in dark mode: the Orders screen — a shift goal and the venue's tables with different statuses",
      caption: "Orders: the whole floor and a shift goal at a glance",
      narrow: { src: "/screens/waiter-orders-m.webp", width: 390, height: 808 },
    },
  },
  {
    slug: "audiences",
    href: "/products/audiences/",
    short: "Audiences",
    title: "Taste audiences",
    line: "Collects the guests an offer actually suits and excludes the rest.",
    photo: "a campaign on the guest phone — photo goes here",
    shot: {
      src: "/screens/audiences.webp",
      width: 900,
      height: 550,
      alt: "The control panel on a laptop: an audience assembled from two menu categories and the matching guests with reasons",
      caption: "An audience for desserts: seven guests, a reason each",
      narrow: { src: "/screens/audiences-m.webp", width: 390, height: 509 },
    },
  },
  {
    slug: "cdp",
    href: "/products/cdp/",
    short: "CDP",
    title: "CDP tools",
    line: "Integration with your CRM or CDP — or our own platform with the loyalty programme set up.",
    photo: "the marketer panel with segments — photo goes here",
    shot: {
      src: "/screens/cdp.webp",
      width: 900,
      height: 550,
      alt: "The control panel on a laptop: recommendation analytics — the path from guest to revenue, response and priority dishes",
      caption: "Analytics: recommendations shown and recommendations accepted",
      narrow: { src: "/screens/cdp-m.webp", width: 390, height: 509 },
    },
  },
];

export const PRODUCTS: Record<Lang, Product[]> = { ru: RU, en: EN };

export const productBySlug = (lang: Lang, slug: string) =>
  PRODUCTS[lang].find((p) => p.slug === slug)!;

/** Семейный кадр «все модули рядом»: MacBook Pro 16 с движком фронтально
 *  слева, iPad Pro 13 портретом справа и дальше (ноутбук перекрывает его
 *  краем), iPhone 16 Pro с тёмными «Заказами» впереди. Масштаб физический:
 *  один px/мм на все устройства (10.025 у ноутбука и телефона, 9.023 у
 *  планшета — он дальше на 10 %), расхождение 11.1 % при допуске 12 %.
 *  Нижние кромки на одной оптической линии: телефон ниже всех, планшет выше.
 *  Один кадр — общий для обоих языков. */
/** Семейный кадр витрины — 3D-сцена из манифеста `renders3d.ts`, а не
 *  отдельный файл: размеры и подпись у них обязаны совпадать, иначе кадр
 *  поедет. Два 2x-файла лежат рядом с 1x под суффиксом `@2x`. */
export const FAMILY_SHOT = {
  src: RENDERS_3D.hero.src,
  width: RENDERS_3D.hero.width,
  height: RENDERS_3D.hero.height,
  alt: RENDERS_3D.hero.alt,
};

/** Заглушка «скоро» — осталась только для внутренней страницы макетов
 *  (`/layout`). В витрине её больше нет: перечень модулей полный — три
 *  модуля плюс CDP, и отдельной строки «четвёртый продукт» в нём не нужно. */
export const SOON = {
  ru: { title: "Четвёртый продукт", line: "В разработке", label: "скоро" },
  en: { title: "Fourth product", line: "In development", label: "soon" },
} as const;

/** Геометрия рамок устройств: корпус, размер канвы, окно экрана в px и в долях
 *  канвы, радиус скругления экрана, маска окна (точная форма скругления —
 *  у Apple это не окружность), линия шарнира у ноутбука (по ней крышка
 *  отделяется от основания для анимации открытия-закрытия). Те же числа лежат
 *  в `/public/screens/frames/frames.json` — их считает компонент рамки.
 *
 *  Все три корпуса — настоящие фронтальные рендеры Apple Design Resources
 *  (Product Bezels): MacBook Pro 16" M5 Space Black, iPad Pro 13" M5 Space
 *  Black и iPhone 16 Pro Black Titanium. Фон и окно экрана прозрачные, снимок
 *  ложится в окно пиксель в пиксель. Dynamic Island нарисован в самом корпусе
 *  iPhone, из снимка его не вырезают. Силуэты симметричны по вертикальной оси:
 *  ноутбук 100.000 %, планшет 99.895 %, телефон 99.981 % (расхождение дают
 *  боковые кнопки, они и у настоящих устройств с одной стороны).
 *
 *  Отрисовку острова из корпуса в кадрах переделываем: пилюля Apple — это
 *  RGB (3,3,4), а не #000, и объектив уходит в синий до 134. В тёмной теме
 *  зона заливается фоном приложения (остров сливается с чёрным интерфейсом —
 *  ровно как на настоящем экране), в светлой артворк стирается и на его место
 *  ложится та же пилюля чистым #000. Маска берётся из альфы самого корпуса,
 *  не из чисел ниже. */
export const FRAMES = {
  mb: {
    label: "MacBook Pro 16″ (M5) Space Black — Apple Design Resources, Product Bezels",
    body: "/screens/frames/mb-body.png",
    lid: "/screens/frames/mb-lid.png",
    base: "/screens/frames/mb-base.png",
    mask: "/screens/frames/mb-mask.png",
    canvas: [4220, 2577],
    screen: {
      x: 382,
      y: 56,
      w: 3456,
      h: 2234,
      radius: 60,
    },
    screenPct: {
      x: 9.052,
      y: 2.173,
      w: 81.896,
      h: 86.69,
    },
    hingeY: 2412,
    hingeYPct: 93.597,
    lidSize: [4220, 2412],
    baseSize: [4220, 165],
    dpr: 2,
    cssScreen: [1728, 1117],
    symmetryPct: 100.0,
  },
  ipad: {
    label: "iPad Pro 13″ (M5) Space Black, портрет — Apple Design Resources, Product Bezels",
    body: "/screens/frames/ipad-body.png",
    mask: "/screens/frames/ipad-mask.png",
    canvas: [2249, 2936],
    screen: {
      x: 90,
      y: 94,
      w: 2064,
      h: 2752,
      radius: 65,
    },
    screenPct: {
      x: 4.002,
      y: 3.202,
      w: 91.774,
      h: 93.733,
    },
    dpr: 2,
    cssScreen: [1032, 1376],
    symmetryPct: 99.895,
  },
  ip: {
    label: "iPhone 16 Pro Black Titanium, портрет — Apple Design Resources, Product Bezels",
    body: "/screens/frames/ip-body.png",
    mask: "/screens/frames/ip-mask.png",
    canvas: [1308, 2710],
    screen: {
      x: 51,
      y: 44,
      w: 1206,
      h: 2622,
      radius: 244,
    },
    screenPct: {
      x: 3.899,
      y: 1.624,
      w: 92.202,
      h: 96.753,
    },
    /** Dynamic Island, нарисованный в самом корпусе. Координаты — В ОКНЕ
     *  ЭКРАНА (не в канве корпуса): в канве это [467..840]×[87..194].
     *  Меряются по альфе `ip-body.png`, порог alpha>0, поэтому сюда входит
     *  и сглаженная кромка. Время «9:41» стоит в столбцах 135–233, значки —
     *  в 915–1145: под остров не заходит ни то, ни другое. */
    island: {
      x: 416,
      y: 43,
      w: 374,
      h: 108,
    },
    dpr: 3,
    cssScreen: [402, 874],
    symmetryPct: 99.981,
  },
} as const;

/** Видео дашбордов: цифры добегают от нуля к финальным за 2,4 с (72 кадра,
 *  30 fps), линия графика прорисовывается, строки проявляются по одной.
 *  Последний кадр видео и статичный кадр того же экрана — один и тот же
 *  пиксель в пиксель, поэтому постер стыкуется со статикой без скачка.
 *  Размеры даны в CSS-пикселях кадра 1x, как у `shot`. */
export const VIDEO_SHOTS = {
  cdp: {
    webm: "/screens/video/cdp.webm",
    mp4: "/screens/video/cdp.mp4",
    poster: "/screens/video/cdp-poster.webp",
    width: 900,
    height: 550,
  },
  audiences: {
    webm: "/screens/video/audiences.webm",
    mp4: "/screens/video/audiences.mp4",
    poster: "/screens/video/audiences-poster.webp",
    width: 900,
    height: 550,
  },
} as const;

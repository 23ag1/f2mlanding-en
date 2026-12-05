/** Сцены с продуктами: снимок приложения, вставленный в бесплатный PSD-мокап
 *  mrmockup.com и собранный в фотографию.
 *
 *  Собираются вне сайта: снимок экрана снимается ровно в размер вложенного
 *  документа смарт-объекта, натягивается перспективой на его `transform_box`,
 *  режется маской скруглённого экрана и накрывается островом камеры и бликами
 *  мокапа. Поэтому на кадре не «картинка в рамке», а экран, у которого сходятся
 *  перспектива, скругления и отражения.
 *
 *  Файлы лежат в `public/scenes` тремя размерами: `-800`, без суффикса (1200) и
 *  `-2400`. Пропорции — исходные пропорции сцены, ничего не обрезано: устройство
 *  всегда целиком в кадре. Источник и лицензия — `public/scenes/CREDITS.md`. */
export const SCENES = {
  "waiter-table": {
    src: "/scenes/waiter-table.webp",
    width: 1200,
    height: 800,
    alt: "iPhone на деревянном столе: экран «Стол 12» мобильного официанта со списком гостей и подсказками",
    altEn: "An iPhone on a wooden table: the “Table 12” screen of the mobile waiter with guests and hints",
    credit: "Mr.Mockup",
  },
  "waiter-hand": {
    src: "/scenes/waiter-hand.webp",
    width: 1200,
    height: 800,
    alt: "iPhone в руке: тёмный экран «Заказы» мобильного официанта с плиткой столов зала",
    altEn: "An iPhone in a hand: the dark “Orders” screen of the mobile waiter with the floor’s tables",
    credit: "Mr.Mockup",
  },
  "engine-cafe": {
    src: "/scenes/engine-cafe.webp",
    width: 1200,
    height: 873,
    alt: "Ноутбук на столе у окна кофейни: панель «Настройки» рекомендательного движка",
    altEn: "A laptop on a café table by the window: the “Settings” panel of the recommendation engine",
    credit: "Mr.Mockup",
  },
  "audiences-table": {
    src: "/scenes/audiences-table.webp",
    width: 1200,
    height: 800,
    alt: "Ноутбук на столе в зале кафе: панель «ЦВП гостей» со списком подходящих гостей",
    altEn: "A laptop on a table in a café: the “Guest taste profiles” panel with the matching guests",
    credit: "Mr.Mockup",
  },
  "cdp-desk": {
    src: "/scenes/cdp-desk.webp",
    width: 1200,
    height: 800,
    alt: "Ноутбук на деревянном столе: панель «Оценка эффективности» с выручкой от рекомендаций",
    altEn: "A laptop on a wooden desk: the “Performance” panel with revenue from recommendations",
    credit: "Mr.Mockup",
  },
  "family-desk": {
    src: "/scenes/family-desk.webp",
    width: 1200,
    height: 800,
    alt: "Ноутбук с панелью «Настройки» и телефон рядом на светлом столе",
    altEn: "A laptop with the “Settings” panel and a phone next to it on a light desk",
    credit: "Mr.Mockup",
  },
} as const;

export type SceneKey = keyof typeof SCENES;

/** Подпись кадра на языке версии. */
export const sceneAlt = (scene: { alt: string; altEn: string }, lang: "ru" | "en") =>
  lang === "en" ? scene.altEn : scene.alt;

export const sceneFor = (key: string) =>
  (SCENES as Record<string, (typeof SCENES)[SceneKey] | undefined>)[key];

/** Подпись источника мокапов — строкой, рядом с подписью фотографий. */
export const SCENE_CREDIT = "Мокапы: Mr.Mockup";

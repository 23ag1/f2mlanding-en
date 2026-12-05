import { type Lang } from "../../i18n";
import { PRODUCTS } from "../../products";
import type { DemoKey } from "../DemoDevice";
import type { RailChapter } from "../ProductRail";

/** Какой экран продукта показывает глава.
 *
 *  Движок — правила идеального заказа в панели M2: по ним он собирает чек. Официант — само приложение. Аудитории — подбор гостей в
 *  панели M2. CDP — оценка эффективности в панели M2: оборот, гости,
 *  идеальный заказ. Записи настоящие, на примере данных стенда. */
const DEMO: Record<string, DemoKey> = {
  engine: "m2-ideal",
  waiter: "waiter",
  audiences: "m2-cvp",
  cdp: "m2-guests",
};

/** Теги главы — слова из описаний самих модулей: где работает и что даёт. */
const TAGS: Record<Lang, Record<string, readonly string[]>> = {
  ru: {
    engine: ["Приложение", "Сайт", "Электронное меню"],
    waiter: ["Подсказки персоналу", "WOW-сервис", "Наполняемость заказа"],
    audiences: ["Вкусовой профиль", "Сегменты", "Рассылки"],
    cdp: ["Ваша CRM или CDP", "Своя версия", "Лояльность"],
  },
  en: {
    engine: ["App", "Website", "Digital menu"],
    waiter: ["Staff hints", "WOW service", "Fuller orders"],
    audiences: ["Taste profile", "Segments", "Mailings"],
    cdp: ["Your CRM or CDP", "Our own version", "Loyalty"],
  },
};

/** Заголовок главы, если он длиннее названия модуля в реестре: в меню и
 *  подвале остаётся короткое название, а в ленте — полное. */
const TITLE: Record<Lang, Record<string, string>> = {
  ru: { waiter: "Мобильный официант с\u00a0рекомендациями" },
  en: { waiter: "Waiter assistant with recommendations" },
};

/** Что идёт в ролике — для тех, кто его не видит. */
const ALT: Record<Lang, Record<string, string>> = {
  en: {
    engine:
      "The Food2Mood panel on a laptop: the ideal order — scenarios “Solo breakfast”, “Business lunch”, “With a child”, “Dinner for two” and the order of categories in the check",
    waiter:
      "The waiter app on a phone: each guest at the table has their own hints, and the waiter adds a suggested dish to the order with one tap",
    audiences:
      "The Food2Mood panel on a laptop: picking an audience by dishes — desserts and pasta are ticked, the system finds the matching guests",
    cdp:
      "The Food2Mood panel on a laptop: a guest base with taste profiles — segments by purchase mix, guests filtered by the tag “likes spicy”",
  },
  ru: {
  engine:
    "Панель Food2Mood на ноутбуке: идеальный заказ — сценарии «Завтрак соло», «Деловой обед», «С ребёнком», «Пара на ужине» и порядок категорий в чеке",
  waiter:
    "Приложение официанта на телефоне: у каждого гостя за столом свои подсказки, официант добавляет предложенное блюдо в заказ одним касанием",
  audiences:
    "Панель Food2Mood на ноутбуке: подбор аудитории по блюдам — отмечены десерты и паста, система находит подходящих гостей",
  cdp:
    "Панель Food2Mood на ноутбуке: база гостей с вкусовыми профилями — сегменты по составу покупок, отбор гостей по метке «любит острое»",
  },
};

/** Главы ленты: реестр модулей плюс фразы той страницы, где лента стоит. */
export function railChapters(
  lang: Lang, phrases: Record<string, string>,
): RailChapter[] {
  return PRODUCTS[lang]
    .filter((p) => phrases[p.slug] && DEMO[p.slug])
    .map((p) => ({
      slug: p.slug,
      demo: DEMO[p.slug],
      href: p.href,
      title: TITLE[lang][p.slug] ?? p.title,
      phrase: phrases[p.slug],
      tags: TAGS[lang][p.slug] ?? [],
      result: p.result,
      alt: ALT[lang][p.slug],
    }));
}

/** Словарь интерфейса. Русская и английская версии — это два сайта на
 *  разных доменах, каждый занимает корень своего: языкового префикса в
 *  маршрутах больше нет. Словарь остаётся общим, потому что секции берут
 *  строки по ключу и языку, а не через контекст: большинство из них —
 *  серверные компоненты. */

export type Lang = "ru" | "en";

export const LANGS: Lang[] = ["ru", "en"];

export const DICT = {
  ru: {
    nav: { home: "Главная", business: "Для бизнеса", contact: "Связаться", lang: "EN" },
    hero: {
      title: ["Персональные рекомендации еды", "под вкус, настроение", "и контекст"],
      cardLabel: "Рекомендательная система",
      metrics: [
        { label: "Рекомендательная система", caption: "Средний чек в ресторане", value: "+10,6%" },
        { label: "Рекомендательная система", caption: "Допродажи в сети кофеен", value: "+5%" },
        { label: "A/B-тест", caption: "Выручка допродажами", value: "+4%" },
        { label: "Пилот в ритейле", caption: "GTV готовой еды", value: "+2%" },
      ],
      partnerSber: "При поддержке СберБанка",
      partnerRbk: "Про нас пишет РБК",
      partnerQuote: "«Я хочу изменить привычный рынок потребления пищи»",
      consult: "Получить консультацию",
      contact: "Связаться с нами",
      test: "Протестировать",
    },
    productHero: {
      headingBusiness: "Back-система персональных рекомендаций еды",
      test: "Протестировать",
      contact: "Связаться с нами",
      consult: "Получить консультацию",
      cardA: { label: "Средний чек в ресторане", value: "+10,6%" },
      cardB: ["Допродажи в сети кофеен", "+5% за первую неделю"],
    },
    common: {
      leadCta: "Оставить заявку",
      more: "Разобрать модули",
      readMore: "Читать материал",
    },
  },
  en: {
    nav: { home: "Home", business: "For business", contact: "Contact us", lang: "RU" },
    hero: {
      title: ["Personal food recommendations", "for taste, mood", "and context"],
      cardLabel: "Recommendation engine",
      metrics: [
        { label: "Recommendation engine", caption: "Average check at a restaurant", value: "+10.6%" },
        { label: "Recommendation engine", caption: "Upsells at a coffee chain", value: "+5%" },
        { label: "A/B test", caption: "Revenue from upsells", value: "+4%" },
        { label: "Retail pilot", caption: "Ready-meal GTV", value: "+2%" },
      ],
      partnerSber: "Supported by Sberbank",
      partnerRbk: "Featured in RBC",
      partnerQuote: "“I want to change the way people choose food”",
      consult: "Get a consultation",
      contact: "Contact us",
      test: "Try it",
    },
    productHero: {
      headingBusiness: "Back-end system for personal food recommendations",
      test: "Try it",
      contact: "Contact us",
      consult: "Get a consultation",
      cardA: { label: "Average check at a restaurant", value: "+10.6%" },
      cardB: ["Upsells at a coffee chain", "+5% in the first week"],
    },
    common: {
      leadCta: "Send a request",
      more: "Explore the modules",
      readMore: "Read the article",
    },
  },
} as const;

export const t = (lang: Lang) => DICT[lang];

/** Словарь интерфейса. Русская и английская версии — два сайта на разных
 *  доменах; словарь общий, потому что секции берут строки по ключу и языку,
 *  а не через контекст: большинство из них — серверные компоненты. */

export type Lang = "ru" | "en";

export const LANGS: Lang[] = ["ru", "en"];

export const DICT = {
  ru: {
    nav: { home: "Главная", business: "Модули", contact: "Оставить заявку", lang: "EN" },
    hero: {
      title: ["Рекомендации,", "которые делают допродажи"],
      cardLabel: "Рекомендательный движок",
      /* Одна цифра — одна строка. Прежде результат допродаж стоял дважды под
         разными подписями (+5% и +4%): барабан показывал противоречие сам. */
      metrics: [
        { label: "Измерено", caption: "Средний чек", value: "+10,6%" },
        { label: "Измерено · A/B", caption: "Допродажи", value: "+5%" },
        { label: "Прогноз пилота", caption: "Конверсия", value: "+10%" },
        { label: "Прогноз пилота", caption: "Оборот в ритейле", value: "+2%" },
      ],
      partnerSber: "При поддержке СберБанка",
      partnerRbk: "Про нас пишет РБК",
      partnerQuote: "«Я хочу изменить привычный рынок потребления пищи»",
      consult: "Получить консультацию",
      contact: "Оставить заявку",
      test: "Как это работает",
    },
    productHero: {
      headingBusiness: "Меню, зал и маркетинг на одном профиле",
      test: "Оставить заявку",
      contact: "Как подключить",
      consult: "Получить консультацию",
      cardA: { label: "Средний чек в ресторане", value: "+10,6%" },
      cardB: ["Допродажи в сети ресторанов", "+5% за первую неделю"],
    },
    common: {
      leadCta: "Оставить заявку",
      more: "Разобрать модули",
      readMore: "Читать материал",
    },
  },
  en: {
    nav: { home: "Home", business: "Modules", contact: "Send a request", lang: "RU" },
    hero: {
      title: ["Recommendations", "that drive upsells"],
      cardLabel: "Recommendation engine",
      metrics: [
        { label: "Measured", caption: "Average check", value: "+10.6%" },
        { label: "Measured · A/B", caption: "Upsells", value: "+5%" },
        { label: "Pilot forecast", caption: "Conversion, ready meals", value: "+10%" },
        { label: "Pilot forecast", caption: "Ready-meal GTV, retail", value: "+2%" },
      ],
      partnerSber: "Supported by Sberbank",
      partnerRbk: "Featured in RBC",
      partnerQuote: "“I want to change the way people choose food”",
      consult: "Get a consultation",
      contact: "Send a request",
      test: "How it works",
    },
    productHero: {
      headingBusiness: "Menu, floor and marketing on one profile",
      test: "Send a request",
      contact: "How to connect",
      consult: "Get a consultation",
      cardA: { label: "Average check at a restaurant", value: "+10.6%" },
      cardB: ["Upsells at a restaurant chain", "+5% in the first week"],
    },
    common: {
      leadCta: "Send a request",
      more: "Explore the modules",
      readMore: "Read the article",
    },
  },
} as const;

export const t = (lang: Lang) => DICT[lang];

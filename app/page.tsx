import { SITE_LANG, languagesFor } from "./site";
import { Hero } from "./components/sections/Hero";
import { Statement } from "./components/sections/Statement";
import { ProductRail } from "./components/ProductRail";
import { PLATFORM } from "./product-content";
import { StepsPlate } from "./components/Pill";
import { railChapters } from "./components/rail/chapters";
import { Numbers } from "./components/sections/deck/Numbers";
import { LeadCta } from "./components/sections/LeadCta";
import { Footer } from "./components/sections/Footer";

export const metadata = {
  alternates: { canonical: "/", languages: languagesFor("/") },
};

/** Главная: один экран — одна мысль.
 *
 *  Кадр с заголовком → «что это» одним предложением → главы модулей и CDP,
 *  по экрану на каждую → четыре цифры → заявка → подвал. На каждом экране
 *  одно утверждение и один якорь.
 *
 *  Перечень один: три модуля плюс CDP идут подряд главами, отдельного блока
 *  «и ещё CDP» после них нет — иначе об одном и том же рассказано дважды.
 *
 *  Прежняя главная была вдвое длиннее и втрое плотнее: таблица обмена с
 *  профилем, таблица «что меняет каждый модуль», раздел про данные и
 *  реестры, лента прессы, аккордеон вопросов и форма заявки — всё подряд,
 *  по три колонки текста на экран. Ничего из этого не удалено: таблицы,
 *  вопросы и форма живут на витрине, пресса — двумя ссылками в подвале.
 *  Разница в том, что теперь их открывают осознанно, а не встречают по
 *  дороге.
 *
 *  Одна фраза на модуль лежит здесь, а не в реестре модулей: в реестре
 *  полная подпись для витрины и страницы модуля, а на главной нужна
 *  своя — та, которой модуль объясняют с нуля. */
const PHRASES: Record<"ru" | "en", Record<string, string>> = {
  ru: {
    engine: "Точечные предложения для гостя по правилам, которые задал ресторан.",
  waiter:
    "Подсказки персоналу в мобильном официанте в двух вариантах: повышающие лояльность через WOW-сервис и максимизирующие чек заказа.",
  audiences: "Рассылка уходит только тем, кому это блюдо подойдёт.",
  cdp: "Кастомно интегрируемся с вашей CRM или CDP либо предлагаем собственную версию с настройкой программы лояльности.",
  },
  en: {
    engine: "Targeted offers for the guest by the rules the venue sets.",
    waiter:
      "Staff hints in the mobile waiter in two modes: building loyalty through WOW service, or maximising the order check.",
    audiences: "The mailing goes only to the guests the dish suits.",
    cdp: "We integrate with your CRM or CDP, or bring our own version with the loyalty programme set up.",
  },
};

/** Подписи главной на языке версии. */
const TEXT = {
  ru: {
    how: "Как это работает",
    label: "Модули",
    title: "Три модуля и CDP под ними",
    line: "Модули подключаются по отдельности: начните с одного, остальные встанут на тот же профиль гостя.",
    cta: "Подробнее о модуле",
  },
  en: {
    how: "How it works",
    label: "Modules",
    title: "Three modules and the CDP under them",
    line: "Modules connect one at a time: start with one, and the rest will sit on the same guest profile.",
    cta: "More about the module",
  },
} as const;

const lang = SITE_LANG;
const t = TEXT[lang];

export default function Home() {
  return (
    <main id="content" className="w-full [overflow-x:clip]">
      <Hero current="/" lang={lang} />
      <Statement lang={lang} />
      <StepsPlate label={t.how} title={PLATFORM[lang].title} line={PLATFORM[lang].line} steps={PLATFORM[lang].steps} />
      <ProductRail chapters={railChapters(lang, PHRASES[lang])} label={t.label} title={t.title} line={t.line} cta={t.cta} />
      <Numbers lang={lang} />
      <LeadCta lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}

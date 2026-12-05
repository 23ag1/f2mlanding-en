import { SITE_LANG, languagesFor } from "../site";
import { ProductHero } from "../components/sections/ProductHero";
import { PLATFORM } from "../product-content";
import { StepsPlate } from "../components/Pill";
import { Numbers } from "../components/sections/deck/Numbers";
import { Security } from "../components/sections/Security";
import { LeadForm } from "../components/sections/LeadForm";
import { Faq } from "../components/sections/Faq";
import { Footer } from "../components/sections/Footer";

const META = {
  ru: {
    title: "Модули",
    description:
      "Три модуля на одном вкусовом профиле гостя — движок рекомендаций, мобильный официант, вкусовые аудитории — и CDP: интеграция с вашей CRM или наша платформа.",
    how: "Как это работает",
  },
  en: {
    title: "Modules",
    description:
      "Three modules on one guest taste profile — a recommendation engine, a mobile waiter, taste audiences — and the CDP: integration with your CRM or our own platform.",
    how: "How it works",
  },
} as const;

const lang = SITE_LANG;

export const metadata = {
  title: META[lang].title,
  description: META[lang].description,
  alternates: { canonical: "/products/", languages: languagesFor("/products/") },
};

/** Витрина: один экран — одна мысль.
 *
 *  Первый экран → четыре главы (три модуля и CDP) → результаты → данные и
 *  реестры → заявка → вопросы → подвал.
 *
 *  Перечень на странице ровно один. Раньше их было два: на первом экране
 *  три модуля строками, а ниже — те же модули главами и ещё CDP отдельно,
 *  плюс строка «четвёртый продукт». Теперь на первом экране только ряд
 *  ссылок с названиями, а тезисы живут в главах. */
export default function Products() {
  return (
    <main id="content" className="w-full [overflow-x:clip]">
      <ProductHero current="/products/" lang={lang} />
      <StepsPlate label={META[lang].how} title={PLATFORM[lang].title} line={PLATFORM[lang].line} steps={PLATFORM[lang].steps} />
      <Numbers lang={lang} />
      <Security lang={lang} />
      <LeadForm lang={lang} />
      <Faq lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}

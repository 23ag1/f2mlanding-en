import { SITE_LANG, languagesFor } from "./site";
import { Hero } from "./components/sections/Hero";
import { Statement } from "./components/sections/Statement";
import { ProductRail } from "./components/ProductRail";
import { PLATFORM } from "./product-content";
import { StepsPlate } from "./components/Pill";
import { railChapters } from "./components/rail/chapters";
import { type DemoKey } from "./components/DemoDevice";
import { SHOW_HOME_MODULES } from "./features";
import { ModuleCards } from "./components/sections/ModuleCards";
import { LeadCta } from "./components/sections/LeadCta";
import { Footer } from "./components/sections/Footer";

export const metadata = {
  alternates: { canonical: "/", languages: languagesFor("/") },
};

/** Главная: один экран — одна мысль.
 *
 *  Кадр с заголовком → «что это» одним предложением → как это работает
 *  (тёмная плита) → три модуля с цифрой у каждого (светлые карточки) →
 *  заявка (тёмная плита) → подвал. На каждом экране одно утверждение и
 *  один якорь.
 *
 *  Пока интерфейсы скрыты (features.ts), модули идут карточками без демо;
 *  с демо — прежними главами, по экрану на модуль. Отдельной лаймовой плиты
 *  «Результаты» нет: три цветные плиты подряд читались стеной, а цифра
 *  понятнее рядом с модулем, который её дал (владелец, 5.12.2026). Пункт
 *  меню «Модули» ведёт сюда, в #modules.
 *
 *  CDP владелец убрал с сайта (5.12.2026): модулей три.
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
    engine:
      "Постоянный мониторинг эффекта рекомендаций в выручке и возможность настраивать рекомендательную модель в зависимости от ваших запросов (предложить гипотезу).",
    waiter:
      "Подсказки персоналу в мобильном официанте с\u00a0акцентом на WOW-сервис и наполняемость чека.",
    audiences: "Персональная рассылка с целевыми предложениями, повышающими конверсию в возврат.",
  },
  en: {
    engine:
      "Continuous monitoring of the recommendations\u2019 effect on revenue and the ability to tune the recommendation model to your requests (propose a hypothesis).",
    waiter:
      "Staff hints in the mobile waiter, focused on WOW service and a fuller order check.",
    audiences: "Personal mailings with targeted offers that raise the share of guests who come back.",
  },
};

/** Строка движка на главной — по указанию владельца (5.12.2026): запись
 *  кабинета M1 вместо панели M2 и выручка в рублях вместо процента. Только
 *  здесь: витрина и страница движка показывают свой результат. */
const ENGINE_ROW: Record<"ru" | "en", { demo: DemoKey; alt: string; result: { value: string; caption: string; status: string } }> = {
  ru: {
    demo: "m1",
    alt: "Кабинет Food2Mood на ноутбуке: выручка от рекомендаций по дням, доля и конверсия, панель гипотез с кнопкой «Предложить гипотезу» и разбор гипотезы «Опора на историю гостя»",
    result: {
      value: "более 2 млн ₽/мес",
      caption: "дополнительной выручки через систему рекомендаций в приложении ресторанной сети",
      status: "",
    },
  },
  en: {
    demo: "m1",
    alt: "The Food2Mood cabinet on a laptop: revenue from recommendations by day, share and conversion, the hypotheses panel with a “Propose a hypothesis” button and a breakdown of one hypothesis",
    result: {
      value: "over 2M ₽/month",
      caption: "in extra revenue through the recommendation system in a restaurant chain\u2019s app",
      status: "",
    },
  },
};

/** Результат вкусовых аудиторий: в реестре модулей его нет, цифра — владельца
 *  (5.12.2026), прежде стояла в плите «Результаты». */
const AUDIENCES_RESULT = {
  ru: { value: "на 20–30%", caption: "выше конверсия в возврат с целевой рассылкой", status: "" },
  en: { value: "20–30%", caption: "higher return rate with targeted mailings", status: "" },
} as const;

/** Подписи главной на языке версии. */
const TEXT = {
  ru: {
    how: "Как это работает",
    label: "Модули",
    title: "Три модуля на одном профиле гостя",
    line: "Модули подключаются по отдельности: начните с одного, остальные встанут на тот же профиль гостя.",
    cta: "Подробнее о модуле",
  },
  en: {
    how: "How it works",
    label: "Modules",
    title: "Three modules on one guest profile",
    line: "Modules connect one at a time: start with one, and the rest will sit on the same guest profile.",
    cta: "More about the module",
  },
} as const;

const lang = SITE_LANG;
const t = TEXT[lang];

const chapters = railChapters(lang, PHRASES[lang]).map((c) =>
  c.slug === "engine" ? { ...c, ...ENGINE_ROW[lang] } : c.slug === "audiences" ? { ...c, result: AUDIENCES_RESULT[lang] } : c,
);

export default function Home() {
  return (
    <main id="content" className="w-full [overflow-x:clip]">
      <Hero current="/" lang={lang} />
      <Statement lang={lang} />
      <StepsPlate id="how" label={t.how} title={PLATFORM[lang].title} line={PLATFORM[lang].line} steps={PLATFORM[lang].steps} />
      {SHOW_HOME_MODULES ? (
        <div id="modules" className="scroll-mt-16">
          <ProductRail chapters={chapters} label={t.label} title={t.title} line={t.line} cta={t.cta} />
        </div>
      ) : (
        <ModuleCards id="modules" chapters={chapters} label={t.label} title={t.title} line={t.line} cta={t.cta} />
      )}
      <LeadCta lang={lang} />
      <Footer lang={lang} />
    </main>
  );
}

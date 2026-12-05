import { type Lang } from "../../i18n";

/** «Что это» — одна крупная фраза: главное чёрным, продолжение серым, как в
 *  референсе Ridgeline. Под ней ряд из четырёх фактов о компании — те же,
 *  что в подвале и в разделе про данные, без новых утверждений. */
const TEXT = {
  ru: {
    lead: "Мы создали систему, которая превращает ваши накопленные данные о гостях в дополнительную выручку.",
    sub: "Персонализация гостя для допродаж и возврата.",
    facts: [
      { title: "РБК Стиль", text: "«Я хочу изменить привычный рынок потребления пищи»", href: "https://style.rbc.ru/people/68da9f419a7947589f0d49ee" },
      {
        title: "SberBusiness Live",
        text: "Эксперты рассказывают, как рестораны используют искусственный интеллект",
        href: "https://sberbusiness.live/publications/odin-ii-na-uzhin-eksperti-rasskazivayut-kak-restorani-ispolzuyut-iskusstvennii-intellekt",
      },
      { title: "Реестр ИТ-стартапов Москвы", text: "Food2Mood входит в реестр города" },
      { title: "Две программы для ЭВМ", text: "Движок и модули зарегистрированы как собственные разработки" },
    ],
  },
  en: {
    lead: "We built a system that turns the guest data you already have into extra revenue.",
    sub: "Guest personalisation for upsells and repeat visits.",
    facts: [
      { title: "RBC Style", text: "“I want to change the way people choose food”", href: "https://style.rbc.ru/people/68da9f419a7947589f0d49ee" },
      { title: "Moscow IT startup register", text: "Food2Mood is listed in the city register" },
      { title: "Two registered programs", text: "The engine and modules are registered as in-house software" },
      { title: "Personal data operator", text: "Guest data is processed under Russian law" },
    ],
  },
} as const;

type Fact = { title: string; text: string; href?: string };

export function Statement({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang];
  const facts: readonly Fact[] = c.facts;
  return (
    <section className="w-full bg-paper pb-8 pt-12 lg:pb-12 lg:pt-24">
      <div className="container-shell flex flex-col gap-12 lg:gap-16">
        <p className="text-h2 m-0 max-w-[28ch] text-ink">
          {c.lead} <span className="text-ink-2">{c.sub}</span>
        </p>
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {facts.map((f, i) => {
            const body = (
              <>
                <span className="text-body font-medium text-ink">
                  {f.title}
                  {f.href && " ↗"}
                </span>
                <span className="text-small text-ink-2">{f.text}</span>
              </>
            );
            return (
              <li key={f.title} className={`border-t border-rule pt-6 lg:border-t-0 lg:pt-0 lg:pr-8 ${i ? "lg:border-l lg:pl-8" : ""}`}>
                {f.href ? (
                  <a href={f.href} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-2 underline-offset-4 hover:underline">
                    {body}
                  </a>
                ) : (
                  <span className="flex flex-col gap-2">{body}</span>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

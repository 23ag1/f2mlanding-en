/** Секция «Подпишитесь на каналы» (Figma «2 page lend f2m» → Components card).
 *  Поля сетки карточек в макете — 200 при ширине 1920, то есть 10.42%
 *  (собственная, более узкая сетка — не общая сетка страницы);
 *  карточки тянутся поровну с шагом 16px. */

import { type Lang } from "../../i18n";

const CONTENT = {
  ru: {
    heading: "Пишут о нас",
    items: [
      { name: "РБК Стиль", desc: "Интервью основателя о том, как рекомендации меняют выбор блюд в ресторане", href: "https://style.rbc.ru/people/68da9f419a7947589f0d49ee", cta: "Читать материал" },
      { name: "SberBusiness Live", desc: "«Один ИИ на ужин»: эксперты рассказывают, как рестораны используют искусственный интеллект", href: "https://sberbusiness.live/publications/odin-ii-na-uzhin-eksperti-rasskazivayut-kak-restorani-ispolzuyut-iskusstvennii-intellekt", cta: "Читать материал" },
      { name: "Хотите так же?", desc: "Расскажем, какой модуль подойдёт вашему заведению, и предложим условия пилота", href: "/for-business/#lead", cta: "Оставить заявку", internal: true },
    ],
  },
  en: {
    heading: "Press about us",
    items: [
      { name: "RBC Style", desc: "An interview with the founder on how recommendations change the way guests pick dishes", href: "https://style.rbc.ru/people/68da9f419a7947589f0d49ee", cta: "Read the article" },
      { name: "SberBusiness Live", desc: "“One AI for dinner”: experts on how restaurants put artificial intelligence to work", href: "https://sberbusiness.live/publications/odin-ii-na-uzhin-eksperti-rasskazivayut-kak-restorani-ispolzuyut-iskusstvennii-intellekt", cta: "Read the article" },
      { name: "Want the same?", desc: "We will suggest the module that fits your venue and propose pilot terms", href: "/for-business/#lead", cta: "Send a request", internal: true },
    ],
  },
} as const;

export function Channels({
  audience = "business",
  lang = "ru",
}: {
  audience?: "guest" | "business";
  lang?: Lang;
}) {
  const guest = audience === "guest";
  const c = CONTENT[lang];
  const CHANNELS = c.items;
  const cards = guest
    ? CHANNELS.map((c) =>
        "internal" in c
          ? {
              ...c,
              name: "Остались вопросы?",
              desc: "Напишите нам — расскажем, как работает подборка и что происходит с данными",
              cta: "Написать нам",
            }
          : c,
      )
    : CHANNELS;
  return (
    <section className="relative w-full bg-surface py-10 lg:py-16">
      <div className="container-narrow pb-8">
        <h2 className="m-0 max-w-[752px] text-[26px] font-medium leading-[1.15] text-ink sm:text-[30px] lg:text-[34px] lg:leading-[42px]">
          {c.heading}
        </h2>
      </div>

      <div className="container-narrow flex items-start justify-center gap-4">
        <div className="grid w-full grid-cols-1 gap-2 md:grid-cols-3">
          {cards.map((c) => (
            <div
              key={c.name}
              className="flex flex-col gap-5 rounded-[24px] border border-border-base bg-card p-6 sm:justify-between sm:gap-8"
            >
              <div className="flex flex-col gap-4">
                <p className="m-0 text-[20px] font-medium leading-[28px] text-ink md:min-h-[56px] 2xl:min-h-0">{c.name}</p>
                <p className="m-0 text-[17px] leading-[24px] text-ink-secondary">{c.desc}</p>
              </div>
              <div className="flex items-center justify-end">
                <a
                  href={c.href}
                  {...("internal" in c ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                  className="flex min-h-[44px] cursor-pointer items-center gap-2 text-[17px] leading-[24px] text-ink transition-colors hover:text-accent-indigo"
                >
                  {c.cta}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/assets/channels/caret-right.svg" alt="" className="h-[18px] w-[18px]" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

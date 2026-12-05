import { type Lang } from "../../../i18n";

/** Результаты — одна лаймовая плита: заголовок слева, три цифры столбиком
 *  справа. Тонкая крупная цифра и подпись под ней.
 *
 *  Цифры заданы владельцем 5.12.2026: выручка в рублях вместо прежних
 *  +10,6%, +5% допродаж и рост конверсии в возврат от целевой рассылки;
 *  прогнозы пилотов (+10% и +2%) убраны. Пилюль «измерено / прогноз» нет:
 *  про 20–30% неизвестно, измерено ли это, а метить наугад нельзя. */
const TEXT = {
  ru: {
    label: "Результаты",
    lead: "Что дают модули",
    items: [
      {
        value: "более 2 млн ₽",
        text: "в месяц дополнительной выручки через систему рекомендаций в приложении ресторанной сети",
      },
      { value: "+5%", text: "к выручке допродажами в сети ресторанов" },
      { value: "на 20–30%", text: "выше конверсия в возврат с целевой рассылкой" },
    ],
  },
  en: {
    label: "Results",
    lead: "What the modules deliver",
    items: [
      {
        value: "over 2M ₽",
        text: "a month in extra revenue through the recommendation system in a restaurant chain’s app",
      },
      { value: "+5%", text: "upsell revenue at a restaurant chain" },
      { value: "20–30%", text: "higher return rate with targeted mailings" },
    ],
  },
} as const;

export function Numbers({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang];
  return (
    <section id="numbers" className="w-full scroll-mt-16 bg-paper py-8 lg:py-12">
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 rounded-4xl bg-lime px-6 py-12 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-16">
          <div className="flex flex-col gap-6">
            <span className="text-label inline-flex h-8 w-fit items-center gap-2 rounded-full border border-ink/25 px-4 text-ink">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-ink" />
              {c.label}
            </span>
            <h2 className="text-h2 m-0 max-w-[14ch] text-ink">{c.lead}</h2>
          </div>
          <ul className="m-0 flex list-none flex-col p-0">
            {c.items.map((it, i) => (
              <li key={it.value} className={`flex flex-col gap-2 py-6 ${i ? "border-t border-ink/20" : "pt-0"} last:pb-0`}>
                <span className="text-figure tabular-nums text-ink">{it.value}</span>
                <span className="text-body max-w-[40ch] text-ink">{it.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

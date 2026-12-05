import { type Lang } from "../../../i18n";

/** Результаты — одна лаймовая плита: заголовок слева, четыре цифры сеткой
 *  2×2 справа, как карточки показателей у Ridgeline. Тонкая крупная цифра, подпись, статус пилюлей:
 *  измеренное залито тёмным, прогноз пилота — обводкой. */
const TEXT = {
  ru: {
    label: "Результаты",
    lead: "Что уже измерено и что в работе",
    measured: "измерено",
    forecast: "прогноз пилота",
    items: [
      { value: "+10,6%", text: "к среднему чеку в ресторане", measured: true },
      { value: "+5%", text: "к выручке допродажами в сети ресторанов", measured: true },
      { value: "+10%", text: "к конверсии в сервисе готовой еды", measured: false },
      { value: "+2%", text: "к обороту в сети ритейла", measured: false },
    ],
  },
  en: {
    label: "Results",
    lead: "What is measured and what is in progress",
    measured: "measured",
    forecast: "pilot forecast",
    items: [
      { value: "+10.6%", text: "average check at a restaurant", measured: true },
      { value: "+5%", text: "upsell revenue at a restaurant chain", measured: true },
      { value: "+10%", text: "conversion at a ready-meal service", measured: false },
      { value: "+2%", text: "turnover at a retail chain", measured: false },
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
          <ul className="m-0 grid list-none grid-cols-1 gap-x-8 gap-y-12 p-0 sm:grid-cols-2">
            {c.items.map((it) => (
              <li key={it.value} className="flex flex-col gap-4 border-t border-ink/20 pt-6">
                <span className="text-figure tabular-nums text-ink">{it.value}</span>
                <span className="text-body max-w-[24ch] text-ink">{it.text}</span>
                <span
                  className={`text-label inline-flex h-8 w-fit items-center rounded-full px-4 ${
                    it.measured ? "bg-ink text-surf" : "border border-ink/30 text-ink"
                  }`}
                >
                  {it.measured ? c.measured : c.forecast}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

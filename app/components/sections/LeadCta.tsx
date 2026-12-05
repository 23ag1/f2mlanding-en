import { PillLink } from "../Pill";
import { type Lang } from "../../i18n";

/** Заявка — тёмная плита: крупная фраза с лаймовым маркером прежнего сайта,
 *  справа — что будет после заявки, тремя шагами (из ответа «С чего
 *  начать?» в вопросах). Без фото и свечения. */
const TEXT = {
  ru: {
    lead: ["Покажем на", "вашем бизнесе"],
    line: "Пришлём разбор: что изменится в чеке и за какой срок.",
    steps: ["Обсудим задачи заведения", "Выберем модуль и условия пилота", "Измерим эффект A/B-тестом"],
    cta: "Оставить заявку",
  },
  en: {
    lead: ["We will show it", "on your business"],
    line: "We will send a breakdown: what changes in the check and how soon.",
    steps: ["Discuss your venue", "Pick a module and pilot terms", "Measure the effect with an A/B test"],
    cta: "Send a request",
  },
} as const;

export function LeadCta({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang];
  return (
    <section className="w-full bg-paper pb-12 lg:pb-24">
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-12 rounded-4xl bg-night px-6 py-12 md:px-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:p-16">
          <div className="flex flex-col gap-8">
            <h2 className="text-h1 m-0 text-surf">
              {c.lead[0]}
              <br />
              <span className="marker-lime text-ink">{c.lead[1]}</span>
            </h2>
            <p className="text-body m-0 max-w-[40ch] text-ink-dim">{c.line}</p>
            <PillLink href="/products/#lead">{c.cta}</PillLink>
          </div>
          <ol className="m-0 flex list-none flex-col self-end p-0">
            {c.steps.map((s, i) => (
              <li key={s} className={`flex items-baseline gap-6 py-6 ${i ? "border-t border-night-line" : ""}`}>
                <span className="text-h3 w-8 shrink-0 text-lime">{i + 1}</span>
                <span className="text-body text-surf">{s}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

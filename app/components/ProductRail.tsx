import { DemoDevice, type DemoKey } from "./DemoDevice";
import { PillLink, SectionLabel, Tag } from "./Pill";

export type RailChapter = {
  slug: string;
  /** Какой экран продукта показывает глава. */
  demo: DemoKey;
  href: string;
  title: string;
  phrase: string;
  tags: readonly string[];
  result?: { value: string; caption: string; status: string };
  alt: string;
};

/** Модули — по строке на модуль, текст и живое демо меняются сторонами,
 *  как продуктовые разделы у Toast. Демо стоит на светлой скруглённой
 *  панели: устройство читается предметом, а не скриншотом в рамке.
 *
 *  Номер модуля — простой цифрой, без ведущего нуля (правило владельца). */
export function ProductRail({
  chapters,
  cta = "Подробнее о модуле",
  label,
  title,
  line,
}: {
  chapters: RailChapter[];
  cta?: string;
  label?: string;
  title?: string;
  line?: string;
}) {
  return (
    <section className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell flex flex-col gap-12 lg:gap-24">
        {title && (
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div className="flex flex-col gap-6">
              {label && <SectionLabel>{label}</SectionLabel>}
              <h2 className="text-h2 m-0 max-w-[16ch] text-ink">{title}</h2>
            </div>
            {line && <p className="text-body m-0 max-w-[44ch] text-ink-2">{line}</p>}
          </div>
        )}
        {chapters.map((c, i) => {
          const flip = i % 2 === 1;
          const phone = c.demo === "waiter";
          return (
            <article
              key={c.slug}
              className={`grid grid-cols-1 items-center gap-8 lg:gap-16 ${
                flip ? "lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]" : "lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
              }`}
            >
              <div className={`flex flex-col gap-6 ${flip ? "lg:order-2" : ""}`}>
                <span className="text-label inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-surf">{i + 1}</span>
                <h3 className="text-h2 m-0 text-ink">{c.title}</h3>
                <p className="text-body m-0 max-w-[44ch] text-ink-2">{c.phrase}</p>
                {c.result && (
                  <p className="m-0 flex w-fit flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl bg-lime px-6 py-4">
                    <span className="text-h3 tabular-nums text-ink">{c.result.value}</span>
                    <span className="text-small max-w-[30ch] text-ink">{c.result.caption}</span>
                  </p>
                )}
                <div className="flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <Tag key={t} tone="paper">
                      {t}
                    </Tag>
                  ))}
                </div>
                <PillLink href={c.href} tone="ink">
                  {cta}
                </PillLink>
              </div>
              <div
                className={`flex items-center justify-center overflow-hidden rounded-4xl bg-paper-sunk ${
                  phone ? "px-8 pt-12 lg:pt-16" : "px-4 py-12 md:px-12 lg:py-16"
                } ${flip ? "lg:order-1" : ""}`}
              >
                <DemoDevice
                  demo={c.demo}
                  label={c.alt}
                  className={phone ? "mb-[-96px] w-full max-w-[280px] lg:mb-[-128px]" : "w-full"}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

import { PillLink, SectionLabel, Tag } from "../Pill";
import { type RailChapter } from "../ProductRail";

/** Модули на главной без интерфейсов — три карточки в ряд.
 *
 *  Пока ролики и кадры экранов выключены (`SHOW_INTERFACES` в features.ts),
 *  глава модуля — это её текст: название, фраза, результат, теги и ссылка.
 *  Карточки стоят на светлом фоне между двумя тёмными плитами («Как это
 *  работает» и заявкой) — так главная не идёт тремя цветными плитами подряд,
 *  а лаймовый цвет остаётся акцентом на цифре, а не заливкой целого блока.
 *
 *  Цифры результатов живут здесь, в карточке своего модуля: отдельной плиты
 *  «Результаты» на главной нет. Строки карточек выровнены сеткой (subgrid):
 *  плашки с цифрами и кнопки стоят на одной высоте, сколько бы строк ни
 *  заняла фраза. */
export function ModuleCards({
  id,
  chapters,
  label,
  title,
  line,
  cta,
}: {
  id?: string;
  chapters: Omit<RailChapter, "demo" | "alt">[];
  label: string;
  title: string;
  line: string;
  cta: string;
}) {
  return (
    <section id={id} className="w-full scroll-mt-16 bg-paper py-16 lg:py-24">
      <div className="container-shell flex flex-col gap-12 lg:gap-16">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionLabel>{label}</SectionLabel>
            <h2 className="text-h2 m-0 max-w-[16ch] text-ink">{title}</h2>
          </div>
          <p className="text-body m-0 max-w-[44ch] text-ink-2">{line}</p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-3 lg:gap-y-0">
          {chapters.map((c) => (
            <li
              key={c.slug}
              className="grid content-start gap-6 rounded-4xl bg-paper-sunk p-6 md:p-8 lg:row-span-5 lg:grid-rows-subgrid"
            >
              <h3 className="text-h3 m-0 text-ink">{c.title}</h3>
              <p className="text-body m-0 text-ink-2">{c.phrase}</p>
              {c.result ? (
                <p className="m-0 flex flex-col gap-2 rounded-3xl bg-lime px-6 py-4">
                  <span className="text-h3 tabular-nums text-ink">{c.result.value}</span>
                  <span className="text-small text-ink">{c.result.caption}</span>
                </p>
              ) : (
                <span aria-hidden="true" />
              )}
              <div className="flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <Tag key={t} tone="paper">
                    {t}
                  </Tag>
                ))}
              </div>
              <PillLink href={c.href} tone="ink" className="self-end">
                {cta}
              </PillLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

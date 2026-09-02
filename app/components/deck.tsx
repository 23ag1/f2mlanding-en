import type { ReactNode } from "react";

/** Примитивы разделов, собранных по презентации продукта.
 *
 *  Структуру блоков берём из презентации, а оформление — от сайта: индиго
 *  как основной акцент, лайм для ключевых цифр и выводов, оранжевый —
 *  редкий сигнальный цвет. Пилюля над заголовком повторяет переключатель
 *  разделов в шапке, а не оранжевый бейдж со слайдов.
 */

type Accent = "indigo" | "lime" | "orange";

const ACCENT_TEXT: Record<Accent, string> = {
  indigo: "text-link",
  lime: "text-lime-ink",
  orange: "text-brand-orange",
};

const ACCENT_ICON: Record<Accent, string> = {
  indigo: "bg-link/12 text-link",
  lime: "bg-brand-lime/25 text-lime-ink",
  orange: "bg-brand-orange/10 text-brand-orange",
};

/** Метка над заголовком: тот же язык, что и переключатель разделов —
 *  светлая пилюля с рамкой, активная часть залита индиго. */
export function SectionBadge({ children, tab }: { children: ReactNode; tab?: string }) {
  return (
    <>
      {/* Телефон: подпись строкой, без пилюль — двухчастная пилюля читалась
          как сломанный переключатель и предлагала себя нажать. */}
      <p className="m-0 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] leading-none text-link lg:hidden">
        <span className="font-medium">{children}</span>
        {tab && (
          <>
            <span aria-hidden="true" className="text-ink-muted">·</span>
            <span className="text-ink-secondary">{tab}</span>
          </>
        )}
      </p>

      <div className="hidden w-fit items-center gap-[3px] rounded-full border border-border-base bg-surface-secondary p-[3px] lg:flex">
        <span className="flex h-9 items-center rounded-full bg-accent-indigo px-4 text-[13px] leading-none text-white">
          {children}
        </span>
        {tab && (
          <span className="flex h-9 items-center rounded-full px-4 text-[13px] leading-none text-ink-secondary">
            {tab}
          </span>
        )}
      </div>
    </>
  );
}

/** Заголовок раздела: вторая часть — акцентная, цвет задаётся секцией. */
export function DeckHeading({
  lead,
  accent,
  tone = "indigo",
  stack = false,
  as: Tag = "h2",
}: {
  lead: string;
  accent?: string;
  tone?: Accent;
  /** перенести акцент на свою строку: иначе длинный заголовок рвётся
   *  по случайному слову («работают на / один вкусовой профиль») */
  stack?: boolean;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className="m-0 max-w-[1100px] text-[26px] font-medium leading-[1.12] text-ink sm:text-[38px] sm:leading-[1.08] lg:text-[50px]">
      {lead}
      {accent && (
        <>
          {stack ? <br className="hidden sm:block" /> : null}{" "}
          <span className={ACCENT_TEXT[tone]}>{accent}</span>
        </>
      )}
    </Tag>
  );
}

export function DeckLead({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 max-w-[860px] text-[16px] leading-[1.45] text-ink-secondary sm:text-[19px]">
      {children}
    </p>
  );
}

/** Карточка возможности. Номер — крупной цифрой слева, как счётчик шагов
 *  на сайте, а не мелкой приставкой к заголовку. */
export function FeatureCard({
  icon,
  title,
  text,
  tone = "indigo",
}: {
  icon: ReactNode;
  title: string;
  text?: string;
  tone?: Accent;
}) {
  return (
    // Сетка вместо flex: заголовок и описание лежат в отдельных строках,
    // поэтому родитель может выровнять их у всех карточек через subgrid —
    // без подгонки min-height под текущую длину текста.
    <div className="grid flex-1 grid-cols-[auto_1fr] gap-x-5 gap-y-2 rounded-[24px] border border-border-base bg-card p-6 transition-colors hover:border-link/40 sm:row-span-2 sm:grid-rows-subgrid">
      <span
        className={`row-span-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${ACCENT_ICON[tone]}`}
      >
        <span className="h-6 w-6">{icon}</span>
      </span>
      <span className="text-[17px] font-medium leading-[1.25] text-ink">{title}</span>
      {text ? (
        <span className="text-[15px] leading-[1.45] text-ink-secondary">{text}</span>
      ) : (
        <span aria-hidden="true" />
      )}
    </div>
  );
}

/** Ячейка бенто-сетки.
 *
 *  В отличие от рядовой карточки, размер здесь несёт смысл: крупная ячейка
 *  занимает две колонки (иногда и два ряда) и получает больший кегль —
 *  это главное в разделе. Мелкие идут дополнением. Поэтому выравнивание
 *  строк между ячейками не нужно: они заведомо разного размера.
 */
export function BentoCell({
  icon,
  title,
  text,
  tags,
  span = "",
  size = "sm",
  tone = "indigo",
}: {
  icon: ReactNode;
  title: string;
  text?: string;
  tags?: string[];
  /** классы растяжения по сетке, например "lg:col-span-2 lg:row-span-2" */
  span?: string;
  size?: "lg" | "sm";
  tone?: Accent;
}) {
  const big = size === "lg";
  return (
    <div
      /* Содержимое рядовой ячейки прижато к ВЕРХУ. Раньше стояло
         justify-between, и в ряду из карточек с заголовками разной длины
         однострочный заголовок уезжал вниз: уровни строк у соседей
         расходились на 20-44px, и ряд выглядел рваным. Свободное место
         уходит вниз ячейки, где его не видно. У крупной ячейки прижатие
         к низу оставлено — она вдвое выше, и воздух там уместен. */
      className={`flex flex-col gap-5 rounded-[20px] border transition-colors hover:border-link/40 sm:rounded-[24px] sm:gap-8 ${
        big
          ? "border-link/25 bg-link/8 p-5 sm:justify-between sm:p-7 lg:p-8"
          : "border-border-base bg-card p-5 sm:p-6"
      } ${span}`}
    >
      <span
        className={`flex shrink-0 items-center justify-center rounded-full ${ACCENT_ICON[tone]} ${
          big ? "h-11 w-11 sm:h-14 sm:w-14" : "h-10 w-10 sm:h-12 sm:w-12"
        }`}
      >
        <span className={big ? "h-6 w-6 sm:h-7 sm:w-7" : "h-5 w-5 sm:h-6 sm:w-6"}>{icon}</span>
      </span>

      <div className={`flex flex-col ${big ? "gap-3" : "gap-2"}`}>
        <p
          className={`m-0 font-medium leading-[1.2] text-ink ${
            big ? "text-[22px] lg:text-[26px]" : "text-[17px]"
          }`}
        >
          {title}
        </p>

        {text && (
          <p
            className={`m-0 leading-[1.45] text-ink-secondary ${
              big ? "max-w-[520px] text-[16px] lg:text-[17px]" : "text-[15px]"
            }`}
          >
            {text}
          </p>
        )}
      </div>

      {tags && (
        <div className="mt-auto flex flex-wrap gap-2 pt-1">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border-base bg-surface-secondary px-3 py-1.5 text-[13px] leading-none text-ink"
            >
              {t}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Плашка-вывод. По умолчанию тёмная — как контрастные блоки на сайте;
 *  lime используем там, где вывод про результат. */
export function SummaryBar({
  children,
  icon,
  tone = "ink",
}: {
  children: ReactNode;
  icon?: ReactNode;
  tone?: "ink" | "lime";
}) {
  const lime = tone === "lime";
  return (
    <div
      /* на узком экране иконка уходит наверх: рядом с ней строка сжималась
         до трёх-четырёх слов и фраза рвалась на пять строк */
      className={`flex flex-col items-start gap-4 rounded-[24px] px-6 py-6 sm:flex-row sm:items-center sm:gap-5 lg:px-8 ${
        lime ? "bg-brand-lime" : "bg-invert-bg"
      }`}
    >
      <span
        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${
          lime ? "bg-black/12 text-[#3a4d00]" : "bg-white/12 text-brand-lime"
        }`}
      >
        <span className="h-6 w-6">{icon ?? <span aria-hidden="true">✦</span>}</span>
      </span>
      <p
        className={`m-0 text-[17px] leading-[1.3] sm:text-[20px] ${
          lime ? "text-[#19191a]" : "text-white"
        }`}
      >
        {children}
      </p>
    </div>
  );
}

/** Колонка эффектов. Выделенная колонка получает индиговую заливку —
 *  так же, как активный элемент переключателя. */
type EffectItem = { title: string; text: string };
type EffectColumnData = {
  icon: ReactNode;
  title: string;
  items: EffectItem[];
  highlighted?: boolean;
};

/** Ряд колонок эффектов («для гостя», «для официанта», «для бизнеса»).
 *
 *  Пункты соседних колонок обязаны лежать на одних линиях. Раньше каждая
 *  колонка считала высоты сама, и стоило одному описанию занять две строки
 *  вместо одной, как весь остаток колонки уезжал вниз — на 1280 расхождение
 *  доходило до 60px. Поэтому ряды задаёт общая сетка, а колонки подхватывают
 *  их через subgrid: i-й пункт каждой колонки попадает в один ряд с соседями
 *  независимо от длины текста. Отступы внутри — полями пунктов, а не gap,
 *  потому что в подсеточной оси промежутки приходят от родителя. */
export function EffectColumns({ columns }: { columns: EffectColumnData[] }) {
  const rows = Math.max(...columns.map((c) => c.items.length));
  return (
    <div
      className="grid grid-cols-1 gap-x-2 gap-y-2 lg:gap-y-0 lg:[grid-template-columns:repeat(var(--cols),minmax(0,1fr))] lg:[grid-template-rows:repeat(var(--rows),auto)]"
      style={{
        ["--cols" as string]: columns.length,
        ["--rows" as string]: rows + 1,
      }}
    >
      {columns.map((c, i) => (
        <EffectColumn key={i} {...c} rows={rows} />
      ))}
    </div>
  );
}

export function EffectColumn({
  icon,
  title,
  items,
  rows,
  highlighted = false,
}: EffectColumnData & { rows?: number }) {
  const span = (rows ?? items.length) + 1;
  return (
    <div
      style={{ gridRow: `span ${span} / span ${span}` }}
      className={`grid grid-rows-subgrid rounded-[28px] border p-6 ${
        highlighted ? "border-link/30 bg-link/8" : "border-border-base bg-card"
      }`}
    >
      <div className="mb-2.5 flex flex-col gap-4">
        <span
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            highlighted ? "bg-accent-indigo text-white" : "bg-link/12 text-link"
          }`}
        >
          <span className="h-6 w-6">{icon}</span>
        </span>
        <p className="m-0 text-[20px] font-medium leading-none text-ink">{title}</p>
      </div>
      {/* контейнер списка растворяем, чтобы пункты стали ячейками подсетки */}
      <ul role="list" className="contents">
        {items.map((it) => (
          <li
            key={it.title}
            className="mt-2.5 flex flex-col gap-1 border-t border-border-base pt-3"
          >
            <span className="text-[16px] font-medium leading-5 text-ink">{it.title}</span>
            <span className="text-[14px] leading-5 text-ink-secondary">{it.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Шаг процесса: крупная цифра вместо кружка — ближе к типографике сайта. */
export function StepCard({
  n,
  title,
  text,
  tags,
  span = "",
  big = false,
}: {
  n: number;
  title: string;
  text: string;
  tags?: string[];
  /** классы растяжения по бенто-сетке */
  span?: string;
  /** крупная ячейка: больше воздуха и кегль заголовка */
  big?: boolean;
}) {
  return (
    <div
      className={`flex flex-1 flex-col gap-4 rounded-[20px] border transition-colors hover:border-link/40 sm:rounded-[24px] sm:justify-between sm:gap-6 ${
        big ? "border-link/25 bg-link/8 p-5 sm:p-7 lg:p-8" : "border-border-base bg-card p-5 sm:p-6"
      } ${span}`}
    >
      <span className={`font-medium leading-none text-link/30 ${big ? "text-[30px] sm:text-[44px]" : "text-[24px] sm:text-[34px]"}`}>{n}</span>
      <div className="flex flex-col gap-2">
        <p className={`m-0 font-medium leading-[1.25] text-ink ${big ? "text-[21px]" : "text-[17px]"}`}>
          {title}
        </p>
        <p className={`m-0 leading-[1.45] text-ink-secondary ${big ? "text-[16px]" : "text-[15px]"}`}>
          {text}
        </p>
      </div>
      {tags ? (
        <div className="flex flex-wrap gap-1.5 pt-2">
          {tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border-base bg-surface-secondary px-3 py-1.5 text-[12px] leading-none text-ink-secondary"
            >
              {t}
            </span>
          ))}
        </div>
      ) : (
        <span aria-hidden="true" />
      )}
    </div>
  );
}

/** Обёртка секции. */
export function DeckSection({
  children,
  id,
  muted = false,
  tight = false,
}: {
  children: ReactNode;
  id?: string;
  muted?: boolean;
  /** продолжение того же модуля: сверху отступ меньше, чтобы разбор одного
   *  модуля читался как единый блок, а не как череда равноудалённых секций */
  tight?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative w-full pb-10 sm:pb-14 lg:pb-24 ${
        tight ? "pt-6 sm:pt-8 lg:pt-10" : "pt-10 sm:pt-14 lg:pt-24"
      } ${muted ? "bg-surface-muted" : "bg-surface"}`}
    >
      <div className="container-shell flex flex-col gap-7 sm:gap-10 lg:gap-12">{children}</div>
    </section>
  );
}

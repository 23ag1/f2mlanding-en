import type { ReactNode } from "react";

import { CountUp } from "./CountUp";

/** Примитивы секций.
 *
 *  Файл сильно похудел: сетки карточек, бенто-ячейки, колонки эффектов,
 *  цепочки шагов и слоты под фотографии жили здесь ради секций разбора
 *  продуктов, а те переписаны на каркас «один экран — одна мысль» и
 *  собираются из `product-content.ts`. Осталось три вещи, которые нужны
 *  больше чем одной секции: заголовок секции, ряд результатов и обёртка.
 *
 *  Правило линий на весь сайт: линия проводится только МЕЖДУ соседними
 *  рядами списка или таблицы и всегда идёт от левого края контейнера до
 *  правого. Ни у первого ряда сверху, ни у последнего снизу линий нет.
 *  Вертикальных линий нет. У секций границ нет вовсе — их делит расстояние.
 */

/** Заголовок раздела в два тона: утверждение чернилами, уточнение серым.
 *  Цветных кусков в заголовках нет — иначе акцент становится фоном и цифры
 *  на странице теряются. */
export function DeckHeading({
  lead,
  accent,
  stack = false,
  as: Tag = "h2",
}: {
  lead: string;
  accent?: string;
  stack?: boolean;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Tag className="text-h2 m-0 max-w-[20ch] text-ink">
      {lead}
      {accent && (
        <>
          {stack ? <br className="hidden sm:block" /> : null}{" "}
          <span className="text-ink-3">{accent}</span>
        </>
      )}
    </Tag>
  );
}

export function DeckLead({ children }: { children: ReactNode }) {
  return <p className="text-body m-0 max-w-[52ch] text-ink-2">{children}</p>;
}

/** Заголовочный блок секции: заголовок и лид в колонке содержимого, поле
 *  слева под редкое дополнение. Один способ открыть секцию на весь сайт. */
export function SectionHead({
  lead,
  accent,
  stack = false,
  intro,
  aside,
}: {
  lead: string;
  accent?: string;
  stack?: boolean;
  intro?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    /* Поля слева больше нет: оно держало номер раздела и метку капслоком, а
       без них это был пустой отступ в 240px, отбиравший ширину у широкого
       дисплейного гротеска. */
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
      <div className="flex flex-col gap-6">
        <DeckHeading lead={lead} accent={accent} stack={stack} />
        {aside}
      </div>
      {intro ? <DeckLead>{intro}</DeckLead> : null}
    </div>
  );
}

/** Четыре результата — крупные цифры на воздухе, без линеек и плашек.
 *  Каждая помечена словом: измерено или прогноз пилота. Цифры докручиваются
 *  один раз при въезде в кадр; при prefers-reduced-motion стоят сразу. */
export function NumbersRow({
  items,
}: {
  items: { value: string; text: string; status: string; measured: boolean }[];
}) {
  return (
    <dl className="m-0 grid grid-cols-1 gap-x-12 gap-y-6 sm:grid-cols-2">
      {items.map((it) => (
        <div
          key={it.value + it.text}
          className="grid content-start gap-4 pb-8 sm:row-span-3 sm:grid-rows-subgrid"
        >
          <dt className="text-small m-0 text-ink-2">{it.status}</dt>
          <dd className="m-0">
            <span
              className={`text-figure inline-block text-ink ${it.measured ? "marker-lime marker-slim" : ""}`}
            >
              <CountUp value={it.value} />
            </span>
          </dd>
          <dd className="text-small m-0 max-w-[36ch] text-ink-2">{it.text}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Обёртка секции: воздух по вертикали и один контейнер.
 *
 *  Границ у секции нет. Линия сверху давала наслоение: под последним рядом
 *  списка шла линия списка, а через полторы сотни пикселей — линия следующей
 *  секции, две параллельные полосы ни о чём. Фон секции не меняется никогда,
 *  поэтому секции делит только расстояние. */
export function DeckSection({
  children,
  id,
  tight = false,
  screen = false,
}: {
  children: ReactNode;
  id?: string;
  muted?: boolean;
  tight?: boolean;
  /** секция занимает экран: одна мысль, один якорь, ничего больше */
  screen?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative w-full bg-paper ${
        screen
          ? "flex flex-col justify-center py-12 lg:py-16"
          : tight
            ? "py-12 lg:py-16"
            : "py-12 lg:py-16"
      }`}
    >
      <div className="container-shell flex flex-col gap-8 lg:gap-12">{children}</div>
    </section>
  );
}

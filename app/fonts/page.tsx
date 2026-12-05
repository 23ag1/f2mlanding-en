import type { Metadata } from "next";
import { Geologica, Golos_Text, Unbounded } from "next/font/google";

/** Спесимен гарнитур — служебная страница стенда.
 *
 *  Один и тот же первый экран и одна и та же строка продукта показаны тремя
 *  парами подряд. Сравнивать гарнитуры по образцу «Съешь ещё этих мягких
 *  французских булок» бессмысленно: решает не алфавит, а как пара держит
 *  наш заголовок, нашу цифру и нашу кнопку рядом друг с другом. Поэтому
 *  здесь настоящая вёрстка, а не палитра букв.
 *
 *  Засечек в вариантах нет ни в одном: сериф на этой странице признан не в
 *  тему. Все три — гротески, и различаются они не «настроением», а тем,
 *  сколько места заголовок занимает и насколько он спорит с цифрой.
 *
 *  Страница закрыта от индексации и не входит в карту сайта: это рабочий
 *  инструмент выбора, а не содержимое сайта. Гарнитура варианта B
 *  подключена здесь же, поэтому её файлы уезжают только на этот адрес и на
 *  вес боевых страниц не влияют. */

export const metadata: Metadata = {
  title: "Спесимен гарнитур",
  description: "Служебная страница стенда: три пары гарнитур на одной вёрстке.",
  robots: "noindex",
  alternates: {},
};

/* Вариант A — выбранная пара, она же стоит в раскладке сайта. Объявлена
   здесь отдельно, чтобы три варианта стояли на равных и страница не
   зависела от того, что лежит в layout. */
const unbounded = Unbounded({ variable: "--sp-unbounded", subsets: ["cyrillic", "latin"], weight: ["400"], display: "swap" });
const golos = Golos_Text({ variable: "--sp-golos", subsets: ["cyrillic", "latin"], weight: ["400", "500"], display: "swap" });

/* Вариант B — тот же приём, но уже по рисунку. */
const geologica = Geologica({ variable: "--sp-geologica", subsets: ["cyrillic", "latin"], weight: ["400", "500"], display: "swap" });

type Pair = {
  key: string;
  name: string;
  note: string;
  display: string;
  sans: string;
  /** Гарнитуры одного кегля по-разному высоки: коэффициент выравнивает
   *  прописную, чтобы сравнивались рисунок и ширина, а не размер. */
  scale: number;
};

const PAIRS: Pair[] = [
  {
    key: "a",
    name: "A · Unbounded + Golos Text",
    note: "Выбранная. Широкий современный гротеск в заголовке — технологично, но не по шаблону; текст и органы управления держит Golos Text. Заголовок занимает всю полосу и работает как плакат.",
    display: "var(--sp-unbounded), system-ui, sans-serif",
    sans: "var(--sp-golos), system-ui, sans-serif",
    scale: 1,
  },
  {
    key: "b",
    name: "B · Geologica + Golos Text",
    note: "То же устройство, но заголовок уже по рисунку: строка вмещает больше слов, полоса дышит, цифра справа перестаёт спорить с заголовком. Спокойнее и ближе к редакционной сетке, чем к плакату.",
    display: "var(--sp-geologica), system-ui, sans-serif",
    sans: "var(--sp-golos), system-ui, sans-serif",
    scale: 1.05,
  },
  {
    key: "c",
    name: "C · Golos Text один на всё",
    note: "Рецепт образцов минимализма буквально: одна семья, вся иерархия — пропастью между кеглями и весом. Самый тихий и самый дешёвый по весу вариант; характер приходится добывать раскладкой, а не гарнитурой.",
    display: "var(--sp-golos), system-ui, sans-serif",
    sans: "var(--sp-golos), system-ui, sans-serif",
    scale: 1.07,
  },
];

const TITLE = ["Рекомендации,", "которые ", "делают допродажи"] as const;
const LEDE =
  "Несколько продуктов на одном вкусовом профиле гостя: цифровое меню, помощник официанта, вкусовые аудитории для маркетинга.";

/** Первый экран и строка продукта в заданной паре гарнитур. */
function Sample({ pair }: { pair: Pair }) {
  const vars = {
    ["--font-display" as string]: pair.display,
    ["--font-sans" as string]: pair.sans,
    ["--sp-scale" as string]: String(pair.scale),
  };

  return (
    <section className="font-sans pt-16" style={vars}>
      <div className="container-shell flex flex-col gap-3 py-8">
        <p className="text-label m-0 text-ink">{pair.name}</p>
        <p className="text-small m-0 max-w-[72ch] text-ink-2">{pair.note}</p>
      </div>

      {/* Первый экран: кадр от края до края, заголовок с маркером, лид и
          две кнопки — те же утилиты, что на главной. */}
      <div className="relative isolate w-full bg-ink">
        <img
          src="/assets/hero/hero-bg.webp"
          alt=""
          width={2400}
          height={1610}
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[50%_42%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: [
              "linear-gradient(to top, rgba(17,17,17,0.94) 0%, rgba(17,17,17,0.74) 20%, rgba(17,17,17,0.12) 52%, rgba(17,17,17,0) 68%)",
              "linear-gradient(to right, rgba(17,17,17,0.5) 0%, rgba(17,17,17,0) 56%)",
            ].join(", "),
          }}
        />
        <div className="container-shell flex min-h-[420px] flex-col justify-end pb-10 pt-24">
          <h2
            className="text-h1 m-0 max-w-[18ch] text-paper"
            style={{ fontSize: "calc(clamp(30px, 6vw, 80px) * var(--sp-scale))" }}
          >
            {TITLE[0]}
            <br className="hidden md:block" /> {TITLE[1]}
            <span className="marker-lime text-ink">{TITLE[2]}</span>
          </h2>
        </div>
      </div>

      <div className="bg-paper">
        <div className="container-shell grid grid-cols-1 gap-8 py-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-16">
          <p className="text-body m-0 max-w-[62ch] text-ink-2">{LEDE}</p>
          <div className="flex gap-2">
            <span className="flex h-12 items-center justify-center whitespace-nowrap rounded-sm bg-lime px-5 text-action text-ink md:px-6">
              Оставить заявку
            </span>
            <span className="flex h-12 items-center justify-center whitespace-nowrap rounded-sm border border-rule-strong px-5 text-action text-ink md:px-6">
              Как это работает
            </span>
          </div>
        </div>

        {/* Строка продукта с цифрой — вторая проверка пары: там дисплейная
            гарнитура, текстовая, маркер и ссылка стоят в одной строке. */}
        <div className="container-shell pb-12">
          <div>
            <div className="grid grid-cols-1 items-baseline gap-y-4 py-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,0.72fr)] lg:gap-x-12 lg:py-10">
              <span
                className="text-h3 text-ink"
                style={{ fontSize: "calc(32px * var(--sp-scale))" }}
              >
                Рекомендательный движок
              </span>
              <span className="text-small text-ink-2">
                Ранжирует меню под гостя и подсказывает, чем дополнить корзину — в приложении, на
                сайте, в электронном меню.
              </span>
              <span className="flex flex-col items-start gap-3 lg:items-end">
                <span
                  className="text-h3 marker-lime text-ink tabular-nums"
                  style={{ fontSize: "calc(32px * var(--sp-scale))" }}
                >
                  +10,6%
                </span>
                <span className="text-action text-ink-3">Открыть →</span>
              </span>
            </div>
          </div>
          <p className="text-label m-0 pt-4 text-ink-3">измерено</p>
        </div>
      </div>
    </section>
  );
}

export default function FontsSpecimen() {
  return (
    <main
      id="content"
      className={`${unbounded.variable} ${golos.variable} ${geologica.variable} min-h-screen bg-paper`}
    >
      <div className="container-shell flex flex-col gap-4 py-12">
        <h1 className="text-h2 m-0 max-w-[20ch] text-ink">Три пары гарнитур на одной вёрстке</h1>
        <p className="text-body m-0 max-w-[72ch] text-ink-2">
          Ниже один и тот же первый экран и одна и та же строка продукта, набранные тремя парами.
          Смотреть стоит на три вещи: держится ли заголовок в две строки, не спорит ли цифра
          результата с названием продукта и читается ли служебная строка, не привлекая внимания.
          Засечек ни в одном варианте нет. Страница служебная — в карту сайта не входит и от
          индексации закрыта.
        </p>
      </div>
      {PAIRS.map((p) => (
        <Sample key={p.key} pair={p} />
      ))}
      <div className="container-shell py-12">
        <p className="text-small m-0 text-ink-2">
          Служебная страница стенда. Гарнитура варианта B подключена только здесь и на вес боевых
          страниц не влияет.
        </p>
      </div>
    </main>
  );
}

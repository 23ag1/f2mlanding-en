import { CountUp } from "../../CountUp";
import { type Product } from "../../../products";
import { type ProductStory } from "../../../product-content";
import { type Lang } from "../../../i18n";

/** Экраны страницы продукта. Один экран — одна мысль, один якорь.
 *
 *  Прежде разбор продукта состоял из пяти секций по сетке карточек, таблицы
 *  эффектов на три графы и цепочки из пяти шагов. На экране оказывалось до
 *  девяти кусков текста, и ни один не запоминался. Здесь на каждом экране
 *  одно: три шага, три утверждения, до четырёх особенностей, одна цифра. */

const WORDS = {
  ru: {
    how: "Как это",
    howAccent: "работает",
    gains: "Что получает",
    gainsAccent: "заведение",
    result: "Результат",
    more: "Показать все восемь",
    cta: "Оставить заявку",
  },
  en: {
    how: "How it",
    howAccent: "works",
    gains: "What the venue",
    gainsAccent: "gets",
    result: "Result",
    more: "Show all eight",
    cta: "Send a request",
  },
} as const;

/** «Как это работает» — три шага строками: название слева, пояснение справа.
 *
 *  Раньше шаги стояли столбиком во всю ширину: название, под ним абзац, между
 *  шагами 64 px. Три шага занимали полтора экрана, а справа от строки в 52
 *  знака оставалась половина полосы пустой. В две графы тот же текст читается
 *  одним взглядом и занимает вдвое меньше высоты. На телефоне графы
 *  складываются в столбик, но с отступом 24, а не 48. */
export function HowItWorks({
  story,
  lang = "ru",
  tone = "light",
  bare = false,
}: {
  story: ProductStory;
  lang?: Lang;
  /** На чернильной полосе заголовок белый, пояснения — приглушённый серый. */
  tone?: "light" | "dark";
  /** Без своей полосы и отступов: секцию держит полоса снаружи (там, где
   *  в неё заезжает ноутбук и отступ сверху считается от перекрытия). */
  bare?: boolean;
}) {
  const w = WORDS[lang];
  const dark = tone === "dark";
  const body = (
    <div className="container-shell flex flex-col gap-8 lg:gap-12">
      <h2 className={`text-h2 m-0 max-w-[20ch] ${dark ? "text-paper" : "text-ink"}`}>
        {w.how} <span className={dark ? "text-ink-dim" : "text-ink-3"}>{w.howAccent}</span>
      </h2>
      <ol className="m-0 flex list-none flex-col gap-8 p-0 lg:gap-12">
        {story.steps.map((s) => (
          <li
            key={s.title}
            className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-12"
          >
            <h3 className={`text-h3 m-0 ${dark ? "text-paper" : "text-ink"}`}>{s.title}</h3>
            <p className={`text-body m-0 max-w-[56ch] ${dark ? "text-ink-dim" : "text-ink-2"}`}>
              {s.text}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
  if (bare) return body;
  return <section className="w-full bg-paper py-12 lg:py-16">{body}</section>;
}

/** «Что получает заведение» — заголовок слева, три утверждения справа.
 *
 *  Прежде заголовок стоял над списком, и секция шла на всю высоту экрана при
 *  трёх строках содержания. Разворот в две графы отдаёт ту же мысль, но
 *  занимает столько, сколько в ней текста. */
export function WhatYouGet({ story, lang = "ru" }: { story: ProductStory; lang?: Lang }) {
  const w = WORDS[lang];
  return (
    <section className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-12">
        <h2 className="text-h2 m-0 max-w-[20ch] text-ink">
          {w.gains} <span className="text-ink-3">{w.gainsAccent}</span>
        </h2>
        <ul className="m-0 flex list-none flex-col gap-6 p-0">
          {story.gains.map((g) => (
            <li key={g} className="text-h3 max-w-[34ch] text-ink">
              {g}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Особенности продукта: до четырёх пунктов. У CDP восемь модулей — четыре
 *  на виду, остальные под раскрытием. */
export function ProductFeatures({ story, lang = "ru" }: { story: ProductStory; lang?: Lang }) {
  const f = story.features;
  if (!f) return null;
  const w = WORDS[lang];
  const visible = f.visible ?? f.items.length;
  const shown = f.items.slice(0, visible);
  const hidden = f.items.slice(visible);

  return (
    <section className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell flex flex-col gap-8 lg:gap-12">
        <h2 className="text-h2 m-0 max-w-[20ch] text-ink">
          {f.lead} <span className="text-ink-3">{f.accent}</span>
        </h2>
        <dl className="m-0 grid grid-cols-1 gap-x-12 gap-y-4 sm:grid-cols-2">
          {shown.map((it) => (
            <div key={it.title} className="grid content-start gap-3 pb-8 sm:row-span-2 sm:grid-rows-subgrid">
              <dt className="text-body m-0 font-medium text-ink">{it.title}</dt>
              <dd className="m-0 text-small max-w-[46ch] text-ink-2">{it.text}</dd>
            </div>
          ))}
        </dl>

        {hidden.length > 0 && (
          <details className="group">
            <summary className="text-action w-fit cursor-pointer list-none text-ink underline-offset-4 transition-colors duration-300 hover:underline">
              {w.more}
            </summary>
            <dl className="m-0 grid grid-cols-1 gap-x-12 gap-y-4 pt-8 sm:grid-cols-2">
              {hidden.map((it) => (
                <div key={it.title} className="grid content-start gap-3 pb-8 sm:row-span-2 sm:grid-rows-subgrid">
                  <dt className="text-body m-0 font-medium text-ink">{it.title}</dt>
                  <dd className="m-0 text-small max-w-[46ch] text-ink-2">{it.text}</dd>
                </div>
              ))}
            </dl>
          </details>
        )}
      </div>
    </section>
  );
}

/** Экран результата. Выводится только если цифра измерена: прогноза на
 *  странице продукта нет — прогнозы живут на витрине, среди четырёх цифр,
 *  где рядом с ними стоит слово «прогноз». */
export function ProductResult({
  product,
  story,
  lang = "ru",
}: {
  product: Product;
  story: ProductStory;
  lang?: Lang;
}) {
  if (!product.result) return null;
  const w = WORDS[lang];
  return (
    <section className="flex w-full flex-col justify-center bg-paper py-12 lg:py-16">
      <div className="container-shell flex flex-col gap-8">
        <p className="text-small m-0 text-ink-2">{w.result}</p>
        <span className="text-figure marker-lime marker-slim inline-block self-start text-ink">
          <CountUp value={product.result.value} />
        </span>
        <p className="text-body m-0 max-w-[52ch] text-ink-2">{product.result.caption}</p>
        {story.resultNote && (
          <p className="text-small m-0 max-w-[52ch] text-ink-2">{story.resultNote}</p>
        )}
      </div>
    </section>
  );
}

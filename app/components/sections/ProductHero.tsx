import Link from "next/link";

import { SiteHeader } from "../SiteHeader";
import { DemoDevice } from "../DemoDevice";
import { PillLink, SectionLabel } from "../Pill";
import { PRODUCTS } from "../../products";
import { SHOW_INTERFACES } from "../../features";
import { storyFor } from "../../product-content";
import { DICT, type Lang } from "../../i18n";

/** Первый экран витрины: заголовок и живые демо на светлой панели, под ними
 *  четыре карточки модулей — как тарифная сетка у Ridgeline, где одна
 *  карточка тёмная. Тёмная — движок: у него главная измеренная цифра.
 *  Карточки и есть перечень модулей на странице; второго списка нет. */
const TEXT = {
  ru: {
    label: "Модули",
    line: "Три модуля на одном профиле гостя — в меню, в зале и в рассылке.",
    open: "Открыть модуль",
    laptop: "Панель Food2Mood на ноутбуке: вклад рекомендаций в оборот, гости и идеальный заказ по часам",
    phone: "Приложение официанта на телефоне: у каждого гостя свои подсказки, блюдо добавляется в заказ одним касанием",
  },
  en: {
    label: "Modules",
    line: "Three modules on one guest profile — in the menu, on the floor and in campaigns.",
    open: "Open the module",
    laptop: "The Food2Mood panel on a laptop: recommendation share of revenue, guests and the ideal order by hour",
    phone: "The waiter app on a phone: hints for each guest, a dish goes into the order with one tap",
  },
} as const;

export function ProductHero({
  current,
  lang = "ru",
}: {
  current: string;
  tone?: "light" | "dark";
  audience?: "guest" | "business";
  lang?: Lang;
}) {
  const d = DICT[lang];
  const c = TEXT[lang];
  return (
    <section className="w-full bg-paper pb-4 lg:pb-0">
      <SiteHeader lang={lang} path="/products/" current={current} />

      <div className="container-shell flex flex-col gap-12 pt-8 lg:gap-16 lg:pt-16">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionLabel>{c.label}</SectionLabel>
            <h1 className="text-h1 m-0 max-w-[16ch] text-ink">{d.productHero.headingBusiness}</h1>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-body m-0 max-w-[44ch] text-ink-2">{c.line}</p>
            <PillLink href="#lead">{d.productHero.test}</PillLink>
          </div>
        </div>

        {SHOW_INTERFACES && (
        <div className="relative flex justify-center overflow-hidden rounded-4xl bg-paper-sunk px-4 pt-12 md:px-12 lg:pt-16">
          <div className="relative w-full max-w-[1040px] pb-8 lg:pb-12">
            <DemoDevice demo="m2-analytics" label={c.laptop} className="w-[86%]" />
            <div className="absolute bottom-8 right-0 w-[21%] lg:bottom-12">
              <DemoDevice demo="waiter" label={c.phone} />
            </div>
          </div>
        </div>
        )}

        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 xl:grid-cols-3">
          {PRODUCTS[lang].map((p, i) => {
            const dark = i === 0;
            return (
              <li key={p.slug} className="flex">
                <Link
                  href={p.href}
                  prefetch={false}
                  className={`group flex w-full flex-col gap-8 rounded-3xl p-6 transition-colors duration-300 lg:p-8 ${
                    dark ? "bg-night text-surf hover:bg-night-card" : "bg-paper-sunk text-ink hover:bg-rule"
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className={`text-label inline-flex h-8 w-8 items-center justify-center rounded-full ${dark ? "bg-lime text-ink" : "bg-ink text-surf"}`}>
                      {i + 1}
                    </span>
                    {p.result && (
                      <span className={`text-label inline-flex h-8 items-center rounded-full px-4 bg-lime text-ink`}>
                        {p.result.value}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col gap-4">
                    <h2 className="text-h3 m-0">{p.title}</h2>
                    <p className={`text-small m-0 ${dark ? "text-ink-dim" : "text-ink-2"}`}>{storyFor(lang, p.slug).phrase}</p>
                  </div>
                  <span className="text-action underline-offset-4 group-hover:underline">{c.open} →</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

import Link from "next/link";

import { DemoDevice, type DemoKey } from "../../DemoDevice";
import { PillLink, SectionLabel } from "../../Pill";
import { SiteHeader } from "../../SiteHeader";
import { PRODUCTS, type Product } from "../../../products";
import { storyFor, type ProductStory } from "../../../product-content";
import { sceneAlt, sceneFor } from "../../../scenes";
import { SHOW_INTERFACES } from "../../../features";
import { type Lang } from "../../../i18n";

/** Экраны страницы модуля. Ритм поверхностей один на все четыре страницы:
 *  светлая панель с демо → тёмная плита шагов → белое поле с кадром →
 *  карточки → лаймовая плита результата → карточки соседних модулей.
 *  Один экран — одна мысль, как и раньше; поменялся вид, не содержание. */

const WORDS = {
  ru: {
    module: "Модуль",
    of: "из",
    cta: "Оставить заявку",
    all: "Все модули",
    how: "Как это работает",
    gains: "Что получает заведение",
    features: "Возможности",
    more: "Показать все восемь",
    result: "Результат",
    others: "Другие модули",
    othersLead: "На том же профиле гостя",
    open: "Открыть модуль",
  },
  en: {
    module: "Module",
    of: "of",
    cta: "Send a request",
    all: "All modules",
    how: "How it works",
    gains: "What the venue gets",
    features: "Features",
    more: "Show all eight",
    result: "Result",
    others: "Other modules",
    othersLead: "On the same guest profile",
    open: "Open the module",
  },
} as const;

/** Живое демо модуля: тот же экран, что в строке модуля на главной. */
const DEMO: Record<string, { demo: DemoKey; label: Record<Lang, string> }> = {
  engine: {
    demo: "m2-ideal",
    label: {
      ru: "Панель Food2Mood на ноутбуке: сценарии идеального заказа и порядок категорий в чеке",
      en: "The Food2Mood panel on a laptop: ideal order scenarios and the order of categories in the check",
    },
  },
  audiences: {
    demo: "m2-cvp",
    label: {
      ru: "Панель Food2Mood на ноутбуке: подбор аудитории по блюдам и список подходящих гостей",
      en: "The Food2Mood panel on a laptop: picking an audience by dishes and the list of matching guests",
    },
  },
  waiter: {
    demo: "waiter",
    label: {
      ru: "Приложение официанта на телефоне: свои подсказки каждому гостю, блюдо добавляется в заказ одним касанием",
      en: "The waiter app on a phone: hints for each guest, a dish goes into the order with one tap",
    },
  },
};

/** Кадр продукта в обстановке (мокапы Mr.Mockup, не сток). */
const SCENE: Record<string, string> = {
  engine: "engine-cafe",
  waiter: "waiter-hand",
  audiences: "audiences-table",
};

export function ModuleHero({ product, story, lang = "ru" }: { product: Product; story: ProductStory; lang?: Lang }) {
  const w = WORDS[lang];
  const all = PRODUCTS[lang];
  const index = all.findIndex((p) => p.slug === product.slug);
  const demo = DEMO[product.slug];
  const phone = demo?.demo === "waiter";
  return (
    <section className="w-full bg-paper pb-12 lg:pb-16">
      <SiteHeader lang={lang} path={product.href} current="/products/" />
      <div className="container-shell flex flex-col gap-12 pt-8 lg:gap-16 lg:pt-16">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
          <div className="flex flex-col gap-6">
            <SectionLabel>{`${w.module} ${index + 1} ${w.of} ${all.length}`}</SectionLabel>
            <h1 className="text-h1 m-0 text-ink">{product.title}</h1>
          </div>
          <div className="flex flex-col gap-6">
            <p className="text-body m-0 max-w-[44ch] text-ink-2">{story.phrase}</p>
            {product.result && (
              <p className="m-0 flex w-fit flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl bg-lime px-6 py-4">
                <span className="text-h3 tabular-nums text-ink">{product.result.value}</span>
                <span className="text-small max-w-[30ch] text-ink">{product.result.caption}</span>
              </p>
            )}
            <div className="flex flex-wrap gap-4">
              <PillLink href="#lead">{w.cta}</PillLink>
              <PillLink href="/products/" tone="ghost">
                {w.all}
              </PillLink>
            </div>
          </div>
        </div>

        {SHOW_INTERFACES && demo && (
          <div
            className={`relative flex justify-center overflow-hidden rounded-4xl bg-paper-sunk ${
              phone ? "px-8 pt-12 lg:pt-16" : "px-4 py-12 md:px-12 lg:py-16"
            }`}
          >
            <DemoDevice
              demo={demo.demo}
              label={demo.label[lang]}
              className={phone ? "mb-[-128px] w-full max-w-[300px] lg:mb-[-160px] lg:max-w-[340px]" : "w-full max-w-[960px]"}
            />
          </div>
        )}
      </div>
    </section>
  );
}

/** «Что получает заведение» — три утверждения слева, кадр продукта в
 *  обстановке справа: устройство на столе кафе, а не в пустоте. */
export function ModuleGains({ slug, story, lang = "ru" }: { slug: string; story: ProductStory; lang?: Lang }) {
  const w = WORDS[lang];
  const scene = SHOW_INTERFACES ? sceneFor(SCENE[slug]) : undefined;
  const set = (src: string) =>
    `${src.replace(/\.webp$/, "-800.webp")} 800w, ${src} 1200w, ${src.replace(/\.webp$/, "-2400.webp")} 2400w`;
  /* Интерфейсы скрыты — кадра нет, и три утверждения встают в ряд, а не в
     узкую колонку рядом с пустым местом. */
  if (!scene)
    return (
      <section className="w-full bg-paper py-12 lg:py-16">
        <div className="container-shell flex flex-col gap-8 lg:gap-12">
          <SectionLabel>{w.gains}</SectionLabel>
          <ul className="m-0 grid list-none grid-cols-1 gap-6 p-0 md:grid-cols-3 md:gap-0">
            {story.gains.map((g, i) => (
              <li
                key={g}
                className={`flex flex-col gap-4 border-t border-rule pt-6 md:pr-8 ${i ? "md:border-l md:pl-8" : ""} md:border-t-0 md:pt-0`}
              >
                <span aria-hidden="true" className="h-3 w-3 shrink-0 rounded-full bg-lime" />
                <span className="text-body font-medium text-ink lg:text-h3">{g}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    );
  return (
    <section className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col gap-8">
          <SectionLabel>{w.gains}</SectionLabel>
          <ul className="m-0 flex list-none flex-col p-0">
            {story.gains.map((g, i) => (
              <li key={g} className={`flex items-baseline gap-4 py-6 ${i ? "border-t border-rule" : ""}`}>
                <span aria-hidden="true" className="h-3 w-3 shrink-0 translate-y-[-2px] rounded-full bg-lime" />
                <span className="text-body font-medium text-ink lg:text-h3">{g}</span>
              </li>
            ))}
          </ul>
        </div>
        {scene && (
          <img
            src={scene.src}
            srcSet={set(scene.src)}
            sizes="(min-width: 1024px) 58vw, 100vw"
            width={scene.width}
            height={scene.height}
            alt={sceneAlt(scene, lang)}
            loading="lazy"
            decoding="async"
            className="block aspect-[4/3] h-auto w-full rounded-4xl object-cover"
          />
        )}
      </div>
    </section>
  );
}

/** Возможности — карточками на светлом поле. Если пунктов больше, чем
 *  `visible`, остальные — под раскрытием, в той же сетке. */
export function ModuleFeatures({ story, lang = "ru" }: { story: ProductStory; lang?: Lang }) {
  const f = story.features;
  if (!f) return null;
  const w = WORDS[lang];
  const visible = f.visible ?? f.items.length;
  const cols = f.items.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4";
  const card = (it: { title: string; text: string }, i: number) => (
    <div key={it.title} className="flex flex-col gap-4 rounded-3xl bg-paper-sunk p-6 lg:p-8">
      <dt className="text-body m-0 flex flex-col gap-4 font-medium text-ink">
        <span className="text-label inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-surf">{i + 1}</span>
        {it.title}
      </dt>
      <dd className="m-0 text-small text-ink-2">{it.text}</dd>
    </div>
  );
  return (
    <section className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <SectionLabel>{w.features}</SectionLabel>
          <h2 className="text-h2 m-0 max-w-[18ch] text-ink">
            {f.lead} <span className="text-ink-2">{f.accent}</span>
          </h2>
        </div>
        <dl className={`m-0 grid grid-cols-1 gap-4 sm:grid-cols-2 ${cols}`}>{f.items.slice(0, visible).map(card)}</dl>
        {f.items.length > visible && (
          <details className="group flex flex-col">
            <summary className="text-action inline-flex h-12 w-fit cursor-pointer list-none items-center rounded-full border border-rule-strong px-8 text-ink transition-colors duration-300 hover:bg-paper-sunk group-open:hidden">
              {w.more}
            </summary>
            <dl className={`m-0 grid grid-cols-1 gap-4 sm:grid-cols-2 ${cols}`}>{f.items.slice(visible).map((it, i) => card(it, i + visible))}</dl>
          </details>
        )}
      </div>
    </section>
  );
}

/** Результат — лаймовая плита, только если цифра измерена. */
export function ModuleResult({ product, story, lang = "ru" }: { product: Product; story: ProductStory; lang?: Lang }) {
  if (!product.result) return null;
  const w = WORDS[lang];
  return (
    <section className="w-full bg-paper py-8 lg:py-12">
      <div className="container-shell">
        <div className="grid grid-cols-1 items-end gap-8 rounded-4xl bg-lime px-6 py-12 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-16">
          <div className="flex flex-col gap-6">
            <span className="text-label inline-flex h-8 w-fit items-center gap-2 rounded-full border border-ink/25 px-4 text-ink">
              <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-ink" />
              {w.result}
            </span>
            <span className="text-figure tabular-nums text-ink">{product.result.value}</span>
          </div>
          <div className="flex flex-col gap-4">
            <p className="text-body m-0 max-w-[24ch] font-medium text-ink lg:text-h3">{product.result.caption}</p>
            {story.resultNote && <p className="text-small m-0 max-w-[52ch] text-ink">{story.resultNote}</p>}
            <span className="text-label inline-flex h-8 w-fit items-center rounded-full bg-ink px-4 text-surf">{product.result.status}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Соседние модули — тремя карточками: дочитавший уходит к следующему
 *  продукту, а не в подвал. */
export function ModuleOthers({ slug, lang = "ru" }: { slug: string; lang?: Lang }) {
  const w = WORDS[lang];
  const all = PRODUCTS[lang];
  return (
    <section className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <SectionLabel>{w.others}</SectionLabel>
          <h2 className="text-h2 m-0 max-w-[18ch] text-ink">{w.othersLead}</h2>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-2">
          {all.map((p, i) =>
            p.slug === slug ? null : (
              <li key={p.slug} className="flex">
                <Link
                  href={p.href}
                  prefetch={false}
                  className="group flex w-full flex-col gap-8 rounded-3xl bg-paper-sunk p-6 text-ink transition-colors duration-300 hover:bg-rule lg:p-8"
                >
                  <span className="text-label inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-surf">{i + 1}</span>
                  <div className="flex flex-1 flex-col gap-4">
                    <h3 className="text-h3 m-0">{p.title}</h3>
                    <p className="text-small m-0 text-ink-2">{storyFor(lang, p.slug).phrase}</p>
                  </div>
                  <span className="text-action underline-offset-4 group-hover:underline">{w.open} →</span>
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
    </section>
  );
}

export const MODULE_WORDS = WORDS;

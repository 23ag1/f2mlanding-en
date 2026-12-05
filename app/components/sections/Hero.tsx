import { PillLink } from "../Pill";
import { SiteHeader } from "../SiteHeader";
import { type Lang } from "../../i18n";

/** Первый экран — кадр прежнего сайта во всю ширину (фото из исходного макета
 *  в Figma, не со стока) и жирный заголовок с лаймовым маркером. Поверх кадра,
 *  как продукт поверх поля в референсе Ridgeline, — настоящая подсказка
 *  официанту: стол, гость и три блюда с причиной. Рядом — измеренный
 *  результат. */
const TEXT = {
  ru: {
    title: ["Рекомендации, которые", "делают допродажи"],
    lede: "Для ресторанов, продуктового ритейла и доставки. Работаем в приложении, QR-меню, мобильном официанте и CRM.",
    primary: "Оставить заявку",
    secondary: "Как это работает",
    alt: "Гости смеются за столом ресторана",
    card: "Подсказка официанту",
    cardAlt: "Приложение официанта: стол 13, гостю 1 предложить чизкейк — гастропара, салат с тунцом — любит рыбу, облепиховый лимонад — хит",
    value: "+10,6%",
    caption: "к среднему чеку · измерено",
  },
  en: {
    title: ["Recommendations", "that drive upsells"],
    lede: "For restaurants, grocery retail and delivery. We work in the app, the QR menu, the mobile waiter and the CRM.",
    primary: "Send a request",
    secondary: "How it works",
    alt: "Guests laughing at a restaurant table",
    card: "Hint for the waiter",
    cardAlt: "Waiter app: table 13, suggest to guest 1 a cheesecake — pairing, a tuna salad — likes fish, sea-buckthorn lemonade — top seller",
    value: "+10.6%",
    caption: "average check · measured",
  },
} as const;

export function Hero({
  current = "/",
  lang = "ru",
}: {
  title?: string[];
  cta?: boolean;
  current?: string;
  lang?: Lang;
}) {
  const c = TEXT[lang];
  return (
    <section className="relative isolate w-full bg-night">
      <picture>
        <source media="(max-width: 767px)" srcSet="/assets/hero/hero-bg-mobile.webp" />
        <img
          src="/assets/hero/hero-bg.webp"
          alt={c.alt}
          width={2400}
          height={1610}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[42%_28%] md:object-[50%_42%]"
        />
      </picture>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(17,17,17,0.92)_0%,rgba(17,17,17,0.55)_34%,rgba(17,17,17,0)_62%),linear-gradient(to_right,rgba(17,17,17,0.55)_0%,rgba(17,17,17,0)_58%),linear-gradient(to_bottom,rgba(17,17,17,0.5)_0%,rgba(17,17,17,0)_24%)]"
      />

      {/* На телефоне подзаголовок ложится на лицо в кадре — кадр темнее. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[rgba(17,17,17,0.35)] md:hidden" />

      <div className="flex min-h-[720px] flex-col md:min-h-[clamp(720px,92dvh,960px)]">
        <SiteHeader lang={lang} path="/" current={current} onPhoto />

        <div className="container-shell grid flex-1 grid-cols-1 items-end gap-12 pb-12 pt-24 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:pb-16">
          <div className="flex flex-col gap-8">
            <h1 className="text-h1 m-0 text-surf">
              {c.title[0]}
              <br />
              <span className="marker-lime marker-draw text-ink">{c.title[1]}</span>
            </h1>
            <p className="text-body m-0 max-w-[46ch] text-surf/80">{c.lede}</p>
            <div className="flex flex-wrap gap-4">
              <PillLink href="/products/#lead">{c.primary}</PillLink>
              <PillLink href="/products/" tone="ghost-light">
                {c.secondary}
              </PillLink>
            </div>
          </div>

          <figure className="m-0 flex w-full max-w-[440px] flex-col gap-4 justify-self-end">
            <figcaption className="text-small text-surf/80">{c.card}</figcaption>
            <div className="overflow-hidden rounded-3xl bg-surf p-2">
              <img src="/demo/waiter-card.webp" alt={c.cardAlt} width={804} height={330} loading="eager" decoding="async" className="block h-auto w-full rounded-2xl" />
            </div>
            <p className="m-0 flex w-fit items-center gap-4 rounded-full bg-surf py-2 pl-2 pr-6">
              <span className="text-action inline-flex h-10 items-center rounded-full bg-lime px-4 tabular-nums text-ink">{c.value}</span>
              <span className="text-small text-ink-2">{c.caption}</span>
            </p>
          </figure>
        </div>
      </div>
    </section>
  );
}

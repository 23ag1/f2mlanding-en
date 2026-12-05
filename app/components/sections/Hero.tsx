import { PillLink } from "../Pill";
import { SiteHeader } from "../SiteHeader";
import { type Lang } from "../../i18n";

/** Первый экран — кадр прежнего сайта во всю ширину (фото из исходного макета
 *  в Figma) и жирный заголовок с лаймовым маркером. Карточку подсказки
 *  официанту и плашку результата поверх кадра владелец убрал (5.12.2026). */
const TEXT = {
  ru: {
    title: ["Рекомендации, которые", "делают допродажи"],
    lede: "Для ресторанов, продуктового ритейла и доставки. Работаем в приложении, QR-меню, мобильном официанте и CRM.",
    primary: "Оставить заявку",
    secondary: "Как это работает",
    alt: "Гости смеются за столом ресторана",
  },
  en: {
    title: ["Recommendations", "that drive upsells"],
    lede: "For restaurants, grocery retail and delivery. We work in the app, the QR menu, the mobile waiter and the CRM.",
    primary: "Send a request",
    secondary: "How it works",
    alt: "Guests laughing at a restaurant table",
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

        <div className="container-shell flex flex-1 items-end pb-12 pt-24 lg:pb-16">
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

        </div>
      </div>
    </section>
  );
}

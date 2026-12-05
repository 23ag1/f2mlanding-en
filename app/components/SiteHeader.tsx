import Link from "next/link";

import { type Lang } from "../i18n";
import { ALT_LANG, SHOW_LANG_SWITCH, SITE_LANG, altUrl } from "../site";

/** Шапка: знак слева, разделы по центру, справа кнопка-пилюля заявки. На
 *  фото первого экрана — светлая, с лаймовой кнопкой; на белом — тёмная
 *  кнопка, как у референса Ridgeline. */
const NAV = {
  ru: [
    { href: "/products/", label: "Модули" },
    { href: "/#numbers", label: "Результаты" },
    { href: "/products/#faq", label: "Вопросы" },
  ],
  en: [
    { href: "/products/", label: "Modules" },
    { href: "/#numbers", label: "Results" },
    { href: "/products/#faq", label: "FAQ" },
  ],
} as const;

const CTA = { ru: "Оставить заявку", en: "Send a request" } as const;

export function SiteHeader({
  lang = "ru",
  path = "/",
  current = "/",
  onPhoto = false,
}: {
  lang?: Lang;
  path?: string;
  current?: string;
  onPhoto?: boolean;
}) {
  const nav = NAV[lang];
  const label = lang === "en" ? "Site sections" : "Разделы сайта";
  const ink = onPhoto ? "text-surf" : "text-ink";
  const soft = onPhoto ? "text-surf/75 hover:text-surf" : "text-ink-2 hover:text-ink";
  const link = (on: boolean) => `text-small transition-colors duration-300 ${on ? ink : soft}`;
  const lang2 = SHOW_LANG_SWITCH && (
    <a href={altUrl(path)} rel="alternate" hrefLang={ALT_LANG} className={`text-small inline-flex min-h-11 items-center whitespace-nowrap ${soft}`}>
      <span className={ink}>{SITE_LANG}</span>
      <span aria-hidden="true"> · </span>
      {ALT_LANG}
    </a>
  );

  return (
    <header className="container-shell relative z-10">
      <div className="flex h-20 items-center justify-between gap-8">
        <Link href="/" prefetch={false} aria-label="food2mood" className={`font-brand text-body font-medium tracking-[-0.01em] transition-opacity duration-300 hover:opacity-70 ${ink}`}>
          food<span className="text-label font-bold">2</span>mood
        </Link>
        <nav aria-label={label} className="hidden items-center gap-8 md:flex">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} prefetch={false} aria-current={n.href === current ? "page" : undefined} className={link(n.href === current)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-6">
          <span className="hidden md:inline-flex">{lang2}</span>
          <Link
            href="/products/#lead"
            prefetch={false}
            className={`text-action flex h-11 items-center whitespace-nowrap rounded-full px-6 transition-colors duration-300 ${
              onPhoto ? "bg-lime text-ink hover:bg-lime-deep" : "bg-ink text-surf hover:bg-night-card"
            }`}
          >
            {CTA[lang]}
          </Link>
        </div>
      </div>
      <nav aria-label={label} className="flex items-center justify-between gap-4 md:hidden">
        <span className="flex gap-6">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} prefetch={false} className={`${link(n.href === current)} inline-flex min-h-11 items-center`}>
              {n.label}
            </Link>
          ))}
        </span>
        {lang2}
      </nav>
    </header>
  );
}

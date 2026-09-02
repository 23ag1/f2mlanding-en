import Link from "next/link";

import { PageSwitcher } from "./PageSwitcher";
import { LangSwitch } from "./LangSwitch";
import { DICT, type Lang } from "../i18n";

/** Шапка для узких экранов — одна на все разделы.
 *  Раньше главная и продуктовые страницы собирали её по-своему: логотип был
 *  разного кегля, а переключатель на главной стоял в одну строку с
 *  логотипом и обрезался справа («Для бизнеса» не помещался).
 *  Теперь первая строка — логотип и действие, вторая — переключатель. */
export function MobileHeader({
  lang = "ru",
  path = "/",
  current,
  tone = "light",
  leadHref = "/for-business/#lead",
  ctaLabel,
}: {
  lang?: Lang;
  /** путь без языкового префикса — нужен переключателю языка */
  path?: string;
  current: string;
  /** dark — шапка лежит на тёмном фоне (страницы разделов) */
  tone?: "light" | "dark";
  /** адрес формы заявки: она есть только в бизнес-разделе, поэтому
   *  отдельным свойством. Раньше он вычислялся из tone, но tone описывает
   *  фон, а не раздел: на светлой странице шапка тоже лежит на градиенте,
   *  и якорь #lead вёл в никуда. */
  leadHref?: string;
  /** подпись действия: гостю нечего «связываться» — он идёт к ответам */
  ctaLabel?: string;
  }) {
  const dark = tone === "dark";
  return (
    <div className="lg:hidden">
      <div
        className="container-shell flex items-center justify-between gap-3 pb-4"
        // на телефонах с вырезом шапка упиралась в системную панель
        style={{ paddingTop: "calc(1rem + env(safe-area-inset-top, 0px))" }}
      >
        <span
          className={`font-display text-[26px] font-medium ${dark ? "text-white" : "text-ink"}`}
          aria-label="food2mood"
        >
          food
          <span className="align-baseline text-[0.645em] font-bold">2</span>
          mood
        </span>
        <Link
          href={leadHref}
          className={`flex h-11 items-center rounded-full px-4 text-[13px] transition-colors ${
            dark
              ? "bg-brand-orange-deep text-white hover:bg-[#b8220a]"
              : "bg-brand-orange-deep text-white hover:bg-[#b8220a]"
          }`}
        >
          {ctaLabel ?? DICT[lang].nav.contact}
        </Link>
      </div>
      <div className="container-shell pb-4">
        <div className="flex items-center gap-2">
          <PageSwitcher lang={lang} current={current} className="flex-1 justify-between" />
          <LangSwitch lang={lang} path={path} className={dark ? "border-white/25 text-white" : ""} />
        </div>
      </div>
    </div>
  );
}

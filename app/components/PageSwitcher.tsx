import Link from "next/link";
import { DICT, type Lang } from "../i18n";

/** Переключатель разделов лендинга.
 *  Подложка #eef2f7 с рамкой #d3dae2 и отступом 3.12 — из макета.
 *
 *  Радиус у всех пилюль одинаковый и полный. В макете у неактивной он
 *  6.24px, но там у неё нет заливки, поэтому радиус не виден; стоило
 *  добавить hover-фон — и угол вылез прямоугольником внутри круглой
 *  подложки. Вложенный радиус должен согласовываться с внешним. */

const pages = (lang: Lang) => [
  { label: DICT[lang].nav.home, href: `/` },
  { label: DICT[lang].nav.business, href: `/for-business/` },
];

export function PageSwitcher({
  lang = "ru",
  current,
  className = "",
}: {
  lang?: Lang;
  current: string;
  className?: string;
}) {
  const PAGES = pages(lang);
  return (
    <nav
      className={`flex items-center gap-[3.1px] rounded-[45px] border-[0.78px] border-[#d3dae2] bg-[#eef2f7] p-[3.1px] ${className}`}
    >
      {PAGES.map((p) => {
        const active = p.href === current;
        return (
          <Link
            key={p.href}
            href={p.href}
            aria-current={active ? "page" : undefined}
            className={`flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-full px-[18.7px] py-[9.4px] text-[13.3px] leading-[21.8px] transition-colors lg:min-h-0 lg:flex-none ${
              active
                ? "border border-transparent bg-accent-indigo text-white"
                : // все неактивные выглядят одинаково: раньше «Для бизнеса»
                  // носил индиговую рамку, из-за чего состояний было три
                  // (залит / обведён / пуст) на две роли
                  "border border-transparent text-[#19191a] hover:bg-white"
            }`}
          >
            {p.label}
          </Link>
        );
      })}
    </nav>
  );
}

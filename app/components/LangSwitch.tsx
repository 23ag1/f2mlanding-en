import { type Lang } from "../i18n";
import { ALT_LANG, altUrl } from "../site";

/** Переключатель языка.
 *
 *  Версии разнесены по доменам, поэтому это ссылка НАРУЖУ, а не внутренний
 *  переход: next/link здесь неуместен, а rel="alternate" с hreflang говорит
 *  поисковику, что по адресу лежит та же страница на другом языке. */
export function LangSwitch({
  lang,
  path,
  className = "",
}: {
  /** язык текущей версии — оставлен ради единообразия вызовов секций */
  lang?: Lang;
  /** путь страницы, например "/for-business/" */
  path: string;
  className?: string;
}) {
  void lang;
  return (
    <a
      href={altUrl(path)}
      rel="alternate"
      hrefLang={ALT_LANG}
      aria-label={ALT_LANG === "en" ? "Switch to English" : "Переключить на русский"}
      className={`flex h-9 min-w-[44px] items-center justify-center rounded-full border border-border-base px-3 text-[13px] font-medium leading-none text-ink transition-colors hover:bg-surface-secondary ${className}`}
    >
      {ALT_LANG.toUpperCase()}
    </a>
  );
}

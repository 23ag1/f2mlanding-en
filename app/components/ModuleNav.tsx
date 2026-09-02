"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

import { type Lang } from "../i18n";
import { IconDatabase, IconMail, IconMegaphone, IconPhone, IconWaiter } from "./icons";

/** Навигация по модулям внутри длинного бизнес-раздела.
 *
 *  Страница разбирает три модуля и CDP — около двадцати экранов, поэтому
 *  указатель «где я» нужен постоянно. На десктопе это полоса под шапкой:
 *  активный пункт помечен подложкой, которая переезжает между пунктами, а по
 *  низу идёт индикатор прочитанного. На телефоне пять пунктов в строку не
 *  помещаются, и там другой приём — у нижнего края компактная пилюля с
 *  текущим разделом, по нажатию она раскрывается списком. Палец рядом,
 *  верх экрана свободен.
 */
const ICONS = [
  <IconPhone key="engine" className="h-full w-full" />,
  <IconWaiter key="waiter" className="h-full w-full" />,
  <IconMegaphone key="audiences" className="h-full w-full" />,
  <IconDatabase key="cdp" className="h-full w-full" />,
  <IconMail key="lead" className="h-full w-full" />,
];

const LINKS_BY_LANG = {
  ru: [
    { href: "#engine", label: "Движок", full: "Рекомендательный движок" },
    { href: "#waiter", label: "Официант", full: "Мобильный официант" },
    { href: "#audiences", label: "Аудитории", full: "Вкусовые аудитории" },
    { href: "#cdp", label: "CDP", full: "Инструменты CDP" },
    { href: "#lead", label: "Заявка", full: "Оставить заявку" },
  ],
  en: [
    { href: "#engine", label: "Engine", full: "Recommendation engine" },
    { href: "#waiter", label: "Waiter", full: "Waiter assistant" },
    { href: "#audiences", label: "Audiences", full: "Taste audiences" },
    { href: "#cdp", label: "CDP", full: "CDP tools" },
    { href: "#lead", label: "Request", full: "Send a request" },
  ],
} as const;

export function ModuleNav({ lang = "ru" }: { lang?: Lang }) {
  const LINKS = LINKS_BY_LANG[lang];
  const [active, setActive] = useState<string>(LINKS[0].href);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);

  const wrap = useRef<HTMLDivElement>(null);
  const items = useRef<(HTMLAnchorElement | null)[]>([]);
  const sheet = useRef<HTMLDivElement>(null);

  const currentIndex = Math.max(
    0,
    LINKS.findIndex((l) => l.href === active),
  );
  const current = LINKS[currentIndex];

  /** Текущий раздел считаем по прокрутке, а не наблюдателем пересечений.
   *  Якоря — это заголовочные блоки на тысячу пикселей, а между ними идут
   *  экраны контента; наблюдатель молчал на этих промежутках, и указатель
   *  застревал на первом разделе всю страницу. Позиция же определена всегда:
   *  активен последний раздел, начало которого прошло четверть экрана. */
  const tops = useRef<number[]>([]);
  const remeasure = useCallback(() => {
    const y = window.scrollY;
    tops.current = LINKS.map((l) => {
      const el = document.querySelector(l.href);
      return el ? el.getBoundingClientRect().top + y : Number.POSITIVE_INFINITY;
    });
  }, [LINKS]);

  // доля прочитанного и признак «страница сдвинута»: по нему панель получает
  // плотный фон и тень, иначе она сливается с секцией
  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, doc.scrollTop / max) : 0);
      setLifted(doc.scrollTop > 24);

      const line = doc.scrollTop + doc.clientHeight * 0.25;
      let i = 0;
      tops.current.forEach((t, n) => {
        if (t <= line) i = n;
      });
      setActive(LINKS[i].href);
    };
    remeasure();
    onScroll();
    const onResize = () => {
      remeasure();
      onScroll();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    // раскладка длинной страницы устаканивается после шрифтов и картинок
    const t = window.setTimeout(onResize, 1200);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t);
    };
  }, [LINKS, remeasure]);

  // подложка активного пункта: считаем её место по самому пункту, поэтому
  // она переезжает плавно и не зависит от длины подписи
  const measure = useCallback(() => {
    const el = items.current[currentIndex];
    const box = wrap.current;
    if (!el || !box) return;
    const a = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    setPill({ left: a.left - b.left, width: a.width });
  }, [currentIndex]);

  useLayoutEffect(measure, [measure, lang]);
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [measure]);

  // закрытие списка: клик вне и Esc
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!sheet.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* ---------------------------- десктоп ---------------------------- */}
      <nav
        aria-label={lang === "en" ? "Page sections" : "Разделы страницы"}
        className={`sticky top-0 z-40 hidden w-full border-b transition-all duration-300 lg:block ${
          lifted
            ? "border-border-base bg-surface/95 shadow-[0_18px_40px_-30px_rgba(0,0,0,0.95)] backdrop-blur-xl"
            : "border-transparent bg-surface/70 backdrop-blur-md"
        }`}
      >
        <div className="container-shell flex items-center gap-4 py-3">
          <span className="flex items-center gap-2 text-[12px] uppercase tracking-[0.08em] text-ink-muted">
            {lang === "en" ? "Sections" : "Разделы"}
            <span aria-hidden="true" className="h-4 w-px bg-border-base" />
          </span>

          <div ref={wrap} className="relative flex items-center gap-1">
            {/* подложка активного пункта переезжает между позициями */}
            {pill && (
              <span
                aria-hidden="true"
                className="absolute inset-y-0 rounded-full bg-accent-indigo shadow-[0_10px_24px_-14px_rgba(27,28,212,1)] transition-[left,width] duration-400 ease-[cubic-bezier(0.22,0.61,0.36,1)]"
                style={{ left: pill.left, width: pill.width }}
              />
            )}
            {LINKS.map((l, i) => {
              const on = i === currentIndex;
              return (
                <a
                  key={l.href}
                  ref={(el) => {
                    items.current[i] = el;
                  }}
                  href={l.href}
                  aria-current={on ? "true" : undefined}
                  title={l.full}
                  className={`relative z-10 flex h-10 items-center gap-2 rounded-full px-4 text-[14px] font-medium leading-none transition-colors duration-300 ${
                    on ? "text-white" : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  <span className={`h-4 w-4 shrink-0 ${on ? "text-white" : "text-ink-muted"}`}>
                    {ICONS[i]}
                  </span>
                  {l.label}
                </a>
              );
            })}
          </div>

          <span className="ml-auto text-[12px] tabular-nums text-ink-muted">
            {currentIndex + 1} / {LINKS.length}
          </span>
        </div>

        {/* индикатор прочитанного */}
        <span aria-hidden="true" className="block h-[2px] w-full bg-border-base/40">
          <span
            className="block h-full origin-left bg-gradient-to-r from-accent-indigo to-brand-lime transition-transform duration-150 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </span>
      </nav>

      {/* ---------------------------- телефон ---------------------------- */}
      {/* затемнение под раскрытым списком: отделяет его от текста страницы */}
      <div
        aria-hidden="true"
        onPointerDown={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-black/45 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        ref={sheet}
        className="fixed inset-x-0 bottom-0 z-40 flex flex-col items-center px-4 lg:hidden"
        style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div
          className={`mb-2 w-full max-w-[420px] origin-bottom overflow-hidden rounded-[24px] border border-border-base bg-surface shadow-[0_28px_70px_-28px_rgba(0,0,0,0.9)] transition-all duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] ${
            open
              ? "max-h-[420px] scale-100 opacity-100"
              : "pointer-events-none max-h-0 scale-95 border-transparent opacity-0"
          }`}
        >
          <ul className="m-0 flex list-none flex-col gap-1 p-2">
            {LINKS.map((l, i) => {
              const on = i === currentIndex;
              const done = i < currentIndex;
              return (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    aria-current={on ? "true" : undefined}
                    className={`flex items-center gap-3 rounded-[18px] px-3 py-3 text-[15px] leading-tight transition-colors ${
                      on ? "bg-accent-indigo text-white" : "text-ink active:bg-surface-secondary"
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                        on ? "bg-white/15 text-white" : "bg-link/12 text-link"
                      }`}
                    >
                      <span className="h-5 w-5">{ICONS[i]}</span>
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium">{l.full}</span>
                    <span
                      className={`text-[13px] tabular-nums ${
                        on ? "text-white/70" : done ? "text-link" : "text-ink-muted"
                      }`}
                    >
                      {done ? "✓" : i + 1}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={lang === "en" ? "Page sections" : "Разделы страницы"}
          className="flex h-14 w-full max-w-[420px] items-center gap-3 rounded-full border border-border-base bg-surface/95 pl-3 pr-4 shadow-[0_20px_45px_-22px_rgba(0,0,0,0.95)] backdrop-blur-xl transition-transform active:scale-[0.99]"
        >
          {/* кольцо показывает долю прочитанного, внутри — иконка раздела */}
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
            style={{
              background: `conic-gradient(var(--color-accent-indigo) ${progress * 360}deg, var(--color-border-base) 0deg)`,
            }}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-surface text-link">
              <span className="h-[18px] w-[18px]">{ICONS[currentIndex]}</span>
            </span>
          </span>

          <span className="flex min-w-0 flex-1 flex-col items-start gap-1">
            <span className="truncate text-[15px] font-medium leading-none text-ink">
              {current.full}
            </span>
            {/* точки: сколько разделов пройдено и где мы сейчас */}
            <span aria-hidden="true" className="flex items-center gap-1">
              {LINKS.map((l, i) => (
                <span
                  key={l.href}
                  className={`h-1 rounded-full transition-all duration-300 ${
                    i === currentIndex
                      ? "w-4 bg-accent-indigo"
                      : i < currentIndex
                        ? "w-1.5 bg-link/60"
                        : "w-1.5 bg-border-base"
                  }`}
                />
              ))}
            </span>
          </span>

          <span
            aria-hidden="true"
            className={`text-[11px] leading-none text-ink-muted transition-transform duration-300 ${
              open ? "rotate-180" : ""
            }`}
          >
            ▲
          </span>
        </button>
      </div>
    </>
  );
}

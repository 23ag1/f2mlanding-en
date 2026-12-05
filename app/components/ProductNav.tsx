"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

import { PRODUCTS } from "../products";
import { type Lang } from "../i18n";

/** Переключатель между модулями.
 *
 *  Модули стали отдельными страницами, поэтому липкая панель с якорями
 *  внутри одного длинного раздела больше не нужна. Вместо неё — переключатель
 *  на четыре страницы: активная помечена лаймовым полем, по низу полосы идёт
 *  прогресс чтения текущей страницы.
 *
 *  На телефоне четыре пункта в строку не помещаются, и там прежний приём:
 *  у нижнего края компактная пилюля с текущим продуктом, по нажатию она
 *  раскрывается списком. Палец рядом, верх экрана свободен. Все состояния
 *  пилюли занимают одну и ту же высоту — размер не меняется. */
export function ProductNav({ slug, lang = "ru" }: { slug: string; lang?: Lang }) {
  const items = PRODUCTS[lang];
  const index = Math.max(0, items.findIndex((p) => p.slug === slug));
  const current = items[index];

  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, doc.scrollTop / max)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const label = lang === "en" ? "Modules" : "Модули";

  return (
    <>
      {/* ------------------------------ десктоп ------------------------------ */}
      <nav
        aria-label={label}
        className="sticky top-0 z-40 hidden w-full bg-paper lg:block"
      >
        <div className="container-shell flex items-center gap-8">
          <span className="text-label shrink-0 text-ink-3">{label}</span>
          <ul className="m-0 flex flex-1 list-none items-center gap-2 p-0">
            {items.map((p, i) => {
              const on = i === index;
              return (
                <li key={p.slug}>
                  <Link
                    href={p.href}
                    prefetch={false}
                    aria-current={on ? "page" : undefined}
                    className={`text-action flex h-14 items-center rounded-full px-4 transition-colors duration-300 ${
                      on ? "bg-lime text-ink" : "text-ink-3 hover:text-ink"
                    }`}
                  >
                    {p.short}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        {/* прогресс чтения текущей страницы */}
        <div aria-hidden="true" className="h-0.5 w-full bg-rule">
          <span
            className="block h-full origin-left bg-lime transition-transform duration-300 ease-out"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>
      </nav>

      {/* ------------------------------ телефон ------------------------------ */}
      <div
        aria-hidden="true"
        onPointerDown={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-[rgba(23,21,15,0.5)] transition-opacity duration-300 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className="fixed inset-x-0 bottom-0 z-40 flex flex-col items-center px-4 lg:hidden"
        style={{ paddingBottom: "calc(12px + env(safe-area-inset-bottom, 0px))" }}
      >
        <div
          className={`mb-2 w-full max-w-[420px] origin-bottom overflow-hidden rounded-3xl border border-rule-strong bg-paper transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            open ? "max-h-[420px] opacity-100" : "pointer-events-none max-h-0 border-transparent opacity-0"
          }`}
        >
          <ul className="m-0 flex list-none flex-col p-0 [&>li+li]>a:border-t [&>li+li]>a:border-rule">
            {items.map((p, i) => {
              const on = i === index;
              return (
                <li key={p.slug}>
                  <Link
                    href={p.href}
                    prefetch={false}
                    onClick={() => setOpen(false)}
                    aria-current={on ? "page" : undefined}
                    className={`text-body flex items-center gap-4 px-4 py-4 transition-colors duration-300 ${
                      on ? "bg-lime text-ink" : "text-ink active:bg-paper-sunk"
                    }`}
                  >
                    <span className="min-w-0 flex-1 truncate">{p.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={label}
          className="relative flex h-14 w-full max-w-[440px] items-center gap-4 overflow-hidden rounded-full border border-rule-strong bg-paper px-4 transition-colors duration-300 active:bg-paper-sunk"
        >
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 bg-rule">
            <span
              className="block h-full origin-left bg-lime transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${progress})` }}
            />
          </span>
          <span className="text-body min-w-0 flex-1 truncate text-left text-ink">
            {current.title}
          </span>
          <span
            aria-hidden="true"
            className={`shrink-0 text-small text-ink-3 transition-transform duration-300 ${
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

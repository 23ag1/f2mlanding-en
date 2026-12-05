import Link from "next/link";
import { type ReactNode } from "react";

/** Метка раздела: пилюля с лаймовой точкой, слово в обычном регистре —
 *  без капслока и трекинга (запрет владельца). */
export function SectionLabel({ children, tone = "paper" }: { children: string; tone?: "paper" | "night" }) {
  const box = tone === "night" ? "border-night-line text-surf" : "border-rule text-ink";
  return (
    <span className={`text-label inline-flex h-8 w-fit items-center gap-2 rounded-full border px-4 ${box}`}>
      <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-lime" />
      {children}
    </span>
  );
}

/** Тег-пилюля: обводка без заливки. */
export function Tag({ children, tone = "night" }: { children: string; tone?: "night" | "lime" | "paper" }) {
  const box =
    tone === "night" ? "border-night-line text-surf" : tone === "lime" ? "border-ink/25 text-ink" : "border-rule text-ink";
  return <span className={`text-label inline-flex h-8 w-fit items-center rounded-full border px-4 ${box}`}>{children}</span>;
}

/** Кнопка-пилюля. Лаймовая — главное действие, тёмная и светлая — второе. */
export function PillLink({
  href,
  children,
  tone = "lime",
  className = "",
}: {
  href: string;
  children: ReactNode;
  tone?: "lime" | "ink" | "ghost" | "ghost-light";
  className?: string;
}) {
  const look =
    tone === "lime"
      ? "bg-lime text-ink hover:bg-lime-deep"
      : tone === "ink"
        ? "bg-ink text-surf hover:bg-night-card"
        : tone === "ghost"
          ? "border border-rule-strong text-ink hover:bg-paper-sunk"
          : "border border-white/40 text-surf hover:bg-white/10";
  return (
    <Link
      href={href}
      prefetch={false}
      className={`text-action inline-flex h-12 w-fit items-center justify-center whitespace-nowrap rounded-full px-8 transition-colors duration-300 ${look} ${className}`}
    >
      {children}
    </Link>
  );
}

/** Шаги «как это работает» на тёмной плите: крупная тонкая лаймовая цифра,
 *  название, фраза. Нумерация 1, 2, 3 — без ведущего нуля. */
export function StepsPlate({
  id,
  label,
  title,
  line,
  steps,
}: {
  id?: string;
  label: string;
  title: string;
  line?: string;
  steps: readonly { title: string; text: string }[];
}) {
  return (
    <section id={id} className="w-full scroll-mt-16 bg-paper py-8 lg:py-12">
      <div className="container-shell">
        <div className="flex flex-col gap-12 rounded-4xl bg-night px-6 py-12 md:px-12 lg:gap-16 lg:p-16">
          <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
            <div className="flex flex-col gap-6">
              <SectionLabel tone="night">{label}</SectionLabel>
              <h2 className="text-h2 m-0 max-w-[18ch] text-surf">{title}</h2>
            </div>
            {line && <p className="text-body m-0 max-w-[44ch] text-ink-dim">{line}</p>}
          </div>
          <ol className="m-0 grid list-none grid-cols-1 gap-8 p-0 md:grid-cols-3 md:gap-0">
            {steps.map((s, i) => (
              <li
                key={s.title}
                className={`flex flex-col gap-4 md:px-8 ${i ? "md:border-l md:border-night-line" : "md:pl-0"} ${
                  i ? "border-t border-night-line pt-8 md:border-t-0 md:pt-0" : ""
                }`}
              >
                <span className="text-figure text-lime">{i + 1}</span>
                <h3 className="text-h3 m-0 text-surf">{s.title}</h3>
                <p className="text-body m-0 text-ink-dim">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

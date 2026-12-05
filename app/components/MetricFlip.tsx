"use client";

import { useEffect, useRef, useState } from "react";

/** Титр на кадре: измеренный результат, набранный поверх фотографии.
 *
 *  Ни плашки, ни стекла, ни рамки — только волосяная линейка сверху и текст
 *  бумажного цвета на кадре. Прежняя версия была полупрозрачной плашкой с
 *  backdrop-blur: самый узнаваемый штамп тёмных SaaS-лендингов, и именно за
 *  него стенд читался как шаблон.
 *
 *  Значения сменяются барабаном: строки лежат стопкой в окне высотой ровно в
 *  одну строку, лента сдвигается вверх. Окно фиксировано, поэтому высота
 *  титра не меняется и вёрстка не дёргается. При prefers-reduced-motion
 *  барабан не крутится — видна первая строка. */
export type Metric = { label: string; caption: string; value: string };

const ROW = 52;

export function MetricFlip({
  metrics,
  interval = 4200,
  className = "",
  tone = "paper",
}: {
  metrics: Metric[];
  interval?: number;
  className?: string;
  /** «paper» — титр лежит на фотографии, «ink» — на бумаге */
  tone?: "paper" | "ink";
}) {
  const items = [...metrics, metrics[0]];
  const [i, setI] = useState(0);
  const [animate, setAnimate] = useState(true);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (metrics.length < 2 || reduce.current) return;
    const id = setInterval(() => setI((v) => v + 1), interval);
    return () => clearInterval(id);
  }, [metrics.length, interval]);

  useEffect(() => {
    if (i !== items.length - 1) return;
    const id = window.setTimeout(() => {
      setAnimate(false);
      setI(0);
      window.setTimeout(() => setAnimate(true), 40);
    }, 700);
    return () => window.clearTimeout(id);
  }, [i, items.length]);

  const onPaper = tone === "paper";
  const soft = onPaper ? "text-paper/70" : "text-ink-3";
  const main = onPaper ? "text-paper" : "text-ink";

  return (
    <div className={className}>
      <div className="overflow-hidden" style={{ height: ROW }}>
        <div
          className="flex flex-col"
          style={{
            transform: `translateY(-${i * ROW}px)`,
            transition:
              animate && !reduce.current
                ? "transform 700ms cubic-bezier(0.16,1,0.3,1)"
                : "none",
          }}
        >
          {items.map((m, k) => (
            <div
              key={`${m.value}-${k}`}
              aria-hidden={k === items.length - 1 ? "true" : undefined}
              className="flex shrink-0 items-end justify-between gap-8"
              style={{ height: ROW }}
            >
              <div className="flex min-w-0 flex-col gap-1">
                <span className={`text-label truncate ${soft}`}>{m.label}</span>
                <span className={`truncate text-small ${main}`}>{m.caption}</span>
              </div>
              <p
                className={`text-h3 m-0 whitespace-nowrap tabular-nums ${main}`}
              >
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

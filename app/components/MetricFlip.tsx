"use client";

import { useEffect, useRef, useState } from "react";

/** Плашка с метрикой на снимке первого экрана.
 *
 *  Значения сменяются прокруткой барабана: все строки лежат стопкой в окне
 *  фиксированной высоты, и лента сдвигается вверх на одну строку. Это ближе
 *  к счётчику, чем переворот карточки, и не даёт скачков высоты — окно
 *  всегда ровно в одну строку.
 */
export type Metric = { label: string; caption: string; value: string };

const ROW = 46; // высота одной строки барабана

export function MetricFlip({
  metrics,
  interval = 3600,
  className = "",
}: {
  metrics: Metric[];
  interval?: number;
  className?: string;
}) {
  // лента дублирует первый элемент в конце: с него мы бесшовно
  // возвращаемся в начало, поэтому прокрутка идёт всегда вниз
  const items = [...metrics, metrics[0]];
  const [i, setI] = useState(0);
  const [animate, setAnimate] = useState(true);
  const reduce = useRef(false);

  useEffect(() => {
    reduce.current = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (metrics.length < 2) return;
    const id = setInterval(() => setI((v) => v + 1), interval);
    return () => clearInterval(id);
  }, [metrics.length, interval]);

  useEffect(() => {
    if (i !== items.length - 1) return;
    // дошли до дубля — мгновенно возвращаемся к первому кадру
    const id = window.setTimeout(() => {
      setAnimate(false);
      setI(0);
      window.setTimeout(() => setAnimate(true), 40);
    }, 620);
    return () => window.clearTimeout(id);
  }, [i, items.length]);

  return (
    <div
      className={`rounded-[18px] bg-[rgba(199,255,0,0.94)] px-4 py-3 shadow-[0_10px_30px_-16px_rgba(90,120,0,0.8)] ${className}`}
    >
      <div className="overflow-hidden" style={{ height: ROW }} aria-live="polite">
        <div
          className="flex flex-col"
          style={{
            transform: `translateY(-${i * ROW}px)`,
            transition: animate && !reduce.current ? "transform 620ms cubic-bezier(0.22,0.61,0.36,1)" : "none",
          }}
        >
          {items.map((m, k) => (
            <div
              key={`${m.value}-${k}`}
              className="flex shrink-0 items-center justify-between gap-3"
              style={{ height: ROW }}
            >
              <div className="flex min-w-0 flex-col justify-center">
                <span className="truncate text-[11px] leading-none text-[#3a4d00]">{m.label}</span>
                <span className="truncate text-[13px] leading-tight text-[#19191a]">{m.caption}</span>
              </div>
              <p className="m-0 whitespace-nowrap text-[30px] font-medium leading-none text-[#19191a]">
                {m.value}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

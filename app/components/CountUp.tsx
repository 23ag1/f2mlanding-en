"use client";

import { useEffect, useRef, useState } from "react";

/** Счётчик цифры результата.
 *
 *  Единственное движение на странице кроме маркера: значение один раз
 *  докручивается от нуля, когда цифра въезжает в кадр. Разметка сразу
 *  содержит конечное значение — без JS и при prefers-reduced-motion оно
 *  просто стоит. Кегль табличный, поэтому ширина не меняется и сдвига
 *  раскладки нет.
 *
 *  Строка вида «+10,6%» разбирается на префикс, число и суффикс: анимируется
 *  только число, знаки остаются на месте. */
const PARSE = /^([^\d-]*)(-?\d+(?:[.,]\d+)?)(.*)$/;

export function CountUp({ value, duration = 900 }: { value: string; duration?: number }) {
  const m = PARSE.exec(value);
  const [shown, setShown] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  useEffect(() => {
    if (!m || done.current) return;
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const [, prefix, num, suffix] = m;
    const decimals = /[.,]/.test(num) ? num.split(/[.,]/)[1].length : 0;
    const sep = num.includes(",") ? "," : ".";
    const target = Number(num.replace(",", "."));

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting) || done.current) return;
        done.current = true;
        io.disconnect();
        const t0 = performance.now();
        const step = (t: number) => {
          const p = Math.min(1, (t - t0) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          const v = (target * eased).toFixed(decimals).replace(".", sep);
          setShown(`${prefix}${v}${suffix}`);
          if (p < 1) requestAnimationFrame(step);
        };
        setShown(`${prefix}${(0).toFixed(decimals).replace(".", sep)}${suffix}`);
        requestAnimationFrame(step);
      },
      { threshold: 0.4 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [m, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {shown}
    </span>
  );
}

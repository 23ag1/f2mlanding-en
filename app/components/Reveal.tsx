"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef } from "react";

/** Одноразовое появление при попадании в кадр — без мигания на статике.
 *
 *  Порядок обратный привычному. Разметка отдаёт КОНЕЧНОЕ состояние: без JS и
 *  при `prefers-reduced-motion` содержимое просто стоит на месте, и ничего
 *  доводить не надо. Исходное состояние («спрятано») ставит крошечный
 *  встроенный скрипт сразу за элементом — он выполняется во время разбора
 *  документа, до первой отрисовки, поэтому открытого кадра никто не видит.
 *  Если поставить это же в `useEffect`, статика успеет отрисоваться, и на
 *  гидратации блок схлопнется обратно — то самое мигание.
 *
 *  Скрипт находит элемент через `document.currentScript.previousElementSibling`
 *  и не требует идентификатора: пары «блок + скрипт» на странице может быть
 *  сколько угодно. React атрибут `data-reveal` не рендерит и на гидратации его
 *  не трогает — расхождения разметки нет.
 *
 *  Дальше всё в CSS: состояние `[data-reveal="wait"]` описывает старт и гасит
 *  переход, снятие атрибута запускает анимацию. Наблюдатель отключается после
 *  первого срабатывания — движение проигрывается один раз, а не на каждом
 *  проходе мимо. */
const ARM =
  "(function(){try{var s=document.currentScript,n=s&&s.previousElementSibling;" +
  "if(n&&!matchMedia('(prefers-reduced-motion: reduce)').matches)" +
  "n.setAttribute('data-reveal','wait')}catch(e){}})()";

export function Reveal({
  className = "",
  style,
  /** Доля площади блока в кадре, после которой движение стартует. */
  threshold = 0.35,
  role,
  label,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  threshold?: number;
  role?: "img";
  label?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    /* Атрибута нет — значит скрипт не отработал или движение выключено
       системной настройкой. Блок уже в конечном состоянии, делать нечего. */
    if (!node || node.dataset.reveal !== "wait") return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        delete node.dataset.reveal;
      },
      { threshold },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <>
      <div ref={ref} className={className} style={style} role={role} aria-label={label}>
        {children}
      </div>
      <script dangerouslySetInnerHTML={{ __html: ARM }} />
    </>
  );
}

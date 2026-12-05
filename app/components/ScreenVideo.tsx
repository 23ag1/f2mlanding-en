"use client";

import { useEffect, useRef, useState } from "react";
import { FRAMES } from "../products";

/** Живые цифры в экране ноутбука.
 *
 *  Кадр продукта — уже собранный композит: рамка и снимок панели в одном
 *  webp. Видео дашборда снято ровно по окну экрана этой рамки (3456×2234),
 *  поэтому кладётся поверх композита по долям канвы из манифеста и
 *  совпадает с ним край в край.
 *
 *  Цикла нет намеренно. Ролик — это разовый добег цифр до финальных
 *  значений, и на втором витке он читается как сброс показателей в ноль:
 *  дорогая панель превращается в мигающий баннер. Поэтому проигрывание
 *  одно: попало в кадр — досчитало — замерло на последнем кадре. Ушло из
 *  кадра и вернулось — ничего не перезапускается, наблюдатель отключён
 *  после первого срабатывания.
 *
 *  Постер и последний кадр — одни и те же финальные числа (проверено
 *  покадрово, средняя разница 1,03 из 255 у CDP и 0,79 у аудиторий), а тот
 *  же кадр лежит и в статичном композите под видео. Поэтому ни до старта,
 *  ни после остановки стыка не видно, и нулей на экране не бывает никогда.
 *
 *  Атрибута `autoplay` нет: видео стартует, только когда попало в кадр. При
 *  `prefers-reduced-motion` не стартует вовсе — остаётся постер, то есть тот
 *  же статичный снимок с финальными числами.
 *
 *  Декоративное целиком: под ним лежит тот же экран с тем же содержанием, и
 *  озвучивать его второй раз читалке незачем. */
const MB = FRAMES.mb;
const pct = (n: number) => `${Number((n * 100).toFixed(4))}%`;

/** Скругление экрана. 60 единиц канвы считаются от ширины самого окна, а не
 *  от ширины кадра, поэтому мера — `cqw` контейнера-окна: 1cqw = 1 % его
 *  ширины, и радиус держится верным на любом размере кадра. */
const RADIUS = `${Number(((MB.screen.radius / MB.screen.w) * 100).toFixed(4))}cqw`;

const WIDE = "(min-width: 768px)";

export function ScreenVideo({
  webm,
  mp4,
  poster,
}: {
  webm: string;
  mp4: string;
  poster: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  /* Ниже 768 px кадр другой — не корпус целиком, а крупный кусок панели, —
     и накладывать видео по долям рамки некуда. Спрятать классом мало:
     медиаэлемент качает метаданные и в `display: none`, поэтому на узком
     экране его просто нет в разметке. Сервер отдаёт то же самое: видео
     ложится поверх готового композита, ничего не двигая, так что появление
     после гидратации не видно. */
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(WIDE);
    const sync = () => setWide(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        void node.play().catch(() => {});
      },
      { threshold: 0.3 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [wide]);

  if (!wide) return null;

  return (
    <span
      aria-hidden="true"
      className="absolute block [container-type:inline-size]"
      style={{
        left: pct(MB.screenPct.x / 100),
        top: pct(MB.screenPct.y / 100),
        width: pct(MB.screenPct.w / 100),
        height: pct(MB.screenPct.h / 100),
      }}
    >
      <video
        ref={ref}
        muted
        playsInline
        /* `none`, а не `metadata`: при `metadata` браузер качает начало
           файла, а на `play()` открывает новый запрос и первый обрывает —
           приёмка засчитывает это как упавший запрос. Постер не зависит от
           preload и показывается сразу. */
        preload="none"
        poster={poster}
        tabIndex={-1}
        className="block h-full w-full object-cover"
        style={{ borderRadius: RADIUS }}
      >
        <source src={webm} type="video/webm" />
        <source src={mp4} type="video/mp4" />
      </video>
    </span>
  );
}

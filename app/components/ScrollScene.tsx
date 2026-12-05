"use client";

import { useEffect, useRef, useState } from "react";

/** 3D-сцена, которую собирает прокрутка.
 *
 *  Ролик не играет сам и не зациклен. Кадр выбирается положением блока во
 *  вьюпорте: крутишь — сцена идёт, остановился — стоит. Это не карусель и
 *  не автоплей, движение целиком в руках того, кто смотрит.
 *
 *  Перемотка идёт по `currentTime` не чаще 30 Гц и со сглаживанием: без
 *  него на каждый пиксель колеса приходится свой seek и картинка дёргается.
 *
 *  Источник выбирается вручную, а не порядком `<source>`: Safari умеет VP9,
 *  но не умеет в нём альфу и плохо по нему перематывается, поэтому ему
 *  отдаётся MP4 на бумажном фоне — он совпадает с фоном страницы.
 *
 *  Ниже 768 px и при `prefers-reduced-motion` видео не подключается вовсе:
 *  в разметке остаётся статичный кадр той же сцены, медиаэлемента в DOM
 *  нет — значит ничего и не качается.
 *
 *  Место под кадр занято пропорцией обёртки, поэтому подмена картинки на
 *  видео после гидратации раскладку не двигает: CLS ноль по построению. */
export type Scene = {
  /** Статичный кадр (финал сцены) — телефон и «меньше движения». */
  src: string;
  /** Кадр, который стоит под видео до перемотки, — начало сцены. */
  poster: string;
  webm: string;
  mp4: string;
  width: number;
  height: number;
  seconds: number;
  frames: number;
  alt: string;
};

const WIDE = "(min-width: 768px)";
const CALM = "(prefers-reduced-motion: reduce)";

export function ScrollScene({
  scene,
  className = "",
  /** Доля высоты окна, за которую сцена проходит целиком. */
  span = 0.75,
  /** Прогресс, с которого блок помечается как «экран загорелся». */
  litAt,
  priority = false,
  children,
}: {
  scene: Scene;
  className?: string;
  span?: number;
  litAt?: number;
  priority?: boolean;
  /** Накладки поверх кадра — плашка результата и прочее. */
  children?: React.ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [live, setLive] = useState(false);
  /* Ролика может не быть на месте — тогда сцена возвращается к статичному
     кадру, а не оставляет на странице пустой прямоугольник. Именно так блок
     с тремя устройствами и пропал: видеофайлы к нему не доехали, а разметка
     всё равно просила <video>. */
  const [broken, setBroken] = useState(false);

  useEffect(() => {
    const wide = window.matchMedia(WIDE);
    const calm = window.matchMedia(CALM);
    const sync = () => setLive(wide.matches && !calm.matches);
    sync();
    wide.addEventListener("change", sync);
    calm.addEventListener("change", sync);
    return () => {
      wide.removeEventListener("change", sync);
      calm.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    const box = wrap.current;
    if (!box) return;
    /* Без видео сцена уже в финале: подпись результата должна стоять. */
    if (!live || broken) {
      box.dataset.lit = "1";
      return;
    }
    const node = video.current;
    if (!node) return;

    const ua = navigator.userAgent;
    const safari = /safari/i.test(ua) && !/chrome|chromium|crios|android|fxios/i.test(ua);
    node.src = safari ? scene.mp4 : scene.webm;

    let raf = 0;
    let last = 0;
    let shown = 0;
    const half = scene.seconds / scene.frames / 2;
    const step = (now: number) => {
      raf = requestAnimationFrame(step);
      if (now - last < 33) return; // не чаще 30 Гц
      last = now;
      const r = box.getBoundingClientRect();
      const reach = Math.max(1, window.innerHeight * span);
      const p = Math.max(0, Math.min(1, -r.top / reach));
      const want = p * scene.seconds;
      shown += (want - shown) * 0.35; // сглаживание, иначе рывок на каждый щелчок
      if (Math.abs(want - shown) < half / 4) shown = want;
      if (node.readyState >= 1 && Math.abs(node.currentTime - shown) > half) {
        node.currentTime = shown;
      }
      if (litAt !== undefined) box.dataset.lit = p >= litAt ? "1" : "0";
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [live, broken, scene, span, litAt]);

  return (
    <div
      ref={wrap}
      data-lit={litAt === undefined ? "1" : "0"}
      className={`group relative ${className}`}
      style={{ aspectRatio: `${scene.width} / ${scene.height}` }}
    >
      {live && !broken ? (
        <video
          ref={video}
          muted
          playsInline
          preload="auto"
          poster={scene.poster}
          width={scene.width}
          height={scene.height}
          tabIndex={-1}
          role="img"
          aria-label={scene.alt}
          onError={() => setBroken(true)}
          className="block h-auto w-full"
        />
      ) : (
        <img
          src={scene.src}
          srcSet={`${scene.src} 1x, ${scene.src.replace(".webp", "@2x.webp")} 2x`}
          width={scene.width}
          height={scene.height}
          alt={scene.alt}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="block h-auto w-full"
        />
      )}
      {children}
    </div>
  );
}

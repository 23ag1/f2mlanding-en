"use client";

import { useEffect, useRef } from "react";
import { FRAMES } from "../products";

/** Живое демо продукта в корпусе устройства.
 *
 *  Корпус — плоский фронтальный рендер Apple (Product Bezels), окно экрана в
 *  нём прозрачное. Под окном лежит запись настоящего экрана продукта:
 *  кабинет M1, панель M2, приложение официанта. Записи сняты ровно под окно
 *  (ноутбук — 1280×800 CSS под строкой меню macOS, телефон — 402×812 CSS под
 *  строкой статуса iPhone 16 Pro), поэтому кладутся без полей и обрезки.
 *
 *  Видео играет по кругу, пока устройство в кадре, и встаёт на паузу, когда
 *  уходит: четыре ролика на странице не крутятся одновременно и не тратят
 *  батарею вне экрана. Без `autoplay` и с `preload="none"`: до попадания в
 *  кадр качается только постер — первый кадр той же записи. При
 *  `prefers-reduced-motion` ролик не стартует, остаётся постер. */
export type DemoKey = keyof typeof DEMOS;

/** Версия записей: меняется при каждой пересъёмке (scripts/demo). Ролик и постер
 *  кэшируются на сутки; без версии после выкладки браузер мог взять старый постер
 *  к новому ролику — и на старте был бы скачок, а старые цифры жили бы ещё день. */
const V = "?v=2";

const DEMOS = {
  m1: { device: "mb", src: `/demo/m1.mp4${V}`, poster: `/demo/m1-poster.webp${V}` },
  "m2-analytics": { device: "mb", src: `/demo/m2-analytics.mp4${V}`, poster: `/demo/m2-analytics-poster.webp${V}` },
  "m2-cvp": { device: "mb", src: `/demo/m2-cvp.mp4${V}`, poster: `/demo/m2-cvp-poster.webp${V}` },
  "m2-ideal": { device: "mb", src: `/demo/m2-ideal.mp4${V}`, poster: `/demo/m2-ideal-poster.webp${V}` },
  waiter: { device: "ip", src: `/demo/waiter.mp4${V}`, poster: `/demo/waiter-poster.webp${V}` },
} as const;

/** Корпуса уменьшены под страницу: окно экрана в них прозрачное, поэтому
 *  webp весит десятки килобайт вместо мегабайта исходного png. */
const BODY = { mb: "/demo/mb-body.webp", ip: "/demo/ip-body.webp" } as const;

/** Точная форма окна экрана из того же набора Apple: углы у неё не дуги
 *  окружности, и круглое скругление оставляло щели между экраном и корпусом.
 *  Маска уменьшена вдвое и переложена в альфа-канал.
 *
 *  Экран выходит под рамку на BLEED единиц канвы с каждой стороны, а маска
 *  расширена на столько же: край контента лежит под корпусом, и сглаживание
 *  по кромке выреза не просвечивает фон страницы. */
const BLEED = 8;
const MASK = { mb: "/demo/mb-mask.webp", ip: "/demo/ip-mask.webp" } as const;

const pct = (n: number) => `${Number(n.toFixed(4))}%`;

/** Полоса над записью, без системных надписей и значков. У ноутбука —
 *  чёрная, как в полноэкранном режиме macOS: закрывает зону выреза (37 из
 *  1117 пунктов, окно под ней ровно 16:10, как запись 1280×800). У телефона —
 *  цвета приложения, белая: остров стоит на ней, как на настоящем iPhone;
 *  чёрная полоса читалась выключенным экраном (62 из 874 пунктов). */
const MENU = (37 / 1117) * 100;
const STATUS = (62 / 874) * 100;

function TopBar({ height, light }: { height: number; light: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute inset-x-0 top-0 block ${light ? "bg-white" : "bg-black"}`}
      style={{ height: pct(height) }}
    />
  );
}

/** Играет, пока ролик в кадре; вне кадра — пауза. При «меньше движения» не
 *  стартует: остаётся постер. */
function usePlayInView(ref: React.RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) void node.play().catch(() => {});
        else node.pause();
      },
      { threshold: 0.35 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, [ref]);
}

export function DemoDevice({
  demo,
  label,
  className = "",
}: {
  demo: DemoKey;
  /** Что показывает ролик — для тех, кто его не видит. */
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const item = DEMOS[demo];
  const frame = FRAMES[item.device];
  const [cw, ch] = frame.canvas;
  const sc = frame.screen;
  /* Окно экрана вместе с запасом под рамку — в долях канвы корпуса. */
  const box = {
    left: pct(((sc.x - BLEED) / cw) * 100),
    top: pct(((sc.y - BLEED) / ch) * 100),
    width: pct(((sc.w + 2 * BLEED) / cw) * 100),
    height: pct(((sc.h + 2 * BLEED) / ch) * 100),
  };
  const oh = sc.h + 2 * BLEED;
  const phone = item.device === "ip";
  /* Над записью — строка статуса телефона или строка меню ноутбука. Высота
     строки задана в долях окна; сверху к ней добавлен запас под рамку. */
  const bar = ((BLEED + ((phone ? STATUS : MENU) / 100) * sc.h) / oh) * 100;
  const mask = `url(${MASK[item.device]}) center / 100% 100% no-repeat`;

  usePlayInView(ref);

  return (
    <figure
      role="img"
      aria-label={label}
      className={`relative m-0 w-full ${className}`}
      style={{ aspectRatio: `${cw} / ${ch}` }}
    >
      <span
        className="absolute block overflow-hidden bg-white [container-type:inline-size]"
        style={{ ...box, mask, WebkitMask: mask }}
      >
        <TopBar height={bar} light={phone} />
        <video
          ref={ref}
          muted
          loop
          playsInline
          /* `none`: до попадания в кадр не качаем ничего, кроме постера. */
          preload="none"
          poster={item.poster}
          tabIndex={-1}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 block w-full object-cover object-top"
          style={{ top: pct(bar), height: pct(100 - bar) }}
        >
          <source src={item.src} type="video/mp4" />
        </video>
      </span>
      <img
        src={BODY[item.device]}
        alt=""
        aria-hidden="true"
        decoding="async"
        loading="lazy"
        width={cw}
        height={ch}
        className="pointer-events-none absolute inset-0 block h-full w-full select-none"
      />
    </figure>
  );
}

/** Тот же экран продукта без корпуса — скруглённым кадром, как продукт на
 *  первом экране референса Ridgeline. Только записи ноутбука: 16:10. */
export function DemoFrame({
  demo,
  label,
  className = "",
}: {
  demo: Exclude<DemoKey, "waiter">;
  label: string;
  className?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const item = DEMOS[demo];
  usePlayInView(ref);
  return (
    <figure
      role="img"
      aria-label={label}
      className={`relative m-0 aspect-[16/10] w-full overflow-hidden rounded-3xl bg-paper-sunk ${className}`}
    >
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={item.poster}
        tabIndex={-1}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full object-cover"
      >
        <source src={item.src} type="video/mp4" />
      </video>
    </figure>
  );
}

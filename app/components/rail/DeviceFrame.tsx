"use client";

import { useLayoutEffect, useRef } from "react";

import rail from "./rail.json";
import { screenTransform, type Quad } from "./homography";

const [CANVAS_W, CANVAS_H] = rail.canvas;

export type RailDevice = keyof typeof rail.devices;
export type RailScreen = keyof typeof rail.screens;

type Shot = {
  src: string;
  width: number;
  height: number;
  /** Скругление углов экрана в пикселях снимка. */
  radius: number;
  /** Вырез острова — только у телефона. */
  island?: { x: number; y: number; w: number; h: number };
};

/** Матрица накладки считается один раз на модуль.
 *
 *  Она не зависит от размера на странице: снимок ложится в углы экрана в
 *  координатах самого кадра рендера, а разница между кадром и его размером на
 *  странице отрабатывается одним scale на обёртке. Иначе гомографию пришлось
 *  бы пересчитывать на каждый ресайз, а на первом кадре страницы снимок
 *  успевал мелькнуть в натуральную величину. */
const MATRIX = new Map<string, string>();
function matrixFor(device: RailDevice, screen: RailScreen): string {
  const key = `${device}:${screen}`;
  const hit = MATRIX.get(key);
  if (hit) return hit;
  const shot = rail.screens[screen] as Shot;
  const made = screenTransform(
    rail.devices[device].corners as Quad, 1, shot.width, shot.height);
  MATRIX.set(key, made);
  return made;
}

/** Устройство с интерфейсом на экране.
 *
 *  Корпус — 3D-рендер, у которого экран залит чёрным; снимок приложения
 *  кладётся поверх по четырём углам. Поэтому содержимое экрана меняется без
 *  перерендера сцены, и один и тот же корпус обслуживает разные модули.
 *
 *  Снимок обрезан по форме экрана, а не по своему прямоугольнику: у углов своё
 *  скругление, у телефона сверху ещё и остров. Прямоугольный снимок срезал
 *  корпусу углы и заклеивал остров — ровно то, по чему видно наклеенный
 *  мокап. Размеры выреза посчитаны из метрик рамок Apple при сборке ассетов. */
export function DeviceFrame({
  device,
  screen,
  alt,
  className = "",
  tight = false,
  priority = false,
}: {
  device: RailDevice;
  screen: RailScreen;
  /** Что на экране — для тех, кто картинку не видит. */
  alt: string;
  className?: string;
  /** Кадр по габаритам самого устройства, а не по общей рамке сцены. */
  tight?: boolean;
  priority?: boolean;
}) {
  const box = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  const body = rail.devices[device];
  const shot = rail.screens[screen] as Shot;
  const [vx, vy, vw, vh] = tight ? body.tight : [0, 0, CANVAS_W, CANVAS_H];

  useLayoutEffect(() => {
    const fit = () => {
      const el = box.current;
      const layer = scene.current;
      if (!el || !layer) return;
      const w = el.getBoundingClientRect().width;
      // Ширина ноль — блок спрятан на этой ширине экрана, считать нечего.
      layer.style.transform = w
        ? `scale(${w / vw}) translate(${-vx}px, ${-vy}px)`
        : "scale(0)";
    };
    fit();
    const watch = new ResizeObserver(fit);
    if (box.current) watch.observe(box.current);
    return () => watch.disconnect();
  }, [vx, vy, vw]);

  return (
    <div
      ref={box}
      className={`relative w-full overflow-hidden ${className}`}
      style={{ aspectRatio: `${vw} / ${vh}` }}
    >
      {/* Сцена живёт в координатах кадра рендера и целиком ужимается до
          размера на странице: внутри неё все величины постоянны. */}
      <div
        ref={scene}
        className="absolute left-0 top-0 origin-top-left"
        style={{ width: CANVAS_W, height: CANVAS_H, transform: "scale(0)" }}
      >
        <img
          src={body.src}
          width={CANVAS_W}
          height={CANVAS_H}
          alt={alt}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          className="absolute left-0 top-0 block"
          style={{ width: CANVAS_W, height: CANVAS_H, maxWidth: "none" }}
        />
        <div
          aria-hidden
          className="absolute left-0 top-0 origin-top-left"
          style={{
            width: shot.width,
            height: shot.height,
            transform: matrixFor(device, screen),
          }}
        >
          <img
            src={shot.src}
            width={shot.width}
            height={shot.height}
            alt=""
            decoding="async"
            className="block"
            style={{ maxWidth: "none", borderRadius: shot.radius }}
          />
          {shot.island && (
            /* Остров возвращается поверх снимка: на живом телефоне он и есть
               чёрный, а в рендере он смоделирован — снимок его просто закрыл. */
            <span
              className="absolute bg-black"
              style={{
                left: shot.island.x,
                top: shot.island.y,
                width: shot.island.w,
                height: shot.island.h,
                borderRadius: shot.island.h / 2,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export { CANVAS_W, CANVAS_H };

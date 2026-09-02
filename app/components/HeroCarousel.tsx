"use client";

import { type Lang } from "../i18n";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

/** Карусель карточек «17%» в hero.
 *
 *  Позиции слотов взяты из макета (Figma «2 page lend f2m» → hero2): три
 *  карточки слева — 303 / 405.7 / 592.3, центральная зелёная на 825, и
 *  зеркальные им 1163.7 / 1397.7 / 1584.3. Карточки не летают по кольцу, а
 *  переезжают между этими слотами, поэтому в покое раскладка совпадает с
 *  макетом пиксель в пиксель.
 *
 *  Крайние слоты (0 и 8) — буферные, за пределами кадра и полностью
 *  прозрачные: в них происходит «перескок» карточки с одного края на другой,
 *  так что скачка не видно. Вращение только от пользователя.
 */

type Slot = { x: number; y: number; w: number; h: number; opacity: number; rot: number; blur: number };

const SLOTS: Slot[] = [
  { x: 170, y: 920, w: 24, h: 170, opacity: 0, rot: 58, blur: 6 }, // буфер слева
  { x: 303, y: 884, w: 32.7, h: 180.7, opacity: 0.55, rot: 48, blur: 3 },
  { x: 405.7, y: 835, w: 116.6, h: 213.5, opacity: 0.62, rot: 34, blur: 1.5 },
  { x: 592.3, y: 806, w: 164, h: 203, opacity: 0.68, rot: 18, blur: 0.5 },
  { x: 823.5, y: 795.3, w: 273, h: 206.7, opacity: 1, rot: 0, blur: 0 }, // центр (823.5+136.5=960)
  { x: 1163.7, y: 806, w: 164, h: 203, opacity: 0.68, rot: -18, blur: 0.5 },
  { x: 1397.7, y: 835, w: 116.6, h: 213.5, opacity: 0.62, rot: -34, blur: 1.5 },
  { x: 1584.3, y: 884, w: 32.7, h: 180.7, opacity: 0.55, rot: -48, blur: 3 },
  { x: 1726, y: 920, w: 24, h: 170, opacity: 0, rot: -58, blur: 6 }, // буфер справа
];

const CENTER = 4;
const COUNT = SLOTS.length;
const DRAG_THRESHOLD = 70;

const PERCENT_GRADIENT = "linear-gradient(243deg in oklab, #ffffff 30%, #eaf7c0 72%, #def394 118%)";

/** Метрики внедрений без названий заведений — по типу бизнеса.
 *  Кегль зависит от длины значения: «+10,6%» тем же размером, что и «+5%»,
 *  вылезал бы за правый край карточки (ширина под цифру — 251px). */
const METRICS_BY_LANG = {
  ru: [
    { label: "Допродажи в сети кофеен", value: "+5%" },
    { label: "Средний чек в ресторане", value: "+10,6%" },
    { label: "Конверсия в сервисе еды", value: "+10%" },
    { label: "GTV готовой еды в ритейле", value: "+2%" },
  ],
  en: [
    { label: "Upsells at a coffee chain", value: "+5%" },
    { label: "Average check at a restaurant", value: "+10.6%" },
    { label: "Conversion in a food service", value: "+10%" },
    { label: "Ready-meal GTV in retail", value: "+2%" },
  ],
} as const;

const valueSize = (v: string) => (v.length <= 3 ? 74 : v.length === 4 ? 62 : 52);

export function HeroCarousel({ lang = "ru" }: { lang?: Lang }) {
  const METRICS = METRICS_BY_LANG[lang];
  const [index, setIndex] = useState(0);
  const drag = useRef<{ x: number; handled: boolean } | null>(null);
  const suppressClick = useRef(false);

  const go = useCallback((delta: number) => setIndex((i) => i + delta), []);

  // Пауза после ручного взаимодействия: если гость сам листает или ведёт
  // курсор по карусели, автопрокрутка не мешает и возвращается позже.
  const [paused, setPaused] = useState(false);
  const resume = useRef<number | undefined>(undefined);
  const holdAuto = useCallback(() => {
    setPaused(true);
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => setPaused(false), 9000);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), 4200);
    return () => window.clearInterval(id);
  }, [paused]);

  const onPointerDown = (e: React.PointerEvent) => {
    drag.current = { x: e.clientX, handled: false };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d || d.handled) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) >= DRAG_THRESHOLD) {
      go(dx < 0 ? 1 : -1);
      d.handled = true;
      suppressClick.current = true;
    }
  };

  const endDrag = () => {
    drag.current = null;
  };

  return (
    <div
      className="absolute inset-0 touch-pan-y select-none [perspective:1600px] [perspective-origin:50%_60%]"
      role="group"
      aria-roledescription="карусель"
      aria-label="Показатели роста"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") {
          holdAuto();
          go(-1);
        }
        if (e.key === "ArrowRight") {
          holdAuto();
          go(1);
        }
      }}
      onPointerDown={(e) => {
        holdAuto();
        onPointerDown(e);
      }}
      onMouseEnter={holdAuto}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      onPointerLeave={endDrag}
      onDragStart={(e) => e.preventDefault()}
    >
      {Array.from({ length: COUNT }, (_, i) => {
        const slotIndex = (((i - index) % COUNT) + COUNT) % COUNT;
        const s = SLOTS[slotIndex];
        const isCenter = slotIndex === CENTER;
        // перескок между буферными слотами не анимируем — иначе карточка
        // прочертит весь экран
        const jumping = slotIndex === 0 || slotIndex === COUNT - 1;
        const metric = METRICS[i % METRICS.length];
        return (
          <div
            key={i}
            onClick={() => {
              if (suppressClick.current) {
                suppressClick.current = false;
                return;
              }
              if (!isCenter && s.opacity > 0) {
                holdAuto();
                go(slotIndex - CENTER);
              }
            }}
            className={`absolute rounded-[27px] ${
              isCenter
                ? "bg-[rgba(199,255,0,0.82)] shadow-[0_18px_40px_-10px_rgba(80,90,20,0.35)]"
                : "cursor-pointer border border-white/45 bg-white/20 backdrop-blur-[3px]"
            }`}
            style={{
              left: s.x,
              top: s.y,
              width: s.w,
              height: s.h,
              opacity: s.opacity,
              // разворот по кольцу и лёгкое размытие дальних планов:
              // карточки не просто едут вбок, а уходят вглубь сцены
              transform: `rotateY(${s.rot}deg)`,
              transformOrigin: "50% 50%",
              filter: s.blur ? `blur(${s.blur}px)` : undefined,
              // буферные слоты полностью прозрачны, но перехватывали клик:
              // по краям экрана были две невидимые кнопки 24x170
              pointerEvents: s.opacity === 0 ? "none" : undefined,
              transition: jumping
                ? "none"
                : "left 620ms cubic-bezier(0.22,0.61,0.36,1), top 620ms cubic-bezier(0.22,0.61,0.36,1), width 620ms cubic-bezier(0.22,0.61,0.36,1), height 620ms cubic-bezier(0.22,0.61,0.36,1), transform 620ms cubic-bezier(0.22,0.61,0.36,1), filter 620ms linear, opacity 520ms ease-out",
            }}
          >
            {/* Центральная (зелёная) карточка.
                Координаты внутри карточки 273x202 взяты из макета:
                маркер 14.4 на (22,11), подпись на (43,9), блок с фото
                262.5x161.7 на (5.2,35.3), кружок «+» 49 на (213,42),
                «Рост выручки» на (22,97), «17%» — крупная белая цифра. */}
            <div
              className="absolute inset-0 overflow-hidden rounded-[27px] transition-opacity duration-300"
              style={{ opacity: isCenter ? 1 : 0 }}
              aria-hidden={!isCenter}
            >
              <span className="absolute left-[22px] top-[11px] h-[14.4px] w-[14.4px] rounded-[4px] bg-[#19191a]/25" />
              {/* на лаймовой плашке белая надпись давала контраст 1.18:1 —
                  подпись тёмная, как весь текст на светлых поверхностях */}
              <span className="absolute left-[43px] top-[9px] whitespace-nowrap text-[13px] leading-[19px] text-[#19191a]">
                {lang === "en" ? "Recommendation engine" : "Рекомендательная система"}
              </span>

              {/* «Окно» в карточке: в макете сюда положен тот же снимок hero
                  со смещением, то есть сквозь карточку виден фон под ней.
                  Сдвиг считается от позиции карточки, поэтому эффект
                  сохраняется и после перелистывания. */}
              <div className="absolute left-[5.2px] top-[35.3px] h-[166.1px] w-[262.5px] overflow-hidden rounded-[22px]">
                <Image
                  src="/assets/hero/hero-bg.webp"
                  alt=""
                  width={1942}
                  height={1241}
                  draggable={false}
                  className="max-w-none object-cover"
                  style={{
                    position: "absolute",
                    left: -(s.x + 5.2 + 21),
                    top: -(s.y + 35.3 - 24),
                    width: 1942,
                    height: 1241,
                  }}
                />
                {/* зелёная плёнка поверх окна — как в макете */}
                <span className="absolute inset-0 bg-[rgba(120,150,10,0.42)]" />
                <span className="absolute right-[6px] top-[6px] flex h-[49px] w-[49px] items-center justify-center rounded-full border border-white/60 text-[26px] leading-none text-white">
                  +
                </span>
              </div>

              <p className="absolute left-[22px] top-[95px] m-0 whitespace-nowrap text-[13px] leading-[19px] text-white">
                {metric.label}
              </p>
              <p
                className="absolute left-[20px] top-[112px] m-0 whitespace-nowrap bg-clip-text font-medium text-transparent"
                style={{
                  backgroundImage: PERCENT_GRADIENT,
                  fontSize: valueSize(metric.value),
                  lineHeight: "84px",
                }}
              >
                {metric.value}
              </p>
            </div>

            {/* Боковая (стеклянная) карточка — текст только там, где помещается */}
            <div
              className="absolute inset-0 flex flex-col items-center justify-center gap-[2px] overflow-hidden transition-opacity duration-300"
              style={{ opacity: isCenter ? 0 : 1 }}
              aria-hidden={isCenter}
            >
              {s.w >= 100 && (
                <>
                  <p
                    className="m-0 whitespace-nowrap bg-clip-text font-medium text-transparent"
                    style={{
                      backgroundImage: PERCENT_GRADIENT,
                      // боковые карточки уже центральной: тот же кегль для
                      // длинных значений не помещается в 116px ширины
                      fontSize: metric.value.length <= 3 ? 46 : 34,
                      lineHeight: "50px",
                    }}
                  >
                    {metric.value}
                  </p>
                  {/* в карточках уже 150px подпись рвётся на две строки и
                      обрезается по высоте — там остаётся только значение */}
                  {s.w >= 150 && (
                    <p className="m-0 whitespace-nowrap px-2 text-[11px] leading-[15px] text-white/85">
                      {metric.label}
                    </p>
                  )}
                </>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}

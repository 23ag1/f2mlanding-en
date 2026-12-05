import { Reveal } from "./Reveal";
import { FRAMES } from "../products";

/** Ноутбук, у которого крышка открывается при въезде в кадр.
 *
 *  Никакого 3D-движка: корпус разрезан по линии шарнира на два настоящих
 *  рендера Apple (`mb-lid` и `mb-base`), крышка — обычный блок с
 *  `rotateX` вокруг нижней кромки в контейнере с перспективой. Сумма двух
 *  половин совпадает с целым корпусом до пикселя, поэтому в конце анимации
 *  кадр неотличим от статичного снимка, который стоял здесь раньше.
 *
 *  Снимок панели лежит ПОД крышкой, а не поверх: скругление углов экрана и
 *  вырез камеры нарисованы в самом рендере крышки и закрывают снимок своей
 *  альфой. Радиус подбирать не надо — у Apple угол не окружность, а
 *  суперэллипс, и любой `border-radius` в него не попадёт.
 *
 *  Изображения заданы фоном, а не тегом `img`, намеренно. На телефоне блок
 *  спрятан (`display: none` — там стоит крупный кадр куска панели, потому
 *  что экран ноутбука в 390 px не читается), а фоны внутри спрятанного
 *  поддерева браузер не скачивает вовсе. Три `img` скачались бы всё равно —
 *  60 КБ мимо кассы ровно на том устройстве, где это дороже всего. */

/** Половинки корпуса в webp вместо исходных PNG.
 *
 *  Кадр шире 900 px не бывает, поэтому обе половины ужаты до 1800 px (ровно
 *  2x) и пережаты: 368 + 664 КБ PNG превращаются в 7,8 + 10,3 КБ. Оригиналы
 *  остаются в `/screens/frames/` как источник. */
const LID_SRC = "/renders/mb-lid.webp";
const BASE_SRC = "/renders/mb-base.webp";

const MB = FRAMES.mb;
const [CANVAS_W, CANVAS_H] = MB.canvas;
const HINGE = MB.hingeY;

/** Доли берутся из манифеста рамки, а не подбираются на глаз. Крышка мерится
 *  от канвы, окно экрана — от крышки: внутри неё это её собственные 100 %. */
const pct = (n: number) => `${Number((n * 100).toFixed(4))}%`;
const LID_H = pct(HINGE / CANVAS_H);
const BASE_H = pct((CANVAS_H - HINGE) / CANVAS_H);
const SCREEN = {
  left: pct(MB.screen.x / CANVAS_W),
  top: pct(MB.screen.y / HINGE),
  width: pct(MB.screen.w / CANVAS_W),
  height: pct(MB.screen.h / HINGE),
};

export function LaptopOpen({
  screen,
  alt,
  className = "",
}: {
  /** Снимок содержимого экрана без рамки, кадр 3456×2234 рамки MacBook. */
  screen: string;
  /** Что на экране — для тех, кто картинку не видит. */
  alt: string;
  className?: string;
}) {
  return (
    <Reveal
      className={`lid-stage relative w-full ${className}`}
      /* Высота кадра задана пропорцией канвы, а не содержимым: до загрузки
         картинок место уже занято, и поворот крышки на неё не влияет —
         трансформация раскладку не двигает. CLS ноль по построению. */
      style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
      threshold={0.35}
      role="img"
      label={alt}
    >
      {/* Контактная тень под основанием: пока крышка сложена, устройство
          «прижато» — тень короткая и бледная, к концу открытия расходится. */}
      <span
        aria-hidden="true"
        className="lid-shadow absolute bottom-[0.4%] left-[12%] right-[12%] h-[2.4%] rounded-[50%] bg-ink/45 blur-[9px]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 block bg-contain bg-bottom bg-no-repeat"
        style={{ height: BASE_H, backgroundImage: `url(${BASE_SRC})`, backgroundSize: "100% 100%" }}
      />
      <span className="lid-rotor absolute inset-x-0 top-0 block" style={{ height: LID_H }}>
        {/* Один слой вместо двух. Раньше под снимком лежала отдельная тёмная
            заливка со своим скруглением: её углы не совпадали с окном в
            рендере крышки, и по краю выключенного экрана шла светлая кайма.
            Теперь тот же снимок гасится фильтром — форма окна всегда одна,
            и швов взяться неоткуда. */}
        <span
          aria-hidden="true"
          className="lid-screen absolute block"
          style={{ ...SCREEN, backgroundImage: `url(${screen})`, backgroundSize: "100% 100%" }}
        />
        <span
          aria-hidden="true"
          className="absolute inset-0 block"
          style={{ backgroundImage: `url(${LID_SRC})`, backgroundSize: "100% 100%" }}
        />
      </span>
    </Reveal>
  );
}

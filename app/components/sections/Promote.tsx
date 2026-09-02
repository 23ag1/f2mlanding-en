import Image from "next/image";

/** Отступ чипов от края экрана — та же сетка, что у контента секций
 *  (96/1920 = 5%), поэтому левый и правые края совпадают между собой. */
const BADGE_GUTTER = "clamp(1rem, 5%, 96px)";

const badges = (en: boolean) => [
  {
    icon: "/assets/promote/icon-bulb.svg",
    // неразрывный пробел держит «2» при слове, иначе цифра повисает одна
    text: en ? "Two registered software products" : "2 запатентованные программы ЭВМ",
    side: "left" as const,
    pos: { top: "46%" },
  },
  {
    icon: "/assets/promote/icon-star.svg",
    text: en ? "Personal data operator" : "Оператор ПДн",
    side: "right" as const,
    pos: { top: "6%" },
  },
  {
    icon: "/assets/promote/icon-gov.svg",
    // неразрывный дефис: иначе строка рвётся как «Реестр ИТ-» / «стартапов»
    text: en ? "Listed in the Moscow IT startup register" : "Входим в Реестр ИТ‑стартапов Москвы",
    side: "right" as const,
    pos: { bottom: "10%" },
  },
];

/** Лента «тарелок» со столовыми приборами (Figma «2.1 page lend f2m» →
 *  Logos carousel).
 *
 *  Все величины — доли ширины ленты (cqw), как в макете при 1920: тарелка
 *  172 (8.96%), шаг 196 (10.21%), приборы на 90 / 409.4 / 962.6 / 1253.6.
 *  За счёт этого лента ужимается пропорционально, а не остаётся набором
 *  абсолютных пикселей на узких экранах.
 */
import { type Lang } from "../../i18n";

const toCqw = (px: number) => `${((px / 1920) * 100).toFixed(3)}cqw`;

const PLATE_PX = 172;
const STEP_PX = 196;
const PLATES_IN_PATTERN = 8;

/** Приборы задаются НАТУРАЛЬНЫМИ пропорциями SVG и углом поворота.
 *  В макете у этих слоёв записан bbox уже повёрнутой фигуры (например
 *  61x134 у вилки при собственных 25x133) — если растянуть картинку по
 *  bbox, она сплющивается. Угол восстановлен из bbox по формуле
 *  W' = W·cosθ + H·sinθ, позиция задана по центру bbox. */
const CUTLERY = [
  { src: "/assets/cutlery/knife.svg", cx: 111.5, cy: 52.4, w: 12.12, h: 132.6, rotate: 13.5 },
  { src: "/assets/cutlery/fork.svg", cx: 440.1, cy: 125.2, w: 24.97, h: 132.67, rotate: -16.4 },
  { src: "/assets/cutlery/spoon.svg", cx: 987.6, cy: 128.8, w: 31.2, h: 132.59, rotate: 8.3 },
  { src: "/assets/cutlery/fork.svg", cx: 1287.3, cy: 32.5, w: 24.97, h: 132.67, rotate: 20.1 },
];

function Pattern() {
  return (
    <div
      className="relative shrink-0"
      style={{ width: toCqw(STEP_PX * PLATES_IN_PATTERN), height: toCqw(PLATE_PX) }}
    >
      {Array.from({ length: PLATES_IN_PATTERN }, (_, i) => (
        <span
          key={i}
          className="absolute top-0 rounded-full border border-plate-border bg-card"
          style={{
            left: toCqw(i * STEP_PX),
            width: toCqw(PLATE_PX),
            height: toCqw(PLATE_PX),
          }}
        />
      ))}
      {CUTLERY.map((c, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={c.src}
          alt=""
          className="absolute"
          style={{
            left: toCqw(c.cx - c.w / 2),
            top: toCqw(c.cy - c.h / 2),
            width: toCqw(c.w),
            height: toCqw(c.h),
            transform: `rotate(${c.rotate}deg)`,
          }}
        />
      ))}
    </div>
  );
}

function PlatesMarquee() {
  return (
    <div
      className="relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
      style={{ containerType: "inline-size", paddingBlock: toCqw(48) }}
    >
      <div className="flex w-max animate-marquee">
        <Pattern />
        <Pattern />
      </div>
    </div>
  );
}

function Badge({ icon, text, side, pos }: ReturnType<typeof badges>[number]) {
  return (
    <div
      // ширина по содержимому: у правых чипов к линии сетки прижимается сам
      // текст, а не пустой край фиксированного блока
      className={`absolute hidden w-[15.2cqw] max-w-[292px] items-start gap-[0.83cqw] xl:flex ${
        side === "right" ? "text-right" : ""
      }`}
      style={{ ...pos, [side]: BADGE_GUTTER }}
    >
      <span className="flex aspect-square w-[2.3cqw] min-w-[30px] shrink-0 items-center justify-center rounded-full border border-[#c9c9c9]">
        <Image src={icon} alt="" width={20} height={20} className="w-[45%] opacity-70" />
      </span>
      {/* balance выравнивает строки по длине вместо «хвоста» в одну-два слова */}
      <p className="text-[max(12px,1.04cqw)] leading-[1.15] text-ink-muted [text-wrap:balance]">{text}</p>
    </div>
  );
}

export function Promote({
  leadHref = "/for-business/#lead",
  audience = "business",
  lang = "ru",
}: {
  leadHref?: string;
  lang?: Lang;
  /** гостю незачем читать про продажи бизнеса — у него другая выгода */
  audience?: "guest" | "business";
}) {
  const guest = audience === "guest";
  const en = lang === "en";
  return (
    <section className="relative w-full bg-surface">
      <div className="relative container-shell pt-12 pb-8 lg:pt-20" style={{ containerType: "inline-size" }}>
        <div className="mx-auto flex w-full max-w-[1075px] flex-col items-start gap-5 text-left lg:w-[56cqw] lg:items-center lg:gap-10 lg:text-center">
          <h2 className="m-0 text-[30px] font-medium leading-[1.08] text-[#ff4f32] sm:text-[40px] lg:text-[max(40px,3.33cqw)] lg:font-normal lg:leading-[1.06]">
            {en
              ? "We grow sales with AI tools for working with guests"
              : guest
                ? "Находите своё блюдо быстрее, чем листаете меню"
                : "Повышаем продажи через ИИ-инструменты для работы с гостями"}
          </h2>
          <p className="max-w-[1002px] text-[17px] leading-[1.35] text-ink-secondary sm:text-[22px] lg:text-[max(18px,1.46cqw)] lg:leading-[1.2]">
            {en
              ? "The engine builds a personal ranking of dishes from the digital taste profile of the guest — in the app, at the waiter and in campaigns"
              : guest
                ? "Система запоминает ваши вкусы и поднимает подходящие блюда наверх — в приложении заведения и в подсказках официанта"
                : "Движок строит персональную выдачу блюд по цифровому вкусовому профилю гостя — в приложении, у официанта и в рассылках"}
          </p>
          <a href={leadHref} className="flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-accent-indigo px-6 text-[17px] font-medium text-white transition-colors hover:bg-[#1618b8]">
            {en ? "Try it" : guest ? "Узнать больше" : "Протестировать"}
          </a>
        </div>

        {badges(en).map((b) => (
          <Badge key={b.text} {...b} />
        ))}
      </div>

      {/* на узких экранах тарелки съёживались до неразличимых кружков —
          там лента не нужна */}
      <div className="mt-6 hidden md:block lg:mt-10">
        <PlatesMarquee />
      </div>
    </section>
  );
}

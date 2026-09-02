import Link from "next/link";
import Image from "next/image";
import { ScaledCanvas } from "../ScaledCanvas";
import { HeroCarousel } from "../HeroCarousel";
import { PageSwitcher } from "../PageSwitcher";
import { MetricFlip } from "../MetricFlip";
import { LangSwitch } from "../LangSwitch";
import { DICT, type Lang } from "../../i18n";
import { MobileHeader } from "../MobileHeader";

const HEADING_GRADIENT =
  "linear-gradient(88.4deg in oklab, #fefefe 12%, #ffd0c7 34%, #fefefe 52%, #ffd0c7 70%, #fefefe 90%)";

function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      className={`font-display font-medium text-white ${className}`}
      aria-label="food2mood"
    >
      food
      <span className="font-bold align-baseline text-[0.645em]">2</span>
      mood
    </span>
  );
}

type HeroProps = {
  /** Заголовок первого экрана построчно: на десктопе строки разделяются
   *  переносами по макету, на узком экране склеиваются в обычный текст. */
  title: string[];
  /** Пара кнопок под заголовком (на главной в макете их нет). */
  cta?: boolean;
  /** Активная страница для пилюль в шапке. */
  current?: string;
  /** Язык раздела: строки берутся из словаря. */
  lang?: Lang;
};

/* ----------------------------- DESKTOP ----------------------------- */

function HeroDesktop({ title, cta = false, current = "/", lang = "ru" }: HeroProps) {
  const d = DICT[lang];
  return (
    <ScaledCanvas
      width={1920}
      height={1268}
      className="mx-auto hidden max-w-[1920px] lg:block"
    >
      <div className="absolute inset-0 bg-white" />

      {/* Background photo — геометрия из макета: 1942x1241 на (-21, 24),
          то есть кадр шире холста и чуть выходит за левый край. Форму окна
          и вырез под кружок задаёт белый оверлей поверх. */}
      <div className="absolute left-[-21px] top-[24px] h-[1241px] w-[1942px] overflow-hidden">
        <Image
          src="/assets/hero/hero-bg.webp"
          alt="Две девушки в ресторане за столом"
          fill
          priority
          sizes="1920px"
          className="object-cover object-[50%_38%]"
        />
      </div>

      {/* Затемнение верхней части фото. Белые шапка и партнёрские подписи
          лежат на самом светлом участке кадра: попиксельно знак Сбера давал
          2.31:1, подпись — 2.44:1. Скрим поднимает их, не трогая цвета. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px]"
        style={{
          backgroundImage:
            "linear-gradient(in oklab, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.32) 45%, rgba(0,0,0,0) 100%)",
        }}
      />

      {/* Карточки «17%» — одно 3D-кольцо; зелёной становится та, что в центре */}
      <HeroCarousel lang={lang} />

      {/* White frame overlay (with bottom notch for the mascot) */}
      <img
        src="/assets/hero/subtract-overlay.svg"
        alt=""
        className="pointer-events-none absolute inset-0 h-[1268px] w-[1920px]"
      />

      {/* Шапка одним рядом: логотип, переключатель, действия — единая
          вертикаль на всех страницах (x=96, y=96; отступ до переключателя 50
          даёт его макетную позицию x=345) */}
      <div className="absolute left-[96px] top-[96px] flex w-[1728px] items-center gap-[50px]">
        <Logo className="text-[34px]" />
        <PageSwitcher lang={lang} current={current} />
        <LangSwitch lang={lang} path="/" className="border-white/30 text-white hover:bg-white/10" />
        <div className="ml-auto flex items-center gap-[24px]">
          <Link
            href={`/for-business/#lead`}
            className="flex min-h-[44px] items-center gap-[8px] text-[17px] text-white transition-opacity hover:opacity-80"
          >
            {d.hero.consult}
            <img src="/assets/hero/icon-messages.svg" alt="" className="h-[20px] w-[20px]" />
          </Link>
          <Link
            href={`/for-business/#lead`}
            className="flex h-11 items-center justify-center rounded-full bg-hero-pink px-5 text-[15px] leading-[20px] text-ink transition-colors hover:bg-[#ffd0c7]"
          >
            {d.hero.contact}
          </Link>
        </div>
      </div>

      {/* Sber badge */}
      <div className="absolute left-[96px] top-[270px] flex w-[263px] items-start gap-[16px]">
        <Image src="/assets/hero/logo-sber-solid.png" alt="СберБанк" width={77} height={41} className="mt-[2px]" />
        <p className="w-[170px] text-[17px] leading-[23px] text-white">
          {d.hero.partnerSber}
        </p>
      </div>

      {/* RBK badge */}
      {/* Ассет logo-rbk.png содержит не знак РБК, а белый клин — вырезанный
          кусок графики. Пока нет настоящего логотипа, блок несёт только
          подпись: битая картинка хуже её отсутствия. */}
      <div className="absolute left-[1580px] top-[344px] flex w-[244px] items-start gap-[16px]">
        <div className="w-[199px] text-white">
          <p className="text-[17px] leading-[23px]">{d.hero.partnerRbk}</p>
          <p className="mt-[6px] w-[199px] text-[11px] italic leading-[13px]">
            {d.hero.partnerQuote}
          </p>
        </div>
      </div>

      {/* Heading + CTA */}
      <div className="absolute left-1/2 top-[198px] flex w-[1240px] -translate-x-1/2 flex-col items-center gap-[28px]">
        <p
          className="m-0 bg-clip-text text-center text-[64px] font-normal leading-[68px] text-transparent"
          style={{ backgroundImage: HEADING_GRADIENT }}
        >
          {title.map((line, i) => (
            <span key={line}>
              {i > 0 && <br />}
              {line}
            </span>
          ))}
        </p>
        {cta && (
          <div className="flex items-center gap-[8px] rounded-full p-[4px]">
            <Link href={`/for-business/#lead`} className="flex h-[52px] items-center rounded-full bg-hero-pink px-6 text-[17px] text-ink transition-colors hover:bg-[#ffd0c7]">
              Связаться с нами
            </Link>
            <Link href="/for-business/" className="flex h-[52px] items-center rounded-full bg-accent-indigo px-6 text-[17px] text-white transition-colors hover:bg-[#1618b8]">
              Протестировать
            </Link>
          </div>
        )}
      </div>

      {/* Mascot bubble in the bottom notch.
          Размеры натуральные из Figma: круг 155, лого 111.8x54.
          Вырез — полукруг R=118 с центром (960.5, 1114); круг посажен
          концентрично ему, поэтому отступ по всей дуге одинаковый — 40.5px. */}
      <div className="absolute left-1/2 top-[1037px] flex h-[155px] w-[155px] -translate-x-1/2 items-center justify-center">
        <img src="/assets/hero/mascot-ring.svg" alt="" className="absolute inset-0 h-full w-full" />
        <img src="/assets/hero/mascot-ouo.svg" alt="Food2Mood" className="relative w-[112px]" />
      </div>
    </ScaledCanvas>
  );
}

/* ----------------------------- MOBILE ----------------------------- */

function HeroMobile({ title, cta = false, current = "/", lang = "ru" }: HeroProps) {
  const d = DICT[lang];
  return (
    <div className="lg:hidden">
      <MobileHeader lang={lang} path="/" current={current} />

      {/* Заголовок вынесен из фото: поверх снимка он ложился на светлые
          участки и лица, читался плохо и занимал четыре строки по центру. */}
      <div className="container-shell flex flex-col gap-5 pb-6 pt-2">
        <h1 className="m-0 text-[30px] font-medium leading-[1.08] text-ink sm:text-[38px]">
          {title.join(" ")}
        </h1>

        <div className="relative overflow-hidden rounded-[24px]">
          <div className="relative aspect-[4/5] w-full sm:aspect-[4/3]">
            <Image
              src="/assets/hero/hero-bg.webp"
              alt="Две девушки в ресторане"
              fill
              priority
              sizes="100vw"
              className="object-cover object-[50%_62%]"
            />
            {/* метрика — компактной плашкой в углу, а не поверх лиц;
                значений несколько, плашка их перелистывает */}
            <MetricFlip metrics={[...DICT[lang].hero.metrics]} className="absolute bottom-3 left-3 right-3" />
          </div>
        </div>
      </div>

      {/* CTA */}
      {cta && (
      <div className="container-shell flex flex-col items-center gap-3 py-6">
        <div className="flex w-full max-w-sm gap-2">
          <Link href={`/for-business/#lead`} className="flex flex-1 items-center justify-center rounded-full bg-hero-pink px-4 py-3 text-[15px] text-ink transition-colors hover:bg-[#ffd0c7]">
            {d.hero.contact}
          </Link>
          <Link href="/for-business/" className="flex flex-1 items-center justify-center rounded-full bg-accent-indigo px-4 py-3 text-[15px] text-white transition-colors hover:bg-[#1618b8]">
            {d.hero.test}
          </Link>
        </div>
      </div>
      )}
    </div>
  );
}

export function Hero(props: HeroProps) {
  return (
    <section className="relative w-full bg-white">
      {/* единственный H1 страницы: видимые заголовки ниже продублированы
          для десктопа и мобильного, поэтому они размечены как параграфы */}
      <h1 className="sr-only">{props.title.join(" ")}</h1>
      <HeroDesktop {...props} />
      <HeroMobile {...props} />
    </section>
  );
}

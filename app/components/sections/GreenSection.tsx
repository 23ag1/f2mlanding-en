import Image from "next/image";
import { ScaledCanvas } from "../ScaledCanvas";

type Variant = "guests" | "restaurants";

const CONTENT: Record<Variant, { badge: string; title: string; subtitle: string }> = {
  guests: {
    badge: "B2C",
    title: "Зачем гостям Food2Mood?",
    subtitle: "Персональная подборка блюд вместо длинного меню — выбор занимает меньше времени",
  },
  restaurants: {
    badge: "B2B",
    title: "Зачем ресторанам Food2Mood?",
    subtitle: "Рост среднего чека и допродаж на текущем меню и текущем трафике",
  },
};

/* Green "17% / Рост выручки" metric widget */
function MetricWidget({ className = "" }: { className?: string }) {
  return (
    <div
      className={`h-[202px] w-[273px] rounded-[27px] bg-[rgba(199,255,0,0.72)] ${className}`}
    >
      <div className="absolute left-[22px] top-[16px] flex items-center gap-[6px]">
        <span className="h-[10px] w-[10px] rounded-full bg-[#3a6b00]" />
        <span className="text-[11.8px] leading-[18px] text-[#19191a]">
          Рекомендательная система
        </span>
      </div>
      <div className="absolute right-[16px] top-[12px] text-[19px] leading-none text-[#19191a]">
        +
      </div>
      <div className="absolute left-[24px] top-[52px] h-[118px] w-[150px] overflow-hidden rounded-[18px]">
        <Image
          src="/assets/hero/greencard-food.jpg"
          alt="Блюдо"
          fill
          sizes="200px"
          className="object-cover"
        />
      </div>
      <p className="absolute left-[186px] top-[92px] w-[80px] text-[11.8px] leading-[16px] text-[#19191a]">
        Рост выручки
      </p>
      <p className="absolute left-[184px] top-[104px] m-0 text-[56px] font-medium leading-[74px] text-[#19191a]">
        17%
      </p>
    </div>
  );
}

function GreenCardContent({ variant }: { variant: Variant }) {
  const c = CONTENT[variant];
  return (
    <div className="flex h-full flex-col items-center justify-center gap-[28px] px-[64px] text-center">
      <span className="flex items-center rounded-full border border-black/80 px-[24px] py-[10px] text-[17px] text-black">
        {c.badge}
      </span>
      <h2 className="m-0 text-[64px] font-normal leading-[68px] text-[#261d1d]">
        {c.title}
      </h2>
      <p className="w-[429px] text-[28px] leading-[1.1] text-[#261d1d]">
        {c.subtitle}
      </p>
      <div className="flex items-center gap-[8px]">
        <span className="flex items-center rounded-full border border-[#d3dae2] bg-[#eef2f7] px-[24px] py-[12px] text-[17px] text-ink">
          Протестировать
        </span>
        <span className="flex items-center rounded-full bg-accent-indigo px-[24px] py-[12px] text-[17px] text-white">
          Связаться с нами
        </span>
      </div>
    </div>
  );
}

/* ------------------------------ DESKTOP ------------------------------ */

function GreenDesktop({ variant }: { variant: Variant }) {
  const reverse = variant === "restaurants";
  // base (guests): green card left, phone right
  const greenLeft = reverse ? 980 : 85;
  const phoneLeft = reverse ? 85 : 813;
  const widgetLeft = reverse ? 250 : 1440;

  return (
    <ScaledCanvas width={1920} height={1188} className="hidden bg-black lg:block">
      {/* phone panel */}
      <div
        className="absolute top-[99px] h-[990px] w-[1022px] overflow-hidden rounded-[86px]"
        style={{ left: phoneLeft }}
      >
        <Image
          src="/assets/green/phone.webp"
          alt="Приложение Food2Mood на iPhone"
          fill
          sizes="1100px"
          className="object-cover"
        />
      </div>

      {/* metric widget over the phone */}
      <div className="absolute top-[850px]" style={{ left: widgetLeft }}>
        <MetricWidget className="relative shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)]" />
      </div>

      {/* green text card */}
      <div
        className="absolute top-[99px] h-[990px] w-[855px] rounded-[86px] bg-[#ceee61]"
        style={{ left: greenLeft }}
      >
        <GreenCardContent variant={variant} />
      </div>
    </ScaledCanvas>
  );
}

/* ------------------------------ MOBILE ------------------------------ */

function GreenMobile({ variant }: { variant: Variant }) {
  const c = CONTENT[variant];
  return (
    <div className="bg-black px-4 py-10 lg:hidden sm:px-8">
      <div className="mx-auto flex max-w-md flex-col gap-6">
        <div className="flex flex-col items-center gap-5 rounded-[32px] bg-[#ceee61] px-6 py-10 text-center">
          <span className="rounded-full border border-black/80 px-5 py-2 text-[15px] text-black">
            {c.badge}
          </span>
          <h2 className="m-0 text-[32px] font-normal leading-[1.1] text-[#261d1d] sm:text-[40px]">
            {c.title}
          </h2>
          <p className="text-[18px] leading-[1.2] text-[#261d1d]">{c.subtitle}</p>
          <div className="flex flex-wrap justify-center gap-2">
            <span className="rounded-full border border-[#d3dae2] bg-[#eef2f7] px-5 py-3 text-[15px] text-ink">
              Протестировать
            </span>
            <span className="rounded-full bg-accent-indigo px-5 py-3 text-[15px] text-white">
              Связаться с нами
            </span>
          </div>
        </div>
        <div className="relative aspect-square overflow-hidden rounded-[32px]">
          <Image
            src="/assets/green/phone.webp"
            alt="Приложение Food2Mood"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute bottom-4 right-4 origin-bottom-right scale-[0.7]">
            <MetricWidget className="relative" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function GreenSection({ variant }: { variant: Variant }) {
  return (
    <section className="relative w-full bg-black">
      <GreenDesktop variant={variant} />
      <GreenMobile variant={variant} />
    </section>
  );
}

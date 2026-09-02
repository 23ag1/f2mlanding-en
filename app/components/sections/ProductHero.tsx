import Image from "next/image";
import { ScaledCanvas } from "../ScaledCanvas";
import { PageSwitcher } from "../PageSwitcher";
import { MobileHeader } from "../MobileHeader";
import { LangSwitch } from "../LangSwitch";
import { DICT, type Lang } from "../../i18n";

/** Первый экран страниц «Для клиента» / «Для бизнеса»
 *  (Figma «2.1 / 2.2 page lend f2m» → Frame 2131329444, 1920x1050).
 *
 *  Координаты из макета: телефон 1174 на (614, -124), заголовок 752 шириной
 *  на (100, 640), кнопки на (96, 894), карточки 417x309 на y=645 —
 *  левая на 970, правая на 1407. */

type Props = {
  current: string;
  /** Тема раздела: в тёмном градиент первого экрана должен уходить в чёрный
   *  фон страницы, в светлом — в кремовый, как в макетах 2.2 и 2.1. */
  tone?: "light" | "dark";
  /** Кому адресован раздел. Гостю не нужны выручка и допродажи — он читает
   *  про собственный выбор блюда, поэтому заголовок и карточки разные. */
  audience?: "guest" | "business";
  /** Язык раздела. */
  lang?: Lang;
};

function Logo({ className = "text-[34px]" }: { className?: string }) {
  return (
    <span className={`font-display font-medium text-white ${className}`} aria-label="food2mood">
      food
      <span className="align-baseline text-[0.645em] font-bold">2</span>
      mood
    </span>
  );
}

export function ProductHero({ current, tone = "light", audience = "business", lang = "ru" }: Props) {
  const d = DICT[lang];
  const dark = tone === "dark";
  const guest = audience === "guest";
  const heading = d.productHero.headingBusiness;
  // левая карточка: бизнесу — метрика, гостю — что он получает
  const cardA = { ...d.productHero.cardA, size: 72 };
  const cardB = d.productHero.cardB;
  // в разделе «Для клиента» формы нет (её нет и в макете 2.1), поэтому
  // призывы ведут к форме бизнес-версии
  const lead = dark ? "#lead" : `/for-business/#lead`;
  // призывы: заведению — к заявке, гостю — к объяснению, как это работает
  const ctaPrimary = { href: lead, label: d.productHero.test };
  const ctaSecondary = { href: lead, label: d.productHero.contact };
  // последний стоп совпадает с фоном страницы — тогда стыка не видно вовсе
  const gradient = dark
    ? "linear-gradient(in oklab, #1b1cd4 0%, #3a3ccf 26%, #2a2a6e 62%, #000000 100%)"
    // светлая версия: кремовый остаётся, но последний стоп совпадает с белым
    // фоном страницы, иначе на стыке видна ступенька
    : "linear-gradient(in oklab, #1b1cd4 0%, #4a4ddb 26%, #9a9de4 54%, #f4e1de 84%, #ffffff 100%)";
  return (
    <section className="relative w-full bg-surface">
      {/* единственный H1: видимые заголовки продублированы для двух раскладок */}
      {/* ------------------------------- DESKTOP ------------------------------- */}
      <ScaledCanvas
        width={1920}
        height={1050}
        className="mx-auto hidden max-w-[1920px] lg:block"
      >
        <div className="absolute inset-0" style={{ backgroundImage: gradient }} />

        {/* Телефон */}
        <div className="absolute left-[614px] top-[-124px] h-[1174px] w-[1174px]">
          <Image
            src="/assets/product/phone.webp"
            alt="Приложение Food2Mood на смартфоне"
            fill
            priority
            sizes="1174px"
            className="object-cover"
          />
        </div>

        {/* Шапка одним рядом: логотип, переключатель, действия — единая
            вертикаль на всех страницах (x=96, y=96; отступ до переключателя 50
            даёт его макетную позицию x=345) */}
        <div className="absolute left-[96px] top-[96px] flex w-[1728px] items-center gap-[50px]">
          <Logo className="text-[34px]" />
          <PageSwitcher lang={lang} current={current} />
          <LangSwitch lang={lang} path="/for-business/" className="border-white/30 text-white hover:bg-white/10" />
          <div className="ml-auto flex items-center gap-[24px]">
            <a
              href={ctaPrimary.href}
              className="flex min-h-[44px] items-center gap-[8px] text-[17px] text-white transition-opacity hover:opacity-80"
            >
              {d.productHero.consult}
              <img src="/assets/hero/icon-messages.svg" alt="" className="h-[20px] w-[20px]" />
            </a>
            <a
              href={ctaSecondary.href}
              className="flex h-11 items-center justify-center rounded-full bg-brand-orange-deep px-5 text-[15px] leading-[20px] text-white transition-colors hover:bg-[#b8220a]"
            >
              {ctaSecondary.label}
            </a>
          </div>
        </div>

        {/* Заголовок и кнопки */}
        <h1 className="absolute left-[100px] top-[640px] m-0 w-[752px] text-[64px] font-medium leading-[68px] text-white">
          {heading}
        </h1>
        <div className="absolute left-[96px] top-[894px] flex items-center gap-[8px] p-[4px]">
          <a href={ctaPrimary.href} className="flex h-[52px] items-center rounded-full bg-white px-6 text-[17px] leading-[28px] text-[#19191a] transition-colors hover:bg-white/90">
            {ctaPrimary.label}
          </a>
          <a href={ctaSecondary.href} className="flex h-[52px] items-center rounded-full bg-accent-indigo px-6 text-[17px] leading-[28px] text-white transition-colors hover:bg-[#1618b8]">
            {ctaSecondary.label}
          </a>
        </div>

        {/* Карточка с метрикой. Координаты из макета переведены в систему
            самой карточки (она на 970,645 размером 417x309):
            подпись (34,14), градиентный блок 401x247 на (8,54),
            «Рост выручки» (34,149), «17%» 115.763/180.076 на (34,143),
            «+» 29.009/45.125 на (354,78). */}
        <div className="absolute left-[970px] top-[645px] h-[309px] w-[417px] overflow-hidden rounded-[42px] bg-white">
          <p className="absolute left-[34px] top-[14px] m-0 whitespace-nowrap text-[18px] leading-[28px] text-[#1b1cd4]">
            {d.hero.cardLabel}
          </p>
          <div className="absolute left-[8px] top-[54px] h-[247px] w-[401px] overflow-hidden">
            {/* в макете картинка выходит за правый и нижний край блока */}
            <img
              src="/assets/product/card-gradient.svg"
              alt=""
              className="absolute block max-w-none"
              style={{ left: 0, top: 0, width: "115.46%", height: "124.29%" }}
            />
          </div>
          <p className="absolute left-[34px] top-[149px] m-0 text-[18px] leading-[28px] text-white">
            {cardA.label}
          </p>
          {/* «+10,6%» длиннее макетных «17%»: при кегле 115.763 значение
              выходило за блок, а при 92 наезжало на светлую фигуру внутри
              градиента. 72 держит цифру левее неё. */}
          <p
            className="absolute left-[34px] top-[143px] m-0 h-[172.6px] w-[340px] whitespace-nowrap font-normal leading-[180.076px] text-white"
            style={{ fontSize: cardA.size }}
          >
            {cardA.value}
          </p>
          <span className="absolute left-[354px] top-[78px] text-[29.009px] leading-[45.125px] text-[#fbfdee]">
            +
          </span>
        </div>

        {/* Вторая карточка: подпись (34,20), квадрат 89 с радиусом 28.318
            на (35,186), двухстрочная подпись на (146,202). */}
        <div className="absolute left-[1407px] top-[645px] h-[309px] w-[417px] overflow-hidden rounded-[42px] bg-white">
          <p className="absolute left-[34px] top-[20px] m-0 whitespace-nowrap text-[18px] leading-[28px] text-[#1b1cd4]">
            {d.hero.cardLabel}
          </p>
          <span className="absolute left-[35px] top-[186px] h-[89px] w-[89px] rounded-[28.318px] bg-[#a2a3f9] shadow-[3px_3px_4px_0_rgba(57,58,220,0.09),8px_6px_6px_0_rgba(57,58,220,0.05)]" />
          <div className="absolute left-[146px] top-[202px] w-[240px] text-[18px] leading-[28px] text-[#1b1cd4]">
            <p className="m-0">{cardB[0]}</p>
            <p className="m-0">{cardB[1]}</p>
          </div>
        </div>

      </ScaledCanvas>


      {/* -------------------------------- MOBILE -------------------------------- */}
      <div className="lg:hidden" style={{ backgroundImage: gradient }}>
        <MobileHeader
          current={current}
          tone="dark" lang={lang}
          path="/for-business/"
          leadHref={lead}
          
        />
        <div className="container-shell flex flex-col gap-6 pb-10">
          <h1 className="m-0 text-[32px] font-medium leading-[1.08] text-white sm:text-[44px]">
            {heading}
          </h1>
          <div className="grid grid-cols-2 gap-2">
            <a href={ctaPrimary.href} className="flex h-[52px] items-center justify-center rounded-full bg-white px-4 text-[16px] text-[#19191a] transition-colors hover:bg-white/90">
              {ctaPrimary.label}
            </a>
            <a href={ctaSecondary.href} className="flex h-[52px] items-center justify-center rounded-full bg-accent-indigo px-4 text-[16px] text-white transition-colors hover:bg-[#1618b8]">
              {ctaSecondary.label}
            </a>
          </div>
          <div className="relative mx-auto aspect-square w-full max-w-[420px]">
            <Image
              src="/assets/product/phone.webp"
              alt="Приложение Food2Mood на смартфоне"
              fill
              sizes="420px"
              className="object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

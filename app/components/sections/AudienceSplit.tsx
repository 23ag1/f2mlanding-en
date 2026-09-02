import Link from "next/link";
/** Блок двух аудиторий на главной (Figma «2 page lend f2m» → фрейм «4»).
 *
 *  Геометрия макета при ширине 1920: общий блок 1750.25 шириной (поля по
 *  84.9), высота 990.
 *
 *  Важная деталь стыка: это не две встык стоящие половины. Чёрная плашка
 *  шире (1022) и начинается на 728.25, а лаймовая (875) лежит ПОВЕРХ неё и
 *  скруглена по всем четырём углам — поэтому на стыке видна дуга зелёного
 *  на чёрном. У чёрной скруглены только правые углы. Радиус 86.115.
 */

const CARDS = [
  {
    key: "b2c",
    badge: "B2C",
    title: "Зачем гостям Food2Mood?",
    subtitle: "Персональная подборка блюд вместо длинного меню — выбор занимает меньше времени",
    href: "/for-client/",
    dark: false,
    cloud: "/assets/audience/cloud-dark.svg",
    note: "В приложениях партнёров",
  },
  {
    key: "b2b",
    badge: "B2B",
    title: "Зачем ресторанам Food2Mood?",
    subtitle: "Рост среднего чека и допродаж на текущем меню и текущем трафике",
    href: "/for-business/",
    dark: true,
    cloud: "/assets/audience/cloud-light.svg",
    note: "Рестораны, кофейни и ритейл",
  },
];

export function AudienceSplit() {
  return (
    <section className="relative w-full bg-white px-4 py-12 sm:px-8 lg:px-12 lg:py-24">
      {/* Единицы cqw считаются от ширины самого блока, поэтому вся раскладка
          ужимается пропорционально макету (1750x990), а не остаётся в
          абсолютных пикселях на узких экранах. */}
      <div
        className="relative mx-auto w-full max-w-[1750px] lg:aspect-[1750/990]"
        style={{ containerType: "inline-size" }}
      >
        {/* Плашки-подложки: чёрная шире и уходит вправо, лаймовая лежит на ней */}
        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <span className="absolute inset-y-0 left-[41.6%] right-0 rounded-r-[86px] bg-black" />
          <span className="absolute inset-y-0 left-0 w-1/2 rounded-[86px] bg-[#ceee61]" />
        </div>

        <div className="relative grid h-full grid-cols-1 overflow-hidden rounded-[40px] lg:grid-cols-2 lg:overflow-visible lg:rounded-none">
        {CARDS.map((c) => (
          <div
            key={c.key}
            className={`relative flex h-full flex-col items-center justify-between px-6 py-14 lg:bg-transparent lg:px-[2.3cqw] lg:pb-[5.71cqw] lg:pt-[10.11cqw] ${
              c.dark ? "bg-black" : "bg-[#ceee61]"
            }`}
          >
            {/* Верхний блок: бейдж, заголовок, подпись, кнопка — шаг 28px */}
            <div className="flex w-full max-w-[771px] flex-col items-center gap-5 text-center lg:gap-[1.6cqw]">
              <span
                className={`flex items-center rounded-full border px-6 py-3 text-[17px] leading-[28px] lg:px-[1.37cqw] lg:py-[0.69cqw] lg:text-[max(13px,0.971cqw)] lg:leading-[max(20px,1.6cqw)] ${
                  c.dark ? "border-white text-white" : "border-black text-black"
                }`}
              >
                {c.badge}
              </span>
              {/* заголовок блока — h2: страница шла с единственным h1 и без
                  единой подчинённой ступени, структура была плоской */}
              <h2
                className={`m-0 w-full text-[34px] font-normal leading-[1.06] sm:text-[48px] lg:text-[3.657cqw] lg:leading-[1.06] ${
                  c.dark ? "text-white" : "text-[#261d1d]"
                }`}
              >
                {c.title}
              </h2>
              <p
                className={`m-0 w-full max-w-[429px] text-[19px] leading-[1.1] sm:text-[24px] lg:max-w-[24.5cqw] lg:text-[max(17px,1.6cqw)] ${
                  c.dark ? "text-white" : "text-[#261d1d]"
                }`}
              >
                {c.subtitle}
              </p>
              <Link
                href={c.href}
                className="flex items-center rounded-full bg-accent-indigo px-6 py-3 text-[17px] leading-[28px] text-white transition-colors hover:bg-[#1618b8] lg:px-[1.37cqw] lg:py-[0.69cqw] lg:text-[max(13px,0.971cqw)] lg:leading-[max(20px,1.6cqw)]"
              >
                Перейти
              </Link>
            </div>

            {/* Нижний блок: облачко и подпись. Пятизвёздочный рейтинг убран —
                он был декоративным и ничем не подкреплён. */}
            <div className="mt-12 flex flex-col items-center lg:mt-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.cloud} alt="" className="h-[60px] w-[128px] lg:h-[3.43cqw] lg:w-[7.31cqw]" />
              <span
                className={`mt-[6px] flex items-center rounded-full px-[17px] py-[8px] text-[8.33px] leading-[13.7px] lg:mt-[0.34cqw] lg:px-[0.96cqw] lg:py-[0.48cqw] lg:text-[max(8px,0.476cqw)] lg:leading-[max(12px,0.78cqw)] ${
                  c.dark ? "bg-black text-white" : "bg-[#c0e250] text-black"
                }`}
              >
                {c.note}
              </span>
            </div>
          </div>
        ))}
        </div>
      </div>
    </section>
  );
}

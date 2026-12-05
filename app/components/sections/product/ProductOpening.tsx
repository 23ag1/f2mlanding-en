import { ShotImage } from "../ProductShot";
import { PhotoBand } from "../PhotoBand";
import { HowItWorks } from "./ProductStorySections";
import { DemoDevice, type DemoKey } from "../../DemoDevice";
import { Reveal } from "../../Reveal";
import { type Product } from "../../../products";

/** Живое демо в корпусе на первом экране модуля: тот же экран, что в ленте
 *  главной. У официанта демо — первый телефон пары, второй остаётся снимком
 *  «Заказов» в тёмной теме. */
const DEMO: Record<string, { demo: DemoKey; label: string }> = {
  engine: { demo: "m2-ideal", label: "Панель Food2Mood на ноутбуке: сценарии идеального заказа и порядок категорий в чеке" },
  audiences: { demo: "m2-cvp", label: "Панель Food2Mood на ноутбуке: подбор аудитории по блюдам и список подходящих гостей" },
  cdp: { demo: "m2-guests", label: "Панель Food2Mood на ноутбуке: база гостей с вкусовыми профилями, сегменты и отбор по метке" },
  waiter: { demo: "waiter", label: "Приложение официанта на телефоне: свои подсказки каждому гостю, блюдо добавляется в заказ одним касанием" },
};
import { type ProductStory } from "../../../product-content";
import { type Lang } from "../../../i18n";
import { type CSSProperties } from "react";

/** Первый экран продукта — устройство пересекает границу полос.
 *
 *  Прежде кадр стоял отдельным блоком под текстом, по центру и с полями:
 *  заголовок, пустая половина полосы, картинка, снова пустая половина. На
 *  странице официанта телефон в 330 px висел посреди белого поля, и экран
 *  выходил высокий и пустой.
 *
 *  Здесь устройство стоит на стыке двух поверхностей: верх на бумаге, низ —
 *  над следующей полосой. Телефон над снимком стола читается как лежащий на
 *  столе, ноутбук над чернильной полосой — как стоящий на ней. Перекрытие
 *  сделано отрицательным нижним отступом, а не абсолютным позиционированием:
 *  высота документа остаётся настоящей, следующая полоса просто начинается
 *  выше.
 *
 *  Единственный текст поверх устройства — измеренная цифра: лаймовая плашка
 *  на нижнем левом углу корпуса, половина на устройстве, половина за ним.
 *  Заголовки на устройства не кладутся: снимок экрана — не подложка. */

const CTA = { ru: "Оставить заявку", en: "Send a request" } as const;

/** Плашка результата на углу устройства.
 *
 *  До 1280 плашка сидит на нижней кромке корпуса и свисает вниз: вылет влево
 *  на узком экране упирал её в край окна (на 390 левый край выходил на x≈0).
 *  С 1280 устройство стоит достаточно далеко от края, и плашка вылетает
 *  влево, как задумано. В обоих случаях на корпусе ровно половина. */
function ResultBadge({ value, className }: { value: string; className?: string }) {
  return (
    <span
      data-role="result-badge"
      className={`text-h3 absolute z-30 translate-y-1/2 rounded-full bg-lime px-4 py-3 text-ink tabular-nums xl:translate-x-[-50%] xl:translate-y-0 ${className}`}
    >
      {value}
    </span>
  );
}

function LeadText({
  product,
  story,
  lang,
}: {
  product: Product;
  story: ProductStory;
  lang: Lang;
}) {
  return (
    <Reveal className="rise-lines flex flex-col gap-6" threshold={0.15}>
      <h1 className="text-h1-tight m-0 text-ink">{product.title}</h1>
      {/* Подписи к цифре здесь нет намеренно: на устройстве стоит плашка с
          самим числом, а расшифровка — на экране результата ниже. Строка
          «к среднему чеку…» без числа перед ней читается как обрывок. */}
      <p className="text-body m-0 max-w-[52ch] text-ink-2">{story.phrase}</p>
      <a
        href="#lead"
        className="text-action flex h-12 w-fit items-center justify-center whitespace-nowrap rounded-full bg-lime px-8 text-ink transition-colors duration-300 hover:bg-lime-deep"
      >
        {CTA[lang]}
      </a>
    </Reveal>
  );
}

/** Сцена на столе: два телефона на стыке бумаги и снимка стола.
 *
 *  Телефоны стоят парой — карточка стола и экран заказов, — с зазором 24 px
 *  и вторым на 48 px ниже: два корпуса на столе, ни один не перекрыт. Пара
 *  накладывалась друг на друга и срезала у «Стола 12» колонку цен — теперь
 *  оба видны целиком. На телефоне пара не помещается, остаётся карточка стола.
 *
 *  Теней нет — по правилам сайта; корпус стоит на снимке стола как есть. */
function TableScene({
  product,
  story,
  lang,
}: {
  product: Product;
  story: ProductStory;
  lang: Lang;
}) {
  const shot = product.shot!;
  const shot2 = product.shot2;
  return (
    <>
      <section className="relative z-10 w-full bg-paper">
        <div className="container-shell grid grid-cols-1 items-start gap-12 pt-12 lg:pt-16 xl:grid-cols-[minmax(480px,1fr)_minmax(0,760px)] xl:gap-16">
          <LeadText product={product} story={story} lang={lang} />

          {/* Корпуса въезжают снизу на 16 px с лёгким доворотом и разницей
              в 90 мс — один раз, когда пара попала в кадр. Порог ниже
              обычного: пара высокая и в окно целиком не помещается. */}
          <Reveal
            className="rise-pair mb-[-278px] flex w-full justify-center gap-6 md:mb-[-490px] xl:mb-[-560px] xl:justify-start"
            threshold={0.2}
          >
            <div
              className="relative z-10 w-[min(300px,86%)] shrink-0 md:w-[min(340px,calc((100%-24px)/2))]"
              style={{ "--rise-delay": "0ms", "--rise-tilt": "-0.6deg" } as CSSProperties}
            >
              {DEMO[product.slug] ? (
                <DemoDevice demo={DEMO[product.slug].demo} label={DEMO[product.slug].label} />
              ) : (
                <ShotImage shot={shot} priority />
              )}
              {product.result && (
                <ResultBadge
                  value={product.result.value}
                  className="bottom-0 left-4 xl:bottom-[16%] xl:left-0"
                />
              )}
            </div>
            {shot2 && (
              <div
                className="relative z-20 mt-12 hidden w-[min(340px,calc((100%-24px)/2))] shrink-0 md:block"
                style={{ "--rise-delay": "90ms", "--rise-tilt": "0.6deg" } as CSSProperties}
              >
                <ShotImage shot={shot2} narrow={false} />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      <PhotoBand tall />
    </>
  );
}

/** Снимок экрана панели без рамки — он ложится в окно крышки ноутбука.
 *  Вырезан из готового композита `engine-2x.webp` по координатам окна из
 *  манифеста рамки, поэтому собранный корпус совпадает с прежним кадром. */

/** Прозрачный пиксель, 43 байта. */
const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/** Узкий кадр, и только на телефоне.
 *
 *  Выше 767 px рядом стоит собранный из половин корпус ноутбука, а этот
 *  блок спрятан. Спрятанную картинку браузер всё равно качает, поэтому
 *  узкий кадр отдан через `source` с медиавыражением, а запасным `img`
 *  стоит прозрачный пиксель: на широком экране качать нечего. */
function NarrowOnly({ shot }: { shot: NonNullable<Product["shot"]> }) {
  const n = shot.narrow!;
  return (
    <picture className="block w-full md:hidden">
      <source
        media="(max-width: 767px)"
        srcSet={`${n.src} 1x, ${n.src.replace(".webp", "-2x.webp")} 2x`}
        width={n.width}
        height={n.height}
      />
      <img
        src={BLANK}
        width={n.width}
        height={n.height}
        alt={shot.alt}
        decoding="async"
        fetchPriority="high"
        className="block h-auto w-full object-contain"
      />
    </picture>
  );
}

/** Ноутбук на стыке бумаги и чернильной полосы.
 *
 *  Подставка и нижняя треть корпуса уходят на тёмное поле, где стоит «Как
 *  это работает». Верхний отступ полосы — перекрытие плюс 64 px, чтобы
 *  заголовок не касался корпуса.
 *
 *  Движение у трёх страниц разное. У движка корпус собирается из половин и
 *  крышка открывается при въезде в кадр. У CDP и аудиторий корпус остаётся
 *  готовым композитом, а поверх окна экрана встаёт видео дашборда — цифры
 *  добегают до финальных, и последний кадр совпадает со статикой. */
function DeskScene({
  product,
  story,
  lang,
}: {
  product: Product;
  story: ProductStory;
  lang: Lang;
}) {
  const shot = product.shot!;
  const demo = DEMO[product.slug];
  return (
    <>
      <section className="relative z-10 w-full bg-paper">
        <div className="container-shell pt-12 lg:pt-16">
          <LeadText product={product} story={story} lang={lang} />
          <div className="mt-12 mb-[calc(min(900px,100%)*-0.197)] flex w-full justify-center">
            <div className="relative w-full max-w-[900px]">
              {demo ? (
                <DemoDevice demo={demo.demo} label={demo.label} />
              ) : (
                <ShotImage shot={shot} priority />
              )}
              {product.result && (
                <ResultBadge
                  value={product.result.value}
                  className="bottom-0 left-4 xl:bottom-[14%] xl:left-0"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        className="relative z-0 w-full bg-ink pb-12 pt-[calc(min(900px,100%)*0.197+48px)] md:pt-[calc(min(900px,100%)*0.197+64px)] lg:pb-16"
      >
        <HowItWorks story={story} lang={lang} tone="dark" bare />
      </section>
    </>
  );
}

export function ProductOpening({
  product,
  story,
  lang = "ru",
}: {
  product: Product;
  story: ProductStory;
  lang?: Lang;
}) {
  if (!product.shot) {
    return (
      <section className="w-full bg-paper">
        <div className="container-shell flex flex-col gap-6 py-12 lg:py-16">
          <LeadText product={product} story={story} lang={lang} />
        </div>
      </section>
    );
  }
  return product.shot2 ? (
    <TableScene product={product} story={story} lang={lang} />
  ) : (
    <DeskScene product={product} story={story} lang={lang} />
  );
}

import type { Metadata } from "next";
import { PRODUCTS, SOON } from "../products";

/** Раскладки секции «Продукты» — служебная страница стенда.
 *
 *  Одна и та же секция с настоящим текстом четырёх продуктов показана
 *  четырьмя способами подряд. Сравниваются именно раскладки: сетка на всех
 *  одна (12 колонок, наши поля), гарнитуры одни (Unbounded / Golos Text),
 *  шкала кеглей одна. Меняется только то, чем держится ритм — линейка,
 *  асимметрия, масштаб или кадр.
 *
 *  Слоты под фотографии заполнены кропами нашего же снимка первого экрана:
 *  это не выдуманный интерфейс, а наш кадр как заглушка, и только здесь.
 *  На боевых страницах слоты остаются пустыми.
 *
 *  Страница закрыта от индексации и в карту сайта не входит. */

export const metadata: Metadata = {
  title: "Раскладки секции «Продукты»",
  description: "Служебная страница стенда: одна секция в четырёх раскладках.",
  robots: "noindex",
  alternates: {},
};

const ITEMS = PRODUCTS.ru;
const SOON_RU = SOON.ru;

/* Разные куски одного кадра — чтобы четыре слота не выглядели одной
   картинкой, повторённой четыре раза. */
const CROPS = ["8% 20%", "92% 55%", "50% 95%", "30% 10%"];

/** Заглушка под фотографию продукта: наш кадр, приглушённый и подписанный. */
function Frame({
  i,
  ratio = "3/2",
  className = "",
  height,
}: {
  i: number;
  ratio?: string;
  className?: string;
  height?: string;
}) {
  return (
    <figure className={`m-0 flex flex-col gap-3 ${className}`}>
      <div
        className="relative w-full overflow-hidden bg-paper-edge"
        style={height ? { height } : { aspectRatio: ratio }}
      >
        <img
          src="/assets/hero/hero-bg.webp"
          alt=""
          className="h-full w-full object-cover"
          style={{ objectPosition: CROPS[i % CROPS.length], filter: "saturate(0.35) contrast(0.95)" }}
        />
      </div>
      <figcaption className="text-label m-0 text-ink-2">место под фото продукта</figcaption>
    </figure>
  );
}

/** Подпись к варианту: чем он держится и как масштабируется. */
function Note({ name, what, scale }: { name: string; what: string; scale: string }) {
  return (
    <div className="container-shell flex flex-col gap-3 pb-10 pt-24">
      <p className="text-label m-0 text-ink">{name}</p>
      <p className="text-small m-0 max-w-[76ch] text-ink-2">{what}</p>
      <p className="text-small m-0 max-w-[76ch] text-ink-3">{scale}</p>
    </div>
  );
}

const HEAD = { lead: "Четыре продукта", accent: "на одном вкусовом профиле" };

function Heading() {
  return (
    <h2 className="text-h2 m-0 max-w-[20ch] text-ink">
      {HEAD.lead} <span className="text-ink-3">{HEAD.accent}</span>
    </h2>
  );
}

/* ------------------------------ A ------------------------------ */
/** Как на стенде сейчас: строки на линейках, линия только между рядами. */
function VariantA() {
  return (
    <section className="container-shell flex flex-col gap-12">
      <Heading />
      <ol className="m-0 list-none p-0 [&>li+li]:border-t [&>li+li]:border-rule">
        {ITEMS.map((p) => (
          <li key={p.slug}>
            <div className="grid grid-cols-1 items-baseline gap-y-4 py-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,0.72fr)] lg:gap-x-12 lg:py-12">
              <span className="text-h3 text-ink">{p.title}</span>
              <span className="text-small text-ink-2">{p.line}</span>
              <span className="flex flex-col items-start gap-3 lg:items-end">
                {p.result && (
                  <span className="text-h3 marker-lime text-ink tabular-nums">{p.result.value}</span>
                )}
                <span className="text-action text-ink-3">Открыть →</span>
              </span>
            </div>
          </li>
        ))}
        <li>
          <div className="grid grid-cols-1 items-baseline gap-y-4 py-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1.2fr)_minmax(0,0.72fr)] lg:gap-x-12 lg:py-12">
            <span className="text-h3 text-ink-3">{SOON_RU.title}</span>
            <span className="text-small text-ink-3">{SOON_RU.line}</span>
            <span className="text-action text-ink-3 lg:text-right">{SOON_RU.label}</span>
          </div>
        </li>
      </ol>
    </section>
  );
}

/* ------------------------------ B ------------------------------ */
/** Журнальный разворот: асимметрия и чередование вместо линеек. */
function VariantB() {
  return (
    <section className="container-shell flex flex-col gap-24">
      <Heading />
      {ITEMS.map((p, i) => {
        const flip = i % 2 === 1;
        return (
          <article key={p.slug} className="grid grid-cols-12 items-start gap-x-6 gap-y-8">
            <div
              className={`col-span-12 flex flex-col gap-6 lg:col-span-6 ${
                flip ? "lg:order-2 lg:col-start-7" : "lg:col-start-1"
              }`}
            >
              <h3
                className="m-0 text-[clamp(32px,3.4vw,48px)] leading-[1.02] tracking-[-0.03em] text-ink"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {p.title}
              </h3>
              <p className="text-body m-0 max-w-[40ch] text-ink-2">{p.line}</p>
              {p.result && (
                <p className="m-0 flex flex-col gap-2">
                  <span className="text-h3 marker-lime inline-block self-start text-ink tabular-nums">
                    {p.result.value}
                  </span>
                  <span className="text-small text-ink-2">{p.result.caption}</span>
                </p>
              )}
            </div>
            <Frame
              i={i}
              className={`col-span-12 lg:col-span-5 lg:mt-24 ${
                flip ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"
              }`}
            />
          </article>
        );
      })}
      <article className="grid grid-cols-12 gap-x-6">
        <div className="col-span-12 flex flex-col gap-4 lg:col-span-5">
          <h3 className="text-h2 m-0 text-ink-3">{SOON_RU.title}</h3>
          <p className="text-body m-0 text-ink-3">{SOON_RU.line}</p>
        </div>
      </article>
    </section>
  );
}

/* ------------------------------ C ------------------------------ */
/** Типографика как изображение: четыре слова стопкой, разбор — при наведении. */
function VariantC() {
  return (
    <section className="container-shell flex flex-col gap-12">
      <Heading />
      <ul className="m-0 list-none p-0">
        {ITEMS.map((p) => (
          <li key={p.slug} className="group relative grid grid-cols-12 items-baseline gap-x-6">
            <span
              className="col-span-12 text-[clamp(48px,9vw,120px)] font-normal leading-[0.95] tracking-[-0.04em] text-ink-3 transition-colors duration-300 group-hover:text-ink lg:col-span-7"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {p.short}
            </span>
            {/* Разбор выведен из потока: иначе его высота задаёт высоту
                ряда и слова перестают стоять впритык — а стопка и есть
                весь приём. */}
            <span className="col-span-12 flex flex-col gap-2 pb-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 lg:absolute lg:right-0 lg:top-1/2 lg:w-[34%] lg:-translate-y-1/2 lg:pb-0">
              <span className="text-label text-ink-3">{p.title}</span>
              <span className="text-small max-w-[38ch] text-ink-2">{p.line}</span>
              {p.result && (
                <span className="text-h3 marker-lime inline-block self-start text-ink tabular-nums">
                  {p.result.value}
                </span>
              )}
            </span>
          </li>
        ))}
        <li className="grid grid-cols-12 gap-x-6">
          <span
            className="col-span-12 text-[clamp(48px,9vw,120px)] leading-[0.95] tracking-[-0.04em] text-rule-strong lg:col-span-7"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Скоро
          </span>
        </li>
      </ul>
    </section>
  );
}

/* ------------------------------ D ------------------------------ */
/** Главы: каждый продукт — кадр во всю ширину, название поверх нижней трети. */
function VariantD() {
  return (
    <section className="flex flex-col">
      <div className="container-shell pb-12">
        <Heading />
      </div>
      {ITEMS.map((p, i) => (
        <article key={p.slug} className="relative isolate w-full" style={{ height: "70dvh" }}>
          <img
            src="/assets/hero/hero-bg.webp"
            alt=""
            className="absolute inset-0 -z-10 h-full w-full object-cover"
            style={{ objectPosition: CROPS[i % CROPS.length], filter: "saturate(0.3) contrast(0.9)" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              backgroundImage:
                "linear-gradient(to top, rgba(17,17,17,0.92) 0%, rgba(17,17,17,0.6) 34%, rgba(17,17,17,0.05) 68%)",
            }}
          />
          <p className="text-label container-shell absolute inset-x-0 top-0 m-0 pt-6 text-paper/70">
            место под фото продукта
          </p>
          <div className="container-shell flex h-full flex-col justify-end pb-16">
            <h3 className="text-h1 m-0 max-w-[16ch] text-paper">{p.title}</h3>
            <p className="text-body m-0 max-w-[48ch] pt-4 text-paper/80">{p.line}</p>
            {p.result && (
              <p className="m-0 pt-6">
                <span className="text-h3 marker-lime marker-slim inline-block text-paper tabular-nums">
                  {p.result.value}
                </span>
              </p>
            )}
          </div>
        </article>
      ))}
      <div className="container-shell py-12">
        <h3 className="text-h2 m-0 text-ink-3">{SOON_RU.title}</h3>
        <p className="text-body m-0 pt-4 text-ink-3">{SOON_RU.line}</p>
      </div>
    </section>
  );
}

export default function LayoutSpecimen() {
  return (
    <main id="content" className="min-h-screen w-full bg-paper [overflow-x:clip]">
      <div className="container-shell flex flex-col gap-4 py-16">
        <h1 className="text-h2 m-0 max-w-[22ch] text-ink">Одна секция в четырёх раскладках</h1>
        <p className="text-body m-0 max-w-[72ch] text-ink-2">
          Ниже секция «Продукты» с настоящим текстом четырёх продуктов, показанная четырьмя
          способами. Сетка, гарнитуры и шкала кеглей у всех четырёх одни — сравниваются раскладки, а
          не оформление. Слоты под фотографии заполнены кропами нашего же снимка первого экрана и
          подписаны; на боевых страницах слоты остаются пустыми. Страница служебная: в карту сайта
          не входит и от индексации закрыта.
        </p>
      </div>

      <Note
        name="A · Строки на линейках — как сейчас"
        what="Ритм держит линейка между рядами. Вся секция читается за секунду, четвёртый продукт добавляется одной строкой. Цена — ровная сетка без напряжения: четыре одинаковых ряда подряд, глазу не за что зацепиться, и рядом с такими же таблицами ниже страница становится однообразной."
        scale="Масштабируется идеально: пятый продукт — ещё строка, на телефоне ряд разворачивается в три строки подряд."
      />
      <VariantA />

      <Note
        name="B · Журнальный разворот"
        what="Линеек нет, ритм задаёт чередование: текст слева на пяти колонках из двенадцати, кадр справа на шести и со сдвигом вниз, следующий продукт — зеркально. Асимметрия и сдвиг дают напряжение, которого нет у строк, а кадр перестаёт быть иллюстрацией и становится половиной разворота."
        scale="Каждый продукт — свой экран, поэтому четыре продукта дают четыре экрана прокрутки: пятый удлиняет страницу ещё на один. На телефоне разворот складывается в одну колонку и чередование пропадает — там он превращается в вариант A без линеек."
      />
      <VariantB />

      <Note
        name="C · Типографика как изображение"
        what="Четыре слова стопкой в дисплейном кегле с интерлиньяжем 0.9 — набор становится изображением, ближе всего к образцам минимализма. Названия взяты короткие (Движок, Официант, Аудитории, CDP): полные в один ряд не помещаются, а перенос убивает стопку. Разбор появляется справа при наведении."
        scale="Пятый продукт — ещё одно слово, стопка только выигрывает. Слабое место — сенсорный экран: наведения там нет, и на телефоне описание придётся показывать сразу под каждым словом либо по нажатию."
      />
      <VariantC />

      <Note
        name="D · Главы"
        what="Каждый продукт — полноширинный кадр высотой 70% экрана с названием поверх нижней трети: страница читается как серия обложек, тем же приёмом, что и первый экран. Держится целиком на фотографиях — и это же его условие: без настоящих снимков продуктов вариант не существует."
        scale="Четыре продукта — четыре полных экрана, пятый добавляет ещё один: это самая длинная из четырёх раскладок. На телефоне работает лучше всех остальных, потому что кадр во всю ширину и есть мобильная раскладка."
      />
      <VariantD />

      <div className="container-shell py-16">
        <p className="text-small m-0 max-w-[76ch] text-ink-2">
          Служебная страница стенда. Ничего из B–D на боевые страницы не перенесено.
        </p>
      </div>
    </main>
  );
}

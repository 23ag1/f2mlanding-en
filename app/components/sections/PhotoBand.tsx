import { photoFor, type Photo } from "../../photo-source";
import { sceneFor } from "../../scenes";

/** Кадрирование сцены с устройством в полосе.
 *
 *  Полоса режет кадр по `object-fit: cover`, и без подбора экран устройства
 *  уезжает за край. Значения посчитаны не на глаз: координаты экрана взяты из
 *  `transform_box` смарт-объекта мокапа и пересчитаны под коробку полосы на
 *  1440×900 и 390×844 — при них bbox экрана целиком внутри видимой области.
 *
 *  Высота части полос выше обычной по той же арифметике: экран занимает почти
 *  всю высоту кадра и в 60dvh не помещается ни при каком положении — ноутбуку
 *  на деревянном столе нужно 617 px при ширине окна 1440, телефону в руке 663,
 *  тогда как 60dvh на 1440×900 — это 540 px.
 *
 *  В таблице лежат все шесть сцен, а на страницах стоят две (аудитории и CDP):
 *  устройства дозируются, остальные кадры ждут своего места. */
const FRAME: Record<string, { position: string; height: string }> = {
  "waiter-table": { position: "50% 53%", height: "h-[46dvh] lg:h-[76dvh]" },
  "waiter-hand": { position: "50% 62%", height: "h-[46dvh] lg:h-[76dvh]" },
  "engine-cafe": { position: "60% 18%", height: "h-[46dvh] lg:h-[60dvh]" },
  "audiences-table": { position: "60% 32%", height: "h-[46dvh] lg:h-[60dvh]" },
  "cdp-desk": { position: "43% 39%", height: "h-[46dvh] lg:h-[72dvh]" },
  "family-desk": { position: "54% 15%", height: "h-[46dvh] lg:h-[60dvh]" },
};

/** Полоса фотографии во всю ширину окна.
 *
 *  Работает не иллюстрацией, а сменой поверхности: до полосы бумага, на
 *  полосе — зал, стол или кухня, после — снова бумага. Устройство,
 *  заехавшее на такую полосу нижней частью, читается как лежащее на столе,
 *  а не как картинка в рамке.
 *
 *  Вместо фотографии полоса может держать сцену из `scenes.ts` — тот же кадр
 *  стола или кофейни, но с нашим интерфейсом на экране устройства.
 *
 *  Высота задана в `dvh` и не зависит от кадра: снимок растягивается
 *  `object-cover`. Поэтому полоса не двигает страницу ни до загрузки, ни
 *  после — CLS на ней ноль по построению.
 *
 *  Фраза поверх кадра — одна, из текста продукта. Под ней градиент до
 *  rgba(0,0,0,.55): без него белый текст на светлом углу снимка пропадает. */
export function PhotoBand({
  theme,
  scene,
  tall = false,
  phrase,
  narrowTheme,
  priority = false,
}: {
  /** тема подборки: `table`, `guests`, `menu`, `cafe`, `kitchen`, `interior` */
  theme?: string;
  /** ключ сцены из `scenes.ts`; задан — полоса держит сцену, а не фотографию */
  scene?: string;
  /** высокая полоса под сцену с устройством (70dvh) вместо обычной (60dvh) */
  tall?: boolean;
  /** одна фраза белым в нижнем левом углу */
  phrase?: string;
  /** другой кадр той же сцены для узкого экрана: горизонтальный снимок
   *  в вертикальной полосе телефона режется до неузнаваемости */
  narrowTheme?: string;
  priority?: boolean;
}) {
  const shot = scene ? sceneFor(scene) : undefined;
  const photo: Photo | undefined = shot ?? (theme ? photoFor(theme) : undefined);
  const narrow = !shot && narrowTheme ? photoFor(narrowTheme) : undefined;
  const wide = (src: string) => src.replace(/\.webp$/, "-2400.webp");
  const small = (src: string) => src.replace(/\.webp$/, "-800.webp");
  const set = (p: Photo) => `${small(p.src)} 800w, ${p.src} 1200w, ${wide(p.src)} 2400w`;
  const frame = scene ? FRAME[scene] : undefined;
  const height = frame ? frame.height : tall ? "h-[54dvh] lg:h-[70dvh]" : "h-[46dvh] lg:h-[60dvh]";

  return (
    <section
      className={`relative z-0 w-full overflow-hidden ${height} ${
        photo ? "bg-ink" : "bg-paper-edge"
      }`}
    >
      {photo && (
        <picture className="block">
          {narrow && <source media="(max-width: 767px)" srcSet={set(narrow)} sizes="100vw" />}
          <img
          src={photo.src}
          srcSet={set(photo)}
          sizes="100vw"
          width={photo.width}
          height={photo.height}
          alt={photo.alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          style={frame ? { objectPosition: frame.position } : undefined}
          className="absolute inset-0 block h-full w-full object-cover"
        />
        </picture>
      )}

      {phrase && (
        <>
          {photo && (
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-b from-transparent to-[rgba(0,0,0,0.55)]" />
          )}
          <p
            className={`text-h2 absolute bottom-6 left-6 m-0 max-w-[22ch] lg:bottom-10 lg:left-10 ${
              photo ? "text-paper" : "text-ink"
            }`}
          >
            {phrase}
          </p>
        </>
      )}
    </section>
  );
}

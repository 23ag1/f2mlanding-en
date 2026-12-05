import { type ProductShot as Shot } from "../../products";

/** Кадр продукта: снимок приложения в рамке устройства плюс подпись.
 *
 *  Кадры сняты с самих приложений на моковых данных — `waiter` на телефоне,
 *  панель управления на ноутбуке. Рамки устройств — бесплатные мокапы
 *  ls.graphics (лицензия разрешает коммерческое использование и правку).
 *
 *  Почему обычный `img`, а не `next/image`: сайт собирается статическим
 *  экспортом с `images.unoptimized`, и компонент Next не даёт здесь ничего,
 *  кроме лишнего килобайта. Плотный экран получает файл `-2x` через `srcSet`.
 *
 *  На телефоне широкий кадр подменяется своим. Экран ноутбука шириной 1440
 *  логических пикселей в полосу 390 не влезает никаким масштабом: при 0.27
 *  четырнадцатый кегль превращается в четыре пикселя каши. Поэтому для узкой
 *  ширины снят отдельный кадр — кусок того же интерфейса, но крупно.
 *
 *  Потолка высоты у кадра нет. Он был — и обрезал устройство нижним краем:
 *  у ноутбука уходила за границу подставка, у телефона нижняя кромка. Размер
 *  задаётся шириной кадра, а корпус всегда виден целиком и с равными полями. */
/** Сам снимок без подписи: `picture` с плотным вариантом и узким кадром.
 *
 *  Вынесен отдельно, потому что кадр встречается не только в фигуре с
 *  подписью: в паре телефонов и в сцене на столе рядом с ним стоит плашка
 *  результата, и обёртка нужна своя. */
export function ShotImage({
  shot,
  priority = false,
  narrow = true,
  className = "",
}: {
  shot: Shot;
  priority?: boolean;
  /** подменять кадр узким на телефоне. Нет — если блок и так спрятан до lg. */
  narrow?: boolean;
  className?: string;
}) {
  const retina = (src: string) => src.replace(".webp", "-2x.webp");
  return (
    <picture className="block w-full">
      {narrow && shot.narrow && (
        <source
          media="(max-width: 767px)"
          srcSet={`${shot.narrow.src} 1x, ${retina(shot.narrow.src)} 2x`}
          width={shot.narrow.width}
          height={shot.narrow.height}
        />
      )}
      <img
        src={shot.src}
        srcSet={`${shot.src} 1x, ${retina(shot.src)} 2x`}
        width={shot.width}
        height={shot.height}
        alt={shot.alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
        className={`block h-auto w-full object-contain ${className}`}
      />
    </picture>
  );
}

export function ProductShot({
  shot,
  priority = false,
  className = "",
  caption = true,
  cap = "",
}: {
  shot: Shot;
  priority?: boolean;
  className?: string;
  /** Подпись под кадром. В главе её нет: рядом стоит фраза о продукте, и
   *  вторая строка про то же самое — это повтор и лишние сорок пикселей. */
  caption?: boolean;
  /** Потолок высоты кадра на десктопе. В главе ниже, чем на странице продукта:
   *  там кадр — якорь всего экрана, здесь — половина разворота. */
  cap?: string;
}) {
  return (
    <figure className={`m-0 flex flex-col items-center gap-3 ${className}`}>
      {/* Ширина живёт на обёртке, а не на `img`. `picture` — строчный элемент
          по умолчанию, и `w-full` внутри него мерился от схлопнутой в ноль
          строки: до загрузки картинка занимала нулевую высоту, а приезжала —
          двигала полосу (CLS 0.046 на витрине, где кадры грузятся отложенно).
          Блочная обёртка с той же предельной шириной отдаёт место сразу. */}
      <div className="block w-full" style={{ maxWidth: `${shot.width}px` }}>
        <ShotImage shot={shot} priority={priority} className={cap} />
      </div>
      {/* Ширина подписи — в пикселях, а не в `ch`, и высота под две строки
          зарезервирована. Единица `ch` считается от текущего шрифта: пока
          Golos Text не приехал, 62ch мерились запасной гарнитурой, подпись
          укладывалась в другое число строк, и на подмене шрифта витрина
          дёргалась — CLS 0.046 ровно на этом узле. С фиксированной шириной и
          заранее отданной высотой смена шрифта ничего не двигает. */}
      {caption && (
        <figcaption className="text-label m-0 min-h-[34px] max-w-[42ch] px-4 text-center text-ink-2">
          {shot.caption}
        </figcaption>
      )}
    </figure>
  );
}

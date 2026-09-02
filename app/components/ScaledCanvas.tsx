type ScaledCanvasProps = {
  /** Ширина макетного холста (ширина фрейма в Figma). */
  width: number;
  /** Высота макетного холста. */
  height: number;
  className?: string;
  children: React.ReactNode;
};

/**
 * Холст фиксированного размера (в координатах макета), который масштабируется
 * под ширину родителя с сохранением пропорций. Позволяет переносить
 * абсолютные координаты Figma один в один.
 *
 * Масштаб считается ТОЛЬКО средствами CSS — через container query units.
 * Раньше это делал useLayoutEffect, и до гидрации холст рисовался в масштабе
 * 1:1: первый кадр выглядел «приближенным», а затем скачком уменьшался.
 * Теперь верный масштаб есть уже в первом кадре, до всякого JS.
 */
export function ScaledCanvas({
  width,
  height,
  className = "",
  children,
}: ScaledCanvasProps) {
  return (
    <div
      className={className}
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: `${width} / ${height}`,
        containerType: "inline-size",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width,
          height,
          transform: `scale(calc(100cqw / ${width}px))`,
          transformOrigin: "top left",
          // Холст ужимается дробным коэффициентом (на 1280 это 0.667). При
          // DPR 1 браузер округляет позиции глифов и съедает пробелы:
          // «Для клиента» рендерилось как «Дляклиента». geometricPrecision
          // запрещает это округление.
          textRendering: "geometricPrecision",
        }}
      >
        {children}
      </div>
    </div>
  );
}

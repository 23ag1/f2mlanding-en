import pathlib, re
p = pathlib.Path("/var/www/f2m/app/components/HeroCarousel.tsx")
s = p.read_text(encoding="utf-8")

# 1. Кольцо: у каждого слота свой угол разворота и размытие на дальних planах
s = s.replace('type Slot = { x: number; y: number; w: number; h: number; opacity: number };',
              'type Slot = { x: number; y: number; w: number; h: number; opacity: number; rot: number; blur: number };')
s = s.replace('  { x: 170, y: 920, w: 24, h: 170, opacity: 0 }, // буфер слева',
              '  { x: 170, y: 920, w: 24, h: 170, opacity: 0, rot: 58, blur: 6 }, // буфер слева')
s = s.replace('  { x: 303, y: 884, w: 32.7, h: 180.7, opacity: 0.55 },',
              '  { x: 303, y: 884, w: 32.7, h: 180.7, opacity: 0.55, rot: 48, blur: 3 },')
s = s.replace('  { x: 405.7, y: 835, w: 116.6, h: 213.5, opacity: 0.62 },',
              '  { x: 405.7, y: 835, w: 116.6, h: 213.5, opacity: 0.62, rot: 34, blur: 1.5 },')
s = s.replace('  { x: 592.3, y: 806, w: 164, h: 203, opacity: 0.68 },',
              '  { x: 592.3, y: 806, w: 164, h: 203, opacity: 0.68, rot: 18, blur: 0.5 },')
s = s.replace('  { x: 823.5, y: 795.3, w: 273, h: 206.7, opacity: 1 }, // центр (823.5+136.5=960)',
              '  { x: 823.5, y: 795.3, w: 273, h: 206.7, opacity: 1, rot: 0, blur: 0 }, // центр (823.5+136.5=960)')
s = s.replace('  { x: 1163.7, y: 806, w: 164, h: 203, opacity: 0.68 },',
              '  { x: 1163.7, y: 806, w: 164, h: 203, opacity: 0.68, rot: -18, blur: 0.5 },')
s = s.replace('  { x: 1397.7, y: 835, w: 116.6, h: 213.5, opacity: 0.62 },',
              '  { x: 1397.7, y: 835, w: 116.6, h: 213.5, opacity: 0.62, rot: -34, blur: 1.5 },')
s = s.replace('  { x: 1584.3, y: 884, w: 32.7, h: 180.7, opacity: 0.55 },',
              '  { x: 1584.3, y: 884, w: 32.7, h: 180.7, opacity: 0.55, rot: -48, blur: 3 },')
s = s.replace('  { x: 1726, y: 920, w: 24, h: 170, opacity: 0 }, // буфер справа',
              '  { x: 1726, y: 920, w: 24, h: 170, opacity: 0, rot: -58, blur: 6 }, // буфер справа')

# 2. Автолистание: карусель идёт сама, пауза после ручного взаимодействия
s = s.replace('  const go = useCallback((delta: number) => setIndex((i) => i + delta), []);',
'''  const go = useCallback((delta: number) => setIndex((i) => i + delta), []);

  // Пауза после ручного взаимодействия: если гость сам листает или ведёт
  // курсор по карусели, автопрокрутка не мешает и возвращается позже.
  const [paused, setPaused] = useState(false);
  const resume = useRef<number | undefined>(undefined);
  const holdAuto = useCallback(() => {
    setPaused(true);
    window.clearTimeout(resume.current);
    resume.current = window.setTimeout(() => setPaused(false), 9000);
  }, []);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setIndex((i) => i + 1), 4200);
    return () => window.clearInterval(id);
  }, [paused]);''')
s = s.replace('import { useCallback, useRef, useState } from "react";',
              'import { useCallback, useEffect, useRef, useState } from "react";')

# 3. Ручное взаимодействие ставит автопрокрутку на паузу
s = s.replace('      onPointerDown={onPointerDown}', '      onPointerDown={(e) => {\n        holdAuto();\n        onPointerDown(e);\n      }}\n      onMouseEnter={holdAuto}')
s = s.replace('''        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);''','''        if (e.key === "ArrowLeft") {
          holdAuto();
          go(-1);
        }
        if (e.key === "ArrowRight") {
          holdAuto();
          go(1);
        }''')
s = s.replace('              if (!isCenter && s.opacity > 0) go(slotIndex - CENTER);',
              '              if (!isCenter && s.opacity > 0) {\n                holdAuto();\n                go(slotIndex - CENTER);\n              }')

# 4. Кольцо: перспектива на контейнере, разворот и размытие у карточек
s = s.replace('      className="absolute inset-0 touch-pan-y select-none"',
              '      className="absolute inset-0 touch-pan-y select-none [perspective:1600px] [perspective-origin:50%_60%]"')
s = s.replace('''              opacity: s.opacity,''','''              opacity: s.opacity,
              // разворот по кольцу и лёгкое размытие дальних планов:
              // карточки не просто едут вбок, а уходят вглубь сцены
              transform: `rotateY(${s.rot}deg)`,
              transformOrigin: "50% 50%",
              filter: s.blur ? `blur(${s.blur}px)` : undefined,''')
s = s.replace('''              transition: jumping
                ? "none"
                : "left 520ms cubic-bezier(0.22,0.61,0.36,1), top 520ms cubic-bezier(0.22,0.61,0.36,1), width 520ms cubic-bezier(0.22,0.61,0.36,1), height 520ms cubic-bezier(0.22,0.61,0.36,1), opacity 380ms linear",''',
'''              transition: jumping
                ? "none"
                : "left 620ms cubic-bezier(0.22,0.61,0.36,1), top 620ms cubic-bezier(0.22,0.61,0.36,1), width 620ms cubic-bezier(0.22,0.61,0.36,1), height 620ms cubic-bezier(0.22,0.61,0.36,1), transform 620ms cubic-bezier(0.22,0.61,0.36,1), filter 620ms linear, opacity 520ms ease-out",''')
p.write_text(s, encoding="utf-8")
print("карусель: кольцо и автолистание")

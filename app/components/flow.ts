/** Перенос материи из одного корпуса в другой.
 *
 *  Корпус рассыпается на частицы и собирается из них в следующий. Частицы —
 *  это пиксели самого рендера, а не нарисованные точки: они разлетаются с тем
 *  цветом, который у корпуса и был, поэтому эффект остаётся в палитре страницы
 *  и не превращается в светящуюся «биг-дату».
 *
 *  Переход ведёт прокрутка, а не таймер: положение между двумя главами и есть
 *  его прогресс. Остановились на середине — частицы замерли на середине;
 *  отмотали — пошли обратно. Никакой собственной длительности у него нет.
 */

/** Цвет бумаги страницы (--color-paper): к нему выцветает материя в пути. */
const PAPER = 250;

const CELL = 3; //  шаг выборки в пикселях макета
const GRAINS = 30000; //  потолок числа частиц
const SPRITE = 48; //  сторона спрайта частицы

export type Pack = {
  grains: Grain[];
  w: number;
  h: number;
  ca: [number, number];
  cb: [number, number];
};

type Grain = {
  ax: number; ay: number; bx: number; by: number;
  ar: number; ag: number; ab: number;
  br: number; bg: number; bb: number;
  alpha: number;
  /** доля пути, на которой частица отрывается от корпуса */
  t0: number;
  span: number;
  scale: number;
  /** смещение поперёк цепочки: −0.5…0.5 толщины */
  side: number;
};

type Dot = { x: number; y: number; r: number; g: number; b: number; a: number };

/** Спрайт частицы: круг с мягким краем.
 *
 *  Квадратные fillRect давали пиксельную кашу — на светлой бумаге видна
 *  решётка, и это выглядит как артефакт, а не как материал. Круг с падением
 *  к краю рисуется тем же числом вызовов, но сходится в ровную поверхность,
 *  когда частицы стоят на местах, и в чистую линию, когда летят. */
function makeSprite(): HTMLCanvasElement {
  const cv = document.createElement("canvas");
  cv.width = cv.height = SPRITE;
  const g = cv.getContext("2d")!;
  const rad = g.createRadialGradient(
    SPRITE / 2, SPRITE / 2, 0, SPRITE / 2, SPRITE / 2, SPRITE / 2);
  rad.addColorStop(0.0, "rgba(255,255,255,1)");
  rad.addColorStop(0.62, "rgba(255,255,255,1)");
  rad.addColorStop(0.86, "rgba(255,255,255,0.72)");
  rad.addColorStop(1.0, "rgba(255,255,255,0)");
  g.fillStyle = rad;
  g.fillRect(0, 0, SPRITE, SPRITE);
  return cv;
}

/** Пиксели картинки, прорежённые до сетки частиц. */
function sample(img: HTMLImageElement, w: number, h: number): Dot[] {
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const c = off.getContext("2d", { willReadFrequently: true })!;
  c.drawImage(img, 0, 0, w, h);
  const d = c.getImageData(0, 0, w, h).data;
  const out: Dot[] = [];
  for (let y = 0; y < h; y += CELL)
    for (let x = 0; x < w; x += CELL) {
      const i = (y * w + x) * 4;
      if (d[i + 3] < 24) continue;
      out.push({ x, y, r: d[i], g: d[i + 1], b: d[i + 2], a: d[i + 3] / 255 });
    }
  return out;
}

/** Прореживание до потолка.
 *
 *  Брать каждую n-ю нельзя: выборка идёт построчно, и равномерный шаг попадает
 *  в резонанс с сеткой — по корпусу идут полосы и он выглядит дырявым. Выбор
 *  по хешу координат разбрасывает пропуски равномерно и без рисунка, оставаясь
 *  при этом стабильным между кадрами. */
function thin(list: Dot[], cap: number): Dot[] {
  if (list.length <= cap) return list;
  const keep = cap / list.length;
  return list.filter((q) => {
    const h = Math.abs(Math.sin(q.x * 127.1 + q.y * 311.7) * 43758.5453) % 1;
    return h < keep;
  });
}

/** Пара корпусов, подготовленная к переносу.
 *
 *  Частицы считаются один раз на пару и потом только перерисовываются: на
 *  прокрутке пересчитывать выборку нельзя, это заметно рвёт движение. */
export function prepare(
  from: HTMLImageElement, to: HTMLImageElement, w: number, h: number,
): Pack {
  const src = thin(sample(from, w, h), GRAINS);
  const dst = thin(sample(to, w, h), GRAINS);
  const n = Math.min(src.length, dst.length);

  const mid = (list: Dot[]): [number, number] => {
    const s = list.reduce((acc, q) => [acc[0] + q.x, acc[1] + q.y], [0, 0]);
    return [s[0] / list.length, s[1] / list.length];
  };

  // Сопоставление по порядку вдоль оси переноса. Если частица i уходит к
  // частице i в произвольном порядке выборки, пути перехлёстываются и на
  // сборке получаются полосы. Отсортировав оба набора по одной оси, получаем
  // поток без пересечений: что ушло первым — первым и легло. Ось горизонтальна
  // потому, что корпуса на время переноса разъезжаются по горизонтали.
  const bySpan = (list: Dot[]) =>
    list
      .map((q, i) => ({ i, k: q.x + q.y * 0.35 }))
      .sort((p1, p2) => p1.k - p2.k)
      .map((o) => list[o.i]);
  const A = bySpan(src);
  const B = bySpan(dst);

  const grains: Grain[] = [];
  for (let i = 0; i < n; i++) {
    const a = A[Math.floor((i * A.length) / n)];
    const b = B[Math.floor((i * B.length) / n)];
    // Уход и сопоставление — разные вещи, и смешивать их нельзя. Если частицы
    // уходят в том же порядке, в каком спарены, силуэт съедается клином и
    // корпус на глазах деформируется. Сопоставление остаётся упорядоченным,
    // чтобы пути не пересекались, а очередь на вылет раздаётся вразнобой:
    // чистый порядок съедал корпус клином, чистый шум давал ровное мерцание по
    // всей площади — смесь даёт мягкую волну с размытым краем.
    const hash = Math.abs(Math.sin(a.x * 12.9898 + a.y * 78.233) * 43758.5453) % 1;
    const front = i / n;
    // Порог 0.08: пока идёт передача от картинки к холсту, корпус обязан быть
    // целым, иначе в перетекании видно, что одна из версий уже осыпается.
    const t0 = 0.08 + Math.min(0.52, front * 0.28 + hash * 0.3);
    grains.push({
      ax: a.x, ay: a.y, bx: b.x, by: b.y,
      ar: a.r, ag: a.g, ab: a.b,
      br: b.r, bg: b.g, bb: b.b,
      alpha: Math.min(a.a, b.a),
      t0,
      span: 0.42,
      scale: 0.88 + Math.random() * 0.24,
      side: Math.random() - 0.5,
    });
  }
  return { grains, w, h, ca: mid(src), cb: mid(dst) };
}

/** Рисовальщик цепочки на своём холсте. */
export class Flow {
  private ctx: CanvasRenderingContext2D;
  private sprite = makeSprite();
  /** Тот же спрайт, окрашенный: перекрашивать на каждую частицу дорого. */
  private tinted = new Map<number, HTMLCanvasElement>();

  constructor(private canvas: HTMLCanvasElement, private dpr: number) {
    this.ctx = canvas.getContext("2d", { willReadFrequently: true })!;
  }

  /** Холст в плотности экрана. Возвращает true, если размер сменился. */
  resize(w: number, h: number): boolean {
    const px = Math.round(w * this.dpr);
    if (this.canvas.width === px) return false;
    this.canvas.width = px;
    this.canvas.height = Math.round(h * this.dpr);
    return true;
  }

  clear() {
    const { width, height } = this.canvas;
    this.ctx.setTransform(1, 0, 0, 1, 0, 0);
    this.ctx.clearRect(0, 0, width, height);
  }

  private dot(r: number, g: number, b: number): HTMLCanvasElement {
    const key = ((r >> 2) << 12) | ((g >> 2) << 6) | (b >> 2); // 6 бит на канал
    const hit = this.tinted.get(key);
    if (hit) return hit;
    const cv = document.createElement("canvas");
    cv.width = cv.height = SPRITE;
    const c = cv.getContext("2d")!;
    c.drawImage(this.sprite, 0, 0);
    c.globalCompositeOperation = "source-in";
    c.fillStyle = `rgb(${r},${g},${b})`;
    c.fillRect(0, 0, SPRITE, SPRITE);
    this.tinted.set(key, cv);
    return cv;
  }

  /** Кадр переноса при прокрутке p (0 — первый корпус, 1 — второй).
   *
   *  Частицы не летят каждая своим курсом — это давало облако. Они сходятся в
   *  одну линию, идут по ней вереницей и на том конце расходятся по местам
   *  нового корпуса. Чтобы цепочке было где пройти, корпуса на время переноса
   *  разъезжаются: уходящий смещается влево, приходящий подходит справа, и
   *  между ними открывается участок, который цепочка и пересекает. */
  draw(pack: Pack, p: number, k: number) {
    const { grains, w, h, ca, cb } = pack;
    const ctx = this.ctx;
    // Частицы живут в координатах самого рендера, а не в пикселях на странице:
    // иначе их число и размер зависели бы от ширины колонки, и на узком экране
    // корпус рассыпался бы в редкую сыпь вместо плотной материи. Масштаб до
    // размера на странице берёт на себя матрица холста — вместе с плотностью
    // экрана, одним и тем же умножением.
    ctx.setTransform(this.dpr * k, 0, 0, this.dpr * k, 0, 0);
    ctx.clearRect(0, 0, w, h);

    // Разъезд корпусов сглажен на концах. Линейный ход означал, что уже на
    // первых процентах перехода частицы стоят в стороне от чёткой картинки,
    // которая ещё видна, — и на краях был виден двойной контур. У сглаженной
    // кривой производная на концах нулевая: в момент передачи обе версии
    // стоят в одном месте с точностью до пары пикселей.
    const ease = p * p * (3 - 2 * p);
    const gap = w * 0.4;
    const offA = -gap * ease; //  уходящий уезжает влево
    const offB = gap * (1 - ease); //  приходящий подходит справа

    const t0x = ca[0] + offA;
    const t0y = ca[1];
    const t1x = cb[0] + offB;
    const t1y = cb[1];
    let nx = t1y - t0y;
    let ny = -(t1x - t0x);
    const nl = Math.hypot(nx, ny) || 1;
    nx /= nl;
    ny /= nl;
    const thick = Math.min(h * 0.085, 40);

    const size = CELL * 2.45; //  перекрытие: на местах даёт сплошную поверхность
    for (const g of grains) {
      let u = (p - g.t0) / g.span;
      u = u <= 0 ? 0 : u >= 1 ? 1 : u;
      const e = u * u * (3 - 2 * u);

      const fx = g.ax + offA + (g.bx + offB - (g.ax + offA)) * e;
      const fy = g.ay + (g.by - g.ay) * e;

      const lx = t0x + (t1x - t0x) * e + nx * g.side * thick;
      const ly = t0y + (t1y - t0y) * e + ny * g.side * thick;

      // Притяжение к линии: ноль на концах, единица в середине пути.
      const k = Math.sin(Math.PI * u);
      const pull = k * k;
      const x = fx + (lx - fx) * pull;
      const y = fy + (ly - fy) * pull;

      // Цвет переливается через середину, а не переключается скачком.
      const m = u < 0.32 ? 0 : u > 0.68 ? 1 : (u - 0.32) / 0.36;
      const mm = m * m * (3 - 2 * m);
      let cr = g.ar + (g.br - g.ar) * mm;
      let cg = g.ag + (g.bg - g.ag) * mm;
      let cb2 = g.ab + (g.bb - g.ab) * mm;

      // В полёте материя теряет цвет. Оторвавшись от корпуса, частица сначала
      // обесцвечивается до собственной светлоты, потом выцветает к бумаге — и
      // набирает цвет обратно, ложась в новый корпус. Чёрная масса, идущая
      // через светлый кадр, была тяжёлой и глушила всё вокруг; выцветающая
      // читается как материя в пути, а не как предмет поперёк страницы.
      const fade = Math.pow(k, 0.65);
      const grey = 0.2126 * cr + 0.7152 * cg + 0.0722 * cb2;
      cr += (grey - cr) * fade;
      cg += (grey - cg) * fade;
      cb2 += (grey - cb2) * fade;
      const pale = PAPER * 0.88; //  не до самой бумаги, иначе пропадёт
      cr += (pale - cr) * fade;
      cg += (pale - cg) * fade;
      cb2 += (pale - cb2) * fade;

      // Летящая материя реже лежащей: сплошная полоса поперёк кадра читается
      // плитой, а не потоком.
      const sc = size * (1 - 0.42 * k) * g.scale;
      ctx.globalAlpha = g.alpha * (1 - 0.12 * k);
      ctx.drawImage(
        this.dot(Math.round(cr), Math.round(cg), Math.round(cb2)),
        x - sc / 2 + CELL / 2, y - sc / 2 + CELL / 2, sc, sc);
    }
  }
}

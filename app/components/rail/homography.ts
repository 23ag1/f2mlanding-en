/** Перспектива по четырём углам.
 *
 *  Экран у 3D-рендера залит чёрным, а снимок интерфейса кладётся поверх
 *  средствами страницы. Простым масштабированием тут не обойтись: экран стоит
 *  под углом, и прямоугольник снимка должен лечь в четырёхугольник рамки. Это
 *  восемь коэффициентов проективного преобразования — ровно то, что понимает
 *  css-функция matrix3d.
 */

export type Quad = [number, number][];

/** Матрица matrix3d, отображающая прямоугольник w×h в четыре точки. */
export function homography(
  w: number, h: number, tl: number[], tr: number[], br: number[], bl: number[],
): number[] {
  const src = [[0, 0], [w, 0], [w, h], [0, h]];
  const dst = [tl, tr, br, bl];
  const A: number[][] = [];
  const b: number[] = [];
  for (let i = 0; i < 4; i++) {
    const [x, y] = src[i];
    const [u, v] = dst[i];
    A.push([x, y, 1, 0, 0, 0, -u * x, -u * y]);
    b.push(u);
    A.push([0, 0, 0, x, y, 1, -v * x, -v * y]);
    b.push(v);
  }
  const s = solve(A, b);
  return [s[0], s[3], 0, s[6], s[1], s[4], 0, s[7], 0, 0, 1, 0, s[2], s[5], 0, 1];
}

/** Гаусс с выбором ведущего элемента: система 8×8, без изысков. */
function solve(A: number[][], b: number[]): number[] {
  const n = b.length;
  const M = A.map((row, i) => [...row, b[i]]);
  for (let i = 0; i < n; i++) {
    let p = i;
    for (let r = i + 1; r < n; r++)
      if (Math.abs(M[r][i]) > Math.abs(M[p][i])) p = r;
    [M[i], M[p]] = [M[p], M[i]];
    for (let r = 0; r < n; r++) {
      if (r === i || !M[i][i]) continue;
      const f = M[r][i] / M[i][i];
      for (let c = i; c <= n; c++) M[r][c] -= f * M[i][c];
    }
  }
  return M.map((row, i) => row[n] / row[i]);
}

/** Готовая строка transform для накладки снимка на экран устройства.
 *
 *  `quad` задан в координатах кадра рендера, `k` — во сколько раз кадр показан
 *  на странице меньше своего размера. */
export function screenTransform(
  quad: Quad, k: number, shotW: number, shotH: number,
): string {
  const [tl, tr, br, bl] = quad.map(([x, y]) => [x * k, y * k]);
  return `matrix3d(${homography(shotW, shotH, tl, tr, br, bl).join(",")})`;
}

// Покадровая запись страницы в ровные 60 кадров в секунду.
//
// Время страницы стоит (lib/vclock.js), сценарий сдвигает его ровно на кадр,
// дожидается, пока страница дорисует (запросы, React), и снимает экран через
// CDP. Кадры идут трубой прямо в ffmpeg — на диск ложится только мастер-видео
// почти без потерь. Сколько бы ни шёл один снимок, в ролике между соседними
// кадрами ровно 1/60 с времени приложения.
import { spawn } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
export const VCLOCK = readFileSync(`${here}vclock.js`, "utf8");

/** Скрипт для addInitScript: настройки часов и сами часы. */
export const clockScript = (cfg = {}) => `window.__VT_CFG = ${JSON.stringify(cfg)};\n${VCLOCK}`;

export const ease = {
  linear: (u) => u,
  inOut: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  // Мягкий разгон и торможение без «полки» посередине — для прокрутки и указателя.
  inOutSine: (u) => -(Math.cos(Math.PI * u) - 1) / 2,
  out: (u) => 1 - Math.pow(1 - u, 3),
};

/** Сколько запросов страницы ещё в пути: кадр не снимаем, пока данные не пришли. */
function trackNetwork(page) {
  const live = new Set();
  const skip = (r) => r.resourceType() === "eventsource" || r.resourceType() === "websocket" || /\/events(\?|$)/.test(r.url());
  page.on("request", (r) => { if (!skip(r)) live.add(r); });
  const done = (r) => live.delete(r);
  page.on("requestfinished", done);
  page.on("requestfailed", done);
  return {
    async idle(timeout = 4000) {
      const t0 = Date.now();
      while (live.size && Date.now() - t0 < timeout) await new Promise((r) => setTimeout(r, 5));
      return live.size === 0;
    },
  };
}

export class Recorder {
  /**
   * @param {import('playwright').Page} page
   * @param {{ out: string, fps?: number, size: [number, number], crf?: number }} opts
   */
  constructor(page, opts) {
    this.page = page;
    this.fps = opts.fps ?? 60;
    this.dt = 1000 / this.fps;
    this.out = opts.out;
    this.size = opts.size;
    this.crf = opts.crf ?? 6;
    this.frames = 0;
    this.net = trackNetwork(page);
    this.guard = opts.guard ?? null; // (text) => string | null: стоп-слова в кадре
    this.guardEvery = opts.guardEvery ?? 15;
  }

  async start() {
    this.cdp = await this.page.context().newCDPSession(this.page);
    const [w, h] = this.size;
    // Мастер: почти без потерь, 4:4:4 — из него потом кодируется ролик и постер.
    this.ff = spawn("ffmpeg", [
      "-y", "-loglevel", "error",
      "-f", "image2pipe", "-framerate", String(this.fps), "-i", "-",
      "-vf", `scale=${w}:${h}:flags=lanczos`,
      "-c:v", "libx264", "-preset", "veryfast", "-crf", String(this.crf), "-pix_fmt", "yuv444p",
      "-g", "60", this.out,
    ], { stdio: ["pipe", "inherit", "inherit"] });
    this.ffDone = new Promise((res, rej) => this.ff.on("close", (c) => (c === 0 ? res() : rej(new Error(`ffmpeg ${c}`)))));
    await this.page.evaluate(() => window.__vt.freeze());
    await this.settle();
  }

  async settle() {
    await this.net.idle();
    await this.page.evaluate(async () => { await window.__vt.tick(); await window.__vt.tick(); window.__vt.sync(); });
  }

  async shot() {
    const { data } = await this.cdp.send("Page.captureScreenshot", { format: "png", optimizeForSpeed: true });
    const buf = Buffer.from(data, "base64");
    if (!this.ff.stdin.write(buf)) await new Promise((r) => this.ff.stdin.once("drain", r));
    this.frames++;
    if (this.guard && this.frames % this.guardEvery === 1) {
      const text = await this.page.evaluate(() => document.body.innerText);
      const bad = this.guard(text);
      if (bad) throw new Error(`в кадре ${this.frames} запрещённое: ${bad}`);
    }
  }

  /** Один кадр: время вперёд, дождаться страницы, снять. */
  async frame(beforeShot) {
    await this.page.evaluate((dt) => window.__vt.advance(dt), this.dt);
    if (beforeShot) await beforeShot();
    await this.settle();
    await this.shot();
  }

  /** Держать кадр ms миллисекунд (время приложения идёт: анимации доигрывают). */
  async hold(ms) {
    const n = Math.round(ms / this.dt);
    for (let i = 0; i < n; i++) await this.frame();
  }

  /** ms миллисекунд, на каждом кадре step(u) с u от 0 до 1 по кривой ease. */
  async during(ms, step, curve = ease.inOutSine) {
    const n = Math.max(1, Math.round(ms / this.dt));
    for (let i = 1; i <= n; i++) await this.frame(() => step(curve(i / n), i / n));
  }

  /** Плавно провести указатель (невидимый) — для наведений на графиках. */
  async glide(from, to, ms, curve = ease.inOutSine) {
    await this.during(ms, (u) => this.page.mouse.move(from[0] + (to[0] - from[0]) * u, from[1] + (to[1] - from[1]) * u), curve);
  }

  /** Прокрутка контейнера (или страницы) с разгоном и торможением. */
  async scroll(selector, toTop, ms, curve = ease.inOutSine) {
    const from = await this.page.evaluate((s) => (s ? document.querySelector(s) : document.scrollingElement).scrollTop, selector);
    await this.during(ms, (u) => this.page.evaluate(([s, y]) => {
      (s ? document.querySelector(s) : document.scrollingElement).scrollTop = y;
    }, [selector, from + (toTop - from) * u]), curve);
  }

  async finish() {
    this.ff.stdin.end();
    await this.ffDone;
    await this.cdp.detach().catch(() => {});
    return { frames: this.frames, seconds: +(this.frames / this.fps).toFixed(2) };
  }
}

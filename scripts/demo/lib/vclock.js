// Управляемое время страницы для покадровой записи.
//
// Встраивается в страницу до её собственных скриптов (addInitScript). Пока идёт
// подготовка, время течёт как обычно («живой» режим). На записи сценарий
// замораживает его (`__vt.freeze()`) и дальше двигает сам — ровно на 1/60 с за
// кадр (`__vt.advance(ms)`), сколько бы ни шёл снимок экрана. Так анимации
// приложения (счётчики на requestAnimationFrame, CSS-переходы, таймеры) попадают
// в ролик целиком и без пропусков, а не с той частотой, какую браузер успел
// отдать под нагрузкой.
//
// Что подменено: Date, performance.now, setTimeout/setInterval,
// requestAnimationFrame, requestIdleCallback. CSS-анимации и переходы (и всё, что
// видно через document.getAnimations) ставятся на паузу и каждому кадру
// выставляется своё время. Плавная прокрутка (behavior: "smooth") идёт тоже по
// этим часам — иначе браузер прокручивал бы её в настоящем времени.
//
// Настройки — window.__VT_CFG до этого скрипта: { wall: "2026-11-19T19:40:00+03:00" }
// фиксирует дату на экране.
(() => {
  if (window.__vt) return;
  const cfg = window.__VT_CFG || {};
  const RD = Date;
  const rNow = performance.now.bind(performance);
  const rSetTimeout = window.setTimeout.bind(window);
  const rSetInterval = window.setInterval.bind(window);
  const rRAF = window.requestAnimationFrame.bind(window);
  const RMC = window.MessageChannel;

  const wall0 = cfg.wall ? RD.parse(cfg.wall) : RD.now();
  const epoch = wall0 - rNow();
  let mode = "real";
  let vBase = rNow();
  let rBase = vBase;
  let vnow = vBase;
  const now = () => (mode === "real" ? vBase + (rNow() - rBase) : vnow);

  // ---------- таймеры ----------
  const timers = new Map();
  let seq = 1;
  const call = (fn, args) => {
    try {
      if (typeof fn === "function") fn(...args);
      else (0, eval)(String(fn));
    } catch (e) {
      rSetTimeout(() => { throw e; });
    }
  };
  const addTimer = (fn, ms, args, repeat) => {
    const id = seq++;
    const d = Math.max(0, Number(ms) || 0);
    timers.set(id, { id, at: now() + d, d, fn, args, repeat });
    return id;
  };
  const nextDue = (upTo) => {
    let best = null;
    for (const t of timers.values()) {
      if (t.at <= upTo && (!best || t.at < best.at || (t.at === best.at && t.id < best.id))) best = t;
    }
    return best;
  };
  const fire = (t) => {
    if (t.repeat) t.at += Math.max(4, t.d);
    else timers.delete(t.id);
    call(t.fn, t.args);
  };
  window.setTimeout = (fn, ms, ...args) => addTimer(fn, ms, args, false);
  window.setInterval = (fn, ms, ...args) => addTimer(fn, ms, args, true);
  window.clearTimeout = window.clearInterval = (id) => { timers.delete(id); };

  // ---------- кадры ----------
  let rafs = new Map();
  let rafSeq = 1;
  window.requestAnimationFrame = (cb) => { const id = rafSeq++; rafs.set(id, cb); return id; };
  window.cancelAnimationFrame = (id) => { rafs.delete(id); };
  const runRaf = (ts) => {
    const list = rafs;
    rafs = new Map();
    for (const cb of list.values()) call(cb, [ts]);
  };
  window.requestIdleCallback = (cb) => addTimer(() => cb({ didTimeout: false, timeRemaining: () => 8 }), 1, [], false);
  window.cancelIdleCallback = (id) => { timers.delete(id); };

  // ---------- часы ----------
  function VDate(...a) {
    if (!new.target) return new RD(epoch + now()).toString();
    return a.length ? new RD(...a) : new RD(Math.round(epoch + now()));
  }
  VDate.prototype = RD.prototype;
  VDate.now = () => Math.round(epoch + now());
  VDate.parse = RD.parse;
  VDate.UTC = RD.UTC;
  Object.defineProperty(VDate, "name", { value: "Date" });
  window.Date = VDate;
  Object.defineProperty(performance, "now", { value: now, configurable: true, writable: true });

  // ---------- CSS-анимации и переходы ----------
  const seen = new WeakMap();
  const syncAnims = () => {
    if (mode !== "step") return;
    for (const a of document.getAnimations()) {
      let s = seen.get(a);
      if (!s) {
        const rate = a.playbackRate || 1;
        const end = a.effect ? a.effect.getComputedTiming().endTime : 0;
        // Новая анимация начинается с этого кадра, сколько бы настоящего времени ни прошло.
        s = { v0: vnow, c0: rate >= 0 ? 0 : end, rate, done: false };
        seen.set(a, s);
        try { a.pause(); } catch { /* анимация уже снята */ }
      }
      if (s.done) continue;
      const end = a.effect ? a.effect.getComputedTiming().endTime : 0;
      let t = s.c0 + (vnow - s.v0) * s.rate;
      if (s.rate >= 0 && Number.isFinite(end) && t >= end) {
        s.done = true;
        try { a.finish(); } catch { a.currentTime = end; }
        continue;
      }
      if (s.rate < 0 && t <= 0) {
        s.done = true;
        try { a.finish(); } catch { a.currentTime = 0; }
        continue;
      }
      a.currentTime = Math.max(0, t);
    }
  };
  // Анимации, начатые до заморозки, продолжаются с того места, где были.
  const adoptRunning = () => {
    for (const a of document.getAnimations()) {
      if (seen.has(a)) continue;
      const rate = a.playbackRate || 1;
      seen.set(a, { v0: vnow, c0: Number(a.currentTime) || 0, rate, done: false });
      try { a.pause(); } catch { /* снята */ }
    }
  };

  // ---------- плавная прокрутка по этим часам ----------
  const tweens = new Set();
  const easeInOut = (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2);
  const scroller = (el) => (!el || el === window || el === document || el === document.documentElement || el === document.body ? document.scrollingElement : el);
  const tweenScroll = (el, left, top, ms) => {
    const sc = scroller(el);
    for (const tw of tweens) if (tw.sc === sc) tweens.delete(tw);
    const from = { x: sc.scrollLeft, y: sc.scrollTop };
    const to = { x: left ?? from.x, y: top ?? from.y };
    const dur = ms ?? Math.min(900, Math.max(380, Math.abs(to.y - from.y) * 0.9));
    if (mode !== "step") { sc.scrollLeft = to.x; sc.scrollTop = to.y; return; }
    tweens.add({ sc, from, to, t0: vnow, dur, ease: easeInOut });
  };
  const runTweens = () => {
    for (const tw of tweens) {
      const u = Math.min(1, (vnow - tw.t0) / tw.dur);
      const k = tw.ease(u);
      tw.sc.scrollLeft = tw.from.x + (tw.to.x - tw.from.x) * k;
      tw.sc.scrollTop = tw.from.y + (tw.to.y - tw.from.y) * k;
      if (u >= 1) tweens.delete(tw);
    }
  };
  const smoothOpts = (a, b) => {
    if (a && typeof a === "object") return a.behavior === "smooth" ? { left: a.left, top: a.top } : null;
    return null;
  };
  for (const proto of [Element.prototype, window]) {
    const orig = proto.scrollTo;
    proto.scrollTo = function (a, b) {
      const o = smoothOpts(a, b);
      if (o) return tweenScroll(this, o.left, o.top);
      return orig.call(this, a, b);
    };
    const origBy = proto.scrollBy;
    proto.scrollBy = function (a, b) {
      const o = smoothOpts(a, b);
      if (o) {
        const sc = scroller(this);
        return tweenScroll(this, o.left == null ? null : sc.scrollLeft + o.left, o.top == null ? null : sc.scrollTop + o.top);
      }
      return origBy.call(this, a, b);
    };
  }
  const origIntoView = Element.prototype.scrollIntoView;
  Element.prototype.scrollIntoView = function (arg) {
    if (!arg || typeof arg !== "object" || arg.behavior !== "smooth") return origIntoView.call(this, arg);
    // Находим, куда встал бы элемент, и едем туда по нашим часам.
    const sc = (function find(n) {
      for (let p = n.parentElement; p; p = p.parentElement) {
        const st = getComputedStyle(p);
        if (/(auto|scroll)/.test(st.overflowY) && p.scrollHeight > p.clientHeight) return p;
      }
      return document.scrollingElement;
    })(this);
    const r = this.getBoundingClientRect();
    const box = sc === document.scrollingElement ? { top: 0, height: innerHeight } : sc.getBoundingClientRect();
    const block = arg.block || "start";
    let dy = r.top - box.top;
    if (block === "center") dy -= (box.height - r.height) / 2;
    else if (block === "end") dy -= box.height - r.height;
    else if (block === "nearest") dy = r.top < box.top ? r.top - box.top : r.bottom > box.top + box.height ? r.bottom - box.top - box.height : 0;
    tweenScroll(sc, null, Math.max(0, sc.scrollTop + dy));
  };

  // ---------- живой режим: время идёт само ----------
  rSetInterval(() => {
    if (mode !== "real") return;
    const t = now();
    for (let g = 0; g < 1000; g++) {
      const due = nextDue(t);
      if (!due) break;
      fire(due);
    }
  }, 4);
  rRAF(function pump() {
    if (mode === "real") runRaf(now());
    rRAF(pump);
  });

  // Настоящая макрозадача: даёт отработать промисам и планировщику React между событиями.
  const tick = () => new Promise((r) => {
    const ch = new RMC();
    ch.port1.onmessage = () => r();
    ch.port2.postMessage(0);
  });

  window.__vt = {
    now,
    get mode() { return mode; },
    freeze() {
      if (mode === "step") return vnow;
      vnow = now();
      mode = "step";
      adoptRunning();
      return vnow;
    },
    thaw() {
      if (mode === "real") return;
      vBase = vnow;
      rBase = rNow();
      mode = "real";
      for (const a of document.getAnimations()) {
        const s = seen.get(a);
        if (s && !s.done) try { a.play(); } catch { /* снята */ }
      }
    },
    /** Сдвинуть время на ms: таймеры по порядку, затем кадр requestAnimationFrame. */
    async advance(ms) {
      const target = vnow + ms;
      for (let g = 0; g < 5000; g++) {
        const due = nextDue(target);
        if (!due) break;
        vnow = Math.max(vnow, due.at);
        fire(due);
        await tick();
      }
      vnow = target;
      runTweens();
      runRaf(vnow);
      await tick();
      syncAnims();
    },
    sync: syncAnims,
    tick,
    scrollTo: tweenScroll,
    pendingTweens: () => tweens.size,
  };
})();

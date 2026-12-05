// Проверка шкалы на собранном сайте: кегли, интерлиньяж и отступы — только из словаря
// (CLAUDE.md, «Шкала — указание владельца»). Падает с кодом 1 и печатает, где нарушение.
//
//   npm run build && node scripts/check-scale.mjs http://127.0.0.1:3421
//
// Считается видимый текст и блоки страницы; содержимое мокапов (figure[role=img]) —
// это запись экрана, в счёт не идёт. Поля, заданные формулой (`calc(`) или
// отрицательные (`[-`), — расчётный заход корпуса на тёмную полосу, геометрия, а не
// отступ: такие блоки пропускаются по классу, а не по величине.
import { existsSync } from "node:fs";

const PW = "/usr/lib/node_modules/playwright/index.mjs";
const { chromium } = await import(existsSync(PW) ? PW : "playwright");

const BASE = (process.argv[2] || "http://127.0.0.1:3421").replace(/\/$/, "");
const PAGES = ["/", "/products/", "/products/engine/", "/products/waiter/", "/products/audiences/", "/products/cdp/"];
const MIN = 14;
const SIZES = { 1440: [14, 15, 17, 28, 44, 64], 390: [14, 15, 17, 28, 30] };
const SPACE = [4, 8, 12, 16, 24, 32, 48, 64, 96, 128];

const browser = await chromium.launch();
const errors = [];
for (const width of [1440, 390]) {
  const lhBySize = new Map();
  for (const path of PAGES) {
    const page = await browser.newPage({ viewport: { width, height: width === 390 ? 844 : 900 } });
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    const found = await page.evaluate(() => {
      const out = [];
      const shown = (e) => { const r = e.getBoundingClientRect(); const s = getComputedStyle(e); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
      for (const e of document.querySelectorAll("body *")) {
        if (!shown(e) || e.closest("figure[role=img]") || e.closest("svg") || ["SCRIPT", "STYLE"].includes(e.tagName)) continue;
        const s = getComputedStyle(e);
        const where = `${e.tagName.toLowerCase()}.${String(e.className).split(/\s+/).slice(0, 4).join(".")}`;
        const text = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue.trim()).join(" ").slice(0, 24);
        if (text) out.push({ kind: "text", size: parseFloat(s.fontSize), lh: s.lineHeight, where, text });
        const geometry = /calc\(|\[-/.test(String(e.className));
        if (!geometry) for (const k of ["paddingTop", "paddingBottom", "paddingLeft", "paddingRight", "marginTop", "marginBottom", "rowGap", "columnGap"]) {
          const v = parseFloat(s[k]);
          if (v > 0) out.push({ kind: "space", value: Math.round(v * 100) / 100, prop: k, where });
        }
      }
      return out;
    });
    for (const f of found) {
      if (f.kind === "text") {
        if (f.size < MIN) errors.push(`${width} ${path}: кегль ${f.size}px меньше ${MIN} — ${f.where} «${f.text}»`);
        else if (!SIZES[width].includes(f.size)) errors.push(`${width} ${path}: кегль ${f.size}px вне шкалы ${SIZES[width].join("·")} — ${f.where} «${f.text}»`);
        const set = lhBySize.get(f.size) ?? new Map();
        if (!set.has(f.lh)) set.set(f.lh, `${path} ${f.where} «${f.text}»`);
        lhBySize.set(f.size, set);
      } else if (!SPACE.includes(f.value)) {
        errors.push(`${width} ${path}: отступ ${f.value}px (${f.prop}) вне шкалы — ${f.where}`);
      }
    }
    await page.close();
  }
  for (const [size, set] of lhBySize) {
    if (set.size > 1) errors.push(`${width}: у кегля ${size}px ${set.size} интерлиньяжа — ${[...set].map(([lh, at]) => `${lh} (${at})`).join("; ")}`);
  }
}
await browser.close();

const unique = [...new Set(errors)];
if (unique.length) {
  console.log(`Шкала нарушена: ${unique.length}`);
  for (const e of unique.slice(0, 40)) console.log("  " + e);
  process.exit(1);
}
console.log("Шкала в порядке: кегли, интерлиньяж и отступы — из словаря, минимум 14 px.");

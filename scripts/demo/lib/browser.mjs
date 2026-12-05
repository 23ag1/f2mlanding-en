// Playwright стоит глобально; в рабочей копии сайта его нет и ставить не нужно.
import { createRequire } from "node:module";
import { execSync } from "node:child_process";

export function playwright() {
  const root = process.env.PLAYWRIGHT_ROOT || execSync("npm root -g").toString().trim();
  return createRequire(`${root}/`)("playwright");
}

/** Отдать ответ стенда, переписав тело функцией fn(text) → text. */
export async function rewrite(route, fn, contentType) {
  const res = await route.fetch();
  const body = fn(await res.text());
  // Тело уже распаковано: заголовки сжатия и длины оригинала не годятся.
  const headers = Object.fromEntries(Object.entries(res.headers()).filter(([k]) => !/^(content-encoding|content-length|transfer-encoding|etag|last-modified)$/i.test(k)));
  headers["cache-control"] = "no-store";
  await route.fulfill({ status: res.status(), body, headers, ...(contentType ? { contentType } : {}) });
}

/** Ответ API из выдуманных данных. */
export const json = (route, data, status = 200) =>
  route.fulfill({ status, contentType: "application/json", body: JSON.stringify(data) });

/** Стоп-слова: возвращает первое найденное в тексте или null. */
export const guardFor = (banned) => (text) => banned.find((b) => text.includes(b)) ?? null;

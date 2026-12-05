import { PHOTOS } from "./photos";
import { type Lang } from "./i18n";

/** Источник фотографий для полос.
 *
 *  Подборка лежит в `photos.ts` — он собирается отдельно и может ещё не
 *  существовать. Пока его нет, полоса остаётся бумажной, а раскладка уже
 *  держит её высоту: подстановка снимков ничего не двигает.
 *
 *  Ключи манифеста тематические и нумерованные: `table-1`, `guests-2`.
 *  Запрос по теме («table») берёт первый кадр темы, запрос по точному ключу —
 *  именно его. */
export type Photo = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

const MANIFEST: Record<string, Photo> = PHOTOS;

export const photoFor = (theme: string): Photo | undefined => {
  if (MANIFEST[theme]) return MANIFEST[theme];
  const key = Object.keys(MANIFEST).find((k) => k.startsWith(`${theme}-`));
  return key ? MANIFEST[key] : undefined;
};

/** Подпись «Фото: Pexels» в подвале — строкой, без ссылки на каждый кадр:
 *  атрибуция у Pexels не обязательна, но источник назвать честно. */
export const PHOTO_CREDIT: Record<Lang, string> = {
  ru: "Фото: Pexels",
  en: "Photos: Pexels",
};

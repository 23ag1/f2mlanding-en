import type { MetadataRoute } from "next";

import { PRODUCTS } from "./products";
import { SITE_LANG, SITE_URL } from "./site";

// статический экспорт: маршрут обязан быть предрендерен на сборке
export const dynamic = "force-static";

/** Карта сайта одной языковой версии: соседний язык живёт на своём домене
 *  и имеет собственную карту, поэтому его страницы сюда не попадают. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/products/`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    ...PRODUCTS[SITE_LANG].map((p) => ({
      url: `${SITE_URL}${p.href}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
  ];
}

import type { MetadataRoute } from "next";

import { SITE_URL } from "./site";

// статический экспорт: маршрут обязан быть предрендерен на сборке
export const dynamic = "force-static";

/** Карта сайта одной языковой версии: соседний язык живёт на своём домене
 *  и имеет собственную карту, поэтому его страницы сюда не попадают. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/for-business/`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
  ];
}

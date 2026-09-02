import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Статический экспорт: nginx отдаёт готовые файлы из out/, Node-процесс на проде не нужен
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Имена файлов в /_next/static при статическом экспорте не содержат хеш
  // контента, поэтому ранее закэшированные (с immutable) CSS и JS браузер
  // не перезапрашивал. Версия в пути даёт новые URL и пробивает такой кэш.
  // Поднимать при изменениях, которые обязаны дойти до вернувшихся
  // посетителей; nginx отдаёт этот префикс из того же каталога сборки.
  assetPrefix: "/s2",
};

export default nextConfig;

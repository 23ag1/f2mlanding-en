import { SITE_LANG } from "../site";

/** Прежний адрес раздела. Модули разъехались по отдельным страницам, и
 *  их витрина живёт по адресу /products/. Статический экспорт не умеет
 *  серверные редиректы, поэтому используется meta http-equiv="refresh" — старые ссылки
 *  из статей и презентаций продолжают работать. */
const TEXT = {
  ru: { title: "Food2Mood — модули", moved: "Раздел переехал.", open: "Открыть модули" },
  en: { title: "Food2Mood — modules", moved: "This section has moved.", open: "Open the modules" },
} as const;
const t = TEXT[SITE_LANG];

export const metadata = {
  title: t.title,
  robots: { index: false, follow: true },
  alternates: { canonical: "/products/" },
};

export default function ForBusinessRedirect() {
  return (
    <main className="flex min-h-[60dvh] items-center justify-center px-6 text-center">
      {/* Перенаправляет только http-equiv: `metadata.other` выводит name="refresh",
          и браузер его не исполняет — так прежний адрес не уводил никуда. */}
      <meta httpEquiv="refresh" content="0; url=/products/" />
      <p className="text-body text-ink-2">
        {t.moved}{" "}
        <a className="text-ink underline underline-offset-4" href="/products/">
          {t.open}
        </a>
      </p>
    </main>
  );
}

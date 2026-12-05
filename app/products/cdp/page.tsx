import { SITE_LANG } from "../../site";

/** Прежний адрес модуля CDP. Владелец убрал CDP с сайта (5.12.2026), а
 *  ссылки на страницу могли остаться в письмах и презентациях — они ведут
 *  на витрину модулей. Статический экспорт не умеет серверные редиректы,
 *  поэтому, как и у /for-business/, — meta http-equiv="refresh" и закрытие от поиска. */
const TEXT = {
  ru: { title: "Food2Mood — модули", moved: "Этого раздела больше нет.", open: "Открыть модули" },
  en: { title: "Food2Mood — modules", moved: "This section is no longer available.", open: "Open the modules" },
} as const;
const t = TEXT[SITE_LANG];

export const metadata = {
  title: t.title,
  robots: { index: false, follow: true },
  alternates: { canonical: "/products/" },
};

export default function CdpRedirect() {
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

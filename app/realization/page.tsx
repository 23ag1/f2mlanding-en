/** Ещё более старый адрес. Ведёт туда же, куда и /for-business/ — на витрину
 *  продуктов. Статический экспорт не умеет серверные редиректы, поэтому
 *  meta refresh. */
export const metadata = {
  title: "Food2Mood — модули",
  robots: { index: false, follow: true },
  alternates: { canonical: "/products/" },
  other: { refresh: "0; url=/products/" },
};

export default function RealizationRedirect() {
  return (
    <main className="flex min-h-[60dvh] items-center justify-center px-6 text-center">
      <p className="text-body text-ink-2">
        Раздел переехал.{" "}
        <a className="text-ink underline underline-offset-4" href="/products/">
          Открыть модули
        </a>
      </p>
    </main>
  );
}

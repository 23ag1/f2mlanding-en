import Link from "next/link";

import { PRODUCTS } from "../../products";
import { type Lang } from "../../i18n";

/** Подвал в почерке референса Ridgeline: знак с одной строкой слева,
 *  колонки ссылок справа, внизу права и обязательная приписка фонда.
 *
 *  Приписка про «Студенческий стартап» — требование программы, её
 *  формулировка приведена дословно и не сокращается. */
const DOCS = "https://disk.yandex.ru/d/rV0cZKJPF-4BoA";

const TEXT = {
  ru: {
    line: "Рекомендации, которые делают допродажи.",
    modules: "Модули",
    materials: "Материалы",
    docs: "Документы",
    press: [
      { name: "РБК Стиль", href: "https://style.rbc.ru/people/68da9f419a7947589f0d49ee" },
      {
        name: "SberBusiness Live",
        href: "https://sberbusiness.live/publications/odin-ii-na-uzhin-eksperti-rasskazivayut-kak-restorani-ispolzuyut-iskusstvennii-intellekt",
      },
    ],
    rights: "© Food2Mood, 2026 г. Все права защищены.",
    fund:
      "Проект создан при поддержке Федерального государственного бюджетного учреждения " +
      "«Фонд содействия развитию малых форм предприятий в научно-технической сфере» " +
      "в рамках программы «Студенческий стартап» федерального проекта " +
      "«Платформа университетского технологического предпринимательства»",
  },
  en: {
    line: "Recommendations that drive upsells.",
    modules: "Modules",
    materials: "Materials",
    docs: "Documents",
    press: [] as { name: string; href: string }[],
    rights: "© Food2Mood, 2026. All rights reserved.",
    fund:
      "The project is supported by the Foundation for Assistance to Small Innovative " +
      "Enterprises under the Student Startup programme of the federal project " +
      "“University Technological Entrepreneurship Platform”",
  },
} as const;

const linkCls = "text-small text-ink-2 underline-offset-4 transition-colors duration-300 hover:text-ink hover:underline";

export function Footer({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang];
  return (
    <footer className="w-full border-t border-rule bg-paper">
      <div className="container-shell flex flex-col gap-12 py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)]">
          <div className="flex flex-col gap-4">
            <p className="font-brand m-0 text-body font-medium tracking-[-0.02em] text-ink">
              food<span className="text-label font-bold">2</span>mood
            </p>
            <p className="text-small m-0 max-w-[32ch] text-ink-2">{c.line}</p>
          </div>
          <nav aria-label={c.modules} className="flex flex-col gap-4">
            <span className="text-small font-medium text-ink">{c.modules}</span>
            {PRODUCTS[lang].map((p) => (
              <Link key={p.href} href={p.href} prefetch={false} className={linkCls}>
                {p.title}
              </Link>
            ))}
          </nav>
          <nav aria-label={c.materials} className="flex flex-col gap-4">
            <span className="text-small font-medium text-ink">{c.materials}</span>
            {c.press.map((p) => (
              <a key={p.href} href={p.href} target="_blank" rel="noopener noreferrer" className={linkCls}>
                {p.name} ↗
              </a>
            ))}
            <a href={DOCS} target="_blank" rel="noopener noreferrer" className={linkCls}>
              {c.docs} ↗
            </a>
          </nav>
        </div>
        <div className="flex flex-col gap-4 border-t border-rule pt-8 md:flex-row md:justify-between md:gap-16">
          <p className="text-label m-0 max-w-[80ch] text-ink-2">{c.fund}</p>
          <div className="flex shrink-0 flex-col gap-1 md:items-end">
            <p className="text-label m-0 text-ink-2">{c.rights}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

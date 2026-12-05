import Link from "next/link";

import { DeckSection, SectionHead } from "../deck";
import { PRODUCTS } from "../../products";
import { storyFor } from "../../product-content";
import { type Lang } from "../../i18n";

const TEXT = {
  ru: { badge: "Модули", lead: "Другие модули", accent: "на том же профиле", open: "Открыть" },
  en: { badge: "Modules", lead: "Other modules", accent: "on the same profile", open: "Open" },
} as const;

/** Хвост страницы модуля: три остальных модуля строками со ссылками.
 *  Читатель, дочитавший разбор, должен уйти к соседнему продукту, а не в
 *  подвал — и увидеть, что модули стоят на одном профиле.
 *
 *  Подпись берётся короткая, та же, что в главах на витрине: полная из
 *  реестра — это два предложения, а здесь нужна одна фраза. */
export function OtherProducts({ slug, lang = "ru" }: { slug: string; lang?: Lang}) {
  const c = TEXT[lang];
  const rest = PRODUCTS[lang].filter((p) => p.slug !== slug);
  return (
    <DeckSection tight>
      <SectionHead lead={c.lead} accent={c.accent} />
      <ol className="m-0 list-none p-0 [&>li+li]:border-t [&>li+li]:border-rule">
        {rest.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={p.href}
              prefetch={false}
              className="group grid grid-cols-1 items-baseline gap-y-4 py-8 transition-colors duration-300 hover:bg-paper-sunk lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] lg:gap-x-12"
            >
              <span className="text-h3 text-ink">{p.title}</span>
              <span className="text-small text-ink-2">{storyFor(lang, p.slug).phrase}</span>
              <span className="text-action whitespace-nowrap text-ink-3 underline-offset-4 transition-colors duration-300 group-hover:text-ink group-hover:underline">
                {c.open} →
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </DeckSection>
  );
}

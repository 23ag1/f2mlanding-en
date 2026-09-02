/** Футер (Figma «2 page lend f2m» → Content): поля 32px, разделительная
 *  линия сверху, копирайт прижат вправо. Общая высота 108. */
import { type Lang } from "../../i18n";

export function Footer({ lang = "ru" }: { lang?: Lang }) {
  const en = lang === "en";
  const rights = en
    ? "© Food2Mood, 2026. All rights reserved."
    : "© Food2Mood, 2026 г. Все права защищены.";
  return (
    <footer className="w-full bg-surface-muted">
      <div className="container-shell pb-8 pt-8">
        <div className="h-px w-full bg-border-base" />
        <div className="flex flex-col gap-3 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href="https://style.rbc.ru/people/68da9f419a7947589f0d49ee"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] leading-[20px] text-ink-secondary transition-colors hover:text-link"
            >
              {en ? "RBC Style" : "РБК Стиль"}
            </a>
            <a
              href="https://sberbusiness.live/publications/odin-ii-na-uzhin-eksperti-rasskazivayut-kak-restorani-ispolzuyut-iskusstvennii-intellekt"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] leading-[20px] text-ink-secondary transition-colors hover:text-link"
            >
              SberBusiness Live
            </a>
          </nav>
          <p className="m-0 text-[13px] leading-[20px] text-ink-secondary sm:text-right">{rights}</p>
        </div>
      </div>
    </footer>
  );
}

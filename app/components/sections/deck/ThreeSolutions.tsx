import Link from "next/link";
import { type Lang } from "../../../i18n";
import { DeckHeading, DeckLead, DeckSection, SectionBadge } from "../../deck";
import { IconMegaphone, IconPhone, IconWaiter, IconChart } from "../../icons";

const ICONS = [
  <IconPhone key="a" className="h-full w-full" />,
  <IconWaiter key="b" className="h-full w-full" />,
  <IconMegaphone key="c" className="h-full w-full" />,
];

/** Слайд «Три решения Food2Mood для цифрового меню, сервиса и маркетинга».
 *  Каждый модуль решает свою задачу, но опирается на общее ядро — вкусовой
 *  профиль гостя и размеченное меню. */
const CONTENT = {
  ru: {
    badge: "Три точки применения платформы",
    lead: "Три решения Food2Mood",
    accent: "для цифрового меню, сервиса и маркетинга",
    intro:
      "Каждый модуль решает отдельную бизнес-задачу, но все они используют единое ядро Food2Mood — вкусовой профиль гостя и размеченное меню.",
    chain: ["Одна платформа", "единый вкусовой профиль", "рекомендации во всех точках контакта"],
    note: "Модули подключаются по отдельности и работают на общем ядре — можно начать с одного и добавить остальные позже.",
    cta: "Разобрать модули",
    items: [
      {
        title: "Рекомендательный движок",
        subtitle: "Персональные рекомендации",
        text: "Анализирует историю заказов, размечает меню и формирует вкусовой профиль гостя, чтобы через API возвращать персональные рекомендации и допродажи",
        effect: "Рост конверсии и среднего чека",
        effectText:
          "Гость быстрее находит подходящие блюда, а ресторан получает более точную выдачу и релевантные дополнения к заказу",
      },
      {
        title: "Мобильный официант",
        subtitle: "Подсказки для персонала",
        text: "Показывает сотруднику, какие блюда, напитки и дополнения предложить конкретному гостю с учётом его вкусов и текущего заказа",
        effect: "Рост среднего чека",
        effectText: "Персонал получает готовые рекомендации для допродаж и сервиса",
      },
      {
        title: "Вкусовые аудитории",
        subtitle: "Персонализация маркетинга",
        text: "Сопоставляет блюда и предложения с вкусовыми профилями клиентской базы и формирует готовые аудитории для дальнейшей коммуникации",
        effect: "Рост повторных заказов",
        effectText: "Рассылки становятся не массовыми, а персональными и релевантными",
      },
    ],
  },
  en: {
    badge: "Three points of use",
    lead: "Three Food2Mood solutions",
    accent: "for the digital menu, service and marketing",
    intro:
      "Each module solves its own business task, yet they all run on the same Food2Mood core — the guest taste profile and the tagged menu.",
    chain: ["One platform", "one taste profile", "recommendations at every touchpoint"],
    note: "Modules connect separately and share one core — start with a single module and add the rest later.",
    cta: "Explore the modules",
    items: [
      {
        title: "Recommendation engine",
        subtitle: "Personal recommendations",
        text: "Analyses order history, tags the menu and builds the guest taste profile to return personal recommendations and upsells over API",
        effect: "Higher conversion and average check",
        effectText:
          "Guests find suitable dishes faster, while the restaurant gets a sharper ranking and relevant add-ons to the order",
      },
      {
        title: "Waiter assistant",
        subtitle: "Prompts for the floor staff",
        text: "Shows the waiter which dishes, drinks and add-ons to offer a particular guest based on their tastes and current order",
        effect: "Higher average check",
        effectText: "Staff get ready-made prompts for upselling and service",
      },
      {
        title: "Taste audiences",
        subtitle: "Marketing personalisation",
        text: "Matches dishes and offers against the taste profiles of the customer base and builds ready audiences for further communication",
        effect: "More repeat orders",
        effectText: "Campaigns stop being mass mailings and become personal and relevant",
      },
    ],
  },
} as const;

export function ThreeSolutions({
  leadHref = "/for-business/",
  lang = "ru",
}: {
  leadHref?: string;
  lang?: Lang;
}) {
  const c = CONTENT[lang];
  const SOLUTIONS = c.items.map((it, i) => ({ ...it, icon: ICONS[i] }));
  return (
    <DeckSection id="solutions">
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      {/* бенто: первое решение — вход в продукт, поэтому ячейка крупнее */}
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
        {SOLUTIONS.map((s, idx) => (
          <div
            key={s.title}
            className={`flex flex-col gap-5 rounded-[24px] border p-6 sm:justify-between sm:gap-8 lg:p-7 ${
              idx === 0 ? "border-link/25 bg-link/8" : "border-border-base bg-card"
            }`}
          >
            <div className="flex flex-col gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-link/12 text-link">
                <span className="h-6 w-6">{s.icon}</span>
              </span>
              <div className="flex flex-col gap-2">
                <p className="m-0 text-[20px] font-medium leading-[1.2] text-ink">{s.title}</p>
                <p className="m-0 text-[15px] leading-5 text-ink-secondary">{s.subtitle}</p>
              </div>
              <p className="m-0 text-[15px] leading-[1.45] text-ink-secondary">{s.text}</p>
            </div>

            <div className="flex flex-col gap-1 rounded-[16px] border border-border-base bg-surface px-4 py-3">
              <span className="text-[15px] font-medium leading-5 text-lime-ink">{s.effect}</span>
              <span className="text-[14px] leading-5 text-ink-secondary">{s.effectText}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Итог секции: три ступени равной ширины, действие — отдельной строкой,
          чтобы кнопка не поджимала текст в узком ряду */}
      <div className="flex flex-col gap-7 rounded-[28px] bg-invert-bg px-6 py-8 lg:px-10 lg:py-9">
        {/* колонки 1fr раздували пустоту вокруг коротких ступеней: «Одна
            платформа» занимала треть ширины при двух словах. Ставим по
            содержимому, промежутки у стрелок одинаковые с обеих сторон. */}
        <div className="flex flex-col items-start gap-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
          <p className="m-0 text-[19px] font-medium leading-[1.25] text-white lg:text-[21px]">
            {c.chain[0]}
          </p>
          <span aria-hidden="true" className="hidden text-[20px] leading-none text-brand-lime sm:block">
            →
          </span>
          <p className="m-0 text-[19px] leading-[1.25] text-white/80 lg:text-[21px]">
            {c.chain[1]}
          </p>
          <span aria-hidden="true" className="hidden text-[20px] leading-none text-brand-lime sm:block">
            →
          </span>
          <p className="m-0 text-[19px] font-medium leading-[1.25] text-brand-lime lg:text-[21px]">
            {c.chain[2]}
          </p>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/12 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="m-0 max-w-[620px] text-[15px] leading-[1.45] text-white/65">{c.note}</p>
          <Link
            href={leadHref}
            className="flex h-[52px] w-fit shrink-0 items-center justify-center rounded-full bg-brand-lime px-7 text-[16px] font-medium text-[#19191a] transition-colors hover:bg-[#b6e800]"
          >
            {c.cta}
          </Link>
        </div>
      </div>

    </DeckSection>
  );
}

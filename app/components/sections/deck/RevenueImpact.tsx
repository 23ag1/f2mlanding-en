import { DeckHeading, DeckLead, DeckSection, SectionBadge } from "../../deck";
import { type Lang } from "../../../i18n";
import { IconCartPlus, IconDoor, IconHandCoin, IconSparkles } from "../../icons";

const ICONS = [
  <IconCartPlus key="a" className="h-full w-full" />,
  <IconHandCoin key="b" className="h-full w-full" />,
  <IconDoor key="c" className="h-full w-full" />,
];

/** Слайд «Персонализация, которая влияет на выручку». */
const CONTENT = {
  ru: {
    badge: "Почему Food2Mood",
    lead: "Персонализация, которая",
    accent: "влияет на выручку",
    intro:
      "Food2Mood объединяет меню и сервис вокруг цифрового вкусового профиля гостя, чтобы каждый контакт становился точнее и коммерчески полезнее.",
    bannerTitle: "Food2Mood — AI-инфраструктура вкусовых предпочтений для ресторанов",
    bannerSub: "Меню · Сервис · Рекомендации · Повторные продажи",
    items: [
      { title: "Больше заказов", text: "Гость быстрее выбирает подходящее блюдо, а ресторан теряет меньше заказов в меню" },
      { title: "Выше средний чек", text: "Система предлагает релевантные напитки, десерты, сеты и приоритетные позиции" },
      { title: "Больше визитов", text: "Персональные коммуникации возвращают гостей через предложения, которые им подходят" },
    ],
  },
  en: {
    badge: "Why Food2Mood",
    lead: "Personalisation that",
    accent: "moves revenue",
    intro:
      "Food2Mood brings the menu and the service together around the guest taste profile, so every contact becomes sharper and commercially useful.",
    bannerTitle: "Food2Mood — taste-preference AI infrastructure for restaurants",
    bannerSub: "Menu · Service · Recommendations · Repeat sales",
    items: [
      { title: "More orders", text: "Guests pick a suitable dish faster, and the restaurant loses fewer orders inside the menu" },
      { title: "Higher average check", text: "The system suggests relevant drinks, desserts, sets and priority items" },
      { title: "More visits", text: "Personal communication brings guests back with offers that actually suit them" },
    ],
  },
} as const;

export function RevenueImpact({ lang = "ru" }: { lang?: Lang }) {
  const c = CONTENT[lang];
  const IMPACT = c.items.map((it, i) => ({ ...it, icon: ICONS[i] }));
  return (
    <DeckSection>
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      {/* бенто: рост заказов — первичный эффект, поэтому ячейка шире */}
      <div className="grid grid-cols-1 gap-2 lg:grid-cols-4">
        {IMPACT.map((i, idx) => (
          <div
            key={i.title}
            className={`flex flex-col gap-4 rounded-[24px] border p-6 lg:p-7 ${
              idx === 0
                ? "border-link/25 bg-link/8 lg:col-span-2"
                : "border-border-base bg-card"
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-link/12 text-link">
              <span className="h-7 w-7">{i.icon}</span>
            </span>
            <p className="m-0 text-[20px] font-medium leading-[1.2] text-ink">{i.title}</p>
            <p className="m-0 text-[15px] leading-[1.45] text-ink-secondary">{i.text}</p>
          </div>
        ))}
      </div>

      {/* Финальная плашка слайда — единственное место с заливкой на всю ширину */}
      <div className="flex flex-col gap-4 rounded-[28px] bg-accent-indigo px-6 py-7 sm:flex-row sm:items-center sm:gap-5 lg:px-8">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-white">
          <IconSparkles className="h-6 w-6" />
        </span>
        <div className="flex flex-col gap-1">
          <p className="m-0 text-[20px] font-medium leading-[1.2] text-white lg:text-[24px]">{c.bannerTitle}</p>
          <p className="m-0 text-[15px] leading-[1.35] text-white/85">{c.bannerSub}</p>
        </div>
      </div>
    </DeckSection>
  );
}

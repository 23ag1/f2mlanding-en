import { type Lang } from "../../../i18n";
import {
  DeckHeading,
  DeckLead,
  DeckSection,
  BentoCell,
  SectionBadge,
  StepCard,
  SummaryBar,
} from "../../deck";
import {
  IconChart,
  IconDatabase,
  IconLayout,
  IconMail,
  IconMegaphone,
  IconPercent,
  IconSegments,
  IconSparkles,
  IconTarget,
  IconUser,
} from "../../icons";

const RU_C = {
  flow: {
    badge: "CDP",
    lead: "Как увеличить эффективность данных —",
    accent: "подключить инструменты CDP",
    intro: "Рекомендации работают тем точнее, чем полнее данные о госте. CDP собирает их из всех каналов в единый профиль и превращает в персональные сценарии.",
    sourcesTitle: "Откуда приходят данные",
    actionsTitle: "Что можно делать дальше",
    steps: [
      { title: "Точки сбора данных", text: "Собирают данные о госте во время обслуживания" },
      { title: "Данные гостя", text: "История заказов, предпочтения, вкусовой профиль, ограничения" },
      { title: "CDP", text: "Объединяет всю информацию в единый профиль клиента" },
      { title: "Персональные сценарии", text: "Сегментация аудитории, триггерные события, персонализация сайта и приложений" },
      { title: "Рост выручки", text: "Выше средний чек, увеличение частоты визитов, рост LTV" },
    ],
    sources: [
      "POS: заказы, чеки, состав покупки",
      "Мобильный официант: рекомендации, предпочтения",
      "Сайт и приложение: просмотры меню, корзина",
      "Доставка: онлайн-заказы, частота покупок",
      "Рассылки: открытия, клики, реакции",
      "Программа лояльности: бонусы, статус",
    ],
    actions: [
      "Сегментация по поведению и ценности",
      "Триггерные сценарии по событиям",
      "Шаблоны SMS, push и email",
      "Персонализация сайта и приложения",
      "Управление бонусами и статусами",
      "Аналитика эффективности кампаний",
    ],
  },
  modules: {
    badge: "CDP",
    tab: "Системные модули",
    lead: "Ключевые модули",
    accent: "CDP",
    summary: "Аналитика замыкает цикл: показывает результат каждого действия и помогает улучшать следующие коммуникации",
    items: [
      { title: "Единый профиль клиента", text: "Объединяет данные о клиенте из разных источников в единую карточку пользователя", tags: ["заказы", "визиты", "бонусы", "коммуникации", "вкусовой профиль"] },
      { title: "Сегментация аудитории", text: "Формирует группы клиентов по общим признакам и моделям поведения" },
      { title: "Менеджер кампаний", text: "Позволяет запускать триггерные омниканальные сценарии коммуникаций" },
      { title: "Программа лояльности", text: "Уровни, бонусы, сертификаты и депозиты вместо разрозненных скидок" },
      { title: "Персонализация", text: "Адаптирует сайт и приложение под конкретный сегмент клиентов" },
      { title: "Шаблонизатор сообщений", text: "Редактор шаблонов SMS, email и push-сообщений" },
      { title: "Пиксель", text: "Отслеживает действия клиентов на сайте и фиксирует события" },
      { title: "Аналитика", text: "Отображает показатели работы модулей и формирует отчёты" },
    ],
  },
} as const;

const EN_C = {
  flow: {
    badge: "CDP",
    lead: "To get more out of your data —",
    accent: "connect the CDP tools",
    intro: "Recommendations get sharper as the data about the guest gets fuller. A CDP collects it from every channel into one profile and turns it into personal scenarios.",
    sourcesTitle: "Where the data comes from",
    actionsTitle: "What you can do next",
    steps: [
      { title: "Data collection points", text: "Collect guest data during service" },
      { title: "Guest data", text: "Order history, preferences, taste profile, restrictions" },
      { title: "CDP", text: "Merges all the information into one customer profile" },
      { title: "Personal scenarios", text: "Audience segmentation, triggered events, personalisation of site and apps" },
      { title: "Revenue growth", text: "Higher average check, more frequent visits, higher LTV" },
    ],
    sources: [
      "POS: orders, receipts, basket composition",
      "Waiter assistant: recommendations, preferences",
      "Site and app: menu views, cart",
      "Delivery: online orders, purchase frequency",
      "Campaigns: opens, clicks, reactions",
      "Loyalty programme: bonuses, status",
    ],
    actions: [
      "Segmentation by behaviour and value",
      "Triggered scenarios based on events",
      "Templates for SMS, push and email",
      "Personalisation of the site and the app",
      "Managing bonuses and statuses",
      "Analytics of campaign performance",
    ],
  },
  modules: {
    badge: "CDP",
    tab: "System modules",
    lead: "Key modules",
    accent: "of the CDP",
    summary: "Analytics closes the loop: it shows the result of every action and helps improve the next communication",
    items: [
      { title: "Unified customer profile", text: "Merges customer data from different sources into a single user card", tags: ["orders", "visits", "bonuses", "communication", "taste profile"] },
      { title: "Audience segmentation", text: "Builds customer groups by shared traits and behaviour models" },
      { title: "Campaign manager", text: "Lets you run triggered omnichannel communication scenarios" },
      { title: "Loyalty programme", text: "Tiers, bonuses, certificates and deposits instead of scattered discounts" },
      { title: "Personalisation", text: "Adapts the site and the app to a particular customer segment" },
      { title: "Message templates", text: "An editor for SMS, email and push templates" },
      { title: "Pixel", text: "Tracks customer actions on the site and records events" },
      { title: "Analytics", text: "Shows how the modules perform and builds reports" },
    ],
  },
} as const;

const TEXT_C = { ru: RU_C, en: EN_C } as const;

/** Слайд «Подключить инструменты CDP» — путь данных от обслуживания к выручке. */
const FLOW = [
  {
    n: 1,
    title: "Точки сбора данных",
    text: "Собирают данные о госте во время обслуживания",
  },
  {
    n: 2,
    title: "Данные гостя",
    text: "История заказов, предпочтения, вкусовой профиль, ограничения",
  },
  { n: 3, title: "CDP", text: "Объединяет всю информацию в единый профиль клиента" },
  {
    n: 4,
    title: "Персональные сценарии",
    text: "Сегментация аудитории, триггерные события, персонализация сайта и приложений",
  },
  {
    n: 5,
    title: "Рост выручки",
    text: "Выше средний чек, увеличение частоты визитов, рост LTV",
  },
];

/** Слайд «Ключевые модули CDP». */
const MODULE_ICONS = [
  <IconUser key="a" className="h-full w-full" />,
  <IconSegments key="b" className="h-full w-full" />,
  <IconMegaphone key="c" className="h-full w-full" />,
  <IconPercent key="d" className="h-full w-full" />,
  <IconSparkles key="e" className="h-full w-full" />,
  <IconMail key="f" className="h-full w-full" />,
  <IconTarget key="g" className="h-full w-full" />,
  <IconChart key="h" className="h-full w-full" />,
];

const MODULES: { icon: React.ReactNode; title: string; text: string; tags?: string[] }[] = [
  {
    icon: <IconUser className="h-full w-full" />,
    title: "Единый профиль клиента",
    text: "Объединяет данные о клиенте из разных источников в единую карточку пользователя",
    tags: ["заказы", "визиты", "бонусы", "коммуникации", "вкусовой профиль"],
  },
  {
    icon: <IconSegments className="h-full w-full" />,
    title: "Сегментация аудитории",
    text: "Формирует группы клиентов по общим признакам и моделям поведения",
  },
  {
    icon: <IconMegaphone className="h-full w-full" />,
    title: "Менеджер кампаний",
    text: "Позволяет запускать триггерные омниканальные сценарии коммуникаций",
  },
  {
    icon: <IconPercent className="h-full w-full" />,
    title: "Программа лояльности",
    text: "Уровни, бонусы, сертификаты и депозиты вместо разрозненных скидок",
  },
  {
    icon: <IconSparkles className="h-full w-full" />,
    title: "Персонализация",
    text: "Адаптирует сайт и приложение под конкретный сегмент клиентов",
  },
  {
    icon: <IconMail className="h-full w-full" />,
    title: "Шаблонизатор сообщений",
    text: "Редактор шаблонов SMS, email и push-сообщений",
  },
  {
    icon: <IconTarget className="h-full w-full" />,
    title: "Пиксель",
    text: "Отслеживает действия клиентов на сайте и фиксирует события",
  },
  {
    icon: <IconChart className="h-full w-full" />,
    title: "Аналитика",
    text: "Отображает показатели работы модулей и формирует отчёты",
  },
];

/** Слайд «CDP объединяет данные о гостях» — что входит в профиль. */
const SOURCES = [
  "POS: заказы, чеки, состав покупки",
  "Мобильный официант: рекомендации, предпочтения",
  "Сайт и приложение: просмотры меню, корзина",
  "Доставка: онлайн-заказы, частота покупок",
  "Рассылки: открытия, клики, реакции",
  "Программа лояльности: бонусы, статус",
];

const ACTIONS = [
  "Сегментация по поведению и ценности",
  "Триггерные сценарии по событиям",
  "Шаблоны SMS, push и email",
  "Персонализация сайта и приложения",
  "Управление бонусами и статусами",
  "Аналитика эффективности кампаний",
];

export function CdpFlow({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_C[lang].flow;
  return (
    <DeckSection id="cdp">
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {c.steps.map((s, i) => (
          <StepCard
            key={s.title}
            n={i + 1}
            title={s.title}
            text={s.text}
            span={`${i === 0 || i >= FLOW.length - 2 ? "lg:col-span-2" : ""}`}
            big={i === 0}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-5">
        <ListCard
          title={c.sourcesTitle}
          items={[...c.sources]}
          icon={<IconDatabase className="h-full w-full" />}
          span="lg:col-span-3"
        />
        <ListCard
          title={c.actionsTitle}
          items={[...c.actions]}
          icon={<IconLayout className="h-full w-full" />}
          span="lg:col-span-2"
        />
      </div>
    </DeckSection>
  );
}

function ListCard({
  title,
  items,
  icon,
  span = "",
}: {
  title: string;
  items: string[];
  icon: React.ReactNode;
  span?: string;
}) {
  return (
    <div className={`flex flex-col gap-5 rounded-[24px] border border-border-base bg-card p-6 ${span}`}>
      <div className="flex flex-col gap-4">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-link/12 text-link">
          <span className="h-6 w-6">{icon}</span>
        </span>
        <p className="m-0 text-[18px] font-medium leading-none text-ink">{title}</p>
      </div>
      <ul className="m-0 flex list-none flex-col gap-2 p-0">
        {items.map((i) => (
          <li
            key={i}
            className="rounded-[16px] border border-border-base bg-surface px-4 py-3 text-[14px] leading-5 text-ink-secondary"
          >
            {i}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CdpModules({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_C[lang].modules;
  return (
    <DeckSection muted tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
      </div>

      {/* бенто: единый профиль — ядро CDP, аналитика замыкает цикл;
          обе ячейки шире остальных */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4">
        {c.items.map((m, i) => (
          <BentoCell
            key={m.title}
            icon={MODULE_ICONS[i]}
            title={m.title}
            text={m.text}
            tags={"tags" in m ? [...m.tags] : undefined}
            size={i === 0 ? "lg" : "sm"}
            /* Сетка должна сходиться: восемь ячеек при четырёх колонках дают
               двенадцать мест, если профиль занимает 2x2, а аналитика — две
               колонки. Иначе последний ряд оставался пустым на три четверти,
               а соседи крупной ячейки раздувались по высоте. */
            span={`${
              i === 0
                ? "sm:col-span-2 xl:row-span-2"
                : i === c.items.length - 1
                  ? "sm:col-span-2"
                  : ""
            }`}
          />
        ))}
      </div>

      <SummaryBar icon={<IconChart className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

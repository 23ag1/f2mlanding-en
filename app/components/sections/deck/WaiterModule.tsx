import { type Lang } from "../../../i18n";
import {
  DeckHeading,
  DeckLead,
  DeckSection,
  EffectColumns,
  BentoCell,
  SectionBadge,
  SummaryBar,
} from "../../deck";
import {
  IconChart,
  IconHeart,
  IconLayout,
  IconSparkles,
  IconTarget,
  IconUser,
  IconWaiter,
} from "../../icons";


const EN_W = {
  caps: {
    badge: "Waiter assistant",
    lead: "Prompts for the waiter",
    accent: "while talking to the guest",
    intro:
      "Food2Mood helps the waiter during service: a progress bar shows how the order is developing and what else can be offered, while the main screen carries the current tasks that a manager can adjust.",
    summary: "Food2Mood turns knowledge about the guest into practical prompts for the staff",
    items: [
      { title: "Navigates the order", text: "The progress bar helps the waiter see what can still be offered", tags: ["starter", "main", "drink", "dessert"] },
      { title: "Shows the next step", text: "The system surfaces suitable dishes, drinks and add-ons" },
      { title: "Tasks for the waiter", text: "The main screen shows current shift tasks — shared or personal" },
      { title: "Respects business goals", text: "Priorities are configured by the manager" },
    ],
  },
  wow: {
    badge: "Waiter assistant",
    tab: "How it works",
    lead: "Deep personalisation",
    accent: "as a wow-service tool",
    intro:
      "Before taking the order the waiter sees the loyalty card and the guest profile, and then serves the guest as if the preferences, habits and restrictions were already known.",
    summary: "Food2Mood makes personal service a practical wow-service instrument",
    cardTitle: "Guest profile",
    table: "Table 24",
    items: [
      { title: "Shows the guest profile", text: "Tastes, restrictions and preference history on one screen" },
      { title: "Remembers guest habits", text: "Favourite dishes, drinks and service details" },
      { title: "Prompts the staff", text: "What to offer, what to avoid and how to elevate service" },
      { title: "Creates a wow effect", text: "The guest feels a personal approach from the first contact" },
    ],
    card: [
      { label: "Likes", value: "pasta, seafood" },
      { label: "Drink", value: "lemonade" },
      { label: "Do not offer", value: "mushrooms" },
      { label: "Orders often", value: "caesar" },
      { label: "Prefers", value: "table by the window" },
      { label: "Last visit", value: "10 days ago" },
    ],
  },
  effects: {
    badge: "Waiter assistant",
    tab: "Effects for guest, staff and business",
    lead: "Personal service",
    accent: "becomes systematic",
    intro:
      "Food2Mood helps every employee give personal recommendations, respect guest restrictions and use data to grow the average check.",
    guest: { title: "For the guest", items: [
      { title: "Personal service", text: "Recommendations account for tastes and context" },
      { title: "Faster choice", text: "No need to study the menu at length" },
      { title: "Restrictions respected", text: "Less risk of getting an unsuitable dish" },
    ] },
    waiter: { title: "For the waiter", items: [
      { title: "Ready prompts", text: "Dishes, drinks and add-ons" },
      { title: "Arguments to use", text: "Easier to explain why a dish fits" },
      { title: "Faster onboarding", text: "New staff learn the menu quicker" },
    ] },
    business: { title: "For the business", items: [
      { title: "Higher average check", text: "Relevant upsells based on guest preferences" },
      { title: "Service standard", text: "Recommendation quality depends less on experience" },
      { title: "More loyalty", text: "The guest gets an offer that genuinely suits them" },
    ] },
  },
} as const;


const RU_W = {
  caps: {
    badge: "Мобильный официант",
    lead: "Подсказки для официанта",
    accent: "в момент общения с гостем",
    intro:
      "Food2Mood помогает официанту прямо во время обслуживания: прогресс-бар показывает, как развивается заказ и что ещё можно предложить гостю, а на основном экране отображаются актуальные задания, которые менеджер или управляющий может гибко настраивать.",
    summary: "Food2Mood превращает знания о госте в практические подсказки для персонала",
    items: [
      { title: "Навигирует по заказу", text: "Прогресс-бар помогает официанту понять, что ещё можно предложить гостю", tags: ["закуска", "основное", "напиток", "десерт"] },
      { title: "Показывает следующий шаг", text: "Система показывает подходящие блюда, напитки и дополнения" },
      { title: "Задания официанту", text: "На основном экране отображаются актуальные задачи на смену — общие для всех или личные" },
      { title: "Учитывает бизнес-задачи", text: "Приоритеты гибко настраиваются менеджером или управляющим" },
    ],
  },
  wow: {
    badge: "Мобильный официант",
    tab: "Как это работает",
    lead: "Глубокая персонализация",
    accent: "как инструмент wow-сервиса",
    intro:
      "Перед заказом официант видит карту лояльности и профиль гостя, а затем обслуживает его так, как будто уже знает предпочтения, привычки и ограничения.",
    summary: "Food2Mood делает персональный сервис доступным инструментом wow-обслуживания",
    cardTitle: "Профиль гостя",
    table: "Стол 24",
    items: [
      { title: "Показывает профиль гостя", text: "Вкусы, ограничения и история предпочтений в одном экране" },
      { title: "Помнит привычки гостя", text: "Любимые блюда, напитки и особенности сервиса" },
      { title: "Подсказывает персоналу", text: "Что предложить, чего избегать и как усилить сервис" },
      { title: "Создаёт wow-эффект", text: "Гость чувствует персональный подход уже с первого контакта" },
    ],
    card: [
      { label: "Любит", value: "паста, морепродукты" },
      { label: "Напиток", value: "лимонад" },
      { label: "Не предлагать", value: "грибы" },
      { label: "Часто заказывает", value: "цезарь" },
      { label: "Предпочитает", value: "стол у окна" },
      { label: "Последний визит", value: "10 дней назад" },
    ],
  },
  effects: {
    badge: "Мобильный официант",
    tab: "Эффекты для гостя, персонала и бизнеса",
    lead: "Персональный сервис",
    accent: "становится системным",
    intro:
      "Food2Mood помогает каждому сотруднику давать персональные рекомендации, учитывать ограничения гостя и использовать данные для роста среднего чека.",
    guest: { title: "Для гостя", items: [
      { title: "Персональный сервис", text: "Рекомендации учитывают вкусы и контекст" },
      { title: "Быстрее выбор", text: "Гостю не нужно долго разбираться в меню" },
      { title: "Учёт ограничений", text: "Меньше риска получить неподходящее блюдо" },
    ] },
    waiter: { title: "Для официанта", items: [
      { title: "Готовые подсказки", text: "Блюда, напитки и дополнения" },
      { title: "Аргументация", text: "Проще объяснить, почему блюдо подходит" },
      { title: "Быстрое обучение", text: "Новые сотрудники быстрее осваивают меню" },
    ] },
    business: { title: "Для бизнеса", items: [
      { title: "Рост среднего чека", text: "Релевантные допродажи на основе предпочтений гостя" },
      { title: "Стандарт сервиса", text: "Качество рекомендаций меньше зависит от опыта сотрудника" },
      { title: "Увеличение лояльности", text: "Гость получает предложение, которое ему действительно подходит" },
    ] },
  },
} as const;

const TEXT_W = { ru: RU_W, en: EN_W } as const;

const W_CAP_ICONS = [
  <IconLayout key="a" className="h-full w-full" />,
  <IconTarget key="b" className="h-full w-full" />,
  <IconWaiter key="c" className="h-full w-full" />,
  <IconChart key="d" className="h-full w-full" />,
];
const W_WOW_ICONS = [
  <IconUser key="a" className="h-full w-full" />,
  <IconHeart key="b" className="h-full w-full" />,
  <IconWaiter key="c" className="h-full w-full" />,
  <IconSparkles key="d" className="h-full w-full" />,
];

/** Слайд «Подсказки для официанта в момент общения с гостем». */
const CAPABILITIES: { icon: React.ReactNode; title: string; text: string; tags?: string[] }[] = [
  {
    icon: <IconLayout className="h-full w-full" />,
    title: "Навигирует по заказу",
    text: "Прогресс-бар помогает официанту понять, что ещё можно предложить гостю",
    tags: ["закуска", "основное", "напиток", "десерт"],
  },
  {
    icon: <IconTarget className="h-full w-full" />,
    title: "Показывает следующий шаг",
    text: "Система показывает подходящие блюда, напитки и дополнения",
  },
  {
    icon: <IconWaiter className="h-full w-full" />,
    title: "Задания официанту",
    text: "На основном экране отображаются актуальные задачи на смену — общие для всех или личные",
  },
  {
    icon: <IconChart className="h-full w-full" />,
    title: "Учитывает бизнес-задачи",
    text: "Приоритеты гибко настраиваются менеджером или управляющим",
  },
];

/** Слайд «Глубокая персонализация как инструмент wow-сервиса». */
const WOW = [
  {
    icon: <IconUser className="h-full w-full" />,
    title: "Показывает профиль гостя",
    text: "Вкусы, ограничения и история предпочтений в одном экране",
  },
  {
    icon: <IconHeart className="h-full w-full" />,
    title: "Помнит привычки гостя",
    text: "Любимые блюда, напитки и особенности сервиса",
  },
  {
    icon: <IconWaiter className="h-full w-full" />,
    title: "Подсказывает персоналу",
    text: "Что предложить, чего избегать и как усилить сервис",
  },
  {
    icon: <IconSparkles className="h-full w-full" />,
    title: "Создаёт wow-эффект",
    text: "Гость чувствует персональный подход уже с первого контакта",
  },
];

/** Пример карточки профиля гостя из презентации — без имени и фото. */
const GUEST_CARD = [
  { label: "Любит", value: "паста, морепродукты" },
  { label: "Напиток", value: "лимонад" },
  { label: "Не предлагать", value: "грибы" },
  { label: "Часто заказывает", value: "цезарь" },
  { label: "Предпочитает", value: "стол у окна" },
  { label: "Последний визит", value: "10 дней назад" },
];

export function WaiterCapabilities({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_W[lang].caps;
  return (
    <DeckSection id="waiter" muted>
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      {/* бенто: прогресс-бар — основной механизм модуля, поэтому крупнее */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 xl:grid-rows-2">
        {c.items.map((it, i) => (
          <BentoCell
            key={it.title}
            icon={W_CAP_ICONS[i]}
            title={it.title}
            text={it.text}
            tags={"tags" in it ? [...it.tags] : undefined}
            size={i === 0 ? "lg" : "sm"}
            span={i === 0 ? "xl:col-span-2 xl:row-span-2" : i === 1 ? "xl:col-span-2" : ""}
          />
        ))}
      </div>

      <SummaryBar icon={<IconSparkles className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

export function WaiterWow({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_W[lang].wow;
  return (
    <DeckSection tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[1fr_380px] lg:items-start">
        {/* Ровная сетка 2x2: растянутая ячейка здесь пустовала — контента в
            карточках мало, и «крупная» ячейка давала дыру, а не акцент. */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {c.items.map((it, i) => (
            <BentoCell key={it.title} icon={W_WOW_ICONS[i]} title={it.title} text={it.text} />
          ))}
        </div>

        {/* Карточка профиля, которую видит официант */}
        <div className="flex flex-col gap-5 rounded-[24px] border border-link/25 bg-link/8 p-6">
          <div className="flex items-center justify-between">
            <p className="m-0 text-[17px] font-medium leading-none text-ink">{c.cardTitle}</p>
            <span className="rounded-full bg-surface-secondary px-3 py-1 text-[12px] leading-none text-ink-secondary">
              {c.table}
            </span>
          </div>
          <ul className="m-0 flex flex-1 list-none flex-col gap-2 p-0">
            {c.card.map((g) => (
              <li
                key={g.label}
                className="flex items-baseline justify-between gap-3 rounded-[16px] border border-border-base bg-surface px-4 py-3"
              >
                <span className="text-[13px] leading-5 text-ink-secondary">{g.label}</span>
                <span className="text-right text-[14px] font-medium leading-5 text-ink">
                  {g.value}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SummaryBar icon={<IconSparkles className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

export function WaiterEffects({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_W[lang].effects;
  return (
    <DeckSection muted tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <EffectColumns
        columns={[
          { icon: <IconUser className="h-full w-full" />, title: c.guest.title, items: c.guest.items.map((i) => ({ ...i })) },
          { icon: <IconWaiter className="h-full w-full" />, title: c.waiter.title, highlighted: true, items: c.waiter.items.map((i) => ({ ...i })) },
          { icon: <IconChart className="h-full w-full" />, title: c.business.title, items: c.business.items.map((i) => ({ ...i })) },
        ]}
      />
    </DeckSection>
  );
}

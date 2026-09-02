import { type Lang } from "../../../i18n";
import {
  DeckHeading,
  DeckLead,
  DeckSection,
  EffectColumns,
  SectionBadge,
  StepCard,
  SummaryBar,
} from "../../deck";
import {
  IconChart,
  IconMail,
  IconMegaphone,
  IconSparkles,
  IconTag,
  IconTarget,
  IconUser,
} from "../../icons";

const RU_A = {
  pipe: {
    badge: "Вкусовые аудитории",
    lead: "Формируем аудитории",
    accent: "для точной коммуникации",
    intro: "Food2Mood анализирует меню и историю заказов, формирует цифровой вкусовой профиль гостей и находит наиболее релевантную аудиторию для конкретного предложения.",
    chain: ["Меню", "Разметка", "Вкусовой профиль", "Сопоставление", "Аудитория"],
    items: [
      { title: "Разметка меню", text: "Блюда получают гастрономические признаки: ингредиенты, вкусы, текстуры, формат подачи и сценарий потребления", tags: ["мясо + рис", "плотная текстура", "яркий вкус", "горячая подача"] },
      { title: "Вкусовой профиль гостя", text: "На основании истории заказов формируется цифровой профиль: любимые ингредиенты, вкусы и поведенческие паттерны", tags: ["любит солёное", "любит острое", "фаворит: мясо"] },
      { title: "Поиск аудитории", text: "Система сопоставляет профиль предложения с профилями клиентской базы и находит наиболее релевантных гостей", tags: ["совпадение 94%", "готовый сегмент"] },
    ],
  },
  match: {
    badge: "Вкусовые аудитории",
    tab: "Как это работает",
    lead: "Каждое сообщение становится",
    accent: "персональной рекомендацией",
    intro: "Система анализирует блюдо, сравнивает его с вкусовыми профилями гостей, исключает нерелевантную аудиторию и генерирует сообщения с разными акцентами.",
    summary: "Больше точечных коммуникаций вместо массовых, которые выжигают базу",
    examplesTitle: "Пример отбора на шаге поиска аудитории",
    take: "Берём в рассылку",
    skip: "Исключён",
    matchWord: "Совпадение",
    steps: [
      { title: "Выбор предложения", text: "Маркетолог выбирает блюдо, новинку или акцию" },
      { title: "Данные о блюде", text: "Система получает карточку блюда из размеченного меню" },
      { title: "Анализ вкусов", text: "Определяет вкусы, ингредиенты, кухню и характеристики блюда" },
      { title: "Поиск аудитории", text: "Система находит тех, кому предложение подходит" },
      { title: "Фильтрация", text: "Исключаются гости с несовпадением или ограничениями" },
      { title: "Готовый сегмент", text: "Аудитория и вкусовые сегменты передаются для дальнейшей коммуникации" },
    ],
    matches: [
      { match: "94%", ok: true, traits: ["Любит креветки", "Часто заказывает супы", "Азиатская кухня"] },
      { match: "75%", ok: true, traits: ["Любит острое", "Заказывает морепродукты", "Часто выбирает первые блюда"] },
      { match: "5%", ok: false, traits: ["Любит сладкое", "Заказывает мясо", "Исключает рыбу из блюд"] },
    ],
  },
  effects: {
    badge: "Вкусовые аудитории",
    tab: "Эффекты для гостя, маркетинга и бизнеса",
    lead: "Точная коммуникация",
    accent: "для большей релевантности",
    intro: "Food2Mood подбирает релевантную аудиторию, адаптирует текст под вкусы гостя и помогает возвращать гостей через предложения, которые им действительно подходят.",
    summary: "Food2Mood превращает CRM из массовой рассылки в персональный канал рекомендаций и повторных продаж",
    guest: { title: "Для гостя", items: [
      { title: "Релевантность", text: "Гость получает сообщения про блюда, которые соответствуют его вкусам" },
      { title: "Меньше рекламного шума", text: "Система исключает гостей, которым предложение не подходит" },
      { title: "Персональный акцент", text: "Одно и то же блюдо описывается с разным смыслом для разных гостей" },
    ] },
    marketing: { title: "Для маркетинга", items: [
      { title: "Быстрый запуск кампаний", text: "Одна идея превращается в готовую кампанию" },
      { title: "Умная аудитория", text: "Система сама находит аудиторию по вкусовому профилю" },
      { title: "Персональные предложения", text: "Сообщения лучше попадают в потребности и интересы гостей" },
    ] },
    business: { title: "Для бизнеса", items: [
      { title: "Рост повторных заказов", text: "Релевантные сообщения чаще приводят к повторному визиту" },
      { title: "Выше конверсия рассылок", text: "Сообщения точнее попадают в интерес гостя" },
      { title: "Обучение системы", text: "Реакции на рассылки возвращаются в профиль и улучшают рекомендации" },
    ] },
  },
} as const;

const EN_A = {
  pipe: {
    badge: "Taste audiences",
    lead: "Building audiences",
    accent: "for precise communication",
    intro: "Food2Mood analyses the menu and order history, builds a digital taste profile of guests and finds the most relevant audience for a particular offer.",
    chain: ["Menu", "Markup", "Taste profile", "Matching", "Audience"],
    items: [
      { title: "Menu markup", text: "Dishes get gastronomic attributes: ingredients, tastes, textures, serving format and consumption scenario", tags: ["meat + rice", "dense texture", "bold flavour", "served hot"] },
      { title: "Guest taste profile", text: "Order history turns into a digital profile: favourite ingredients, tastes and behaviour patterns", tags: ["likes salty", "likes spicy", "favourite: meat"] },
      { title: "Audience search", text: "The system matches the offer profile against the customer base and finds the most relevant guests", tags: ["94% match", "ready segment"] },
    ],
  },
  match: {
    badge: "Taste audiences",
    tab: "How it works",
    lead: "Every message becomes",
    accent: "a personal recommendation",
    intro: "The system analyses the dish, compares it with guest taste profiles, excludes the irrelevant audience and generates messages with different accents.",
    summary: "Targeted communication instead of mass mailings that exhaust the customer base",
    examplesTitle: "Selection example at the audience search step",
    take: "Include in the campaign",
    skip: "Excluded",
    matchWord: "Match",
    steps: [
      { title: "Choosing the offer", text: "The marketer picks a dish, a new item or a promotion" },
      { title: "Dish data", text: "The system pulls the dish card from the tagged menu" },
      { title: "Taste analysis", text: "It determines tastes, ingredients, cuisine and dish attributes" },
      { title: "Audience search", text: "The system finds the guests the offer suits" },
      { title: "Filtering", text: "Guests with a mismatch or restrictions are excluded" },
      { title: "Ready segment", text: "The audience and taste segments are handed over for communication" },
    ],
    matches: [
      { match: "94%", ok: true, traits: ["Likes prawns", "Often orders soups", "Asian cuisine"] },
      { match: "75%", ok: true, traits: ["Likes spicy food", "Orders seafood", "Often picks first courses"] },
      { match: "5%", ok: false, traits: ["Likes sweets", "Orders meat", "Excludes fish"] },
    ],
  },
  effects: {
    badge: "Taste audiences",
    tab: "Effects for guest, marketing and business",
    lead: "Precise communication",
    accent: "for higher relevance",
    intro: "Food2Mood picks the relevant audience, adapts the copy to guest tastes and helps bring guests back with offers that genuinely suit them.",
    summary: "Food2Mood turns CRM into a personal channel of recommendations and repeat sales",
    guest: { title: "For the guest", items: [
      { title: "Relevance", text: "Guests receive messages about dishes that match their tastes" },
      { title: "Less advertising noise", text: "The system leaves out guests the offer does not suit" },
      { title: "Personal accent", text: "The same dish is described differently for different guests" },
    ] },
    marketing: { title: "For marketing", items: [
      { title: "Faster campaign launch", text: "One idea turns into a ready campaign" },
      { title: "Smart audience", text: "The system finds the audience by taste profile itself" },
      { title: "Personal offers", text: "Messages land closer to guest needs and interests" },
    ] },
    business: { title: "For the business", items: [
      { title: "More repeat orders", text: "Relevant messages bring guests back more often" },
      { title: "Higher campaign conversion", text: "Messages match guest interest more precisely" },
      { title: "The system learns", text: "Campaign reactions return to the profile and improve recommendations" },
    ] },
  },
} as const;

const TEXT_A = { ru: RU_A, en: EN_A } as const;

/** Слайд «Формируем аудитории для точной коммуникации». */
const PIPELINE = [
  {
    n: 1,
    title: "Разметка меню",
    text: "Блюда получают гастрономические признаки: ингредиенты, вкусы, текстуры, формат подачи и сценарий потребления",
    tags: ["мясо + рис", "плотная текстура", "яркий вкус", "горячая подача"],
  },
  {
    n: 2,
    title: "Вкусовой профиль гостя",
    text: "На основании истории заказов формируется цифровой профиль: любимые ингредиенты, вкусы и поведенческие паттерны",
    tags: ["любит солёное", "любит острое", "фаворит: мясо"],
  },
  {
    n: 3,
    title: "Поиск аудитории",
    text: "Система сопоставляет профиль предложения с профилями клиентской базы и находит наиболее релевантных гостей",
    tags: ["совпадение 94%", "готовый сегмент"],
  },
];

/** Слайд «Каждое сообщение становится персональной рекомендацией». */
const MESSAGE_FLOW = [
  { n: 1, title: "Выбор предложения", text: "Маркетолог выбирает блюдо, новинку или акцию" },
  { n: 2, title: "Данные о блюде", text: "Система получает карточку блюда из размеченного меню" },
  {
    n: 3,
    title: "Анализ вкусов",
    text: "Определяет вкусы, ингредиенты, кухню и характеристики блюда",
  },
  { n: 4, title: "Поиск аудитории", text: "Система находит тех, кому предложение подходит" },
  { n: 5, title: "Фильтрация", text: "Исключаются гости с несовпадением или ограничениями" },
  {
    n: 6,
    title: "Готовый сегмент",
    text: "Аудитория и вкусовые сегменты передаются для дальнейшей коммуникации",
  },
];

/** Примеры отбора из презентации — обезличенные, без имён гостей. */
const MATCHES = [
  {
    match: "94%",
    verdict: "Берём в рассылку",
    ok: true,
    traits: ["Любит креветки", "Часто заказывает супы", "Азиатская кухня"],
  },
  {
    match: "75%",
    verdict: "Берём в рассылку",
    ok: true,
    traits: ["Любит острое", "Заказывает морепродукты", "Часто выбирает первые блюда"],
  },
  {
    match: "5%",
    verdict: "Исключён",
    ok: false,
    traits: ["Любит сладкое", "Заказывает мясо", "Исключает рыбу из блюд"],
  },
];

export function AudiencePipeline({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_A[lang].pipe;
  return (
    <DeckSection id="audiences">
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {c.items.map((it, i) => (
          <StepCard
            key={it.title}
            n={i + 1}
            title={it.title}
            text={it.text}
            tags={[...it.tags]}
            span={i === 0 ? "lg:col-span-2" : ""}
            big={i === 0}
          />
        ))}
      </div>

      {/* Цепочка: на телефоне — вертикальный список со стрелками вниз,
          горизонтальный ряд там рассыпался на случайные переносы */}
      {/* чипы идут подряд и переносятся как текст: вертикальная «лесенка»
          со стрелками сбоку выглядела случайной */}
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2 rounded-[24px] bg-invert-bg p-5 sm:gap-x-3 lg:px-7 lg:py-6">
        {c.chain.map((s, i, a) => (
          <span key={s} className="flex items-center gap-2 sm:gap-3">
            <span className="rounded-full border border-white/15 bg-white/8 px-3.5 py-2 text-[14px] leading-none text-white">
              {s}
            </span>
            {i < a.length - 1 && (
              <span aria-hidden="true" className="text-brand-lime">
                →
              </span>
            )}
          </span>
        ))}
      </div>

    </DeckSection>
  );
}

export function AudienceMatching({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_A[lang].match;
  return (
    <DeckSection muted tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[1fr_360px] lg:items-stretch">
        {/* шесть шагов заполняют высоту колонки двумя рядами, чтобы низ
            совпадал с колонкой примеров справа */}
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:h-full xl:grid-cols-3 xl:grid-rows-2">
          {c.steps.map((s, i) => (
            <StepCard key={s.title} n={i + 1} title={s.title} text={s.text} />
          ))}
        </div>

        <div className="flex flex-col gap-2 lg:h-full">
          <p className="m-0 text-[13px] uppercase tracking-[0.04em] text-ink-muted">
            {c.examplesTitle}
          </p>
          {c.matches.map((m) => (
            <div
              key={m.match}
              className={`flex flex-col gap-4 rounded-[24px] border p-6 sm:justify-between ${
                m.ok ? "border-brand-lime bg-brand-lime/20" : "border-border-base bg-surface-secondary"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span
                  className={`rounded-full px-3 py-1.5 text-[13px] leading-none ${
                    m.ok ? "bg-brand-lime text-[#19191a]" : "bg-ink-muted/20 text-ink"
                  }`}
                >
                  {c.matchWord} {m.match}
                </span>
                <span className="text-[13px] font-medium leading-none text-ink">{m.ok ? c.take : c.skip}</span>
              </div>
              <ul className="m-0 flex list-none flex-col gap-1 p-0">
                {m.traits.map((t) => (
                  <li key={t} className="text-[13px] leading-5 text-ink-secondary">
                    · {t}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <SummaryBar icon={<IconMail className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

export function AudienceEffects({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT_A[lang].effects;
  return (
    <DeckSection tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <EffectColumns
        columns={[
          { icon: <IconUser className="h-full w-full" />, title: c.guest.title, items: c.guest.items.map((i) => ({ ...i })) },
          { icon: <IconMegaphone className="h-full w-full" />, title: c.marketing.title, highlighted: true, items: c.marketing.items.map((i) => ({ ...i })) },
          { icon: <IconChart className="h-full w-full" />, title: c.business.title, items: c.business.items.map((i) => ({ ...i })) },
        ]}
      />

      <SummaryBar icon={<IconSparkles className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

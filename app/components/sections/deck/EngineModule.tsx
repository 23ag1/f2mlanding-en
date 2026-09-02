import { type Lang } from "../../../i18n";
import {
  DeckHeading,
  DeckLead,
  DeckSection,
  EffectColumns,
  BentoCell,
  SectionBadge,
  StepCard,
  SummaryBar,
} from "../../deck";
import {
  IconBasket,
  IconChart,
  IconEyeOff,
  IconHeart,
  IconSliders,
  IconSparkles,
  IconTag,
  IconTarget,
  IconUser,
  IconShield,
} from "../../icons";

/** Раздел «Рекомендательный движок»: возможности, результат A/B, путь данных,
 *  настройки и эффекты. Тексты двух языков лежат рядом — так виден полный
 *  комплект строк одного модуля. */
const RU = {
  caps: {
    badge: "Рекомендательный движок",
    lead: "Рекомендательный движок",
    accent: "внутри приложения",
    intro:
      "Food2Mood анализирует историю покупок гостей, размечает меню по вкусовым характеристикам и формирует цифровой вкусовой профиль пользователя. На основе этих данных обученные ML-модели определяют, какие блюда, дополнения и сочетания с наибольшей вероятностью подойдут конкретному гостю.",
    summary: "Данные о госте + разметка меню + ML-модели = точные персональные рекомендации",
    items: [
      {
        title: "Анализирует историю покупок",
        text: "Определяет устойчивые предпочтения, паттерны выбора и частые сценарии заказа",
        tags: ["повторяющиеся позиции", "любимые категории", "время визита", "состав корзины"],
      },
      {
        title: "Размечает меню и пользователей",
        text: "Тегирует блюда и гостей по вкусам, ингредиентам, кухням, форматам и ограничениям",
      },
      {
        title: "Понимает сочетаемость и допродажи",
        text: "Выявляет, какие блюда, напитки и дополнения чаще всего подходят друг к другу",
      },
      {
        title: "Использует обученные ML-модели",
        text: "Формирует рекомендации на основе вкусового профиля, корзины и контекста заказа",
      },
    ],
  },
  ab: {
    badge: "Рекомендательный движок",
    tab: "Проверено на практике",
    lead: "Результаты A/B теста",
    accent: "в приложении сети кофеен",
    value: "+4%",
    claim: "К выручке допродажами",
    claimRest: "в сравнении с обычной рекомендательной системой",
    note: "Замер за первую неделю работы по результатам тестирования в приложении. Сравнение велось не с отсутствием рекомендаций, а с уже работавшей стандартной логикой выдачи.",
  },
  flow: {
    badge: "Рекомендательный движок",
    tab: "Как это работает",
    lead: "От данных о госте",
    accent: "до персональной рекомендации",
    intro:
      "Приложение передаёт Food2Mood идентификатор гостя и текущую корзину, а рекомендательный движок сопоставляет их с вкусовым профилем и размеченным меню и возвращает персональную выдачу.",
    summary:
      "Движок работает в двух сценариях: формирует персональную выдачу по user_id или рекомендует следующее блюдо с учётом уже собранной корзины",
    items: [
      { title: "Идентификация", text: "Приложение передаёт user_id, по которому Food2Mood находит вкусовой профиль и историю заказов" },
      { title: "Вкусовой профиль", text: "Система учитывает историю покупок и уже известные предпочтения гостя", tags: ["острое", "рыба", "азиатская кухня", "лёгкие блюда"] },
      { title: "Real-time рекомендации", text: "Приложение передаёт данные о поведении гостя, и движок подстраивает выдачу под текущую ситуацию" },
      { title: "Бизнес-настройки", text: "Движок учитывает правила и приоритеты, заданные рестораном в админ-панели" },
      { title: "Баланс интересов", text: "В выдачу попадают блюда, которые подходят гостю и отвечают задачам заведения" },
    ],
  },
  settings: {
    badge: "Рекомендательный движок",
    tab: "Управление рекомендациями",
    lead: "Управление",
    accent: "и настройка рекомендаций",
    intro:
      "Ресторан задаёт правила и приоритеты, а рекомендации показывают нужные блюда тем гостям, которым они действительно подходят.",
    summary: "Food2Mood находит баланс между релевантностью для гостя и коммерческими задачами ресторана",
    items: [
      { title: "Идеальный заказ", text: "Задаёт целевую структуру заказа, к которой движок стремится при подборе дополнений", sample: ["Основное блюдо", "Напиток", "Десерт"] },
      { title: "Маржинальные блюда", text: "Повышает приоритет высокомаржинальных позиций среди релевантных рекомендаций", sample: ["Домашний лимонад ↑", "Чизкейк ↑"] },
      { title: "Гастропары", text: "Задаёт правильные сочетания блюд, напитков и дополнений", sample: ["Стейк + красное вино", "Рыба + белое вино"] },
      { title: "Go-list и стоп-лист", text: "Усиливает позиции, которые нужно продавать, и исключает недоступные или нежелательные блюда", sample: ["Сырная тарелка ↑", "Паста с грибами ✕"] },
    ],
  },
  effects: {
    badge: "Рекомендательный движок",
    tab: "Эффекты для гостя и ресторана",
    lead: "Гость быстрее выбирает,",
    accent: "ресторан управляет спросом",
    intro:
      "Food2Mood персонализирует выдачу внутри цифрового меню, помогает быстрее находить подходящие блюда и использует историю заказов и текущую корзину для следующих рекомендаций.",
    summary: "Чем больше история взаимодействия с гостем, тем точнее персональная выдача и рекомендации к корзине",
    guestTitle: "Для гостя",
    restaurantTitle: "Для ресторана",
    guest: [
      { title: "Быстрый выбор", text: "Не нужно просматривать всё меню вручную" },
      { title: "Персональная выдача", text: "Блюда ранжируются с учётом вкусов" },
      { title: "Релевантные дополнения", text: "Предлагаются позиции, подходящие к заказу" },
    ],
    restaurant: [
      { title: "Рост конверсии", text: "Персональная выдача помогает быстрее перейти к заказу" },
      { title: "Рост среднего чека", text: "Релевантные дополнения увеличивают состав корзины" },
      { title: "Управляемые рекомендации", text: "Бизнес-приоритеты учитываются вместе с интересами гостя" },
    ],
  },
} as const;

const EN = {
  caps: {
    badge: "Recommendation engine",
    lead: "The recommendation engine",
    accent: "inside your app",
    intro:
      "Food2Mood analyses the purchase history of guests, tags the menu by taste attributes and builds a digital taste profile of the user. Trained ML models then decide which dishes, add-ons and combinations are most likely to suit a particular guest.",
    summary: "Guest data + menu markup + ML models = accurate personal recommendations",
    items: [
      { title: "Analyses purchase history", text: "Detects stable preferences, choice patterns and frequent ordering scenarios", tags: ["repeat items", "favourite categories", "visit time", "cart composition"] },
      { title: "Tags the menu and the users", text: "Labels dishes and guests by tastes, ingredients, cuisines, formats and restrictions" },
      { title: "Understands pairings and upsells", text: "Finds which dishes, drinks and add-ons go together most often" },
      { title: "Uses trained ML models", text: "Builds recommendations from the taste profile, the cart and the order context" },
    ],
  },
  ab: {
    badge: "Recommendation engine",
    tab: "Proven in practice",
    lead: "A/B test results",
    accent: "in a coffee chain app",
    value: "+4%",
    claim: "to revenue from upsells",
    claimRest: "compared with a conventional recommendation system",
    note: "Measured over the first week of the test in the app. The comparison was not against having no recommendations, but against the standard ranking logic already in place.",
  },
  flow: {
    badge: "Recommendation engine",
    tab: "How it works",
    lead: "From guest data",
    accent: "to a personal recommendation",
    intro:
      "The app passes Food2Mood a guest id and the current cart; the engine matches them against the taste profile and the tagged menu and returns a personal ranking.",
    summary:
      "The engine runs in two scenarios: it builds a personal ranking by user id, or recommends the next dish given the cart already assembled",
    items: [
      { title: "Identification", text: "The app passes a user_id, and Food2Mood finds the taste profile and order history" },
      { title: "Taste profile", text: "The system uses purchase history and the preferences already known", tags: ["spicy", "fish", "asian cuisine", "light dishes"] },
      { title: "Real-time recommendations", text: "The app sends behaviour data, and the engine adjusts the ranking to the current situation" },
      { title: "Business settings", text: "The engine respects the rules and priorities set by the restaurant in the admin panel" },
      { title: "Balance of interests", text: "The ranking keeps dishes that suit the guest and serve the goals of the venue" },
    ],
  },
  settings: {
    badge: "Recommendation engine",
    tab: "Managing recommendations",
    lead: "Managing",
    accent: "and tuning recommendations",
    intro:
      "The restaurant sets the rules and priorities, and recommendations show the right dishes to the guests they actually suit.",
    summary: "Food2Mood balances relevance for the guest against the commercial goals of the restaurant",
    items: [
      { title: "Ideal order", text: "Defines the target order structure the engine aims for when picking add-ons", sample: ["Main course", "Drink", "Dessert"] },
      { title: "High-margin dishes", text: "Raises the priority of high-margin items among the relevant recommendations", sample: ["House lemonade ↑", "Cheesecake ↑"] },
      { title: "Food pairings", text: "Defines correct combinations of dishes, drinks and add-ons", sample: ["Steak + red wine", "Fish + white wine"] },
      { title: "Go-list and stop-list", text: "Boosts the items that need to sell and excludes the unavailable or unwanted ones", sample: ["Cheese plate ↑", "Mushroom pasta ✕"] },
    ],
  },
  effects: {
    badge: "Recommendation engine",
    tab: "Effects for the guest and the restaurant",
    lead: "The guest chooses faster,",
    accent: "the restaurant steers demand",
    intro:
      "Food2Mood personalises the ranking inside the digital menu, helps guests find suitable dishes faster and uses order history and the current cart for the next recommendations.",
    summary:
      "The longer the history with a guest, the sharper the personal ranking and the cart recommendations",
    guestTitle: "For the guest",
    restaurantTitle: "For the restaurant",
    guest: [
      { title: "Faster choice", text: "No need to scan the whole menu by hand" },
      { title: "Personal ranking", text: "Dishes are ordered with tastes in mind" },
      { title: "Relevant add-ons", text: "Suggested items match the order" },
    ],
    restaurant: [
      { title: "Higher conversion", text: "A personal ranking gets guests to the order faster" },
      { title: "Higher average check", text: "Relevant add-ons grow the basket" },
      { title: "Steerable recommendations", text: "Business priorities are respected alongside guest interests" },
    ],
  },
} as const;

const TEXT = { ru: RU, en: EN } as const;

const CAP_ICONS = [
  <IconHeart key="a" className="h-full w-full" />,
  <IconTag key="b" className="h-full w-full" />,
  <IconBasket key="c" className="h-full w-full" />,
  <IconSparkles key="d" className="h-full w-full" />,
];

const SET_ICONS = [
  <IconTarget key="a" className="h-full w-full" />,
  <IconChart key="b" className="h-full w-full" />,
  <IconSparkles key="c" className="h-full w-full" />,
  <IconEyeOff key="d" className="h-full w-full" />,
];

export function EngineCapabilities({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang].caps;
  return (
    <DeckSection id="engine">
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      {/* бенто: главная возможность — крупной ячейкой на два ряда */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 xl:grid-rows-2">
        {c.items.map((it, i) => (
          <BentoCell
            key={it.title}
            icon={CAP_ICONS[i]}
            title={it.title}
            text={it.text}
            tags={"tags" in it ? [...it.tags] : undefined}
            size={i === 0 ? "lg" : "sm"}
            span={i === 0 ? "xl:col-span-2 xl:row-span-2" : i === 1 ? "xl:col-span-2" : ""}
          />
        ))}
      </div>

      <SummaryBar icon={<IconChart className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

export function AbResult({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang].ab;
  return (
    <DeckSection muted tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
      </div>

      <div className="flex flex-col items-center gap-8 lg:flex-row lg:gap-14">
        <div className="flex h-[200px] w-[200px] shrink-0 items-center justify-center rounded-full bg-brand-lime shadow-[0_24px_60px_-30px_rgba(120,150,10,0.6)] sm:h-[240px] sm:w-[240px] lg:h-[320px] lg:w-[320px]">
          <span className="text-[56px] font-medium leading-none text-[#19191a] sm:text-[68px] lg:text-[92px]">
            {c.value}
          </span>
        </div>
        <div className="flex flex-col gap-4">
          <p className="m-0 text-[24px] font-medium leading-[1.2] text-ink lg:text-[32px]">
            <span className="text-link">{c.claim}</span> {c.claimRest}
          </p>
          <p className="m-0 text-[15px] leading-[1.45] text-ink-secondary">{c.note}</p>
        </div>
      </div>
    </DeckSection>
  );
}

export function EngineFlow({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang].flow;
  return (
    <DeckSection tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      {/* бенто: первый и последние шаги шире — вход и результат цепочки */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {c.items.map((s, i) => (
          <StepCard
            key={s.title}
            n={i + 1}
            title={s.title}
            text={s.text}
            tags={"tags" in s ? [...s.tags] : undefined}
            span={i === 0 || i >= c.items.length - 2 ? "lg:col-span-2" : ""}
            big={i === 0}
          />
        ))}
      </div>

      <SummaryBar icon={<IconSliders className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

export function EngineSettings({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang].settings;
  return (
    <DeckSection muted tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 xl:grid-rows-2">
        {c.items.map((s, i) => (
          <BentoCell
            key={s.title}
            icon={SET_ICONS[i]}
            title={s.title}
            text={s.text}
            tags={[...s.sample]}
            size={i === 0 ? "lg" : "sm"}
            span={i === 0 ? "xl:col-span-2 xl:row-span-2" : i === 3 ? "xl:col-span-2" : ""}
          />
        ))}
      </div>

      <SummaryBar icon={<IconShield className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

export function EngineEffects({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang].effects;
  return (
    <DeckSection tight>
      <div className="flex flex-col gap-5">
        <SectionBadge tab={c.tab}>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} />
        <DeckLead>{c.intro}</DeckLead>
      </div>

      <EffectColumns
        columns={[
          {
            icon: <IconUser className="h-full w-full" />,
            title: c.guestTitle,
            items: c.guest.map((i) => ({ ...i })),
          },
          {
            icon: <IconChart className="h-full w-full" />,
            title: c.restaurantTitle,
            items: c.restaurant.map((i) => ({ ...i })),
          },
        ]}
      />

      <SummaryBar icon={<IconSparkles className="h-full w-full" />}>{c.summary}</SummaryBar>
    </DeckSection>
  );
}

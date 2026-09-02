"use client";

import { type Lang } from "../../i18n";

import { useState } from "react";

const GUEST_ITEMS: { q: string; a?: string }[] = [
  {
    q: "Что это за рекомендации в меню?",
    a: "Заведение подключило Food2Mood — систему, которая меняет порядок блюд в меню под конкретного гостя. Наверх поднимается то, что скорее всего вам подойдёт, вместо одинакового списка для всех.",
  },
  {
    q: "Откуда система знает, что мне нравится?",
    a: "Из ваших заказов в этом приложении и текущей корзины. Система определяет любимые вкусы, ингредиенты и кухни и сопоставляет их с меню заведения. Чем больше заказов, тем точнее подборка.",
  },
  {
    q: "Мне будут показывать рекламу?",
    a: "Нет. Рекомендации меняют порядок блюд внутри меню — никаких баннеров и всплывающих предложений. Это подсказка, а не реклама.",
  },
  {
    q: "Что происходит с моими данными?",
    a: "Обработка ведётся по 152-ФЗ, компания внесена в реестр операторов персональных данных. Система работает внутри приложения заведения; наружу передаются служебные данные — идентификатор и разметка меню, а не сведения о вас.",
  },
  {
    q: "Учитываются ли ограничения по составу?",
    a: "Да. Блюда с ингредиентами, которые вы исключили, и позиции, которых сейчас нет на кухне, в подборку не попадают.",
  },
  {
    q: "Можно не пользоваться рекомендациями?",
    a: "Да. Без истории заказов меню работает как обычно — подборка просто не появится. Полный список блюд всегда остаётся доступен.",
  },
  {
    q: "Почему официант предлагает именно эти блюда?",
    a: "Если заведение подключило модуль для персонала, официант видит подсказку на основе того же профиля: что подойдёт вам и чем логично дополнить заказ.",
  },
  {
    q: "Где встречаются такие рекомендации?",
    a: "В приложениях ресторанов, сетей кофеен, сервисов доставки и готовой еды, которые подключили Food2Mood.",
  },
];


const ITEMS_EN: { q: string; a?: string }[] = [
  { q: "What is Food2Mood?", a: "A recommendation system for restaurants and food-service chains. It builds a digital taste profile of the guest, matches it against the tagged menu and suggests what to offer a particular person at a particular moment instead of the same menu for everyone." },
  { q: "What modules does the product include?", a: "Three. The recommendation engine returns personal ranking over API. The waiter module shows prompts to the floor staff. Taste audiences build segments from taste and behaviour patterns for marketing. All three share one core and can be connected separately." },
  { q: "How does the engine connect to our app?", a: "Over API: the system takes a user id and returns an ordered menu — a ranked list of dishes for that guest. It plugs into your existing app, so there is no need to build a separate interface." },
  { q: "Do we have to replace the restaurant POS?", a: "No. The engine works on top of your current stack: it receives the menu markup and order data and returns the ranking back to your app or to the waiter assistant." },
  { q: "What can the restaurant configure?", a: "Priority dishes, exclusions, food pairings, stop-list and go-list, a separate boost for high-margin items and the structure of the ideal order. The engine builds recommendations inside those rules, not against them." },
  { q: "What results are there already?", a: "A coffee chain: +5% to upsells and +5% to their share of app revenue in the first week of an A/B test. An author-cuisine restaurant: +10.6% to the average check. A ready-meal service: a pilot with a forecast of +10% to conversion. A federal retailer: a ready-meal pilot with a forecast of +2% to GTV at scale." },
  { q: "How does it look for the waiter?", a: "The waiter opens the table, sees the guest profile and ready prompts: what to recommend and what to add to the order. A manager can set a task — for the whole shift or for one employee — and track how it is going." },
  { q: "Where does the system learn tastes from?", a: "From order history, the current cart and behaviour in the app. This is matched against the menu markup — tastes, ingredients, cuisine and dish attributes — and the personal ranking is assembled from the overlaps." },
  { q: "How are taste audiences different from ordinary mailings?", a: "The audience is collected by taste segments rather than by broad traits: the system picks guests for whom the offer is genuinely relevant and excludes the rest. Targeted communication instead of mass mailings that burn the base." },
  { q: "How do we start?", a: "Send a request — we will discuss the tasks of your venue, pick a suitable module and pilot terms. An A/B test on your own audience is used to measure the effect." },
];

const ITEMS: { q: string; a?: string }[] = [
  {
    q: "Что такое Food2Mood?",
    a: "Рекомендательная система для ресторанов и сетей общепита. Она строит цифровой вкусовой профиль гостя, сопоставляет его с размеченным меню и подсказывает, что предложить конкретному человеку в конкретный момент, вместо одинакового меню для всех.",
  },
  {
    q: "Из каких модулей состоит продукт?",
    a: "Из трёх. Рекомендательный движок отдаёт персональную выдачу по API. Модуль для мобильного официанта показывает подсказки персоналу в зале. Вкусовые аудитории собирают сегменты по вкусовым и поведенческим паттернам для маркетинга. Модули работают на одном ядре и подключаются по отдельности.",
  },
  {
    q: "Как движок подключается к нашему приложению?",
    a: "По API: система принимает идентификатор пользователя и возвращает упорядоченное меню — ранжированный список блюд под этого гостя. Интеграция встраивается в существующее приложение, отдельный интерфейс для гостя разрабатывать не нужно.",
  },
  {
    q: "Нужно ли менять учётную систему ресторана?",
    a: "Нет. Движок работает поверх текущего контура: получает разметку меню и данные о заказах, а выдачу возвращает обратно в ваше приложение или в мобильного официанта.",
  },
  {
    q: "Что ресторан может настроить сам?",
    a: "В админ-панели задаются приоритетные блюда, исключения, гастропары, стоп-лист и go-list, отдельный буст маржинальных позиций и структура идеального заказа. Движок строит рекомендации внутри этих правил, а не вопреки им.",
  },
  {
    q: "Какие результаты уже есть?",
    a: "В сети кофеен — +5% к допродажам и +5% к их доле в выручке приложения за первую неделю A/B-теста. В ресторане авторской кухни — +10,6% к среднему чеку. В сервисе готовой еды — пилот с прогнозом +10% к конверсии. В федеральной сети ритейла — пилот в разделе готовой еды с прогнозом +2% к GTV при масштабировании.",
  },
  {
    q: "Как это выглядит для официанта?",
    a: "Официант открывает стол, видит профиль гостя и готовые подсказки: что рекомендовать и чем дополнить заказ. Управляющий может выставить задание — общее для смены или индивидуальное для конкретного сотрудника — и следить за его выполнением.",
  },
  {
    q: "Откуда система знает вкусы гостя?",
    a: "Из истории заказов, текущей корзины и поведения в приложении. Эти данные сопоставляются с разметкой меню — вкусами, ингредиентами, кухней и характеристиками блюд, — и из совпадений собирается персональная выдача.",
  },
  {
    q: "Чем вкусовые аудитории отличаются от обычных рассылок?",
    a: "Аудитория набирается не по общим признакам, а по вкусовым сегментам: система отбирает гостей, которым предложение действительно релевантно, и исключает остальных. Это точечные коммуникации вместо массовых, которые выжигают базу.",
  },
  {
    q: "С чего начать?",
    a: "Оставьте заявку — обсудим задачи заведения, выберем подходящий модуль и условия пилота. Для оценки эффекта используется A/B-тест на вашей аудитории.",
  },
];

function AccordionItem({
  q,
  a,
  open,
  onToggle,
}: {
  q: string;
  a?: string;
  open: boolean;
  onToggle: () => void;
}) {
  // Пункт без ответа не должен притворяться раскрывающимся: раньше клик
  // переключал aria-expanded и иконку, а высота строки не менялась —
  // интерфейс не отличал «свёрнуто» от «развёрнуто, но пусто».
  if (!a) {
    return (
      <div className="border-b border-border-base">
        <div className="flex w-full items-center justify-between gap-4 py-4 text-left">
          <span className="text-[16px] leading-[1.3] text-ink">{q}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="border-b border-border-base">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent-indigo"
      >
        <span className="text-[16px] leading-[1.3] text-ink">{q}</span>
        {/* «−», а не «×»: крестик читается как «удалить» */}
        <span className="shrink-0 text-[20px] leading-none text-ink-secondary">
          {open ? "−" : "+"}
        </span>
      </button>
      {/* высота анимируется через grid-template-rows — height animate нельзя */}
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open && a ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          {a && <p className="pb-5 pr-8 text-[14px] leading-[1.5] text-ink-secondary">{a}</p>}
        </div>
      </div>
    </div>
  );
}

function SideCard({
  title,
  text,
  cta,
  href,
  external = false,
}: {
  title: string;
  text: string;
  cta: string;
  href: string;
  external?: boolean;
}) {
  return (
    <div className="flex flex-col gap-4 rounded-[24px] border border-border-base bg-card p-6 sm:justify-between sm:gap-6">
      <p className="text-[18px] font-medium text-ink">{title}</p>
      <p className="text-[14px] leading-[1.4] text-ink-secondary">{text}</p>
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className="flex min-h-[44px] items-center text-[14px] font-medium text-link hover:underline lg:min-h-0"
      >
        {cta} →
      </a>
    </div>
  );
}

export function Faq({
  leadHref = "#lead",
  audience = "business",
  lang = "ru",
}: {
  leadHref?: string;
  /** у гостя другие вопросы: не про интеграцию, а про его выбор и данные */
  audience?: "guest" | "business";
  lang?: Lang;
}) {
  // все пункты свёрнуты: раскрывать один по умолчанию незачем
  const [open, setOpen] = useState<number>(-1);
  const guest = audience === "guest";
  const items = lang === "en" ? ITEMS_EN : guest ? GUEST_ITEMS : ITEMS;
  const en = lang === "en";

  return (
    <section id="faq" className="relative w-full bg-surface py-10 lg:py-16">
      <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div>
          <h2 className="mb-6 text-[26px] font-medium leading-[1.15] text-ink sm:text-[30px] lg:text-[34px]">
            FAQ
          </h2>
          <div>
            {items.map((it, i) => (
              <AccordionItem
                key={it.q}
                q={it.q}
                a={it.a}
                open={open === i}
                onToggle={() => setOpen(open === i ? -1 : i)}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4">
          {/* карточка вела на форму заявки, но обещала документацию,
              которой нет: заменена на реальные публикации о продукте */}
          <SideCard
            title={en ? "Product materials" : "Материалы о продукте"}
            text={en ? "RBC Style and SberBusiness Live on how restaurants use AI in recommendations" : "РБК Стиль и SberBusiness Live — о том, как рестораны используют ИИ в рекомендациях"}
            cta={en ? "Read RBC Style" : "Читать РБК Стиль"}
            href="https://style.rbc.ru/people/68da9f419a7947589f0d49ee"
            external
          />
          <SideCard
            title={en ? "Still have a question?" : "Не нашли ответ на свой вопрос?"}
            text={
              guest
                ? "Напишите нам — ответим на вопросы о рекомендациях и данных"
                : en
                  ? "Send a request — we will discuss your tasks and pilot terms"
                  : "Оставьте заявку — обсудим задачи заведения и условия пилота"
            }
            cta={guest ? "Написать нам" : en ? "Send a request" : "Оставить заявку"}
            href={leadHref}
          />
        </div>
      </div>
    </section>
  );
}

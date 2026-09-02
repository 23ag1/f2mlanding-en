import Link from "next/link";
/** Продукт состоит из трёх модулей плюс общий для них слой настроек и
 *  вкусового профиля — по ним и разложены карточки. */
const MODULES = [
  {
    title: "Рекомендательный движок",
    desc: "Ядро системы. Принимает по API идентификатор гостя и возвращает ранжированное меню — порядок блюд, собранный под конкретного человека",
  },
  {
    title: "Рекомендации в мобильном официанте",
    desc: "Подсказки персоналу в зале: что предложить гостю здесь и сейчас — с учётом стоп-листа, маржинальности и гастропар",
  },
  {
    title: "Вкусовые аудитории",
    desc: "Точный поиск аудитории через глубокую сегментацию по вкусовым и поведенческим паттернам вместо массовых рассылок",
  },
  {
    title: "Цифровой вкусовой профиль",
    desc: "Система разбирает историю заказов и текущую корзину гостя и сопоставляет их с размеченным меню ресторана",
  },
  {
    title: "Бизнес-настройка",
    desc: "Ресторан задаёт приоритетные блюда, исключения, цели по среднему чеку и правила — движок строит выдачу в этих рамках",
  },
];

/** Что ресторан выставляет в админ-панели — движок строит выдачу в этих
 *  рамках, а не вопреки им. */
const SETTINGS = [
  { title: "Приоритетные блюда", desc: "Позиции, которые нужно продвигать в выдаче" },
  { title: "Исключения и стоп-лист", desc: "Блюда, которых сейчас нет или которые не предлагаем" },
  { title: "Бизнес-цели", desc: "Идеальный заказ, маржинальные позиции, гастропары" },
  { title: "Правила и ограничения", desc: "Учёт исключённых ингредиентов и доступности блюда" },
];

function DataCard({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="flex flex-1 flex-col gap-6 rounded-[24px] border border-border-base bg-card p-8">
      <p className="text-[20px] font-medium leading-6 text-[#fefefe]">{title}</p>
      <p className="text-[15px] leading-5 text-[#a8b1be]">{desc}</p>
    </div>
  );
}

function Ticker() {
  const items = Array.from({ length: 6 });
  return (
    <div className="w-full overflow-hidden py-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      <div className="flex w-max animate-marquee items-center gap-6">
        {items.map((_, i) => (
          <div key={i} className="flex items-center gap-6">
            <span className="whitespace-nowrap text-[17px] leading-7 text-[#a8b1be]">
              Персональная выдача вместо общего меню
            </span>
            <span className="h-2 w-2 shrink-0 rounded-[2.5px] bg-[#def394]" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function DarkSolution() {
  return (
    <section className="relative w-full bg-black py-14 lg:py-24">
      <div className="container-shell flex flex-col items-center gap-10 lg:gap-[60px]">
        {/* Переключатель разделов. Раньше это были два <span> без обработчиков:
            выглядит ровно как рабочая навигация в шапке (та же заливка, та же
            рамка, тот же индиговый активный чип), но не нажимается. Плюс у
            чипов были разные радиусы — 20px против пилюли. */}
        <nav className="flex items-center gap-1 rounded-full border border-[#d3dae2] bg-[#eef2f7] p-1">
          <Link
            href="/for-business/"
            className="rounded-full px-6 py-3 text-[17px] leading-7 text-[#19191a] transition-colors hover:bg-white"
          >
            Для клиента
          </Link>
          <Link
            href="/for-business/"
            aria-current="page"
            className="rounded-full bg-accent-indigo px-6 py-3 text-[17px] leading-7 text-white"
          >
            Для бизнеса
          </Link>
        </nav>

        {/* Heading */}
        <h2 className="max-w-[876px] text-center text-[32px] font-medium leading-[1.1] text-[#fefefe] sm:text-[40px] lg:text-[46px]">
          Food2Mood — комплексное решение задач по удержанию гостей
        </h2>
      </div>

      {/* Card grid */}
      <div className="mx-auto mt-10 flex max-w-[1008px] flex-col gap-4 px-4 sm:px-8 lg:mt-[60px] lg:px-0">
        {/* Row 1: two cards + showcase */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-stretch">
          <div className="flex flex-1 flex-col gap-4">
            <DataCard {...MODULES[0]} />
            <DataCard {...MODULES[1]} />
          </div>
          {/* Здесь стоял скриншот стороннего продукта (Active Directory,
              оргструктура, корпоративные чаты) — к Food2Mood он отношения не
              имеет. Вместо него — состав настроек движка из админ-панели. */}
          <div className="flex flex-1 flex-col gap-5 rounded-[24px] border border-[#3c3d40] bg-[#0c0c0d] p-8">
            <p className="m-0 text-[15px] leading-5 text-[#79818d]">
              Настройки рекомендаций
            </p>
            <ul className="m-0 flex list-none flex-col gap-3 p-0">
              {SETTINGS.map((it, i) => (
                <li
                  key={it.title}
                  className="flex items-start gap-4 rounded-[16px] border border-border-base bg-card px-5 py-4"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#232324] text-[13px] leading-none text-[#def394]">
                    {i + 1}
                  </span>
                  <span className="flex flex-col gap-1">
                    <span className="text-[16px] font-medium leading-5 text-[#fefefe]">
                      {it.title}
                    </span>
                    <span className="text-[14px] leading-5 text-[#a8b1be]">{it.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Ticker />

        {/* Row 3: three cards */}
        <div className="flex flex-col gap-4 lg:flex-row">
          <DataCard {...MODULES[2]} />
          <DataCard {...MODULES[3]} />
          <DataCard {...MODULES[4]} />
        </div>
      </div>
    </section>
  );
}

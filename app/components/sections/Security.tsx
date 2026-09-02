import { ShieldCheck } from "../icons";
import { type Lang } from "../../i18n";

const GUEST_FACTS = [
  {
    title: "Данные обрабатываются по 152-ФЗ",
    desc: "Компания внесена в реестр операторов персональных данных",
  },
  {
    title: "Профиль остаётся у заведения",
    desc: "Система работает внутри приложения ресторана и не продаёт данные на сторону",
  },
  {
    title: "Обмен только служебными данными",
    desc: "Наружу уходят идентификатор и разметка меню, а не сведения о вас",
  },
  {
    title: "Рекомендации, а не реклама",
    desc: "Подборка меняет порядок блюд в меню, а не показывает баннеры",
  },
  {
    title: "Учитываются ограничения",
    desc: "Блюда с нежелательными ингредиентами и недоступные позиции не предлагаются",
  },
  {
    title: "Профиль можно не заводить",
    desc: "Без истории заказов меню работает как обычно — рекомендации просто не появятся",
  },
];


const FACTS_EN = [
  { title: "Personal data operator", desc: "The company is listed in the operators register; guest data is processed under Russian law" },
  { title: "Two registered programs", desc: "The recommendation engine and related modules are registered as in-house software" },
  { title: "Moscow IT startup register", desc: "Food2Mood is listed in the city IT startup register and works with Russian chains" },
  { title: "API integration", desc: "The engine plugs into your app and does not require replacing the restaurant POS" },
  { title: "Access separation", desc: "Settings and data are split by role: chain admin, venue manager, waiter" },
  { title: "Service data only", desc: "What leaves the perimeter is a guest id and menu markup, not personal details" },
];

const FACTS = [
  {
    title: "Оператор персональных данных",
    desc: "Компания внесена в реестр операторов, обработка данных гостей ведётся по 152-ФЗ",
  },
  {
    title: "Две программы для ЭВМ",
    desc: "Рекомендательный движок и сопутствующие модули зарегистрированы как собственные разработки",
  },
  {
    title: "Реестр ИТ-стартапов Москвы",
    desc: "Food2Mood входит в реестр ИТ-стартапов города и работает с российскими сетями общепита",
  },
  {
    title: "Интеграция по API",
    desc: "Движок подключается к вашему приложению и не требует замены учётной системы ресторана",
  },
  {
    title: "Разграничение доступа",
    desc: "Настройки и данные разделены по ролям: администратор сети, управляющий заведения, официант",
  },
  {
    title: "Обмен только служебными данными",
    desc: "Наружу уходят идентификатор гостя и разметка меню, а не персональные сведения о человеке",
  },
];

/** Карточки требований безопасности. В макете 2.1 они светлые (белые с
 *  тонкой рамкой), в 2.2 — тёмные; отличается только оформление. */
function SecurityCard({ dark, title, desc }: { dark: boolean; title: string; desc: string }) {
  return (
    <div
      /* содержимое к верху: при прижатии к низу однострочный заголовок
         уезжал ниже соседних двухстрочных, и ряд шёл ступенькой */
      className={`flex flex-col gap-5 rounded-[24px] border p-6 sm:gap-8 ${
        dark ? "border-border-base bg-card" : "border-border-base bg-white"
      }`}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-link/12 text-link">
        <ShieldCheck className="h-6 w-6" />
      </span>
      <div className="flex flex-col gap-4">
        <p className={`text-[20px] font-medium leading-6 ${dark ? "text-[#fefefe]" : "text-[#19191a]"}`}>
          {title}
        </p>
        <p className={`text-[15px] leading-5 ${dark ? "text-[#a8b1be]" : "text-[#626c79]"}`}>
          {desc}
        </p>
      </div>
    </div>
  );
}

export function Security({
  tone = "dark",
  audience = "business",
  lang = "ru",
}: {
  tone?: "light" | "dark";
  lang?: Lang;
  /** гостю важно, что происходит с его данными, а не реестры и API */
  audience?: "guest" | "business";
}) {
  const dark = tone === "dark";
  const facts = lang === "en" ? FACTS_EN : audience === "guest" ? GUEST_FACTS : FACTS;
  return (
    <section className={`relative w-full pb-14 lg:pb-24 ${dark ? "bg-black" : "bg-white pt-14 lg:pt-24"}`}>
      {/* поля секции и сама сетка разделены: иначе padding контейнера
          попадал внутрь сетки и ломал её геометрию */}
      <div className="container-shell">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <SecurityCard key={f.title} dark={dark} title={f.title} desc={f.desc} />
          ))}
        </div>
      </div>
    </section>
  );
}

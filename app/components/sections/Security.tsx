import { type Lang } from "../../i18n";
import { SectionLabel } from "../Pill";

/** Данные и реестры — шесть карточек, по одной фразе в каждой.
 *
 *  Это единственное место на сайте, где такие сведения нужны: на страницах
 *  продуктов они отвлекали от самого продукта. Шесть карточек стоят перед
 *  формой — там, где посетитель уже решает, оставлять заявку или нет, и
 *  хочет понять, с кем имеет дело. */
const FACTS = {
  ru: [
    { title: "Оператор персональных данных", desc: "Данные гостей обрабатываются по 152-ФЗ." },
    { title: "Две программы для ЭВМ", desc: "Движок и модули зарегистрированы как собственные разработки." },
    { title: "Реестр ИТ-стартапов Москвы", desc: "Food2Mood входит в реестр города." },
    { title: "Интеграция по API", desc: "Учётную систему ресторана менять не нужно." },
    { title: "Разграничение доступа", desc: "Роли: администратор сети, управляющий, официант." },
    { title: "Только служебные данные", desc: "Наружу уходит идентификатор гостя, а не сведения о человеке." },
  ],
  en: [
    { title: "Personal data operator", desc: "The company is listed in the operators register; guest data is processed under Russian law" },
    { title: "Two registered programs", desc: "The recommendation engine and related modules are registered as in-house software" },
    { title: "Moscow IT startup register", desc: "Food2Mood is listed in the city IT startup register and works with Russian chains" },
    { title: "API integration", desc: "The engine plugs into your app and does not require replacing the restaurant POS" },
    { title: "Access separation", desc: "Settings and data are split by role: chain admin, venue manager, waiter" },
    { title: "Service data only", desc: "What leaves the perimeter is a guest id and menu markup, not personal details" },
  ],
} as const;

const HEAD = {
  ru: { badge: "Доверие", lead: "Данные, реестры и подключение" },
  en: { badge: "Trust", lead: "Data, registers and integration" },
} as const;

export function Security({ lang = "ru" }: { tone?: "light" | "dark"; lang?: Lang; audience?: "guest" | "business" }) {
  const facts = FACTS[lang];
  const h = HEAD[lang];
  return (
    <section id="trust" className="w-full bg-paper py-12 lg:py-16">
      <div className="container-shell flex flex-col gap-12">
        <div className="flex flex-col gap-6">
          <SectionLabel>{h.badge}</SectionLabel>
          <h2 className="text-h2 m-0 max-w-[18ch] text-ink">{h.lead}</h2>
        </div>
        <dl className="m-0 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {facts.map((f) => (
            <div key={f.title} className="flex flex-col gap-4 rounded-3xl bg-paper-sunk p-6 lg:p-8">
              <dt className="text-body m-0 font-medium text-ink">{f.title}</dt>
              <dd className="m-0 text-small text-ink-2">{f.desc}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

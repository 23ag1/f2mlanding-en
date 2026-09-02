/** Блок результатов.
 *
 *  Названия заведений не раскрываются: клиенты описаны типом бизнеса.
 *  Для гостя тот же блок говорит не про выручку, а про то, где он встретит
 *  персональные рекомендации и что от них получит.
 */

const CASE_TAGS = ["Рекомендательный движок", "A/B-тест", "Мобильное приложение"];

/** Сводка по модулям: что и где измерено, без имён заведений. */
const RESULTS = [
  {
    module: "Рекомендательный движок",
    client: "Сеть кофеен",
    value: "+5%",
    note: "к допродажам за первую неделю A/B-теста",
  },
  {
    module: "Мобильный официант",
    client: "Ресторан авторской кухни",
    value: "+10,6%",
    note: "к среднему чеку",
  },
  {
    module: "Вкусовые аудитории",
    client: "Сервис готовой еды",
    value: "+10%",
    note: "к конверсии — прогноз пилота",
  },
  {
    module: "Готовая еда",
    client: "Федеральная сеть ритейла",
    value: "+2%",
    note: "к GTV — прогноз при масштабировании",
  },
];

const SEGMENTS = [
  "Рестораны",
  "Сети кофеен",
  "Доставка и готовая еда",
  "Продуктовый ритейл",
];

/** Что персональная выдача даёт самому гостю. */
const GUEST_POINTS = [
  {
    title: "Не нужно листать всё меню",
    text: "Подходящие блюда поднимаются наверх — выбор занимает меньше времени",
  },
  {
    title: "Подборка меняется вместе с вами",
    text: "Профиль обновляется с каждым заказом: чем чаще заказываете, тем точнее выдача",
  },
  {
    title: "Учитываются ограничения",
    text: "Блюда с нежелательными ингредиентами и те, которых сейчас нет, не предлагаются",
  },
];

export function SuccessStories({
  tone = "light",
  audience = "business",
}: {
  tone?: "light" | "dark";
  audience?: "guest" | "business";
}) {
  const guest = audience === "guest";

  return (
    <section className="relative w-full bg-surface py-10 lg:py-16">
      <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
        {/* Left */}
        <div className="flex flex-col">
          <h2 className="text-[26px] font-medium leading-[1.15] text-ink sm:text-[30px] lg:text-[34px]">
            {guest ? (
              <>
                Где вы встретите
                <br className="hidden sm:block" /> персональные рекомендации
              </>
            ) : (
              <>
                Работаем с ресторанами
                <br className="hidden sm:block" /> и сетями общепита
              </>
            )}
          </h2>
          <p className="mt-3 text-[18px] leading-[1.3] text-ink-secondary">
            {guest
              ? "В приложениях ресторанов, кофеен и сервисов доставки, которые подключили Food2Mood"
              : "Метрики пилотов и рабочих интеграций — по типам заведений"}
          </p>

          {guest ? (
            <ul className="m-0 mt-8 flex list-none flex-col gap-4 p-0">
              {GUEST_POINTS.map((g) => (
                <li key={g.title} className="flex flex-col gap-1 border-t border-border-base pt-4">
                  <span className="text-[17px] font-medium leading-6 text-ink">{g.title}</span>
                  <span className="text-[15px] leading-5 text-ink-secondary">{g.text}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="m-0 mt-8 flex list-none flex-col gap-4 p-0">
              {RESULTS.map((r) => (
                <li
                  key={r.client + r.module}
                  className="flex items-baseline gap-4 border-t border-border-base pt-4"
                >
                  <span className="w-[86px] shrink-0 text-[24px] font-medium leading-none text-ink">
                    {r.value}
                  </span>
                  <span className="flex flex-col gap-0.5">
                    <span className="text-[15px] leading-5 text-ink">
                      {r.client} · {r.module}
                    </span>
                    <span className="text-[14px] leading-5 text-ink-secondary">{r.note}</span>
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Right */}
        <div className="flex flex-col gap-6 lg:border-l lg:border-border-base lg:pl-16">
          <p className="text-[17px] font-medium text-ink">
            {guest ? "Как это выглядит" : "Сеть кофеен"}
          </p>

          {guest ? (
            <>
              <p className="text-[22px] leading-[1.25] text-ink">
                Открываете меню в приложении заведения — и первым видите то, что
                подходит вам, а не общий список из ста позиций
              </p>
              <div className="flex flex-col gap-2">
                <p className="m-0 text-[13px] uppercase tracking-[0.04em] text-ink-muted">
                  Типы заведений
                </p>
                <div className="flex flex-wrap gap-2">
                  {SEGMENTS.map((c) => (
                    <span
                      key={c}
                      className="rounded-full border border-border-base bg-surface-secondary px-3 py-1.5 text-[14px] font-medium text-ink"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="flex flex-wrap gap-2">
                {CASE_TAGS.map((t) => (
                  <span
                    key={t}
                    className="flex items-center gap-1.5 rounded-full border border-border-base px-3 py-1.5 text-[13px] text-ink-secondary"
                  >
                    <span className="h-2 w-2 rounded-full bg-brand-orange" />
                    {t}
                  </span>
                ))}
              </div>
              <p className="text-[22px] leading-[1.25] text-ink">
                За первую неделю A/B-теста: +5% к допродажам и +5% к их доле в
                общей выручке приложения
              </p>
              <div className="mt-8 flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <p className="m-0 text-[13px] uppercase tracking-[0.04em] text-ink-muted">
                    Сегменты, где работает движок
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {SEGMENTS.map((c) => (
                      <span
                        key={c}
                        className="rounded-full border border-border-base bg-surface-secondary px-3 py-1.5 text-[14px] font-medium text-ink"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <p className="m-0 text-[13px] uppercase tracking-[0.04em] text-ink-muted">
                    На подключении
                  </p>
                  <p className="m-0 text-[14px] leading-[1.5] text-ink-secondary">
                    11 ресторанных сетей и сервисов доставки — запуск в ближайшие
                    полгода
                  </p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}

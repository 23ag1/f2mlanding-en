"use client";

import { useState } from "react";
import { DeckHeading, DeckSection, SectionBadge } from "../../deck";
import { type Lang } from "../../../i18n";
import { IconMegaphone, IconPhone, IconUser, IconWaiter } from "../../icons";

/** «Три решения работают на один вкусовой профиль».
 *
 *  Это схема обмена, а не список: три одинаковые карточки в ряд ничего не
 *  говорили о том, что именно ходит между модулем и профилем. Слева —
 *  переключатель модулей, справа — сам профиль: при выборе модуля в нём
 *  подсвечиваются те поля, которые он пополняет и использует, а под ними
 *  показан обмен в обе стороны.
 */
const TEXT = {
  ru: {
    badge: "Как всё связано",
    lead: "Три решения работают",
    accent: "на один вкусовой профиль",
    core: "Цифровой вкусовой профиль",
    coreSub: "Общее ядро для всех трёх модулей",
    gives: "Модуль пополняет профиль",
    takes: "Профиль возвращает модулю",
    note: "Профиль пополняется событиями из всех трёх модулей и возвращает им рекомендации — поэтому чем больше точек контакта подключено, тем точнее выдача в каждой из них.",
    fields: ["вкусы", "ингредиенты", "ограничения", "история заказов", "контекст", "реакции"],
    modules: [
      { short: "Движок", title: "Рекомендательный движок", place: "В приложении, на сайте и в электронном меню", gives: "Выборы блюд, добавления в корзину и новые заказы", takes: "Вкусовой профиль, историю заказов и характеристики блюд" },
      { short: "Официант", title: "Мобильный официант", place: "В зале, во время обслуживания", gives: "Заказ гостя и новые данные о его выборе", takes: "Рекомендации по позициям и ограничения гостя" },
      { short: "Аудитории", title: "Вкусовые аудитории", place: "В рассылках и маркетинговых кампаниях", gives: "Реакции на рассылки и отклик на предложения", takes: "Готовые аудитории и теги для коммуникаций" },
    ],
  },
  en: {
    badge: "How it fits together",
    lead: "Three solutions run",
    accent: "on one taste profile",
    core: "Digital taste profile",
    coreSub: "A shared core for all three modules",
    gives: "The module feeds the profile",
    takes: "The profile returns to the module",
    note: "The profile is fed by events from all three modules and returns recommendations to them — the more touchpoints are connected, the sharper the output in each of them.",
    fields: ["tastes", "ingredients", "restrictions", "order history", "context", "reactions"],
    modules: [
      { short: "Engine", title: "Recommendation engine", place: "In the app, on the site and in the digital menu", gives: "Dish choices, cart additions and new orders", takes: "Taste profile, order history and dish attributes" },
      { short: "Waiter", title: "Waiter assistant", place: "On the floor, during service", gives: "The guest order and new data about their choice", takes: "Item recommendations and guest restrictions" },
      { short: "Audiences", title: "Taste audiences", place: "In campaigns and mailings", gives: "Campaign reactions and response to offers", takes: "Ready audiences and tags for communication" },
    ],
  },
} as const;

const FIELDS = [
  { id: "tastes", label: "вкусы" },
  { id: "ingredients", label: "ингредиенты" },
  { id: "limits", label: "ограничения" },
  { id: "history", label: "история заказов" },
  { id: "context", label: "контекст" },
  { id: "reactions", label: "реакции" },
];

const MODULES = [
  {
    id: "engine",
    icon: <IconPhone className="h-full w-full" />,
    title: "Рекомендательный движок",
    short: "Движок",
    place: "В приложении, на сайте и в электронном меню",
    uses: ["tastes", "ingredients", "history", "context"],
    gives: "Выборы блюд, добавления в корзину и новые заказы",
    takes: "Вкусовой профиль, историю заказов и характеристики блюд",
  },
  {
    id: "waiter",
    icon: <IconWaiter className="h-full w-full" />,
    title: "Мобильный официант",
    short: "Официант",
    place: "В зале, во время обслуживания",
    uses: ["tastes", "limits", "history"],
    gives: "Заказ гостя и новые данные о его выборе",
    takes: "Рекомендации по позициям и ограничения гостя",
  },
  {
    id: "audiences",
    icon: <IconMegaphone className="h-full w-full" />,
    title: "Вкусовые аудитории",
    short: "Аудитории",
    place: "В рассылках и маркетинговых кампаниях",
    uses: ["tastes", "ingredients", "reactions"],
    gives: "Реакции на рассылки и отклик на предложения",
    takes: "Готовые аудитории и теги для коммуникаций",
  },
];

export function ProfileHub({ lang = "ru" }: { lang?: Lang }) {
  const c = TEXT[lang];
  const MODS = MODULES.map((m0, i) => ({ ...m0, ...c.modules[i] }));
  const [active, setActive] = useState(0);
  const current = MODS[active];

  return (
    <DeckSection muted>
      <div className="flex flex-col gap-5">
        <SectionBadge>{c.badge}</SectionBadge>
        <DeckHeading lead={c.lead} accent={c.accent} stack />
      </div>

      <div className="grid grid-cols-1 gap-2 lg:grid-cols-[minmax(300px,380px)_1fr] lg:gap-2">
        {/* Выбор модуля */}
        <div
          role="tablist"
          aria-label="Модули платформы"
          aria-orientation="vertical"
          className="flex flex-wrap gap-2 lg:h-full lg:flex-col lg:gap-4"
        >
          {MODS.map((m, i) => {
            const on = i === active;
            return (
              <button
                key={m.id}
                role="tab"
                type="button"
                aria-selected={on}
                aria-controls="profile-panel"
                onClick={() => setActive(i)}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowRight")
                    setActive((a) => (a + 1) % MODS.length);
                  if (e.key === "ArrowUp" || e.key === "ArrowLeft")
                    setActive((a) => (a - 1 + MODS.length) % MODS.length);
                }}
                className={`flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2.5 text-left transition-colors lg:w-auto lg:flex-1 lg:items-start lg:gap-4 lg:whitespace-normal lg:rounded-[24px] lg:p-6 ${
                  on
                    ? "border-accent-indigo bg-accent-indigo text-white"
                    : "border-border-base bg-card hover:border-link/40"
                }`}
              >
                <span
                  className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full lg:h-11 lg:w-11 ${
                    on ? "bg-white/15 text-white" : "bg-link/12 text-link"
                  }`}
                >
                  <span className="h-4 w-4 lg:h-6 lg:w-6">{m.icon}</span>
                </span>
                <span className="flex flex-col gap-1">
                  <span
                    className={`text-[14px] font-medium leading-[1.2] lg:text-[17px] ${
                      on ? "text-white" : "text-ink"
                    }`}
                  >
                    <span className="lg:hidden">{m.short}</span>
                    <span className="hidden lg:inline">{m.title}</span>
                  </span>
                  <span
                    className={`hidden text-[13px] leading-[1.35] lg:block ${
                      on ? "text-white/75" : "text-ink-secondary"
                    }`}
                  >
                    {m.place}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Профиль: подсвечены поля, с которыми работает выбранный модуль */}
        <div
          id="profile-panel"
          role="tabpanel"
          className="flex flex-col gap-6 rounded-[28px] border border-link/25 bg-link/8 p-6"
        >
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-indigo text-white">
              <IconUser className="h-7 w-7" />
            </span>
            <div className="flex flex-col gap-1">
              <p className="m-0 text-[22px] font-medium leading-[1.15] text-ink lg:text-[26px]">
                {c.core}
              </p>
              <p className="m-0 text-[14px] leading-[1.35] text-ink-secondary">
                {c.coreSub}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {c.fields.map((label, fi) => {
              const f = FIELDS[fi];
              const on = current.uses.includes(f.id);
              return (
                <span
                  key={f.id}
                  className={`rounded-full border px-4 py-2 text-[14px] leading-none transition-colors ${
                    on
                      ? "border-accent-indigo bg-accent-indigo text-white"
                      : "border-border-base bg-surface text-ink-muted"
                  }`}
                >
                  {label}
                </span>
              );
            })}
          </div>

          {/* Все три состояния лежат в одной ячейке сетки: высота блока равна
              самому длинному варианту, поэтому при переключении модуля панель
              не меняет размер. Тексты обмена разной длины — на 1024, 1512 и
              на мобильной секция дёргалась на 20px. */}
          <div className="grid">
            {MODS.map((m, i) => (
              <div
                key={m.id}
                aria-hidden={i !== active}
                className={`col-start-1 row-start-1 grid grid-cols-1 gap-3 sm:grid-cols-2 ${
                  i === active ? "" : "invisible"
                }`}
              >
                <Exchange dir="up" title={c.gives} text={m.gives} />
                <Exchange dir="down" title={c.takes} text={m.takes} />
              </div>
            ))}
          </div>

          <p className="m-0 border-t border-link/20 pt-6 text-[15px] leading-[1.45] text-ink-secondary">{c.note}</p>
        </div>
      </div>
    </DeckSection>
  );
}

function Exchange({ dir, title, text }: { dir: "up" | "down"; title: string; text: string }) {
  return (
    <div className="flex gap-3 rounded-[18px] border border-border-base bg-surface p-4">
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-link/12 text-[15px] leading-none text-link">
        <span aria-hidden="true">{dir === "up" ? "↑" : "↓"}</span>
      </span>
      <span className="flex flex-col gap-1">
        <span className="text-[13px] leading-4 text-ink-secondary">{title}</span>
        <span className="text-[15px] leading-[1.35] text-ink">{text}</span>
      </span>
    </div>
  );
}

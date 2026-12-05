"use client";

import { useState } from "react";

import { type Lang } from "../../i18n";
import { SectionLabel } from "../Pill";

const ITEMS = {
  ru: [
    { q: "Что такое Food2Mood?", a: "Система, которая подсказывает гостю, что заказать, — по тому, что он уже любил." },
    { q: "Из каких модулей состоит платформа?", a: "Из трёх: движок в меню, помощник официанта и вкусовые аудитории. Под ними CDP — ваша CRM или наша. Модули подключаются по отдельности." },
    { q: "Как движок подключается к нашему приложению?", a: "По API: принимает идентификатор гостя и возвращает меню, собранное под него. Отдельный интерфейс не нужен." },
    { q: "Нужно ли менять учётную систему ресторана?", a: "Нет. Движок работает поверх текущей: берёт меню и заказы, возвращает выдачу в ваше приложение." },
    { q: "Чем аудитории отличаются от обычных рассылок?", a: "Рассылка уходит только тем, кому предложение подходит, — остальные в неё не попадают." },
    { q: "С чего начать?", a: "Оставьте заявку. Обсудим задачи, выберем модуль и условия пилота; эффект измерим A/B-тестом." },
  ],
  en: [
    { q: "What is Food2Mood?", a: "A system that tells the guest what to order — from what they already liked." },
    { q: "What modules make up the platform?", a: "Three: the engine in the menu, the waiter assistant and taste audiences. Under them the CDP — yours or ours. Modules connect separately." },
    { q: "How does the engine connect to our app?", a: "Over API: it takes a guest id and returns a menu built for them. No separate interface to build." },
    { q: "Do we have to replace the restaurant POS?", a: "No. The engine works on top of your current one: it takes the menu and orders, returns the ranking to your app." },
    { q: "How are audiences different from ordinary mailings?", a: "The mailing goes only to guests the offer suits — the rest are left out." },
    { q: "How do we start?", a: "Send a request. We will discuss your venue, pick a module and pilot terms; the effect is measured with an A/B test." },
  ],
} as const;

const HEAD = {
  ru: { badge: "Вопросы", lead: "Что обычно спрашивают", more: "Не нашли ответ — оставьте заявку" },
  en: { badge: "Questions", lead: "What we get asked", more: "No answer here — send a request" },
} as const;

/** Вопрос — скруглённой карточкой с внутренним полем: подсветка при наведении
 *  заливает карточку целиком. Прежде фон начинался ровно у края текста и
 *  читался обрезанным (замечание владельца 5.12.2026). */
function Item({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className={`rounded-2xl transition-colors duration-300 ${open ? "bg-paper-sunk" : "bg-paper-sunk hover:bg-rule"}`}>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full cursor-pointer items-baseline justify-between gap-8 rounded-2xl px-6 py-6 text-left"
      >
        <span className="text-body font-medium text-ink">{q}</span>
        <span aria-hidden="true" className="text-body shrink-0 text-ink-3">
          {open ? "−" : "+"}
        </span>
      </button>
      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <p className="text-body m-0 max-w-[64ch] px-6 pb-6 text-ink-2">{a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq({
  leadHref = "#lead",
  lang = "ru",
}: {
  leadHref?: string;
  audience?: "guest" | "business";
  lang?: Lang;
}) {
  const [open, setOpen] = useState<number>(-1);
  const items = ITEMS[lang];
  const h = HEAD[lang];
  return (
    <section id="faq" className="w-full scroll-mt-16 bg-paper py-12 lg:py-16">
      <div className="container-shell grid grid-cols-1 gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div className="flex flex-col gap-6">
          <SectionLabel>{h.badge}</SectionLabel>
          <h2 className="text-h2 m-0 max-w-[14ch] text-ink">{h.lead}</h2>
          <a
            href={leadHref}
            className="text-small w-fit text-ink-2 underline underline-offset-4 transition-colors duration-300 hover:text-ink"
          >
            {h.more} →
          </a>
        </div>
        <div className="flex flex-col gap-2">
          {items.map((it, i) => (
            <Item key={it.q} q={it.q} a={it.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
          ))}
        </div>
      </div>
    </section>
  );
}

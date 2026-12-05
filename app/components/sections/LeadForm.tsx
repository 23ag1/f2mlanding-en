"use client";

import { useEffect, useId, useRef, useState } from "react";

import { type Lang } from "../../i18n";

/** Поле без кольца фокуса: фокус показывает тёмная рамка самого поля, ошибку —
 *  красная. Толстое лаймовое кольцо владелец убрал (5.12.2026). */
const fieldCls =
  "w-full rounded-2xl border bg-paper px-4 text-body text-ink placeholder:text-ink-3 outline-none transition-colors duration-300 focus:border-ink";
const inputCls = `h-12 ${fieldCls}`;
const areaCls = `min-h-[112px] resize-y py-3 ${fieldCls}`;
const border = (bad: boolean) => (bad ? "border-error" : "border-rule-strong");

function Label({ id, children }: { id?: string; children: string }) {
  return (
    <span id={id} className="text-label text-ink-3">
      {children}
      <span aria-hidden="true"> *</span>
    </span>
  );
}

function ErrorLine({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <span id={id} className="text-small text-error">
      {children}
    </span>
  );
}

/** Поле формы: строка или абзац. Все поля обязательны (указание владельца
 *  5.12.2026), ошибка — строкой под полем. */
function Field({
  label,
  name,
  placeholder,
  type = "text",
  multiline = false,
  error,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  multiline?: boolean;
  error?: string;
}) {
  const common = {
    name,
    placeholder,
    required: true,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${name}-error` : undefined,
  } as const;
  return (
    <label className="flex flex-col gap-1">
      <Label>{label}</Label>
      {multiline ? (
        <textarea {...common} rows={4} className={`${areaCls} ${border(Boolean(error))}`} />
      ) : (
        <input {...common} type={type} className={`${inputCls} ${border(Boolean(error))}`} />
      )}
      <ErrorLine id={`${name}-error`}>{error}</ErrorLine>
    </label>
  );
}

/** Выпадающий список, нарисованный по сайту, вместо системного меню.
 *
 *  Схема «комбобокс только для выбора» (WAI-ARIA APG): фокус остаётся на
 *  кнопке, активный пункт объявляется через aria-activedescendant. Стрелки
 *  двигают пункт, Home и End — к краям, Enter и пробел выбирают, Escape и Tab
 *  закрывают. Значение уходит в форму скрытым полем с тем же именем. Теней
 *  нет — панель отделена рамкой, как карточки сайта. */
function Select({
  label,
  name,
  placeholder,
  options,
  value,
  onChange,
  error,
}: {
  label: string;
  name: string;
  placeholder: string;
  options: readonly string[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
}) {
  const uid = useId();
  const listId = `${uid}-list`;
  const labelId = `${uid}-label`;
  const optId = (i: number) => `${uid}-opt-${i}`;
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  const show = () => {
    setActive(Math.max(0, options.indexOf(value)));
    setOpen(true);
  };
  const pick = (i: number) => {
    onChange(options[i]);
    setOpen(false);
  };

  function onKey(e: React.KeyboardEvent) {
    const last = options.length - 1;
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
        e.preventDefault();
        show();
      }
      return;
    }
    const move: Record<string, number> = {
      ArrowDown: Math.min(last, active + 1),
      ArrowUp: Math.max(0, active - 1),
      Home: 0,
      End: last,
    };
    if (e.key in move) {
      e.preventDefault();
      setActive(move[e.key]);
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  }

  return (
    <div ref={box} className="flex flex-col gap-1">
      <Label id={labelId}>{label}</Label>
      <input type="hidden" name={name} value={value} />
      <div className="relative">
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-labelledby={labelId}
        aria-activedescendant={open ? optId(active) : undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        data-field={name}
        onClick={() => (open ? setOpen(false) : show())}
        onKeyDown={onKey}
        className={`${inputCls} ${open ? "border-ink" : border(Boolean(error))} flex cursor-pointer items-center justify-between gap-4 text-left`}
      >
        <span className={value ? "text-ink" : "text-ink-3"}>{value || placeholder}</span>
        <svg
          aria-hidden="true"
          viewBox="0 0 16 16"
          className={`h-4 w-4 shrink-0 text-ink-2 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        >
          <path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <ul
        id={listId}
        role="listbox"
        aria-labelledby={labelId}
        hidden={!open}
        className="absolute inset-x-0 top-full z-30 m-0 mt-2 flex list-none flex-col gap-1 rounded-2xl border border-rule-strong bg-surf p-2"
      >
        {options.map((o, i) => {
          const on = o === value;
          return (
            <li
              key={o}
              id={optId(i)}
              role="option"
              aria-selected={on}
              onPointerDown={(e) => e.preventDefault()}
              onPointerEnter={() => setActive(i)}
              onClick={() => pick(i)}
              className={`text-body flex cursor-pointer items-center justify-between gap-4 rounded-xl px-4 py-2 text-ink transition-colors duration-150 ${
                i === active ? "bg-paper-sunk" : ""
              }`}
            >
              {o}
              {on && <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-lime-deep" />}
            </li>
          );
        })}
      </ul>
      </div>
      <ErrorLine id={`${name}-error`}>{error}</ErrorLine>
    </div>
  );
}

/** Подписи формы на двух языках. */
const FORM = {
  ru: {
    heading: "Оставить заявку",
    intro: "Свяжемся, уточним задачи заведения и предложим, с какого модуля начать.",
    name: "ФИО контактного лица",
    namePh: "Иван Иванов",
    role: "Должность",
    rolePh: "Управляющий",
    org: "Тип организации",
    orgPh: "Выберите тип",
    orgs: ["Ресторан", "Кафе", "Сеть заведений", "Другое"],
    email: "Email",
    emailPh: "name@company.ru",
    phone: "Телефон",
    phonePh: "+7 900 000-00-00",
    dataSystem: "В какой системе хранятся данные об истории покупок?",
    dataSystemPh: "Например, iiko, r_keeper, 1С или своя CRM",
    module: "Какой модуль интересует?",
    modulePh: "Выберите модуль",
    modules: [
      "Движок рекомендаций",
      "Мобильный официант",
      "Вкусовые аудитории",
      "CDP",
      "Ещё не решили",
    ],
    task: "Опишите вашу основную задачу для Food2Mood",
    taskPh: "Например, поднять средний чек в зале",
    terms: "Я принимаю условия",
    termsLink: "Соглашения об информационном взаимодействии",
    marketing: "Я соглашаюсь на получение маркетинговых рассылок",
    submit: "Оставить заявку",
    sending: "Отправляем…",
    sent: "Заявка отправлена — мы свяжемся с вами.",
    failed: "Не удалось отправить заявку. Напишите нам, пожалуйста, напрямую.",
    errName: "Укажите, как к вам обращаться",
    errRole: "Укажите должность",
    errOrg: "Выберите тип организации",
    errEmail: "Проверьте адрес почты",
    errPhone: "Проверьте номер телефона",
    errDataSystem: "Укажите систему — например, iiko или r_keeper",
    errModule: "Выберите модуль или «Ещё не решили»",
    errTask: "Опишите задачу хотя бы парой слов",
    errTerms: "Без согласия с условиями заявку не отправить",
  },
  en: {
    heading: "Send a request",
    intro: "We will get in touch, clarify your venue’s tasks and suggest where to start.",
    name: "Contact name",
    namePh: "John Smith",
    role: "Position",
    rolePh: "General manager",
    org: "Type of organisation",
    orgPh: "Choose a type",
    orgs: ["Restaurant", "Cafe", "Chain of venues", "Other"],
    email: "Email",
    emailPh: "name@company.com",
    phone: "Phone",
    phonePh: "+1 555 000-00-00",
    dataSystem: "Which system stores your purchase history?",
    dataSystemPh: "For example, a POS, a CRM or a spreadsheet",
    module: "Which module are you interested in?",
    modulePh: "Choose a module",
    modules: [
      "Recommendation engine",
      "Waiter assistant",
      "Taste audiences",
      "CDP",
      "Not decided yet",
    ],
    task: "Describe your main task for Food2Mood",
    taskPh: "For example, raise the average check on the floor",
    terms: "I accept the terms of the",
    termsLink: "information exchange agreement",
    marketing: "I agree to receive marketing emails",
    submit: "Send a request",
    sending: "Sending…",
    sent: "Request sent — we will get in touch.",
    failed: "Could not send the request. Please write to us directly.",
    errName: "Tell us how to address you",
    errRole: "Tell us your position",
    errOrg: "Choose the type of organisation",
    errEmail: "Check the email address",
    errPhone: "Check the phone number",
    errDataSystem: "Name the system — for example, a POS or a CRM",
    errModule: "Choose a module or “Not decided yet”",
    errTask: "Describe the task in a few words",
    errTerms: "We cannot send the request without your consent",
  },
} as const;

type Errors = Record<string, string>;

/** Порядок полей в форме — по нему ищется первое поле с ошибкой. */
const ORDER = ["name", "role", "org", "email", "phone", "dataSystem", "module", "task", "terms"] as const;

export function LeadForm({ lang = "ru" }: { lang?: Lang }) {
  const f = FORM[lang];
  const [errors, setErrors] = useState<Errors>({});
  const [tried, setTried] = useState(false);
  const [org, setOrg] = useState("");
  const [module, setModule] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  /** Все поля обязательны. Почта и телефон — оба и по формату; согласие на
   *  рассылку не проверяется: обязательным оно быть не может. */
  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const val = (k: string) => String(fd.get(k) || "").trim();
    if (val("name").length < 2) e.name = f.errName;
    if (val("role").length < 2) e.role = f.errRole;
    if (!val("org")) e.org = f.errOrg;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(val("email"))) e.email = f.errEmail;
    if (val("phone").replace(/\D/g, "").length < 10) e.phone = f.errPhone;
    if (val("dataSystem").length < 2) e.dataSystem = f.errDataSystem;
    if (!val("module")) e.module = f.errModule;
    if (val("task").length < 3) e.task = f.errTask;
    if (!fd.get("terms")) e.terms = f.errTerms;
    return e;
  }

  /* После первой попытки ошибки пересчитываются на каждом вводе и выборе:
     исправленное поле сразу теряет красную рамку. */
  useEffect(() => {
    if (tried && formRef.current) setErrors(validate(new FormData(formRef.current)));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [org, module]);

  function onInput() {
    if (tried && formRef.current) setErrors(validate(new FormData(formRef.current)));
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const found = validate(fd);
    setTried(true);
    setErrors(found);
    const first = ORDER.find((k) => found[k]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]:not([type="hidden"]), [data-field="${first}"]`)?.focus();
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_LEAD_ENDPOINT;
    if (!endpoint) {
      // приёмника заявок пока нет — честно говорим об этом, а не рисуем успех
      setState("failed");
      return;
    }
    setState("sending");
    try {
      const res = await fetch(endpoint, { method: "POST", body: fd });
      setState(res.ok ? "sent" : "failed");
      if (res.ok) {
        form.reset();
        setOrg("");
        setModule("");
        setTried(false);
      }
    } catch {
      setState("failed");
    }
  }

  return (
    <section id="lead" className="relative w-full scroll-mt-16 bg-paper py-8 lg:py-12">
      {/* Колонки неравные: слева только заголовок с абзацем, и при делении
          пополам под ним оставалась пустая половина экрана. */}
      <div className="container-shell">
      <div className="grid grid-cols-1 gap-12 rounded-4xl bg-paper-sunk px-6 py-12 md:px-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:p-16">
        <div className="flex flex-col gap-6">
          <h2 className="text-h2 m-0 max-w-[16ch] text-ink">{f.heading}</h2>
          <p className="text-body m-0 max-w-[46ch] text-ink-2">{f.intro}</p>
        </div>

        <form ref={formRef} className="flex flex-col gap-4" onSubmit={onSubmit} onInput={onInput} noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label={f.name} name="name" placeholder={f.namePh} error={errors.name} />
            <Field label={f.role} name="role" placeholder={f.rolePh} error={errors.role} />
          </div>

          <Select label={f.org} name="org" placeholder={f.orgPh} options={f.orgs} value={org} onChange={setOrg} error={errors.org} />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label={f.email} name="email" type="email" placeholder={f.emailPh} error={errors.email} />
            <Field label={f.phone} name="phone" type="tel" placeholder={f.phonePh} error={errors.phone} />
          </div>

          <Field label={f.dataSystem} name="dataSystem" placeholder={f.dataSystemPh} error={errors.dataSystem} />

          <Select
            label={f.module}
            name="module"
            placeholder={f.modulePh}
            options={f.modules}
            value={module}
            onChange={setModule}
            error={errors.module}
          />

          <Field label={f.task} name="task" placeholder={f.taskPh} multiline error={errors.task} />

          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-2 text-small text-ink-2">
            <input
              type="checkbox"
              name="terms"
              aria-invalid={errors.terms ? true : undefined}
              aria-describedby={errors.terms ? "terms-error" : undefined}
              className="mt-1 h-[22px] w-[22px] shrink-0 cursor-pointer rounded-sm accent-lime lg:h-5 lg:w-5"
            />
            <span>
              {f.terms}{" "}
              <button
                type="button"
                className="inline-flex min-h-[44px] cursor-pointer items-center py-1 text-left text-ink underline underline-offset-2 hover:underline lg:min-h-0 lg:py-0"
              >
                {f.termsLink}
              </button>
              {errors.terms && (
                <span id="terms-error" className="mt-1 block text-small text-error">{errors.terms}</span>
              )}
            </span>
          </label>
          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-2 text-small text-ink-2">
            <input
              type="checkbox"
              name="marketing"
              className="mt-1 h-[22px] w-[22px] shrink-0 cursor-pointer rounded-sm accent-lime lg:h-5 lg:w-5"
            />
            <span>{f.marketing}</span>
          </label>

          <p className="text-label m-0 text-ink-3">
            This site is protected by reCAPTCHA and the Google Privacy Policy and
            Terms of Service apply.
          </p>

          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-4 flex h-12 w-full cursor-pointer items-center justify-center rounded-full bg-lime px-8 text-action text-ink transition-colors duration-300 hover:bg-lime-deep disabled:cursor-default disabled:opacity-60 sm:w-fit"
          >
            {state === "sending" ? f.sending : f.submit}
          </button>

          {/* Состояния отправки: без них человек не понимает, ушла ли заявка */}
          <p role="status" aria-live="polite" className="min-h-[20px] text-small">
            {state === "sent" && (
              <span className="text-ink underline">{f.sent}</span>
            )}
            {state === "failed" && (
              <span className="text-error">{f.failed}</span>
            )}
          </p>
        </form>
      </div>
      </div>
    </section>
  );
}

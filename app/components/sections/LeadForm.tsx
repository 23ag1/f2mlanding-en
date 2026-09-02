"use client";

import { useState } from "react";

import { type Lang } from "../../i18n";

const inputCls =
  "h-11 w-full rounded-lg border border-[#6a6a6a] bg-surface-secondary px-4 text-[15px] text-ink placeholder:text-ink-secondary/70 outline-none focus:border-accent-blue";

function Field({
  label,
  name,
  placeholder,
  type = "text",
  required = false,
  error,
}: {
  label: string;
  name: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  error?: string;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-[12px] font-medium text-ink-secondary">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className={`${inputCls} ${error ? "border-brand-orange" : ""}`}
      />
      {error && (
        <span id={`${name}-error`} className="text-[12px] text-brand-orange">
          {error}
        </span>
      )}
    </label>
  );
}


/** Подписи формы на двух языках. */
const FORM = {
  ru: {
    heading: "Оставить заявку",
    intro: "Подайте заявку на участие в программе. Мы свяжемся, уточним детали и поможем подобрать подходящие решения для вашей организации.",
    name: "ФИО контактного лица",
    namePh: "Иван Иванов",
    role: "Должность",
    rolePh: "Управляющий",
    org: "Тип организации",
    orgs: ["Ресторан", "Кафе", "Сеть заведений", "Другое"],
    email: "Email",
    emailPh: "name@company.ru",
    phone: "Телефон",
    phonePh: "+7 900 000-00-00",
    task: "Какие задачи вы хотите решить с помощью решений Food2Mood?",
    taskPh: "Например, поднять средний чек в зале",
    terms: "Я принимаю условия",
    termsLink: "Соглашения об информационном взаимодействии",
    marketing: "Я соглашаюсь на получение маркетинговых рассылок",
    submit: "Оставить заявку",
    sending: "Отправляем…",
    sent: "Заявка отправлена — мы свяжемся с вами.",
    failed: "Не удалось отправить заявку. Напишите нам, пожалуйста, напрямую.",
    errName: "Укажите, как к вам обращаться",
    errEmail: "Проверьте адрес почты",
    errPhone: "Проверьте номер телефона",
    errTerms: "Без согласия с условиями заявку не отправить",
  },
  en: {
    heading: "Send a request",
    intro: "Apply to join the programme. We will get in touch, clarify the details and help pick the solutions that fit your organisation.",
    name: "Contact name",
    namePh: "John Smith",
    role: "Position",
    rolePh: "General manager",
    org: "Type of organisation",
    orgs: ["Restaurant", "Cafe", "Chain of venues", "Other"],
    email: "Email",
    emailPh: "name@company.com",
    phone: "Phone",
    phonePh: "+1 555 000-00-00",
    task: "What would you like to solve with Food2Mood?",
    taskPh: "For example, raise the average check on the floor",
    terms: "I accept the terms of the",
    termsLink: "information exchange agreement",
    marketing: "I agree to receive marketing emails",
    submit: "Send a request",
    sending: "Sending…",
    sent: "Request sent — we will get in touch.",
    failed: "Could not send the request. Please write to us directly.",
    errName: "Tell us how to address you",
    errEmail: "Check the email address",
    errPhone: "Check the phone number",
    errTerms: "We cannot send the request without your consent",
  },
} as const;

type Errors = Record<string, string>;

export function LeadForm({ lang = "ru" }: { lang?: Lang }) {
  const f = FORM[lang];
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed">("idle");

  function validate(fd: FormData): Errors {
    const e: Errors = {};
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const phone = String(fd.get("phone") || "").trim();
    if (name.length < 2) e.name = f.errName;
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)) e.email = f.errEmail;
    // телефон необязателен, но если введён — должен быть похож на номер
    if (phone && phone.replace(/\D/g, "").length < 10) e.phone = f.errPhone;
    if (!fd.get("terms")) e.terms = f.errTerms;
    return e;
  }

  async function onSubmit(ev: React.FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const form = ev.currentTarget;
    const fd = new FormData(form);
    const found = validate(fd);
    setErrors(found);
    if (Object.keys(found).length) {
      // фокус на первое проблемное поле в порядке самой формы: состояние
      // ещё не отрисовано, поэтому ищем по имени, а не по aria-invalid
      const order = ["name", "email", "phone", "terms"];
      const firstKey = order.find((k) => found[k]);
      form.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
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
      if (res.ok) form.reset();
    } catch {
      setState("failed");
    }
  }

  return (
    <section id="lead" className="relative w-full bg-surface py-14 lg:py-24">
      {/* Колонки неравные: слева только заголовок с абзацем, и при делении
          пополам под ним оставалась пустая половина экрана. */}
      <div className="container-shell grid grid-cols-1 gap-10 lg:grid-cols-[460px_1fr] lg:gap-20">
        <div className="flex flex-col gap-4">
          <h2 className="text-[32px] font-medium leading-[1.1] text-ink sm:text-[40px] lg:text-[46px]">
            {f.heading}
          </h2>
          <p className="max-w-[460px] text-[18px] leading-[1.3] text-ink-secondary">{f.intro}</p>
        </div>

        <form className="flex flex-col gap-4" onSubmit={onSubmit} noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label={f.name} name="name" placeholder={f.namePh} required error={errors.name} />
            <Field label={f.role} name="role" placeholder={f.rolePh} />
          </div>

          <label className="flex flex-col gap-1">
            <span className="text-[12px] font-medium text-ink-secondary">{f.org}</span>
            <select name="org" className={`${inputCls} cursor-pointer appearance-none`} defaultValue={f.orgs[0]}>
              {f.orgs.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label={f.email} name="email" type="email" placeholder={f.emailPh} required error={errors.email} />
            <Field label={f.phone} name="phone" type="tel" placeholder={f.phonePh} error={errors.phone} />
          </div>

          <Field
            label={f.task}
            name="task"
            placeholder={f.taskPh}
          />

          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-2 text-[13px] text-ink-secondary">
            <input
              type="checkbox"
              name="terms"
              className="mt-[3px] h-[22px] w-[22px] shrink-0 cursor-pointer rounded border-[#6a6a6a] lg:h-5 lg:w-5"
            />
            <span>
              {f.terms}{" "}
              <button
                type="button"
                className="inline-flex min-h-[44px] cursor-pointer items-center py-1 text-left text-accent-blue underline-offset-2 hover:underline lg:min-h-0 lg:py-0"
              >
                {f.termsLink}
              </button>
              {errors.terms && (
                <span className="mt-1 block text-[12px] text-brand-orange">{errors.terms}</span>
              )}
            </span>
          </label>
          <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-2 text-[13px] text-ink-secondary">
            <input
              type="checkbox"
              name="marketing"
              className="mt-[3px] h-[22px] w-[22px] shrink-0 cursor-pointer rounded border-[#6a6a6a] lg:h-5 lg:w-5"
            />
            <span>{f.marketing}</span>
          </label>

          <p className="text-[12px] leading-4 text-ink-secondary/70">
            This site is protected by reCAPTCHA and the Google Privacy Policy and
            Terms of Service apply.
          </p>

          <button
            type="submit"
            disabled={state === "sending"}
            className="mt-2 flex h-[52px] w-fit cursor-pointer items-center rounded-full bg-cta px-6 text-[17px] font-medium text-cta-ink transition-colors hover:bg-cta-hover disabled:cursor-default disabled:opacity-60"
          >
            {state === "sending" ? f.sending : f.submit}
          </button>

          {/* Состояния отправки: без них человек не понимает, ушла ли заявка */}
          <p role="status" aria-live="polite" className="min-h-[20px] text-[13px]">
            {state === "sent" && (
              <span className="text-accent-blue">{f.sent}</span>
            )}
            {state === "failed" && (
              <span className="text-brand-orange">{f.failed}</span>
            )}
          </p>
        </form>
      </div>
    </section>
  );
}

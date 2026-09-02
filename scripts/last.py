import pathlib, re
comp = pathlib.Path("/var/www/f2m/app/components")

# ---------- LeadForm ----------
p = comp/"sections"/"LeadForm.tsx"; s = p.read_text(encoding="utf-8")
s = s.replace('import { useState } from "react";', 'import { useState } from "react";\n\nimport { type Lang } from "../../i18n";')
EN = '''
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
'''
s = s.replace("type Errors = Record<string, string>;", EN + "\ntype Errors = Record<string, string>;")
s = s.replace("export function LeadForm() {", 'export function LeadForm({ lang = "ru" }: { lang?: Lang }) {\n  const f = FORM[lang];')
s = s.replace('if (name.length < 2) e.name = "Укажите, как к вам обращаться";', "if (name.length < 2) e.name = f.errName;")
s = s.replace('if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$/.test(email)) e.email = "Проверьте адрес почты";',
              "if (!/^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$/.test(email)) e.email = f.errEmail;")
s = s.replace('if (phone && phone.replace(/\\D/g, "").length < 10) e.phone = "Проверьте номер телефона";',
              'if (phone && phone.replace(/\\D/g, "").length < 10) e.phone = f.errPhone;')
s = s.replace('if (!fd.get("terms")) e.terms = "Без согласия с условиями заявку не отправить";',
              'if (!fd.get("terms")) e.terms = f.errTerms;')
s = s.replace("            Оставить заявку\n          </h2>", "            {f.heading}\n          </h2>")
s = re.sub(r"<p className=\"max-w-\[460px\][^>]*>\s*Подайте заявку[^<]*</p>",
           '<p className="max-w-[460px] text-[18px] leading-[1.3] text-ink-secondary">{f.intro}</p>', s, flags=re.S)
s = s.replace('label="ФИО контактного лица" name="name" placeholder="Иван Иванов"', 'label={f.name} name="name" placeholder={f.namePh}')
s = s.replace('label="Должность" name="role" placeholder="Управляющий"', 'label={f.role} name="role" placeholder={f.rolePh}')
s = s.replace('label="Email" name="email" type="email" placeholder="name@company.ru"', 'label={f.email} name="email" type="email" placeholder={f.emailPh}')
s = s.replace('label="Телефон" name="phone" type="tel" placeholder="+7 900 000-00-00"', 'label={f.phone} name="phone" type="tel" placeholder={f.phonePh}')
s = s.replace('            label="Какие задачи вы хотите решить с помощью решений Food2Mood?"', "            label={f.task}")
s = s.replace('            placeholder="Например, поднять средний чек в зале"', "            placeholder={f.taskPh}")
s = s.replace('<span className="text-[12px] font-medium text-ink-secondary">Тип организации</span>',
              '<span className="text-[12px] font-medium text-ink-secondary">{f.org}</span>')
s = re.sub(r"<option>Ресторан</option>\s*<option>Кафе</option>\s*<option>Сеть заведений</option>\s*<option>Другое</option>",
           "{f.orgs.map((o) => (\n                <option key={o}>{o}</option>\n              ))}", s, flags=re.S)
s = s.replace('defaultValue="Ресторан"', "defaultValue={f.orgs[0]}")
s = s.replace("              Я принимаю условия{\" \"}", "              {f.terms}{\" \"}")
s = s.replace("                Соглашения об информационном взаимодействии", "                {f.termsLink}")
s = s.replace("            <span>Я соглашаюсь на получение маркетинговых рассылок</span>", "            <span>{f.marketing}</span>")
s = s.replace('{state === "sending" ? "Отправляем…" : "Оставить заявку"}', "{state === \"sending\" ? f.sending : f.submit}")
s = s.replace("<span className=\"text-accent-blue\">Заявка отправлена — мы свяжемся с вами.</span>",
              '<span className="text-accent-blue">{f.sent}</span>')
s = re.sub(r'<span className="text-brand-orange">\s*Не удалось отправить заявку[^<]*</span>',
           '<span className="text-brand-orange">{f.failed}</span>', s, flags=re.S)
p.write_text(s, encoding="utf-8")

# ---------- ModuleNav ----------
p = comp/"ModuleNav.tsx"; s = p.read_text(encoding="utf-8")
s = s.replace('import { useEffect, useState } from "react";', 'import { useEffect, useState } from "react";\n\nimport { type Lang } from "../i18n";')
s = s.replace('''const LINKS = [
  { href: "#engine", label: "Движок" },
  { href: "#waiter", label: "Мобильный официант" },
  { href: "#audiences", label: "Вкусовые аудитории" },
  { href: "#cdp", label: "CDP" },
  { href: "#lead", label: "Заявка" },
];''','''const LINKS_BY_LANG = {
  ru: [
    { href: "#engine", label: "Движок" },
    { href: "#waiter", label: "Мобильный официант" },
    { href: "#audiences", label: "Вкусовые аудитории" },
    { href: "#cdp", label: "CDP" },
    { href: "#lead", label: "Заявка" },
  ],
  en: [
    { href: "#engine", label: "Engine" },
    { href: "#waiter", label: "Waiter assistant" },
    { href: "#audiences", label: "Taste audiences" },
    { href: "#cdp", label: "CDP" },
    { href: "#lead", label: "Request" },
  ],
} as const;''')
s = s.replace("export function ModuleNav() {", 'export function ModuleNav({ lang = "ru" }: { lang?: Lang }) {\n  const LINKS = LINKS_BY_LANG[lang];')
s = s.replace('aria-label="Разделы страницы"', 'aria-label={lang === "en" ? "Page sections" : "Разделы страницы"}')
s = s.replace("  }, []);", "  }, [LINKS]);")
p.write_text(s, encoding="utf-8")
print("LeadForm и ModuleNav переведены")

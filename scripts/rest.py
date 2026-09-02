import pathlib, re
comp = pathlib.Path("/var/www/f2m/app/components")

# ---------- Security ----------
p = comp/"sections"/"Security.tsx"; s = p.read_text(encoding="utf-8")
s = s.replace('import { ShieldCheck } from "../icons";', 'import { ShieldCheck } from "../icons";\nimport { type Lang } from "../../i18n";')
EN = '''
const FACTS_EN = [
  { title: "Personal data operator", desc: "The company is listed in the operators register; guest data is processed under Russian law" },
  { title: "Two registered programs", desc: "The recommendation engine and related modules are registered as in-house software" },
  { title: "Moscow IT startup register", desc: "Food2Mood is listed in the city IT startup register and works with Russian chains" },
  { title: "API integration", desc: "The engine plugs into your app and does not require replacing the restaurant POS" },
  { title: "Access separation", desc: "Settings and data are split by role: chain admin, venue manager, waiter" },
  { title: "Service data only", desc: "What leaves the perimeter is a guest id and menu markup, not personal details" },
];
'''
s = s.replace("const FACTS = [", EN + "\nconst FACTS = [")
s = s.replace('export function Security({\n  tone = "dark",\n  audience = "business",\n}: {\n  tone?: "light" | "dark";',
              'export function Security({\n  tone = "dark",\n  audience = "business",\n  lang = "ru",\n}: {\n  tone?: "light" | "dark";\n  lang?: Lang;')
s = s.replace('const facts = audience === "guest" ? GUEST_FACTS : FACTS;',
              'const facts = lang === "en" ? FACTS_EN : audience === "guest" ? GUEST_FACTS : FACTS;')
p.write_text(s, encoding="utf-8")

# ---------- Promote ----------
p = comp/"sections"/"Promote.tsx"; s = p.read_text(encoding="utf-8")
s = s.replace('const toCqw =', 'import { type Lang } from "../../i18n";\n\nconst toCqw =')
s = s.replace('export function Promote({\n  leadHref = "/for-business/#lead",\n  audience = "business",\n}: {\n  leadHref?: string;',
              'export function Promote({\n  leadHref = "/for-business/#lead",\n  audience = "business",\n  lang = "ru",\n}: {\n  leadHref?: string;\n  lang?: Lang;')
s = s.replace('  const guest = audience === "guest";',
              '  const guest = audience === "guest";\n  const en = lang === "en";')
s = s.replace('''            {guest
              ? "Находите своё блюдо быстрее, чем листаете меню"
              : "Повышаем продажи через ИИ-инструменты для работы с гостями"}''',
'''            {en
              ? "We grow sales with AI tools for working with guests"
              : guest
                ? "Находите своё блюдо быстрее, чем листаете меню"
                : "Повышаем продажи через ИИ-инструменты для работы с гостями"}''')
s = s.replace('''            {guest
              ? "Система запоминает ваши вкусы и поднимает подходящие блюда наверх — в приложении заведения и в подсказках официанта"
              : "Движок строит персональную выдачу блюд по цифровому вкусовому профилю гостя — в приложении, у официанта и в рассылках"}''',
'''            {en
              ? "The engine builds a personal ranking of dishes from the digital taste profile of the guest — in the app, at the waiter and in campaigns"
              : guest
                ? "Система запоминает ваши вкусы и поднимает подходящие блюда наверх — в приложении заведения и в подсказках официанта"
                : "Движок строит персональную выдачу блюд по цифровому вкусовому профилю гостя — в приложении, у официанта и в рассылках"}''')
s = s.replace('{guest ? "Узнать больше" : "Протестировать"}', '{en ? "Try it" : guest ? "Узнать больше" : "Протестировать"}')
p.write_text(s, encoding="utf-8")
print("Security и Promote переведены")

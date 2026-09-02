import pathlib, re
p = pathlib.Path("/var/www/f2m/app/components/sections/Promote.tsx")
s = p.read_text(encoding="utf-8")
s = re.sub(r'text: "2 запатентованные программы ЭВМ"', 'text: en ? "Two registered software products" : "2 запатентованные программы ЭВМ"', s)
s = re.sub(r'text: "Оператор ПДн"', 'text: en ? "Personal data operator" : "Оператор ПДн"', s)
s = re.sub(r'text: "Входим в Реестр ИТ‑стартапов Москвы"', 'text: en ? "Listed in the Moscow IT startup register" : "Входим в Реестр ИТ‑стартапов Москвы"', s)
# BADGES объявлены на уровне модуля — превращаем в функцию от языка
s = s.replace("const BADGES = [", "const badges = (en: boolean) => [")
s = s.replace("{BADGES.map((b) => (", "{badges(en).map((b) => (")
s = s.replace("function Badge({ icon, text, side, pos }: (typeof BADGES)[number]) {",
              "function Badge({ icon, text, side, pos }: ReturnType<typeof badges>[number]) {")
p.write_text(s, encoding="utf-8")
print("чипы переведены")

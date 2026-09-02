import pathlib, re
p = pathlib.Path("/var/www/f2m/app/components/sections/Promote.tsx")
s = p.read_text(encoding="utf-8")
# между «2» и словом стоит неразрывный пробел — обычный пробел в шаблоне не совпадал
s2 = re.sub(r'text: "2\s+запатентованные[^"]*"',
            'text: en ? "Two registered software products" : "2 запатентованные программы ЭВМ"', s)
p.write_text(s2, encoding="utf-8")
print("заменено:", s2 != s)

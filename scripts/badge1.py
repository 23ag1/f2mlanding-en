import pathlib, re
p = pathlib.Path("/var/www/f2m/app/components/sections/Promote.tsx")
s = p.read_text(encoding="utf-8")
s = re.sub(r'text: "2 запатентованные[^"]*"',
           'text: en ? "Two registered software products" : "2 запатентованные программы ЭВМ"', s)
p.write_text(s, encoding="utf-8")
print("чип переведён")

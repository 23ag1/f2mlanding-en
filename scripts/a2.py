import pathlib
p = pathlib.Path("/var/www/f2m/app/components/sections/deck/AudienceModule.tsx")
s = p.read_text(encoding="utf-8")
RU = open("/var/www/f2m/scripts/ru_a.txt", encoding="utf-8").read()
EN = open("/var/www/f2m/scripts/en_a.txt", encoding="utf-8").read()
block = RU + "\n" + EN + "\nconst TEXT_A = { ru: RU_A, en: EN_A } as const;\n"
s = s.replace("/** Слайд «Формируем аудитории для точной коммуникации». */", block + "\n/** Слайд «Формируем аудитории для точной коммуникации». */")
p.write_text(s, encoding="utf-8")
print("словари вставлены")

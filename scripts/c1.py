import pathlib
p = pathlib.Path("/var/www/f2m/app/components/sections/deck/CdpBlock.tsx")
s = p.read_text(encoding="utf-8")
s = s.replace("import {\n  DeckHeading,", 'import { type Lang } from "../../../i18n";\nimport {\n  DeckHeading,')
RU = open("/var/www/f2m/scripts/ru_c.txt", encoding="utf-8").read()
EN = open("/var/www/f2m/scripts/en_c.txt", encoding="utf-8").read()
s = s.replace("/** Слайд «Подключить инструменты CDP» — путь данных от обслуживания к выручке. */",
              RU + "\n" + EN + "\nconst TEXT_C = { ru: RU_C, en: EN_C } as const;\n\n/** Слайд «Подключить инструменты CDP» — путь данных от обслуживания к выручке. */")
p.write_text(s, encoding="utf-8")
print("словари CDP вставлены")

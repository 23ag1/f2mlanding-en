import pathlib
p = pathlib.Path("/var/www/f2m/app/components/sections/deck/AudienceModule.tsx")
s = p.read_text(encoding="utf-8")
s = s.replace("import {\n  DeckHeading,", 'import { type Lang } from "../../../i18n";\nimport {\n  DeckHeading,')
p.write_text(s, encoding="utf-8")
print("импорт добавлен")

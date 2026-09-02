import pathlib, re
p = pathlib.Path("/var/www/f2m/app/components/sections/deck/CdpBlock.tsx")
s = p.read_text(encoding="utf-8")

s = s.replace("export function CdpFlow() {",
              'export function CdpFlow({ lang = "ru" }: { lang?: Lang }) {\n  const c = TEXT_C[lang].flow;')
s = s.replace("<SectionBadge>CDP</SectionBadge>", "<SectionBadge>{c.badge}</SectionBadge>")
s = s.replace('<DeckHeading lead="Как увеличить эффективность данных —" accent="подключить инструменты CDP" />',
              "<DeckHeading lead={c.lead} accent={c.accent} />")
s = re.sub(r"<DeckLead>\s*Рекомендации работают тем точнее[^<]*</DeckLead>", "<DeckLead>{c.intro}</DeckLead>", s, flags=re.S)
s = s.replace("{FLOW.map((s, i) => (", "{c.steps.map((s, i) => (")
s = re.sub(r"key=\{s\.n\}\s*\n\s*n=\{s\.n\}", "key={s.title}\n            n={i + 1}", s)
s = s.replace('span={i === 0 || i >= FLOW.length - 2 ? "lg:col-span-2" : ""}',
              'span={i === 0 || i >= c.steps.length - 2 ? "lg:col-span-2" : ""}')
s = s.replace('title="Откуда приходят данные"', "title={c.sourcesTitle}")
s = s.replace('title="Что можно делать дальше"', "title={c.actionsTitle}")
s = s.replace("items={SOURCES}", "items={[...c.sources]}")
s = s.replace("items={ACTIONS}", "items={[...c.actions]}")

s = s.replace("export function CdpModules() {",
              'export function CdpModules({ lang = "ru" }: { lang?: Lang }) {\n  const c = TEXT_C[lang].modules;')
s = s.replace('<SectionBadge tab="Системные модули">CDP</SectionBadge>', "<SectionBadge tab={c.tab}>{c.badge}</SectionBadge>")
s = s.replace('<DeckHeading lead="Ключевые модули" accent="CDP" />', "<DeckHeading lead={c.lead} accent={c.accent} />")
s = s.replace("{MODULES.map((m, i) => (", "{c.items.map((m, i) => (")
s = s.replace("            icon={m.icon}", "            icon={MODULE_ICONS[i]}")
s = s.replace("            tags={m.tags}", '            tags={"tags" in m ? [...m.tags] : undefined}')
s = s.replace('span={`${\n              i === 0', 'span={`${\n              i === 0')
s = s.replace("i === MODULES.length - 1", "i === c.items.length - 1")
s = re.sub(r'<SummaryBar icon=\{<IconChart className="h-full w-full" />\}>\s*Аналитика замыкает цикл[^<]*</SummaryBar>',
           '<SummaryBar icon={<IconChart className="h-full w-full" />}>{c.summary}</SummaryBar>', s, flags=re.S)

# иконки модулей отдельным массивом
s = s.replace("const MODULES: { icon: React.ReactNode; title: string; text: string; tags?: string[] }[] = [",
              "const MODULE_ICONS = [\n  <IconUser key=\"a\" className=\"h-full w-full\" />,\n  <IconSegments key=\"b\" className=\"h-full w-full\" />,\n  <IconMegaphone key=\"c\" className=\"h-full w-full\" />,\n  <IconPercent key=\"d\" className=\"h-full w-full\" />,\n  <IconSparkles key=\"e\" className=\"h-full w-full\" />,\n  <IconMail key=\"f\" className=\"h-full w-full\" />,\n  <IconTarget key=\"g\" className=\"h-full w-full\" />,\n  <IconChart key=\"h\" className=\"h-full w-full\" />,\n];\n\nconst MODULES: { icon: React.ReactNode; title: string; text: string; tags?: string[] }[] = [")
p.write_text(s, encoding="utf-8")
print("CdpBlock переведён")

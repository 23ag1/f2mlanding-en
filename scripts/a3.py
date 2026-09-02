import pathlib, re
p = pathlib.Path("/var/www/f2m/app/components/sections/deck/AudienceModule.tsx")
s = p.read_text(encoding="utf-8")

s = s.replace("export function AudiencePipeline() {",
              'export function AudiencePipeline({ lang = "ru" }: { lang?: Lang }) {\n  const c = TEXT_A[lang].pipe;')
s = s.replace("<SectionBadge>Вкусовые аудитории</SectionBadge>", "<SectionBadge>{c.badge}</SectionBadge>")
s = s.replace('<DeckHeading lead="Формируем аудитории" accent="для точной коммуникации" />',
              "<DeckHeading lead={c.lead} accent={c.accent} />")
s = re.sub(r"<DeckLead>\s*Food2Mood анализирует меню[^<]*</DeckLead>", "<DeckLead>{c.intro}</DeckLead>", s, flags=re.S)
s = s.replace("{PIPELINE.map((s, i) => (", "{c.items.map((it, i) => (")
s = re.sub(r"key=\{s\.n\}\s*\n\s*n=\{s\.n\}\s*\n\s*title=\{s\.title\}\s*\n\s*text=\{s\.text\}\s*\n\s*tags=\{s\.tags\}\s*\n\s*span=\{[^}]*\}",
           'key={it.title}\n            n={i + 1}\n            title={it.title}\n            text={it.text}\n            tags={[...it.tags]}\n            span={i === 0 ? "lg:col-span-2" : ""}', s, flags=re.S)
s = s.replace('{["Меню", "Разметка", "Вкусовой профиль", "Сопоставление", "Аудитория"].map((s, i, a) => (',
              "{c.chain.map((s, i, a) => (")

s = s.replace("export function AudienceMatching() {",
              'export function AudienceMatching({ lang = "ru" }: { lang?: Lang }) {\n  const c = TEXT_A[lang].match;')
s = s.replace('<SectionBadge tab="Как это работает">Вкусовые аудитории</SectionBadge>',
              "<SectionBadge tab={c.tab}>{c.badge}</SectionBadge>")
s = s.replace('<DeckHeading lead="Каждое сообщение становится" accent="персональной рекомендацией" />',
              "<DeckHeading lead={c.lead} accent={c.accent} />")
s = re.sub(r"<DeckLead>\s*Система анализирует блюдо[^<]*</DeckLead>", "<DeckLead>{c.intro}</DeckLead>", s, flags=re.S)
s = s.replace("{MESSAGE_FLOW.map((s) => (", "{c.steps.map((s, i) => (")
s = re.sub(r"<StepCard key=\{s\.n\} n=\{s\.n\} title=\{s\.title\} text=\{s\.text\}[^/]*/>",
           "<StepCard key={s.title} n={i + 1} title={s.title} text={s.text} />", s)
s = s.replace("            Пример отбора на шаге «Поиск аудитории»", "            {c.examplesTitle}")
s = s.replace("{MATCHES.map((m) => (", "{c.matches.map((m) => (")
s = s.replace("                  Совпадение {m.match}", "                  {c.matchWord} {m.match}")
s = s.replace('<span className="text-[13px] font-medium leading-none text-ink">{m.verdict}</span>',
              '<span className="text-[13px] font-medium leading-none text-ink">{m.ok ? c.take : c.skip}</span>')
s = re.sub(r'<SummaryBar icon=\{<IconMail className="h-full w-full" />\}>\s*Больше точечных[^<]*</SummaryBar>',
           '<SummaryBar icon={<IconMail className="h-full w-full" />}>{c.summary}</SummaryBar>', s, flags=re.S)

s = s.replace("export function AudienceEffects() {",
              'export function AudienceEffects({ lang = "ru" }: { lang?: Lang }) {\n  const c = TEXT_A[lang].effects;')
s = s.replace('<SectionBadge tab="Эффекты для гостя, маркетинга и бизнеса">Вкусовые аудитории</SectionBadge>',
              "<SectionBadge tab={c.tab}>{c.badge}</SectionBadge>")
s = s.replace('<DeckHeading lead="Точная коммуникация" accent="для большей релевантности" />',
              "<DeckHeading lead={c.lead} accent={c.accent} />")
s = re.sub(r"<DeckLead>\s*Food2Mood подбирает релевантную[^<]*</DeckLead>", "<DeckLead>{c.intro}</DeckLead>", s, flags=re.S)
s = re.sub(r'title="Для гостя"\s*\n\s*items=\{\[[^\]]*\]\}',
           "title={c.guest.title}\n          items={c.guest.items.map((i) => ({ ...i }))}", s, flags=re.S)
s = re.sub(r'title="Для маркетинга"\s*\n\s*highlighted\s*\n\s*items=\{\[[^\]]*\]\}',
           "title={c.marketing.title}\n          highlighted\n          items={c.marketing.items.map((i) => ({ ...i }))}", s, flags=re.S)
s = re.sub(r'title="Для бизнеса"\s*\n\s*items=\{\[[^\]]*\]\}',
           "title={c.business.title}\n          items={c.business.items.map((i) => ({ ...i }))}", s, flags=re.S)
s = re.sub(r'<SummaryBar icon=\{<IconSparkles className="h-full w-full" />\}>\s*Food2Mood превращает CRM[^<]*</SummaryBar>',
           '<SummaryBar icon={<IconSparkles className="h-full w-full" />}>{c.summary}</SummaryBar>', s, flags=re.S)

p.write_text(s, encoding="utf-8")
print("JSX аудиторий переведён на словарь")

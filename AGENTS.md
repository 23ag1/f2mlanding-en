<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN BEADS INTEGRATION v:1 profile:minimal hash:ca08a54f -->
## Языковые версии

Русская и английская версии — это два отдельных сайта на разных доменах и в
разных репозиториях. Языкового префикса в маршрутах нет: каждая версия
занимает корень своего домена (`/`, `/for-business/`).

- Этот репозиторий — **английская** версия.
- Русская: `23ag1/f2mlanding`, каталог на сервере `/var/www/f2m`.

Домены задаются окружением на сборке (см. `.env.example`), в коде не зашиты:

| Переменная | Значение |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | адрес этой версии: canonical, карта сайта, превью ссылок |
| `NEXT_PUBLIC_ALT_URL` | адрес соседней версии: туда ведут переключатель языка и `hreflang` |

Всё это собрано в `app/site.ts` — там же язык версии (`SITE_LANG`) и хелперы
`altUrl` / `languagesFor`.

**Код обоих сайтов одинаковый (с 5.12.2026).** Страницы берут язык из
`SITE_LANG` в `app/site.ts`, все строки — из словарей на двух языках. Этот
репозиторий — та же папка `app/`, `public/`, `scripts/` и те же конфиги, что в
русском `23ag1/f2mlanding`; отличается только `app/site.ts` (`SITE_LANG = "en"`,
`ALT_LANG = "ru"`, адреса по умолчанию). Перенос правки — скопировать изменённые
файлы, кроме `app/site.ts`, `AGENTS.md`, `CLAUDE.md`, `README.md` и `deploy/`.

**Правка вёрстки и компонентов не переносится между репозиториями сама.**
Компоненты в обоих одинаковые и принимают `lang`, поэтому изменение секции
нужно вносить в оба репозитория (либо переносить коммит `git cherry-pick`).
Словари обоих языков лежат в `app/i18n.ts` в каждой версии — так компоненты
остаются общими и переносятся без правок.

### Выкладка

1. Задать домены в `.env.production` (образец — `.env.example`):
   `NEXT_PUBLIC_SITE_URL` — свой адрес, `NEXT_PUBLIC_ALT_URL` — адрес версии
   на другом языке.
2. Собрать: `npm run build` (или `scripts/build.sh` — переживает разрыв SSH).
   Результат — статика в `out/`.
3. Отдать `out/` через nginx; образец конфигурации лежит в
   `deploy/`. На русском домене там же 301 со старых адресов `/en/…`
   на английский домен: без него фолбэк `try_files` отдаёт на них русскую
   главную с кодом 200, то есть дубль.

## Beads Issue Tracker

This project uses **bd (beads)** for issue tracking. Run `bd prime` to see full workflow context and commands.

### Quick Reference

```bash
bd ready              # Find available work
bd show <id>          # View issue details
bd update <id> --claim  # Claim work
bd close <id>         # Complete work
```

### Rules

- Use `bd` for ALL task tracking — do NOT use TodoWrite, TaskCreate, or markdown TODO lists
- Run `bd prime` for detailed command reference and session close protocol
- Use `bd remember` for persistent knowledge — do NOT use MEMORY.md files

## Session Completion

**When ending a work session**, you MUST complete ALL steps below. Work is NOT complete until `git push` succeeds.

**MANDATORY WORKFLOW:**

1. **File issues for remaining work** - Create issues for anything that needs follow-up
2. **Run quality gates** (if code changed) - Tests, linters, builds
3. **Update issue status** - Close finished work, update in-progress items
4. **PUSH TO REMOTE** - This is MANDATORY:
   ```bash
   git pull --rebase
   bd dolt push
   git push
   git status  # MUST show "up to date with origin"
   ```
5. **Clean up** - Clear stashes, prune remote branches
6. **Verify** - All changes committed AND pushed
7. **Hand off** - Provide context for next session

**CRITICAL RULES:**
- Work is NOT complete until `git push` succeeds
- NEVER stop before pushing - that leaves work stranded locally
- NEVER say "ready to push when you are" - YOU must push
- If push fails, resolve and retry until it succeeds
<!-- END BEADS INTEGRATION -->

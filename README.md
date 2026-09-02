# Food2Mood — лендинг

Перенос макета Figma «T-L Лендинг F2M» в production-сайт на **Next.js 16 + Tailwind CSS v4**.
Десктоп собран pixel-perfect по макету 1920px, добавлена полная адаптивность (mobile / tablet / desktop).

## Стек

- **Next.js 16** (App Router, Turbopack)
- **React 19**
- **Tailwind CSS v4** (токены в `app/globals.css`)
- **Шрифты:** Rubik (текст) + Comfortaa (логотип) через `next/font/google`

## Структура

```
app/
  layout.tsx            # шрифты, метаданные
  globals.css           # дизайн-токены (цвета, радиусы, container-shell), marquee
  page.tsx              # сборка всех секций по порядку
  components/
    ScaledCanvas.tsx    # фикс-холст 1920px с пропорциональным масштабированием (pixel-perfect + fluid)
    icons.tsx           # инлайн-иконки (щит, telegram, стрелка)
    sections/
      Hero.tsx            # 01 — шапка + оранжевый герой + плавающие 17%-карточки + маскот
      Promote.tsx         # 02 — «Повышаем продажи» + бейджи + карусель логотипов
      GreenSection.tsx    # 03/04 — «Зачем гостям / ресторанам» (зеркальные, variant)
      DarkSolution.tsx    # 05 — тёмный блок «комплексное решение» + UI-мокап + бегущая строка
      Security.tsx        # 06 — сетка карточек «Соответствие требованиям безопасности»
      TestPersonality.tsx # 07 — «Тест гастрономической личности» + iPad-мокап
      Bonus.tsx           # 08 — «Приветственный бонус / Аудит за 0 рублей»
      LeadForm.tsx        # 09 — форма «Оставить заявку»
      SuccessStories.tsx  # 10 — «Помогли 20+ бизнесам» + кейс МедТех
      Channels.tsx        # 11 — «Подпишитесь на каналы»
      Faq.tsx             # 12 — FAQ-аккордеон (client component)
      Footer.tsx          # 13 — футер
public/assets/           # изображения и SVG, выгруженные из Figma (оптимизированы)
```

## Разработка

```bash
npm install
npm run dev      # http://localhost:3000
```

## Продакшн-сборка

```bash
npm run build
npm run start    # запуск Node-сервера
```

### Вариант: статический экспорт (для отдачи через nginx без Node)

Добавить в `next.config.ts`:

```ts
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
};
```

Затем `npm run build` → готовые файлы в `out/`, которые можно отдавать статикой
(картинки уже оптимизированы вручную, поэтому `unoptimized: true` некритичен).

## Заметки по переносу из Figma

- Фирменные шрифты макета — `VK Sans Display` (токены дизайн-системы), но в слоях
  переопределены на **Rubik / Comfortaa** — используются они (есть в Google Fonts).
- Композиционные секции (герой, зелёные блоки) используют `ScaledCanvas`: координаты
  Figma переносятся один-в-один и масштабируются под ширину экрана.
- UI-мокап в тёмной секции экспортирован из Figma как изображение
  (`public/assets/dark/showcase.png`).
- Несколько мелких иконок (щит, telegram) сделаны инлайн-SVG как аккуратные аналоги
  из-за лимита Figma API — при необходимости заменяются на оригиналы.

Источник: Figma `EyT9ApL7wvnBRF8YU5TJhu`, узел `54:15133` («lend&demo f2m»).

# Портфолио Михаила Соколова

Отвечай пользователю по-русски, если он явно не попросил другой язык.

Сайт sokolov.im работает на Next.js 16 (App Router), React 19 и Nextra 4.
Статьи и страницы написаны в MDX. Хостинг — Vercel.

## Работа с проектом

Используй Yarn Classic 1.22.22 из поля `packageManager` в `package.json`.
Для разработки подходят Node.js 22 и 24. Перед изменением поведения Next.js
сверяйся с документацией установленной версии в `node_modules/next/dist/docs/app/`.

- `yarn install --frozen-lockfile` устанавливает зависимости из `yarn.lock`.
- `yarn dev` запускает локальную разработку на http://localhost:3000 по умолчанию.
  Запускай сервер разработки только по просьбе пользователя.
- `yarn build` последовательно запускает генераторы RSS и текстовой версии сайта,
  затем собирает Next.js с Turbopack. Это основная проверка перед коммитом.
- `yarn llms` обновляет текстовую версию без полной сборки.
- `node scripts/gen-rss.js` отдельно обновляет RSS.

В `package.json` нет отдельных команд для тестов и линтера.
После правок интерфейса проверяй затронутые страницы на узком и широком экранах.
При изменении зависимостей проверь повторную установку с `--frozen-lockfile`,
сборку и аудит `osv-scanner scan source -L yarn.lock`, если сканер установлен.
Не отключай проверки ради успешной сборки.

## Карта проекта

- `app/layout.jsx` задаёт язык, метаданные, тему, общую сетку и подвал.
  Сначала подключаются стили `nextra-theme-blog`, затем `styles/main.css`.
- `components/site-sidebar.jsx` содержит имя, описание, фото, навигацию и контакты.
  Переключатель темы находится в `components/theme-toggle.jsx`.
- `app/page.mdx` — главная. `app/certificates/page.mdx` — образование и сертификаты.
- `app/mdx-components.jsx` оформляет MDX. Поле `h1: false` скрывает заголовок
  на главной. Шапку статьи выводит `components/article-header.jsx`.
- `app/posts/page.jsx` выводит список публикаций. `app/posts/get-posts.js`
  получает страницы из Nextra и сортирует по дате от новых к старым.
- `components/latest-posts.jsx` и `components/post-list.jsx` выводят последние
  материалы и списки статей. Формат дат и подписи тегов — в `components/format.js`.
- `app/tags/[tag]/page.jsx` создаёт страницы тегов при сборке.
- `next.config.mjs` подключает Nextra и задаёт путь к MDX-компонентам для
  Turbopack и webpack. При изменениях проверь обе настройки пути.
- `public/` содержит изображения, шрифты, иконки и сгенерированные файлы.

## Публикации и генераторы

Для публикации создай `app/posts/<slug>/page.mdx`. Используй короткий slug
в kebab-case. Адрес материала — `/posts/<slug>`. Пример метаданных в начале файла

```yaml
---
title: Как организовать центр компетенций
date: 2026-01-15
description: Как собрать команду и оценить пользу центра.
tags: [management, agile]
author: Михаил Соколов
---
```

- Указывай дату в формате YYYY-MM-DD и теги массивом строк. Для нового тега
  проверь подпись в `components/format.js` и страницу `/tags/<tag>`.
- Для обычных страниц достаточно заголовка. Импорты MDX размещай после метаданных.
- Используй `next/image` с размерами, содержательным `alt` и путём от корня сайта,
  например `/images/photo.jpg`. Для увеличиваемых изображений есть `components/zoom-image.jsx`.
- `scripts/gen-rss.js` читает публикации и создаёт `public/feed.xml`.
  Этот файл исключён из Git.
- `scripts/gen-llms.js` читает главную, образование и публикации. После изменения
  контента обнови и проверь отслеживаемые `public/llms.txt`, `public/llms-full.txt`
  и `public/robots.txt`. Исправляй источник или генератор, не редактируй вывод вручную.

## Стиль и Git

- Следуй настройкам Prettier из `package.json`. Используй два пробела, одинарные
  кавычки, скобки вокруг параметров стрелочных функций, без точек с запятой
  и завершающих запятых. Автоматический pre-commit в проекте не настроен.
- Имена компонентов пиши в PascalCase, имена файлов компонентов и классы CSS
  в kebab-case. Сохраняй стили светлой и тёмной тем.
- Меняй только файлы в рамках задачи. Согласуй изменения других каталогов
  и сохраняй незавершённые правки пользователя.
- Коммит и пуш выполняй только по явной просьбе. Не делай автоматический
  force push в main или master.
- Перед коммитом проверь `git status`, `git diff` и результаты сборки.
  Добавь нужные файлы поимённо, проверь `git diff --cached` и объясни цель
  изменения в сообщении коммита. После коммита снова проверь `git status`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

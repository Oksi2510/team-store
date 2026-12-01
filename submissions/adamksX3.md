# Сдача: Кирилл (adamksX3)

- **Участник:** Кирилл, GitHub — [adamksX3](https://github.com/adamksX3)
- **Напарник:** Оксана, GitHub — [Oksi2510](https://github.com/Oksi2510)

## Что делает приложение

«Мемопедия» — каталог мемов на Vite + TypeScript, без фреймворка.

- каталог из 87 мемов (данные в `src/data/memes.json`);
- поиск по названию и фильтр по тегам;
- избранное с сохранением в `localStorage`;
- светлая и тёмная тема (CSS-переменные + `data-theme`);
- навигация на хешах: `#/catalog` и `#/favorites`.

Стек: TypeScript (strict), Vitest + jsdom, ESLint + Prettier, GitHub Actions (lint, format, tests, build).

## Какие задачи выполнял лично

| Задача                       | Что сделано                                                                                                                         |
| ---------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| Стили и темы (#16, #5)       | CSS-переменные, палитры светлая/тёмная, `services/theme.ts` (`getInitialTheme`, `toggleTheme`, `applyTheme`), кнопка темы, 9 тестов |
| Поиск и фильтр (#15)         | `services/filter-memes.ts` + 6 тестов; переименование `categories → tags` по замечанию на ревью                                     |
| Избранное (#14, #42, #43)    | `services/favorites.ts` (хранение одним ключом `favorites`), кнопка на карточке с `aria-pressed`                                    |
| Страница избранного (#44)    | `src/router.ts` (`parseRoute`), `src/pages/favorites-page.ts`, `components/empty-state`, монтирование в `main.ts`                   |
| Структура проекта (#13, #37) | перенос сервисов в `src/services/` через `git mv`, `renderMemeList`                                                                 |

## Ссылки

- **Деплой:** https://oksi2510.github.io/team-store/
- **Репозиторий:** https://github.com/Oksi2510/team-store
- **Доска задач:** https://github.com/users/Oksi2510/projects/2
- **Интервью (я — кандидат):** https://drive.google.com/file/d/1SPgPJFicGTCbVyfevjAUNBVN9QMQWJ3c/view

## Как работали в команде

- доска GitHub Projects: Planned → In Progress → In Review → Done;
- ветки по стайлгайду `<тип>/<номер>_<название>` от `develop`;
- PR в `develop`: Draft с первого коммита → Ready for review → мерж после Approve второго участника;
- взаимное ревью: Оксана → Кирилл (`categories → tags`), Кирилл → Оксана (CRLF в `vitest.config.ts`, вопрос про расположение `ElementHtml`).

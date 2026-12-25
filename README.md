# AqaTrain / Playwright

[![CI](https://github.com/vkhobnya-source/AqaTrain/actions/workflows/ci.yml/badge.svg)](https://github.com/vkhobnya-source/AqaTrain/actions/workflows/ci.yml)

UI-автотесты для [automationexercise.com](https://automationexercise.com/test_cases) на Playwright + TypeScript с отчётом Allure.

Реализован **Test Case 1: Register User**.

## CI/CD (GitHub Actions)

Workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) запускается на `push`/`pull_request` в `main` и вручную через `workflow_dispatch`:

1. Установка зависимостей (`npm ci`) и Chromium для Playwright с кешированием браузеров
2. `npm run typecheck`
3. `npm test` — основной тест на Playwright Test
4. `npm run test:cucumber` — Cucumber-пример (для сравнения)
5. Генерация единого Allure-отчёта (`npm run allure:generate`)
6. Публикация артефактов: `allure-report`, `playwright-report`, а при падении — `test-results` (traces, скриншоты, видео)
7. Деплой Allure-отчёта на GitHub Pages (job `deploy-allure-report`)

Ссылки:

- Actions: https://github.com/vkhobnya-source/AqaTrain/actions
- Allure-отчёт на GitHub Pages: https://vkhobnya-source.github.io/AqaTrain/

> Для деплоя на Pages один раз включите в репозитории: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

## Требования

- Node.js 22+ (в этом окружении установлен в `~/.local/bin`, путь добавлен в `~/.bashrc`)
- Playwright Chromium (установлен в кеш Playwright: `npx playwright install chromium`)

## Запуск

```bash
npm install
npm test                 # запустить все тесты
npm run test:register    # только Test Case 1: Register User
npm run test:headed      # с видимым браузером
npm run test:ui          # Playwright UI Mode
npm run typecheck        # проверка типов
```

## Отчёты

Тесты пишут результаты сразу в два отчёта:

- **Playwright HTML**: `playwright-report/` → `npm run report`
- **Allure**: `allure-results/` → генерация и открытие:

```bash
npm run allure:generate  # собрать allure-report/ из allure-results/
npm run allure:open      # открыть allure-report/ в браузере
npm run allure:report    # generate + open
```

Используется npm-пакет `allure` (Allure Report 3 CLI, Node.js, Java не требуется).

В отчёте Allure для теста указаны: epic, feature, story, severity, owner, тег `registration`, ссылка на Test Case 1, параметры `email` и `username`, шаги по сценарию тест-кейса и скриншот финального состояния страницы.

## Структура проекта

```
AqaTrain/Playwright
├── playwright.config.ts          # конфигурация Playwright, репортеры (list/html/allure)
├── tsconfig.json
├── tests/
│   └── register-user.spec.ts     # Test Case 1: Register User (Playwright Test — основной вариант)
├── features/                     # Cucumber-версия того же теста — ТОЛЬКО как пример для сравнения
│   ├── register-user.feature
│   ├── steps/
│   │   └── register-user.steps.ts
│   └── support/
│       ├── hooks.ts
│       └── world.ts
├── cucumber.mjs                  # конфигурация Cucumber (не используется в npm test)
└── src/
    ├── data/
    │   └── user.data.ts          # фабрика тестового пользователя (уникальный email)
    ├── fixtures/
    │   └── pages.fixture.ts      # Playwright-фикстуры со страницами
    └── pages/
        ├── base.page.ts
        ├── components/
        │   └── header.component.ts   # шапка: Signup / Login, Logged in as, Delete Account
        ├── home.page.ts
        ├── login-signup.page.ts
        ├── signup.page.ts            # Enter Account Information
        ├── account-created.page.ts   # ACCOUNT CREATED!
        └── account-deleted.page.ts   # ACCOUNT DELETED!
```

## Cucumber-версия (пример для сравнения)

В проект добавлен тот же **Test Case 1: Register User** на Cucumber (`@cucumber/cucumber` + Playwright + `allure-cucumberjs`). Он нужен **только как пример**, чтобы показать, почему в качестве основного раннера выбран нативный **Playwright Test**.

Запуск:

```bash
npm run test:cucumber         # BDD-сценарий (headless)
npm run test:cucumber:headed  # с видимым браузером
```

Cucumber пишет результаты в тот же `allure-results/` (отчёт Allure: `npm run allure:report`).

### Почему Playwright Test лучше

| Критерий | Playwright Test (основной) | Cucumber + Playwright |
|---|---|---|
| Написание теста | Шаги пишутся прямо в `test()` | Нужны `.feature` на Gherkin **и** отдельные step definitions |
| Связь шагов с кодом | Прямой вызов Page Objects | «Клей»: `Given/When/Then` + `switch` по тексту шагов + состояние в `World` |
| Запуск браузера | Фикстуры (`page`, `context`, `browser`) из коробки | Вручную в `Before`/`After` хуках и `World` |
| Проверки и ожидания | `expect` с авто-ожиданиями, понятные diff и трейсы | `expect` из Playwright, но обёрнут в шаги; отчётность о падении беднее |
| Изоляция и параллельность | `test.describe`, `test.use`, параллельность и шардинг из коробки | Настраивается отдельно; World и хуки нужно проектировать самим |
| Отладка | Playwright extension в VS Code, `--debug`, `--ui`, trace viewer | Запуск через CLI, UI Mode и встроенной интеграции нет |
| Повторы, trace, video, screenshot | Встроенные опции `playwright.config.ts` | Нужно писать вручную (например, скриншот в `After`) |
| Allure | `allure-playwright` + `test.step`, метаданные и параметры | `allure-cucumberjs`; в этой CJS/`tsx`-связке `allure-js-commons` не видит runtime, метаданные — только из Gherkin |
| Зависимости и настройка | Только `@playwright/test` | Плюс `@cucumber/cucumber`, `allure-cucumberjs`, `tsx`, `cucumber.mjs`, загрузчик TS |
| Когда оправдан | Почти всегда: UI-тесты, API, компонентные тесты | Когда Gherkin-сценарии реально нужны бизнесу/заказчику как документация |

Вывод: Cucumber добавляет заметный слой boilerplate (feature-файлы, step definitions, World, хуки, загрузчик TypeScript) и ограничивает инструменты Playwright, не давая взамен ничего для обычных автотестов. Поэтому основной вариант — **Playwright Test** (`tests/register-user.spec.ts`), а Cucumber-реализация оставлена рядом как наглядный пример.

## Сценарий Test Case 1

1. Запуск браузера (fixture Playwright)
2. Переход на `https://automationexercise.com`
3. Проверка, что домашняя страница отображается
4. Клик по `Signup / Login`
5. Проверка `New User Signup!`
6. Ввод имени и уникального email
7. Клик `Signup`
8. Проверка `ENTER ACCOUNT INFORMATION`
9. Заполнение Title, Name, Email, Password, Date of birth
10. Чекбокс `Sign up for our newsletter!`
11. Чекбокс `Receive special offers from our partners!`
12. Заполнение адресных данных
13. Клик `Create Account`
14. Проверка `ACCOUNT CREATED!`
15. Клик `Continue`
16. Проверка `Logged in as <username>`
17. Клик `Delete Account`
18. Проверка `ACCOUNT DELETED!` и клик `Continue`
19. Постусловие: проверка, что пользователь разлогинен

Каждый шаг сценария оформлен как шаг в Allure (`test.step`), поэтому отчёт повторяет структуру тест-кейса.

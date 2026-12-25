# AqaTrain / Playwright

UI-автотесты для [automationexercise.com](https://automationexercise.com/test_cases) на Playwright + TypeScript с отчётом Allure.

Реализован **Test Case 1: Register User**.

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
│   └── register-user.spec.ts     # Test Case 1: Register User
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

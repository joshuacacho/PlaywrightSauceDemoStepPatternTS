# SauceDemo Playwright Framework

End-to-end tests for [SauceDemo](https://www.saucedemo.com) using Playwright and TypeScript.

## Setup

```bash
npm install
npx playwright install
cp .env.example .env.qa     # then set SAUCE_PASSWORD
cp .env.example .env.dev
```

## Run tests

```bash
TEST_EXECUTION_ENVIRONMENT=qa npx playwright test
TEST_EXECUTION_ENVIRONMENT=dev npx playwright test
npx playwright test tests/login          # one folder
npx playwright test --ui                 # UI mode
npx playwright show-report
```

## Project structure

| Folder | Purpose |
|---|---|
| `config/` | Per-environment base URLs |
| `fixtures/` | `index.ts` (the `test` export, page objects) and `auth.setup.ts` (saves logged-in sessions) |
| `pageObjects/` | Page classes only: locators and actions |
| `test-data/static/` | Data that is the same in every environment |
| `tests/` | Specs grouped by feature: login, inventory, cart, checkout, navigation, performance |
| `types/`, `utils/` | Shared types and helpers |
| `.auth/` | Generated login sessions (gitignored) |

## How it works

- `auth.setup.ts` logs in once per user and saves `.auth/<user>.json`. Specs reuse that session through `storageState`.
- Specs that start logged out use `test.use({ storageState: { cookies: [], origins: [] } })`.
- Specs import `test` and `expect` from `fixtures/`, never directly from `@playwright/test`.
- `baseURL` comes from `config/environments.ts`, so specs use relative paths like `/inventory.html`.

## Adding a new test

1. Add a page class in `pageObjects/` and register it in `fixtures/index.ts`.
2. Add the spec in the matching `tests/<feature>/` folder.
3. Add any new session to the `users` list in `fixtures/auth.setup.ts`.

## Environment files

- `.env.example` is the committed template.
- `.env.qa` and `.env.dev` are real files and are gitignored. Never commit credentials.

### Rules for `.env.example`

- Include every variable the code needs (`process.env.X` or `requireEnv('X')`), so the file stays the single list of what's required. When you add a new variable to the code, add it to `.env.example` too.
- Use empty values or obvious placeholders (`SAUCE_PASSWORD=`, `API_KEY=your-key-here`), never real credentials.
- For SauceDemo, `secret_sauce` is a public demo password, so putting it as the value would be harmless, but leaving it blank keeps the habit right for real apps.


## Scripts

| Command | What it does |
|---|---|
| `npm run typecheck` | Type-checks the project. No output means no type errors; any output is a list of real problems with file and line. |

## Commands you use regularly

| Command | Purpose |
|---|---|
| `npx playwright test` | Run everything (4 setup + specs) |
| `npx playwright test <file> --no-deps` | Run one spec, reusing saved sessions |
| `npx playwright test --repeat-each=3` | Prove there's no flakiness |
| `TEST_EXECUTION_ENVIRONMENT=dev npx playwright test` | Run against another environment |
| `npm run typecheck` | Type-check without running |
| npm run typecheck && npx playwright test | Run both typecheck and all tests |


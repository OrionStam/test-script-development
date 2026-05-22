## Project Structure

- **features/** — Test scenarios
  - `ui/` — UI tests (login scenarios)
  - `api/` — API tests (CRUD operations)
- **src/pages/** — Page Objects for UI automation (e.g., `LoginPage.ts`)
- **src/api/** — API client classes (e.g., `ObjectsApi.ts`)
- **src/steps/** — Step definitions linking feature files to code
  - `ui/` — UI step implementations
  - `api/` — API step implementations
- **src/support/** — Shared infrastructure
  - `hooks.ts` — Cucumber hooks (before/after scenario)
  - `world.ts` — Shared test context (browser instance, API client)
  - `config.ts` — Environment variables
  - `helpers.ts` — Utility functions (logging, browser selection)
- **reports/** — Generated test reports (HTML, JSON, screenshots)

## How tests run
  - ` npx cucumber-js --tags "@tag_to_use"` Run test with specific tag:
  - `npm run test` Run all tests api and ui:  npm run test
  - `:  npm run test:with-report` Run all test api and ui and create a report hound in reports\html\index.html

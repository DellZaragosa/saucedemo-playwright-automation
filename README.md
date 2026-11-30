![Playwright Tests](https://github.com/DellZaragosa/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)
# saucedemo-playwright-automation

UI test automation for SauceDemo using Playwright and JavaScript. Each test maps to a manual case in saucedemo-qa-testing.

**Status:** In progress. All 9 smoke cases, the full Login module (TC-LOGIN-001 to 015) and the full Checkout module (TC-CHKOUT-001 to 014) are automated. One known bug (BUG-005) is covered by an expected-failure test.

## Tech stack
Playwright · JavaScript · Node.js · GitHub Actions

## Setup
```bash
git clone https://github.com/DellZaragosa/saucedemo-playwright-automation.git
npm install
npx playwright install
```

## Run all tests

```bash
npm test
```

## Run only the smoke tests

```bash
npm run test:smoke
```

## Project structure

- `tests/` – test files, one per module, plus shared fixtures
- `pages/` – page objects (LoginPage, CheckoutPage)
- `data/` – test data (users, checkout details, item names)
- `utils/` – shared helper functions

## Coverage

| Module | Manual cases | Automated | Smoke |
|---|---|---|---|
| Login | 15 | 15 | 4 |
| Products | 10 | 3 | 3 |
| Cart | 12 | 1 | 1 |
| Checkout | 14 | 14 | 1 |
| Navigation | 5 | 0 | 0 |
| **Total** | **56** | **33** | **9** |

Tests for open bugs use `test.fail()` and name the bug in the reason, so the suite stays green while the bug exists and fails when it is fixed. Example: TC-CHKOUT-013 (BUG-005).

## Next

- Cart and product list regression cases
- Navigation cases
- Page objects for the Products page
- Tests for the remaining known bugs (BUG-001 to 004 and BUG-006), using `test.fail()`

## Links

Manual test plan, test cases and bug reports: [saucedemo-qa-testing](https://github.com/DellZaragosa/saucedemo-qa-testing)
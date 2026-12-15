![Playwright Tests](https://github.com/DellZaragosa/saucedemo-playwright-automation/actions/workflows/playwright.yml/badge.svg)
# saucedemo-playwright-automation

UI test automation for SauceDemo using Playwright and JavaScript. Each test maps to a manual case in saucedemo-qa-testing.

**Status:** In progress. All 9 smoke cases and the Login (TC-LOGIN-001 to 015), Cart (TC-CART-001 to 012) and Checkout (TC-CHKOUT-001 to 014) modules are automated. Three known bugs (BUG-001, BUG-002 and BUG-005) are covered by expected-failure tests.

## Tech stack
Playwright · JavaScript · Node.js · GitHub Actions

## Setup
```bash
git clone https://github.com/DellZaragosa/saucedemo-playwright-automation.git
cd saucedemo-playwright-automation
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

- `tests/` – test files, one per module
- `fixtures/` – shared setup: page object fixtures and starting-state fixtures (logged in, on the checkout form, and so on)
- `pages/` – page objects, one per screen, with a shared `BasePage` for the header
- `data/` – test data (users, checkout details, item names)
- `utils/` – shared helper functions

Tests follow Arrange-Act-Assert pattern. Fixtures arrange the starting state, page objects hold the locators and actions, and the tests assert. The Products tests are still to be converted.

## Coverage

| Module | Manual cases | Automated | Smoke |
|---|---|---|---|
| Login | 15 | 15 | 4 |
| Products | 10 | 3 | 3 |
| Cart | 12 | 12 | 1 |
| Checkout | 14 | 14 | 1 |
| Navigation | 5 | 0 | 0 |
| **Total** | **56** | **44** | **9** |

Tests for open bugs use `test.fail()` and name the bug in the reason, so the suite stays green while the bug exists and fails when it is fixed. Examples: TC-CART-010 (BUG-001), TC-CART-012 (BUG-002) and TC-CHKOUT-013 (BUG-005).

## Next

- Products module (7 of 10 cases left) and a page object for it
- Navigation cases
- Tests for the remaining known bugs (BUG-003, BUG-004 and BUG-006)

## Links

Manual test plan, test cases and bug reports: [saucedemo-qa-testing](https://github.com/DellZaragosa/saucedemo-qa-testing)
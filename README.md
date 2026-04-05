
# mb.io Automation Framework

Playwright-based automation framework for validating key user flows on the MultiBank trading platform.

---

## Overview

This project covers both public and authenticated user journeys using a clean, scalable automation structure.

The framework is built with:

- Playwright
- Page Object Model (POM)
- Externalized test data
- Cross-browser execution (Chromium + Firefox)

Special focus was given to real-world stability, avoiding flaky tests and handling dynamic UI behavior.

---

## Test Coverage

### Public Flows

- Homepage, Explore, Features, Company pages
- Navigation and routing validation
- Hero banners and marketing sections
- App download redirection (App Store / Play Store via smart link)

### Authenticated Flows

- Dashboard (Portfolio overview)
- Trade page (crypto listings and table structure)
- Wallet
- VIP section

Authentication is handled using Playwright’s `storageState` to support OTP-based login without coupling tests to login flows.

---

## Setup

```bash
npm run setup
````

---

## Running Tests

### Authenticated tests

```bash
npm run test:auth
```

### Guest tests (default)

```bash
npm test
```

### Run specific browsers

```bash
npm run test:chromium
npm run test:firefox
```

---

## Authentication (IMPORTANT)

Authentication is required for most test scenarios.

### Step 1: Save Chromium session

```bash
npm run auth:save
```

* Opens browser
* Login manually (including OTP if required)
* Session saved to: `auth/session.json`

---

### Step 2: Save Firefox session

```bash
npm run auth:save:firefox
```

* Opens Firefox
* Login manually again
* Session saved to: `auth/session-firefox.json`

---

### Why separate sessions?

As, Authentication state is browser-specific.
Each browser (Chromium, Firefox) stores cookies and session data differently, so separate sessions are required for reliable cross-browser execution.

---

## Project Structure

```
pages/        → Page Object Model (UI abstraction)
tests/        → Test specifications
test-data/    → External test data (JSON-based)
utils/        → Utility helpers (data loader, etc.)
auth/         → Authentication session handling
```

---

## Reporting

```bash
npm run report
```

Includes:

* HTML report (Playwright)
* Allure report integration

---

## Key Design Decisions

### 1. Authentication Strategy

* Login is handled outside test execution using `storageState`
* Prevents flaky OTP-based login flows
* Keeps tests fast and deterministic

---

### 2. Download Section Validation

The platform uses a smart redirect link (`go.link`) for app downloads.

* On mobile → redirects to App Store / Play Store
* On desktop → may remain on redirect page

Instead of hardcoding platform-specific assertions, tests validate:

* Button presence
* Click behavior
* Redirect to a valid store or redirect service

---

### 3. Trade Menu Behavior

The trade submenu (Buy, Sell, Convert, etc.) is only visible on hover.

Due to UI/animation differences across browsers, the test validates:

* Trade page navigation
* Core trading data visibility

instead of relying on hover-based UI, which can be flaky in automation.

---

### 4. Stability Considerations

* Avoided fixed waits (`sleep`)
* Used smart waits (`domcontentloaded`, locator-based waits)
* Handled dynamic loading behavior
* Disabled browser-level interruptions (notifications)

---

## Notes

* Real trading actions are intentionally not automated to avoid side effects
* Tests are designed to be independent and repeatable
* Framework is structured for easy extension and CI integration

## Test Execution Evidence

All tests were executed successfully in Chromium.

Sample execution:

- Total tests: 19
- Status: Passed (with retry handling for dynamic pages)
- Cross-browser support included (Chromium stable, Firefox noted with session limitations)

To view reports locally:

bash
npm run test:auth
npm run report

---

## Final Thought

This framework is designed to reflect how automation would be implemented in a real production environment, focusing on reliability, maintainability, and clear separation of concerns.

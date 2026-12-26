# 🧪 QA Automation Portfolio

[![Playwright Tests](https://shields.io)](https://playwright.dev)
[![Cypress Tests](https://shields.io)](https://cypress.io)
[![GitHub Actions](https://shields.io)](https://github.com)

Welcome to my **Quality Assurance & Test Automation Portfolio**. This repository showcases practical implementations of End-to-End (E2E) and API automated testing frameworks, applying industry best practices, clean architecture, and Continuous Integration (CI/CD).

---

## 🛠️ Tech Stack & Tools

* **E2E & UI Automation:** Playwright, Cypress
* **API Testing:** Playwright APIRequestContext, Postman / Newman *(update as you add)*
* **Languages:** TypeScript, JavaScript
* **Design Patterns:** Page Object Model (POM), Custom Commands, Fixtures
* **CI/CD & Reporting:** GitHub Actions, Playwright HTML Report, Mochawesome / Allure

---

## 📂 Repository Structure

```text
qa-automation-portfolio/
├── .github/
│   └── workflows/          # CI/CD pipelines for automated test execution
├── playwright-e2e/         # UI & API tests built with Playwright + TypeScript
│   ├── pages/              # Page Object Models (POM)
│   ├── tests/              # Test specs (E2E & API)
│   └── playwright.config.ts
├── cypress-e2e/            # UI tests built with Cypress
│   ├── e2e/                # Test specs
│   ├── support/            # Custom commands & page objects
│   └── cypress.config.js
└── README.md
```

---

## 🚀 Key Highlights & Best Practices

* **Maintainable Architecture:** Decoupled test logic from UI selectors using the **Page Object Model (POM)**.
* **Data-Driven & Isolated Tests:** Independent test scenarios using dynamic test data and reusable fixtures.
* **Cross-Browser Execution:** Configured to run across Chromium, Firefox, and WebKit.
* **Automated Pipelines:** Every push and pull request triggers automated test runs via **GitHub Actions**.
* **Rich Test Evidence:** Automatic capture of screenshots, videos, and trace files on test failure.

---

## 💻 How to Run Locally

### 1. Clone the repository
```bash
git clone https://github.com
cd qa-automation-portfolio
```

### 2. Run Playwright Tests
```bash
cd playwright-e2e
npm install
npx playwright install
npx playwright test
```
To view the HTML report:
```bash
npx playwright show-report
```

### 3. Run Cypress Tests
```bash
cd cypress-e2e
npm install
npx cypress run
```

---

## 📫 Connect with Me

* **GitHub:** [@forgelab-ops](https://github.com)
* **LinkedIn:** [Igor](https://www.linkedin.com/in/igor-de-castro-carvalho-53684b26/)
* **Email:** igor.info.pt@gmail.com

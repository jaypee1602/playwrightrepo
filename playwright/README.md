# Playwright + Cucumber Test Automation Framework

## Overview
This repository implements an end-to-end test automation framework using [Playwright](https://playwright.dev/) and [Cucumber](https://cucumber.io/) for behavior-driven development (BDD). The project is structured for scalability, maintainability, and ease of use, supporting API, UI, and database testing.

## Project Structure

```
playwright/
├── cucumber-config.js         # Cucumber configuration file
├── package.json               # Project dependencies and scripts
├── README.md                  # Project documentation
├── storageState.json          # Playwright storage state for authentication
├── tsconfig.json              # TypeScript configuration
├── libraries/                 # Custom action libraries
│   ├── ApiActions.ts          # API interaction utilities
│   ├── DBActions.ts           # Database interaction utilities
│   ├── helpers.ts             # Shared helper functions
│   └── WebActions.ts          # Web UI interaction utilities
├── locators/                  # Page element locators
│   ├── dashboard_page_locators.ts
│   ├── login_page_locators.ts
│   ├── upload_documents_locators.ts
│   └── workspace_page_locators.ts
├── pages/                     # Page Object Model classes
│   ├── DashboardPage.ts
│   ├── LoginPage.ts
│   ├── UnitCreationWizardPage.ts
│   └── UploadDocumentsPage.ts
├── reports/                   # Test reports
│   ├── cucumber-report.html
│   └── cucumber-report.json
├── test_data/                 # Test data and constants
│   ├── constants.ts
│   ├── index.ts
│   ├── invoices.ts
│   ├── translations.ts
│   ├── users.ts
│   └── workspace_data.ts
├── test-results/              # Playwright test results
│   └── traces/                # Trace files for debugging
└── tests/                     # Test definitions and features
    ├── features/              # Gherkin feature files
    │   ├── login.feature
    │   ├── unit_creation.feature
    │   └── upload_documents.feature
    ├── files/                 # Test files (e.g., PDFs, images)
    │   ├── Invoice.pdf
    │   └── invoice1.png
    ├── step_definitions/      # Step definition files (TypeScript)
    │   ├── login.steps.ts
    │   ├── unit-creation.steps.ts
    │   └── upload-documents.steps.ts
    └── support/               # Cucumber support files
        ├── custom-world.ts    # Custom World for context sharing
        └── hooks/             # Cucumber hooks
            ├── browser.hooks.ts
            ├── cleanup.hooks.ts
            └── global-setup.hooks.ts
```

## Setup Instructions

1. **Install Dependencies**
   ```zsh
   npm install
   ```

2. **Configure Environment**
   - Update `storageState.json` for authentication if needed.
   - Adjust `tsconfig.json` for TypeScript settings.
   - Set up any required environment variables.

## Running Tests

- **Run All Tests:**
  Runs all feature files and step definitions using the configuration in `cucumber-config.js`.
  ```zsh
  npm test
  ```
- **Run Specific Feature:**
  Execute a single feature file for targeted testing. Replace the path with any feature file you want to run.
  ```zsh
  npx cucumber-js tests/features/login.feature
  ```
- **View Reports:**
  - After test execution, open `reports/cucumber-report.html` for a detailed, interactive report. The `cucumber-report.json` contains raw results for integration or analysis.
- **Debugging:**
  - Playwright traces are saved in `test-results/traces/` for failed tests. Use Playwright's trace viewer to inspect test steps and browser state.

## Folder Details

- **libraries/**: Contains reusable action modules:
  - `ApiActions.ts`: Functions for API requests and validations.
  - `DBActions.ts`: Utilities for database setup, teardown, and queries.
  - `helpers.ts`: Shared helper functions used across tests and steps.
  - `WebActions.ts`: Abstractions for web UI interactions (clicks, inputs, navigation).
- **locators/**: Centralized selectors for each page, making maintenance easier when UI changes:
  - `dashboard_page_locators.ts`, `login_page_locators.ts`, etc.: Export locator objects for use in page classes and steps.
- **pages/**: Implements the Page Object Model (POM):
  - Each file represents a page or workflow, encapsulating UI actions and assertions.
  - Example: `LoginPage.ts` handles login form actions; `DashboardPage.ts` manages dashboard interactions.
- **test_data/**: Test data and constants:
  - `constants.ts`: Global constants (e.g., URLs, timeouts).
  - `invoices.ts`, `users.ts`, etc.: Structured test data for scenarios.
  - `translations.ts`: Localization strings for multi-language tests.
- **tests/features/**: Gherkin feature files:
  - Each `.feature` file describes scenarios in plain English, following BDD principles.
  - Example: `login.feature` covers login flows; `unit_creation.feature` covers unit creation.
- **tests/step_definitions/**: TypeScript step definitions:
  - Maps Gherkin steps to executable code.
  - Example: `login.steps.ts` implements steps for login scenarios.
- **tests/support/**: Cucumber support files:
  - `custom-world.ts`: Extends Cucumber's World object for sharing context between steps.
  - `hooks/`: Lifecycle hooks for setup/teardown:
    - `browser.hooks.ts`: Launches browser before tests, closes after.
    - `cleanup.hooks.ts`: Cleans up test data or state.
    - `global-setup.hooks.ts`: Runs global setup tasks before all tests.
- **reports/**: Test execution reports:
  - `cucumber-report.html`: Visual report for test results.
  - `cucumber-report.json`: Raw report data for integrations.
- **test-results/**: Playwright test results and traces:
  - `traces/`: Stores trace files for debugging failed tests.

## Contributing

1. Fork the repository and create a feature branch.
2. Add or update tests, step definitions, or page objects as needed.
   - Follow the Page Object Model and keep locators in their respective files.
   - Use helpers and actions from `libraries/` to avoid code duplication.
3. Ensure all tests pass and reports are generated.
   - Run `npm test` and review `cucumber-report.html`.
   - Check traces for failures in `test-results/traces/`.
4. Submit a pull request with a clear description and reference related issues or features.

## Useful Commands

- **Lint code:**
  Checks code style and formatting.
  ```zsh
  npm run lint
  ```
- **Run tests with Playwright traces:**
  Enables trace collection for debugging.
  ```zsh
  npx playwright test --trace on
  ```
- **View Playwright trace:**
  Open a trace file in the Playwright trace viewer:
  ```zsh
  npx playwright show-trace test-results/traces/<trace-file>.zip
  ```

## References
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Cucumber Documentation](https://cucumber.io/docs)

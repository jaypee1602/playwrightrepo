# 🔄 Migration Guide: Playwright to Cucumber BDD

This guide explains how the original Playwright tests were converted to Cucumber BDD format and the improvements made to the framework.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Architecture Changes](#architecture-changes)
- [Test Conversion Examples](#test-conversion-examples)
- [Key Improvements](#key-improvements)
- [Breaking Changes](#breaking-changes)
- [Migration Checklist](#migration-checklist)

---

## Overview

### What Changed?

The framework was refactored from **pure Playwright tests** to a **Cucumber BDD framework** with the following architectural improvements:

| Aspect | Before | After |
|--------|--------|-------|
| **Test Format** | Playwright TypeScript tests | Cucumber Gherkin scenarios |
| **Organization** | Single test files | 4-layer architecture (Features → Steps → Pages → Libraries) |
| **Locators** | Inline selectors | Centralized locator files (CSS only) |
| **Test Data** | Hardcoded values | Centralized in `test_data/` folder |
| **Timeouts** | Hardcoded numbers | `CONSTANTS.TIMEOUTS.*` |
| **Reusability** | Duplicated code | WebActions & helpers libraries |
| **API/DB** | Mixed operations | Separated (ApiActions vs DBActions) |

---

## Architecture Changes

### Before: Flat Structure
```
tests/
├── e2e/
│   ├── login.spec.ts
│   ├── unit-creation.spec.ts
│   └── upload-documents.spec.ts
└── utils/
    └── GlobalSetup.ts
```

### After: 4-Layer Architecture
```
playwright/
├── libraries/              # Reusable actions
│   ├── WebActions.ts      # Web interactions
│   ├── ApiActions.ts      # API operations
│   ├── DBActions.ts       # Database operations
│   └── helpers.ts         # Utility functions
├── locators/              # Centralized selectors
├── pages/                 # Page Object Model
├── test_data/             # Test data & constants
└── tests/
    ├── features/          # Gherkin scenarios
    ├── step_definitions/  # Step implementations
    └── support/
        ├── custom-world.ts
        └── hooks/         # Test lifecycle
```

---

## Test Conversion Examples

### Example 1: Login Test

#### Before (Playwright)
```typescript
test('should successfully login with valid credentials', async ({ page }) => {
  await page.goto(process.env.AUTH_URL!);
  
  await page.getByRole('textbox', { name: t.username })
    .fill(process.env.VALID_USERNAME!);
  
  await page.locator('#password').fill(process.env.VALID_PASSWORD!);
  
  await page.getByRole('button', { name: t.signIn }).click();
  
  await page.getByRole('combobox', { name: t.workspace })
    .locator('span')
    .click();
  
  await page.getByText(t.testWorkspace).click();
  
  await page.getByRole('button', { name: t.saveSelection }).click();
  await page.getByRole('button', { name: t.cancel }).click();
  
  await expect(page.locator('do-dashboard .dashboard-header h1')).toBeVisible();
});
```

#### After (Cucumber)

**Feature File** (`tests/features/login.feature`):
```gherkin
@smoke @login
Scenario: Successful login with valid credentials
  Given I am on the login page
  When I login with valid credentials
  Then I should see the dashboard
```

**Step Definition** (`tests/step_definitions/login.steps.ts`):
```typescript
When('I login with valid credentials', async function () {
    await this.loginPage.login(USERS.valid.email, USERS.valid.password);
    await this.loginPage.selectWorkspace(WORKSPACE_DATA.default.name);
    await this.loginPage.dismissModalIfVisible();
});

Then('I should see the dashboard', async function () {
    await this.dashboardPage.waitForLoad();
});
```

**Page Object** (`pages/LoginPage.ts`):
```typescript
async login(email: string, password: string) {
    await this.page.getByRole('textbox', { name: /username|email/i }).fill(email);
    await this.page.locator(LOGIN_LOCATORS.password).fill(password);
    await this.webActions.clickButton(this.page, t.signIn);
}

async selectWorkspace(workspaceName: string) {
    await this.page.getByRole('combobox', { name: /workspace/i })
        .locator('span').click();
    await this.page.getByText(workspaceName, { exact: true }).click();
    await this.webActions.clickButton(this.page, t.saveSelection);
}
```

**Benefits:**
- ✅ Business-readable Gherkin
- ✅ Reusable steps across features
- ✅ Centralized locators
- ✅ WebActions for common operations
- ✅ Test data in separate files

---

### Example 2: Document Upload Test

#### Before (Playwright)
```typescript
test('TC-005: Upload incoming invoice', async ({ page, browserName }) => {
  const bearerToken = await captureBearerToken(page, 5000);
  
  await page.getByRole('button', { name: t.uploadDocuments }).click();
  
  await page.locator('#file-upload').setInputFiles('./tests/files/Invoice.pdf');
  
  await page.getByRole('button', { name: /incoming.*invoice/i }).click();
  
  await page.locator('input[placeholder*="Lieferant"]')
    .fill('Test Supplier ' + Date.now());
  
  await page.getByRole('button', { name: t.save }).click();
  
  // ... more hardcoded steps
});
```

#### After (Cucumber)

**Feature File**:
```gherkin
@smoke @upload
Scenario: TC-005 Upload incoming invoice with payment release
  Given I capture the bearer token
  When I click the "Upload Documents" button
  And I upload the file "Invoice.pdf"
  And I select the document type "Incoming Invoice"
  And I fill in the supplier field with a unique value
  And I fill in the invoice date with today's date
  And I fill in the invoice amount with "1234.56"
  And I click the "Save" button
  Then I should see the confirmation message
```

**Step Definitions**:
```typescript
When('I click the {string} button', async function (buttonText: string) {
    await this.webActions.clickButton(this.page, buttonText);
});

When('I upload the file {string}', async function (filename: string) {
    const filePath = `./tests/files/${filename}`;
    await this.webActions.uploadFile(
        this.page, 
        UPLOAD_DOCUMENTS_LOCATORS.fileInput, 
        filePath
    );
});

When('I fill in the supplier field with a unique value', async function () {
    const uniqueSupplier = `Test Supplier ${generateUniqueId()}`;
    await this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.supplierField)
        .fill(uniqueSupplier);
});
```

**Benefits:**
- ✅ Readable test scenarios
- ✅ Reusable `clickButton` step
- ✅ WebActions.uploadFile() abstraction
- ✅ Helper function `generateUniqueId()`
- ✅ Centralized locators
- ✅ No hardcoded file paths

---

## Key Improvements

### 1. Constants Management

#### Before
```typescript
await page.waitForTimeout(5000);
await element.waitFor({ timeout: 10000 });
await page.waitForLoadState('load', { timeout: 30000 });
```

#### After
```typescript
await page.waitForTimeout(CONSTANTS.TIMEOUTS.MEDIUM);
await element.waitFor({ timeout: CONSTANTS.TIMEOUTS.LONG });
await page.waitForLoadState('load', { timeout: CONSTANTS.TIMEOUTS.EXTRA_LONG });
```

**Single source of truth** in `test_data/constants.ts`:
```typescript
export const CONSTANTS = {
    TIMEOUTS: {
        SHORT: 5000,
        MEDIUM: 10000,
        LONG: 30000,
        EXTRA_LONG: 60000
    }
};
```

---

### 2. Locators Simplification

#### Before (Nested objects with css/xpath)
```typescript
export const LOGIN_LOCATORS = {
    username: {
        css: 'input[name="username"]',
        xpath: '//input[@name="username"]'
    },
    password: {
        css: '#password',
        xpath: '//input[@id="password"]'
    }
};

// Usage
await page.locator(LOGIN_LOCATORS.username.css).fill(email);
```

#### After (Direct CSS strings)
```typescript
export const LOGIN_LOCATORS = {
    username: 'input[name="username"]',
    password: '#password'
};

// Usage
await page.locator(LOGIN_LOCATORS.username).fill(email);
```

**Benefits:**
- Cleaner code
- No `.css` property access needed
- Easier to read and maintain
- CSS performs better than XPath

---

### 3. API vs Database Separation

#### Before (Mixed in DBActions.ts)
```typescript
export class DBActions {
    async get(url: string) { /* API call */ }
    async post(url: string, data: any) { /* API call */ }
    async executeQuery(sql: string) { /* DB query */ }
}
```

#### After (Separated concerns)

**ApiActions.ts** - HTTP/API operations:
```typescript
export class ApiActions {
    async get(url: string) { /* API call */ }
    async post(url: string, data: any) { /* API call */ }
    setBearerToken(token: string) { /* Token mgmt */ }
}
```

**DBActions.ts** - Database only:
```typescript
export class DBActions {
    async executeQuery(sql: string) { /* DB query */ }
    async verifyRecordExists(table: string, id: string) { /* DB check */ }
}
```

---

### 4. Helper Functions Library

#### Before (Duplicated code)
```typescript
// Scattered across multiple test files
const today = new Date().toISOString().split('T')[0];
const uniqueId = Math.random().toString(36).substring(2, 9).toUpperCase();
const formattedCurrency = `${amount.toFixed(2).replace('.', ',')} €`;
```

#### After (Centralized in helpers.ts)
```typescript
import { todayAsString, generateUniqueId, formatCurrencyDE } from '../libraries/helpers';

const today = todayAsString();                    // "2026-02-05"
const uniqueId = generateUniqueId();              // "ABC123XYZ"
const formattedCurrency = formatCurrencyDE(1234.56); // "1.234,56 €"
```

**15+ helper functions available:**
- Date manipulation (todayAsString, getDateOffset, formatDateToDDMMYYYY)
- Random generation (generateUniqueId, generateRandomString, generateRandomEmail)
- Currency formatting (formatCurrencyDE, parseCurrencyDE)
- Retry logic (retry with configurable attempts)
- Utilities (sleep, sanitizeForFileName)

---

### 5. WebActions Library

#### Before (Repeated in every test)
```typescript
await page.getByRole('button', { name: 'Submit' }).click();
await page.locator('#file-input').setInputFiles('./file.pdf');
await page.waitForLoadState('networkidle');
```

#### After (Reusable methods)
```typescript
await webActions.clickButton(page, 'Submit');
await webActions.uploadFile(page, '#file-input', './file.pdf');
await webActions.waitForLoadState(page, 'networkidle');
```

**30+ methods in WebActions.ts:**
- clickButton, clickByDataCy
- fillTextbox, fillTextboxByPlaceholder
- uploadFile, uploadMultipleFiles
- captureBearerToken
- isTextVisible, isElementVisible
- dismissModalIfVisible
- waitForLoadState, waitForResponse
- And many more...

---

## Breaking Changes

### 1. Test Execution

#### Before
```bash
npx playwright test
npx playwright test --headed
npx playwright test login.spec.ts
```

#### After
```bash
npm test
npm run test:headed
npm run test:login
```

---

### 2. Environment Variables

#### Added Variables
```env
# New in Cucumber version
SKIP_GLOBAL_SETUP=false    # Control global auth
HEADLESS=true              # Control browser visibility
```

---

### 3. Test Data Location

#### Before
```
tests/
└── utils/
    ├── users.ts
    ├── constants.ts
    └── test-data.ts
```

#### After
```
test_data/            # Renamed from test_variables
├── constants.ts
├── users.ts
├── workspace_data.ts
├── invoices.ts
├── translations.ts
└── index.ts          # Central export
```

---

### 4. File Organization

#### Removed/Renamed
- ❌ `tests/utils/GlobalSetup.ts` → ✅ `tests/support/hooks/global-setup.hooks.ts`
- ❌ `tests/e2e/*.spec.ts` → ✅ `tests/features/*.feature`
- ❌ Test files with `.spec.ts` → ✅ `.feature` + `.steps.ts`

#### Unused Files (Safe to Delete)
- `test_data/environment.ts` - Not used
- `test_data/bank_data.ts` - Not used
- `test_data/units.ts` - Not used

---

## Migration Checklist

### For New Tests

When migrating a Playwright test to Cucumber:

- [ ] Create `.feature` file with Gherkin scenarios
- [ ] Create `.steps.ts` file with step definitions
- [ ] Extract page interactions to Page Object
- [ ] Move locators to locator files (CSS only)
- [ ] Move test data to `test_data/` folder
- [ ] Replace hardcoded timeouts with `CONSTANTS.TIMEOUTS.*`
- [ ] Use WebActions for common operations
- [ ] Use helper functions for dates, random data, etc.
- [ ] Add appropriate tags (`@smoke`, `@feature-name`)
- [ ] Test with `npm run test:feature-name`

---

### For Existing Tests

To update existing Cucumber tests:

- [ ] Replace hardcoded timeouts with CONSTANTS
- [ ] Simplify locators (remove `.css`/`.xpath` nesting)
- [ ] Use WebActions instead of direct page interactions
- [ ] Use helper functions instead of inline logic
- [ ] Separate API calls (use ApiActions)
- [ ] Separate DB calls (use DBActions)
- [ ] Verify no compilation errors
- [ ] Run tests to ensure they pass

---

## Authentication Strategy

### Original Approach (Global Setup)

**File:** `tests/utils/GlobalSetup.ts`

```typescript
// Login once, save session to storageState.json
// Reuse session across all tests
```

**Pros:**
- ✅ Faster test execution (login once)
- ✅ Less resource usage

**Cons:**
- ❌ Shared state between tests
- ❌ Can cause flaky tests
- ❌ Harder to debug auth issues

---

### Current Approach (Background Steps)

**File:** Feature Background in `.feature` files

```gherkin
Background:
  Given I am on the login page
  When I login with valid credentials
  Then I should see the dashboard
```

**Pros:**
- ✅ Better test isolation
- ✅ Each test has fresh state
- ✅ Follows BDD best practices
- ✅ Easier to debug
- ✅ More reliable

**Cons:**
- ❌ Slightly slower (login per scenario)

---

### Hybrid Approach (Optional)

You can enable global setup:

```bash
# In .env file
SKIP_GLOBAL_SETUP=false
```

This combines both approaches:
1. Global setup creates `storageState.json`
2. Background still runs but reuses session
3. Best of both worlds

---

## Summary

### What You Gained

✅ **Readability** - Gherkin scenarios are business-readable  
✅ **Maintainability** - Changes in one place affect all tests  
✅ **Reusability** - WebActions, helpers, Page Objects  
✅ **Organization** - Clear 4-layer architecture  
✅ **Standards** - CONSTANTS, centralized test data  
✅ **Separation** - API vs DB operations  
✅ **Type Safety** - Full TypeScript support  
✅ **Flexibility** - Tag-based execution  
✅ **Reports** - Beautiful HTML reports with screenshots  

### What Changed

🔄 **Test Format** - `.spec.ts` → `.feature` + `.steps.ts`  
🔄 **Locators** - Inline → Centralized CSS files  
🔄 **Test Data** - Hardcoded → `test_data/` folder  
🔄 **Timeouts** - Numbers → `CONSTANTS.TIMEOUTS.*`  
🔄 **Actions** - Repeated code → WebActions library  
🔄 **Utilities** - Scattered → helpers.ts  
🔄 **API/DB** - Mixed → Separated concerns  

---

## Need Help?

- **Main Documentation:** See `README.md`
- **Test Examples:** Check `tests/features/` folder
- **WebActions Reference:** See `libraries/WebActions.ts`
- **Helper Functions:** See `libraries/helpers.ts`
- **Constants:** See `test_data/constants.ts`

---

**Migration Complete! 🎉**

Your framework is now using modern BDD practices with Cucumber and Playwright!

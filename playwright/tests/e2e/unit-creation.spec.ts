import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UnitCreationWizard } from '../pages/UnitCreationWizard';
import { USERS } from '../utils/testData';

test.describe('Unit Creation Wizard', () => {

  test.beforeEach(async ({ page }) => {
    // Always start fresh from the login page
    await page.goto('/');

    const login = new LoginPage(page);
    const dashboard = new DashboardPage(page);

    await login.goto();
    await login.login(USERS.valid.username, USERS.valid.password);

    await dashboard.selectWorkspace('Test & Development');

    // Open Unit Creation Wizard
    await dashboard.openUnitCreation();
  });

  test('TC-001 — Full wizard (Company) with bank import', async ({ page }) => {
    await page.pause(); // stops immediately in Playwright Inspector

    const wizard = new UnitCreationWizard(page);
    await wizard.startWizard();
    await wizard.selectUnitType('company');
    await wizard.fillUnitDetails({ companyName: 'QA GmbH' }, 'company');
    await wizard.skipBankWarningIfShown();
    await wizard.startBankImport();
    await wizard.completeFinApiFlow('demo', 'demo');
    await wizard.selectImportedBankAccount('Main-TestAccount');
    await wizard.addUnitUser({
      firstName: 'Max',
      lastName: 'Tester',
      email: 'testuser@do24.eu'
    });
    await wizard.assignBankToUser('Main-TestAccount');
    await wizard.finish();

    await expect(page.getByText('QA GmbH')).toBeVisible();
  });

  test('TC-002 — Wizard without bank import (Company)', async ({ page }) => {
    const wizard = new UnitCreationWizard(page);

    await wizard.selectUnitType('company');
    await wizard.fillUnitDetails({ companyName: 'Company No Bank' }, 'company');

    await wizard.clickNext();
    await wizard.clickNext();

    await wizard.addUnitUser({
      firstName: 'Max',
      lastName: 'Tester',
      email: 'testuser@do24.eu'
    });

    await wizard.assignBankToUser('Main-TestAccount');
    await wizard.finish();

    await expect(page.getByText('Company No Bank')).toBeVisible();
  });

});

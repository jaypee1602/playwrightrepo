import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UnitCreationWizard } from '../pages/UnitCreationWizard';
import { USERS } from '../utils/testData';
import { t } from '../utils/translations';
import { loginAndOpenWizard } from '../utils/helpers';


test.describe('Unit Creation Wizard', () => {

test('TC-001 — Full wizard (Company) with bank import', async ({ page }) => {
  // Navigate to the app and log in
  // const login = new LoginPage(page);
  // await login.goto();
  // await login.login(USERS.valid.username, USERS.valid.password);

  // Open the wizard
  // const wizard = new UnitCreationWizard(page);
  // await wizard.startWizard();

  const { wizard } = await loginAndOpenWizard(page);

  // Now perform all the wizard steps
  await wizard.selectUnitType('company');
  await wizard.fillUnitDetails({ companyName: 'QA GmbH' }, 'company');
  await wizard.skipBankWarningIfShown();

  // 🔐 Capture bearer token
  let bearerToken: string | undefined;

  page.on('request', request => {
    const auth = request.headers()['authorization'];
    if (auth?.startsWith('Bearer ')) {
      bearerToken = auth;
    }
  });

  // Trigger UI request that contains the token
  await wizard.startBankImport();

  // Ensure token was captured
  await expect.poll(() => bearerToken).toBeTruthy();

  // 🚀 Use token for manual API request
  const response = await page.request.post('/api/bank/import', {
    headers: {
      Authorization: bearerToken!,
    },
    data: {
      provider: 'finapi',
      mode: 'demo',
    },
  });

  // expect(response.ok()).toBeTruthy();
  // console.log('Bank import request payload:', bearerToken);
  await wizard.clickByDataCy('button_wizard-continue-later');

  // await wizard.completeFinApiFlow('demo', 'demo');
  // await wizard.selectImportedBankAccount('Main-TestAccount');
  // await wizard.addUnitUser({
  //   firstName: 'Max',
  //   lastName: 'Tester',
  //   email: 'testuser@do24.eu'
  // });
  // await wizard.assignBankToUser('Main-TestAccount');

  // await wizard.finish();

  // Assert final result
  await expect(page.getByText('QA GmbH')).toBeVisible();
});



  // test('TC-002 — Wizard without bank import (Company)', async ({ page }) => {
  //   // const login = new LoginPage(page);
  //   // await login.goto();
  //   // const wizard = new UnitCreationWizard(page);
  //   // await wizard.startWizard();

  //   const { wizard } = await loginAndOpenWizard(page);
  //   await wizard.selectUnitType('company');
  //   await wizard.fillUnitDetails({ companyName: 'Company No Bank' }, 'company');

  //   await wizard.clickNext();
  //   await wizard.clickNext();

  //   await wizard.addUnitUser({
  //     firstName: 'Max',
  //     lastName: 'Tester',
  //     email: 'testuser@do24.eu'
  //   });

  //   await wizard.assignBankToUser('Main-TestAccount');
  //   await wizard.finish();

  //   await expect(page.getByText('Company No Bank')).toBeVisible();
  // });

    test('TC-003 — Create person Company', async ({ page }) => {
    const { wizard } = await loginAndOpenWizard(page);

    await wizard.selectUnitType('person');
    await wizard.fillUnitDetails({ firstName: 'Test', lastName: 'User', birthDate: '01.01.1990' }, 'person');

    await wizard.clickNext();

    // await wizard.addUnitUser({
    //   firstName: 'Max',
    //   lastName: 'Tester',
    //   email: 'testuser@do24.eu'
    // });

    // await wizard.assignBankToUser('Main-TestAccount');
    await wizard.finish();

    await expect(page.getByText('Company No Bank')).toBeVisible();
  });

  test('TC-004 — Create property', async ({ page }) => {
  const { wizard } = await loginAndOpenWizard(page);

  // Property / Immobilie button (icon button, text-based fallback)
  await page.getByRole('button', { name: t.propertyUnit }).click();

  // ------------------ PROPERTY DETAILS ------------------
  await page.getByRole('textbox').fill('Test property');
  await page.getByRole('button', { name: t.continue, exact: true }).click();
  await page.getByRole('button', { name: t.finishLater }).click();

  // ------------------ ASSERT ------------------
  await expect(page.getByText('Test property')).toBeVisible();
});

});

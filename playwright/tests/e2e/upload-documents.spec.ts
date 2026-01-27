import { test, expect } from '@playwright/test';
import { t } from '../utils/translations';
import { loginOnly, loginAndOpenWizard, todayAsString, fillDateByLabel } from '../utils/helpers';
import path from 'path';


test('TC-005 — Upload incoming invoice', async ({ page }) => {

  // LOGIN ONLY
  await loginOnly(page);  // safe one-liner
  
  // Continue test AFTER login
  await page.getByRole('button', { name: t.uploadButton }).click();

  // ------------------ UPLOAD INVOICE ------------------
  const filePath = path.resolve(__dirname, '../../tests/files/invoice1.png');

  await page.locator('input[type="file"]').setInputFiles(filePath);

  // ------------------ SELECT UNIT & CATEGORY ------------------
  await page.getByLabel(t.selectUnit).click();
  await page.getByRole('option', { name: t.companyUnit }).click();

  await page.getByRole('button', { name: t.uploadButton }).click();

  await page.getByText(t.selectCategory).click();
  const option = page.locator('mat-option').getByText(t.incomingInvoice, { exact: true });
  await option.waitFor({ state: 'visible' }), await option.click();

  await page.getByRole('button', { name: t.continue }).click();

  // ------------------ COMPANY DETAILS ------------------
  await page.getByText(t.selectExistingCompany).click();

  const partnerOption = page
    .locator('.mat-mdc-select-panel mat-option')
    .filter({ hasText: t.partner1 });

  const optionCount = await partnerOption.count();

  if (optionCount > 0) {
    // Partner exists — select it safely
    await partnerOption.first().waitFor({ state: 'visible' });
    await partnerOption.first().click({ trial: true });
    await partnerOption.first().click();
  } else {
    // Partner does NOT exist — close dropdown & fill manually
    await page.locator('.cdk-overlay-backdrop').click();
    await page.getByRole('textbox', { name: t.companyName }).fill(t.partner1);
  }

  await page.getByRole('button', { name: t.continue }).click();
  
  // ------------------ INVOICE METADATA ------------------
  await page.getByRole('textbox', { name: t.invoiceNumber }).fill('001');

  await fillDateByLabel(page, t.dueDate, todayAsString());

  const today = todayAsString();
  const currentYear = today.split('.').pop();
  await page.getByText(t.vatYear).click();
  await page.getByRole('option', { name: currentYear }).click();

  await page.getByText(t.vatMonth).click();
  const firstMonthOption = page.locator('.mat-mdc-select-panel mat-option').first();
  await firstMonthOption.click();

  await page.getByRole('button', { name: t.saveSelection }).first().click(); 

  // ------------------ ENTRIES ------------------
  await page.getByText(t.vat).click();
  await page.getByText('19%', { exact: true }).click();
  await page.getByText(t.account).click();
  await page.getByText(t.favorites).click();
  await page.getByText('A: Andere Anl. Betriebs/Gesch').click();

  await page.getByRole('textbox', { name: t.grossAmount }).fill('500');

  await page
    .locator('do-details-registration-form')
    .getByRole('button', { name: t.save })
    .click();

  // ------------------ FINALIZE ------------------
  const doneButton = page.getByRole('button', { name: t.completed });

  if (await doneButton.isVisible().catch(() => false)) {
    await doneButton.click();
  }
  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.releasePayment }).click();

  await expect(
    page.getByText(/zahlung freigegeben|erfolgreich/i)
  ).toBeVisible();
});


test('TC-006 — Upload incoming invoice with reverse charge', async ({ page }) => {

 // LOGIN ONLY
  const { login } = await loginOnly(page);
  
  // Continue test AFTER login
  await page.getByRole('button', { name: t.uploadButton }).click();

  // ------------------ UPLOAD INVOICE ------------------
  const filePath = path.resolve(__dirname, '../../tests/files/invoice1.png');

  await page.locator('input[type="file"]').setInputFiles(filePath);

  // ------------------ SELECT UNIT & CATEGORY ------------------
  await page.getByLabel(t.selectUnit).click();
  await page.getByRole('option', { name: t.companyUnit }).click();

  await page.getByRole('button', { name: t.uploadButton }).click();

  await page.getByText(t.selectCategory).click();
  const option = page.locator('mat-option').getByText(t.incomingInvoice, { exact: true });
  await option.waitFor({ state: 'visible' }), await option.click();

  await page.getByRole('button', { name: t.continue }).click();

  // ------------------ COMPANY DETAILS ------------------
  await page.getByText(t.selectExistingCompany).click();

  const partnerOption = page
    .locator('.mat-mdc-select-panel mat-option')
    .filter({ hasText: t.partner1 });

  const optionCount = await partnerOption.count();

  if (optionCount > 0) {
    // Partner exists — select it safely
    await partnerOption.first().waitFor({ state: 'visible' });
    await partnerOption.first().click({ trial: true });
    await partnerOption.first().click();
  } else {
    // Partner does NOT exist — close dropdown & fill manually
    await page.locator('.cdk-overlay-backdrop').click();
    await page.getByRole('textbox', { name: t.companyName }).fill(t.partner1);
  }

  await page.getByRole('button', { name: t.continue }).click();
  
  // ------------------ INVOICE METADATA ------------------
  await page.getByRole('textbox', { name: t.invoiceNumber }).fill('002');

  await fillDateByLabel(page, t.dueDate, todayAsString());

  const today = todayAsString();
  const currentYear = today.split('.').pop();
  await page.getByText(t.vatYear).click();
  await page.getByRole('option', { name: currentYear }).click();

  await page.getByText(t.vatMonth).click();
  const firstMonthOption = page.locator('.mat-mdc-select-panel mat-option').first();
  await firstMonthOption.click();

  await page.getByRole('button', { name: t.saveSelection }).first().click(); 

  // ------------------ ENTRIES ------------------
  await page.getByText(t.vat).click();
  await page.getByText('19%', { exact: true }).click();
  await page.getByText(t.account).click();
  await page.getByText(t.favorites).click();
  await page.getByText('A: Andere Anl. Betriebs/Gesch').click();

  await page.getByRole('textbox', { name: t.grossAmount }).fill('300');

  await page
    .locator('do-details-registration-form')
    .getByRole('button', { name: t.save })
    .click();

  // ------------------ FINALIZE ------------------
  const doneButton = page.getByRole('button', { name: t.completed });

  if (await doneButton.isVisible().catch(() => false)) {
    await doneButton.click();
  }
  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.releasePayment }).click();

});


test('TC-007 — Upload outgoing invoice', async ({ page }) => {

  // LOGIN ONLY
  const { login } = await loginOnly(page);
  
  // Continue test AFTER login
  await page.getByRole('button', { name: t.uploadButton }).click();

  // ------------------ UPLOAD INVOICE ------------------
  const filePath = path.resolve(__dirname, '../../tests/files/invoice1.png');

  await page.locator('input[type="file"]').setInputFiles(filePath);

  // ------------------ SELECT UNIT & CATEGORY ------------------
  await page.getByLabel(t.selectUnit).click();
  await page.getByRole('option', { name: t.companyUnit }).click();

  await page.getByRole('button', { name: t.uploadButton }).click();

  await page.getByText(t.selectCategory).click();
  const option = page.locator('mat-option').getByText(t.outgoingInvoice, { exact: true });
  await option.waitFor({ state: 'visible' }), await option.click();

  await page.getByRole('button', { name: t.continue }).click();

  // ------------------ COMPANY DETAILS ------------------
  await page.getByText(t.selectExistingCompany).click();

  const partnerOption = page
    .locator('.mat-mdc-select-panel mat-option')
    .filter({ hasText: t.partner3 });

  const optionCount = await partnerOption.count();

  if (optionCount > 0) {
    await partnerOption.first().waitFor({ state: 'visible' });
    await partnerOption.first().click({ trial: true });
    await partnerOption.first().click();
  } else {
    await page.locator('.cdk-overlay-backdrop').click();
    await page.getByRole('textbox', { name: t.companyName }).fill(t.partner3);
  }

  await page.getByRole('button', { name: t.continue }).click();
  
  // ------------------ INVOICE METADATA ------------------
  await page.getByRole('textbox', { name: t.invoiceNumber }).fill('003');

  await fillDateByLabel(page, t.dueDate, todayAsString());

  const today = todayAsString();
  const currentYear = today.split('.').pop();
  await page.getByText(t.vatYear).click();
  await page.getByRole('option', { name: currentYear }).click();

  await page.getByText(t.vatMonth).click();
  const firstMonthOption = page.locator('.mat-mdc-select-panel mat-option').first();
  await firstMonthOption.click();

  await page.getByRole('button', { name: t.saveSelection }).first().click(); 

  // ------------------ ENTRIES ------------------
  await page.getByText(t.vat).click();
  await page.getByText('19%', { exact: true }).click();
  await page.getByText(t.account).click();
  await page.getByText(t.favorites).click();
  await page.getByText('A: Andere Anl. Betriebs/Gesch').click();

  await page.getByRole('textbox', { name: t.grossAmount }).fill('100');

  await page
    .locator('do-details-registration-form')
    .getByRole('button', { name: t.save })
    .click();

  // ------------------ FINALIZE ------------------
  const doneButton = page.getByRole('button', { name: t.completed });

  if (await doneButton.isVisible().catch(() => false)) {
    await doneButton.click();
  }
  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.approveMatching }).click();

});


test('TC-008 — Upload contract wins invoice', async ({ page }) => {

  // LOGIN ONLY
  const { login } = await loginOnly(page);
  
  // Continue test AFTER login
  await page.getByRole('button', { name: t.uploadButton }).click();

  // ------------------ UPLOAD INVOICE ------------------
  const filePath = path.resolve(__dirname, '../../tests/files/invoice1.png');

  await page.locator('input[type="file"]').setInputFiles(filePath);

  // ------------------ SELECT UNIT & CATEGORY ------------------
  await page.getByLabel(t.selectUnit).click();
  await page.getByRole('option', { name: t.companyUnit }).click();

  await page.getByRole('button', { name: t.uploadButton }).click();

  await page.getByText(t.selectCategory).click();
  const option = page.locator('mat-option').getByText(t.contractWinsInvoice, { exact: true });
  await option.waitFor({ state: 'visible' }), await option.click();

  await page.getByRole('button', { name: t.continue }).click();

  // ------------------ COMPANY DETAILS ------------------
  await page.getByText(t.selectExistingCompany).click();

  const partnerOption = page
    .locator('.mat-mdc-select-panel mat-option')
    .filter({ hasText: t.partner1 });

  const optionCount = await partnerOption.count();

  if (optionCount > 0) {
    // Partner exists — select it safely
    await partnerOption.first().waitFor({ state: 'visible' });
    await partnerOption.first().click({ trial: true });
    await partnerOption.first().click();
  } else {
    // Partner does NOT exist — close dropdown & fill manually
    await page.locator('.cdk-overlay-backdrop').click();
    await page.getByRole('textbox', { name: t.companyName }).fill(t.partner4);
  }

  await page.getByRole('button', { name: t.continue }).click();
  
  // ------------------ INVOICE METADATA ------------------
  await page.getByRole('textbox', { name: t.invoiceNumber }).fill('006');

  await fillDateByLabel(page, t.dueDate, todayAsString());

  const today = todayAsString();
  const currentYear = today.split('.').pop();
  await page.getByText(t.vatYear).click();
  await page.getByRole('option', { name: currentYear }).click();

  await page.getByText(t.vatMonth).click();
  const firstMonthOption = page.locator('.mat-mdc-select-panel mat-option').first();
  await firstMonthOption.click();

  await page.getByRole('button', { name: t.saveSelection }).first().click(); 

  // ------------------ ENTRIES ------------------
  await page.getByText(t.vat).click();
  await page.getByText('19%', { exact: true }).click();
  await page.getByText(t.account).click();
  await page.getByText(t.favorites).click();
  await page.getByText('A: Andere Anl. Betriebs/Gesch').click();

  await page.getByRole('textbox', { name: t.grossAmount }).fill('80');

  await page
    .locator('do-details-registration-form')
    .getByRole('button', { name: t.save })
    .click();

  // ------------------ FINALIZE ------------------
  const doneButton = page.getByRole('button', { name: 'Erledigt' });

  if (await doneButton.isVisible().catch(() => false)) {
    await doneButton.click();
  }

  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.releasePayment }).click();

  await expect(
    page.getByText(t.otherUploadPage)
  ).toBeVisible();
});

test('TC-009 — Upload contract costs invoice', async ({ page }) => {

  // LOGIN ONLY
  const { login } = await loginOnly(page);
  
  // Continue test AFTER login
  await page.getByRole('button', { name: t.uploadButton }).click();

  // ------------------ UPLOAD INVOICE ------------------
  const filePath = path.resolve(__dirname, '../../tests/files/invoice1.png');

  await page.locator('input[type="file"]').setInputFiles(filePath);

  // ------------------ SELECT UNIT & CATEGORY ------------------
  await page.getByLabel(t.selectUnit).click();
  await page.getByRole('option', { name: t.companyUnit }).click();

  await page.getByRole('button', { name: t.uploadButton }).click();

  await page.getByText(t.selectCategory).click();
  const option = page.locator('mat-option').getByText(t.contractCostsInvoice, { exact: true });
  await option.waitFor({ state: 'visible' }), await option.click();

  await page.getByRole('button', { name: t.continue }).click();

  // ------------------ COMPANY DETAILS ------------------
  await page.getByText(t.selectExistingCompany).click();

  const partnerOption = page
    .locator('.mat-mdc-select-panel mat-option')
    .filter({ hasText: t.partner1 });

  const optionCount = await partnerOption.count();

  if (optionCount > 0) {
    // Partner exists — select it safely
    await partnerOption.first().waitFor({ state: 'visible' });
    await partnerOption.first().click({ trial: true });
    await partnerOption.first().click();
  } else {
    // Partner does NOT exist — close dropdown & fill manually
    await page.locator('.cdk-overlay-backdrop').click();
    await page.getByRole('textbox', { name: t.companyName }).fill(t.partner5);
  }

  await page.getByRole('button', { name: t.continue }).click();
  
  // ------------------ INVOICE METADATA ------------------
  await page.getByRole('textbox', { name: t.invoiceNumber }).fill('006');

  await fillDateByLabel(page, t.dueDate, todayAsString());

  const today = todayAsString();
  const currentYear = today.split('.').pop();
  await page.getByText(t.vatYear).click();
  await page.getByRole('option', { name: currentYear }).click();

  await page.getByText(t.vatMonth).click();
  const firstMonthOption = page.locator('.mat-mdc-select-panel mat-option').first();
  await firstMonthOption.click();

  await page.getByRole('button', { name: t.saveSelection }).first().click(); 

  // ------------------ ENTRIES ------------------
  await page.getByText(t.vat).click();
  await page.getByText('19%', { exact: true }).click();
  await page.getByText(t.account).click();
  await page.getByText(t.favorites).click();
  await page.getByText('A: Andere Anl. Betriebs/Gesch').click();

  await page.getByRole('textbox', { name: t.grossAmount }).fill('90');

  await page
    .locator('do-details-registration-form')
    .getByRole('button', { name: t.save })
    .click();

  // ------------------ FINALIZE ------------------
  const doneButton = page.getByRole('button', { name: t.completed });

  if (await doneButton.isVisible().catch(() => false)) {
    await doneButton.click();
  }
  await page.getByRole('button', { name: t.continue }).click();
  await page.getByRole('button', { name: t.releasePayment }).click();

});
import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { UnitCreationWizard } from '../pages/UnitCreationWizard';
import { USERS } from '../utils/testData';

export async function waitForLoad(page: Page) {
  await page.waitForLoadState('networkidle');
}

export async function loginOnly(page: Page) {
  const login = new LoginPage(page);
  await login.login();
  return { login };
}

export async function loginAndOpenWizard(page: Page) {
  const login = new LoginPage(page);
  await login.login();

  const wizard = new UnitCreationWizard(page);
  await wizard.startWizard();
  
  return { login, wizard };
}

export function todayAsString(): string {
  const d = new Date();
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}.${month}.${year}`;
}

export async function fillDateByLabel(page: Page, label: string, value: string) {
  await page
    .locator('mat-form-field')
    .filter({ hasText: label })
    .locator('input')
    .fill(value);

  // trigger blur/validation
  await page.keyboard.press('Tab');
}


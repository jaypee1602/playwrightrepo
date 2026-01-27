import { test, expect } from '@playwright/test';
import { t } from '../utils/translations';

test.describe('Login HappyFlow', () => {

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

  test('should show an error on invalid credentials', async ({ page }) => {
    await page.goto(process.env.BASE_URL);

    await page.getByRole('textbox', { name: t.username })
      .fill('invalid@domain.com');

    await page.getByRole('textbox', { name: t.password })
      .fill('wrongpassword');

    await page.getByRole('button', { name: t.signIn }).click();

    await expect(page.getByText(t.invalidCredentials)).toBeVisible();
  });

});

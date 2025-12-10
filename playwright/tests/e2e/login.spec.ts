import { test, expect } from '@playwright/test';

test.describe('Login HappyFlow', () => {

  test('should successfully login with valid credentials', async ({ page }) => {
    // Navigate to login page
    await page.goto(process.env.AUTH_URL!);

    // Happy flow login
    await page.getByRole('textbox', { name: 'Username or email' })
      .fill(process.env.VALID_USERNAME!);
    await page.locator('#password').fill(process.env.VALID_PASSWORD!);
    await page.getByRole('button', { name: 'Sign In' }).click();
    await page.getByRole('combobox', { name: 'Workspace' })
      .locator('span')
      .click();
    await page.getByText('Test & Development').click();
    await page.getByRole('button', { name: 'Auswahl speichern' }).click();
    await page.getByRole('button', { name: 'Abbrechen' }).click();
    await expect(page.locator('do-dashboard .dashboard-header h1')).toBeVisible();

  });

  test('should show an error on invalid credentials', async ({ page }) => {
    // Navigate to login page
    await page.goto(process.env.BASE_URL);

    // Wrong password and username
    await page.getByRole('textbox', { name: 'Username or email' })
      .fill('invalid@domain.com');
    await page.getByRole('textbox', { name: 'Password' })
      .fill('wrongpassword');
    await page.getByRole('button', { name: 'Sign In' }).click();
    await expect(page.getByText('Invalid username or password')).toBeVisible();
  });

});

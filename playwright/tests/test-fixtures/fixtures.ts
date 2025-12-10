import { test as base, expect, Page } from '@playwright/test';

async function performLogin(page: Page) {
  await page.goto(process.env.AUTH_URL!);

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
}

export const test = base.extend<{
  app: Page
}>({
  app: async ({ page }, use) => {
    await performLogin(page);
    await use(page);
  },
});

export { expect };

import { Page } from '@playwright/test';

export async function waitForLoad(page: Page) {
  await page.waitForLoadState('networkidle');
}

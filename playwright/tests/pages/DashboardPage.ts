import { Page } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }


async selectWorkspace(name: string) {
    const workspaceCombo = this.page.getByRole('combobox', { name: 'Workspace' });
    await workspaceCombo.locator('span').click();
    await this.page.getByText(name).click();
    await this.page.getByRole('button', { name: 'Auswahl speichern' }).click();
  }

async dismissCancelAndAssertDashboard() {
  const cancelBtn = this.page.getByRole('button', { name: 'Abbrechen' });

  if (await cancelBtn.isVisible().catch(() => false)) {
    await cancelBtn.click();
    await this.page.waitForTimeout(300);
    await cancelBtn.waitFor({ state: 'detached' }).catch(() => {});
  }

  const dashboardHeading = this.page.locator('do-dashboard h1');

  await dashboardHeading.waitFor({
    state: 'visible',
    timeout: 30000
  });
}

async openUnitCreation() {
    const jetztLoslegenBtn = this.page.getByRole('button', { name: 'Jetzt loslegen' });

    if (await jetztLoslegenBtn.isVisible().catch(() => false)) {
      await jetztLoslegenBtn.click();
      return;
    }

    await this.page.getByRole('banner').getByText('T', { exact: true }).click();
    await this.page.getByRole('link', { name: 'Struktur anlegen' }).click();
    await jetztLoslegenBtn.click();
  }

  async chooseCompanyUnit() {
    await this.page.getByRole('button', { name: 'Unternehmen' }).click();
  }
}

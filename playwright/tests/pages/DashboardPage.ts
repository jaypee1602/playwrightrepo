import { Page, expect } from '@playwright/test';
import { t } from '../utils/translations';

export class DashboardPage {
  constructor(public page: Page) {}

  // --- Select workspace (required)
  async selectWorkspace(workspaceName: string) {
    const workspaceCombo = this.page.getByRole('combobox', { name: t.workspace });
    await expect(workspaceCombo).toBeVisible({ timeout: 5000 });

    await workspaceCombo.locator('span').click();
    await this.page.getByText(workspaceName).click();

    const saveBtn = this.page.getByRole('button', { name: t.saveSelection });
    await saveBtn.click();
  }

  // Select workspace if visible
  async selectWorkspaceIfPresent(workspaceName: string) {
    const combo = this.page.getByRole('combobox', { name: t.workspace });
    if (await combo.isVisible({ timeout: 2000 }).catch(() => false)) {
      await combo.locator('span').click();
      const option = this.page.getByText(workspaceName);
      if (await option.isVisible({ timeout: 2000 }).catch(() => false)) {
        await option.click();
      }
      const saveBtn = this.page.getByRole('button', { name: t.saveSelection });
      if (await saveBtn.isVisible().catch(() => false)) {
        await saveBtn.click();
      }
    }
  }

  // Dismiss cancel dialog if present
  async dismissCancelIfPresent() {
    const cancelBtn = this.page.getByRole('button', { name: t.cancel });
    if (await cancelBtn.isVisible().catch(() => false)) {
      await cancelBtn.click();
      await cancelBtn.waitFor({ state: 'detached' }).catch(() => {});
    }
  }

  // Assert dashboard visible
  async assertDashboardVisible() {
    await expect(this.page.getByRole('main')).toBeVisible({ timeout: 5000 });
  }

  // Combined helper for global setup
  async dismissCancelAndAssertDashboard() {
    await this.dismissCancelIfPresent();
    await this.assertDashboardVisible();
  }

  // --- Open unit creation
  async openUnitCreation() {
    const startBtn = this.page.getByRole('button', { name: t.startUnitCreation });

    if (await startBtn.isVisible().catch(() => false)) {
      await startBtn.click();
      return;
    }

    const banner = this.page.getByRole('banner');
    if (await banner.isVisible().catch(() => false)) {
      await banner.getByText('T', { exact: true }).click();
      await this.page.getByRole('link', { name: t.createStructure }).click();
      await startBtn.click();
    }
  }

  async chooseCompanyUnit() {
    await this.page.getByRole('button', { name: t.companyUnit }).click();
  }
}

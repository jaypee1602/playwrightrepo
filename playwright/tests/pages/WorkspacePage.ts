// pages/workspacePage.ts
import { Page, Locator } from '@playwright/test';

export class WorkspacePage {
  readonly page: Page;
  readonly workspaceDropdown: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.workspaceDropdown = page.getByRole('combobox', { name: 'Workspace' });
    this.saveButton = page.getByRole('button', { name: 'Auswahl speichern' });
  }

  async selectWorkspace(name: string) {
    await this.workspaceDropdown.locator('span').click();
    await this.page.getByText(name).click();
    await this.saveButton.click();
  }
}

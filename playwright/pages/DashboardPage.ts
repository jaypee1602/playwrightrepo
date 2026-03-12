import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { DASHBOARD_PAGE_LOCATORS } from '../locators/dashboard_page_locators';
import { t } from '../test_data/translations';
import { CONSTANTS } from '../test_data/constants';

export class DashboardPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    async isDashboardVisible() {
        // Wait for dashboard header with h1 (matching original assertion)
        await expect(this.page.locator(DASHBOARD_PAGE_LOCATORS.dashboardHeader)).toBeVisible();
    }

    async startWizard() {
        const startUnitCreation = this.page.getByText(t.startUnitCreation, { exact: true });
        const createStructure = this.page.getByRole('button', {
            name: t.createStructure,
        });

        // ⏱ Give the dialog a short chance to appear (first-time flow)
        try {
            await startUnitCreation.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.EXTRA_SHORT });
            await startUnitCreation.scrollIntoViewIfNeeded();
            await startUnitCreation.click();

            // Click "create structure"
            await createStructure.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.EXTRA_SHORT });
            await createStructure.scrollIntoViewIfNeeded();
            await createStructure.click();
            return;
        } catch {
            // Dialog did not appear → normal flow
            await this.page.locator(DASHBOARD_PAGE_LOCATORS.avatarMenuTrigger).click();
            await this.page.getByText(t.settingsMenuItem, { exact: true }).last().click();
            await this.page.getByText(t.createStructure, { exact: true }).click();
        }

        // Now startUnitCreation MUST appear
        await startUnitCreation.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await startUnitCreation.scrollIntoViewIfNeeded();
        await startUnitCreation.click();
    }
}

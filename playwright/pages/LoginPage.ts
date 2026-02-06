import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { LOGIN_PAGE_LOCATORS } from '../locators/login_page_locators';
import { t } from '../test_data/translations';
import { CONSTANTS } from '../test_data/constants';

export class LoginPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    async goto() {
        await this.webActions.goto(process.env.AUTH_URL || process.env.BASE_URL || 'https://app.example.com');
    }

    async fillUsername(username: string) {
        await this.page.getByRole('textbox', { name: t.username }).fill(username);
    }

    async fillPassword(password: string) {
        await this.page.locator(LOGIN_PAGE_LOCATORS.passwordInput).fill(password);
    }

    async clickSignIn() {
        await this.page.getByRole('button', { name: t.signIn }).click();
    }

    async login(email: string, password: string) {
        await this.fillUsername(email);
        await this.fillPassword(password);
        await this.clickSignIn();
    }

    async selectWorkspace(workspaceName: string) {
        // Open workspace dropdown
        await this.page.getByRole('combobox', { name: t.workspace }).locator('span').click();
        // Select workspace
        await this.page.getByText(workspaceName, { exact: true }).click();
        // Save selection
        await this.page.getByRole('button', { name: t.saveSelection }).click();
    }

    async dismissModalIfVisible() {
        const cancelButton = this.page.getByRole('button', { name: t.cancel });
        try {
            if (await cancelButton.isVisible({ timeout: CONSTANTS.TIMEOUTS.SHORT })) {
                await cancelButton.click();
            }
        } catch {
            // Modal not visible, continue
        }
    }

    async assertErrorMessageVisible() {
        await expect(this.page.getByText(t.invalidCredentials)).toBeVisible();
    }
}

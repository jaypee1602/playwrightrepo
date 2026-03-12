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
        try {
            // Try to find the modal warning text (without exact match for flexibility)
            const modalwarning = this.page.getByText(t.FinApiConnectionWarning);
            
            // Wait for modal to be visible first
            await modalwarning.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.SHORT });
            
            // Click cancel button
            const cancelButton = this.page.getByRole('button', { name: t.cancel });
            await cancelButton.click();
            
            // Wait for modal to disappear
            await modalwarning.waitFor({ state: 'hidden', timeout: CONSTANTS.TIMEOUTS.SHORT });
        } catch (error) {
            // Modal not visible or already dismissed, continue
            console.log('⚠️ Modal not found or already dismissed');
        }
    }

    async assertErrorMessageVisible() {
        await expect(this.page.getByText(t.invalidCredentials)).toBeVisible();
    }
}

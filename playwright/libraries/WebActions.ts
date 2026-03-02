import { Page } from '@playwright/test';
import { CONSTANTS } from '../test_data/constants';

/**
 * WebActions - Common web interaction methods
 * Centralizes common Playwright actions for better reusability and maintenance
 */
export class WebActions {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    // ========== CLICK ACTIONS ==========
    async clickByText(text: string) {
        await this.page.getByText(text, { exact: true }).click();
    }

    async clickButton(name: string, exact: boolean = true) {
        await this.page.getByRole('button', { name, exact }).click();
    }

    async clickByDataCy(dataCy: string) {
        await this.page.locator(`[data-cy="${dataCy}"]`).click();
    }

    async clickBySelector(selector: string) {
        await this.page.locator(selector).click();
    }

    // ========== INPUT ACTIONS ==========
    async fillTextbox(name: string, value: string) {
        await this.page.getByRole('textbox', { name }).fill(value);
    }

    async fillBySelector(selector: string, value: string) {
        await this.page.locator(selector).fill(value);
    }

    async fillByLabel(label: string, value: string) {
        await this.page.getByLabel(label).fill(value);
    }

    // ========== SELECT/DROPDOWN ACTIONS ==========
    async selectOption(label: string, optionText: string) {
        await this.page.getByLabel(label).click();
        await this.page.getByRole('option', { name: optionText }).click();
    }

    // ========== WAIT ACTIONS ==========
    async waitForText(text: string, timeout?: number) {
        await this.page.getByText(text).waitFor({ state: 'visible', timeout });
    }

    async waitForSelector(selector: string, timeout?: number) {
        await this.page.locator(selector).waitFor({ state: 'visible', timeout });
    }

    // ========== FILE UPLOAD ACTIONS ==========
    async uploadFile(filePath: string, selector: string) {
        await this.page.locator(selector).setInputFiles(filePath);
    }

    // ========== VISIBILITY CHECKS ==========
    async isTextVisible(text: string, timeout: number = CONSTANTS.TIMEOUTS.SHORT): Promise<boolean> {
        try {
            return await this.page.getByText(text).isVisible({ timeout });
        } catch {
            return false;
        }
    }

    // ========== NAVIGATION ACTIONS ==========
    async goto(url: string) {
        await this.page.goto(url);
    }

    // ========== MODAL/DIALOG ACTIONS ==========
    async dismissModalIfVisible(buttonName: string, timeout: number = CONSTANTS.TIMEOUTS.SHORT): Promise<boolean> {
        const button = this.page.getByRole('button', { name: buttonName });
        try {
            if (await button.isVisible({ timeout })) {
                await button.click();
                return true;
            }
        } catch {
            return false;
        }
        return false;
    }

    // ========== BEARER TOKEN CAPTURE ==========
    async captureBearerToken(): Promise<string> {
        return new Promise((resolve) => {
            const handler = (request: any) => {
                const auth = request.headers()['authorization'];
                if (auth?.startsWith('Bearer ')) {
                    // Remove listener after capturing token
                    this.page.off('request', handler);
                    resolve(auth);
                }
            };
            this.page.on('request', handler);
        });
    }
}

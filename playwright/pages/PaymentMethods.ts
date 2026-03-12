import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { t } from '../test_data/translations';
import { PAYMENT_METHODS_LOCATORS } from '../locators/payment_methods';

export class PaymentMethodsPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    async assignAliasToBankAccount(bank_account_name: string, alias: string) {
        const row = this.page.locator('tr', { has: this.page.getByText(bank_account_name, { exact: true }) });
        const aliasField = row.getByRole('textbox', { name: 'Alias Name' })
        await aliasField.click();
        await this.page.waitForTimeout(1000);
        await aliasField.fill(alias);
    }

    async changeUnitAssignment(bank_account_name: string, unit_name: string) {
        const row = this.page.locator('tr', { has: this.page.getByText(bank_account_name, { exact: true }) });
        await row.locator(PAYMENT_METHODS_LOCATORS.unitSelect).click();
        await this.page.locator('mat-option').getByText(unit_name, { exact: true }).click();
    }

    async clickSaveButton() {
        await this.page.getByRole('button', { name: t.save }).click();
    }

    async clickReassignButton() {
        const reassignButton = this.page.getByRole('button', { name: t.reassign });
        await reassignButton.click();
    }

    async assertBankAccountAlias(bank_account_name: string, expected_alias: string) {
        const row = this.page.locator('tr', { has: this.page.getByText(bank_account_name, { exact: true }) });
        const aliasField = row.getByRole('textbox', { name: 'Alias Name' })
        await expect(aliasField).toHaveValue(expected_alias);
    }

    async assertBankAccountUnit(bank_account_name: string, expected_unit_name: string) {
        const row = this.page.locator('tr', { has: this.page.getByText(bank_account_name, { exact: true }) });
        const unitSelect = row.locator(PAYMENT_METHODS_LOCATORS.unitSelect);
        await expect(unitSelect).toHaveText(expected_unit_name);
    }

    async assertBankAccountLastUpdate(bank_account_name: string) {
        const row = this.page.locator('tr', { has: this.page.getByText(bank_account_name, { exact: true }) });
        const lastUpdateCell = row.locator('td').nth(3);

        const now = new Date();
        const pad = (n: number) => n.toString().padStart(2, '0');

        const day = pad(now.getDate());
        const month = pad(now.getMonth() + 1);
        const year = now.getFullYear().toString().slice(-2);
        const hours = pad(now.getHours());
        const currentMinute = now.getMinutes();

        // Build regex to allow current minute or one minute before (save could take a few seconds)
        const minutePattern = `(${pad(currentMinute)}|${pad(currentMinute - 1)})`;
        const expectedPattern = new RegExp(`^${day}\\.${month}\\.${year}, ${hours}:${minutePattern}$`);

        await expect(lastUpdateCell).toHaveText(expectedPattern);
    }

    async assertBankAccountInfo(bank_accounts_info: { account_name: string; account_number: string; account_type: string, balance: string }[]) {
        for (const account_info of bank_accounts_info) {
            const row = this.page.locator('tr', { has: this.page.getByText(account_info.account_name, { exact: true }) });
            await expect(row.locator('td').nth(1)).toHaveText(account_info.account_number);
            await expect(row.locator('td').nth(2)).toHaveText(account_info.account_type);
            await expect(row.locator('td').nth(4)).toHaveText(account_info.balance);
        }
    }

    async assertAliasInDepotPage(bank_account_name: string, expected_alias: string) {
        await this.page.locator('span').filter({ hasText: expected_alias }).first();
        await expect(this.page.locator('span').filter({ hasText: expected_alias }).first()).toBeVisible();
    }
}
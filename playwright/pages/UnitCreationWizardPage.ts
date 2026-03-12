import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { t } from '../test_data/translations';
import { CONSTANTS } from '../test_data/constants';
import { UNIT_CREATION_DATA } from '../test_data/unit_creation';
import { UNIT_CREATION_LOCATORS } from '../locators/unit_creation_locators';
import { uris } from '../config/pages';

type UnitType = typeof UNIT_CREATION_DATA.unit_types.company | typeof UNIT_CREATION_DATA.unit_types.person | typeof UNIT_CREATION_DATA.unit_types.estate;

export class UnitCreationWizardPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    // Unit Type Selection
    async selectUnitType(type: UnitType) {
        const map = {
            company: t.companyButton,
            person: 'Person',
            estate: t.propertyUnit
        };

        await this.webActions.clickButton(map[type], false);
    }

    // Company Unit Methods
    async fillCompanyName(companyName: string) {
        await this.page.locator('input[formcontrolname="name"]').fill(companyName);
        await this.clickNext();
        await this.clickNext();
    }

    async skipBankWarningIfShown() {
        try {
            // Check if we're on step 3 (bank import step)
            const stepIndicator = this.page.getByText(/schritt 3 von 5|step 3 of 5/i);
            if (await stepIndicator.isVisible({ timeout: CONSTANTS.TIMEOUTS.SHORT })) {
                await this.page.getByRole('button', { name: /zurück|back|previous/i }).click();
            }
        } catch {
            // Not on step 3, continue
        }
    }

    async startBankImport() {
        await this.webActions.clickButton('Bankkonten importieren', true);
    }

    async selectBank(MainBankName: string, bankName: string) {
        await this.page.getByText(MainBankName, { exact: true }).click();
        await this.page.getByText(bankName, { exact: true }).click();
    }

    async loginToBank(bankId: string, pin: string) {
        await this.page.getByRole('textbox', { name: 'Onlinebanking-ID' }).fill(bankId);
        await this.page.getByRole('textbox', { name: 'PIN' }).fill(pin);
        await this.page.locator(UNIT_CREATION_LOCATORS.submitCredentials).click();
        await this.page.waitForLoadState('networkidle');

        await this.page.getByRole('combobox', { name: 'TAN device' }).selectOption({ label: 'Demo Decoupled Auth' });
        await this.page.locator(UNIT_CREATION_LOCATORS.submitTsp).click();
        await this.page.locator(UNIT_CREATION_LOCATORS.submitTan).click();
    }

    async selectBankAccount(is_multiple: boolean = false) {
        if (is_multiple) {
            await expect(async () => {
                try {
                    await this.page.waitForTimeout(CONSTANTS.TIMEOUTS.SHORT);
                    await this.page.locator(UNIT_CREATION_LOCATORS.dropdownPlaceholder).click({ timeout: CONSTANTS.TIMEOUTS.EXTRA_SHORT });
                } catch {
                    // Dropdown not ready yet, retry clickNext first
                    await this.clickNext();
                    throw new Error('Retrying after clickNext');
                }
            }).toPass({
                intervals: [CONSTANTS.TIMEOUTS.EXTRA_SHORT],
                timeout: CONSTANTS.TIMEOUTS.MEDIUM
            });
            await this.page.locator(UNIT_CREATION_LOCATORS.dropdownOption).nth(2).click();
            await this.page.keyboard.press('Escape');
            await this.clickNext();
        } else {
            await this.page.locator(UNIT_CREATION_LOCATORS.dropdownPlaceholder).click();
            await this.page.getByRole('option').click();
            await this.page.keyboard.press('Escape');
            await this.clickNext();
        }
    }

    async clickReady() {
        await this.page.getByRole('button', { name: t.ready }).click();
    }

    async selectUser(email: string) {
        await this.page.locator(UNIT_CREATION_LOCATORS.dropdownPlaceholder).click();
        await this.page.getByText(email, { exact: true }).click();
        await this.page.keyboard.press('Escape');
        await this.clickNext();
    }

    async verifyImportedBank(companyName: string) {
        await this.page.goto(`${process.env.BASE_URL}${uris.bankAccounts}`);
        const row = this.page.locator('tr', { has: this.page.getByText(companyName, { exact: false }) });
        await expect(row.locator('td').nth(0)).toHaveText(UNIT_CREATION_DATA.bank_account_info.account_name);
    }

    // Person Unit Methods
    async fillPersonDetails(firstName: string, lastName: string, birthDate?: string) {
        // Wait for page to be stable before interacting
        await this.page.waitForLoadState('domcontentloaded');
        
        const firstNameField = this.page.getByRole('textbox', { name: 'Vorname' });
        await firstNameField.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await firstNameField.waitFor({ state: 'attached', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await firstNameField.click(); // Ensure focus
        await firstNameField.fill(firstName);
        
        const lastNameField = this.page.getByRole('textbox', { name: 'Nachname' });
        await lastNameField.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await lastNameField.waitFor({ state: 'attached', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await lastNameField.click(); // Ensure focus
        await lastNameField.fill(lastName);
        
        // Birth date - commented out as in original
        // if (birthDate) {
        //     const birthDateField = this.page.getByRole('textbox', { name: 'Geburtsdatum' });
        //     await birthDateField.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        //     await birthDateField.waitFor({ state: 'attached', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        //     await birthDateField.click();
        //     await this.page.waitForTimeout(300);
        //     await birthDateField.fill(birthDate);
        // }
    }

    // Property Unit Methods
    async fillPropertyName(propertyName: string) {
        // Wait for page to be stable before interacting
        await this.page.waitForLoadState('domcontentloaded');
        await this.page.getByLabel('Name', { exact: true }).fill(propertyName);
    }

    async clickContinue(lang?: string) {
        const continueButton = lang === 'en'
            ? this.page.getByRole('button', { name: "Continue", exact: true })
            : this.page.getByRole('button', { name: t.continue, exact: true });

        await continueButton.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await continueButton.click();
    }

    async clickToYourBankButton() {
        await this.page.getByRole('button', { name: t.toyourbank }).click();
    }

    // Navigation Methods
    async clickNext(lang?: string) {
        const continueButton = lang === 'en'
            ? this.page.getByRole('button', { name: "Continue", exact: true })
            : this.page.getByRole('button', { name: t.continue, exact: true });

        await continueButton.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await continueButton.click();
    }
}

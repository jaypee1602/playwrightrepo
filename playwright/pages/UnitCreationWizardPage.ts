import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { t } from '../test_data/translations';
import { CONSTANTS } from '../test_data/constants';

type UnitType = 'company' | 'person' | 'estate';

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

    async captureBearerToken(): Promise<string> {
        return await this.webActions.captureBearerToken();
    }

    async clickContinueLater() {
        await this.webActions.clickByDataCy('button_wizard-continue-later');
    }

    async clickCancel() {
        await this.page.getByRole('button', { name: 'Cancel' }).click();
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

    async clickContinue() {
        await this.page.getByRole('button', { name: t.continue, exact: true }).click();
    }

    async clickFinishLater() {
        await this.page.getByRole('button', { name: t.finishLater }).click();
    }

    // Navigation Methods
    async clickNext() {
        const continueButton = this.page.getByRole('button', { name: t.continue, exact: true });
        await continueButton.waitFor({ state: 'visible', timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        await continueButton.click();
    }

    async clickPrevious() {
        await this.webActions.clickButton(t.previous, false);
    }

    async clickFinish() {
        await this.webActions.clickButton(t.finish, false);
    }

    // Bank Import & FinAPI Methods
    async completeFinApiFlow(username: string, password: string) {
        // Wait for FinAPI iframe or popup to appear
        const finApiFrame = this.page.frameLocator('iframe[name*="finapi"], iframe[src*="finapi"]').first();
        
        // Fill credentials in FinAPI interface
        await finApiFrame.getByLabel(/username|benutzername/i).fill(username);
        await finApiFrame.getByLabel(/password|passwort/i).fill(password);
        
        // Submit the form
        await finApiFrame.getByRole('button', { name: /login|anmelden|submit/i }).click();
        
        // Wait for authentication to complete
        await this.page.waitForLoadState('networkidle');
    }

    async selectImportedBankAccount(accountName: string) {
        // Wait for bank accounts list to appear
        await this.page.waitForSelector(`text=${accountName}`, { timeout: CONSTANTS.TIMEOUTS.MEDIUM });
        
        // Select the account (could be checkbox, radio, or clickable row)
        const accountElement = this.page.getByText(accountName);
        await accountElement.click();
        
        // Confirm selection if needed
        const confirmButton = this.page.getByRole('button', { name: /select|auswählen|confirm|bestätigen/i });
        if (await confirmButton.isVisible({ timeout: CONSTANTS.TIMEOUTS.SHORT })) {
            await confirmButton.click();
        }
        
        await this.clickNext();
    }

    // User Management Methods
    async addUnitUser(userData: { firstName: string; lastName: string; email: string }) {
        // Click add user button
        await this.page.getByRole('button', { name: /add user|benutzer hinzufügen/i }).click();
        
        // Fill user details
        await this.page.getByLabel(/first name|vorname/i).fill(userData.firstName);
        await this.page.getByLabel(/last name|nachname/i).fill(userData.lastName);
        await this.page.getByLabel(/email|e-mail/i).fill(userData.email);
        
        // Save/confirm user
        await this.page.getByRole('button', { name: /save|speichern|add|hinzufügen/i }).click();
    }

    async assignBankToUser(bankAccountName: string) {
        // Find the user row and assign bank account
        await this.page.getByRole('button', { name: /assign|zuweisen/i }).click();
        
        // Select the bank account from dropdown or list
        await this.page.getByText(bankAccountName).click();
        
        // Confirm assignment
        const confirmButton = this.page.getByRole('button', { name: /confirm|bestätigen|ok/i });
        if (await confirmButton.isVisible({ timeout: CONSTANTS.TIMEOUTS.SHORT })) {
            await confirmButton.click();
        }
        
        await this.clickNext();
    }

    async waitForSuccessMessage() {
        await this.webActions.waitForText('Unit created successfully', 10000);
    }
}

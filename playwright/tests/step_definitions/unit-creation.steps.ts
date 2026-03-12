import { When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { DashboardPage } from '../../pages/DashboardPage';
import { UnitCreationWizardPage } from '../../pages/UnitCreationWizardPage';
import { CONSTANTS, UNIT_CREATION_DATA } from '../../test_data';
import { CustomWorldClass } from '../support/custom-world';

// High-level steps (best practice - declarative style)
When('User creates a company unit with name {string}', { timeout: 60000 }, async function (this: CustomWorldClass, companyName: string) {
    // Start the wizard (handles first-time flow + normal flow)
    await this.dashboardPage.startWizard();
    
    // Select company type and fill details
    await this.wizard.selectUnitType(UNIT_CREATION_DATA.unit_types.company);
    await this.wizard.fillCompanyName(companyName);
    await this.wizard.skipBankWarningIfShown();
    
    this.unitName = companyName; // Store in World for later steps
});

When('User creates a person unit with details:', { timeout: 60000 }, async function (this: CustomWorldClass, dataTable) {
    const data = dataTable.hashes()[0];
    
    // Initialize Page Objects
    if (!this.dashboardPage) {
        this.dashboardPage = new DashboardPage(this.page);
    }
    this.wizard = new UnitCreationWizardPage(this.page);
    
    // Start the wizard
    await this.dashboardPage.startWizard();
    
    // Select person type
    await this.wizard.selectUnitType(UNIT_CREATION_DATA.unit_types.person);
    
    // Fill person details
    await this.wizard.fillPersonDetails(data.firstName, data.lastName);
    
    // Navigate and finish
    await this.wizard.clickNext();
    
    this.unitName = `${data.firstName} ${data.lastName}`;
});

When('User creates a property unit with name {string}', { timeout: 60000 }, async function (this: CustomWorldClass, propertyName: string) {
    // Start the wizard
    await this.dashboardPage.startWizard();
    
    // Select property type and fill details
    await this.wizard.selectUnitType(UNIT_CREATION_DATA.unit_types.estate);
    await this.wizard.fillPropertyName(propertyName);
    
    // Navigate wizard
    await this.wizard.clickContinue();
    
    this.unitName = propertyName;
});

When('User finishes unit creation {string} bank import', { timeout: 60000 }, async function (this: CustomWorldClass, withOrWithout: string) {
    // Depending on the scenario, either complete the bank import flow or skip it
    if (withOrWithout === 'with') {
        // Step 1: Click bank import button
        await this.wizard.startBankImport();
        
        // Step 2: Choose Bank
        await this.wizard.selectBank(UNIT_CREATION_DATA.bank_account_info.main_bank_name, UNIT_CREATION_DATA.bank_account_info.bank_name);
        await this.wizard.clickContinue(CONSTANTS.LANGUAGES.ENGLISH);

        // Step 3: Bank Login
        await this.wizard.clickToYourBankButton();
        await this.wizard.loginToBank(UNIT_CREATION_DATA.bank_login_credentials.onlinebanking_id, UNIT_CREATION_DATA.bank_login_credentials.pin);

        await this.wizard.clickContinue(CONSTANTS.LANGUAGES.ENGLISH);
    } else if (withOrWithout === 'without') {
        await this.wizard.clickNext();
    }

        // Step 4: Select Bank Account
        await this.wizard.selectBankAccount(true);

        await this.wizard.selectUser(UNIT_CREATION_DATA.user_for_bank_import.email);

        await this.wizard.selectBankAccount();

        await this.wizard.clickReady();
});

// Assertions
Then('User should see {string} in the dashboard', { timeout: 60000 }, async function (this: CustomWorldClass, unitName: string) {
    // Retry logic: refresh and check multiple times if needed
    await expect(async () => {
        // Refresh the dashboard to ensure it reflects the latest changes
        await this.page.goto(`${process.env.BASE_URL}/dashboard`);
        // Dismiss any modals that might appear after refreshing dashboard
        await this.loginPage.dismissModalIfVisible();
        // Assert the unit is visible
        await expect(this.page.locator(`p:has-text("${unitName}")`)).toBeVisible({ timeout: 2000 });
    }).toPass({
        intervals: [2000],
        timeout: 15000
    });
});

Then('User should see {string} in the units page', { timeout: 60000 },async function (this: CustomWorldClass, unitName: string) {
    const maxAttempts = 3;
    let attempt = 0;
    let isVisible = false;
    while (attempt < maxAttempts && !isVisible) {
        await this.page.goto(`${process.env.BASE_URL}/settings/units`);
        await this.loginPage.dismissModalIfVisible();
        try {
            await expect(this.page.getByText(unitName, { exact: true })).toBeVisible();
            isVisible = true;
        } catch (e) {
            attempt++;
            if (attempt < maxAttempts) {
                await this.page.reload();
            }
        }
    }
    if (!isVisible) {
        throw new Error(`Unit '${unitName}' not visible after ${maxAttempts} attempts.`);
    }
});

Then('User should see imported bank correctly assigned to unit in the bank account details page', { timeout: 60000 },async function (this: CustomWorldClass) {
    // Navigate to bank account details page for the created unit
    const unitName = this.unitName; // retrieve from World
    await this.wizard.verifyImportedBank(unitName);
});

import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { UnitCreationWizardPage } from '../../pages/UnitCreationWizardPage';
import { USERS, WORKSPACE_DATA, CONSTANTS } from '../../test_data';
import { t } from '../../test_data/translations';
import { CustomWorld } from '../support/custom-world';

Given('User is logged in as a valid user', async function (this: CustomWorld) {
    // Login for tests that require authentication
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.goto();
    await this.loginPage.login(USERS.valid.email, USERS.valid.password);
    await this.loginPage.selectWorkspace(WORKSPACE_DATA.default.name);
    await this.loginPage.dismissModalIfVisible();
});

Given('User is on the dashboard', async function (this: CustomWorld) {
    this.dashboardPage = new DashboardPage(this.page);
    await this.dashboardPage.isDashboardVisible();
});

// High-level steps (best practice - declarative style)
When('User creates a company unit with name {string}', async function (this: CustomWorld, companyName: string) {
    // Initialize Page Objects
    if (!this.dashboardPage) {
        this.dashboardPage = new DashboardPage(this.page);
    }
    this.wizard = new UnitCreationWizardPage(this.page);
    
    // Start the wizard (handles first-time flow + normal flow)
    await this.dashboardPage.startWizard();
    
    // Select company type and fill details
    await this.wizard.selectUnitType('company');
    await this.wizard.fillCompanyName(companyName);
    await this.wizard.skipBankWarningIfShown();
    
    this.companyName = companyName;
});

When('User imports bank account', async function (this: CustomWorld) {
    // Capture bearer token
    const tokenPromise = this.wizard!.captureBearerToken();
    
    // Click bank import button
    await this.wizard!.startBankImport();
    
    // Wait for token capture
    this.bearerToken = await Promise.race([
        tokenPromise,
        new Promise<string>((_, reject) => setTimeout(() => reject(new Error('Token not captured')), CONSTANTS.TIMEOUTS.MEDIUM))
    ]);
    
    // Click Continue Later
    await this.wizard!.clickContinueLater();
});

When('User creates a person unit with details:', async function (this: CustomWorld, dataTable) {
    const data = dataTable.hashes()[0];
    
    // Initialize Page Objects
    if (!this.dashboardPage) {
        this.dashboardPage = new DashboardPage(this.page);
    }
    this.wizard = new UnitCreationWizardPage(this.page);
    
    // Start the wizard
    await this.dashboardPage.startWizard();
    
    // Select person type
    await this.wizard.selectUnitType('person');
    
    // Fill person details
    await this.wizard.fillPersonDetails(data.firstName, data.lastName);
    
    // Navigate and finish
    await this.wizard.clickNext();
    await this.wizard.clickFinish();
    
    this.personName = `${data.firstName} ${data.lastName}`;
});

When('User creates a property unit with name {string}', async function (this: CustomWorld, propertyName: string) {
    // Initialize Page Objects
    if (!this.dashboardPage) {
        this.dashboardPage = new DashboardPage(this.page);
    }
    this.wizard = new UnitCreationWizardPage(this.page);
    
    // Start the wizard
    await this.dashboardPage.startWizard();
    
    // Select property type and fill details
    await this.wizard.selectUnitType('estate');
    await this.wizard.fillPropertyName(propertyName);
    
    // Navigate wizard
    await this.wizard.clickContinue();
    await this.wizard.clickFinishLater();
    
    this.propertyName = propertyName;
});

When('User tries to create a unit without required fields', async function (this: CustomWorld) {
    // Initialize Page Objects
    if (!this.dashboardPage) {
        this.dashboardPage = new DashboardPage(this.page);
    }
    this.wizard = new UnitCreationWizardPage(this.page);
    
    // Start the wizard
    await this.dashboardPage.startWizard();
    
    // Try to click Next without filling anything
    await this.wizard.clickNext();
});

When('User starts bank import and captures bearer token', async function (this: CustomWorld) {
    // Set up bearer token capture
    const tokenPromise = this.wizard!.captureBearerToken();
    
    // Click bank import button to trigger the request
    await this.wizard!.startBankImport();
    
    // Wait for token capture with timeout
    this.bearerToken = await Promise.race([
        tokenPromise,
        new Promise<string>((_, reject) => setTimeout(() => reject(new Error('Bearer token not captured')), CONSTANTS.TIMEOUTS.MEDIUM))
    ]);
    
    // Verify token was captured
    expect(this.bearerToken).toBeTruthy();
});

When('User completes FinAPI flow with {string} credentials', async function (this: CustomWorld, credentialType: string) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    // Complete the FinAPI authentication flow
    await this.wizard.completeFinApiFlow(credentialType, credentialType);
});

When('User selects imported bank account {string}', async function (this: CustomWorld, accountName: string) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    // Select the imported bank account from the list
    await this.wizard.selectImportedBankAccount(accountName);
    this.selectedBankAccount = accountName;
});

When('User adds unit user with details:', async function (this: CustomWorld, dataTable) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    const userData = dataTable.hashes()[0];
    
    // Add a user to the unit
    await this.wizard.addUnitUser({
        firstName: userData.firstName,
        lastName: userData.lastName,
        email: userData.email
    });
    
    this.unitUser = userData;
});

When('User assigns bank {string} to user', async function (this: CustomWorld, bankAccountName: string) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    // Assign the selected bank account to the user
    await this.wizard.assignBankToUser(bankAccountName);
});

When('User completes the wizard', async function (this: CustomWorld) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    // Final step - complete the wizard
    await this.wizard.clickFinish();
});

// API and continue later steps
When('User makes API call to import bank with provider {string} and mode {string}', async function (this: CustomWorld, provider: string, mode: string) {
    if (!this.bearerToken) {
        throw new Error('Bearer token not captured');
    }
    
    // Make API request using captured bearer token
    const response = await this.page.request.post('/api/bank/import', {
        headers: {
            Authorization: this.bearerToken,
        },
        data: {
            provider: provider,
            mode: mode,
        },
    });
    
    // Optionally verify response
    // expect(response.ok()).toBeTruthy();
});

When('User clicks continue later', async function (this: CustomWorld) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    await this.wizard.clickContinueLater();
});

// New step for high-level bank import
When('User initiates bank import', async function (this: CustomWorld) {
    if (!this.wizard) {
        throw new Error('Wizard not initialized');
    }
    
    // Step 1: Capture bearer token (technical implementation)
    const tokenPromise = this.wizard.captureBearerToken();
    
    // Step 2: Click bank import button
    await this.wizard.startBankImport();
    
    // Step 3: Wait for token capture
    this.bearerToken = await Promise.race([
        tokenPromise,
        new Promise<string>((_, reject) => setTimeout(() => reject(new Error('Token not captured')), CONSTANTS.TIMEOUTS.MEDIUM))
    ]);
    
    // Step 4: Make API call to complete bank import (bypassing UI)
    await this.page.request.post('/api/bank/import', {
        headers: {
            Authorization: this.bearerToken,
        },
        data: {
            provider: 'finapi',
            mode: 'demo',
        },
    });
    
    // Step 5: Click Continue Later
    await this.wizard.clickContinueLater();
});

// Assertions
Then('User should see unit {string} created successfully', async function (this: CustomWorld, unitName: string) {
    await expect(this.page.getByText(unitName)).toBeVisible();
});

Then('User should see the unit created successfully', async function (this: CustomWorld) {
    // Wait for success indicator or redirect
    await this.page.waitForLoadState('networkidle');
});

Then('User should see property {string} created successfully', async function (this: CustomWorld, propertyName: string) {
    await expect(this.page.getByText(propertyName)).toBeVisible();
});

Then('User should see validation errors', async function (this: CustomWorld) {
    const errorVisible = await this.page.getByText(/required|pflichtfeld/i).isVisible({ timeout: CONSTANTS.TIMEOUTS.SHORT });
    expect(errorVisible).toBeTruthy();
});

Then('User should see {string} displayed', async function (this: CustomWorld, text: string) {
    await expect(this.page.getByText(text)).toBeVisible();
});

import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { UploadDocumentsPage } from '../../pages/UploadDocumentsPage';
import { WebActions } from '../../libraries/WebActions';
import { INVOICES } from '../../test_data';
import * as path from 'path';
import { t } from '../../test_data/translations';
import { CustomWorld } from '../support/custom-world';
import { todayAsString } from '../../libraries/helpers';
import { UPLOAD_DOCUMENTS_LOCATORS } from '../../locators/upload_documents_locators';

Given('User is on the upload documents page', async function () {
    this.uploadPage = new UploadDocumentsPage(this.page);
    await this.page.goto('/documents/upload');
});

When('User uploads a PDF file', async function () {
    const filePath = path.join(process.cwd(), INVOICES.pdf.path);
    await this.uploadPage.uploadFile(filePath);
    await this.uploadPage.clickUpload();
});

When('User uploads a PNG file', async function () {
    const filePath = path.join(process.cwd(), INVOICES.png.path);
    await this.uploadPage.uploadFile(filePath);
    await this.uploadPage.clickUpload();
});

When('User tries to upload an unsupported file type', async function () {
    // Try to upload an .exe or .txt file
    const filePath = path.join(process.cwd(), 'tests/files/unsupported.txt');
    await this.uploadPage.uploadFile(filePath);
    await this.uploadPage.clickUpload();
});

Then('User should see the document in the list', async function () {
    await this.uploadPage.waitForSuccessMessage();
    const isVisible = await this.uploadPage.isDocumentInList(INVOICES.pdf.fileName);
    expect(isVisible).toBeTruthy();
});

Then('User should see the image in the list', async function () {
    await this.uploadPage.waitForSuccessMessage();
    const isVisible = await this.uploadPage.isDocumentInList(INVOICES.png.fileName);
    expect(isVisible).toBeTruthy();
});

// TC-005 Step Definitions
When('User uploads invoice file {string} for unit {string}', { timeout: 60000 }, async function (this: CustomWorld, fileName: string, unitName: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click upload button - use first() to select the first matching button
    await this.page.locator('tealui-button.w-full').first().click();
    
    // Upload file using WebActions
    const filePath = path.resolve(__dirname, `../../tests/files/${fileName}`);
    await this.webActions.uploadFile(filePath, UPLOAD_DOCUMENTS_LOCATORS.fileInput);
    
    // Select unit
    await this.page.getByLabel(t.selectUnit).click();
    await this.page.getByRole('option', { name: unitName }).click();
    
    // Click upload button again
    await this.webActions.clickButton(t.uploadButton);
});

When('User selects category {string}', { timeout: 60000 }, async function (this: CustomWorld, category: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click category selector
    await this.page.getByText(t.selectCategory).click();
    
    // Select the category option - use translation
    const categoryText = t[category as keyof typeof t] || category;
    const option = this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matOption).getByText(categoryText, { exact: true });
    await option.waitFor({ state: 'visible' });
    await option.click();
    
    // Click continue
    await this.webActions.clickButton(t.continue);
});

When('User selects or creates company partner {string}', { timeout: 60000 }, async function (this: CustomWorld, partnerName: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click to select existing company
    await this.page.getByText(t.selectExistingCompany).click();
    
    // Try to find the partner in the dropdown
    const partnerOption = this.page
        .locator(UPLOAD_DOCUMENTS_LOCATORS.matSelectPanelOption)
        .filter({ hasText: partnerName });
    
    const optionCount = await partnerOption.count();
    
    if (optionCount > 0) {
        // Partner exists - select it
        await partnerOption.first().waitFor({ state: 'visible' });
        await partnerOption.first().click({ trial: true });
        await partnerOption.first().click();
    } else {
        // Partner doesn't exist - fill manually
        await this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.cdkOverlayBackdrop).click();
        await this.page.getByRole('textbox', { name: t.companyName }).fill(partnerName);
    }
    
    // Click continue
    await this.webActions.clickButton(t.continue);
});

When('User fills {string} invoice metadata with number {string} for today', { timeout: 60000 }, async function (this: CustomWorld, invoiceCategory: string, invoiceNumber: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }

    const today = todayAsString();
    
    if (invoiceCategory === 'incoming' || invoiceCategory === 'outgoing') {
        // Fill invoice number
        await this.page.getByRole('textbox', { name: t.invoiceNumber }).fill(invoiceNumber);

        //Fill Invoice date
        const invoiceDateField = this.page.getByLabel(t.invoiceDate);
        await invoiceDateField.fill(today);
    } else if (invoiceCategory === 'contract wins') {
        // Fill contract number (use invoiceNumber parameter for simplicity)
        await this.page.getByRole('textbox', { name: t.contractNumber }).fill(invoiceNumber);

        // Fill contract date
        const contractDateField = this.page.getByLabel(t.contractDate);
        await contractDateField.fill(today);
    }

    // Fill due date (today)
    const dueDateField = this.page.getByLabel(t.dueDate);
    await dueDateField.fill(today);
    
    // Select VAT year (current year)
    const currentYear = today.split('.').pop();
    await this.page.getByText(t.vatYear).click();
    await this.page.getByRole('option', { name: currentYear }).click();
    
    // Select VAT month - first for incoming/outgoing, second for contract wins
    // In case of contract wins, select the second month option (it appears "keine" in the first!)
    await this.page.getByText(t.vatMonth).click();
    const monthOption = invoiceCategory === 'contract wins' 
        ? this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matSelectPanelOption).nth(1)  // Second element (index 1)
        : this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matSelectPanelOption).first(); // First element
    await monthOption.click();

    // Save entry and wait for costCenters request to complete
    const costCentersPromise = this.page.waitForResponse(
        response => response.url().includes('costCenters') && response.status() === 200
    );
    
    // Save selection
    await this.page.locator('button').filter({ hasText: t.saveSelection }).first().click();

    // Wait for the costCenters API call to complete
    await costCentersPromise;
});

When('User fills entry with {int}% VAT, account {string}, amount {string}', { timeout: 60000 }, async function (this: CustomWorld, vatRate: number, accountName: string, amount: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }

    await this.page.waitForTimeout(1000); // Wait for any potential UI updates before interacting with VAT selector

    // select VAT rate
    await this.page.getByText(t.vat).first().click();

    await this.page.getByText(`${vatRate}%`, { exact: true }).click();
    
    // Select account
    await this.page.getByText(t.account).first().click();

    await this.page.getByText(t.favorites).first().click();
    
    // Wait for nested menu to open (wait for favorites submenu to appear)
    await this.page.getByText(accountName).click();
    
    // Fill gross amount
    const grossAmountField = this.page.getByRole('textbox', { name: t.grossAmount }).first();
    await grossAmountField.waitFor({ state: 'visible' });
    await grossAmountField.fill(amount);
    
    // Save entry and wait for costCenters request to complete
    const costCentersPromise = this.page.waitForResponse(
        response => response.url().includes('costCenters') && response.status() === 200
    );
    
    await this.page
        .locator('do-details-registration-form')
        .getByRole('button', { name: t.save })
        .click();
    
    // Wait for the costCenters API call to complete
    await costCentersPromise;
});

When('User completes and releases payment', { timeout: 60000 }, async function (this: CustomWorld) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click "Completed" button if visible
    const doneButton = this.page.getByRole('button', { name: t.completed });
    const isVisible = await doneButton.isVisible().catch(() => false);
    
    if (isVisible) {
        await doneButton.click();
    }

    // Click continue
    await this.webActions.clickButton(t.continue);
    // Click continue again if it exists
    //await this.webActions.clickButton(t.continue);
    
    // Release payment
    await this.webActions.clickButton(t.releasePayment);
});

Then('User should see payment released successfully', { timeout: 60000 }, async function (this: CustomWorld) {
    await expect(
        this.page.getByText(/zahlung freigegeben|erfolgreich/i)
    ).toBeVisible();
});

// TC-007 Step Definitions
When('User completes and approves matching', { timeout: 60000 }, async function (this: CustomWorld) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click "Completed" button if visible
    const doneButton = this.page.getByRole('button', { name: t.completed });
    const isVisible = await doneButton.isVisible().catch(() => false);
    
    if (isVisible) {
        await doneButton.click();
    }
    
    // Click continue once
    await this.webActions.clickButton(t.continue);
    
    // Approve matching (instead of release payment)
    await this.webActions.clickButton(t.approveMatching);
});

Then('User should see matching approved successfully', async function (this: CustomWorld) {
    await expect(
        this.page.getByText(/zuordnung bestätigt|erfolgreich/i)
    ).toBeVisible();
});

// TC-008 Step Definitions
When('User completes contract wins and releases payment', { timeout: 60000 }, async function (this: CustomWorld) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click "Completed" button if visible
    const doneButton = this.page.getByRole('button', { name: t.completed });
    const isVisible = await doneButton.isVisible().catch(() => false);
    
    if (isVisible) {
        await doneButton.click();
    }
    
    // Click continue once (not twice like incoming invoices)
    await this.webActions.clickButton(t.continue);
    
    // Release payment
    await this.webActions.clickButton(t.releasePayment);
});

Then('User should see other upload page', async function (this: CustomWorld) {
    await expect(
        this.page.getByText(t.otherUploadPage)
    ).toBeVisible();
});

// TC-009 Step Definitions
When('User completes contract costs and releases payment', async function (this: CustomWorld) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click "Completed" button if visible
    const doneButton = this.page.getByRole('button', { name: t.completed });
    const isVisible = await doneButton.isVisible().catch(() => false);
    
    if (isVisible) {
        await doneButton.click();
    }
    
    // Click continue once
    await this.webActions.clickButton(t.continue);
    
    // Release payment
    await this.webActions.clickButton(t.releasePayment);
});

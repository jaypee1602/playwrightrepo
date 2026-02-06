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
When('User uploads invoice file {string} for unit {string}', async function (this: CustomWorld, fileName: string, unitName: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click upload button
    await this.webActions.clickButton(t.uploadButton);
    
    // Upload file using WebActions
    const filePath = path.resolve(__dirname, `../../tests/files/${fileName}`);
    await this.webActions.uploadFile(filePath, UPLOAD_DOCUMENTS_LOCATORS.fileInput);
    
    // Select unit
    await this.page.getByLabel(t.selectUnit).click();
    await this.page.getByRole('option', { name: unitName }).click();
    
    // Click upload button again
    await this.webActions.clickButton(t.uploadButton);
});

When('User selects category {string}', async function (this: CustomWorld, category: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Click category selector
    await this.page.getByText(t.selectCategory).click();
    
    // Select the category option
    const option = this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matOption).getByText(category, { exact: true });
    await option.waitFor({ state: 'visible' });
    await option.click();
    
    // Click continue
    await this.webActions.clickButton(t.continue);
});

When('User selects or creates company partner {string}', async function (this: CustomWorld, partnerName: string) {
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

When('User fills invoice metadata with number {string} for today', async function (this: CustomWorld, invoiceNumber: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Fill invoice number
    await this.page.getByRole('textbox', { name: t.invoiceNumber }).fill(invoiceNumber);
    
    // Fill due date (today)
    const today = todayAsString();
    const dueDateField = this.page.getByLabel(t.dueDate);
    await dueDateField.fill(today);
    
    // Select VAT year (current year)
    const currentYear = today.split('.').pop();
    await this.page.getByText(t.vatYear).click();
    await this.page.getByRole('option', { name: currentYear }).click();
    
    // Select VAT month (first month)
    await this.page.getByText(t.vatMonth).click();
    const firstMonthOption = this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matSelectPanelOption).first();
    await firstMonthOption.click();
    
    // Save selection
    await this.webActions.clickButton(t.saveSelection);
});

When('User fills entry with {int}% VAT, account {string}, amount {string}', async function (this: CustomWorld, vatRate: number, accountName: string, amount: string) {
    // Initialize WebActions if not already done
    if (!this.webActions) {
        this.webActions = new WebActions(this.page);
    }
    
    // Select VAT rate
    await this.page.getByText(t.vat).click();
    await this.page.getByText(`${vatRate}%`, { exact: true }).click();
    
    // Select account
    await this.page.getByText(t.account).click();
    await this.page.getByText(t.favorites).click();
    await this.page.getByText(accountName).click();
    
    // Fill gross amount
    await this.page.getByRole('textbox', { name: t.grossAmount }).fill(amount);
    
    // Save entry
    await this.page
        .locator('do-details-registration-form')
        .getByRole('button', { name: t.save })
        .click();
});

When('User completes and releases payment', async function (this: CustomWorld) {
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
    
    // Click continue twice
    await this.webActions.clickButton(t.continue);
    await this.webActions.clickButton(t.continue);
    
    // Release payment
    await this.webActions.clickButton(t.releasePayment);
});

Then('User should see payment released successfully', async function (this: CustomWorld) {
    await expect(
        this.page.getByText(/zahlung freigegeben|erfolgreich/i)
    ).toBeVisible();
});

// TC-007 Step Definitions
When('User completes and approves matching', async function (this: CustomWorld) {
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
When('User completes contract wins and releases payment', async function (this: CustomWorld) {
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

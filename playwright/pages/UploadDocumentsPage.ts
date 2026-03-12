import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { UPLOAD_DOCUMENTS_LOCATORS } from '../locators/upload_documents_locators';
import * as path from 'path';
import { t } from '../test_data/translations';
import { log } from 'console';

export class UploadDocumentsPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    async uploadFile(fileName: string, unitName: string) {

        const filePath = path.resolve(__dirname, `../tests/files/${fileName}`);

        const errorMessage = 'The information unit with id';
        const maxRetries = 3;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            await this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.uploadFileButton).first().click();
            // Upload file using WebActions
            await this.webActions.uploadFile(filePath, UPLOAD_DOCUMENTS_LOCATORS.fileInput);
            await this.page.getByLabel(t.selectUnit).click();
            await this.page.getByRole('option', { name: unitName }).click();
                
            // Click upload button again
            await this.webActions.clickButton(t.uploadButton);

            // Wait for either success or error to appear
            const errorLocator = this.page.getByText(errorMessage, { exact: false });
            await this.page.waitForTimeout(5000);
            const errorVisible = await errorLocator.isVisible().catch(() => false);

            if (!errorVisible) {
                log(`Upload succeeded on attempt ${attempt}`);
                break;
            }

            log(`Error detected on attempt ${attempt}, retrying...`);

            if (attempt === maxRetries) {
                throw new Error(`Upload failed after ${maxRetries} attempts: ${errorMessage}`);
            }

            // Dismiss error and wait before retrying
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(1000);
        }
    }

    async uploadFileWithSpeedFlow(fileName: string, unitName: string, category: string) {

        const filePath = path.resolve(__dirname, `../tests/files/${fileName}`);

        const errorMessage = 'The information unit with id';
        const maxRetries = 3;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            await this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.uploadFileButton).first().click();
            // Upload file using WebActions
            await this.webActions.uploadFile(filePath, UPLOAD_DOCUMENTS_LOCATORS.fileInput);
            await this.page.getByLabel(t.selectUnit).click();
            await this.page.getByRole('option', { name: unitName }).click();
            // Click category selector
            await this.page.getByText(t.selectCategoryupload).click();
        
            // Select the category option - use translation
            const categoryText = t[category as keyof typeof t] || category;
            const option = this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matOption).getByText(categoryText, { exact: true });
            await option.waitFor({ state: 'visible' });
            await option.click();
                
            // Click upload button again
            await this.page.getByText(t.speedUploadButton, { exact: true }).click();

            // Wait for either success or error to appear
            const errorLocator = this.page.getByText(errorMessage, { exact: false });
            await this.page.waitForTimeout(5000);
            const errorVisible = await errorLocator.isVisible().catch(() => false);

            if (!errorVisible) {
                log(`Upload succeeded on attempt ${attempt}`);
                return categoryText;
            }

            log(`Error detected on attempt ${attempt}, retrying...`);

            if (attempt === maxRetries) {
                throw new Error(`Upload failed after ${maxRetries} attempts: ${errorMessage}`);
            }

            // Dismiss error and wait before retrying
            await this.page.keyboard.press('Escape');
            await this.page.waitForTimeout(1000);
        }
    }

    async selectCategory(category: string) {
        // Click category selector
        await this.page.getByText(t.selectCategory).click();
    
        // Select the category option - use translation
        const categoryText = t[category as keyof typeof t] || category;
        const option = this.page.locator(UPLOAD_DOCUMENTS_LOCATORS.matOption).getByText(categoryText, { exact: true });
        await option.waitFor({ state: 'visible' });
        await option.click();
    
        // Click continue
        await this.webActions.clickButton(t.continue);
        return categoryText;
    }

    async selectCompanyPartner(partnerName: string) {
        // Click to select existing company
        await this.page.getByText(t.selectExistingCompany).first().click();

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
    }

    async processInvoiceMetadata(invoiceCategory: string, invoiceNumber: string, invoiceDate: string) {
        if (invoiceCategory === 'incoming' || invoiceCategory === 'outgoing') {
            // Fill invoice number
            await this.page.getByRole('textbox', { name: t.invoiceNumber }).fill(invoiceNumber);

            //Fill Invoice date
            const invoiceDateField = this.page.getByLabel(t.invoiceDate);
            await invoiceDateField.fill(invoiceDate);
        } else if (invoiceCategory === 'contract wins' || invoiceCategory === 'contract costs') {
            // Fill contract number (use invoiceNumber parameter for simplicity)
            await this.page.getByRole('textbox', { name: t.contractNumber }).fill(invoiceNumber);

            // Fill contract date
            const contractDateField = this.page.getByLabel(t.contractDate);
            await contractDateField.fill(invoiceDate);
        }

        // Fill due date
        const dueDateField = this.page.getByLabel(t.dueDate);
        await dueDateField.clear();
        await dueDateField.fill(invoiceDate);

        // Select VAT year (current year)
        const currentYear = invoiceDate.split('.').pop();
        await this.page.getByText(t.vatYear).click();
        await this.page.getByRole('option', { name: currentYear }).click();

        // Select VAT month - first for incoming/outgoing, second for contract wins
        // In case of contract wins, select the second month option (it appears "keine" in the first!)
        await this.page.getByText(t.vatMonth).click();
        const monthOption = (invoiceCategory === 'contract wins' || invoiceCategory === 'contract costs')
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
    }

    async processInvoiceItems(vatRate: string, accountName: string, amount: string) {
        // select VAT rate
        await this.page.getByText(t.vat).first().click();
        await this.page.getByText(`${vatRate}`, { exact: true }).click();
        // Select account
        await this.page.getByText(t.account).first().click();
        await this.page.getByText(t.favorites).first().click();
        // Wait for nested menu to open (wait for favorites submenu to appear)
        await this.page.getByText(accountName).click(); 
        // Fill gross amount
        const grossAmountField = vatRate.startsWith('RC')
            ? this.page.getByRole('textbox', { name: t.amount }).first()
            : this.page.getByRole('textbox', { name: t.grossAmount }).first();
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
    }

    async completeReleasePayment() {
        // Click "Completed" button if visible
        const doneButton = this.page.getByRole('button', { name: t.completed });
        const isVisible = await doneButton.isVisible().catch(() => false);
        if (isVisible) {
            await doneButton.click();
        }
        // Click continue
        await this.webActions.clickButton(t.continue);
        // Release payment
        await this.webActions.clickButton(t.releasePayment);
    }

    async completeAndApproveForAction(action: string) {
        // Click "Completed" button if visible
        const doneButton = this.page.getByRole('button', { name: t.completed });
        const isVisible = await doneButton.isVisible().catch(() => false);
        if (isVisible) {
            await doneButton.click();
        }
        // Click continue once
        await this.webActions.clickButton(t.continue);
        await this.page.getByRole('button', { name: t.confirmService }).click();
        if (action === 'matching') {
            // Approve matching (instead of release payment)
            await this.webActions.clickButton(t.approveMatching);
        } else if (action === 'payment') {
            // Release payment
            await this.webActions.clickButton(t.releasePayment);
        }
    }

    async selectCompanyPartnerInSpeedFlow(partnerName: string) {
        // Click to select existing company
        await this.page.locator('mat-label').filter({ hasText: t.selectExistingCompany }).last().click();
        // Try to find the partner in the dropdown
        const partnerOption = this.page
            .locator(UPLOAD_DOCUMENTS_LOCATORS.matSelectPanelOption)
            .filter({ hasText: partnerName });
        const optionCount = await partnerOption.count();
        if (optionCount > 0) {
            await this.page.getByText(partnerName, { exact: true }).last().waitFor({ state: 'visible' });
            await this.page.getByText(partnerName, { exact: true }).last().click({ trial: true });
            await this.page.getByText(partnerName, { exact: true }).last().click();
        } else {
            await this.page.getByText('Neuen Partner anlegen', { exact: true }).click();
            await this.page.getByRole('textbox', { name: 'Firmenname' }).fill(partnerName);
            await this.page.locator('body').click();
            await this.page.waitForTimeout(1000);
            await this.page.getByText('Speichern', { exact: true }).click();
        }
        // Click continue
        await this.webActions.clickButton(t.continue);
    }

    async fillInvoiceDataInSpeedFlow(invoiceNumber: string, amount: string, invoiceDate: string) {
        await this.page.getByRole('textbox', { name: t.invoiceNumberSpeedFlow }).fill(invoiceNumber);
        await this.page.getByRole('textbox', { name: t.grossAmountSpeedFlow }).fill(amount);
        await this.page.getByRole('textbox', { name: t.invoiceDateSpeedFlow }).fill(invoiceDate);
        // Click outside to dismiss the date picker and reveal the continue button
        await this.page.locator('body').click();
        await this.page.waitForTimeout(1000);
        // Click continue
        await this.webActions.clickButton(t.continue);
    }

    async selectPaymentStatus(paymentStatus: string) {
        if (paymentStatus.toLowerCase() === "paid") {
            await this.page.getByText(t.yes, { exact: true }).click();
        } else if (paymentStatus.toLowerCase() === "unpaid") {
            await this.page.getByText(t.no, { exact: true }).click();
        }
    }

    async finishSpeedFlow() {
        await this.webActions.clickButton(t.finishspeedflow);
    }

    async selectUnit(unitName: string) {
        // Click on the unit selector
        await this.page.locator('div.mat-mdc-select-arrow').first().click();
        await this.page.getByText(unitName, { exact: true }).last().click();
    }

    async assertOnPaymentsPage(dueDate: string, partnerName: string, paymentReference: string, grossAmount: string, category: string) {
        // Wait for the first row with the matching paymentReference input to appear
        const row = this.page.locator('tr.mat-mdc-row.mdc-data-table__row.cdk-row.table-row').filter({
            has: this.page.getByText(partnerName, { exact: true })
        }).first();

        await row.waitFor({ state: 'visible', timeout: 15000 });

        await expect(row.getByText(dueDate, { exact: true })).toBeVisible();
        await expect(row.getByText(t.statusOpen, { exact: true })).toBeVisible();
        await expect(row.getByText(partnerName, { exact: true })).toBeVisible();
        await expect(row.getByText(t.noIbanStored, { exact: true })).toBeVisible();
        if (category != t.contractCostsInvoice) {
            await expect(row.getByRole('textbox', { name: t.paymentReference })).toHaveValue(paymentReference);
        } else {
            await expect(row.getByRole('textbox', { name: t.paymentReference })).toHaveValue('');
        }
        await expect(row.getByText(grossAmount, { exact: false })).toBeVisible();
    }

    async assertOnBankAccountingPage(dueDate: string, partnerName: string, paymentReference: string, grossAmount: string, category: string) {
        // Click on the "Matching Suggestions" tab and "Unallocated revenue" to update: THIS MUST BE TEMPORARY
        await this.page.getByText(t.matchingSuggestions, { exact: true }).click();
        await this.page.getByText(t.unallocatedRevenue, { exact: true }).click();

        const maxRetries = 2;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                // Wait for the first row with the matching paymentReference input to appear
                const row = this.page.locator(`table[aria-label="${t.listAssigned}"] tr.mat-mdc-row.mdc-data-table__row.cdk-row.table-row`).filter({
                    has: this.page.getByText(partnerName, { exact: true })
                }).first();

                await row.waitFor({ state: 'visible', timeout: 15000 });

                await expect(row.getByText(partnerName, { exact: true })).toBeVisible();
                await expect(row.getByText(paymentReference, { exact: true })).toBeVisible();
                await expect(row.getByText(dueDate, { exact: true })).toBeVisible();
                await expect(row.getByText(grossAmount, { exact: false })).toBeVisible();
                await expect(row.getByText(category, { exact: true })).toBeVisible();

                // Assertions passed, exit loop
                break;
            } catch (error) {
                if (attempt === maxRetries) {
                    throw error;
                }
                log(`Assertion failed on attempt ${attempt}, retrying...`);
                await this.page.getByText(t.matchingSuggestions, { exact: true }).click();
                await this.page.getByText(t.unallocatedRevenue, { exact: true }).click();
            }
        }
    }
}

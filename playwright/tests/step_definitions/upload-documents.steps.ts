import { When, Then } from '@cucumber/cucumber';
import { CustomWorldClass } from '../support/custom-world';
import { todayAsString } from '../../libraries/helpers';
import { uris } from '../../config/pages';

When('User uploads invoice file {string} for unit {string}', { timeout: 60000 }, async function (this: CustomWorldClass, fileName: string, unitName: string) {
    await this.uploadPage.uploadFile(fileName, unitName);
    this.unitName = unitName
});

When('User quick uploads invoice file {string} with category {string} for unit {string}', { timeout: 60000 }, async function (this: CustomWorldClass, fileName: string, category: string, unitName: string) {
    this.categoryText = await this.uploadPage.uploadFileWithSpeedFlow(fileName, unitName, category);
    this.unitName = unitName
});

When('User processes invoice with speedflow with info:', { timeout: 60000 }, async function (this: CustomWorldClass, dataTable) {
    const data = dataTable.hashes()[0];
    const today = todayAsString();
    await this.uploadPage.selectCompanyPartnerInSpeedFlow(data.partnerName);
    await this.uploadPage.fillInvoiceDataInSpeedFlow(data.invoiceNumber, data.amount, today);
    await this.uploadPage.selectPaymentStatus(data.paymentStatus);
    await this.uploadPage.finishSpeedFlow();
    this.partnerName = data.partnerName;
    this.paymentReference = data.invoiceNumber;
    this.dueDate = today;
    this.grossAmount = data.amount;
});

When('User selects category {string}', { timeout: 60000 }, async function (this: CustomWorldClass, category: string) {
    this.categoryText = await this.uploadPage.selectCategory(category);
});

When('User selects or creates company partner {string}', { timeout: 60000 }, async function (this: CustomWorldClass, partnerName: string) {
    await this.uploadPage.selectCompanyPartner(partnerName);
    this.partnerName = partnerName;
});

When('User fills {string} invoice metadata with number {string} for today', { timeout: 60000 }, async function (this: CustomWorldClass, invoiceCategory: string, invoiceNumber: string) {
    const today = todayAsString();
    await this.uploadPage.processInvoiceMetadata(invoiceCategory, invoiceNumber, today);
    this.dueDate = today; // Store due date for later assertions
    this.paymentReference = invoiceNumber;
});

When('User fills entry with {string} VAT, account {string}, amount {string}', { timeout: 60000 }, async function (this: CustomWorldClass, vatRate: string, accountName: string, amount: string) {
    await this.page.waitForTimeout(1000); // Wait for any potential UI updates before interacting with VAT selector
    await this.uploadPage.processInvoiceItems(vatRate, accountName, amount);
    this.grossAmount = amount;
});

When('User completes and releases payment', { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.uploadPage.completeReleasePayment();
});

// TC-007 Step Definitions
When('User completes and approves for {string}', { timeout: 60000 }, async function (this: CustomWorldClass, action: string) {
    await this.uploadPage.completeAndApproveForAction(action);
    await this.page.waitForTimeout(2000);
});

Then('User should see payment released successfully', { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.page.goto(`${process.env.BASE_URL}${uris.bankTransfers}`);
    await this.loginPage.dismissModalIfVisible();
    await this.uploadPage.selectUnit(this.unitName);
    await this.uploadPage.assertOnPaymentsPage(this.dueDate!, this.partnerName!, this.paymentReference!, this.grossAmount!, this.categoryText!);
});

Then('User should see approved payment successfully', { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.page.goto(`${process.env.BASE_URL}${uris.bankAccounting}`);
    await this.loginPage.dismissModalIfVisible();
    await this.uploadPage.selectUnit(this.unitName);
    await this.uploadPage.assertOnBankAccountingPage(this.dueDate!, this.partnerName!, this.paymentReference!, this.grossAmount!, this.categoryText!);
});

Then('User should see invoice in the correct page with correct info:', { timeout: 60000 }, async function (this: CustomWorldClass, dataTable) {
    const data = dataTable.hashes()[0];
    if (data.paymentStatus.toLowerCase() === 'unpaid' && data.category.toLowerCase() === 'incominginvoice') {
        await this.page.goto(`${process.env.BASE_URL}${uris.bankTransfers}`);
        await this.loginPage.dismissModalIfVisible();
        await this.uploadPage.selectUnit(this.unitName);
        await this.uploadPage.assertOnPaymentsPage(this.dueDate!, this.partnerName!, this.paymentReference!, this.grossAmount!, this.categoryText!);
    } else if (data.paymentStatus.toLowerCase() === 'paid' || data.category.toLowerCase() === 'outgoinginvoice') {
        await this.page.goto(`${process.env.BASE_URL}${uris.bankAccounting}`);
        await this.loginPage.dismissModalIfVisible();
        await this.uploadPage.selectUnit(this.unitName);
        await this.uploadPage.assertOnBankAccountingPage(this.dueDate!, this.partnerName!, this.paymentReference!, this.grossAmount!, this.categoryText!);
    }
});


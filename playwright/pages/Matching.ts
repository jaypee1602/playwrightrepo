import { Page, expect } from '@playwright/test';
import { WebActions } from '../libraries/WebActions';
import { t } from '../test_data/translations';
import { log } from 'console';
import { MATCHING_LOCATORS } from '../locators/matching';

export class MatchingPage {
    readonly page: Page;
    readonly webActions: WebActions;

    constructor(page: Page) {
        this.page = page;
        this.webActions = new WebActions(page);
    }

    async selectTransactionReceipt(type: string) {
        // Click on the "Matching Suggestions" tab and "Unallocated revenue" to update: THIS MUST BE TEMPORARY
        await this.page.getByText(t.matchingSuggestions, { exact: true }).click();
        await this.page.getByText(t.unallocatedRevenue, { exact: true }).click();

        const maxRetries = 2;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                // Wait for the first row with the matching paymentReference input to appear
                const amountLocator = type === 'negative'
                    ? this.page.locator(MATCHING_LOCATORS.negativeAmount)
                    : this.page.locator(MATCHING_LOCATORS.positiveAmount);

                const row = this.page.locator(`table[aria-label="${t.listAssigned}"] tr.mat-mdc-row.mdc-data-table__row.cdk-row.table-row`)
                    .filter({ has: amountLocator })
                    .first();
                await row.waitFor({ state: 'visible', timeout: 15000 });
                const partnerName = await row.locator('td').nth(1).innerText();
                const bankAccount = await row.locator('td').nth(5).innerText();
                const amount = await row.locator('td').nth(7).innerText();
                await row.getByRole('checkbox').check();
                // checked, exit loop
                return { partnerName, bankAccount, amount };
            } catch (error) {
                if (attempt === maxRetries) {
                    throw error;
                }
                log(`Check failed on attempt ${attempt}, retrying...`);
                await this.page.getByText(t.matchingSuggestions, { exact: true }).click();
                await this.page.getByText(t.unallocatedRevenue, { exact: true }).click();
            }
        }
    }

    /**
     * Selects a bank transaction row and returns its details.
     * - For 'positive' type: finds the first row whose amount is strictly less than the previously selected receipt amount
     * - For 'negative' type: simply picks the first available row
     * Retries up to 2 times if something goes wrong, navigating back to the unallocated revenue tab before retrying.
     */
    async assignReceiptToBankTransaction(type: string, previouslySelectedAmount: string) {
        const maxRetries = 2;

        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                // Use the appropriate amount locator depending on transaction type
                const amountLocator = type === 'negative'
                    ? this.page.locator(MATCHING_LOCATORS.negativeAmount)
                    : this.page.locator(MATCHING_LOCATORS.positiveAmount);

                // Filter table rows to only those containing the matching amount type
                const allRows = this.page.locator(`table[aria-label="${t.transactionList}"] tr.mat-mdc-row.mdc-data-table__row.cdk-row.table-row`)
                    .filter({ has: amountLocator });

                // Wait until at least one matching row is visible
                await allRows.first().waitFor({ state: 'visible', timeout: 15000 });

                let row;

                if (type === 'positive') {
                    // Parse the previously selected receipt amount into a float
                    // e.g. "1.879,00 €" → remove non-digit/comma → "1879,00" → swap comma → "1879.00" → 1879
                    const previousAmount = parseFloat(
                        previouslySelectedAmount
                            .replace(/[^\d,]/g, '')   // remove everything except digits and comma
                            .replace(',', '.')         // replace decimal comma with dot
                    );
                    const rowCount = await allRows.count();

                    // Iterate rows to find the first one whose amount is less than the previously selected amount
                    // This ensures we pick a bank transaction that can be partially covered by the receipt
                    for (let i = 0; i < rowCount; i++) {
                        const candidate = allRows.nth(i);
                        const amountText = await candidate.locator('td').nth(5).innerText();
                        const candidateAmount = parseFloat(
                            amountText
                                .replace(/[^\d,]/g, '')   // remove everything except digits and comma
                                .replace(',', '.')         // replace decimal comma with dot
                        );

                        if (candidateAmount < previousAmount) {
                            row = candidate;
                            break;
                        }
                    }

                    // If no suitable row was found, fail with a descriptive error
                    if (!row) {
                        throw new Error(`No positive row found with amount less than ${previouslySelectedAmount}`);
                    }
                } else {
                    // For negative transactions, just take the first available row
                    row = allRows.first();
                }

                // Extract the relevant cell values from the selected row
                const bankTransactionName = await row.locator('td').nth(1).innerText();
                const bankAccount = await row.locator('td').nth(4).innerText();
                const amount = await row.locator('td').nth(5).innerText();

                // Check the row's checkbox to select it for assignment
                await row.getByRole('checkbox').check();

                // Return the selected row's details for use in subsequent steps
                return { bankTransactionName, bankAccount, amount };
            } catch (error) {
                if (attempt === maxRetries) {
                    throw error;
                }
                log(`Check failed on attempt ${attempt}, retrying...`);
                // Navigate back to the correct tab before retrying
                await this.page.getByText(t.matchingSuggestions, { exact: true }).click();
                await this.page.getByText(t.unallocatedRevenue, { exact: true }).click();
            }
        }
    }  
    
    async confirmAssignment() {
        await this.page.getByText(t.assign, { exact: true }).click();

        // Handle discrepancy dialog if it appears
        const dialog = this.page.locator(MATCHING_LOCATORS.discrepanciesDialog);
        const dialogVisible = await dialog.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false);

        if (dialogVisible) {
            // Click the mat-select trigger to open the dropdown
            await dialog.locator(MATCHING_LOCATORS.discrepanciesDialogDropdown).click();
            // Select "Cash discount" from the overlay options
            await this.page.locator(MATCHING_LOCATORS.discrepanciesDialogOption).filter({ hasText: t.cashDiscount }).click();
            // Confirm
            await dialog.getByRole('button', { name: t.saveChanges }).click();
        }
    }
    async assertUnallocatedListsEmpty(partnerName: string, bankAccount: string, amount: string, bankTransactionName: string, bankAccountForAssignment: string, amountForAssignment: string) {
        await this.page.waitForTimeout(2000); 
        const rowsListAssigned = this.page.locator(`table[aria-label="${t.listAssigned}"] tr.mat-mdc-row.mdc-data-table__row.cdk-row.table-row`);
        const rowListAssignedCount = await rowsListAssigned.count();

        for (let i = 0; i < rowListAssignedCount; i++) {
            const row = rowsListAssigned.nth(i);
            const rowText = await row.innerText();
            const hasPartnerName = rowText.includes(partnerName);
            const hasBankAccount = rowText.includes(bankAccount);
            const hasAmount = rowText.includes(amount);

            expect(
                hasPartnerName && hasBankAccount && hasAmount,
                `Row ${i} should not contain all values: partnerName="${partnerName}", bankAccount="${bankAccount}", amount="${amount}"`
            ).toBe(false);
        }
        
        const rowsTransactionList = this.page.locator(`table[aria-label="${t.transactionList}"] tr.mat-mdc-row.mdc-data-table__row.cdk-row.table-row`);
        const rowTransactionListCount = await rowsTransactionList.count();

        for (let i = 0; i < rowTransactionListCount; i++) {
            const row = rowsTransactionList.nth(i);
            const rowText = await row.innerText();
            const hasPartnerName = rowText.includes(bankTransactionName);
            const hasBankAccount = rowText.includes(bankAccountForAssignment);
            const hasAmount = rowText.includes(amountForAssignment);

            expect(
                hasPartnerName && hasBankAccount && hasAmount,
                `Row ${i} should not contain all values: bankTransactionName="${bankTransactionName}", bankAccount="${bankAccountForAssignment}", amount="${amountForAssignment}"`
            ).toBe(false);
        }
    }

    async assertMatchedListHasEntry(partnerName: string, bankAccount: string, amount: string, bankTransactionName: string, bankAccountForAssignment: string, amountForAssignment: string) {
        await this.page.getByText(t.allocatedRevenue, { exact: true }).click();
        await this.page.waitForTimeout(1000);
        
        const matchedEntries = this.page.locator('div.matched-table');
        const matchedEntriesCount = await matchedEntries.count();
        let found = false;

        for (let i = 0; i < matchedEntriesCount; i++) {
            const entry = matchedEntries.nth(i);

            // Check left side (receipt/payment instance)
            const leftSideText = await entry.locator('div.payment-instance').innerText();
            const hasPartnerName = leftSideText.includes(partnerName);
            const hasBankAccount = leftSideText.includes(bankAccount);
            const hasAmount = leftSideText.includes(amount.replace(/\s*€\s*/, '').trim());

            // Check right side (transactions)
            const rightSideText = await entry.locator('div.transaction').innerText();
            const hasBankTransactionName = rightSideText.includes(bankTransactionName);
            const hasBankAccountForAssignment = rightSideText.includes(bankAccountForAssignment);
            const hasAmountForAssignment = rightSideText.includes(amountForAssignment);

            if (hasPartnerName && hasBankAccount && hasAmount && hasBankTransactionName && hasBankAccountForAssignment && hasAmountForAssignment) {
                found = true;
                break;
            }
        }

        expect(found, `Matched list should contain an entry with partnerName="${partnerName}", bankAccount="${bankAccount}", amount="${amount}", bankTransactionName="${bankTransactionName}", bankAccountForAssignment="${bankAccountForAssignment}", amountForAssignment="${amountForAssignment}"`).toBe(true);
    }
}
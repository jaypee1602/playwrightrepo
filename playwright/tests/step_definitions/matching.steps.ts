import { Given, When, Then } from '@cucumber/cucumber';
import { CustomWorldClass } from '../support/custom-world';
import { todayAsString } from '../../libraries/helpers';
import { uris } from '../../config/pages';

When("User selects a {string} transaction receipt from unit {string}", { timeout: 60000 }, async function (this: CustomWorldClass, type: string, unit: string) {
    await this.uploadPage.selectUnit(unit);
    const { partnerName, bankAccount, amount } = await this.matchingPage.selectTransactionReceipt(type);
    this.partnerName = partnerName;
    this.bankAccount = bankAccount;
    this.amount = amount;
});

When("User assigns a receipt to a {string} bank transaction", { timeout: 60000 }, async function (this: CustomWorldClass, type: string) {
    const { bankTransactionName, bankAccount, amount } = await this.matchingPage.assignReceiptToBankTransaction(type, this.amount!);
    await this.matchingPage.confirmAssignment();
    this.bankTransactionName = bankTransactionName;
    this.bankAccountForAssignment = bankAccount;
    this.amountForAssignment = amount;
});

Then("Every matched transaction and receipt should disappear from the unallocated lists", { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.matchingPage.assertUnallocatedListsEmpty(this.partnerName!, this.bankAccount!, this.amount!, this.bankTransactionName!, this.bankAccountForAssignment!, this.amountForAssignment!);
});

Then("Both matched transactions appear in the matched list", { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.matchingPage.assertMatchedListHasEntry(this.partnerName!, this.bankAccount!, this.amount!, this.bankTransactionName!, this.bankAccountForAssignment!, this.amountForAssignment!);
});
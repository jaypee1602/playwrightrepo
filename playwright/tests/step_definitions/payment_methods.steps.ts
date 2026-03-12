import { When, Then } from '@cucumber/cucumber';
import { CustomWorldClass } from '../support/custom-world';
import { UNIT_CREATION_DATA, PAYMENT_METHODS_DATA } from '../../test_data';
import { uris } from '../../config/pages';

When('User assign an alias to an imported bank account', { timeout: 60000 },async function (this: CustomWorldClass) {
    await this.page.waitForLoadState('load');
    await this.paymentMethodsPage.assignAliasToBankAccount(UNIT_CREATION_DATA.bank_account_info.account_name, PAYMENT_METHODS_DATA.alias);
});

When('User change the unit assignment of an imported bank account', { timeout: 60000 },async function (this: CustomWorldClass) {
    await this.paymentMethodsPage.changeUnitAssignment(UNIT_CREATION_DATA.bank_account_info.account_name, PAYMENT_METHODS_DATA.unit.unit_name);
});

When('User confirms the reassignment', { timeout: 60000 },async function (this: CustomWorldClass) {
    await this.paymentMethodsPage.clickSaveButton();
    await this.paymentMethodsPage.clickReassignButton();
});

Then('The imported bank account should have the new alias, unit assignment and last update timestamp', { timeout: 60000 },async function (this: CustomWorldClass) {
    await this.paymentMethodsPage.assertBankAccountAlias(UNIT_CREATION_DATA.bank_account_info.account_name, PAYMENT_METHODS_DATA.alias);
    await this.paymentMethodsPage.assertBankAccountUnit(UNIT_CREATION_DATA.bank_account_info.account_name, PAYMENT_METHODS_DATA.unit.unit_name);
    await this.paymentMethodsPage.assertBankAccountLastUpdate(UNIT_CREATION_DATA.bank_account_info.account_name);
});

Then('All bank accounts should be listed correctly', { timeout: 60000 },async function (this: CustomWorldClass) {
    await this.paymentMethodsPage.assertBankAccountInfo(PAYMENT_METHODS_DATA.bank_accounts_info);
});

Then('Alias is used in the depot page', { timeout: 60000 },async function (this: CustomWorldClass) {
    await this.page.goto(`${process.env.BASE_URL}${uris.depot}`);
    await this.loginPage.dismissModalIfVisible();
    await this.paymentMethodsPage.assertAliasInDepotPage(UNIT_CREATION_DATA.bank_account_info.account_name, PAYMENT_METHODS_DATA.alias);
});

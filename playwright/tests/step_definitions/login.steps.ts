import { Given, When, Then } from '@cucumber/cucumber';
import { USERS, WORKSPACE_DATA } from '../../test_data';
import { CustomWorldClass } from '../support/custom-world';

Given('User is on the login page', async function (this: CustomWorldClass) {
    await this.loginPage.goto();
});

When('User logs in with valid credentials', { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.loginPage.login(USERS.valid.email, USERS.valid.password);
    await this.loginPage.selectWorkspace(WORKSPACE_DATA.default.name);
    await this.loginPage.dismissModalIfVisible();
});

When('User logs in with invalid credentials', async function (this: CustomWorldClass) {
    await this.loginPage.login(USERS.invalid.email, USERS.invalid.password);
});

Then('User should see the dashboard', async function (this: CustomWorldClass) {
    await this.dashboardPage.isDashboardVisible();
});

Then('User should see an error message', async function (this: CustomWorldClass) {
    await this.loginPage.assertErrorMessageVisible();
});

Given('User is logged in as a valid user', { timeout: 60000 }, async function (this: CustomWorldClass) {
    await this.loginPage.goto();
    await this.loginPage.login(USERS.valid.email, USERS.valid.password);
    await this.loginPage.selectWorkspace(WORKSPACE_DATA.default.name);
    await this.loginPage.dismissModalIfVisible();
});

Given('User is on the dashboard', async function (this: CustomWorldClass) {
    await this.dashboardPage.isDashboardVisible();
});
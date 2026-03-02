import { Given, When, Then } from '@cucumber/cucumber';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { USERS, WORKSPACE_DATA } from '../../test_data';

Given('User is on the login page', async function () {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.goto();
});

When('User logs in with valid credentials', { timeout: 60000 }, async function () {
    await this.loginPage!.login(USERS.valid.email, USERS.valid.password);
    
    // Select workspace (matching original flow)
    await this.loginPage!.selectWorkspace(WORKSPACE_DATA.default.name);
    
    // Dismiss modal if it appears (matching original flow)
    await this.loginPage!.dismissModalIfVisible();
});

When('User logs in with invalid credentials', async function () {
    await this.loginPage!.login(USERS.invalid.email, USERS.invalid.password);
});

Then('User should see the dashboard', async function () {
    this.dashboardPage = new DashboardPage(this.page);
    await this.dashboardPage!.isDashboardVisible();
});

Then('User should see an error message', async function () {
    await this.loginPage!.assertErrorMessageVisible();
});
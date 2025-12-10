import { Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { UnitCreationWizard } from '../pages/UnitCreationWizard';

export class CompanyUnitFlow {
  loginPage: LoginPage;
  dashboard: DashboardPage;
  modal: UnitCreationWizard;

  constructor(private page: Page) {
    this.loginPage = new LoginPage(page);
    this.dashboard = new DashboardPage(page);
    this.modal = new UnitCreationWizard(page);
  }

  async createCompanyUnit({
    username,
    password,
    companyName,
    finApiUser,
    finApiPass,
    importedAccountName,
    ownerUser,
    workspace
  }) {
    await this.loginPage.goto();
    await this.loginPage.login(username, password);

    await this.dashboard.selectWorkspace(workspace);
    await this.dashboard.chooseCompanyUnit();

    await this.modal.fillCompanyName(companyName);
    await this.modal.openBankAssignmentWarning();

    await this.modal.importBankAccount();
    await this.modal.completeFinApiFlow(finApiUser, finApiPass);

    await this.modal.selectImportedBankAccount(importedAccountName);

    await this.modal.addOwnerUser(ownerUser);
    await this.modal.selectUserBankAccount(importedAccountName);

    await this.modal.finish();
  }
}

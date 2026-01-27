import { DashboardPage } from './DashboardPage';
import { Page } from '@playwright/test';
import { t } from '../utils/translations';

type UnitType = 'company' | 'person' | 'estate';
type UserData = { lastName: string; firstName: string; email: string };

export class UnitCreationWizard {
  readonly page: Page;
  readonly dashboardPage: DashboardPage;

  constructor(page: Page) {
    this.page = page;
    this.dashboardPage = new DashboardPage(page);
  }

  async startWizard() {
    const startUnitCreation = this.page.getByText(t.startUnitCreation, { exact: true });
    const createStructure = this.page.getByRole('button', {
      name: t.createStructure,
    });

    // ⏱ Give the dialog a short chance to appear (first-time flow)
    try {
      await startUnitCreation.waitFor({ state: 'visible', timeout: 2000 });
      await startUnitCreation.scrollIntoViewIfNeeded();
      await startUnitCreation.click();
      return;
    } catch {
      // Dialog did not appear → normal flow
    }

    // Click "create structure"
    await createStructure.waitFor({ state: 'visible', timeout: 5000 });
    await createStructure.scrollIntoViewIfNeeded();
    await createStructure.click();

    // Now startUnitCreation MUST appear
    await startUnitCreation.waitFor({ state: 'visible', timeout: 5000 });
    await startUnitCreation.scrollIntoViewIfNeeded();
    await startUnitCreation.click();
  }

    async selectUnitType(type: UnitType) {
      const map = {
        company: t.companyButton,
        person: 'Person',
        estate: t.propertyUnit
      };

      await this.page.getByRole('button', { name: map[type] }).click();
    }

  // ---------- Fill Unit Details ----------
  async fillUnitDetails(data: any, type: UnitType) {
    switch (type) {
      case 'company':
        await this.page.locator('input[formcontrolname="name"]').fill(data.companyName);
        await this.clickNext();
        await this.clickNext();
        break;

      case 'person':
        await this.page.getByRole('textbox', { name: 'Vorname' }).fill(data.firstName);
        await this.page.getByRole('textbox', { name: 'Nachname' }).fill(data.lastName);
        // if (data.birthDate) {
        //   await this.page.getByRole('textbox', { name: 'Geburtsdatum' }).fill(data.birthDate);
        // }
        await this.clickNext();
        break;

      case 'estate':
        await this.page.getByRole('textbox', { name: 'Immobilienname' }).fill(data.propertyName);
        await this.page.getByRole('textbox', { name: 'Adresse' }).fill(data.address);
        await this.clickNext();
        break;
    }
  }

  // ---------- Bank Import ----------
  async skipBankWarningIfShown() {
    if (await this.page.getByText('Schritt 3 von 5').isVisible()) {
      await this.page.getByRole('button', { name: 'Zurück' }).click();
    }
  }

  async startBankImport() {
    await this.page.getByRole('button', { name: 'Bankkonten importieren' }).click();
  }

  async completeFinApiFlow(username: string, password: string) {
    await this.page.getByText('finAPI Bank (DE)').first().click();
    await this.page.getByText('finAPI Test Bank').click();
    await this.page.getByTestId('disclaimer-checkbox-input').check();
    await this.page.getByTestId('navigation.nextStep').click();

    await this.page.getByTestId('loginField0').fill(username);
    await this.page.getByTestId('loginField1').fill(password);
    await this.page.getByTestId('navigation.nextStep').click();

    await this.page.getByText('TAN Method').click();
    await this.page.getByRole('option', { name: 'Demo Decoupled Auth' }).click();

    await this.page.getByTestId('navigation.nextStep').click();
    await this.page.getByTestId('navigation.nextStep').click();
    await this.page.getByTestId('navigation.nextStep').click();

    // Fix incorrect PIN
    await this.page.getByTestId('loginField1').fill(password);
    await this.page.getByTestId('navigation.nextStep').click();
    await this.page.getByTestId('navigation.nextStep').click();

    await this.page.getByTestId('navigation.close').click();
  }

  async selectImportedBankAccount(accountName: string) {
    await this.page.locator('.mat-mdc-select-placeholder').click();
    await this.page.getByText(accountName).click();
  }

  // ---------- User Assignment ----------
  async addUnitUser(user: UserData) {
    await this.page.getByRole('button', { name: 'Nutzer hinzufügen' }).click();
    await this.page.getByRole('textbox', { name: 'Name', exact: true }).fill(user.lastName);
    await this.page.getByRole('textbox', { name: 'Vorname' }).fill(user.firstName);
    await this.page.getByRole('textbox', { name: 'E-Mail-Adresse' }).fill(user.email);
    await this.clickNext();
  }

  async assignBankToUser(bankName: string) {
    await this.page.getByText('Bankkonto auswählen').first().click();
    await this.page.getByRole('option', { name: bankName }).click();
    await this.clickNext();
  }

  async clickNext() {
    await this.page.getByRole('button', { name: 'Weiter', exact: true }).click();
  }

  // ---------- Finish Wizard ----------
  async finish() {
    await this.page.getByRole('button', { name: 'Fertig' }).click();
  }

  // ---------- Generic data-cy click ----------
  async clickByDataCy(dataCy: string) {
    await this.page.locator(`[data-cy="${dataCy}"]`).click();
}

  async clickButtonByText(name: string) {
    await this.page.getByRole('button', { name }).click();
}
}

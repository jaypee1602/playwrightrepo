// pages/UnitCreationWizard.ts
import { Page } from '@playwright/test';

type UnitType = 'company' | 'person' | 'estate';
type UserData = { lastName: string; firstName: string; email: string };

export class UnitCreationWizard {
  constructor(public page: Page) {}

  // ---------- Wizard Start ----------
  async startWizard() {
    const quickStart = this.page.getByRole('button', { name: 'Jetzt loslegen' });

    try {
      // Wait briefly for quick start button
      await quickStart.waitFor({ state: 'visible', timeout: 2000 });
      await quickStart.click();
      return;
    } catch (e) {
      // Not visible → use fallback
    }

    // Fallback: open via navigation menu
    await this.page.getByRole('banner').getByText(/^T$/).click();
    await this.page.getByRole('link', { name: 'Struktur anlegen' }).click();

    // Ensure quickStart is visible here
    await quickStart.waitFor({ state: 'visible' });
    await quickStart.click();
  }

  async selectUnitType(type: UnitType) {
    const map = {
      company: 'Unternehmen',
      person: 'Person',
      estate: 'Immobilie'
    };

    await this.page.getByRole('button', { name: map[type] }).click();
  }

  // ---------- Fill Unit Details ----------
  async fillUnitDetails(data: any, type: UnitType) {
    switch (type) {
      case 'company':
        await this.page.getByRole('textbox', { name: 'Firmenname' }).fill(data.companyName);
        await this.clickNext();
        await this.clickNext();
        break;

      case 'person':
        await this.page.getByRole('textbox', { name: 'Vorname' }).fill(data.firstName);
        await this.page.getByRole('textbox', { name: 'Nachname' }).fill(data.lastName);
        if (data.birthDate) {
          await this.page.getByRole('textbox', { name: 'Geburtsdatum' }).fill(data.birthDate);
        }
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
}

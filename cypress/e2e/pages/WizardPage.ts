export class WizardPage {
  startWizard(): WizardPage {
    cy.get('[data-cy="button_start-wizard"]').click();
    return this;
  }

  setFirstName(name: string): WizardPage {
    cy.get('[formcontrolname="firstName"]').type(name);
    return this;
  }

  setLastName(name: string): WizardPage {
    cy.get('[formcontrolname="lastName"]').type(name);
    return this;
  }

  clickContinue(): WizardPage {
    cy.contains('[data-cy="button_wizard-continue"]').click();
    return this;
  }

  clickContinueLater(): WizardPage {
    cy.contains('[data-cy="button_wizard-continue-later"]').click();
    return this;
  }

  assertUnitIsCreatedOnDashboard(): WizardPage {
    cy.contains('div', 'Test User');
    return this;
  }
}

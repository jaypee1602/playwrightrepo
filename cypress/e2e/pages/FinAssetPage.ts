// eslint-disable-next-line import/no-extraneous-dependencies
import 'cypress-file-upload';

export class FinAssetPage {
  public pressCreateNew() {
    cy.intercept('POST', '/graphql').as('getFinAssets');
    cy.wait('@getFinAssets').then(() => {
      cy.get('body', { timeout: 0 }).then(($body) => {
        const elem = $body.find('do-financial-assets-dashboard-card');
        if (elem.length === 0) {
          cy.get('[data-cy="button_add-asset-start"]').scrollIntoView().click();
        } else {
          cy.get('[data-cy="button_add-asset"]').scrollIntoView().click();
        }
      });
    });
  }

  public pressContinue() {
    cy.get('[data-cy="button_continue-asset"]').click();
  }

  public assertContinueDisabled() {
    cy.get('[data-cy="button_continue-asset"]').should('be.disabled');
  }

  public setName(name: string) {
    cy.get('input[formcontrolname="name"]').type(name);
  }

  public setAmount(amount: string) {
    cy.get('input[formcontrolname="acquisitionValue"]').type(amount);
  }

  public setSaldo(amount: string) {
    cy.get('input[formcontrolname="marketValue"]').type(amount);
  }

  public setAcquisitionValue(amount: string) {
    cy.get('input[formcontrolname="acquisitionValue"]').scrollIntoView().type(amount, { force: true });
  }

  public setTokenValue(amount: string) {
    cy.get('input[formcontrolname="tokenValue"]').type(amount);
  }

  public setTokenAmount(amount: string) {
    cy.get('input[formcontrolname="tokenAmount"]').type(amount);
  }

  public setInfoUnit() {
    cy.get('do-ref-object-select').click();
    cy.get('mat-option').click();
  }

  public save() {
    cy.contains('button', 'Speichern').click();
  }

  public assertSuccess() {
    cy.get('[data-cy="edit-finasset"]', { timeout: 5000 });
  }

  public assertSaveIsDisabled() {
    cy.get('[data-cy="button_save-fin-asset"]').should('be.disabled');
  }

  public assertEnabled() {
    cy.get('[data-cy="button_save-fin-asset"]').should('not.disabled');
  }

  public setFinAssetType(finAssetType: string) {
    cy.get(`[data-cy="asset-type_${finAssetType}"`).click();
  }

  public uploadFile() {
    cy.get('#fileUpload').attachFile({
      filePath: './files/zugferd_2p0_BASIC_Einfach.pdf',
      fileName: 'zugferd_2p0_BASIC_Einfach.pdf',
    });
  }
}

export enum FinAssetType {
  VEHICLE = 'VEHICLE',
  YACHT = 'YACHT',
  JEWELRY = 'JEWELRY',
  ARTWORK = 'ARTWORK',
  PRECIOUS_METAL = 'PRECIOUS_METAL',
  REAL_ESTATE = 'REAL_ESTATE',
  LOAN = 'LOAN',
  BANK_ACCOUNT = 'BANK_ACCOUNT',
  INVESTMENT_ACCOUNT = 'INVESTMENT_ACCOUNT',
  CRYPTO_CURRENCY = 'CRYPTO_CURRENCY',
  RETIREMENT_PROVISION = 'RETIREMENT_PROVISION',
  PRIVATE_EQUITY = 'PRIVATE_EQUITY',
  OTHER = 'OTHER',
}

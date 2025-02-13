import { logInDefaultUser } from '../pages/LoginPage';
import { FinAssetPage, FinAssetType } from '../pages/FinAssetPage';

describe('Fin assets Page, create assets', () => {
  beforeEach(() => {
    logInDefaultUser();
    const url = Cypress.env('url');
    cy.visit(`${url}/financial-assets/active`);
    const finAssetPage = new FinAssetPage();
    finAssetPage.pressCreateNew();
  });

  it('check type is mandatory', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.assertContinueDisabled();
  });

  it('check name is mandatory', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.VEHICLE);
    finAssetPage.pressContinue();
    finAssetPage.setAmount('300');
    finAssetPage.setInfoUnit();
    finAssetPage.assertSaveIsDisabled();
  });

  it('check amount is mandatory', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.VEHICLE);
    finAssetPage.pressContinue();
    finAssetPage.setName('Fahrzeug_not_enough_info');
    finAssetPage.setInfoUnit();
    finAssetPage.assertSaveIsDisabled();
  });

  it('check info unit is mandatory', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.VEHICLE);
    finAssetPage.pressContinue();
    finAssetPage.setName('Fahrzeug_not_enough_info');
    finAssetPage.setAmount('300');
    finAssetPage.assertSaveIsDisabled();
  });
});

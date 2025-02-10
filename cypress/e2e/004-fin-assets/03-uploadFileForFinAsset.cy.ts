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
    finAssetPage.setFinAssetType(FinAssetType.VEHICLE);
    finAssetPage.pressContinue();
    finAssetPage.setName('Upload file test');
    finAssetPage.setAmount('300');
    finAssetPage.setInfoUnit();
    finAssetPage.uploadFile();
    finAssetPage.save();
    finAssetPage.assertEnabled();
  });
});

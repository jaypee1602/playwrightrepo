import { FinAssetPage, FinAssetType } from '../pages/FinAssetPage';
import { logInDefaultUser } from '../pages/LoginPage';

describe('Fin assets Page, create assets', () => {
  const createFinAsset = (finAssetType: FinAssetType) => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(finAssetType);
    finAssetPage.pressContinue();
    finAssetPage.setName(finAssetType.toString());
    finAssetPage.setAmount('300');
    finAssetPage.setInfoUnit();
    finAssetPage.save();
    finAssetPage.assertSuccess();
  };

  beforeEach(() => {
    logInDefaultUser();
    const url = Cypress.env('url');
    cy.visit(`${url}/financial-assets/active`);
    const finAssetPage = new FinAssetPage();
    finAssetPage.pressCreateNew();
  });

  it('create fin asset "vehicle"', () => {
    createFinAsset(FinAssetType.VEHICLE);
  });

  it('create fin asset "yacht"', () => {
    createFinAsset(FinAssetType.YACHT);
  });

  it('create fin asset "precious metal"', () => {
    createFinAsset(FinAssetType.PRECIOUS_METAL);
  });

  it('create fin asset "jewelry"', () => {
    createFinAsset(FinAssetType.JEWELRY);
  });

  it('create fin asset "real estate"', () => {
    createFinAsset(FinAssetType.REAL_ESTATE);
  });

  it('create fin asset "artwork"', () => {
    createFinAsset(FinAssetType.ARTWORK);
  });

  it('create fin asset "bank account"', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.BANK_ACCOUNT);
    finAssetPage.pressContinue();
    finAssetPage.setName(FinAssetType.BANK_ACCOUNT.toString());
    finAssetPage.setSaldo('300');
    finAssetPage.setInfoUnit();
    finAssetPage.save();
    finAssetPage.assertSuccess();
  });

  it('create fin asset "investment account"', () => {
    createFinAsset(FinAssetType.INVESTMENT_ACCOUNT);
  });

  it('create fin asset "crypto currency"', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.CRYPTO_CURRENCY);
    finAssetPage.pressContinue();
    finAssetPage.setName(FinAssetType.CRYPTO_CURRENCY.toString());
    finAssetPage.setAcquisitionValue('300');
    finAssetPage.setTokenAmount('3');
    finAssetPage.setTokenValue('300');
    finAssetPage.setInfoUnit();
    finAssetPage.save();
    finAssetPage.assertSuccess();
  });

  it('create fin asset "retirement provision"', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.RETIREMENT_PROVISION);
    finAssetPage.pressContinue();
    finAssetPage.setName(FinAssetType.RETIREMENT_PROVISION.toString());
    finAssetPage.setAcquisitionValue('300');

    finAssetPage.setInfoUnit();
    finAssetPage.save();
    finAssetPage.assertSuccess();
  });

  it('create fin asset "private equity"', () => {
    const finAssetPage = new FinAssetPage();
    finAssetPage.setFinAssetType(FinAssetType.PRIVATE_EQUITY);
    finAssetPage.pressContinue();
    finAssetPage.setName(FinAssetType.PRIVATE_EQUITY.toString());
    finAssetPage.setAcquisitionValue('300');
    finAssetPage.setInfoUnit();
    finAssetPage.save();
    finAssetPage.assertSuccess();
  });

  it('create fin asset "other"', () => {
    createFinAsset(FinAssetType.OTHER);
  });
});

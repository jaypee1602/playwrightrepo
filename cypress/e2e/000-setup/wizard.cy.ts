import { login } from '../../support/commands';
import { WizardPage } from '../pages/WizardPage';

describe('Login Page', () => {
  beforeEach(() => {
    login();
  });
  it('create unit', () => {
    new WizardPage()
      .startWizard()
      .setFirstName('Test')
      .setLastName('user')
      .clickContinue()
      .clickContinueLater()
      .assertUnitIsCreatedOnDashboard();
  });
});

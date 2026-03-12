import { World, IWorldOptions } from '@cucumber/cucumber';
import { Page, Browser, BrowserContext } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { UnitCreationWizardPage } from '../../pages/UnitCreationWizardPage';
import { PaymentMethodsPage } from '../../pages/PaymentMethods';
import { WebActions } from '../../libraries/WebActions';
import { UploadDocumentsPage } from '../../pages/UploadDocumentsPage';
import { MatchingPage } from '../../pages/Matching';

export class CustomWorldClass extends World {
    page: Page;
    browser?: Browser;
    context?: BrowserContext;
    
    // Page Objects
    loginPage?: LoginPage;
    dashboardPage?: DashboardPage;
    paymentMethodsPage?: PaymentMethodsPage;
    uploadPage?: UploadDocumentsPage;
    wizard?: UnitCreationWizardPage;
    matchingPage?: MatchingPage;

    // Libraries
    webActions?: WebActions;
    
    // Test Data
    unitName?: string;
    personName?: string;
    propertyName?: string;
    bearerToken?: string;
    selectedBankAccount?: string;
    unitUser?: {
        firstName: string;
        lastName: string;
        email: string;
    };
    partnerName?: string;
    dueDate?: string;
    paymentReference?: string;
    grossAmount?: string;
    categoryText?: string;
    bankAccount?: string;
    amount?: string;
    bankTransactionName?: string;
    bankAccountForAssignment?: string;
    amountForAssignment?: string;

    constructor(options: IWorldOptions) {
        super(options);
    }
}

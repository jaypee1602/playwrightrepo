import { World, IWorldOptions } from '@cucumber/cucumber';
import { Page, Browser, BrowserContext } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';
import { UnitCreationWizardPage } from '../../pages/UnitCreationWizardPage';
import { WebActions } from '../../libraries/WebActions';

export interface CustomWorld extends World {
    page: Page;
    browser?: Browser;
    context?: BrowserContext;
    
    // Page Objects
    loginPage?: LoginPage;
    dashboardPage?: DashboardPage;
    wizard?: UnitCreationWizardPage;
    
    // Libraries
    webActions?: WebActions;
    
    // Test Data
    companyName?: string;
    personName?: string;
    propertyName?: string;
    bearerToken?: string;
    selectedBankAccount?: string;
    unitUser?: {
        firstName: string;
        lastName: string;
        email: string;
    };
}

export class CustomWorldClass extends World implements CustomWorld {
    page!: Page;
    browser?: Browser;
    context?: BrowserContext;
    
    loginPage?: LoginPage;
    dashboardPage?: DashboardPage;
    wizard?: UnitCreationWizardPage;
    
    webActions?: WebActions;
    
    companyName?: string;
    personName?: string;
    propertyName?: string;
    bearerToken?: string;
    selectedBankAccount?: string;
    unitUser?: {
        firstName: string;
        lastName: string;
        email: string;
    };

    constructor(options: IWorldOptions) {
        super(options);
    }
}

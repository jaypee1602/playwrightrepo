import { Before, After, Status, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext } from '@playwright/test';
import { CustomWorldClass } from '../custom-world';
import { LoginPage } from '../../../pages/LoginPage';
import { DashboardPage } from '../../../pages/DashboardPage';
import { PaymentMethodsPage } from '../../../pages/PaymentMethods';
import { UploadDocumentsPage } from '../../../pages/UploadDocumentsPage';
import { UnitCreationWizardPage } from '../../../pages/UnitCreationWizardPage';
import { WebActions } from '../../../libraries/WebActions';
import { MatchingPage } from '../../../pages/Matching';
import * as fs from 'fs';
import * as path from 'path';
import 'dotenv/config';

// Set custom world constructor for TypeScript support
setWorldConstructor(CustomWorldClass);

let browser: Browser;
let context: BrowserContext;

Before(async function (this: CustomWorldClass) {
    browser = await chromium.launch({ 
        headless: process.env.HEADLESS !== 'false' 
    });
    
    context = await browser.newContext();
    
    if (process.env.TRACE === 'true') {
        await context.tracing.start({ 
            screenshots: true, 
            snapshots: true,
            sources: true 
        });
    }
    
    this.page = await context.newPage();

    this.loginPage = new LoginPage(this.page);
    this.dashboardPage = new DashboardPage(this.page);
    this.paymentMethodsPage = new PaymentMethodsPage(this.page);
    this.uploadPage = new UploadDocumentsPage(this.page);
    this.wizard = new UnitCreationWizardPage(this.page);
    this.matchingPage = new MatchingPage(this.page);
    this.webActions = new WebActions(this.page);
});

After(async function (this: CustomWorldClass, { result, pickle }) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const scenarioName = pickle.name.replace(/[^a-zA-Z0-9]/g, '_');
    
    if (process.env.TRACE === 'true') {
        if (result?.status === Status.FAILED) {
            const tracesDir = path.join('test-results', 'traces');
            if (!fs.existsSync(tracesDir)) {
                fs.mkdirSync(tracesDir, { recursive: true });
            }
            
            const tracePath = path.join(tracesDir, `FAILED-${scenarioName}-${timestamp}.zip`);
            await context.tracing.stop({ path: tracePath });
            console.log(`📊 Trace saved for failed test: ${tracePath}`);
        } else {
            await context.tracing.stop();
        }
    }
    
    if (result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
        console.log(`❌ Test failed - screenshot saved`);
    }
    
    await this.page?.close();
    await context?.close();
    await browser?.close();
});

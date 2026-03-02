import { Before, After, Status, setWorldConstructor } from '@cucumber/cucumber';
import { chromium, Browser, BrowserContext } from '@playwright/test';
import { CustomWorldClass } from '../custom-world';
import * as fs from 'fs';
import * as path from 'path';
import 'dotenv/config';

// Set custom world constructor for TypeScript support
setWorldConstructor(CustomWorldClass);

let browser: Browser;
let context: BrowserContext;

Before(async function () {
    browser = await chromium.launch({ 
        headless: process.env.HEADLESS !== 'false' 
    });
    
    context = await browser.newContext();
    
    // Only enable tracing if TRACE=true
    if (process.env.TRACE === 'true') {
        await context.tracing.start({ 
            screenshots: true, 
            snapshots: true,
            sources: true 
        });
    }
    
    this.page = await context.newPage();
});

After(async function ({ result, pickle }) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const scenarioName = pickle.name.replace(/[^a-zA-Z0-9]/g, '_');
    
    // Only handle tracing if it was enabled
    if (process.env.TRACE === 'true') {
        // Only save trace on failure to save resources
        if (result?.status === Status.FAILED) {
            // Create traces directory if it doesn't exist
            const tracesDir = path.join('test-results', 'traces');
            if (!fs.existsSync(tracesDir)) {
                fs.mkdirSync(tracesDir, { recursive: true });
            }
            
            // Save trace for failed test
            const tracePath = path.join(tracesDir, `FAILED-${scenarioName}-${timestamp}.zip`);
            await context.tracing.stop({ path: tracePath });
            console.log(`📊 Trace saved for failed test: ${tracePath}`);
        } else {
            // Discard trace for passed tests
            await context.tracing.stop();
        }
    }
    
    // Take screenshot on failure
    if (result?.status === Status.FAILED) {
        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
        console.log(`❌ Test failed - screenshot saved`);
    }
    
    await this.page?.close();
    await context?.close();
    await browser?.close();
});

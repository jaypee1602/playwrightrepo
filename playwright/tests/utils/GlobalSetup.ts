import { chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { USERS } from './testData';

console.log('USERS.valid:', USERS.valid);
const globalSetup = async () => {
  console.log('🔐 Running global login...');

  const headless = process.env.HEADLESS !== 'false';
  const browser = await chromium.launch({ headless });
  const context = await browser.newContext();
  const page = await context.newPage();

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  // Navigate and login
  await login.goto();
  await login.login(USERS.valid.username, USERS.valid.password);

  // Select workspace and dismiss any cancel dialog
  await dashboard.selectWorkspaceIfPresent('Test & Development');
  await dashboard.dismissCancelAndAssertDashboard();

  // Save storage state for other tests
  await context.storageState({ path: 'storageState.json' });

  await browser.close();
  console.log('💾 Saved authenticated state → storageState.json');
};

export default globalSetup;

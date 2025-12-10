import { chromium } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { USERS } from '../utils/testData';

const globalSetup = async () => {
  console.log('🔐 Running global login...');

  // Always run headed for debug / CLI flags
  const headless = process.env.HEADLESS !== 'false'; // false if HEADLESS=false

  const browser = await chromium.launch({ headless }); // use HEADLESS env
  const context = await browser.newContext();
  const page = await context.newPage();

  const login = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await login.goto();
  await login.login(USERS.valid.username, USERS.valid.password);

  await dashboard.selectWorkspace('Test & Development');
  await dashboard.dismissCancelAndAssertDashboard();

  await context.storageState({ path: 'storageState.json' });
  await browser.close();

  console.log('💾 Saved authenticated state → storageState.json');
};

export default globalSetup;

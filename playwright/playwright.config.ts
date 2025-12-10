import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  // Only use globalSetup in normal (headless/CI) runs
  globalSetup: process.env.SKIP_GLOBAL_SETUP === 'true' ? undefined : require.resolve('./tests/utils/GlobalSetup'),

  use: {
    baseURL: process.env.BASE_URL || 'https://dev.do24.eu',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry',
  },

  reporter: [['html', { outputFolder: 'report' }]],
});

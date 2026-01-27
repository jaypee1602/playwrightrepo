import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  globalSetup: process.env.SKIP_GLOBAL_SETUP === 'true' ? undefined : require.resolve('./tests/utils/GlobalSetup'),

  use: {
    baseURL: process.env.BASE_URL || 'https://stag.do24.eu/',
    screenshot: 'only-on-failure',
    video: 'on',
    trace: 'on-first-retry',
  },

  reporter: [['html', { outputFolder: 'report', open: 'always' }]],
});

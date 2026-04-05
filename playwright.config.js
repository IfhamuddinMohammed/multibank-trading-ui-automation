const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

const isAuth = process.env.AUTH === 'true';

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
   retries: process.env.CI ? 2 : 1,
  workers: process.env.CI ? 2 : undefined,
  timeout: 90_000,
  expect: { timeout: 20_000 },

  use: {
    baseURL: process.env.BASE_URL || 'https://trade.mb.io',

    // safer auth handling
    storageState: isAuth ? './auth/session.json' : undefined,

    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'on-first-retry',
    viewport: { width: 1440, height: 900 },
     navigationTimeout: 60000,
      permissions: [],
  },

  reporter: [
    ['list'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['allure-playwright', { outputFolder: 'allure-results' }],
    ...(process.env.CI ? [['github']] : []),
  ],

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
   // { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
  ],

  outputDir: 'test-results/',
});
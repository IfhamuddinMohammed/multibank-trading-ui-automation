'use strict';

const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    console.log('Opening trade.mb.io... Please log in manually.');

    await page.goto('https://trade.mb.io', {
      waitUntil: 'domcontentloaded',
      timeout: 60_000,
    });

    // Wait until dashboard is visible
   await page.waitForSelector('text=Portfolio Value', { timeout: 300000 });

await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);

    const sessionPath = path.join(__dirname, 'session.json');
    await context.storageState({ path: sessionPath });

    console.log(`Session saved: ${sessionPath}`);
  } catch (err) {
    console.error('Failed to save session:', err.message);
  } finally {
    await browser.close();
  }
})();
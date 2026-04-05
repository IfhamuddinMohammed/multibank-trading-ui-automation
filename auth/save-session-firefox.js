'use strict';

const { firefox } = require('playwright');
const path = require('path');

(async () => {
  const browser = await firefox.launch({ headless: false });
  const context = await browser.newContext({
    permissions: [], // avoids notification popup
  });

  const page = await context.newPage();

  try {
    console.log('Opening trade.mb.io in Firefox... Please log in manually.');

    await page.goto('https://trade.mb.io', {
      waitUntil: 'domcontentloaded',
      timeout: 60000,
    });

    //  WAIT FOR REAL LOGIN
   await page.waitForSelector('text=Portfolio Value', { timeout: 300000 });

await page.waitForLoadState('networkidle');
await page.waitForTimeout(3000);

    const sessionPath = path.join(__dirname, 'session-firefox.json');

    await context.storageState({ path: sessionPath });

    console.log(`Firefox session saved: ${sessionPath}`);
  } catch (err) {
    console.error('Failed to save Firefox session:', err.message);
  } finally {
    await browser.close();
  }
})();
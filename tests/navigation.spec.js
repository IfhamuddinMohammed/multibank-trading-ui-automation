'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Sidebar Navigation', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    if (await page.getByText('Log In').isVisible().catch(() => false)) {
      throw new Error(' Not authenticated');
    }
  });

  test('all sidebar items are visible', async ({ page }) => {
    const items = ['Home', 'Explore', 'Trade', 'VIP', 'Wallet'];

    for (const label of items) {
      await expect(
        page.getByText(label).first()
      ).toBeVisible();
    }
  });

  test('navigate to Explore', async ({ page }) => {
    await page.getByText('Explore').click();

    await expect(page).toHaveURL(/explore/);
    await expect(page.getByText('Trending').first()).toBeVisible();
  });

  test('navigate to Trade', async ({ page }) => {
    await page.locator('nav').getByText('Trade').click();


    await expect(page).toHaveURL(/trade/);
    await expect(page.getByText('All Cryptocurrencies')).toBeVisible();
  });

  test('navigate to Wallet', async ({ page }) => {
    const wallet = page.getByRole('button', { name: 'Wallet' });

await expect(wallet).toBeVisible();
await wallet.click();

   await page.waitForURL(/wallet/, { timeout: 30000 });
    await expect(page.getByText('Portfolio Value')).toBeVisible();
  });

  test('navigate to VIP', async ({ page }) => {
    await page.getByText('VIP').click();

    await expect(page).toHaveURL(/vip/);
   await expect(page.getByText('Starter').first()).toBeVisible();
  });

});
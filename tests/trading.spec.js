'use strict';

const { test, expect } = require('@playwright/test');

test.describe('Trading Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto('/trade');

    const isLogin = await page.getByText('Log In').isVisible().catch(() => false);
    if (isLogin) {
      throw new Error(' Not authenticated');
    }
  });

  test('trade page loads', async ({ page }) => {
    await expect(page.getByText('All Cryptocurrencies')).toBeVisible();
  });

  test('table columns visible', async ({ page }) => {
    const columns = ['Asset', 'Price', '24h Change', 'High', 'Low'];

    for (const col of columns) {
      await expect(
        page.getByRole('columnheader', { name: col })
      ).toBeVisible();
    }
  });

  test('crypto data is populated', async ({ page }) => {
    const rows = page.locator('table tbody tr');

    await expect(rows.first()).toBeVisible();

    const count = await rows.count();
    expect(count).toBeGreaterThan(1);
  });

});
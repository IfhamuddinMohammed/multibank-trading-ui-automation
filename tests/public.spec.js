const { test, expect } = require('@playwright/test');

test.describe('Public Pages', () => {

  test('homepage loads', async ({ page }) => {
    await page.goto('https://mb.io/en-AE');

    await expect(
      page.getByRole('heading', { name: 'Crypto for everyone' })
    ).toBeVisible();
  });

  test('explore page loads', async ({ page }) => {
    await page.goto('https://mb.io/en-AE/explore');

    await expect(
      page.getByRole('heading', { name: 'Markets at your fingertips' })
    ).toBeVisible();
  });

  test('company page loads', async ({ page }) => {
    await page.goto('https://mb.io/en-AE/company');

    await expect(
      page.getByRole('heading', { name: 'Why MultiBank Group?' })
    ).toBeVisible();
  });

});
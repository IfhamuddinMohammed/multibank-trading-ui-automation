'use strict';

const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');

/**
 * Link Validation & Page Transitions
 *
 * IMPORTANT:
 * - Public site (mb.io) → Smart download link (redirects to App Store / Play Store)
 * - Authenticated dashboard (trade.mb.io) → QR only
 */

// PUBLIC FLOW
test.describe('Download Links — Public (Guest Flow)', () => {

  test('Download button redirects to App Store or Play Store', async ({ page }) => {
    await page.goto('https://mb.io/en-AE', { waitUntil: 'domcontentloaded' });

    const downloadBtn = page.getByRole('link', { name: /Download the app/i });

    await expect(downloadBtn).toBeVisible();

    // validate smart link 
    const href = await downloadBtn.getAttribute('href');
    expect(href).toContain('go.link');

    const [newPage] = await Promise.all([
      page.waitForEvent('popup'),
      downloadBtn.click(),
    ]);

    await newPage.waitForLoadState('domcontentloaded');

    const url = newPage.url();

    expect(
      url.includes('apps.apple.com') ||
      url.includes('play.google.com') ||
      url.includes('go.link'),
      `Expected redirect to App Store or Play Store, but got: ${url}`
    ).toBeTruthy();
  });

});


// AUTH FLOW
test.describe('Download Section — Authenticated (Dashboard)', () => {

  test('QR code is visible for app download after login', async ({ page }) => {
    const homePage = new HomePage(page);
    await homePage.navigate();

    // ensuring user is actually logged in
    const isLoginPage = await page.getByText('Log In').isVisible().catch(() => false);

    if (isLoginPage) {
      throw new Error('Not authenticated. Run: npm run auth:save');
    }

    await expect(page.getByText('Download mb.io App')).toBeVisible();
    await expect(page.getByRole('img', { name: 'QR Code' })).toBeVisible();
  });

});


// NAVIGATION FLOW (AUTH REQUIRED)
test.describe('Page Transitions', () => {

  test('Home → Explore → Home navigation works correctly', async ({ page }) => {
    await page.goto('/');

    const isLoginPage = await page.getByText('Log In').isVisible().catch(() => false);
    if (isLoginPage) {
      throw new Error('Not authenticated. Run: npm run auth:save');
    }

    await expect(page.getByText('Portfolio Value').first()).toBeVisible();

    await page.getByRole('link', { name: 'Explore' }).click();

    await expect(page).toHaveURL(/\/explore/);
    await expect(page.getByText('Trending').first()).toBeVisible();

    await page.getByRole('link', { name: 'Home' }).click();

    await expect(page).toHaveURL('/');
    await expect(page.getByText('Portfolio Value').first()).toBeVisible();
  });

  test('Explore search bar accepts input', async ({ page }) => {
    await page.goto('/explore');

    const isLoginPage = await page.getByText('Log In').isVisible().catch(() => false);
    if (isLoginPage) {
      throw new Error('Explore requires auth. Run: npm run auth:save');
    }

    const search = page.getByRole('searchbox');

    await expect(search).toBeVisible();
    await search.fill('BTC');

    await expect(search).toHaveValue('BTC');
  });

});
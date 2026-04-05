'use strict';

const { expect } = require('@playwright/test');

class BasePage {
  constructor(page) {
    this.page = page;
  }

  async navigate(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });

    // AUTH GUARD (only if AUTH=true)
    if (process.env.AUTH === 'true') {
      const isLoginPage = await this.page.getByText('Log In').isVisible().catch(() => false);

      if (isLoginPage) {
        throw new Error('Not authenticated. Run: npm run auth:save');
      }
    }

    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async waitForVisible(locator, timeout = 20000) {
    await expect(locator).toBeVisible({ timeout });
  }

  async click(locator) {
    // safer click (to handle re-render issues)
    await expect(locator).toBeVisible();
    await locator.click();
  }

  async getUrl() {
    return this.page.url();
  }
}

module.exports = { BasePage };
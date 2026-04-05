'use strict';

const { BasePage } = require('./BasePage');
const { DataLoader } = require('../utils/DataLoader');

const content = DataLoader.content();

class HomePage extends BasePage {
  constructor(page) {
    super(page);
  
    this.portfolioValue = page.getByText(content.home.portfolioLabel).first();

    this.cryptoPricesHeading = page.getByRole('heading', {
      name: content.home.cryptoPricesHeading,
    });

    this.getTab = (name) => page.getByRole('button', { name });

    this.depositBanner = page.getByText('Deposit Funds');
    this.starterBanner = page.getByText('Starter');

    this.downloadHeading = page.getByText(content.downloadApp.heading);

    this.qrCode = page.getByRole('img', {
      name: content.downloadApp.qrCodeAlt,
    });

    this.appStoreLink = page.locator('a[href*="apps.apple.com"]');
    this.googlePlayLink = page.locator('a[href*="play.google.com"]');
  }

  async navigate() {
    await super.navigate('/');

    // This now works correctly
    await this.waitForVisible(this.portfolioValue);
  }
}

module.exports = { HomePage };
'use strict';

const { BasePage } = require('./BasePage');

class VipPage extends BasePage {
  constructor(page) {
    super(page);

    // Current tier section
    this.starterLabel  = page.getByText('Starter').first();
    this.buyMbgButton  = page.getByRole('button', { name: 'Buy MBG' })
                             .or(page.getByRole('link', { name: 'Buy MBG' }))
                             .first();

    // Next Tiers heading and table
    this.nextTiersHeading = page.getByText('Next Tiers').first();

    // Right panel
    this.downloadSection  = page.getByText('Download mb.io App').first();
    this.mbgPriceTicker   = page.getByText('MultiBank Group').first();
  }

  async navigate() {
    await super.navigate('/vip');
    await this.waitForVisible(this.starterLabel);
  }
}

module.exports = { VipPage };

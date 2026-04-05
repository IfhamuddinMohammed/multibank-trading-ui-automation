'use strict';

const { BasePage } = require('./BasePage');
const { DataLoader } = require('../utils/DataLoader');

const trading = DataLoader.trading();

class TradePage extends BasePage {
  constructor(page) {
    super(page);

    this.heading = page.getByRole('heading', {
      name: trading.pageHeading,
    });

    this.subtext = page.getByText(trading.pageSubtext);

    this.table = page.getByRole('table');

    this.getSymbol = (symbol) =>
      this.table.getByText(symbol, { exact: true });

    this.searchBar = page.getByRole('searchbox');
  }

  async navigate() {
    await super.navigate('/trade');
    await this.waitForVisible(this.heading);
  }
}

module.exports = { TradePage };
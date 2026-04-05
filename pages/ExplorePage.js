'use strict';

const { BasePage } = require('./BasePage');
const { DataLoader } = require('../utils/DataLoader');

const content = DataLoader.content();

class ExplorePage extends BasePage {
  constructor(page) {
    super(page);

    this.trending = page.getByRole('heading', {
      name: content.explore.trendingHeading,
    });

    this.topGainers = page.getByRole('heading', {
      name: content.explore.topGainersHeading,
    });

    this.topLosers = page.getByRole('heading', {
      name: content.explore.topLosersHeading,
    });

    this.searchBar = page.getByRole('searchbox');
  }

  async navigate() {
    await super.navigate('/explore');
    await this.waitForVisible(this.trending);
  }
}

module.exports = { ExplorePage };
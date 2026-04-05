'use strict';

const { BasePage } = require('./BasePage');
const { DataLoader } = require('../utils/DataLoader');

const navData = DataLoader.navigation();

class SidebarPage extends BasePage {
  constructor(page) {
    super(page);
  }

  getNavItem(label) {
    return this.page
      .getByRole('link', { name: label })
      .or(this.page.getByRole('button', { name: label }));
  }

  async assertNavItemVisible(label) {
    await this.waitForVisible(this.getNavItem(label));
  }

  async clickNav(label) {
    const item = this.getNavItem(label);
    const route = navData.sidebarItems.find(i => i.label === label)?.expectedUrlPath;

    if (route) {
      await Promise.all([
        this.page.waitForURL(`**${route}`),
        item.click(),
      ]);
    } else {
      await item.click();
    }
  }
}

module.exports = { SidebarPage };
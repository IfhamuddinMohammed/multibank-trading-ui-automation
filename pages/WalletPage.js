'use strict';

const { BasePage } = require('./BasePage');

// Models the /wallet page.
// From screenshots: Portfolio Value at top, Deposit button, empty state message,
// time filters (7D, 1M, 6M etc.), Transactions panel on the right.
class WalletPage extends BasePage {
  constructor(page) {
    super(page);

    this.portfolioValueLabel = page.getByText('Portfolio Value').first();

    // Deposit is a link styled as a button (yellow CTA)
    this.depositButton = page.getByRole('link', { name: 'Deposit' })
                             .or(page.getByRole('button', { name: 'Deposit' }))
                             .first();

    // Empty state — visible for a fresh account
    this.emptyPortfolioMsg = page.getByText('Your portfolio is empty!').first();

    // Transactions panel on the right
    this.transactionsLabel = page.getByText('Transactions').first();
    this.noTransactionsMsg = page.getByText('No transactions').first();

    // Download section (also appears on wallet page right panel)
    this.downloadSection = page.getByText('Download mb.io App').first();
  }

  async navigate() {
    await super.navigate('/wallet');
    await this.waitForVisible(this.portfolioValueLabel);
  }
}

module.exports = { WalletPage };

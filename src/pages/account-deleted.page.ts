import { BasePage, expect } from './base.page';

export class AccountDeletedPage extends BasePage {
  readonly heading = this.page.locator('[data-qa="account-deleted"]');
  readonly continueButton = this.page.locator('[data-qa="continue-button"]');

  async expectAccountDeleted(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.heading).toContainText(/account deleted!/i);
    await expect(this.continueButton).toBeVisible();
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }
}

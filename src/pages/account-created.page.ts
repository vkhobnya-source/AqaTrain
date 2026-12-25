import { BasePage, expect } from './base.page';

export class AccountCreatedPage extends BasePage {
  readonly heading = this.page.locator('[data-qa="account-created"]');
  readonly continueButton = this.page.locator('[data-qa="continue-button"]');

  async expectAccountCreated(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.heading).toContainText(/account created!/i);
    await expect(this.continueButton).toBeVisible();
  }

  async clickContinue(): Promise<void> {
    await this.continueButton.click();
  }
}

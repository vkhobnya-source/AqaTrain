import { expect, Locator, Page } from '@playwright/test';

/**
 * Shared header navigation (present on every page of automationexercise.com).
 */
export class HeaderComponent {
  readonly root: Locator;
  readonly signupLoginLink: Locator;
  readonly loggedInAsLabel: Locator;
  readonly deleteAccountLink: Locator;
  readonly logoutLink: Locator;

  constructor(private readonly page: Page) {
    this.root = page.locator('#header');
    this.signupLoginLink = this.root.locator('a[href="/login"]');
    this.loggedInAsLabel = this.root.locator('a', { hasText: 'Logged in as' });
    this.deleteAccountLink = this.root.locator('a[href="/delete_account"]');
    this.logoutLink = this.root.locator('a[href="/logout"]');
  }

  async clickSignupLogin(): Promise<void> {
    await this.signupLoginLink.click();
  }

  async expectLoggedInAs(username: string): Promise<void> {
    await expect(this.loggedInAsLabel).toBeVisible();
    await expect(this.loggedInAsLabel).toContainText(`Logged in as ${username}`);
  }

  async expectLoggedOut(): Promise<void> {
    await expect(this.signupLoginLink).toBeVisible();
    await expect(this.loggedInAsLabel).toHaveCount(0);
  }

  async clickDeleteAccount(): Promise<void> {
    await this.deleteAccountLink.click();
  }

  async clickLogout(): Promise<void> {
    await this.logoutLink.click();
  }
}

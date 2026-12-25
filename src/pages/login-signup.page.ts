import { BasePage, expect } from './base.page';

export class LoginSignupPage extends BasePage {
  readonly newUserSignupHeading = this.page.getByRole('heading', { name: 'New User Signup!' });
  readonly loginHeading = this.page.getByRole('heading', { name: 'Login to your account' });

  readonly signupNameInput = this.page.locator('[data-qa="signup-name"]');
  readonly signupEmailInput = this.page.locator('[data-qa="signup-email"]');
  readonly signupButton = this.page.locator('[data-qa="signup-button"]');

  readonly loginEmailInput = this.page.locator('[data-qa="login-email"]');
  readonly loginPasswordInput = this.page.locator('[data-qa="login-password"]');
  readonly loginButton = this.page.locator('[data-qa="login-button"]');

  readonly signupError = this.page.locator('.signup-form p');

  async expectNewUserSignupVisible(): Promise<void> {
    await expect(this.newUserSignupHeading).toBeVisible();
  }

  async expectLoginVisible(): Promise<void> {
    await expect(this.loginHeading).toBeVisible();
  }

  async startSignup(name: string, email: string): Promise<void> {
    await this.signupNameInput.fill(name);
    await this.signupEmailInput.fill(email);
    await this.signupButton.click();
  }

  async login(email: string, password: string): Promise<void> {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }
}

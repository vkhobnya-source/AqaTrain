import { test as base } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginSignupPage } from '../pages/login-signup.page';
import { SignupPage } from '../pages/signup.page';
import { AccountCreatedPage } from '../pages/account-created.page';
import { AccountDeletedPage } from '../pages/account-deleted.page';

type Pages = {
  homePage: HomePage;
  loginSignupPage: LoginSignupPage;
  signupPage: SignupPage;
  accountCreatedPage: AccountCreatedPage;
  accountDeletedPage: AccountDeletedPage;
};

export const test = base.extend<Pages>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  loginSignupPage: async ({ page }, use) => {
    await use(new LoginSignupPage(page));
  },
  signupPage: async ({ page }, use) => {
    await use(new SignupPage(page));
  },
  accountCreatedPage: async ({ page }, use) => {
    await use(new AccountCreatedPage(page));
  },
  accountDeletedPage: async ({ page }, use) => {
    await use(new AccountDeletedPage(page));
  },
});

export { expect } from '@playwright/test';

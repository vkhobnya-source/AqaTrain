import { IWorldOptions, World, setWorldConstructor } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium } from '@playwright/test';
import { HomePage } from '../../src/pages/home.page';
import { LoginSignupPage } from '../../src/pages/login-signup.page';
import { SignupPage } from '../../src/pages/signup.page';
import { AccountCreatedPage } from '../../src/pages/account-created.page';
import { AccountDeletedPage } from '../../src/pages/account-deleted.page';
import type { RegistrationUser } from '../../src/data/user.data';

/**
 * Cucumber World — аналог фикстур Playwright Test, только вручную:
 * здесь нужно самим создать браузер, контекст, страницу и все Page Objects.
 */
export class CustomWorld extends World {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;

  homePage!: HomePage;
  loginSignupPage!: LoginSignupPage;
  signupPage!: SignupPage;
  accountCreatedPage!: AccountCreatedPage;
  accountDeletedPage!: AccountDeletedPage;

  user!: RegistrationUser;

  constructor(options: IWorldOptions) {
    super(options);
  }

  async init(): Promise<void> {
    const headless = process.env.HEADED !== 'true';
    this.browser = await chromium.launch({ headless });
    this.context = await this.browser.newContext({
      baseURL: process.env.BASE_URL ?? 'https://automationexercise.com',
    });
    this.page = await this.context.newPage();

    this.homePage = new HomePage(this.page);
    this.loginSignupPage = new LoginSignupPage(this.page);
    this.signupPage = new SignupPage(this.page);
    this.accountCreatedPage = new AccountCreatedPage(this.page);
    this.accountDeletedPage = new AccountDeletedPage(this.page);
  }

  async close(): Promise<void> {
    await this.context?.close();
    await this.browser?.close();
  }
}

setWorldConstructor(CustomWorld);

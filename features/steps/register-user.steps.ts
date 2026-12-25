import { Given, Then, When } from '@cucumber/cucumber';
import type { CustomWorld } from '../support/world';
import { createRegistrationUser } from '../../src/data/user.data';

/**
 * В Playwright Test шаги пишутся прямо в тесте и могут обращаться к фикстурам.
 * В Cucumber каждый шаг Gherkin нужно отдельно связать со step definition
 * и прокинуть состояние через World.
 */

Given('I am on the Automation Exercise home page', async function (this: CustomWorld) {
  await this.homePage.open();
});

Given('the home page is visible', async function (this: CustomWorld) {
  await this.homePage.expectLoaded();
});

When('I click on {string}', async function (this: CustomWorld, linkText: string) {
  switch (linkText) {
    case 'Signup / Login':
      await this.homePage.header.clickSignupLogin();
      break;
    case 'Create Account':
      await this.signupPage.createAccount();
      break;
    case 'Delete Account':
      await this.homePage.header.clickDeleteAccount();
      break;
    default:
      throw new Error(`Unknown link/button: "${linkText}"`);
  }
});

Then('{string} is visible', async function (this: CustomWorld, text: string) {
  switch (text) {
    case 'New User Signup!':
      await this.loginSignupPage.expectNewUserSignupVisible();
      break;
    case 'ENTER ACCOUNT INFORMATION':
      await this.signupPage.expectLoaded();
      break;
    case 'ACCOUNT CREATED!':
      await this.accountCreatedPage.expectAccountCreated();
      break;
    case 'ACCOUNT DELETED!':
      await this.accountDeletedPage.expectAccountDeleted();
      break;
    default:
      throw new Error(`No visibility check is implemented for "${text}"`);
  }
});

When('I sign up with a new unique user', async function (this: CustomWorld) {
  this.user = createRegistrationUser();
  await this.attach(
    JSON.stringify({ email: this.user.email, username: this.user.name }, null, 2),
    'application/json',
  );

  await this.loginSignupPage.startSignup(this.user.name, this.user.email);
});

When('I fill the account information', async function (this: CustomWorld) {
  await this.signupPage.fillAccountInformation(this.user);
});

When(
  'I select the {string} checkbox',
  async function (this: CustomWorld, checkboxName: string) {
    switch (checkboxName) {
      case 'Sign up for our newsletter!':
        await this.signupPage.selectNewsletter();
        break;
      case 'Receive special offers from our partners!':
        await this.signupPage.selectSpecialOffers();
        break;
      default:
        throw new Error(`Unknown checkbox: "${checkboxName}"`);
    }
  },
);

When('I fill the address information', async function (this: CustomWorld) {
  await this.signupPage.fillAddressInformation(this.user);
});

When(
  'I click {string} on the account created page',
  async function (this: CustomWorld, buttonText: string) {
    if (buttonText !== 'Continue') {
      throw new Error(`Unknown button: "${buttonText}"`);
    }
    await this.accountCreatedPage.clickContinue();
  },
);

Then('I am logged in as the new user', async function (this: CustomWorld) {
  await this.homePage.header.expectLoggedInAs(this.user.name);
});

When(
  'I click {string} on the account deleted page',
  async function (this: CustomWorld, buttonText: string) {
    if (buttonText !== 'Continue') {
      throw new Error(`Unknown button: "${buttonText}"`);
    }
    await this.accountDeletedPage.clickContinue();
  },
);

Then('the user is logged out', async function (this: CustomWorld) {
  await this.homePage.header.expectLoggedOut();
  await this.attach(await this.page.screenshot(), 'image/png');
});

import { ContentType, Severity } from 'allure-js-commons';
import * as allure from 'allure-js-commons';
import { test } from '../src/fixtures/pages.fixture';
import { createRegistrationUser } from '../src/data/user.data';

test.describe('Automation Exercise', () => {
  test.beforeEach(async () => {
    await allure.epic('Automation Exercise');
    await allure.feature('User account management');
    await allure.story('User registration');
    await allure.severity(Severity.CRITICAL);
    await allure.owner('QA');
    await allure.tag('registration');
    await allure.tms('https://automationexercise.com/test_cases', 'Test Case 1: Register User');
    await allure.description(
      'Test Case 1: Register User — ' +
        'https://automationexercise.com/test_cases.\n\n' +
        'The test registers a new unique user, verifies the account is created and the user is logged in, ' +
        'and then deletes the account to leave the environment clean.',
    );
  });

  test('Test Case 1: Register User', async ({
    page,
    homePage,
    loginSignupPage,
    signupPage,
    accountCreatedPage,
    accountDeletedPage,
  }) => {
    const user = createRegistrationUser();
    await allure.parameter('email', user.email);
    await allure.parameter('username', user.name);

    await test.step('2. Navigate to url https://automationexercise.com', async () => {
      await homePage.open();
    });

    await test.step('3. Verify that home page is visible successfully', async () => {
      await homePage.expectLoaded();
    });

    await test.step("4. Click on 'Signup / Login' button", async () => {
      await homePage.header.clickSignupLogin();
    });

    await test.step("5. Verify 'New User Signup!' is visible", async () => {
      await loginSignupPage.expectNewUserSignupVisible();
    });

    await test.step('6. Enter name and email address', async () => {
      await loginSignupPage.signupNameInput.fill(user.name);
      await loginSignupPage.signupEmailInput.fill(user.email);
    });

    await test.step("7. Click 'Signup' button", async () => {
      await loginSignupPage.signupButton.click();
    });

    await test.step("8. Verify that 'ENTER ACCOUNT INFORMATION' is visible", async () => {
      await signupPage.expectLoaded();
    });

    await test.step('9. Fill details: Title, Name, Email, Password, Date of birth', async () => {
      await signupPage.fillAccountInformation(user);
    });

    await test.step("10. Select checkbox 'Sign up for our newsletter!'", async () => {
      if (user.newsletter) {
        await signupPage.selectNewsletter();
      }
    });

    await test.step("11. Select checkbox 'Receive special offers from our partners!'", async () => {
      if (user.specialOffers) {
        await signupPage.selectSpecialOffers();
      }
    });

    await test.step(
      '12. Fill details: First name, Last name, Company, Address, Address2, Country, State, City, Zipcode, Mobile Number',
      async () => {
        await signupPage.fillAddressInformation(user);
      },
    );

    await test.step("13. Click 'Create Account' button", async () => {
      await signupPage.createAccount();
    });

    await test.step("14. Verify that 'ACCOUNT CREATED!' is visible", async () => {
      await accountCreatedPage.expectAccountCreated();
    });

    await test.step("15. Click 'Continue' button", async () => {
      await accountCreatedPage.clickContinue();
    });

    await test.step("16. Verify that 'Logged in as username' is visible", async () => {
      await homePage.header.expectLoggedInAs(user.name);
    });

    await test.step("17. Click 'Delete Account' button", async () => {
      await homePage.header.clickDeleteAccount();
    });

    await test.step("18. Verify that 'ACCOUNT DELETED!' is visible and click 'Continue' button", async () => {
      await accountDeletedPage.expectAccountDeleted();
      await accountDeletedPage.clickContinue();
    });

    await test.step('Post-condition: verify that the user is logged out', async () => {
      await homePage.header.expectLoggedOut();
    });

    await allure.attachment(
      'Final page after account deletion',
      await page.screenshot(),
      ContentType.PNG,
    );
  });
});

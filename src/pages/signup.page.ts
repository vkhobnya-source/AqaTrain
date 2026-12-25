import { BasePage, expect } from './base.page';
import type { RegistrationUser } from '../data/user.data';
import type { Locator } from '@playwright/test';

/**
 * "Enter Account Information" page shown after submitting the signup form.
 */
export class SignupPage extends BasePage {
  readonly heading = this.page.locator('.login-form h2', { hasText: /enter account information/i });
  readonly addressInformationHeading = this.page.locator('.login-form h2', {
    hasText: /address information/i,
  });

  readonly titleMrRadio = this.page.locator('#id_gender1');
  readonly titleMrsRadio = this.page.locator('#id_gender2');

  readonly nameInput = this.page.locator('[data-qa="name"]');
  readonly emailInput = this.page.locator('[data-qa="email"]');
  readonly passwordInput = this.page.locator('[data-qa="password"]');

  readonly daysSelect = this.page.locator('[data-qa="days"]');
  readonly monthsSelect = this.page.locator('[data-qa="months"]');
  readonly yearsSelect = this.page.locator('[data-qa="years"]');

  readonly newsletterCheckbox = this.page.locator('#newsletter');
  readonly specialOffersCheckbox = this.page.locator('#optin');

  readonly firstNameInput = this.page.locator('[data-qa="first_name"]');
  readonly lastNameInput = this.page.locator('[data-qa="last_name"]');
  readonly companyInput = this.page.locator('[data-qa="company"]');
  readonly addressInput = this.page.locator('[data-qa="address"]');
  readonly address2Input = this.page.locator('[data-qa="address2"]');
  readonly countrySelect = this.page.locator('[data-qa="country"]');
  readonly stateInput = this.page.locator('[data-qa="state"]');
  readonly cityInput = this.page.locator('[data-qa="city"]');
  readonly zipcodeInput = this.page.locator('[data-qa="zipcode"]');
  readonly mobileNumberInput = this.page.locator('[data-qa="mobile_number"]');

  readonly createAccountButton = this.page.locator('[data-qa="create-account"]');

  async expectLoaded(): Promise<void> {
    await expect(this.heading).toBeVisible();
    await expect(this.addressInformationHeading).toBeVisible();
  }

  async fillAccountInformation(user: RegistrationUser): Promise<void> {
    await this.selectTitle(user.title);

    // The name and email are pre-filled from the signup form, fill them explicitly
    // to make sure the values match the test data.
    await this.nameInput.fill(user.name);
    await expect(this.emailInput).toHaveValue(user.email);
    await this.passwordInput.fill(user.password);

    await this.daysSelect.selectOption(user.birthDay);
    await this.monthsSelect.selectOption(user.birthMonth);
    await this.yearsSelect.selectOption(user.birthYear);
  }

  private async selectTitle(title: RegistrationUser['title']): Promise<void> {
    const radio = title === 'Mr' ? this.titleMrRadio : this.titleMrsRadio;
    const label = this.page.locator(`label[for="${title === 'Mr' ? 'id_gender1' : 'id_gender2'}"]`);

    // The real radio input is hidden by the uniform.js styling, so click its label.
    await label.click();
    await expect(radio).toBeChecked();
  }

  async selectNewsletter(): Promise<void> {
    await this.checkCheckbox(this.newsletterCheckbox, 'newsletter');
  }

  async selectSpecialOffers(): Promise<void> {
    await this.checkCheckbox(this.specialOffersCheckbox, 'optin');
  }

  private async checkCheckbox(checkbox: Locator, labelText: string): Promise<void> {
    if (await checkbox.isChecked()) {
      return;
    }
    // The real checkbox is hidden by the uniform.js styling, so click its label.
    await this.page.locator(`label[for="${labelText}"]`).click();
    await expect(checkbox).toBeChecked();
  }

  async fillAddressInformation(user: RegistrationUser): Promise<void> {
    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.addressInput.fill(user.address);
    await this.address2Input.fill(user.address2);
    await this.countrySelect.selectOption({ label: user.country });
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileNumberInput.fill(user.mobileNumber);
  }

  async createAccount(): Promise<void> {
    await this.createAccountButton.click();
  }
}

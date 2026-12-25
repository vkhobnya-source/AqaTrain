# Cucumber-версия Test Case 1 — только как пример для сравнения с Playwright Test.
# Подробности и выводы — в README.md, раздел «Почему Playwright Test, а не Cucumber».

@registration
Feature: User registration

  Scenario: Test Case 1: Register User
    Given I am on the Automation Exercise home page
    And the home page is visible
    When I click on "Signup / Login"
    Then "New User Signup!" is visible
    When I sign up with a new unique user
    Then "ENTER ACCOUNT INFORMATION" is visible
    When I fill the account information
    And I select the "Sign up for our newsletter!" checkbox
    And I select the "Receive special offers from our partners!" checkbox
    And I fill the address information
    When I click on "Create Account"
    Then "ACCOUNT CREATED!" is visible
    When I click "Continue" on the account created page
    Then I am logged in as the new user
    When I click on "Delete Account"
    Then "ACCOUNT DELETED!" is visible
    When I click "Continue" on the account deleted page
    Then the user is logged out

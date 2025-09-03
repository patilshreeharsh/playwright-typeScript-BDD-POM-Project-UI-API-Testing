@login
Feature: Verify Login Functionality
  As a user, I want to log in to the application so that I can access my account only idf I provide valid credentials.

  Scenario: User is able to Login with valid credentials
    Given I nevigate to "https://ecommerce-playground.lambdatest.io/"
    And I click on "My Account" link
    And I click on "Login" link
    And I enter email as "patilshreeharsh@gmail.com"
    And I enter password as "pass@123"
    When I click on "Login" button
    Then I shoud verify url contains "route=account/account"

  Scenario Outline: user is not able to login with invalid credentials eg. "<email>" and "<password>"
    Given I nevigate to "https://ecommerce-playground.lambdatest.io/"
    And I click on "My Account" link
    And I click on "Login" link
    And I enter email as "<email>"
    And I enter password as "<password>"
    When I click on "Login" button
    Then I should see a warning message saying "Warning: No match for E-Mail Address and/or Password."
    And I should verify url contains "route=account/login"

    Examples:
      | email                  | password  |
      | daarewrwer@mail.com    | pass@123  |
      | fwefertret@mail.com    | sdf@12345 |
      | fdsfgseye@mail.com     | 12345     |
      | qweqrqewrqewr@mail.com | pass@123  |

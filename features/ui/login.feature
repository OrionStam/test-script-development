@ui @login @FE001
Feature: Login - as a user I want to login with valid credentials and not be able to log with not valid 

@FE001_01
  Scenario: FE001_01 User logs in with valid credentials
    Given I navigate to the login page
    And Login page is displayed
    When I login with a user
      | username | password    |
      | student  | Password123 |
    When I click the login button
    Then I should see the dashboard page

@FE001_02
  Scenario: FE001_02 User cannot login with invalid username
    Given I navigate to the login page
    And Login page is displayed
    When I login with a user
      | username  | password    |
      | notValidUser | Password123 |
    When I click the login button
    Then I should see an invalid username error

@FE001_03
  Scenario: FE001_03 User cannot login with invalid password
    Given I navigate to the login page
    And Login page is displayed
    When I login with a user
      | username  | password    |
      | wrongUser | Password23 |
    When I click the login button
    Then I should see an invalid password error

@FE001_03
  Scenario: User cannot login with invalid username
    Given I navigate to the login page
    And Login page is displayed
    When I login with a user
      | username  | password    |
      | student | Password23 |
    When I click the login button
    Then I should see an invalid password error
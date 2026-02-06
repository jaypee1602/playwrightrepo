@smoke @login
Feature: User Login
  As a user
  I want to login to the application
  So that I can access my dashboard

  Scenario: Successful login with valid credentials
    Given User is on the login page
    When User logs in with valid credentials
    Then User should see the dashboard

  @negative
  Scenario: Login fails with invalid credentials
    Given User is on the login page
    When User logs in with invalid credentials
    Then User should see an error message

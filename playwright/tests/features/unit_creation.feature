@smoke @unit-creation
Feature: Unit Creation
  As a property manager
  I want to create new units
  So that I can manage properties

  Background:
    Given User is logged in as a valid user
    And User is on the dashboard

  Scenario Outline: TC-001 - Create company unit with bank import (API approach)
    When User creates a company unit with name "<companyName>"
    And User initiates bank import
    Then User should see unit "<companyName>" created successfully
    ##TODO (NICE TO HAVE): DB assertion to verify bank import record created correctly
    ##EXAMPLE: Then bank import record should exist in DB with companyName "<companyName>" and status "Pending??"

    Examples:
      | companyName |
      | QA GmbH     |

  #TODO: TC-002

  Scenario: TC-003 - Create person unit
    When User creates a person unit with details:
      | firstName | lastName | birthDate  |
      | Test      | User     | 01.01.1990 |
    Then User should see "Company No Bank" displayed
    ##NOTE: Original test expected "Company No Bank" text - verify this is correct behavior
    ##TODO (NICE TO HAVE): DB assertion to verify person unit created with correct details
    ##EXAMPLE: Then person unit should exist in DB with firstName "Test", lastName "User", and birthDate "01.01.1990"

  Scenario: TC-004 - Create property unit
    When User creates a property unit with name "Test property"
    Then User should see property "Test property" created successfully
    ##TODO (NICE TO HAVE): DB assertion to verify property unit created with correct name
    ##EXAMPLE: Then property unit should exist in DB with name "Test property"

  # this negative test case is an example of a scenario that could be added to cover validation logic for required fields - adjust details as needed based on actual application behavior
  @negative
  Scenario: Cannot create unit with missing required fields
    When User tries to create a unit without required fields
    Then User should see validation errors

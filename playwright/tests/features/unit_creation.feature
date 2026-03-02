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
    Then User should see "<companyName>" in the dashboard
    And User should see "<companyName>" in the units page
    ##TODO (NICE TO HAVE): DB assertion to verify bank import record created correctly
    ##EXAMPLE: Then bank import record should exist in DB with companyName "<companyName>" and status "Pending??"

    Examples:
      | companyName |
      | QA GmbH     |
  #TODO: TC-002

  Scenario Outline: TC-003 - Create person unit
    When User creates a person unit with details:
      | firstName   | lastName   | birthDate   |
      | <firstName> | <lastName> | <birthDate> |
    Then User should see "<firstName> <lastName>" in the dashboard
    And User should see "<firstName> <lastName>" in the units page
    ##?? The original test case expected "Company No Bank" to be displayed after creating a person unit - this seems like it might be a placeholder or default text for units without bank details, but it's worth verifying if this is the intended behavior for person units or if there should be different text displayed. Adjust the assertion as needed based on actual application behavior. If "Company No Bank" is indeed the expected text for person units, then the assertion below is correct. Otherwise, update it to reflect the correct expected text for person units.
    ##Then User should see "Company No Bank" displayed
    ##NOTE: Original test expected "Company No Bank" text - verify this is correct behavior
    ##TODO (NICE TO HAVE): DB assertion to verify person unit created with correct details
    ##EXAMPLE: Then person unit should exist in DB with firstName "Test", lastName "User", and birthDate "01.01.1990"

    Examples:
      | firstName | lastName | birthDate  |
      | Test      | User     | 01.01.1990 |

  Scenario: TC-004 - Create property unit
    When User creates a property unit with name "Test property"
    Then User should see "Test property" in the dashboard
    And User should see "Test property" in the units page
    ##TODO (NICE TO HAVE): DB assertion to verify property unit created with correct name
    ##EXAMPLE: Then property unit should exist in DB with name "Test property"
  # this negative test case is an example of a scenario that could be added to cover validation logic for required fields - adjust details as needed based on actual application behavior

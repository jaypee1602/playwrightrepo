@smoke @unit-creation
Feature: Unit Creation
  As a property manager
  I want to create new units
  So that I can manage properties

  Background:
    Given User is logged in as a valid user
    And User is on the dashboard

  Scenario Outline: TC-001 - Unit Creation "Wizard" Full Flow (Create company unit with bank import)
    When User creates a company unit with name "<companyName>"
    And User finishes unit creation "with" bank import
    Then User should see "<companyName>" in the dashboard
    And User should see "<companyName>" in the units page
    And User should see imported bank correctly assigned to unit in the bank account details page
    #TODO DELETE UNIT AFTER

    Examples:
      | companyName      |
      | QA GmbH          |

  Scenario Outline: TC-002 - Unit Creation "Wizard" (Create person unit without bank import)
    When User creates a person unit with details:
      | firstName   | lastName   | birthDate   |
      | <firstName> | <lastName> | <birthDate> |
    And User finishes unit creation "without" bank import
    Then User should see "<firstName> <lastName>" in the dashboard
    And User should see "<firstName> <lastName>" in the units page
    And User should see imported bank correctly assigned to unit in the bank account details page

    Examples:
      | firstName | lastName | birthDate  |
      | Test     | User     | 01.01.1990 |

  Scenario: TC - Unit Creation "Wizard" (Create property unit without bank import)
    When User creates a property unit with name "Test property"
    And User finishes unit creation "without" bank import
    Then User should see "Test property" in the dashboard
    And User should see "Test property" in the units page
    And User should see imported bank correctly assigned to unit in the bank account details page

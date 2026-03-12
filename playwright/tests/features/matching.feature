@smoke @matching
Feature: Matching
  As a user
  I want to match bank transactions with uploaded documents
  So that I can manage and reconcile financial transactions for my units

  Background:
    Given User is logged in as a valid user
    And User is on the dashboard

  @debug
  Scenario: TC-012 - Matching - Create transaction assignment
    Given User navigates to "bankAccounting"
    When User selects a "<type>" transaction receipt from unit "Mushni Testing"
    And User assigns a receipt to a "<type>" bank transaction
    Then Every matched transaction and receipt should disappear from the unallocated lists
    And Both matched transactions appear in the matched list

    Examples:
      | type     |
      | negative |
      | positive |

  Scenario: TC-013 - Automatic Matching
    #Given I have one negative transaction and one positive transaction in bank transactions
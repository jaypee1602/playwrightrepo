@smoke @payment-methods
Feature: Payment Methods
  As a property manager
  I want to manage bank accounts in the Finance section
  So that I can view, configure and assign aliases to imported bank accounts

  Background:
    Given User is logged in as a valid user
    And User is on the dashboard

  Scenario: TC-003 - Payment Methods (Bankverbindungen)
    When User navigates to "bankAccounts"
    And User assign an alias to an imported bank account
    And User change the unit assignment of an imported bank account
    And User confirms the reassignment
    Then The imported bank account should have the new alias, unit assignment and last update timestamp
    And All bank accounts should be listed correctly
    And Alias is used in the depot page
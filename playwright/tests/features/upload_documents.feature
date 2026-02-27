@smoke @upload
Feature: Document Upload
  As a user
  I want to upload and process invoices
  So that I can manage incoming invoices for my units

  Background:
    Given User is logged in as a valid user

  Scenario: TC-005 - Upload and process incoming invoice
    When User uploads invoice file "invoice1.png" for unit "Company Unit"
    And User selects category "incomingInvoice"
    And User selects or creates company partner "Partner 1"
    And User fills "incoming" invoice metadata with number "001" for today
    And User fills entry with 19% VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "500"
    And User completes and releases payment
    #Then User should see payment released successfully
    ##TODO: DB assertion to verify invoice record created with correct metadata and status

  Scenario: TC-006 - Upload incoming invoice with reverse charge
    When User uploads invoice file "invoice1.png" for unit "Company Unit"
    And User selects category "incomingInvoice"
    And User selects or creates company partner "Partner 1"
    And User fills "incoming" invoice metadata with number "002" for today
    And User fills entry with 19% VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "300"
    And User completes and releases payment
    #Then User should see payment released successfully
    ##TODO: Add specific reverse charge assertions/validations

  Scenario: TC-007 - Upload outgoing invoice
    When User uploads invoice file "invoice1.png" for unit "Company Unit"
    And User selects category "outgoingInvoice"
    And User selects or creates company partner "Partner 3"
    And User fills "outgoing" invoice metadata with number "003" for today
    And User fills entry with 19% VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "100"
    And User completes and approves matching
    #Then User should see matching approved successfully
    ##TODO: DB assertion to verify outgoing invoice record created

  Scenario: TC-008 - Upload contract wins invoice
    When User uploads invoice file "invoice1.png" for unit "Company Unit"
    And User selects category "contractWinsInvoice"
    And User selects or creates company partner "Partner 4"
    And User fills "contract wins" invoice metadata with number "006" for today
    And User fills entry with 19% VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "80"
    And User completes and approves matching
    #Then User should see other upload page
    ##TODO: DB assertion to verify contract wins invoice record created

  @debug
  Scenario: TC-009 - Upload contract costs invoice
    When User uploads invoice file "invoice1.png" for unit "Company Unit"
    And User selects category "contractCostsInvoice"
    And User selects or creates company partner "Partner 5"
    And User fills invoice metadata with number "006" for today
    And User fills entry with 19% VAT, account "A: Andere Anl. Betriebs/Gesch", amount "90"
    And User completes contract costs and releases payment
    #Then User should see payment released successfully
    ##TODO: DB assertion to verify contract costs invoice record created

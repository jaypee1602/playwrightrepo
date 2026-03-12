@smoke @upload
Feature: Document Upload
  As a user
  I want to upload and process invoices
  So that I can manage incoming invoices for my units

  Background:
    Given User is logged in as a valid user
    And User is on the dashboard

  Scenario: TC-004 - Workflow - Incoming Invoice
    When User uploads invoice file "invoice1.png" for unit "QA GmbH"
    And User selects category "incomingInvoice"
    And User selects or creates company partner "Partner 1"
    And User fills "incoming" invoice metadata with number "001" for today
    And User fills entry with "19%" VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "500"
    And User completes and releases payment
    Then User should see payment released successfully
    #TODO DELETE AFTER ASSERTION: DELETE INVOICE RECORD FROM DB
  
  Scenario: TC-005 - Workflow - Incoming Invoice with Reverse Charge
    When User uploads invoice file "invoice1.png" for unit "QA GmbH"
    And User selects category "incomingInvoice"
    And User selects or creates company partner "Partner 2"
    And User fills "incoming" invoice metadata with number "002" for today
    And User fills entry with "RC 19%" VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "300"
    And User completes and releases payment
    Then User should see payment released successfully
    #TODO DELETE AFTER ASSERTION: DELETE INVOICE RECORD FROM DB

  Scenario: TC-007 - Contract (Wins)
    When User uploads invoice file "invoice1.png" for unit "QA GmbH"
    And User selects category "contractWinsInvoice"
    And User selects or creates company partner "Partner 3"
    And User fills "contract wins" invoice metadata with number "003" for today
    And User fills entry with "19%" VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "80"
    And User completes and approves for "matching"
    Then User should see approved payment successfully
    #TODO DELETE AFTER ASSERTION: DELETE INVOICE RECORD FROM DB

  Scenario: TC-008 - Contract (Costs)
    When User uploads invoice file "invoice1.png" for unit "QA GmbH"
    And User selects category "contractCostsInvoice"
    And User selects or creates company partner "Partner 5"
    And User fills "contract costs" invoice metadata with number "005" for today
    And User fills entry with "19%" VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "90"
    And User completes and approves for "payment"
    Then User should see payment released successfully
    #TODO DELETE AFTER ASSERTION: DELETE INVOICE RECORD FROM DB

  Scenario: TC - Upload outgoing invoice
    When User uploads invoice file "invoice1.png" for unit "QA GmbH"
    And User selects category "outgoingInvoice"
    And User selects or creates company partner "Partner 3"
    And User fills "outgoing" invoice metadata with number "003" for today
    And User fills entry with "19%" VAT, account "Andere Anl. Betriebs/Geschäftsa.", amount "100"
    And User completes and approves for "matching"
    ##TODO: DB assertion to verify outgoing invoice record created

  Scenario: TC-009 - Speedflow - Incoming Invoice
    When User quick uploads invoice file "invoice1.png" with category "incomingInvoice" for unit "QA GmbH"
    And User processes invoice with speedflow with info:
    | partnerName   | invoiceNumber   | amount   | paymentStatus   |
    | <partnerName> | <invoiceNumber> | <amount> | <paymentStatus> |
    Then User should see invoice in the correct page with correct info:
    | paymentStatus   | category          |
    | <paymentStatus> | incomingInvoice   |

    Examples:
      | partnerName   | invoiceNumber   | amount   | paymentStatus   |
      | Partner 11    | 011             | 100      | Paid            |
      | Partner 12    | 012             | 210      | Unpaid          |
    #TODO DELETE AFTER ASSERTION: DELETE INVOICE RECORD FROM DB

  Scenario: TC-010 - Speedflow - Outgoing Invoice
    When User quick uploads invoice file "invoice1.png" with category "outgoingInvoice" for unit "QA GmbH"
    And User processes invoice with speedflow with info:
    | partnerName   | invoiceNumber   | amount   | paymentStatus   |
    | <partnerName> | <invoiceNumber> | <amount> | <paymentStatus> |
    Then User should see invoice in the correct page with correct info:
    | paymentStatus   | category          |
    | <paymentStatus> | outgoingInvoice   |

    Examples:
      | partnerName   | invoiceNumber   | amount   | paymentStatus   |
      | Partner 13    | 013             | 122      | Paid            |
      | Partner 14    | 014             | 245      | Unpaid          |
    #TODO DELETE AFTER ASSERTION: DELETE INVOICE RECORD FROM DB
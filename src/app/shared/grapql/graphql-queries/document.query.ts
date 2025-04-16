import { gql } from 'apollo-angular';

export const UPDATE_DOCUMENT = gql`
  mutation updateDocument($input: UpdateDocumentInput!) {
    updateDocument(input: $input) {
      id
      previouslyPaid
      status
      partner {
        id
      }
    }
  }
`;

export const EN_INVOICE_FROM_DOCUMENT = gql`
  query en16931InvoiceDataFromDocument($documentId: ID!) {
    en16931InvoiceDataFromDocument(documentId: $documentId) {
      seller {
        companyName
        personName
        phone1
        phone2
        email
        ustId1
        ustId2
        taxNumber
        address {
          street
          postalCode
          city
        }
        bankDetails {
          name
          iban
          bic
        }
      }
      buyer {
        companyName
        personName
        phone1
        phone2
        email
        ustId1
        ustId2
        taxNumber
        address {
          street
          postalCode
          city
        }
      }
      details {
        invoiceNumber
        invoiceDate
        deliveryDate
        dueDate
        currency
      }
      lineItems {
        name
        description
        quantity
        netUnitPrice
        taxRate
        taxTotalAmount
        netTotalAmount
      }
      totals {
        netTotal
        tax19PercentTotal
        tax7PercentTotal
        grandTotal
        prePaidTotal
      }
      notes
      taxExemptionNotes {
        productName
        taxExemptionReason
        taxExemptionCode
      }
    }
  }
`;

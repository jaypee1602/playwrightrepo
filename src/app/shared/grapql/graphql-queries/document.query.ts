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
      }
      buyer {
        companyName
      }
      details {
        invoiceNumber
      }
      lineItems {
        name
      }
      notes
      taxExemptionNotes
    }
  }
`;

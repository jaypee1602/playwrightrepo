import { gql } from 'apollo-angular';

export const DOCUMENT_COUNTS = gql`
  {
    documentCounts {
      total
      incomingInvoices
      outgoingInvoices
      importantDocuments
      debitContracts
      creditContracts
    }
  }
`;

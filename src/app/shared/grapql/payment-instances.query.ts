import { gql } from 'apollo-angular';

export const PAYMENT_INSTANCES_QUERY = gql`
  query documentPis($input: PaymentInstanceSearchInput!) {
    paymentInstances(searchInput: $input) {
      edges {
        node {
          id
          type
          status
          dueDate
          statusNote
          validatedDate
          validatedByUserId
          approvedDate
          approvedByUserId
          paid
          financialAccounting {
            totalDueAmount
            matchedAmount
            unmatchedAmount
          }
          document {
            id
            category
            partnerId
            invoiceNumber
            contractNumber
          }
        }
        cursor
      }
      pageInfo {
        hasPreviousPage
        hasNextPage
        startCursor
        endCursor
      }
    }
  }
`;

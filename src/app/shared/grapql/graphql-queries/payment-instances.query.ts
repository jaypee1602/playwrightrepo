import { gql } from 'apollo-angular';

export const CHANGE_REVIEW_STATUS_MUTATION = gql`
  mutation toggleReview($ids: [ID!]!) {
    togglePaymentInstanceReview(ids: $ids) {
      id
      reviewedByUserId
      reviewed
    }
  }
`;

export const PAYMENT_INSTANCE_MONTH = gql`
  query paymentInstanceMonths($unitId: ID!) {
    paymentInstanceMonths(unitId: $unitId)
  }
`;

export const UPDATE_PAYMENT_INSTANCE = gql`
  mutation updatePaymentInstance($input: UpdatePaymentInstanceInput!) {
    updatePaymentInstance(input: $input) {
      id
    }
  }
`;

export const CREATE_PAYMENT_INSTANCE = gql`
  mutation createPaymentInstance($input: CreatePaymentInstanceInput!) {
    createPaymentInstance(input: $input) {
      id
    }
  }
`;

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
          bankAccountId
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
            bankAccountId
            partner {
              id
              name
              company
              bankConnections {
                id
                iban
                preferred
                aliasName
              }
            }
            fileMeta {
              name
            }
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

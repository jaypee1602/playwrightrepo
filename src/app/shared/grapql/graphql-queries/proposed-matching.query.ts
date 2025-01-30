import { gql } from 'apollo-angular';

export const PROPOSED_MATCHINGS = gql`
  query proposedMatchings($searchInput: ProposedMatchingSearchInput) {
    proposedMatchings(searchInput: $searchInput) {
      edges {
        node {
          id
          unitId
          confidence
          paymentInstanceIds
          bankTransactionIds
          rejected
          paymentInstances {
            id
            document {
              id
              unitId
              category
              invoiceNumber
              contractNumber
              partner {
                name
                company
              }
            }
            dueDate
            currency
            type
            financialAccounting {
              totalDueAmount
              unmatchedAmount
              matchedAmount
            }
          }
          bankTransactions {
            id
            purpose
            valueDate
            amount
            counterpart {
              name
            }
            account {
              aliasName
              name
            }
          }
        }
        cursor
      }
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
    }
  }
`;

export const APPROVE_PROPOSED_MATCHINGS = gql`
  mutation approveProposedMatchings($ids: [ID!]!) {
    approveProposedMatchings(ids: $ids) {
      id
    }
  }
`;

export const REJECT_PROPOSED_MATCHINGS = gql`
  mutation rejectProposedMatchings($ids: [ID!]!) {
    rejectProposedMatchings(ids: $ids) {
      id
    }
  }
`;

export const GENERATE_PROPOSALS = gql`
  mutation generateProposedMatchings {
    generateProposedMatchings
  }
`;

import { gql } from 'apollo-angular';

export const MATCHING_MONTHS = gql`
  query matchingMonths($unitId: ID!) {
    matchingMonths(unitId: $unitId)
  }
`;

export const MATCHINGS = gql`
  query matchings($input: MatchingSearchInput) {
    matchings(searchInput: $input) {
      edges {
        node {
          id
          status
          differenceAction
          correctedDifference
          paymentInstances {
            dueDate
            type
            status
            documentId
            id
            document {
              id
              category
              partnerId
              invoiceNumber
            }
            financialAccounting {
              totalDueAmount
              unmatchedAmount
            }
          }
          transactions {
            valueDate
            amount
            purpose
            accountId
            matchingId
            id
            counterpart {
              name
            }
          }
          journalEntries {
            id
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

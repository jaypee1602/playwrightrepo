import { gql } from 'apollo-angular';

export const TRANSACTIONS_QUERY = gql`
  query bankTransactions($input: BankTransactionSearchInput!) {
    bankTransactions(searchInput: $input) {
      edges {
        node {
          id
          matchingId
          transactionAssignId
          accountId
          counterpartId
          categoryId
          amount
          valueDate
          bankBookingDate
          finApiBookingDate
          purpose
          type
          typeCodeZka
          typeCodeSwift
          sepaPurposeCode
          primanota
          isPotentialDuplicate
          isAdjustingEntry
          importDate
          endToEndReference
          compensationAmount
          originalAmount
          differentCreditor
          differentDebtor
          isNew
          status
          counterpart {
            name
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

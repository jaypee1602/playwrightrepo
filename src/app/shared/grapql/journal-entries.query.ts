import { gql } from 'apollo-angular';

export const JOURNAL_ENTRIES_MONTHS = gql`
  query journalEntryMonths($input: DistinctDateInputMonths!) {
    journalEntryMonths(searchInput: $input)
  }
`;

export const JOURNAL_ENTRIES_YEARS = gql`
  query journalEntryYears($input: DistinctDateInputYears!) {
    journalEntryYears(searchInput: $input)
  }
`;
export const JOURNAL_ENTRIES = gql`
  query journalEntries($input: JournalEntrySearchInput!) {
    journalEntries(searchInput: $input) {
      edges {
        node {
          id
          sourceType
          imported
          refObjectId
          paymentInstanceId
          costCenter1Id
          costCenter2Id
          documentDate
          serviceDateStart
          serviceDateEnd
          currency
          preliminaryVatReturnDate
          importContainerId
          exportContainerId
          bookingNote
          belegfeld1
          belegfeld2
          taxDeductionQuota
          taxType
          vatType
          status
          paymentInstance {
            type
            status
            documentId
          }
          creditPositions {
            id
            journalEntryId
            bookingAccountId
            amount
          }
          debitPositions {
            id
            journalEntryId
            bookingAccountId
            amount
          }
          lineItemValues {
            net
            gross
            taxAmount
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

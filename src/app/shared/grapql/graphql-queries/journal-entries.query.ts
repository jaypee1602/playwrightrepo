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
          bookingDate
          belegfeld1
          belegfeld2
          taxDeductionQuota
          taxType
          vatType
          status
          totalDueAmount
          paymentInstance {
            type
            status
            documentId
            id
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

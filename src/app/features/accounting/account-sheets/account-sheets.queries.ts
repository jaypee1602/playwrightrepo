import { gql, TypedDocumentNode } from 'apollo-angular';

export const dataQuery: TypedDocumentNode = gql`
  query journalEntryPositions(
    $searchInput: JournalEntryPositionSearchInput!
    $contraAccountInputaccountNumber: Int
  ) {
    journalEntryPositions(searchInput: $searchInput) {
      pageInfo {
        hasNextPage
        hasPreviousPage
        startCursor
        endCursor
      }
      edges {
        node {
          id
          type
          journalEntryId
          bookingAccountId
          amount
          journalEntry {
            id
            status
            currency
            costCenter1Id
            costCenter2Id
            bookingDate
            documentDate
            serviceDateStart
            serviceDateEnd
            preliminaryVatReturnDate
            taxType
            vatType
            contraAccount(accountNumber: $contraAccountInputaccountNumber) {
              name
              number
            }
            paymentInstance {
              document {
                invoiceNumber
              }
            }
          }
        }
        cursor
      }
    }
  }
`;

export const summeryQuery: TypedDocumentNode = gql`
  query accountingSheetHead($input: AccountingSheetHeadInput!) {
    accountingSheetHead(input: $input) {
      openingBalance
      total
      credit
      debit
    }
  }
`;

export const yearsQuery: TypedDocumentNode = gql`
  query journalEntryYears($input: DistinctDateInputYears!) {
    journalEntryYears(searchInput: $input)
  }
`;

export const monthsQuery: TypedDocumentNode = gql`
  query journalEntryMonths($input: DistinctDateInputMonths!) {
    journalEntryMonths(searchInput: $input)
  }
`;

export const accountsQuery: TypedDocumentNode = gql`
  query getBookingAccountsWithJournalEntries($unitId: ID!) {
    bookingAccountsWithJournalEntries(unitId: $unitId) {
      id
      name
      number
      type
      categoryId
      position
      isBookable
      isAutomatic
      isCompatibleWithTxAssign
      compatibleTaxScenarios {
        possibleTaxTypes
        possibleVatTypes
      }
      accountGroupForEnterpriseUnit
      accountGroupForPersonUnit
      accountGroupForRealEstateUnit
    }
  }
`;

export const journalEntryQuery: TypedDocumentNode = gql`
  query journalEntryById($id: ID!) {
    journalEntryById(id: $id) {
      id
      sourceType
      status
      imported
      unitId
      paymentInstanceId
      paymentInstance {
        id
        dueDate
        statusNote
        validatedByUserId
        validatedDate
        approvedByUserId
        approvedDate
        reviewedByUserId
        reviewed
        paid
        currency
        type
        status
        period
      }
      costCenter1Id
      costCenter2Id
      bookingDate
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
    }
  }
`;

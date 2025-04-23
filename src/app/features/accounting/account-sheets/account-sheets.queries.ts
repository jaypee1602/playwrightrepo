import { gql, TypedDocumentNode } from 'apollo-angular';

export enum DateType {
  USTVA_DATE = 'USTVA_DATE',
  BOOKING_DATE = 'BOOKING_DATE',
  SERVICE_DATE = 'SERVICE_DATE',
  INVOICE_DATE = 'INVOICE_DATE',
}

export enum JournalEntryPositionOrderBy {
  ID = 'ID',
  INVOICE_DATE = 'INVOICE_DATE',
  SERVICE_DATE = 'SERVICE_DATE',
  USTVA_DATE = 'USTVA_DATE',
  AMOUNT = 'AMOUNT',
  TAX_TYPE = 'TAX_TYPE',
  TAX_QUOTA = 'TAX_QUOTA',
  CREDIT_SIDE = 'CREDIT_SIDE',
}

export type DataQueryInput = any & {
  $searchInput: any & {
    dateFilters: {
      type: DateType;
      year?: number;
      yearMonth?: string;
      minDate?: Date;
      maxDate?: Date;
    }[];
    orderBy?: JournalEntryPositionOrderBy;
  };
};

export const dataQuery: TypedDocumentNode = gql<any, DataQueryInput>`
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

export interface AccountingSheetHeadInput {
  input: {
    unitId: number;
    accountId?: number;
    accountNumber?: number;
    dateType: DateType;
    year: number;
    month?: number;
    journalEntryPositionIds: string[];
  };
}

export const summeryQuery: TypedDocumentNode = gql<any, AccountingSheetHeadInput>`
  query accountingSheetHead($input: AccountingSheetHeadInput!) {
    accountingSheetHead(input: $input) {
      openingBalance
      total
      credit
      debit
    }
  }
`;

export enum DistinctDateField {
  USTVA_DATE = 'USTVA_DATE',
  SERVICE_DATE = 'SERVICE_DATE',
  BOOKING_DATE = 'BOOKING_DATE',
  DOCUMENT_DATE = 'DOCUMENT_DATE',
}

export enum JournalEntryStatus {
  CREATED = 'CREATED',
  REVIEWED = 'REVIEWED',
  EXPORTED = 'EXPORTED',
}

export interface DistinctDateInputYears {
  input: {
    field: DistinctDateField;
    unitId: number;
    status: JournalEntryStatus[];
    approved: boolean;
    manual: boolean;
  };
}

export const yearsQuery: TypedDocumentNode = gql<any, DistinctDateInputYears>`
  query journalEntryYears($input: DistinctDateInputYears!) {
    journalEntryYears(searchInput: $input)
  }
`;

export interface DistinctDateInputMonths {
  input: {
    field: DistinctDateField;
    unitId: number;
    year: number;
    status: JournalEntryStatus[];
    approved: boolean;
    manual: boolean;
  };
}

export const monthsQuery: TypedDocumentNode = gql<any, DistinctDateInputMonths>`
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

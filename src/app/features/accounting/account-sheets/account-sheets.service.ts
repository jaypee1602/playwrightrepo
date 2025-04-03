import { Injectable } from '@angular/core';
import { Apollo, gql, TypedDocumentNode } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import {
  AccountingSheetHeadDateType,
  AccountSheetParams,
  AccountSheetSummeryParams,
  JournalEntryOrderBy,
  MonthsParams,
  YearsParams,
} from './account-sheets.interface';
import { JournalEntry } from '@app/shared/models';

const DateTypeMap: Record<JournalEntryOrderBy, AccountingSheetHeadDateType> = {
    [JournalEntryOrderBy['USTVA_DATE']]: AccountingSheetHeadDateType.USTVA_DATE,
    [JournalEntryOrderBy['SERVICE_DATE']]: AccountingSheetHeadDateType.DOCUMENT_DATE,
    [JournalEntryOrderBy['INVOICE_DATE']]: AccountingSheetHeadDateType.DOCUMENT_DATE,
}

const buildYearMonth = (year: number | undefined | null, month: number | undefined | null) => {
  if (!year || !month) return undefined;

  const _month = month.toString().padStart(2, '0');
  const _year = year.toString();

  return `${_year}-${_month}`;
};

const dataQuery: TypedDocumentNode = gql`
 query journalEntryPositions($searchInput: JournalEntryPositionSearchInput!, $contraAccountInputaccountNumber: Int) {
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

// const dataQuery: TypedDocumentNode = gql`
//  query journalEntries($searchInput: JournalEntrySearchInput, $contraAccountInputaccountNumber: Int) {
//         journalEntries(searchInput: $searchInput) {
//             pageInfo {
//                 hasNextPage
//                 hasPreviousPage
//                 startCursor
//                 endCursor
//             }
//             edges {
//                 node {
//                     id
//                     status
//                     currency
//                     costCenter1Id
//                     costCenter2Id
//                     bookingDate
//                     documentDate
//                     serviceDateStart
//                     serviceDateEnd
//                     preliminaryVatReturnDate
//                     taxType
//                     vatType
//                     contraAccount(accountNumber: $contraAccountInputaccountNumber) {
//                         name
//                         number
//                     }
//                     creditPositions {
//                         id
//                         journalEntryId
//                         bookingAccountId
//                         amount
//                     }
//                     debitPositions {
//                         id
//                         journalEntryId
//                         bookingAccountId
//                         amount
//                     }
//                     paymentInstance {
//                         document {
//                             invoiceNumber
//                         }
//                     }
//                 }
//                 cursor
//             }
//         }
//     }
// `;

const summeryQuery: TypedDocumentNode = gql`
  query accountingSheetHead($input: AccountingSheetHeadInput!) {
    accountingSheetHead(input: $input) {
      openingBalance
      total
      credit
      debit
    }
  }
`;

const yearsQuery: TypedDocumentNode = gql`
  query journalEntryYears($input: DistinctDateInputYears!) {
    journalEntryYears(searchInput: $input)
  }
`;

const monthsQuery: TypedDocumentNode = gql`
  query journalEntryMonths($input: DistinctDateInputMonths!) {
    journalEntryMonths(searchInput: $input)
  }
`;

const accountsQuery: TypedDocumentNode = gql`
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

const journalEntryQuery: TypedDocumentNode = gql`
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

@Injectable({
  providedIn: 'root',
})
export class AccountSheetsService {
  constructor(private apollo: Apollo) {}

  /**
   * Fetches the booked accounts for a unit
   * @param unitId {number} The ID of the unit to which the accounts should belong.
   * @returns
   */
  fetchAccounts(unitId: number): Observable<any> {
    return this.apollo
      .query({
        query: accountsQuery,
        fetchPolicy: 'no-cache',
        variables: {
          unitId,
        },
      })
      .pipe(
        map(({ data, errors }) => {
          // handle errors and return no data
          if (errors !== undefined) {
            return {
              hasError: true,
              errors,
              data: null,
            };
          }

          // return data
          return {
            hasError: false,
            errors: undefined,
            data: data.bookingAccountsWithJournalEntries ?? [],
          };
        }),
      );
  }

    /**
     * Loads the year in which accounts booked for a unit exist.
     * @param params {YearsParams}
     * @returns 
     */
    fetchYears(params: YearsParams): Observable<any> {
        return this
            .apollo
            .query({
                query: yearsQuery,
                fetchPolicy: 'no-cache',
                variables: {
                    input: {
                        unitId: params.unitId,
                        field: DateTypeMap[params.field],
                        status: params.status,
                    }
                },
            })
            .pipe(
                map(({ data, errors }) => {
                    // handle errors and return no data
                    if (errors !== undefined) {
                        return {
                            hasError: true,
                            errors,
                            data: null
                        }
                    }

                    // return data
                    return {
                        hasError: false,
                        errors: undefined,
                        data: data.journalEntryYears
                    }
                })
            );

    }


  /**
   * Loads the month in a year in which accounts booked for a unit exist.
   * @param params {YearsParams}
   * @returns
   */
  fetchMonths(params: MonthsParams): Observable<any> {
    return this.apollo
      .query({
        query: monthsQuery,
        fetchPolicy: 'no-cache',
        variables: {
          input: {
            unitId: params.unitId,
            field: params.field,
            status: params.status,
            year: params.year,
          },
        },
      })
      .pipe(
        map(({ data, errors }) => {
          // handle errors and return no data
          if (errors !== undefined) {
            return {
              hasError: true,
              errors,
              data: null,
            };
          }

          // return data
          return {
            hasError: false,
            errors: undefined,
            data: data.journalEntryMonths,
          };
        }),
      );
  }

    /**
     * Loads the bookings for an account of a unit in one month
     * @param params {AccountSheetParams}
     * @returns 
     */
    fetchData(params: AccountSheetParams): Observable<any> {
        return this
            .apollo
            .query({
                query: dataQuery,
                fetchPolicy: 'no-cache',
                variables: {
                    contraAccountInputaccountNumber: params.accountNumber,
                    searchInput: {
                        unitId: params.unitId,
                        accountNumber: params.accountNumber,
                        year: params.year ? params.year : undefined,
                        yearMonth: buildYearMonth(params.year, params.month),
                        orderBy: params.orderBy,
                        dateType: params.orderBy, // DateTypeMap[params.orderBy],
                        approved: true,
                        manual: true,
                        pageContext: {
                            cursor: params.cursor ? params.cursor : undefined,
                            pageType: params.pageType ? params.pageType : undefined,
                            pageSize: params.limit,
                            pageOrder: params.order ? params.order : undefined,
                        }
                    }
                },
            })
            .pipe(
                map(({ data, errors }) => {

                    // handle errors and return no data
                    if (errors !== undefined) {
                        return {
                            hasError: true,
                            errors,
                            data: null
                        }
                    }

                    // return data
                    return {
                        hasError: false,
                        errors: undefined,
                        data: data.journalEntryPositions
                    }
                })
            );
    }

    /**
     * Loads the summary of transactions for an account of a unit in a month
     * @param params {AccountSheetSummeryParams}
     * @returns 
     */
    fetchSummery(params: AccountSheetSummeryParams): Observable<any> {
        return this
            .apollo
            .query({
                query: summeryQuery,
                fetchPolicy: 'no-cache',
                variables: {
                    input: {
                        unitId: params.unitId,
                        accountNumber: params.accountNumber,
                        dateType: params.orderBy,
                        year: params.year ? params.year : undefined,
                        month: params.month ? params.month : undefined,
                        journalEntryPositionIds: params.journalEntryPositionIds && params.journalEntryPositionIds.length > 0 ? params.journalEntryPositionIds : undefined
                    }
                },
            })
            .pipe(
                map(({ data, errors }) => {
                    // handle errors and return no data
                    if (errors !== undefined) {
                        return {
                            hasError: true,
                            errors,
                            data: null
                        }
                    }

          // return data
          return {
            hasError: false,
            errors: undefined,
            data,
          };
        }),
      );
  }

  /**
   * Fetches a journal entry by ID
   * Todo: move to journal entry service
   * @param journalEntryId
   */
  getJournalEntryById(id: number): Observable<JournalEntry> {
    return this.apollo
      .query({
        query: journalEntryQuery,
        fetchPolicy: 'no-cache',
        variables: {
          id,
        },
      })
      .pipe(
        map(({ data, errors }) => {
          // handle errors and return no data
          if (errors !== undefined) {
            return null;
          }

                    // return data
                    return data.journalEntryById as JournalEntry
                })
            );
    }
}   
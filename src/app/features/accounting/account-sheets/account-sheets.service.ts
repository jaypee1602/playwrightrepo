import { Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { AccountSheetParams, AccountSheetSummeryParams } from './account-sheets.interface';
import { Apollo, gql, TypedDocumentNode } from 'apollo-angular';

const dataQuery: TypedDocumentNode = gql`
 query journalEntries($searchInput: JournalEntrySearchInput, $contraAccountInputAccountId: ID) {
        journalEntries(searchInput: $searchInput) {
            pageInfo {
                hasNextPage
                hasPreviousPage
                startCursor
                endCursor
            }
            edges {
                node {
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
                    contraAccount(accountId: $contraAccountInputAccountId) {
                        name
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
                    paymentInstance {
                        document {
                            invoiceNumber
                            partner {
                                company
                            }
                        }
                    }
                }
                cursor
            }
        }
    }
`;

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

@Injectable({
    providedIn: 'root'
})
export class AccountSheetsService {

    constructor(private apollo: Apollo) { }

    fetchData(params: AccountSheetParams): Observable<any> {
        return this
            .apollo
            .query({
                query: dataQuery,
                fetchPolicy: 'no-cache',
                variables: {
                    contraAccountInputAccountId: params.accountId,
                    searchInput: {
                        unitId: params.unitId,
                        accountId: params.accountId,
                        year: params.year,
                        yearMonth: params.yearMonth ? params.yearMonth : undefined,
                        orderBy: params.orderBy,
                        dateType: params.orderBy,
                        pageContext: {
                            cursor: params.cursor ? params.cursor : undefined,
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
                        data
                    }
                })
            );
    }

    fetchSummery(params: AccountSheetSummeryParams): Observable<any> {
        return this
            .apollo
            .query({
                query: summeryQuery,
                fetchPolicy: 'no-cache',
                variables: {
                    input: {
                        unitId: params.unitId,
                        accountId: params.accountId,
                        dateType: params.orderBy,
                        // TODO: wait for alex b to fix this
                        year: 2025,
                        // year: params.year,
                        // yearMonth: params.yearMonth ? params.yearMonth : undefined,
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
                        data
                    }
                })
            );
    }
}
import { Injectable } from '@angular/core';
import { map, Observable, of } from 'rxjs';
import { AccountingSheetHeadDateType, AccountSheetParams, AccountSheetSummeryParams, JournalEntryOrderBy } from './account-sheets.interface';
import { Apollo, gql, TypedDocumentNode } from 'apollo-angular';

const DateTypeMap: Record<JournalEntryOrderBy, AccountingSheetHeadDateType> = {
    [JournalEntryOrderBy['ID']]: AccountingSheetHeadDateType.BOOKING_DATE,
    [JournalEntryOrderBy['USTVA_DATE']]: AccountingSheetHeadDateType.USTVA_DATE,
    [JournalEntryOrderBy['SERVICE_DATE']]: AccountingSheetHeadDateType.SERVICE_DATE,
    [JournalEntryOrderBy['BOOKING_DATE']]: AccountingSheetHeadDateType.BOOKING_DATE,
    [JournalEntryOrderBy['DOCUMENT_DATE']]: AccountingSheetHeadDateType.INVOICE_DATE,
}

const buildYearMonth = (year: number | undefined | null, month: number | undefined | null) => {
    if (!year || !month) return undefined;

    const _month = month.toString().padStart(2, '0');
    const _year = year.toString();

    return `${_year}-${_month}`;
}

const dataQuery: TypedDocumentNode = gql`
 query journalEntries($searchInput: JournalEntrySearchInput, $contraAccountInputaccountNumber: Int) {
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
                    contraAccount(accountNumber: $contraAccountInputaccountNumber) {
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
                    contraAccountInputaccountNumber: params.accountNumber,
                    searchInput: {
                        unitId: params.unitId,
                        accountNumber: params.accountNumber,
                        year: params.year ? params.year : undefined,
                        yearMonth: buildYearMonth(params.year, params.month),
                        orderBy: params.orderBy,
                        dateType: DateTypeMap[params.orderBy],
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
                        accountNumber: params.accountNumber,
                        dateType: DateTypeMap[params.orderBy],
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
                        data
                    }
                })
            );
    }
}
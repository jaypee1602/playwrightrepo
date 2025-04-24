import { Injectable } from '@angular/core';
import { JournalEntry } from '@app/shared/models';
import { Apollo } from 'apollo-angular';
import { map, Observable } from 'rxjs';
import {
  AccountingSheetHeadDateType,
  AccountSheetParams,
  AccountSheetSummeryParams,
  JournalEntryOrderBy,
  MonthsParams,
  YearsParams,
} from './account-sheets.interface';
import {
  AccountingSheetHeadInput,
  accountsQuery,
  dataQuery,
  DataQueryInput,
  DateType,
  DistinctDateField,
  DistinctDateInputMonths,
  DistinctDateInputYears,
  journalEntryQuery,
  JournalEntryStatus,
  monthsQuery,
  summeryQuery,
  yearsQuery,
} from './account-sheets.queries';

const DateTypeMapSummery: Partial<Record<JournalEntryOrderBy, DateType>> = {
  [JournalEntryOrderBy['USTVA_DATE']]: DateType.USTVA_DATE,
  [JournalEntryOrderBy['SERVICE_DATE']]: DateType.SERVICE_DATE,
  [JournalEntryOrderBy['INVOICE_DATE']]: DateType.INVOICE_DATE,
};

const DateTypeMapYear: Partial<Record<JournalEntryOrderBy, DistinctDateField>> = {
  [JournalEntryOrderBy['USTVA_DATE']]: DistinctDateField.USTVA_DATE,
  [JournalEntryOrderBy['BOOKING_DATE']]: DistinctDateField.BOOKING_DATE,
  [JournalEntryOrderBy['SERVICE_DATE']]: DistinctDateField.SERVICE_DATE,
  [JournalEntryOrderBy['INVOICE_DATE']]: DistinctDateField.DOCUMENT_DATE,
};

const buildYearMonth = (year: number | undefined | null, month: number | undefined | null) => {
  if (!year || !month) return undefined;

  const _month = month.toString().padStart(2, '0');
  const _year = year.toString();

  return `${_year}-${_month}`;
};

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
    return this.apollo
      .query<any, DistinctDateInputYears>({
        query: yearsQuery,
        fetchPolicy: 'no-cache',
        variables: {
          input: {
            unitId: params.unitId,
            field: DateTypeMapYear[params.field],
            status: params.status as unknown as JournalEntryStatus[],
            approved: true,
            manual: true,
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
            data: data.journalEntryYears,
          };
        }),
      );
  }

  /**
   * Loads the month in a year in which accounts booked for a unit exist.
   * @param params {YearsParams}
   * @returns
   */
  fetchMonths(params: MonthsParams): Observable<any> {
    return this.apollo
      .query<any, DistinctDateInputMonths>({
        query: monthsQuery,
        fetchPolicy: 'no-cache',
        variables: {
          input: {
            unitId: params.unitId,
            field: DateTypeMapYear[params.field],
            status: params.status as unknown as JournalEntryStatus[],
            year: params.year,
            approved: true,
            manual: true,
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
    return this.apollo
      .query<any, DataQueryInput>({
        query: dataQuery,
        fetchPolicy: 'no-cache',
        variables: {
          contraAccountInputaccountNumber: params.accountNumber,
          searchInput: {
            unitId: params.unitId,
            accountNumber: params.accountNumber,
            dateFilters: [
              {
                year: params.year ? params.year : undefined,
                yearMonth: buildYearMonth(params.year, params.month),
                type: params.orderBy,
              },
            ],
            approved: true,
            manual: true,
            minAmount: params.minAmount ? params.minAmount : undefined,
            maxAmount: params.maxAmount ? params.maxAmount : undefined,
            taxType: params.taxType ? params.taxType : undefined,
            minTaxQuota: params.minTaxQuota ? params.minTaxQuota / 100 : undefined,
            maxTaxQuota: params.maxTaxQuota ? params.maxTaxQuota / 100 : undefined,
            credit: params.credit !== null ? params.credit : undefined,
            invoiceName: params.invoiceName ? params.invoiceName : undefined,
            orderBy: params.sortBy,
            pageContext: {
              cursor: params.cursor ? params.cursor : undefined,
              pageType: params.pageType ? params.pageType : undefined,
              pageSize: params.limit,
              pageOrder: params.sortDirection ? params.sortDirection : undefined,
            },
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
            data: data.journalEntryPositions,
          };
        }),
      );
  }

  /**
   * Loads the summary of transactions for an account of a unit in a month
   * @param params {AccountSheetSummeryParams}
   * @returns
   */
  fetchSummery(params: AccountSheetSummeryParams): Observable<any> {
    return this.apollo
      .query<any, AccountingSheetHeadInput>({
        query: summeryQuery,
        fetchPolicy: 'no-cache',
        variables: {
          input: {
            unitId: params.unitId,
            accountNumber: params.accountNumber,
            dateType: DateTypeMapSummery[params.orderBy],
            year: params.year ? params.year : undefined,
            month: params.month ? params.month : undefined,
            journalEntryPositionIds:
              params.journalEntryPositionIds && params.journalEntryPositionIds.length > 0
                ? params.journalEntryPositionIds
                : undefined,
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
          return data.journalEntryById as JournalEntry;
        }),
      );
  }
}

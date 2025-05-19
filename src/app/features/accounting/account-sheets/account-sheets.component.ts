import { Component } from '@angular/core';
import { STORED_REFOBJECT_KEY } from '@app/shared/constants/store.constants';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { Account, LineItem, TaxAccountType } from '@app/shared/models';
import { LocalStoreService, RefObjectService } from '@app/shared/services/local';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { endOfDay, endOfMonth, endOfYear, formatISO, startOfDay, startOfMonth, startOfYear } from 'date-fns';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  distinctUntilChanged,
  filter,
  firstValueFrom,
  map,
  of,
  shareReplay,
  switchMap,
  tap,
} from 'rxjs';
import {
  AccountSheetFetchParams,
  AccountSheetParams,
  JournalEntryOrderBy,
  MonthsParams,
  YearsParams,
} from './account-sheets.interface';
import { AccountSheetsService } from './account-sheets.service';
import { defaultParams } from './default-parameters';
import { dateParameter, numberParameter, stringParameter } from './utils';

const formater = (func: (Date) => Date) => (date: Date) => {
  const d = func(date);
  return formatISO(d, { representation: 'date' });
};

@UntilDestroy()
@Component({
  selector: 'do-account-sheets',
  templateUrl: './account-sheets.component.html',
  styleUrls: ['./account-sheets.component.scss'],
})
export class AccountSheetsComponent {
  // build orderby items, these are static
  filterBys = [
    {
      value: JournalEntryOrderBy.INVOICE_DATE,
      text: this.translate.instant('views.accountSheets.dateTypes.invoiceDate'),
    },
    {
      value: JournalEntryOrderBy.SERVICE_DATE,
      text: this.translate.instant('views.accountSheets.dateTypes.serviceDate'),
    },
    {
      value: JournalEntryOrderBy.USTVA_DATE,
      text: this.translate.instant('views.accountSheets.dateTypes.preliminaryVatReturnDate'),
    },
  ];

  // build months for filter, these are static
  months = Array.from({ length: 13 }, (_, i) => ({
    value: i - 1,
    text: this.translate.instant(`months.${i === 0 ? 'total' : i}`),
  }));

  constructor(
    private refObjectService: RefObjectService,
    private service: AccountSheetsService,
    private queryParameter: QueryParameterService<AccountSheetParams>,
    private translate: TranslateService,
    private storeService: LocalStoreService,
  ) {}

  loadingAccounts$ = new BehaviorSubject<boolean>(false);
  loadingYears$ = new BehaviorSubject<boolean>(false);
  loadingMonths$ = new BehaviorSubject<boolean>(false);
  loading$ = new BehaviorSubject<boolean>(false);

  error$ = new BehaviorSubject<Error | false>(false);
  hasError$ = this.error$.pipe(
    untilDestroyed(this),
    map((e) => e !== false),
  );
  errorMessage$ = this.error$.pipe(
    untilDestroyed(this),
    map((e) => {
      if (e === false) {
        return '';
      } else {
        return (e as Error).message ?? 'Error';
      }
    }),
  );

  pageInfo$ = new BehaviorSubject<PageInfo>(null);
  parametersMissing$ = new BehaviorSubject(true);

  selection$ = new BehaviorSubject<number[]>([]);

  unitId$ = this.queryParameter.listen('unitId').pipe(
    untilDestroyed(this),
    map((value) => numberParameter(value.unitId, 0)),
  );

  accountNumber$ = this.queryParameter.listen('accountNumber').pipe(
    untilDestroyed(this),
    map((value) => numberParameter(value.accountNumber)),
  );

  filterBy$ = this.queryParameter.listen('filterBy').pipe(
    untilDestroyed(this),
    map((value) => {
      const filterBy = stringParameter(value.filterBy, defaultParams.filterBy);

      let field = JournalEntryOrderBy.INVOICE_DATE;

      if (filterBy === JournalEntryOrderBy.SERVICE_DATE) {
        field = JournalEntryOrderBy.SERVICE_DATE;
      } else if (filterBy === JournalEntryOrderBy.USTVA_DATE) {
        field = JournalEntryOrderBy.USTVA_DATE;
      }

      return field;
    }),
    shareReplay(1),
  );

  year$ = this.queryParameter.listen('filterBy', 'minDocumentDate', 'minServiceDate', 'minUstvaDate').pipe(
    untilDestroyed(this),
    map((params) => {
      const filterBy = stringParameter(params.filterBy, defaultParams.filterBy);
      let minDocumentDate = dateParameter(params.minDocumentDate);
      const minServiceDate = dateParameter(params.minServiceDate);
      const minUstvaDate = dateParameter(params.minUstvaDate);

      if (!minDocumentDate && !minServiceDate && !minUstvaDate) {
        minDocumentDate = dateParameter(defaultParams.minDocumentDate);
      }

      let usedDate = minDocumentDate;

      if (filterBy === JournalEntryOrderBy.SERVICE_DATE) {
        usedDate = minServiceDate;
      } else if (filterBy === JournalEntryOrderBy.USTVA_DATE) {
        usedDate = minUstvaDate;
      }

      const year = usedDate?.getFullYear() ?? new Date().getFullYear();

      return year;
    }),
    shareReplay(1),
  );

  month$ = this.queryParameter
    .listen(
      'filterBy',
      'minDocumentDate',
      'minServiceDate',
      'minUstvaDate',
      'maxDocumentDate',
      'maxServiceDate',
      'maxUstvaDate',
    )
    .pipe(
      untilDestroyed(this),
      map((params) => {
        const filterBy = stringParameter(params.filterBy, defaultParams.filterBy);

        let minDocumentDate = dateParameter(params.minDocumentDate);
        let maxDocumentDate = dateParameter(params.maxDocumentDate);

        const minServiceDate = dateParameter(params.minServiceDate);
        const maxServiceDate = dateParameter(params.maxServiceDate);

        const minUstvaDate = dateParameter(params.minUstvaDate);
        const maxUstvaDate = dateParameter(params.maxUstvaDate);

        if (!minDocumentDate && !minServiceDate && !minUstvaDate) {
          minDocumentDate = dateParameter(defaultParams.minDocumentDate);
        }

        if (!maxDocumentDate && !maxServiceDate && !maxUstvaDate) {
          maxDocumentDate = dateParameter(defaultParams.maxDocumentDate);
        }

        let usedDateMin = minDocumentDate;
        let usedDateMax = maxDocumentDate;

        if (filterBy === JournalEntryOrderBy.SERVICE_DATE) {
          usedDateMin = minServiceDate;
          usedDateMax = maxServiceDate;
        } else if (filterBy === JournalEntryOrderBy.USTVA_DATE) {
          usedDateMin = minUstvaDate;
          usedDateMax = maxUstvaDate;
        }

        // check if usedDateMin and usedDateMax are exact one month
        if (usedDateMin && usedDateMax) {
          const startMonth = startOfMonth(usedDateMin);
          const endMonth = endOfMonth(usedDateMax);

          if (
            usedDateMin.getMonth() === usedDateMax.getMonth() &&
            startOfDay(startMonth).getTime() === startOfDay(usedDateMin).getTime() &&
            endOfDay(endMonth).getTime() === endOfDay(usedDateMax).getTime()
          ) {
            return usedDateMin.getMonth();
          }
        }

        // check if usedDateMin and usedDateMax are exact one year
        if (usedDateMin && usedDateMax) {
          const startYear = startOfYear(usedDateMin);
          const endYear = endOfYear(usedDateMax);

          if (
            usedDateMin.getFullYear() === usedDateMax.getFullYear() &&
            startOfDay(startYear).getTime() === startOfDay(usedDateMin).getTime() &&
            endOfDay(endYear).getTime() === endOfDay(usedDateMax).getTime()
          ) {
            return -1;
          }
        }

        return -2;
      }),
      shareReplay(1),
    );

  // prepare all unit items
  units$ = this.refObjectService.refObjects$.pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((refObjects) =>
      refObjects.map((refObject) => ({
        value: refObject.id,
        text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
      })),
    ),
    tap((units) => {
      // set first unit or last used unit as default
      if (units.length > 0 && !this.queryParameter.getParam('unitId')) {
        const lastUsedUnitId = this.storeService.getPersisted(STORED_REFOBJECT_KEY);
        this.updateQueryParameter('unitId', lastUsedUnitId ?? units[0].value);
      }
    }),
  );

  // // prepare all year items
  years$ = this.queryParameter.listen('unitId', 'filterBy').pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((params) => {
      const unitId = numberParameter(params.unitId, 0);
      const filterBy = stringParameter(params.filterBy, defaultParams.filterBy);
      return { unitId, filterBy };
    }),
    filter((params) => params.unitId > 0),
    tap(() => this.loadingYears$.next(true)),
    switchMap(({ unitId, filterBy }) => {
      let field = JournalEntryOrderBy.INVOICE_DATE;
      if (filterBy === JournalEntryOrderBy.SERVICE_DATE) {
        field = JournalEntryOrderBy.SERVICE_DATE;
      } else if (filterBy === JournalEntryOrderBy.USTVA_DATE) {
        field = JournalEntryOrderBy.USTVA_DATE;
      }

      const fetchParams = {
        unitId,
        field,
        status: ['CREATED', 'REVIEWED', 'EXPORTED'],
      } as YearsParams;

      return this.service.fetchYears(fetchParams);
    }),
    map(({ data }) => data.map((year) => ({ value: year, text: year.toString() }))),
    tap(() => this.loadingYears$.next(false)),
  );

  // prepare all months items
  months$ = combineLatest([this.queryParameter.listen('unitId'), this.filterBy$, this.year$]).pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map(([params, filterBy, year]) => {
      return {
        unitId: numberParameter(params.unitId, 0),
        filterBy,
        year,
      };
    }),
    filter((params) => params.unitId > 0),
    tap(() => this.loadingMonths$.next(true)),
    switchMap(({ unitId, filterBy, year }) => {
      const fetchParams = {
        unitId,
        field: filterBy,
        year,
        status: ['CREATED', 'REVIEWED', 'EXPORTED'],
      } as MonthsParams;

      return this.service.fetchMonths(fetchParams);
    }),
    map(({ data }) => data.map((month) => Number(month.toString().split('-')[1]))),
    tap(() => this.loadingMonths$.next(false)),
  );

  // prepare all account items
  accountNumbers$ = this.queryParameter.listen('unitId').pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((params) => {
      const unitId = numberParameter(params.unitId, 0);
      return { unitId };
    }),
    filter((params) => params.unitId > 0),
    tap(() => this.loadingAccounts$.next(true)),
    switchMap(({ unitId }) => {
      return this.service.fetchAccounts(unitId);
    }),
    map(({ data }) =>
      data
        .map((account) => ({
          value: account.number,
          number: account.number,
          name: account.name,
          label: account.number.toString().padStart(4, '0'),
          text: account.name,
        }))
        .sort((a, b) => a.value - b.value),
    ),
    tap((accounts) => {
      // set first account as default
      if (accounts.length > 0 && !this.queryParameter.getParam('accountNumber')) {
        this.queryParameter.setParam('accountNumber', accounts[0].value);
      }
    }),
    tap(() => this.loadingAccounts$.next(false)),
  );

  // the current select account
  accountItem$ = combineLatest([this.accountNumber$, this.accountNumbers$]).pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map(([accountNumber, accountNumbers]) => {
      if (!accountNumber || !accountNumbers) {
        return null;
      }

      const accounts = accountNumbers ?? [];

      const account = accounts.find((item) => item.number === accountNumber);
      return account;
    }),
  );

  // data
  data$ = this.queryParameter
    .listen(
      'unitId',
      'accountNumber',
      'cursor',
      'pageType',
      'limit',
      'taxType',
      'credit',
      'invoiceName',
      'minAmount',
      'maxAmount',
      'minTaxQuota',
      'maxTaxQuota',
      'minDocumentDate',
      'maxDocumentDate',
      'minServiceDate',
      'maxServiceDate',
      'minUstvaDate',
      'maxUstvaDate',
      'filterBy',
      'sortBy',
      'sortDirection',
    )
    .pipe(
      untilDestroyed(this),
      distinctUntilChanged(),
      map((params) => {
        const unitId = numberParameter(params.unitId, 0);
        const accountNumber = numberParameter(params.accountNumber, 0);

        const cursor = stringParameter(params.cursor, defaultParams.cursor);
        const pageType = stringParameter(params.pageType, defaultParams.pageType);

        const limit = numberParameter(params.limit, defaultParams.limit);
        const sortBy = stringParameter(params.sortBy, defaultParams.sortBy);
        const sortDirection = stringParameter(params.sortDirection, defaultParams.sortDirection);

        // new filters
        const _credit = stringParameter(params.credit);
        const _taxType = stringParameter(params.taxType);
        const minAmount = numberParameter(params.minAmount);
        const maxAmount = numberParameter(params.maxAmount);
        const minTaxQuota = numberParameter(params.minTaxQuota);
        const maxTaxQuota = numberParameter(params.maxTaxQuota);
        const invoiceName = stringParameter(params.invoiceName);

        let minDocumentDate = dateParameter(params.minDocumentDate);
        let maxDocumentDate = dateParameter(params.maxDocumentDate);
        const minServiceDate = dateParameter(params.minServiceDate);
        const maxServiceDate = dateParameter(params.maxServiceDate);
        const minUstvaDate = dateParameter(params.minUstvaDate);
        const maxUstvaDate = dateParameter(params.maxUstvaDate);

        if (
          !minDocumentDate &&
          !maxDocumentDate &&
          !minServiceDate &&
          !maxServiceDate &&
          !minUstvaDate &&
          !maxUstvaDate
        ) {
          minDocumentDate = dateParameter(defaultParams.minDocumentDate);
          maxDocumentDate = dateParameter(defaultParams.maxDocumentDate);
        }

        const parametersMissing = !unitId || unitId === 0 || !accountNumber || accountNumber === 0;

        let credit = null;
        let taxType = [];

        if (_credit) {
          if (_credit.includes('DEBIT') && _credit.includes('CREDIT')) {
            credit = null;
          } else if (_credit.includes('DEBIT')) {
            credit = false;
          } else if (_credit.includes('CREDIT')) {
            credit = true;
          }
        }

        if (_taxType) {
          if (_taxType.includes('NONE')) {
            taxType.push(TaxAccountType.I_NONE, TaxAccountType.O_NONE);
          }
          if (_taxType.includes('0')) {
            taxType.push(TaxAccountType.O0, TaxAccountType.IO);
          }
          if (_taxType.includes('7')) {
            taxType.push(TaxAccountType.O7, TaxAccountType.I7);
          }
          if (_taxType.includes('19')) {
            taxType.push(TaxAccountType.O19, TaxAccountType.I19);
          }
          if (_taxType.includes('RC19')) {
            taxType.push(TaxAccountType.RC19);
          }
          if (_taxType.includes('RC7')) {
            taxType.push(TaxAccountType.RC7);
          }
          if (_taxType.includes('IG19')) {
            taxType.push(TaxAccountType.IG19);
          }
          if (_taxType.includes('IG7')) {
            taxType.push(TaxAccountType.IG7);
          }
        }

        if (taxType.length === 0) {
          taxType = null;
        }

        return {
          unitId,
          accountNumber,
          cursor,
          pageType,
          limit,
          parametersMissing,
          //
          sortBy,
          sortDirection,
          //
          type: credit,
          taxType,
          minAmount,
          maxAmount,
          minTaxQuota,
          maxTaxQuota,
          credit,
          invoiceName,
          //
          minDocumentDate,
          maxDocumentDate,
          minServiceDate,
          maxServiceDate,
          minUstvaDate,
          maxUstvaDate,
        };
      }),
      tap(({ parametersMissing }) => {
        this.parametersMissing$.next(parametersMissing);
      }),
      filter(({ parametersMissing }) => !parametersMissing),
      tap(() => this.loading$.next(true)),
      switchMap((params) => {
        const fetchParams = params as AccountSheetFetchParams;
        return this.service.fetchData(fetchParams);
      }),
      map(({ data, errors, hasError }) => {
        if (hasError) this.error$.next(errors[0]);
        this.pageInfo$.next(data?.pageInfo);
        const n = data?.edges?.map((edge) => edge.node);
        return n ?? [];
      }),
      tap(() => this.loading$.next(false)),
      catchError((error) => {
        this.loading$.next(false);
        this.error$.next(error);
        return of([]);
      }),
      shareReplay(1),
    );

  // is true when data contains no items
  emptyData$ = this.data$.pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((data: []) => data.length === 0),
  );

  // this is do-accounts-select
  selectAccount(account: Account) {
    this.updateQueryParameter('accountNumber', account.value);
  }

  selectFilterBy([filterBy]: JournalEntryOrderBy[]) {
    this.selectYearOrMonth(null, null, filterBy);
  }

  selectYear(year: number) {
    this.selectYearOrMonth(year, null, null);
  }

  selectMonth(month: number) {
    this.selectYearOrMonth(null, month, null);
  }

  /**
   * Sets the query parameter for the date filters according to the selected year, month and filterBy
   * Resets the date filters that are not used
   * @param _year
   * @param _month
   * @param _filterBy
   */
  private async selectYearOrMonth(_year: number, _month: number, _filterBy: JournalEntryOrderBy) {
    const year = _year !== null ? _year : await firstValueFrom(this.year$);
    const month = _month !== null ? _month : await firstValueFrom(this.month$);
    const filterBy = _filterBy !== null ? _filterBy : await firstValueFrom(this.filterBy$);

    const params = {
      minDocumentDate: null,
      maxDocumentDate: null,
      minServiceDate: null,
      maxServiceDate: null,
      minUstvaDate: null,
      maxUstvaDate: null,
      filterBy,
      cursor: defaultParams.cursor,
      pageType: defaultParams.pageType,
    };

    // we are using 0 as total year
    const _startOf = month > -1 ? formater(startOfMonth) : formater(startOfYear);
    const _endOf = month > -1 ? formater(endOfMonth) : formater(endOfYear);

    // We are using -1 as totla year, so we need to set the month to 0
    const cmonth = Math.max(0, month);

    if (filterBy === JournalEntryOrderBy.SERVICE_DATE) {
      params.minServiceDate = _startOf(new Date(year, cmonth, 1));
      params.maxServiceDate = _endOf(new Date(year, cmonth, 1));
    } else if (filterBy === JournalEntryOrderBy.USTVA_DATE) {
      params.minUstvaDate = _startOf(new Date(year, cmonth, 1));
      params.maxUstvaDate = _endOf(new Date(year, cmonth, 1));
    } else if (filterBy === JournalEntryOrderBy.INVOICE_DATE) {
      params.minDocumentDate = _startOf(new Date(year, cmonth, 1));
      params.maxDocumentDate = _endOf(new Date(year, cmonth, 1));
    } else {
      params.filterBy = JournalEntryOrderBy.INVOICE_DATE;
      params.minDocumentDate = _startOf(new Date(year, cmonth, 1));
      params.maxDocumentDate = _endOf(new Date(year, cmonth, 1));
    }

    this.queryParameter.setParams(params);

    // reset user selection
    this.selection$.next([]);
  }

  // updates an query paramter in the url
  // this can trigger loading data
  updateQueryParameter(
    key: keyof AccountSheetParams,
    value: any, // eslint-disable-line @typescript-eslint/no-explicit-any
  ): void {
    const q = {
      [key]: value,
    };

    // reset page if one of the following parameters is changed
    if (['unitId', 'accountNumber', 'limit', 'year', 'month', 'orderBy', 'order'].includes(key)) {
      // jump to first page
      q['cursor'] = null;
      q['pageType'] = null;

      // clear selection
      this.selection$.next([]);
    }

    this.queryParameter.setParams(q);
  }

  onItemSelected(e: LineItem[]) {
    const ids = [...e.map((item) => item.id), ...this.selection$.getValue()];
    this.selection$.next(ids);
  }

  onItemDeselect(e: LineItem[]) {
    const ids = this.selection$.getValue().filter((id) => !e.map((item) => item.id).includes(id));
    this.selection$.next(ids);
  }

  resetFilters() {
    this.queryParameter.setParams(defaultParams);
  }
}

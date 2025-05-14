import { Component } from '@angular/core';
import { STORED_REFOBJECT_KEY } from '@app/shared/constants/store.constants';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { Account, LineItem, TaxAccountType } from '@app/shared/models';
import { LocalStoreService, RefObjectService } from '@app/shared/services/local';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  distinctUntilChanged,
  filter,
  firstValueFrom,
  map,
  min,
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
import { endOfMonth, endOfYear, formatISO, startOfMonth, startOfYear } from 'date-fns';
import { de } from '@app/i18n/locales/de';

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
  sortBys = [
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
    value: i,
    text: this.translate.instant(`months.${i === 0 ? 'total' : i}`),
  }));

  constructor(
    private refObjectService: RefObjectService,
    private service: AccountSheetsService,
    private queryParameter: QueryParameterService<AccountSheetParams>,
    private translate: TranslateService,
    private storeService: LocalStoreService,
  ) { }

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

  sortBy$ = this.queryParameter.listen('sortBy').pipe(
    untilDestroyed(this),
    map((value) => {
      const sortBy = stringParameter(value.sortBy, defaultParams.sortBy);

      let field = JournalEntryOrderBy.INVOICE_DATE;

      if (sortBy === JournalEntryOrderBy.SERVICE_DATE) {
        field = JournalEntryOrderBy.SERVICE_DATE;
      } else if (sortBy === JournalEntryOrderBy.USTVA_DATE) {
        field = JournalEntryOrderBy.USTVA_DATE;
      }

      return field;
    }),
    shareReplay(1),
  );

  year$ = this.queryParameter.listen('sortBy', 'minDocumentDate', 'minServiceDate', 'minUstvaDate').pipe(
    untilDestroyed(this),
    map((params) => {
      const sortBy = stringParameter(params.sortBy, defaultParams.sortBy);
      let minDocumentDate = dateParameter(params.minDocumentDate);
      const minServiceDate = dateParameter(params.minServiceDate);
      const minUstvaDate = dateParameter(params.minUstvaDate);

      if (!minDocumentDate && !minServiceDate && !minUstvaDate) {
        minDocumentDate = dateParameter(defaultParams.minDocumentDate);
      }

      let usedDate = minDocumentDate;

      if (sortBy === JournalEntryOrderBy.SERVICE_DATE) {
        usedDate = minServiceDate;
      } else if (sortBy === JournalEntryOrderBy.USTVA_DATE) {
        usedDate = minUstvaDate;
      }

      const year = usedDate?.getFullYear() ?? new Date().getFullYear();

      return year;
    }),
    shareReplay(1),
  );

  month$ = this.queryParameter.listen('sortBy', 'minDocumentDate', 'minServiceDate', 'minUstvaDate').pipe(
    untilDestroyed(this),
    map((params) => {
      const sortBy = stringParameter(params.sortBy, defaultParams.sortBy);
      let minDocumentDate = dateParameter(params.minDocumentDate);
      const minServiceDate = dateParameter(params.minServiceDate);
      const minUstvaDate = dateParameter(params.minUstvaDate);

      if (!minDocumentDate && !minServiceDate && !minUstvaDate) {
        minDocumentDate = dateParameter(defaultParams.minDocumentDate);
      }

      let usedDate = minDocumentDate;

      if (sortBy === JournalEntryOrderBy.SERVICE_DATE) {
        usedDate = minServiceDate;
      } else if (sortBy === JournalEntryOrderBy.USTVA_DATE) {
        usedDate = minUstvaDate;
      }

      const month = usedDate?.getMonth() ?? new Date().getMonth();

      return month;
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
  years$ = this.queryParameter.listen('unitId', 'sortBy').pipe(
    untilDestroyed(this),
    distinctUntilChanged(),
    map((params) => {
      const unitId = numberParameter(params.unitId, 0);
      const sortBy = stringParameter(params.sortBy, defaultParams.sortBy);
      return { unitId, sortBy };
    }),
    filter((params) => params.unitId > 0),
    tap(() => this.loadingYears$.next(true)),
    switchMap(({ unitId, sortBy }) => {

      let field = JournalEntryOrderBy.INVOICE_DATE;
      if (sortBy === JournalEntryOrderBy.SERVICE_DATE) {
        field = JournalEntryOrderBy.SERVICE_DATE;
      } else if (sortBy === JournalEntryOrderBy.USTVA_DATE) {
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
  months$ = combineLatest([
    this.queryParameter.listen('unitId'),
    this.sortBy$,
    this.year$
  ])
    .pipe(
      untilDestroyed(this),
      distinctUntilChanged(),
      map(([params, sortBy, year]) => {
        return {
          unitId: numberParameter(params.unitId, 0),
          sortBy,
          year
        };
      }),
      filter((params) => params.unitId > 0),
      tap(() => this.loadingMonths$.next(true)),
      switchMap(({ unitId, sortBy, year }) => {
        const fetchParams = {
          unitId,
          field: sortBy,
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

  selectSortBy([sortBy]: JournalEntryOrderBy[]) {
    this.selectYearOrMonth(null, null, sortBy);
  }

  selectYear(year: number) {
    this.selectYearOrMonth(year, null, null);
  }

  selectMonth(month: number) {
    this.selectYearOrMonth(null, month, null);
  }

  /**
   * Sets the query parameter for the date filters according to the selected year, month and sortBy
   * Resets the date filters that are not used
   * @param _year
   * @param _month
   * @param _sortBy
   */
  private async selectYearOrMonth(_year: number, _month: number, _sortBy: JournalEntryOrderBy) {
    const year = _year !== null ? _year : await firstValueFrom(this.year$);
    const month = _month !== null ? _month : await firstValueFrom(this.month$);
    const sortBy = _sortBy !== null ? _sortBy : await firstValueFrom(this.sortBy$);

    const params = {
      minDocumentDate: null,
      maxDocumentDate: null,
      minServiceDate: null,
      maxServiceDate: null,
      minUstvaDate: null,
      maxUstvaDate: null,
      sortBy,
      cursor: defaultParams.cursor,
      pageType: defaultParams.pageType,
    };

    // we are using 0 as total year
    const _startOf = month !== 0 ? formater(startOfMonth) : formater(startOfYear);
    const _endOf = month !== 0 ? formater(endOfMonth) : formater(endOfYear);

    if (sortBy === JournalEntryOrderBy.SERVICE_DATE) {
      params.minServiceDate = _startOf(new Date(year, month, 1));
      params.maxServiceDate = _endOf(new Date(year, month, 1));
    } else if (sortBy === JournalEntryOrderBy.USTVA_DATE) {
      params.minUstvaDate = _startOf(new Date(year, month, 1));
      params.maxUstvaDate = _endOf(new Date(year, month, 1));
    } else if (sortBy === JournalEntryOrderBy.INVOICE_DATE) {
      params.minDocumentDate = _startOf(new Date(year, month, 1));
      params.maxDocumentDate = _endOf(new Date(year, month, 1));
    } else {
      params.sortBy = JournalEntryOrderBy.INVOICE_DATE;
      params.minDocumentDate = _startOf(new Date(year, month, 1));
      params.maxDocumentDate = _endOf(new Date(year, month, 1));
    }

    this.queryParameter.setParams(params);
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

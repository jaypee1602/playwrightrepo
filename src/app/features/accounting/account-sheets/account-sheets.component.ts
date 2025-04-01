import { Component } from '@angular/core';
import { STORED_REFOBJECT_KEY } from '@app/shared/constants/store.constants';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { Account, JournalEntry } from '@app/shared/models';
import { LocalStoreService, RefObjectService } from '@app/shared/services/local';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, catchError, combineLatest, distinctUntilChanged, filter, map, of, shareReplay, switchMap, tap } from 'rxjs';
import { AccountSheetParams, JournalEntryOrderBy, MonthsParams, YearsParams } from './account-sheets.interface';
import { AccountSheetsService } from './account-sheets.service';
import { defaultParams } from './default-parameters';
import { numberParameter, stringParameter } from './utils';

@UntilDestroy()
@Component({
    selector: 'do-account-sheets',
    templateUrl: './account-sheets.component.html',
    styleUrls: ['./account-sheets.component.scss'],
})
export class AccountSheetsComponent {

    // build orderby items, these are static
    orderBys = [
        { value: JournalEntryOrderBy.DOCUMENT_DATE, text: this.translate.instant('views.accountSheets.dateTypes.invoiceDate') },
        { value: JournalEntryOrderBy.SERVICE_DATE, text: this.translate.instant('views.accountSheets.dateTypes.serviceDate') },
        { value: JournalEntryOrderBy.USTVA_DATE, text: this.translate.instant('views.accountSheets.dateTypes.preliminaryVatReturnDate') },
    ];

    // build months for filter, these are static
    months = Array.from({ length: 13 }, (_, i) => ({
        value: i,
        text: this.translate.instant(`months.${i === 0 ? 'total' : i}`)
    }));

    constructor(
        private refObjectService: RefObjectService,
        private service: AccountSheetsService,
        private queryParameter: QueryParameterService<AccountSheetParams>,
        private translate: TranslateService,
        private storeService: LocalStoreService,
    ) {
    }

    // ngOnInit(): void {
    //     // set unitid to last used when no unitid is provided by query params
    //     const lastUsedUnitId = this.storeService.getPersisted(STORED_REFOBJECT_KEY);

    //     combineLatest([this.unitId$, this.units$, this.accountNumber$, this.accountNumbers$])
    //         .pipe(
    //             untilDestroyed(this),
    //             distinctUntilChanged(),
    //             filter(([unitId, units, accountNumber, accountNumbers]) => {
    //                 console.log(unitId, units, lastUsedUnitId, accountNumber, accountNumbers);
    //                 return true;
    //             }),
    //         )
    //         .subscribe(([unitId, units, accountNumber, accountNumbers]) => {
    //             const n = {};

    //             if (!unitId && lastUsedUnitId) {
    //                 n["unitId"] = lastUsedUnitId;
    //             } else if (!unitId && units.length > 0) {
    //                 n["unitId"] = units[0].value;
    //             } else if (unitId && (accountNumbers && accountNumbers.length > 0) && (!accountNumber || accountNumber === 0)) {
    //                 n["accountNumber"] = accountNumbers[0].value;
    //             }

    //             if (Object.keys(n).length > 0) { this.queryParameter.setParams(n); }
    //         })

    // }

    loadingAccounts$ = new BehaviorSubject<boolean>(false);
    loadingYears$ = new BehaviorSubject<boolean>(false);
    loadingMonths$ = new BehaviorSubject<boolean>(false);
    loading$ = new BehaviorSubject<boolean>(false);

    error$ = new BehaviorSubject<Error | false>(false);
    hasError$ = this.error$.pipe(untilDestroyed(this), map((e) => e !== false));
    errorMessage$ = this.error$.pipe(untilDestroyed(this), map((e) => { if (e === false) { return ''; } else { return (e as Error).message ?? 'Error' } }));

    pageInfo$ = new BehaviorSubject<PageInfo>(null);
    parmatersMissing$ = new BehaviorSubject(true);

    selection$ = new BehaviorSubject<(string | number)[]>([]);

    unitId$ = this.queryParameter.listen('unitId').pipe(untilDestroyed(this), map(value => numberParameter(value.unitId, 0)));
    accountNumber$ = this.queryParameter.listen('accountNumber').pipe(untilDestroyed(this), map(value => numberParameter(value.accountNumber)));
    orderBy$ = this.queryParameter.listen('orderBy').pipe(untilDestroyed(this), map(value => stringParameter(value.orderBy, defaultParams.orderBy)));
    year$ = this.queryParameter.listen('year').pipe(untilDestroyed(this), map(value => numberParameter(value.year, defaultParams.year)));
    month$ = this.queryParameter.listen('month').pipe(untilDestroyed(this), map(value => numberParameter(value.month, defaultParams.month)));

    // prepare all unit items
    units$ = this.refObjectService.refObjects$
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map((refObjects) => refObjects.map((refObject) => ({
                value: refObject.id,
                text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
            }))),
            tap((units) => {
                // set first unit or last used unit as default
                if (units.length > 0 && !this.queryParameter.getParam('unitId')) {
                    const lastUsedUnitId = this.storeService.getPersisted(STORED_REFOBJECT_KEY);
                    this.updateQueryParameter('unitId', lastUsedUnitId ?? units[0].value);
                }
            })
        );

    // prepare all year items
    years$ = this.queryParameter
        .listen('unitId', 'orderBy')
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map((params) => {
                const unitId = numberParameter(params.unitId, 0);
                const orderBy = stringParameter(params.orderBy, defaultParams.orderBy);
                return { unitId, orderBy };
            }),
            filter((params) => params.unitId > 0),
            tap(() => this.loadingYears$.next(true)),
            switchMap(({ unitId, orderBy }) => {
                const fetchParams = {
                    unitId,
                    field: orderBy,
                    status: ["CREATED", "REVIEWED", "EXPORTED"]
                } as YearsParams;

                return this.service.fetchYears(fetchParams);
            }),
            map(({ data }) => data.map(year => ({ value: year, text: year.toString() }))),
            tap(() => this.loadingYears$.next(false)),
        );

    // prepare all months items
    months$ = this.queryParameter
        .listen('unitId', 'orderBy', 'year')
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map((params) => {
                const unitId = numberParameter(params.unitId, 0);
                const orderBy = stringParameter(params.orderBy, defaultParams.orderBy);
                const year = numberParameter(params.year, defaultParams.year);
                return { unitId, orderBy, year };
            }),
            filter((params) => params.unitId > 0),
            tap(() => this.loadingMonths$.next(true)),
            switchMap(({ unitId, orderBy, year }) => {
                const fetchParams = {
                    unitId,
                    field: orderBy,
                    year,
                    status: ["CREATED", "REVIEWED", "EXPORTED"]
                } as MonthsParams;

                return this.service.fetchMonths(fetchParams);
            }),
            map(({ data }) => data.map(month => Number(month.toString().split("-")[1]))),
            tap(() => this.loadingMonths$.next(false)),
        );

    // prepare all account items
    accountNumbers$ = this.queryParameter
        .listen('unitId')
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map((params) => {
                const unitId = numberParameter(params.unitId, 0);
                return { unitId };
            }),
            filter((params) => params.unitId > 0),
            tap(() => this.loadingAccounts$.next(true)),
            switchMap(({ unitId }) => {
                return this.service.fetchAccounts(unitId)
            }),
            map(({ data }) => data.map((account) => ({
                value: account.number,
                number: account.number,
                name: account.name,
                label: account.number.toString().padStart(4, '0'),
                text: account.name
            })).sort((a, b) => a.value - b.value)),
            tap((accounts) => {
                // set first account as default
                if (accounts.length > 0 && !this.queryParameter.getParam('accountNumber')) {
                    this.queryParameter.setParam("accountNumber", accounts[0].value);
                }
            }),
            tap(() => this.loadingAccounts$.next(false)),
        );

    // the current select account
    accountItem$ = combineLatest([this.accountNumber$, this.accountNumbers$])
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map(([accountNumber, accountNumbers]) => {
                if (!accountNumber || !accountNumbers) {
                    return null;
                }

                const accounts = accountNumbers ?? [];

                const account = accounts.find((item) => item.number === accountNumber);
                return account;
            })
        );

    // data
    data$ =
        this.queryParameter
            .listen('unitId', 'accountNumber', 'cursor', 'pageType', 'limit', 'orderBy', 'order', 'year', 'month')
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                map((params) => {
                    const unitId = numberParameter(params.unitId, 0);
                    const accountNumber = numberParameter(params.accountNumber, 0);
                    const year = numberParameter(params.year, defaultParams.year);
                    const month = numberParameter(params.month, defaultParams.month);
                    const cursor = stringParameter(params.cursor, defaultParams.cursor);
                    const pageType = stringParameter(params.pageType, defaultParams.pageType);
                    const limit = numberParameter(params.limit, defaultParams.limit);
                    const orderBy = stringParameter(params.orderBy, defaultParams.orderBy);
                    const order = stringParameter(params.order, defaultParams.order);

                    const paramtersMissing = !unitId || unitId === 0 || !accountNumber || accountNumber === 0;

                    return { unitId, accountNumber, year, month, cursor, pageType, limit, orderBy, order, paramtersMissing };
                }),
                tap(({ paramtersMissing }) => {
                    this.parmatersMissing$.next(paramtersMissing);
                }),
                filter(({ paramtersMissing }) => !paramtersMissing),
                tap(() => this.loading$.next(true)),
                switchMap((params) => {
                    const fetchParams = params as AccountSheetParams;
                    return this.service.fetchData(fetchParams);
                }),
                map<any, JournalEntry[]>(({ data, errors, hasError }) => {
                    if (hasError) this.error$.next(errors[0]);
                    this.pageInfo$.next(data?.journalEntries?.pageInfo);
                    return data?.journalEntries?.edges?.map((edge) => edge.node) ?? [];
                }),
                tap(() => this.loading$.next(false)),
                catchError(error => {
                    this.loading$.next(false);
                    this.error$.next(error);
                    return of([]);
                }),
                shareReplay(1)
            );

    // is true when data contains no items
    emtpyData$ = this.data$
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map((data: []) => data.length === 0)
        );

    // this is do-accounts-select 
    selectAccount(account: Account) {
        this.updateQueryParameter('accountNumber', account.value);
    }

    // updates an query paramter in the url
    // this can trigger loading data
    updateQueryParameter(key: any, value: any): void {

        const q = {
            [key]: value,
        }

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

    // user changed selected rows in table
    onSelectionChange(ids: string[]): void {
        this.selection$.next(ids);
    }

}
import { Component, OnInit } from '@angular/core';
import { PageInfo } from '@app/shared/grapql/graphql-types';
import { Account, JournalEntry } from '@app/shared/models';
import { BookingAccountService } from '@app/shared/services/graphql/booking-accounts.graphql.service';
import { LocalStoreService, RefObjectService } from '@app/shared/services/local';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { TranslateService } from '@ngx-translate/core';
import { BehaviorSubject, catchError, combineLatest, debounceTime, distinctUntilChanged, map, mergeMap, Observable, of, skipWhile, tap } from 'rxjs';
import { AccountItem, AccountSheetParams, JournalEntryOrderBy } from './account-sheets.interface';
import { AccountSheetsService } from './account-sheets.service';
import { defaultParams } from './default-parameters';
import { numberParameter, stringParameter } from './utils';
import { STORED_REFOBJECT_KEY } from '@app/shared/constants/store.constants';

@UntilDestroy()
@Component({
    selector: 'do-account-sheets',
    templateUrl: './account-sheets.component.html',
    styleUrls: ['./account-sheets.component.scss'],
})
export class AccountSheetsComponent implements OnInit {

    // build orderby items
    orderBys = [
        { value: JournalEntryOrderBy.DOCUMENT_DATE, text: this.translate.instant('views.dateTypes.invoiceDate') },
        { value: JournalEntryOrderBy.BOOKING_DATE, text: this.translate.instant('views.dateTypes.bookingDate') },
        { value: JournalEntryOrderBy.SERVICE_DATE, text: this.translate.instant('views.dateTypes.serviceDate') },
        { value: JournalEntryOrderBy.USTVA_DATE, text: this.translate.instant('views.dateTypes.preliminaryVatReturnDate') },
    ];

    // build years for filter
    years = Array.from({ length: 11 }, (_, i) => {
        const year = new Date().getFullYear() - 10 + i;
        return { value: year, text: year.toString() };
    });


    // build months for filter
    months = Array.from({ length: 13 }, (_, i) => ({
        value: i,
        text: this.translate.instant(`months.${i === 0 ? 'total' : i}`)
    }));

    constructor(
        private refObjectService: RefObjectService,
        private bookingAccountService: BookingAccountService,
        private service: AccountSheetsService,
        private queryParameter: QueryParameterService<AccountSheetParams>,
        private translate: TranslateService,
        private storeService: LocalStoreService,
    ) {
    }

    parmatersMissing$ = new BehaviorSubject(true);

    // Use debouncing to prevent flickering for the user
    _loading$ = new BehaviorSubject<boolean>(true);
    loading$: Observable<boolean> =
        this._loading$.pipe(
            distinctUntilChanged(),
            debounceTime(120),
        );

    loadingAccounts$ = new BehaviorSubject<boolean>(false);

    error$ = new BehaviorSubject<Error | false>(false);
    hasError$ = this.error$.pipe(untilDestroyed(this), map((e) => e !== false));
    errorMessage$ = this.error$.pipe(untilDestroyed(this), map((e) => { if (e === false) { return ''; } else { return (e as Error).message ?? 'Error' } }));

    data$ = new BehaviorSubject<JournalEntry[]>(null);
    pageInfo$ = new BehaviorSubject<PageInfo>(null);

    selection$ = new BehaviorSubject<(string | number)[]>([]);

    accountNumber$ = this.queryParameter.listen('accountNumber').pipe(untilDestroyed(this), map(value => numberParameter(value.accountNumber)));
    unitId$ = this.queryParameter.listen('unitId').pipe(untilDestroyed(this), map(value => numberParameter(value.unitId)));
    orderBy$ = this.queryParameter.listen('orderBy').pipe(untilDestroyed(this), map(value => stringParameter(value.orderBy, defaultParams.orderBy)));
    year$ = this.queryParameter.listen('year').pipe(untilDestroyed(this), map(value => numberParameter(value.year, defaultParams.year)));
    month$ = this.queryParameter.listen('month').pipe(untilDestroyed(this), map(value => numberParameter(value.month, defaultParams.month)));

    emtpyData$ = this.data$.pipe(map(value => !value || value.length === 0));

    unitIds$ = new BehaviorSubject<any>(null);
    accountNumbers$ = new BehaviorSubject<AccountItem[]>(null);

    // prepare all account items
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

    ngOnInit(): void {

        // set unitid to last used when no unitid is provided by query params
        const lastUsedUnitId = this.storeService.getPersisted(STORED_REFOBJECT_KEY);
        if (!this.queryParameter.getParam('unitId') && lastUsedUnitId) {
            this.queryParameter.setParam('unitId', lastUsedUnitId)
        }

        // load all units
        this.refObjectService.refObjects$
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
            )
            .subscribe((refObjects) => {
                const items = refObjects.map((refObject) => ({
                    value: refObject.id,
                    text: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
                }));
                this.unitIds$.next(items);
            });


        // load all accounts when user selects unit
        this.unitId$
            .pipe(
                untilDestroyed(this),
                tap(() => this.loadingAccounts$.next(true)), // always set loading to true
                map((id) => Number(id)),
                skipWhile((id) => !id || isNaN(id)),
                distinctUntilChanged(),
                mergeMap((id) => this.bookingAccountService.getAccountsForUnit(id)),
            ).subscribe((accounts) => {

                const items = accounts.map((account) => ({
                    value: account.number,
                    number: account.number,
                    name: account.name,
                    label: account.number.toString().padStart(4, '0'),
                    text: account.name
                }));

                this.accountNumbers$.next(items);

                this.loadingAccounts$.next(false);
            });

        // load data when one of the query paramters changed
        this.queryParameter
            .listen('unitId', 'accountNumber', 'cursor', 'pageType', 'limit', 'orderBy', 'order', 'year', 'month')
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                tap(() => this._loading$.next(true)), // always set loading to true
                tap(() => this.error$.next(false)), // always set paramtersMissing to false
                map((params) => {
                    const unitId = numberParameter(params.unitId);
                    const accountNumber = numberParameter(params.accountNumber);
                    const year = numberParameter(params.year, defaultParams.year);
                    const month = numberParameter(params.month, defaultParams.month);
                    const cursor = stringParameter(params.cursor, defaultParams.cursor);
                    const pageType = stringParameter(params.pageType, defaultParams.pageType);
                    const limit = numberParameter(params.limit, defaultParams.limit);
                    const orderBy = stringParameter(params.orderBy, defaultParams.orderBy);
                    const order = stringParameter(params.order, defaultParams.order);
                    return { unitId, accountNumber, year, month, cursor, pageType, limit, orderBy, order };
                }),
                mergeMap(({ unitId, accountNumber, year, month, cursor, limit, pageType, orderBy, order }) => {

                    // only fetch data if unit and sheet are set
                    const paramtersMissing = !unitId || !accountNumber;
                    if (paramtersMissing) {
                        return of({
                            paramtersMissing: true,
                            error: false,
                        });
                    }

                    const fetchParams = {
                        unitId,
                        accountNumber,
                        cursor,
                        pageType,
                        limit,
                        orderBy,
                        order,
                        year,
                        month,
                    } as AccountSheetParams;

                    return this.service.fetchData(fetchParams)
                }),
                catchError((error) => {
                    console.error(error);
                    return of({
                        error: true,
                    })
                }),
            )
            .subscribe(({ data, paramtersMissing, errors, hasError }) => {

                this.parmatersMissing$.next(paramtersMissing ?? false);

                if (hasError) {
                    this.error$.next(errors[0]);
                } else {
                    this.error$.next(false);
                }

                if (data?.journalEntries) {
                    this.pageInfo$.next(data.journalEntries.pageInfo);
                    this.data$.next(data.journalEntries.edges.map((edge) => edge.node));
                } else {
                    this.data$.next([]);
                }

                this._loading$.next(false);
            });


    }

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
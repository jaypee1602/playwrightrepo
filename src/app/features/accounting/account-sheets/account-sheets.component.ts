import { Component, OnInit } from "@angular/core";
import { PageInfo } from "@app/shared/grapql/graphql-types";
import { Account, JournalEntry } from "@app/shared/models";
import { BookingAccountService } from '@app/shared/services/graphql/booking-accounts.graphql.service';
import { RefObjectService } from "@app/shared/services/local";
import { UntilDestroy, untilDestroyed } from "@ngneat/until-destroy";
import { TranslateService } from "@ngx-translate/core";
import { BehaviorSubject, catchError, combineLatest, distinctUntilChanged, map, mergeMap, of, skipWhile, tap } from "rxjs";
import { AccountItem, AccountSheetParams, JournalEntryOrderBy } from "./account-sheets.interface";
import { AccountSheetsService } from "./account-sheets.service";
import { defaultParams } from "./default-parameters";
import { QueryParameterService } from "./query-parameter-service";
import { buildYearMonth, numberParameter, stringParameter } from "./utils";

@UntilDestroy()
@Component({
    selector: 'do-account-sheets',
    templateUrl: './account-sheets.component.html',
    styleUrls: ['./account-sheets.component.scss'],
})
export class AccountSheetsComponent implements OnInit {

    constructor(
        private refObjectService: RefObjectService,
        private bookingAccountService: BookingAccountService,
        private service: AccountSheetsService,
        private queryParameter: QueryParameterService<AccountSheetParams>,
        private translate: TranslateService
    ) { }

    parmatersMissing$ = new BehaviorSubject(true);
    loading$ = new BehaviorSubject<boolean>(true);
    loadingSummary$ = new BehaviorSubject<boolean>(true);
    hasError$ = new BehaviorSubject<boolean>(false);

    data$ = new BehaviorSubject<JournalEntry[]>(null);
    pageInfo$ = new BehaviorSubject<PageInfo>(null);

    selection$ = new BehaviorSubject<(string | number)[]>([]);

    accountId$ = this.queryParameter.listen("accountId").pipe(untilDestroyed(this), map(value => value.accountId));
    unitId$ = this.queryParameter.listen("unitId").pipe(untilDestroyed(this), map(value => value.unitId));
    orderBy$ = this.queryParameter.listen("orderBy").pipe(untilDestroyed(this), map(value => value.orderBy ?? defaultParams.orderBy));
    year$ = this.queryParameter.listen("year").pipe(untilDestroyed(this), map(value => Number(value.year ?? defaultParams.year)));
    yearMonth$ = this.queryParameter.listen("yearMonth").pipe(untilDestroyed(this), map(value => Number(value.yearMonth ?? defaultParams.yearMonth)));

    hasAccountId$ = this.accountId$.pipe(map(value => !!value));

    emtpyData$ = this.data$.pipe(map(value => !value || value.length === 0));

    unitIds$ = new BehaviorSubject<any>(null);

    accountIds$ = new BehaviorSubject<AccountItem[]>(null);

    orderBys$ = of([
        { value: JournalEntryOrderBy.DOCUMENT_DATE, label: this.translate.instant('views.dateTypes.documentDate') },
        { value: JournalEntryOrderBy.BOOKING_DATE, label: this.translate.instant('views.dateTypes.bookingDate') },
        { value: JournalEntryOrderBy.SERVICE_DATE, label: this.translate.instant('views.dateTypes.serviceDate') },
        { value: JournalEntryOrderBy.USTVA_DATE, label: this.translate.instant('views.dateTypes.preliminaryVatReturnDate') },
    ]);

    years$ = of(
        Array.from({ length: 11 }, (_, i) => {
            const year = new Date().getFullYear() - 10 + i;
            return { value: year, label: year.toString() };
        })
    );

    yearMonths$ = of(
        Array.from({ length: 13 }, (_, i) => ({
            value: i,
            label: this.translate.instant(`months.${i === 0 ? 'total' : i}`)
        }))
    );

    accountItem$ = combineLatest([this.accountId$, this.accountIds$])
        .pipe(
            untilDestroyed(this),
            distinctUntilChanged(),
            map(([accountId, accountIds]) => {
                if (!accountId || !accountIds) {
                    return null;
                }

                const accounts = accountIds ?? [];
                const account = accounts.find((item) => item.value === accountId.toString());
                return account;
            })
        );

    ngOnInit(): void {
        this.refObjectService.refObjects$
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
            )
            .subscribe((refObjects) => {
                const items = refObjects.map((refObject) => ({
                    value: refObject.id.toString(),
                    label: refObject.name ?? `${refObject.firstName} ${refObject.lastName}`,
                }));
                this.unitIds$.next(items);
            });


        this.unitId$
            .pipe(
                untilDestroyed(this),
                map((id) => Number(id)),
                skipWhile((id) => !id || isNaN(id)),
                distinctUntilChanged(),
                tap(() => console.log("unitId changed")),
                mergeMap((id) => this.bookingAccountService.getAccountsForUnit(id)),
                tap(() => console.log("getAccountsForUnit done")),
                map((accounts) => accounts.filter((item) => item.isBookable)),
            ).subscribe((accounts) => {

                const items = accounts.map((account) => ({
                    value: account.id.toString(),
                    number: account.number,
                    name: account.name,
                    label: `[${account.number.toString().padStart(4, "0")}] ${account.name}`,
                }));
                this.accountIds$.next(items);
            });

        this.queryParameter
            .listen("unitId", "accountId", "cursor", "pageType", "limit", "orderBy", "order", "year", "yearMonth")
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                tap(() => this.loading$.next(true)), // always set loading to true
                tap(() => this.hasError$.next(false)), // always set paramtersMissing to false
                map((params) => {
                    const unitId = numberParameter(params.unitId);
                    const accountId = numberParameter(params.accountId);
                    const year = numberParameter(params.year);
                    const yearMonth = numberParameter(params.yearMonth);
                    const cursor = stringParameter(params.cursor);
                    const pageType = stringParameter(params.pageType);
                    const limit = numberParameter(params.limit);
                    const orderBy = stringParameter(params.orderBy);
                    const order = stringParameter(params.order);
                    return { unitId, accountId, year, yearMonth, cursor, pageType, limit, orderBy, order };
                }),
                mergeMap(({ unitId, accountId, year, yearMonth, cursor, limit, pageType, orderBy, order }) => {

                    // only fetch data if unit and sheet are set
                    const paramtersMissing = !unitId || !accountId;
                    if (paramtersMissing) {
                        return of({
                            paramtersMissing: true,
                            hasError: false,
                        });
                    }

                    const fetchParams = {
                        unitId,
                        accountId,
                        cursor: cursor ? cursor : defaultParams.cursor,
                        pageType: pageType ? pageType : defaultParams.pageType,
                        limit: limit ? limit : defaultParams.limit,
                        orderBy: orderBy ? orderBy : defaultParams.orderBy,
                        order: order ? order : defaultParams.order,
                        ...buildYearMonth(year, yearMonth),
                    } as AccountSheetParams;

                    return this.service.fetchData(fetchParams)
                }),
                catchError((error) => {
                    console.error(error);
                    return of({
                        hasError: true,
                    })
                }),
            )
            .subscribe(({ data, paramtersMissing, hasError }) => {

                this.parmatersMissing$.next(paramtersMissing ?? false);
                this.hasError$.next(hasError ?? false);

                if (data?.journalEntries) {
                    this.pageInfo$.next(data.journalEntries.pageInfo);
                    this.data$.next(data.journalEntries.edges.map((edge) => edge.node));
                } else {
                    this.data$.next([]);
                }

                this.loading$.next(false);
            });


    }

    selectAccount(account: Account) {
        this.updateQueryParameter("accountId", account.value);
    }

    updateQueryParameter(key: any, value: any): void {

        const q = {
            [key]: value,
        }

        // reset page if one of the following parameters is changed
        if (["unitId", "accountId", "limit", "year", "yearMonth", "orderBy", "order"].includes(key)) {
            // jump to first page
            q["cursor"] = null;
            q["pageType"] = null;

            // clear selection
            this.selection$.next([]);
        }

        this.queryParameter.setParams(q);
    }

    // Start: Pagination Account Sheets
    canBackward$ = this.accountId$.pipe(map(value => !!value));
    canForward$ = this.accountId$.pipe(map(value => !!value));

    fastbackward(): void {
        const accountsIds = this.accountIds$.value;
        this.updateQueryParameter("accountId", accountsIds[0].value);
    }

    backward(): void {
        const accountsIds = this.accountIds$.value;
        const accountId = this.queryParameter.getParam("accountId");
        const index = accountsIds.findIndex((item) => item.value === accountId);
        const next = Math.max(index - 1, 0);
        this.updateQueryParameter("accountId", accountsIds[next].value);
    }

    forward(): void {
        const accountsIds = this.accountIds$.value;
        const accountId = this.queryParameter.getParam("accountId");
        const index = accountsIds.findIndex((item) => item.value === accountId);
        const next = Math.min(index + 1, accountsIds.length - 1);
        this.updateQueryParameter("accountId", accountsIds[next].value);
    }

    fastforward(): void {
        const accountsIds = this.accountIds$.value;
        const next = accountsIds.length - 1;
        this.updateQueryParameter("accountId", accountsIds[next].value);
    }
    // End: Pagination Account Sheets

    onSelectionChange(ids: string[]): void {
        this.selection$.next(ids);
    }

}
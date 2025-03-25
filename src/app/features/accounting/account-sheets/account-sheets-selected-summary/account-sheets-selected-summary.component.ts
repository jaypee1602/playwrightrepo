import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, catchError, combineLatest, distinctUntilChanged, filter, map, mergeMap, Observable, of, skip, skipWhile, tap } from 'rxjs';
import { AccountSheetSummery, AccountSheetSummeryParams } from '../account-sheets.interface';
import { numberParameter, stringParameter } from '../utils';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetsService } from '../account-sheets.service';
import { defaultParams } from '../default-parameters';

@UntilDestroy()
@Component({
    selector: 'app-account-sheets-selected-summary',
    templateUrl: './account-sheets-selected-summary.component.html',
    styleUrls: ['./account-sheets-selected-summary.component.scss']
})
export class AccountSheetsSelectedSummaryComponent implements OnInit {

    @Input()
    selection: Observable<string[]> = new BehaviorSubject<string[]>([]);

    hasSummaryError$ = new BehaviorSubject<boolean>(false);
    summary$ = new BehaviorSubject<AccountSheetSummery>(null);
    loadingSummary$ = new BehaviorSubject<boolean>(false);

    visible$ = new BehaviorSubject<boolean>(false);
    summaryCount$: Observable<string>;

    constructor(
        private queryParameter: QueryParameterService<AccountSheetSummeryParams>,
        private service: AccountSheetsService,
    ) { }

    ngOnInit(): void {
        this.summaryCount$ = this.selection.pipe(
            untilDestroyed(this),
            map((selection) => {
                return selection.length.toString();
            })
        );

        combineLatest([this.selection, this.queryParameter.listen('unitId', 'accountNumber', 'orderBy', 'year', 'month')])
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                tap(() => this.loadingSummary$.next(true)), // always set loading to true
                tap(() => this.hasSummaryError$.next(false)), // always set paramtersMissing to false
                filter(([journalEntryPositionIds]) => {
                    this.visible$.next(journalEntryPositionIds.length > 0); // only show if there are selected positions
                    return journalEntryPositionIds.length > 0 // only fetch data if there are selected positions
                }),
                map(([journalEntryPositionIds, params]) => {
                   const unitId = numberParameter(params.unitId);
                    const accountNumber = numberParameter(params.accountNumber);
                    const year = numberParameter(params.year, defaultParams.year);
                     const month = numberParameter(params.month, defaultParams.month);
                    const orderBy = stringParameter(params.orderBy, defaultParams.orderBy);
                    return { unitId, accountNumber, year, month, journalEntryPositionIds, orderBy };
                }),
                mergeMap(({ unitId, accountNumber, journalEntryPositionIds, year, month, orderBy }) => {

                    // only fetch data if unit and sheet are set
                    const paramtersMissing = !unitId || !accountNumber;
                    if (paramtersMissing) {
                        return of({
                            paramtersMissing: true,
                            hasError: false,
                        });
                    }

                    const fetchParams = {
                        unitId,
                        accountNumber,
                        journalEntryPositionIds,
                        orderBy,
                        year,
                        month,
                    } as AccountSheetSummeryParams;

                    return this.service.fetchSummery(fetchParams)
                }),
                catchError((error) => {
                    console.error(error);
                    return of({
                        hasError: true,
                    })
                }),
            )
            .subscribe(({ data, hasError }) => {
                this.hasSummaryError$.next(hasError ?? false);
                this.summary$.next(data?.accountingSheetHead);
                this.loadingSummary$.next(false);
            });
    }

    summaryTotal$ = this.summary$.pipe(
        untilDestroyed(this),
        map((summary) => {
            return summary?.total ?? 0;
        })
    );

    summaryCredit$ = this.summary$.pipe(
        untilDestroyed(this),
        map((summary) => {
            return summary?.credit ?? 0;
        })
    );

    summaryDedit$ = this.summary$.pipe(
        untilDestroyed(this),
        map((summary) => {
            return summary?.debit ?? 0;
        })
    );

    @HostBinding('class.hidden') get hidden() { return !this.visible$.value; }

}
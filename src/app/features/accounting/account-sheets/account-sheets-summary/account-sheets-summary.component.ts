import { Component, HostBinding, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, catchError, distinctUntilChanged, map, mergeMap, of, tap } from 'rxjs';
import { AccountSheetSummery, AccountSheetSummeryParams } from '../account-sheets.interface';
import { numberParameter, stringParameter } from '../utils';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { AccountSheetsService } from '../account-sheets.service';
import { defaultParams } from '../default-parameters';

@UntilDestroy()
@Component({
    selector: 'app-account-sheets-summary',
    templateUrl: './account-sheets-summary.component.html',
    styleUrls: ['./account-sheets-summary.component.scss']
})
export class AccountSheetsSummaryComponent implements OnInit {

    hasSummaryError$ = new BehaviorSubject<boolean>(false);
    summary$ = new BehaviorSubject<AccountSheetSummery>(null);
    loadingSummary$ = new BehaviorSubject<boolean>(false);

    constructor(
        private queryParameter: QueryParameterService<AccountSheetSummeryParams>,
        private service: AccountSheetsService,
    ) { }

    ngOnInit(): void {
        this.queryParameter
            .listen('unitId', 'accountNumber', 'orderBy', 'year', 'month')
            .pipe(
                untilDestroyed(this),
                distinctUntilChanged(),
                tap(() => this.loadingSummary$.next(true)), // always set loading to true
                tap(() => this.hasSummaryError$.next(false)), // always set paramtersMissing to false
                map((params) => {
                    const unitId = numberParameter(params.unitId);
                     const accountNumber = numberParameter(params.accountNumber);
                     const year = numberParameter(params.year, defaultParams.year);
                     const month = numberParameter(params.month, defaultParams.month);
                     const orderBy = stringParameter(params.orderBy, defaultParams.orderBy);
                    return { unitId, accountNumber, year, month, orderBy };
                }),
                mergeMap(({ unitId, accountNumber, year, month, orderBy }) => {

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

                if (data?.accountingSheetHead) {
                    this.summary$.next({
                        total: data.accountingSheetHead.total ?? 0,
                        credit: data.accountingSheetHead.credit ?? 0,
                        debit: data.accountingSheetHead.debit ?? 0,
                        openingBalance: data.accountingSheetHead.openingBalance ?? 0,
                    });
                } else {
                    this.summary$.next(null);
                }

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

    summaryOpeningBalance$ = this.summary$.pipe(
        untilDestroyed(this),
        map((summary) => {
            return summary?.openingBalance ?? 0;
        })
    );


}
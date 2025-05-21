import { Component, OnInit } from '@angular/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { BehaviorSubject, catchError, distinctUntilChanged, map, of, switchMap, tap } from 'rxjs';
import {
  AccountSheetSummary,
  AccountSheetSummaryFetchParams,
  AccountSheetSummaryParams,
  JournalEntryOrderBy,
} from '../account-sheets.interface';
import { AccountSheetsService } from '../account-sheets.service';
import { defaultParams } from '../default-parameters';
import { dateParameter, numberParameter, stringParameter } from '../utils';

@UntilDestroy()
@Component({
  selector: 'do-account-sheets-summary',
  templateUrl: './account-sheets-summary.component.html',
  styleUrls: ['./account-sheets-summary.component.scss'],
})
export class AccountSheetsSummaryComponent implements OnInit {
  hasSummaryError$ = new BehaviorSubject<boolean>(false);
  summary$ = new BehaviorSubject<AccountSheetSummary>(null);
  loadingSummary$ = new BehaviorSubject<boolean>(false);

  constructor(
    private queryParameter: QueryParameterService<AccountSheetSummaryParams>,
    private service: AccountSheetsService,
  ) {}

  ngOnInit(): void {
    this.queryParameter
      .listen(
        'unitId',
        'accountNumber',
        'filterBy',
        'minDocumentDate',
        'maxDocumentDate',
        'minServiceDate',
        'maxServiceDate',
        'minUstvaDate',
        'maxUstvaDate',
      )
      .pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        tap(() => this.loadingSummary$.next(true)), // always set loading to true
        tap(() => this.hasSummaryError$.next(false)), // always set parametersMissing to false
        map((params) => {
          const unitId = numberParameter(params.unitId);
          const accountNumber = numberParameter(params.accountNumber);
          const filterBy = stringParameter(params.filterBy, defaultParams.filterBy);

          let minDocumentDate = dateParameter(params.minDocumentDate);
          const minServiceDate = dateParameter(params.minServiceDate);
          const minUstvaDate = dateParameter(params.minUstvaDate);

          if (!minDocumentDate && !minServiceDate && !minUstvaDate) {
            minDocumentDate = dateParameter(defaultParams.minDocumentDate);
          }

          return { unitId, accountNumber, filterBy, minDocumentDate, minServiceDate, minUstvaDate };
        }),
        switchMap(({ unitId, accountNumber, filterBy, minDocumentDate, minServiceDate, minUstvaDate }) => {
          // only fetch data if unit and sheet are set
          const parametersMissing = !unitId || unitId === 0 || !accountNumber || accountNumber === 0;
          if (parametersMissing) {
            return of({
              parametersMissing: true,
              hasError: false,
              data: null,
            });
          }

          let usedDate = minDocumentDate;

          if (filterBy === JournalEntryOrderBy.SERVICE_DATE) {
            usedDate = minServiceDate;
          } else if (filterBy === JournalEntryOrderBy.USTVA_DATE) {
            usedDate = minUstvaDate;
          }

          const year = usedDate?.getFullYear() ?? new Date().getFullYear();

          const fetchParams = {
            unitId,
            accountNumber,
            filterBy,
            year,
          } as AccountSheetSummaryFetchParams;

          return this.service.fetchSummary(fetchParams);
        }),
        catchError(() => {
          return of({
            hasError: true,
            data: null,
          });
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
    }),
  );

  summaryCredit$ = this.summary$.pipe(
    untilDestroyed(this),
    map((summary) => {
      return summary?.credit ?? 0;
    }),
  );

  summaryDedit$ = this.summary$.pipe(
    untilDestroyed(this),
    map((summary) => {
      return summary?.debit ?? 0;
    }),
  );

  summaryOpeningBalance$ = this.summary$.pipe(
    untilDestroyed(this),
    map((summary) => {
      return summary?.openingBalance ?? 0;
    }),
  );
}

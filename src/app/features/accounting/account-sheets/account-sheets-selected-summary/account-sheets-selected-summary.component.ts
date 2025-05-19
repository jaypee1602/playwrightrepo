import { Component, HostBinding, Input, OnInit } from '@angular/core';
import { QueryParameterService } from '@app/shared/services/local/query-parameter-service/query-parameter-service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import {
  BehaviorSubject,
  catchError,
  combineLatest,
  distinctUntilChanged,
  map,
  Observable,
  of,
  switchMap,
  tap,
} from 'rxjs';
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
  selector: 'do-account-sheets-selected-summary',
  templateUrl: './account-sheets-selected-summary.component.html',
  styleUrls: ['./account-sheets-selected-summary.component.scss'],
})
export class AccountSheetsSelectedSummaryComponent implements OnInit {
  @Input()
  selection: Observable<string[]> = new BehaviorSubject<string[]>([]);

  hasSummaryError$ = new BehaviorSubject<boolean>(false);
  summary$ = new BehaviorSubject<AccountSheetSummary>(null);
  loadingSummary$ = new BehaviorSubject<boolean>(false);

  visible$ = new BehaviorSubject<boolean>(false);
  countVisible$ = new BehaviorSubject<boolean>(false);
  summaryCount$: Observable<string>;

  constructor(
    private queryParameter: QueryParameterService<AccountSheetSummaryParams>,
    private service: AccountSheetsService,
  ) {}

  ngOnInit(): void {
    this.summaryCount$ = this.selection.pipe(
      untilDestroyed(this),
      map((selection) => {
        return selection.length.toString();
      }),
    );

    combineLatest([
      this.selection,
      this.queryParameter.listen(
        'unitId',
        'accountNumber',
        'filterBy',
        'minDocumentDate',
        'maxDocumentDate',
        'minServiceDate',
        'maxServiceDate',
        'minUstvaDate',
        'maxUstvaDate',
      ),
    ])
      .pipe(
        untilDestroyed(this),
        distinctUntilChanged(),
        tap(() => this.loadingSummary$.next(true)), // always set loading to true
        tap(() => this.hasSummaryError$.next(false)), // always set parametersMissing to false
        tap(([journalEntryPositionIds]) => {
          this.visible$.next(journalEntryPositionIds.length > 0);
          this.countVisible$.next(journalEntryPositionIds.length > 0);
        }),
        map(([journalEntryPositionIds, params]) => {
          const unitId = numberParameter(params.unitId, 0);
          const accountNumber = numberParameter(params.accountNumber, 0);
          const filterBy = stringParameter(params.filterBy, defaultParams.filterBy);

          let minDocumentDate = dateParameter(params.minDocumentDate);
          const minServiceDate = dateParameter(params.minServiceDate);
          const minUstvaDate = dateParameter(params.minUstvaDate);

          if (!minDocumentDate && !minServiceDate && !minUstvaDate) {
            minDocumentDate = dateParameter(defaultParams.minDocumentDate);
          }

          return {
            unitId,
            accountNumber,
            journalEntryPositionIds,
            filterBy,
            minDocumentDate,
            minServiceDate,
            minUstvaDate,
          };
        }),
        switchMap(
          ({
            unitId,
            accountNumber,
            journalEntryPositionIds,
            filterBy,
            minDocumentDate,
            minServiceDate,
            minUstvaDate,
          }) => {
            // only fetch data if unit and sheet are set
            const parametersMissing = unitId === 0 || accountNumber === 0;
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
            const month = usedDate ? usedDate.getMonth() + 1 : new Date().getMonth();

            const fetchParams = {
              unitId,
              accountNumber,
              journalEntryPositionIds,
              filterBy,
              year,
              month,
            } as AccountSheetSummaryFetchParams;

            return this.service.fetchSummary(fetchParams);
          },
        ),
        catchError(() => {
          return of({
            hasError: true,
            data: null,
          });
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

  @HostBinding('class.hidden') get hidden() {
    return !this.visible$.value;
  }
}

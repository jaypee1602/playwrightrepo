import { Component, OnInit, ViewChild } from '@angular/core';
import { debounceTime, merge, Observable, tap, zip } from 'rxjs';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
  Paging,
  PaymentInstanceStatusString,
} from '@app/shared/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/shared/constants';
import { map, take } from 'rxjs/operators';
import {
  InfoUnitFacadeService,
  JournalEntryFacadeService,
  PaymentInstanceFacadeService,
} from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { JournalEntryService, UtilsService } from '@app/shared/services/local';
import { Actions, ofType } from '@ngrx/effects';
import * as actions from '@app/store/entities/paymentInstance/paymentInstance.actions';
import { BookingsReviewFilterComponent } from './bookings-review-filter/bookings-review-filter.component';
import { EditBookingDialogComponent } from './edit-booking-dialog/edit-booking-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-bookings-review',
  templateUrl: './bookings-review.component.html',
  styleUrls: ['./bookings-review.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS_NO_DAYS },
  ],
})
export class BookingsReviewComponent implements OnInit {
  @ViewChild(BookingsReviewFilterComponent) bookingsReviewFilter: BookingsReviewFilterComponent;

  public dateRange;

  public selectedJournalEntryId: number;

  public groupedYears: string[] = [];

  public dateType = DateTypes.preliminaryVatReturnDate;

  public refObjectId: number;

  public isLoadingInfoUnits$: Observable<boolean>;

  public infoUnits$: Observable<InformationUnit[]>;

  public isLoadingJournalEntries$: Observable<boolean>;

  public filteredJournalEntries$: Observable<{ date: string; journalEntries: JournalEntry[] }[]>;

  public filterStatus: string[] = ['CREATED'];

  public groupedJournalEntries: {
    date: string;
    journalEntries: JournalEntry[];
    type: DateTypes;
  }[] = [];

  public paramDate = {
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  private editBookingDialogRef: MatDialogRef<EditBookingDialogComponent>;

  private selectedPagination: Paging;

  private loadLazyCount = 0;

  private perScrollPage = 4;

  public lazyLoader = false;

  private countRequest: number;

  constructor(
    private dialog: MatDialog,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private utilsService: UtilsService,
    private journalEntryService: JournalEntryService,
    private actions$: Actions,
  ) {}

  public ngOnInit(): void {
    this.infoUnits$ = this.infoUnitFacadeService.getInfoUnits();
    this.isLoadingInfoUnits$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.isLoadingJournalEntries$ = this.journalEntryFacadeService.isJournalEntriesLoading();
    this.journalEntryService.eventScroll.pipe(untilDestroyed(this)).subscribe(() => {
      this.loadLazy();
    });
    this.actions$.pipe(ofType(actions.UpdateScheduledPaymentInstanceSuccess)).subscribe(() => {
      this.onSelectRefObject(this.refObjectId);
    });
    merge(
      this.actions$.pipe(ofType(actions.DeleteScheduledPaymentInstancesSuccess)),
      this.actions$.pipe(ofType(actions.DeletePaymentInstanceJournalEntrySuccess)),
      this.actions$.pipe(ofType(actions.UpdatePaymentInstanceSuccess)),
    )
      .pipe(debounceTime(500))
      .subscribe(() => {
        this.onSelectRefObject(this.refObjectId);
      });
  }

  public onSelectRefObject(refObjectId: number): void {
    this.resetScroll();
    this.refObjectId = refObjectId;
    this.filteredJournalEntries$ = this.groupJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
    this.journalEntryFacadeService.clearGroupedJournalEntries();
    this.filterJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
  }

  public selectDateType(dateType: DateTypes): void {
    this.dateType = dateType;
  }

  public selectDateRange(dateRange: { fromDate: Date; toDate: Date }, refObjectId: number): void {
    this.resetScroll();
    this.dateRange = {
      fromDate: this.utilsService.dateYearMonthLeadingZero(dateRange?.fromDate),
      toDate: this.utilsService.dateYearMonthLeadingZero(dateRange?.toDate),
    };

    this.journalEntryFacadeService.clearGroupedJournalEntries();
    this.filteredJournalEntries$ = this.groupJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
    this.filterJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
  }

  public onFilterStatus(statuses: string[], refObjectId: number): void {
    this.resetScroll();
    const { dateType, dateRange } = this;
    this.filterStatus = statuses;
    this.filteredJournalEntries$ = this.groupJournalEntries({ refObjectId, dateType, statuses, dateRange });
    this.journalEntryFacadeService.clearGroupedJournalEntries();
    this.filterJournalEntries({ refObjectId, dateType, statuses, dateRange });
  }

  public onReview(journalEntries: JournalEntry[]): void {
    this.journalEntryFacadeService.updateJournalEntries(this.mapForReview(journalEntries));
    this.bookingsReviewFilter.setActiveFilter('CREATED');
    this.bookingsReviewFilter.setActiveFilter('REVIEWED');
  }

  public onEditBooking({ journalEntry, index }, refObjectId: number, date): void {
    this.selectedJournalEntryId = journalEntry?.id;
    this.journalEntryFacadeService
      .getJournalEntryGroupedPagination(date)
      .pipe(take(1))
      .subscribe((pagination) => {
        this.selectedPagination = pagination;
        this.editBookingDialogRef = this.dialog.open(EditBookingDialogComponent, {
          width: '95vw',
          maxWidth: '95vw',
          height: '95vh',
          maxHeight: '95vh',
          panelClass: [''],
          data: {
            refObjectId,
            journalEntry,
            index,
            date,
            disableNextNavigation: this.isDisableNextNavigation(pagination, index),
            disablePrevNavigation: this.isDisablePRevNavigation(pagination, index),
            dateType: this.dateType,
            paymentInstances: [],
          },
        });
        this.editBookingDialogRefCallbacks(refObjectId, date);
      });
  }

  public onUpdateEditBookingDialog(
    { journalEntries },
    refObjectId,
    disableNextNavigation?,
    disablePrevNavigation?,
  ): void {
    const journalEntry = Array.isArray(journalEntries)
      ? journalEntries?.find((value) => value?.id === this.selectedJournalEntryId)
      : journalEntries;
    if (this.editBookingDialogRef?.componentInstance?.editBookingDialogData) {
      this.editBookingDialogRef.componentInstance.editBookingDialogData = {
        ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
        refObjectId,
        journalEntry,
        disableNextNavigation,
        disablePrevNavigation,
        dateType: this.dateType,
      };
    }
  }

  public navigateJournalEntry(id: number, isNext: boolean, params): void {
    zip([
      this.filteredJournalEntries$,
      this.journalEntryFacadeService.getJournalEntryGroupedPagination(
        this.editBookingDialogRef.componentInstance.editBookingDialogData.date,
      ),
    ])
      .pipe(untilDestroyed(this.editBookingDialogRef.componentInstance))
      .subscribe(([pJournalData, pPagination]) => {
        this.infoUnitFacadeService.deleteInfoUnit();
        this.selectedPagination = pPagination;
        const journalEntries = pJournalData
          ?.filter((item) => item.date === params.date)
          .reduce((acc, val) => [...acc, ...val.journalEntries], []);
        const currentJournalEntryIndex = journalEntries?.findIndex((journalEntry) => journalEntry.id === id);
        const nextJournalEntryIndex = currentJournalEntryIndex + 1;
        const prevJournalEntryIndex = currentJournalEntryIndex - 1;
        let newIndex;
        let journalEntry;
        journalEntry = isNext ? journalEntries[nextJournalEntryIndex] : journalEntries[prevJournalEntryIndex];
        newIndex = isNext ? nextJournalEntryIndex : prevJournalEntryIndex;
        if (currentJournalEntryIndex === -1 && !isNext) {
          journalEntry = journalEntries[this.selectedPagination.pageSize - 1];
          newIndex = this.selectedPagination.pageSize - 1;
        }
        if (journalEntry && pPagination) {
          this.editBookingDialogRef.componentInstance.editBookingDialogData.paymentInstances = [];
          if (journalEntry?.informationUnitId) {
            this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(
              journalEntry?.informationUnitId,
              [
                PaymentInstanceStatusString.PAYMENT_APPROVED,
                PaymentInstanceStatusString.IN_PAYMENT,
                PaymentInstanceStatusString.PAYMENT_FAILED,
                PaymentInstanceStatusString.PAID,
                PaymentInstanceStatusString.PARTIALLY_MATCHED,
                PaymentInstanceStatusString.MATCHED,
              ],
            );
            this.infoUnitFacadeService.loadInfoUnitById(journalEntry?.informationUnitId);
          }
          if (journalEntry) {
            this.selectedJournalEntryId = journalEntry?.id;
            if (this.editBookingDialogRef.componentInstance) {
              this.editBookingDialogRef.componentInstance.editBookingDialogData = {
                ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
                journalEntry,
                dateType: this.dateType,
                refObjectId: journalEntry?.refObjectId,
                disableNextNavigation: this.isDisableNextNavigation(pPagination, newIndex),
                disablePrevNavigation: this.isDisablePRevNavigation(pPagination, newIndex),
                index: newIndex,
              };
            }
          }
        }
      });
  }

  private groupJournalEntries(filters: {
    refObjectId: number;
    dateType: DateTypes;
    statuses: string[];
    dateRange: { fromDate: Date; toDate: Date };
  }) {
    return this.journalEntryFacadeService.getFilteredJournalEntry(filters).pipe(
      tap(() => {
        if (this.lazyLoader) {
          this.countRequest -= 1;
          if (this.countRequest === 0) {
            this.lazyLoader = false;
          }
        }
      }),
      map((groups) =>
        Object.keys(groups).map((date) => ({
          date,
          journalEntries: groups[date],
        })),
      ),
    );
  }

  private filterJournalEntries(filters: {
    refObjectId: number;
    dateType: DateTypes;
    statuses: string[];
    dateRange: { fromDate: Date; toDate: Date };
  }) {
    this.journalEntryFacadeService
      .getGroupedJournalEntriesDates(filters)
      .pipe(untilDestroyed(this))
      .subscribe((years) => {
        this.groupedYears = years;
        this.getGroupedJournalEntriesDates(filters);
      });
  }

  private getGroupedJournalEntriesDates(
    filters: {
      refObjectId: number;
      dateType: DateTypes;
      statuses: string[];
      dateRange: { fromDate: Date; toDate: Date };
    },
    fromLazy = false,
  ) {
    const loadedAmount = this.loadLazyCount * this.perScrollPage;
    this.countRequest = this.groupedYears.slice(loadedAmount, loadedAmount + this.perScrollPage).length;
    if (fromLazy && this.countRequest > 0) {
      this.lazyLoader = true;
    }
    this.groupedYears.slice(loadedAmount, loadedAmount + this.perScrollPage).forEach((date) => {
      this.journalEntryFacadeService.loadJournalEntries({
        dateType: filters.dateType,
        refObjectId: filters.refObjectId,
        statuses: this.filterStatus,
        approved: true,
        date,
        page: 0,
        size: 10,
      });
    });
    this.loadLazyCount += 1;
  }

  private mapForReview(journalEntries: JournalEntry[]) {
    return journalEntries
      .filter((journalEntry) => journalEntry?.id && journalEntry.sourceType !== JournalEntrySourceType.IMPORT)
      .map((journalEntry) => {
        const status =
          journalEntry.status === JournalEntryStatus.CREATED
            ? JournalEntryStatus.REVIEWED
            : JournalEntryStatus.CREATED;
        return {
          id: journalEntry.id,
          sourceType: journalEntry.sourceType,
          status,
        };
      });
  }

  private editBookingDialogRefCallbacks(refObjectId, date): void {
    this.editBookingDialogRef.componentInstance.review
      .pipe(untilDestroyed(this))
      .subscribe((journalEntries: JournalEntry[]) => this.onReview(journalEntries));

    this.editBookingDialogRef.componentInstance.next
      .pipe(
        untilDestroyed(this),
        tap(({ index }) => {
          if (index === this.selectedPagination.pageSize - 1) {
            this.journalEntryFacadeService.loadJournalEntries(
              {
                refObjectId,
                statuses: this.filterStatus,
                date,
                dateType: this.dateType,
                page: this.selectedPagination.currentPageNumber + 1,
                size: this.selectedPagination.pageSize,
              },
              true,
            );
          }
        }),
      )
      .subscribe(({ id, isNext, index }) =>
        this.navigateJournalEntry(id, isNext, { refObjectId, date, dateType: this.dateType }),
      );

    this.editBookingDialogRef.componentInstance.prev
      .pipe(
        untilDestroyed(this),
        tap(({ index }) => {
          if (index === 0) {
            this.journalEntryFacadeService.loadJournalEntries(
              {
                refObjectId,
                statuses: this.filterStatus,
                date,
                dateType: this.dateType,
                page: this.selectedPagination.currentPageNumber - 1,
                size: this.selectedPagination.pageSize,
              },
              true,
            );
          }
        }),
      )
      .subscribe(({ id, isNext, index }) =>
        this.navigateJournalEntry(id, isNext, { refObjectId, date, dateType: this.dateType }),
      );
  }

  public getPagination(date: string) {
    return this.journalEntryFacadeService.getJournalEntryGroupedPagination(date);
  }

  onPaginate(params: { page: number; size: number }, date: string) {
    this.journalEntryFacadeService.loadJournalEntries(
      {
        dateType: this.dateType,
        refObjectId: this.refObjectId,
        statuses: this.filterStatus,
        date,
        page: params.page,
        size: params.size,
      },
      true,
    );
  }

  public isDisablePRevNavigation(pagination: Paging, index: number) {
    return pagination?.currentPageNumber === 0 && index === 0;
  }

  public isDisableNextNavigation(pagination: Paging, index: number) {
    const totalElements = pagination?.totalElements;
    const pageSize = pagination?.pageSize;
    const currentPageNumber = pagination?.currentPageNumber;
    const numberOfElements = pagination?.numberOfElements;

    if (
      typeof totalElements === 'number' &&
      typeof pageSize === 'number' &&
      typeof currentPageNumber === 'number' &&
      typeof numberOfElements === 'number'
    ) {
      return Math.ceil(totalElements / pageSize) === currentPageNumber + 1 && index === numberOfElements - 1;
    }

    return false;
  }

  public loadLazy() {
    if (!this.lazyLoader) {
      this.getGroupedJournalEntriesDates(
        {
          refObjectId: this.refObjectId,
          dateType: this.dateType,
          statuses: this.filterStatus,
          dateRange: this.dateRange,
        },
        true,
      );
    }
  }

  private resetScroll() {
    this.loadLazyCount = 0;
  }
}

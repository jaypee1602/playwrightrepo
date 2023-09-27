import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, combineLatest, tap } from 'rxjs';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
  PaymentInstance,
  Paging,
} from '@app/shared/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/shared/constants';
import { map, shareReplay } from 'rxjs/operators';
import {
  InfoUnitFacadeService,
  JournalEntryFacadeService,
  PaymentInstanceFacadeService,
} from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { UtilsService } from '@app/shared/services/local';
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

  public isManulaBooking: boolean;

  public selectedJournalEntryId: number;

  public groupedYears: string[] = [];

  public dateType = DateTypes.preliminaryVatReturnDate;

  public refObjectId: number;

  public isLoadingInfoUnits$: Observable<boolean>;

  public infoUnits$: Observable<InformationUnit[]>;

  public isLoadingJournalEntries$: Observable<boolean>;

  public isLoadingPaymentInstances$: Observable<boolean>;

  public paymentInstances$: Observable<PaymentInstance[]>;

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

  constructor(
    private dialog: MatDialog,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private utilsService: UtilsService,
  ) {}

  public ngOnInit(): void {
    this.infoUnits$ = this.infoUnitFacadeService.getInfoUnits();
    this.isLoadingInfoUnits$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.paymentInstances$ = this.paymentInstanceFacadeService.getAllPaymentInstances().pipe(shareReplay());
    this.isLoadingJournalEntries$ = this.journalEntryFacadeService.isJournalEntriesLoading();
    this.isLoadingPaymentInstances$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
  }

  public onSelectRefObject(refObjectId: number): void {
    this.refObjectId = refObjectId;
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(refObjectId);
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

  public onEditBooking(
    { informationUnits, paymentInstances, journalEntry, index },
    refObjectId: number,
    date,
  ): void {
    this.isManulaBooking = !paymentInstances?.length;
    this.selectedJournalEntryId = journalEntry?.id;
    const informationUnit = informationUnits?.find((value) => value?.id === journalEntry?.informationUnitId);
    this.journalEntryFacadeService.getJournalEntryGroupedPagination(date).subscribe((pagination) => {
      this.editBookingDialogRef = this.dialog.open(EditBookingDialogComponent, {
        width: '95vw',
        maxWidth: '95vw',
        height: '95vh',
        maxHeight: '95vh',
        panelClass: [''],
        data: {
          refObjectId,
          journalEntry,
          informationUnit,
          index,
          date,
          disableNextNavigation: this.isDisableNextNavigation(pagination, index),
          disablePrevNavigation: this.isDisablePRevNavigation(pagination, index),
          dateType: this.dateType,
          paymentInstances: this.filterPaymentInstancesByDateType(paymentInstances),
        },
      });
      this.editBookingDialogRefCallbacks(refObjectId, date, pagination);
    });
  }

  public onUpdateEditBookingDialog(
    { journalEntries, informationUnits, allPaymentInstances },
    refObjectId,
    disableNextNavigation?,
    disablePrevNavigation?,
  ): void {
    const journalEntry = Array.isArray(journalEntries)
      ? journalEntries?.find((value) => value?.id === this.selectedJournalEntryId)
      : journalEntries;
    const informationUnit = informationUnits?.find((value) => value?.id === journalEntry?.informationUnitId);
    const paymentInstances = allPaymentInstances?.filter(
      (val) => val?.informationUnitId === informationUnit?.id,
    );
    if (this.editBookingDialogRef?.componentInstance?.editBookingDialogData) {
      this.editBookingDialogRef.componentInstance.editBookingDialogData = {
        ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
        refObjectId,
        journalEntry,
        informationUnit,
        disableNextNavigation,
        disablePrevNavigation,
        dateType: this.dateType,
        paymentInstances: this.filterPaymentInstancesByDateType(paymentInstances) || [],
      };
    }
  }

  public navigateJournalEntry(
    id: number,
    isNext: boolean,
    tabSelect: boolean,
    params,
    pagination: Paging,
    index: number,
  ): void {
    combineLatest([
      this.filteredJournalEntries$,
      this.paymentInstances$,
      this.infoUnits$,
      this.journalEntryFacadeService.getJournalEntryGroupedPagination(
        this.editBookingDialogRef.componentInstance.editBookingDialogData.date,
      ),
    ])
      .pipe(untilDestroyed(this))
      .subscribe((data) => {
        const journalEntries = data[0]
          ?.filter((item) => item.date === params.date)
          .reduce((acc, val) => [...acc, ...val.journalEntries], []);
        const currentJournalEntryIndex = journalEntries?.findIndex((journalEntry) => journalEntry.id === id);
        const nextJournalEntryIndex = currentJournalEntryIndex + 1;
        const prevJournalEntryIndex = currentJournalEntryIndex - 1;
        let journalEntry = journalEntries[index];
        if (tabSelect) {
          journalEntry = journalEntries[currentJournalEntryIndex];
        } else {
          journalEntry = isNext
            ? journalEntries[nextJournalEntryIndex]
            : journalEntries[prevJournalEntryIndex];
        }
        const informationUnit = data[2]?.find((value) => value?.id === journalEntry?.informationUnitId);
        const paymentInstances = data[1]?.filter((val) => val?.informationUnitId === informationUnit?.id);
        const newIndex = tabSelect
          ? currentJournalEntryIndex
          : isNext
          ? nextJournalEntryIndex
          : prevJournalEntryIndex;
        if (journalEntry) {
          this.selectedJournalEntryId = journalEntry?.id;
          this.editBookingDialogRef.componentInstance.editBookingDialogData = {
            ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
            journalEntry,
            informationUnit,
            dateType: this.dateType,
            refObjectId: journalEntry?.refObjectId,
            disableNextNavigation: this.isDisableNextNavigation(data[3], newIndex),
            disablePrevNavigation: this.isDisablePRevNavigation(data[3], newIndex),
            index: newIndex,
            paymentInstances: this.filterPaymentInstancesByDateType(paymentInstances) || [],
          };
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
        this.groupedYears.forEach((date) => {
          this.journalEntryFacadeService.loadJournalEntries({
            dateType: filters.dateType,
            refObjectId: filters.refObjectId,
            statuses: this.filterStatus,
            date,
            page: 0,
            size: 10,
          });
        });
      });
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
          status,
        };
      });
  }

  private editBookingDialogRefCallbacks(refObjectId, date, pagination): void {
    this.editBookingDialogRef.componentInstance.review
      .pipe(untilDestroyed(this))
      .subscribe((journalEntries: JournalEntry[]) => this.onReview(journalEntries));

    this.editBookingDialogRef.componentInstance.next
      .pipe(
        untilDestroyed(this),
        tap(({ index }) => {
          if (index === pagination.pageSize - 1) {
            this.journalEntryFacadeService.loadJournalEntries(
              {
                refObjectId,
                statuses: this.filterStatus,
                date,
                dateType: this.dateType,
                page: pagination.currentPageNumber + 1,
                size: pagination.pageSize,
              },
              true,
            );
          }
        }),
      )
      .subscribe(({ id, isNext, index }) =>
        this.navigateJournalEntry(
          id,
          isNext,
          false,
          { refObjectId, date, dateType: this.dateType },
          pagination,
          index === pagination.pageSize - 1 ? -1 : index,
        ),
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
                page: pagination.currentPageNumber - 1,
                size: pagination.pageSize,
              },
              true,
            );
          }
        }),
      )
      .subscribe(({ id, isNext, index }) =>
        this.navigateJournalEntry(
          id,
          isNext,
          false,
          { refObjectId, date, dateType: this.dateType },
          pagination,
          index === 0 ? pagination.pageSize - 1 : index,
        ),
      );

    this.editBookingDialogRef.componentInstance.tabNavigate
      .pipe(untilDestroyed(this))
      .subscribe(({ id, tabSelect, index }) =>
        this.navigateJournalEntry(
          id,
          false,
          tabSelect,
          { refObjectId, date, dateType: this.dateType },
          pagination,
          index,
        ),
      );
  }

  private filterPaymentInstancesByDateType(paymentInstances): PaymentInstance[] {
    return paymentInstances
      ?.map((paymentInstance) => ({
        ...paymentInstance,
        journalEntries: paymentInstance.journalEntries?.filter(
          (journalEntry) => journalEntry?.[this.dateType],
        ),
      }))
      ?.filter((paymentInstance) => paymentInstance?.journalEntries?.length);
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
    return (
      Math.ceil(pagination.totalElements / pagination.pageSize) === pagination.currentPageNumber + 1 &&
      index === pagination.numberOfElements - 1
    );
  }
}

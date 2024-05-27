import { Component, OnInit, ViewChild } from '@angular/core';
import { debounceTime, merge, tap } from 'rxjs';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  JournalEntrySourceType,
  Paging,
  DateTypesGraphQL,
} from '@app/shared/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/shared/constants';
import { take } from 'rxjs/operators';
import { JournalEntryFacadeService, PaymentInstanceFacadeService } from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { UtilsService } from '@app/shared/services/local';
import { Actions, ofType } from '@ngrx/effects';
import * as paymentActions from '@app/store/entities/paymentInstance/paymentInstance.actions';
import * as journalEntryactions from '@app/store/entities/journalEntries/journalEntries.actions';
import { JournalEntriesGraphqlService } from '@app/shared/services/graphql/journal-entries.graphql.service';
import { PageChangeEmit, PageInfo, PageType } from '@app/shared/grapql/graphql-types';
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

  public groupedYearsGraphql: string[] = [];

  public groupedYearsGraphqlFiltered: string[] = [];

  public YearsDropDown: string[] = [];

  public selectedYear: string;

  public dateType = DateTypes.preliminaryVatReturnDate;

  public refObjectId: number;

  public filteredJournalEntries: { date: string; journalEntries: JournalEntry[]; pageInfo: PageInfo }[] = [];

  public filterStatus: string[] = ['CREATED'];

  public paramDate = {
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  private editBookingDialogRef: MatDialogRef<EditBookingDialogComponent>;

  private selectedPagination: Paging;

  public lazyLoader = false;

  private clickedReview = false;

  constructor(
    private dialog: MatDialog,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private utilsService: UtilsService,
    private actions$: Actions,
    private journalEntriesGraphqlService: JournalEntriesGraphqlService,
  ) {}

  public ngOnInit(): void {
    this.actions$.pipe(ofType(paymentActions.UpdateScheduledPaymentInstanceSuccess)).subscribe(() => {
      this.getMonths(this.selectedYear, true);
    });
    this.actions$.pipe(ofType(journalEntryactions.UpdateJournalEntriesSuccess)).subscribe(() => {
      if (!this.clickedReview) {
        this.getYears(true);
        this.clickedReview = false;
      }
    });
    merge(
      this.actions$.pipe(ofType(paymentActions.DeleteScheduledPaymentInstancesSuccess)),
      this.actions$.pipe(ofType(paymentActions.DeletePaymentInstanceJournalEntrySuccess)),
      this.actions$.pipe(ofType(paymentActions.UpdatePaymentInstanceSuccess)),
    )
      .pipe(debounceTime(500))
      .subscribe(() => {
        this.onSelectRefObject(this.refObjectId);
      });
  }

  public onSelectRefObject(refObjectId: number): void {
    this.refObjectId = refObjectId;
    this.getYears();
  }

  public selectDateType(dateType: DateTypes): void {
    this.dateType = dateType;
  }

  public selectDateRange(dateRange: { fromDate: Date; toDate: Date }, refObjectId: number): void {
    this.dateRange = {
      fromDate: this.utilsService.dateYearMonthLeadingZero(dateRange?.fromDate),
      toDate: this.utilsService.dateYearMonthLeadingZero(dateRange?.toDate),
    };
    this.getMonths();
  }

  public onFilterStatus(statuses: string[], refObjectId: number): void {
    this.filterStatus = statuses;
    this.getMonths(this.selectedYear, true);
  }

  public onReview(journalEntries: JournalEntry[]): void {
    this.clickedReview = true;
    this.journalEntryFacadeService.updateJournalEntries(this.mapForReview(journalEntries));
    this.bookingsReviewFilter.setActiveFilter('CREATED', false);
    this.bookingsReviewFilter.setActiveFilter('REVIEWED', true);
  }

  public onEditBooking({ journalEntry, index }, refObjectId: number, date): void {
    const { journalEntries } = this.filteredJournalEntries.filter((entry) => entry.date === date)[0];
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
            date,
            disableNextNavigation: index === journalEntries.length - 1,
            disablePrevNavigation: index === 0,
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
    const { journalEntries } = this.filteredJournalEntries.filter((entry) => entry.date === params.date)[0];
    const currentIndex = journalEntries.findIndex((entry) => entry.id === id);
    if (isNext) {
      this.editBookingDialogRef.componentInstance.editBookingDialogData = {
        ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
        journalEntry: journalEntries[currentIndex + 1],
        disableNextNavigation: currentIndex === journalEntries.length - 2,
        disablePrevNavigation: false,
      };
    } else {
      this.editBookingDialogRef.componentInstance.editBookingDialogData = {
        ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
        journalEntry: journalEntries[currentIndex - 1],
        disableNextNavigation: false,
        disablePrevNavigation: currentIndex === 1,
      };
    }

    // }
    // this.editBookingDialogRef.componentInstance.editBookingDialogData = {
    //   ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
    //   journalEntry,
    //   dateType: this.dateType,
    //   refObjectId: this.refObjectId,
    //   disableNextNavigation: false,
    //   disablePrevNavigation: false,
    //   index: newIndex,
    // };
    // zip([
    //   this.filteredJournalEntries$,
    //   this.journalEntryFacadeService.getJournalEntryGroupedPagination(
    //     this.editBookingDialogRef.componentInstance.editBookingDialogData.date,
    //   ),
    // ])
    //   .pipe(untilDestroyed(this.editBookingDialogRef.componentInstance))
    //   .subscribe(([pJournalData, pPagination]) => {
    //     this.infoUnitFacadeService.deleteInfoUnit();
    //     this.selectedPagination = pPagination;
    //     const journalEntries = pJournalData
    //       ?.filter((item) => item.date === params.date)
    //       .reduce((acc, val) => [...acc, ...val.journalEntries], []);
    //     const currentJournalEntryIndex = journalEntries?.findIndex((journalEntry) => journalEntry.id === id);
    //     const nextJournalEntryIndex = currentJournalEntryIndex + 1;
    //     const prevJournalEntryIndex = currentJournalEntryIndex - 1;
    //     let newIndex;
    //     let journalEntry;
    //     journalEntry = isNext ? journalEntries[nextJournalEntryIndex] : journalEntries[prevJournalEntryIndex];
    //     newIndex = isNext ? nextJournalEntryIndex : prevJournalEntryIndex;
    //     if (currentJournalEntryIndex === -1 && !isNext) {
    //       journalEntry = journalEntries[this.selectedPagination.pageSize - 1];
    //       newIndex = this.selectedPagination.pageSize - 1;
    //     }
    //     if (journalEntry && pPagination) {
    //       this.editBookingDialogRef.componentInstance.editBookingDialogData.paymentInstances = [];
    //       if (journalEntry?.informationUnitId) {
    //         this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(
    //           journalEntry?.informationUnitId,
    //           [
    //             PaymentInstanceStatusString.PAYMENT_APPROVED,
    //             PaymentInstanceStatusString.IN_PAYMENT,
    //             PaymentInstanceStatusString.PAYMENT_FAILED,
    //             PaymentInstanceStatusString.PAID,
    //             PaymentInstanceStatusString.PARTIALLY_MATCHED,
    //             PaymentInstanceStatusString.MATCHED,
    //           ],
    //         );
    //         this.infoUnitFacadeService.loadInfoUnitById(journalEntry?.informationUnitId);
    //       }
    //       if (journalEntry) {
    //         this.selectedJournalEntryId = journalEntry?.id;
    //         if (this.editBookingDialogRef.componentInstance) {
    //           this.editBookingDialogRef.componentInstance.editBookingDialogData = {
    //             ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
    //             journalEntry,
    //             dateType: this.dateType,
    //             refObjectId: journalEntry?.refObjectId,
    //             disableNextNavigation: this.isDisableNextNavigation(pPagination, newIndex),
    //             disablePrevNavigation: this.isDisablePRevNavigation(pPagination, newIndex),
    //             index: newIndex,
    //           };
    //         }
    //       }
    //     }
    //   });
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
        tap(({ journalEntry }) => {
          // console.warn('index', index);
          // if (index === this.selectedPagination.pageSize - 1) {
          //   this.journalEntryFacadeService.loadJournalEntries(
          //     {
          //       refObjectId,
          //       statuses: this.filterStatus,
          //       date,
          //       dateType: this.dateType,
          //       page: this.selectedPagination.currentPageNumber + 1,
          //       size: this.selectedPagination.pageSize,
          //     },
          //     true,
          //   );
          // }
        }),
      )
      .subscribe(({ id, isNext, journalEntry }) =>
        this.navigateJournalEntry(id, isNext, { refObjectId, date, dateType: this.dateType }),
      );

    this.editBookingDialogRef.componentInstance.prev
      .pipe(
        untilDestroyed(this),
        tap(({ index }) => {
          // if (index === 0) {
          //   this.journalEntryFacadeService.loadJournalEntries(
          //     {
          //       refObjectId,
          //       statuses: this.filterStatus,
          //       date,
          //       dateType: this.dateType,
          //       page: this.selectedPagination.currentPageNumber - 1,
          //       size: this.selectedPagination.pageSize,
          //     },
          //     true,
          //   );
          // }
        }),
      )
      .subscribe(({ id, isNext, index }) =>
        this.navigateJournalEntry(id, isNext, { refObjectId, date, dateType: this.dateType }),
      );
  }

  onPaginate(pageInfo: PageChangeEmit, date: string) {
    this.getJournalEntries(date, pageInfo);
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

  getYears(updateEntry = false) {
    this.YearsDropDown = [];
    this.journalEntriesGraphqlService
      .getYears({
        field: DateTypesGraphQL[this.dateType],
        unitId: this.refObjectId,
        status: this.filterStatus,
        approved: true,
        manual: true,
      })
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe(({ data }) => {
        if (data) {
          this.YearsDropDown = data?.journalEntryYears;
          if (!updateEntry) {
            this.selectedYear = this.YearsDropDown?.length ? this.YearsDropDown[0] : null;
          }
          this.getMonths(this.selectedYear, updateEntry);
        }
      });
  }

  getMonths(year = this.selectedYear, updateEntry = false) {
    if (!updateEntry) {
      this.filteredJournalEntries = [];
    } else {
      this.filteredJournalEntries = this.filteredJournalEntries.filter(
        (obj) => obj.date.slice(0, 4) !== year,
      );
    }
    if (year) {
      this.journalEntriesGraphqlService
        .getMonth({
          field: DateTypesGraphQL[this.dateType],
          unitId: this.refObjectId,
          status: this.filterStatus,
          year,
        })
        .valueChanges.pipe(untilDestroyed(this))
        .subscribe(({ data }) => {
          this.groupedYearsGraphql = data?.journalEntryMonths;
          this.groupedYearsGraphql
            ?.filter((date) => this.isDateBetween(new Date(date)))
            .forEach((date) => {
              this.getJournalEntries(date);
            });
        });
    }
  }

  getJournalEntries(date: string, pageInfo?: PageChangeEmit) {
    const entryIndex = this.filteredJournalEntries.findIndex((entry) => entry.date === date);
    const currentPageNumber = this.filteredJournalEntries[entryIndex]?.pageInfo?.pageNumber;
    if (currentPageNumber === 2) {
      // eslint-disable-next-line no-param-reassign
      pageInfo = undefined;
    }
    this.journalEntriesGraphqlService
      .getJournalEntries({
        unitId: this.refObjectId,
        status: this.filterStatus,
        approved: true,
        manual: true,
        preliminaryVatReturnDate: date,
        pageContext: {
          cursor: pageInfo ? pageInfo.cursor : null,
          pageType: pageInfo ? pageInfo.pageType : PageType.Next,
          pageSize: 10,
        },
      })
      .valueChanges.pipe(untilDestroyed(this))
      .subscribe(({ data }) => {
        if (data) {
          // If the page is changed, we replace the data in array with the new one
          if (entryIndex > -1) {
            this.filteredJournalEntries[entryIndex] = {
              date,
              journalEntries: data?.journalEntries?.edges.map((edge) => edge.node),
              pageInfo: {
                ...data?.journalEntries.pageInfo,
                ...{
                  pageNumber:
                    pageInfo?.pageType === PageType.Next ? currentPageNumber + 1 : currentPageNumber - 1,
                },
              },
            };
          } else {
            // first load create an array of journal entry tables
            this.filteredJournalEntries.push({
              date,
              journalEntries: data?.journalEntries?.edges.map((edge) => edge.node),
              pageInfo: { ...data?.journalEntries.pageInfo, ...{ pageNumber: 1 } },
            });
            this.filteredJournalEntries = this.filteredJournalEntries.sort((a, b) => {
              return new Date(a.date).getTime() - new Date(b.date).getTime();
            });
          }
        }
      });
  }

  isDateBetween(
    dateToCheck: Date,
    startDate = this.dateRange?.fromDate,
    endDate = this.dateRange?.toDate,
  ): boolean {
    if (endDate) {
      return dateToCheck >= new Date(startDate) && dateToCheck <= new Date(endDate);
    }
    if (startDate) {
      return dateToCheck >= new Date(startDate);
    }
    return true;
  }

  onChangeYear($event: number) {
    this.selectedYear = $event.toString();
    this.getMonths();
  }
}

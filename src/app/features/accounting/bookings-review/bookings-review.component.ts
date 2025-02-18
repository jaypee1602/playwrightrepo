import { Component, OnInit, ViewChild } from '@angular/core';
import { debounceTime, merge } from 'rxjs';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { Store } from '@ngrx/store';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  JournalEntrySourceType,
  Paging,
  DateTypesGraphQL,
  PaymentInstanceStatusString,
  BookingReviewFilterStatus, State,
  CostCenter,
} from '@app/shared/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/shared/constants';
import {
  InfoUnitFacadeService,
  JournalEntryFacadeService,
  PaymentInstanceFacadeService,
} from '@app/shared/services/facade';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { UtilsService } from '@app/shared/services/local';
import { Actions, ofType } from '@ngrx/effects';
import * as paymentActions from '@app/store/entities/paymentInstance/paymentInstance.actions';
import * as journalEntryactions from '@app/store/entities/journalEntries/journalEntries.actions';
import { JournalEntriesGraphqlService } from '@app/shared/services/graphql/journal-entries.graphql.service';
import { PageChangeEmit, PageInfo, PageType } from '@app/shared/grapql/graphql-types';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import { BookingsReviewFilterComponent } from './bookings-review-filter/bookings-review-filter.component';
import { EditBookingDialogComponent } from './edit-booking-dialog/edit-booking-dialog.component';
import { EntityActions } from '@app/store/entities';
import { getCostCenters1All, getCostCentersIsLoading } from '@app/store/entities/costCenters';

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

  public YearsDropDown: number[] = [];

  public selectedYear: number;

  public dateType = DateTypes.preliminaryVatReturnDate;

  public refObjectId: number;

  public filteredJournalEntries: { date: string; journalEntries: JournalEntry[]; pageInfo: PageInfo }[] = [];

  public filterStatus: string[] = ['CREATED'];

  public costCenters1: CostCenter[]

  public paramDate = {
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  private editBookingDialogRef: MatDialogRef<EditBookingDialogComponent>;

  public lazyLoader = false;

  private clickedReview = false;

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private utilsService: UtilsService,
    private actions$: Actions,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
    private journalEntriesGraphqlService: JournalEntriesGraphqlService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
  ) { }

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
      this.actions$.pipe(ofType(journalEntryactions.DeleteJournalEntriesSuccess)),
    )
      .pipe(debounceTime(500))
      .subscribe(() => {
        this.getMonths(this.selectedYear, true);
      });


    // Listen to cost centers from the store. the cost centers depend on the refObjectId
    this.store
      .select(getCostCenters1All)
      .pipe(untilDestroyed(this))
      .subscribe((costCenters) => {
        this.costCenters1 = costCenters;
      });
  }

  /**
   * Load cost centers from the store
   */
  private loadCostCenters(): void {
    this.store.dispatch(
      EntityActions.CostCentersActions.CostCentersLoad({
        refObjectId: this.refObjectId,
      }),
    );
  }

  public onSelectRefObject(refObjectId: number): void {
    this.refObjectId = refObjectId;
    this.getYears();
    this.loadCostCenters();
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
    this.getYears(true);
  }

  public onReview(journalEntries: JournalEntry[]): void {
    this.clickedReview = true;

    // Separate journal entries based on their source type
    const { withPaymentInstances, withoutPaymentInstances } = this.partitionJournalEntries(journalEntries);

    // Toggle review status for journal entries without payment instances
    if (withoutPaymentInstances.length) {
      this.toggleReviewStatus(withoutPaymentInstances);
    }

    // Toggle review status for journal entries with payment instances
    if (withPaymentInstances.length) {
      this.toggleReviewStatusWithGraphql(withPaymentInstances);
    }
  }

  private partitionJournalEntries(journalEntries: JournalEntry[]) {
    const journalEntriesWithPaymentInstances: JournalEntry[] = [];
    const journalEntriesWithoutPaymentInstances: JournalEntry[] = [];

    journalEntries.forEach((journalEntry) => {
      if (
        journalEntry.sourceType === JournalEntrySourceType.MANUAL_BOOKING ||
        journalEntry.sourceType === JournalEntrySourceType.TX_ASSIGN
      ) {
        journalEntriesWithoutPaymentInstances.push(journalEntry);
      } else {
        journalEntriesWithPaymentInstances.push(journalEntry);
      }
    });

    return {
      withPaymentInstances: journalEntriesWithPaymentInstances,
      withoutPaymentInstances: journalEntriesWithoutPaymentInstances,
    };
  }

  private toggleReviewStatus(journalEntriesWithoutPaymentInstances: JournalEntry[]): void {
    this.journalEntryFacadeService.updateJournalEntries(
      this.mapForReview(journalEntriesWithoutPaymentInstances),
    );
    this.setReviewFilters();
  }

  private toggleReviewStatusWithGraphql(journalEntriesWithPaymentInstances: JournalEntry[]): void {
    const paymentInstanceIds = journalEntriesWithPaymentInstances.map((item) =>
      item.paymentInstanceId.toString(),
    );

    this.paymentInstanceGraphqlService
      .toggleReviewStatus(paymentInstanceIds)
      .pipe(untilDestroyed(this))
      .subscribe(() => {
        this.setReviewFilters();
      });
  }

  private setReviewFilters(): void {
    this.bookingsReviewFilter.setActiveFilter(BookingReviewFilterStatus.CREATED, false);
    this.bookingsReviewFilter.setActiveFilter(BookingReviewFilterStatus.REVIEWED, true);
  }

  public onEditBooking({ journalEntry, index, paginator }, refObjectId: number, date): void {
    const { journalEntries, pageInfo } = this.filteredJournalEntries.filter(
      (entry) => entry.date === date,
    )[0];
    this.selectedJournalEntryId = journalEntry?.id;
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
        disableNextNavigation: pageInfo?.hasNextPage ? false : index === journalEntries.length - 1,
        disablePrevNavigation: pageInfo?.hasPreviousPage ? false : index === 0,
        dateType: this.dateType,
        paymentInstances: [],
      },
    });
    this.editBookingDialogRefCallbacks(refObjectId, date, paginator);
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

  public navigateJournalEntry(id: number, isNext: boolean, date: string): void {
    const { journalEntries, pageInfo } = this.filteredJournalEntries.filter(
      (entry) => entry.date === date,
    )[0];
    let currentIndex;
    if (id) {
      currentIndex = journalEntries.findIndex((entry) => entry.id === id);
    } else {
      currentIndex = isNext ? -1 : journalEntries.length;
    }

    const newJournalEntry = isNext ? journalEntries[currentIndex + 1] : journalEntries[currentIndex - 1];
    this.paymentInstanceFacadeService.loadPaymentInstancesByInfoUnitId(
      newJournalEntry.paymentInstance.documentId,
      [
        PaymentInstanceStatusString.PAYMENT_APPROVED,
        PaymentInstanceStatusString.IN_PAYMENT,
        PaymentInstanceStatusString.PAYMENT_FAILED,
        PaymentInstanceStatusString.PAID,
        PaymentInstanceStatusString.PARTIALLY_MATCHED,
        PaymentInstanceStatusString.MATCHED,
      ],
    );
    this.infoUnitFacadeService.loadInfoUnitById(newJournalEntry.paymentInstance.documentId);

    if (isNext) {
      this.editBookingDialogRef.componentInstance.editBookingDialogData = {
        ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
        journalEntry: newJournalEntry,
        disableNextNavigation: pageInfo?.hasNextPage ? false : currentIndex === journalEntries.length - 2,
        disablePrevNavigation: false,
      };
    } else {
      this.editBookingDialogRef.componentInstance.editBookingDialogData = {
        ...this.editBookingDialogRef.componentInstance.editBookingDialogData,
        journalEntry: newJournalEntry,
        disableNextNavigation: false,
        disablePrevNavigation: currentIndex === 1,
      };
    }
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

  private editBookingDialogRefCallbacks(refObjectId, date, paginator): void {
    this.editBookingDialogRef.componentInstance.review
      .pipe(untilDestroyed(this))
      .subscribe((journalEntries) => {
        this.onReview(journalEntries);
      });

    this.editBookingDialogRef.componentInstance.next
      .pipe(untilDestroyed(this))
      .subscribe(({ id, isNext, journalEntry }) => {
        if (this.isLastJournalEntryInList(date, id)) {
          paginator.nextPage(true);
        } else {
          this.navigateJournalEntry(id, isNext, date);
        }
      });

    this.editBookingDialogRef.componentInstance.prev
      .pipe(untilDestroyed(this))
      .subscribe(({ id, isNext }) => {
        if (this.isFirstJournalEntryInList(date, id)) {
          paginator.previousPage(true);
        }
      });
  }

  isLastJournalEntryInList(date: string, id: number) {
    const { journalEntries } = this.filteredJournalEntries.filter((x) => x.date === date)[0];
    return journalEntries[journalEntries.length - 1]?.id === id;
  }

  isFirstJournalEntryInList(date: string, id: number) {
    const { journalEntries } = this.filteredJournalEntries.filter((x) => x.date === date)[0];
    return journalEntries[0]?.id === id;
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
        (obj) => +obj.date.slice(0, 4) !== year,
      );
    }
    if (year) {
      this.journalEntriesGraphqlService
        .getMonth({
          field: DateTypesGraphQL[this.dateType],
          unitId: this.refObjectId,
          status: this.filterStatus,
          year: +year,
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
    const selectJournalEntry = pageInfo?.selectJournalEntry;
    const pageType = pageInfo?.pageType;
    if (currentPageNumber === 2 && pageType === PageType.Previous) {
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
          if (selectJournalEntry) {
            this.navigateJournalEntry(null, pageType === PageType.Next, date);
          }

          if (this.editBookingDialogRef?.componentInstance?.editBookingDialogData) {
            this.updateDialogDataAfterUpdate(date);
          }
        }
      });
  }

  private updateDialogDataAfterUpdate(date: string): void {
    const dateIndex = this.filteredJournalEntries.findIndex((entry) => entry.date === date);

    const editableJournalEntry = this.filteredJournalEntries?.[dateIndex]?.journalEntries?.find(
      (journalEntry) =>
        journalEntry?.id ===
        this.editBookingDialogRef?.componentInstance?.editBookingDialogData?.journalEntry?.id,
    );

    if (editableJournalEntry) {
      this.editBookingDialogRef.componentInstance.editBookingDialogData.journalEntry = editableJournalEntry;
    }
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
    this.selectedYear = $event;
    this.getMonths();
  }
}

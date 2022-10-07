import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable, combineLatest } from 'rxjs';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DocumentDialogComponent } from '@app/components/document-dialog/document-dialog.component';
import { InfoUnitService } from '@app/core/services';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
  PaymentInstance,
} from '@app/core/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/constants';
import { JournalEntryFacadeService } from '@app/shared/services/journal-entry/journal-entry-facade.service';
import { map } from 'rxjs/operators';
import { PaymentInstanceFacadeService } from '@app/shared/services/paymentInstance/payment-instance-facade.service';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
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

  public filteredJournalEntries$: Observable<{ date: string; journalEntries: JournalEntry[] }[]>;

  public filterStatus = {
    review: true,
    reviewed: false,
    exported: false,
  };

  public infoUnits$: Observable<InformationUnit[]>;

  public paymentInstances$: Observable<PaymentInstance[]>;

  public selectedJournalEntry: JournalEntry;

  public groupedJournalEntries: {
    date: string;
    journalEntries: JournalEntry[];
    type: DateTypes;
  }[] = [];

  public isLoadingInfoUnits$: Observable<boolean>;

  public isLoadingJournalEntries$: Observable<boolean>;

  public isLoadingPaymentInstances$: Observable<boolean>;

  public selectedJournalEntryId: number;

  public isManulaBooking: boolean;

  private editBookingDialogRef: MatDialogRef<EditBookingDialogComponent>;

  filterValues = {
    [FilterNames.refObjectId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  paramDate = {
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  public dateType = DateTypes.serviceDateEnd;

  public dateRange;

  constructor(
    private dialog: MatDialog,
    private infoUnitService: InfoUnitService,
    private infoUnitFacadeService: InfoUnitFacadeService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private paymentInstanceFacadeService: PaymentInstanceFacadeService,
  ) {}

  public ngOnInit(): void {
    this.isLoadingInfoUnits$ = this.infoUnitFacadeService.getInfoUnitsIsLoading();
    this.isLoadingJournalEntries$ = this.journalEntryFacadeService.isJournalEntriesLoading();
    this.isLoadingPaymentInstances$ = this.paymentInstanceFacadeService.isPaymentInstancesLoading();
    this.infoUnits$ = this.infoUnitFacadeService.getInfoUnits();
    this.paymentInstances$ = this.paymentInstanceFacadeService.getAllPaymentInstances();
  }

  public onSelectRefObject(refObjectId: number): void {
    this.paymentInstanceFacadeService.loadPaymentInstancesByRefObjectId(refObjectId);
    this.filteredJournalEntries$ = this.groupJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
  }

  public selectDateType(dateType: DateTypes, refObjectId: number): void {
    const statuses = this.filterStatus;
    const { dateRange } = this;
    this.dateType = dateType;
    this.filteredJournalEntries$ = this.groupJournalEntries({ refObjectId, dateType, statuses, dateRange });
  }

  public selectDateRange(dateRange: { fromDate: Date; toDate: Date }, refObjectId: number): void {
    this.dateRange = { fromDate: dateRange?.fromDate, toDate: dateRange?.toDate };
    this.filteredJournalEntries$ = this.groupJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
  }

  public onFilterSatus(statuses: any, refObjectId: number): void {
    const { dateType, dateRange } = this;
    this.filterStatus = statuses;
    this.filteredJournalEntries$ = this.groupJournalEntries({ refObjectId, dateType, statuses, dateRange });
  }

  public onReview(journalEntries: JournalEntry[]): void {
    this.journalEntryFacadeService.updateJournalEntries(this.mapForReview(journalEntries));
    this.bookingsReviewFilter.setActiveFilter('review');
    this.bookingsReviewFilter.setActiveFilter('reviewed');
  }

  public onSelectForPreview(informationUnit: InformationUnit): void {
    const previewFileUrl = this.infoUnitService.getFileDataStreamUrl(informationUnit?.fileData.id);
    this.dialog.open(DocumentDialogComponent, {
      width: '900px',
      height: '90vh',
      panelClass: ['dialog-centered', 'dialog-no-padding', 'dialog-visible', 'dialog-no-br'],
      data: previewFileUrl,
    });
  }

  public onEditBooking({ informationUnit, paymentInstances, journalEntry }, refObjectId: number): void {
    this.isManulaBooking = !paymentInstances?.length;
    this.selectedJournalEntryId = journalEntry?.id;
    this.editBookingDialogRef = this.dialog.open(EditBookingDialogComponent, {
      width: '95vw',
      maxWidth: '95vw',
      height: '95vh',
      maxHeight: '95vh',
      panelClass: [''],
      data: {
        informationUnit,
        paymentInstances,
        journalEntry,
        refObjectId,
        dateType: this.dateType,
        disableNextNavigation: false,
        disablePrevNavigation: false,
        review: (value: JournalEntry[]) => {
          if (value) {
            this.onReview(value);
          }
        },
        next: (id: number, isNext: boolean, navigate: boolean) => {
          if (navigate) {
            this.navigateJournalEntry(id, isNext, false);
          }
        },
        prev: (id: number, isNext: boolean, navigate: boolean) => {
          if (navigate) {
            this.navigateJournalEntry(id, isNext, false);
          }
        },
        tabNavigate: (id: number, tabSelect: boolean) => {
          if (tabSelect) {
            this.navigateJournalEntry(id, false, tabSelect);
          }
        },
      },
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
        informationUnit,
        paymentInstances: paymentInstances || [],
        journalEntry,
        refObjectId,
        dateType: this.dateType,
        disableNextNavigation,
        disablePrevNavigation,
        review: (value: JournalEntry[]) => {
          if (value) {
            this.onReview(value);
          }
        },
        next: (id: number, isNext: boolean, navigate: boolean) => {
          if (navigate) {
            this.navigateJournalEntry(id, isNext, false);
          }
        },
        prev: (id: number, isNext: boolean, navigate: boolean) => {
          if (navigate) {
            this.navigateJournalEntry(id, isNext, false);
          }
        },
        tabNavigate: (id: number, tabSelect: boolean) => {
          if (tabSelect) {
            this.navigateJournalEntry(id, false, tabSelect);
          }
        },
      };
    }
  }

  public navigateJournalEntry(id: number, isNext: boolean, tabSelect: boolean): void {
    combineLatest([this.filteredJournalEntries$, this.paymentInstances$, this.infoUnits$])
      .pipe(untilDestroyed(this))
      .subscribe((data) => {
        const journalEntries = data[0]?.reduce((acc, val) => [...acc, ...val.journalEntries], []);
        const currentJournalEntryIndex = journalEntries?.findIndex((journalEntry) => journalEntry.id === id);
        const nextJournalEntryIndex = currentJournalEntryIndex + 1;
        const prevJournalEntryIndex = currentJournalEntryIndex - 1;
        const isLastJournalEntry = journalEntries.length - 1 === nextJournalEntryIndex;
        const isFirsJournalEntry = prevJournalEntryIndex === 0;
        let journalEntry = journalEntries[currentJournalEntryIndex];
        if (tabSelect) {
          journalEntry = journalEntries[currentJournalEntryIndex];
        } else {
          journalEntry = isNext
            ? journalEntries[nextJournalEntryIndex]
            : journalEntries[prevJournalEntryIndex];
        }
        if (journalEntry) {
          this.selectedJournalEntryId = journalEntry?.id;
          this.onUpdateEditBookingDialog(
            {
              journalEntries: journalEntry,
              informationUnits: data[2],
              allPaymentInstances: data[1],
            },
            journalEntry?.refObjectId,
            isLastJournalEntry,
            isFirsJournalEntry,
          );
        }
      });
  }

  private groupJournalEntries(filters: {
    refObjectId: number;
    dateType: DateTypes;
    statuses: any;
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
}

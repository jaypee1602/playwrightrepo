import { Component, OnInit, ViewChild } from '@angular/core';
import { getInfoUnitsAll, getInfoUnitsIsLoading } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DocumentDialogComponent } from '@app/components/document-dialog/document-dialog.component';
import { EditJournalEntryDialogComponent } from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';
import { InfoUnitService } from '@app/core/services';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {
  JournalEntry,
  JournalEntryStatus,
  DateTypes,
  InformationUnit,
  JournalEntrySourceType,
} from '@app/core/models';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/constants';
import { JournalEntryFacadeService } from '@app/shared/services/journal-entry/journal-entry-facade.service';
import { map } from 'rxjs/operators';
import { BookingsReviewFilterComponent } from './bookings-review-filter/bookings-review-filter.component';
// in progress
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

  journalEntries: JournalEntry[] = [];

  public filteredJournalEntries$: Observable<any>;

  public filterStatus = {
    review: true,
    reviewed: false,
    exported: false,
  };

  infoUnits: InformationUnit[] = [];

  infoUnits$: Observable<InformationUnit[]>;

  groupedJournalEntries: {
    date: string;
    journalEntries: JournalEntry[];
    type: DateTypes;
  }[] = [];

  isLoadingInfoUnits$: Observable<boolean>;

  isLoadingJournalEntries$: Observable<boolean>;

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
    private store: Store<State>,
    private dialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private infoUnitService: InfoUnitService,
    private journalEntryFacadeService: JournalEntryFacadeService,
  ) {}

  public ngOnInit(): void {
    this.isLoadingInfoUnits$ = this.store.select(getInfoUnitsIsLoading); // move to InfoUnit facade serivce
    this.isLoadingJournalEntries$ = this.journalEntryFacadeService.isJournalEntriesLoading();
    this.infoUnits$ = this.store.select(getInfoUnitsAll); // move to InfoUnit facade serivce
  }

  public onSelectRefObject(refObjectId: number): void {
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

  public selectDateRange(dateRange, refObjectId): void {
    this.dateRange = { fromDate: dateRange?.fromDate, toDate: dateRange?.toDate };
    this.filteredJournalEntries$ = this.groupJournalEntries({
      refObjectId,
      dateType: this.dateType,
      statuses: this.filterStatus,
      dateRange: this.dateRange,
    });
  }

  public onFilterSatus(statuses, refObjectId: number): void {
    const { dateType, dateRange } = this;
    this.filterStatus = statuses;
    this.filteredJournalEntries$ = this.groupJournalEntries({ refObjectId, dateType, statuses, dateRange });
  }

  public onReview(journalEntries: JournalEntry[]): void {
    this.journalEntryFacadeService.updateJournalEntries(this.mapForReview(journalEntries));
    this.bookingsReviewFilter.setActiveFilter('review');
    this.bookingsReviewFilter.setActiveFilter('reviewed');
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

  // onSelectForPreview(journalEntry: JournalEntry): void {
  //   const { informationUnitId } = journalEntry;
  //   this.store
  //     .select(getInfoUnitById, informationUnitId)
  //     .pipe(untilDestroyed(this))
  //     .subscribe((infoUnit) => {
  //       const previewFileUrl = this.infoUnitService.getFileDataStreamUrl(infoUnit.fileData.id);
  //       this.dialog.open(DocumentDialogComponent, {
  //         width: '900px',
  //         height: '90vh',
  //         panelClass: ['dialog-centered', 'dialog-no-padding', 'dialog-visible', 'dialog-no-br'],
  //         data: previewFileUrl,
  //       });
  //     });
  // }

  // deleteJournalEntry(entryId: number): void {
  //   this.confirmDialogService
  //     .afterConfirm('views.dialogues.deleteJournalEntry', () =>
  //       this.journalEntryService.deleteJournalEntries([entryId], true),
  //     )
  //     .pipe(untilDestroyed(this))
  //     .subscribe();
  // }

  // editJournalEntry(journalEntry: JournalEntry): void {
  //   const { refObjectId } = journalEntry;
  //   this.getCostCenters(refObjectId);
  //   const infoUnit: InformationUnit = null;
  //   // if (journalEntry.sourceType === JournalEntrySourceType.UPV) {
  //   //   infoUnit = this.infoUnits.find((iu) => iu.accounting?.bookingIds.includes(journalEntry.id));
  //   // }
  //   const dialogRef = this.dialog.open(EditJournalEntryDialogComponent, {
  //     width: '640px',
  //     panelClass: 'dialog-centered',
  //     data: {
  //       refObjectId,
  //       costCenters1$: this.store.select(getCostCenters1byRefObjectId, refObjectId),
  //       costCenters2$: this.store.select(getCostCenters2byRefObjectId, refObjectId),
  //       journalEntry,
  //       infoUnit,
  //     },
  //     autoFocus: false,
  //   });

  //   dialogRef.componentInstance.updateJournalEntry.pipe(untilDestroyed(this)).subscribe((updatedEntry) => {
  //     this.journalEntryService.updateJournalEntries([updatedEntry]);
  //   });
  // }

  // private getCostCenters(refObjectId) {
  //   this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
  // }
}

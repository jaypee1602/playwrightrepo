import { Component, OnInit } from '@angular/core';
import {
  EntityActions,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getInfoUnitById,
  getInfoUnitsAll,
  getInfoUnitsIsLoading,
} from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MatDialog } from '@angular/material/dialog';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DocumentDialogComponent } from '@app/components/document-dialog/document-dialog.component';
import { EditJournalEntryDialogComponent } from '@app/features/accounting/edit-journal-entry-dialog/edit-journal-entry-dialog.component';
import { InfoUnitService, JournalEntryService } from '@app/core/services';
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
// in progress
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

  dateType = DateTypes.serviceDateEnd;

  constructor(
    private store: Store<State>,
    private dialog: MatDialog,
    private confirmDialogService: ConfirmDialogService,
    private infoUnitService: InfoUnitService,
    private journalEntryService: JournalEntryService,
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
    });
  }

  public selectDateType(dateType: DateTypes, refObjectId: number): void {
    const statuses = this.filterStatus;
    this.dateType = dateType;
    this.filteredJournalEntries$ = this.groupJournalEntries({ refObjectId, dateType, statuses });
  }

  public onFilterSatus(statuses, refObjectId: number): void {
    const { dateType } = this;
    this.filterStatus = statuses;
    this.filteredJournalEntries$ = this.groupJournalEntries({ refObjectId, dateType, statuses });
  }

  private groupJournalEntries(filters: { refObjectId: number; dateType: DateTypes; statuses: any }) {
    return this.journalEntryFacadeService.getFilteredJournalEntry(filters).pipe(
      map((groups) =>
        Object.keys(groups).map((date) => ({
          date,
          journalEntries: groups[date],
          type: filters.dateType,
        })),
      ),
    );
  }

  onFilter(filterValue): void {
    const { refObjectId } = this.filterValues;
    this.filterValues = { ...filterValue, refObjectId };
  }

  onSelectForPreview(journalEntry: JournalEntry): void {
    const { informationUnitId } = journalEntry;
    this.store
      .select(getInfoUnitById, informationUnitId)
      .pipe(untilDestroyed(this))
      .subscribe((infoUnit) => {
        const previewFileUrl = this.infoUnitService.getFileDataStreamUrl(infoUnit.fileData.id);
        this.dialog.open(DocumentDialogComponent, {
          width: '900px',
          height: '90vh',
          panelClass: ['dialog-centered', 'dialog-no-padding', 'dialog-visible', 'dialog-no-br'],
          data: previewFileUrl,
        });
      });
  }

  onSelectForUpdate(journalEntry: JournalEntry): void {
    const { id, status } = journalEntry;
    const updatedStatus =
      status === JournalEntryStatus.CREATED ? JournalEntryStatus.REVIEWED : JournalEntryStatus.CREATED;
    this.journalEntryService.updateJournalEntries([
      {
        id,
        status: updatedStatus,
      },
    ]);
  }

  onReview(journalEntries: JournalEntry[]): void {
    this.journalEntryService.updateJournalEntries(this.mapForReview(journalEntries));
  }

  private mapForReview(journalEntries: JournalEntry[]) {
    // filtered by id because we have objects for grouping (GroupBy interface)
    const createdJournalEntries = journalEntries.filter(
      (item) =>
        item.id &&
        item.status === JournalEntryStatus.CREATED &&
        item.sourceType !== JournalEntrySourceType.IMPORT,
    );
    return createdJournalEntries.map((item) => ({
      id: item.id,
      status: JournalEntryStatus.REVIEWED,
    }));
  }

  deleteJournalEntry(entryId: number): void {
    this.confirmDialogService
      .afterConfirm('views.dialogues.deleteJournalEntry', () =>
        this.journalEntryService.deleteJournalEntries([entryId], true),
      )
      .pipe(untilDestroyed(this))
      .subscribe();
  }

  editJournalEntry(journalEntry: JournalEntry): void {
    const { refObjectId } = journalEntry;
    this.getCostCenters(refObjectId);
    const infoUnit: InformationUnit = null;
    // if (journalEntry.sourceType === JournalEntrySourceType.UPV) {
    //   infoUnit = this.infoUnits.find((iu) => iu.accounting?.bookingIds.includes(journalEntry.id));
    // }
    const dialogRef = this.dialog.open(EditJournalEntryDialogComponent, {
      width: '640px',
      panelClass: 'dialog-centered',
      data: {
        refObjectId,
        costCenters1$: this.store.select(getCostCenters1byRefObjectId, refObjectId),
        costCenters2$: this.store.select(getCostCenters2byRefObjectId, refObjectId),
        journalEntry,
        infoUnit,
      },
      autoFocus: false,
    });

    dialogRef.componentInstance.updateJournalEntry.pipe(untilDestroyed(this)).subscribe((updatedEntry) => {
      this.journalEntryService.updateJournalEntries([updatedEntry]);
    });
  }

  private getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
  }
}

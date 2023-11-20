import { Observable } from 'rxjs';
import { ChangeDetectorRef, Component, ElementRef } from '@angular/core';
import { Store } from '@ngrx/store';
import {
  CostCenter,
  DateTypes,
  JournalEntry,
  JournalEntryStatus,
  NodeTypeIds,
  Paging,
  State,
} from '@app/shared/models';
import { ConfirmDialogService, JournalEntryService, UtilsService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { getCostCenters1byRefObjectId, getCostCenters2byRefObjectId } from '@app/store/entities/costCenters';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { getJournalEntryPaging } from '@app/store/entities/journalEntries';
import { JournalEntryFacadeService } from '@app/shared/services/facade';

@UntilDestroy()
@Component({
  selector: 'do-manual-booking',
  templateUrl: './manual-booking.component.html',
  styleUrls: ['./manual-booking.component.scss'],
  providers: [
    {
      provide: DateAdapter,
      useClass: MomentDateAdapter,
      deps: [MAT_DATE_LOCALE],
    },
    { provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS_NO_DAYS },
  ],
})
export class ManualBookingComponent {
  selectedRefObjectId: number;

  isLoading = false;

  isRefObjectTypePerson = false;

  selectedRefObjectType: NodeTypeIds = null;

  journalEntries$: Observable<JournalEntry[]>;

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  selectedJournalEntry: JournalEntry;

  paging$: Observable<Paging>;

  filterValues = {
    [FilterNames.statusId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null,
  };

  journalEntryStatuses = [
    { name: JournalEntryStatus.CREATED },
    { name: JournalEntryStatus.REVIEWED },
    { name: JournalEntryStatus.EXPORTED },
  ];

  dateType = DateTypes.serviceDateStart;

  private page: number;

  private size: number;

  constructor(
    private store: Store<State>,
    private confirmDialogService: ConfirmDialogService,
    private journalEntryService: JournalEntryService,
    private journalEntryFacadeService: JournalEntryFacadeService,
    private el: ElementRef,
    private changeRef: ChangeDetectorRef,
    private utilsService: UtilsService,
  ) {
    journalEntryService.isLoadingJournalEntries$.pipe(untilDestroyed(this)).subscribe((isLoading) => {
      this.isLoading = isLoading;
    });
    this.journalEntries$ = this.journalEntryFacadeService.getAllJournalEntries();
    this.paging$ = this.store.select(getJournalEntryPaging);
  }

  upsertJournalEntry(journalEntry: JournalEntry): void {
    if (journalEntry?.id) {
      this.journalEntryService.updateJournalEntries([journalEntry]);
    } else {
      this.journalEntryService.createJournalEntryByRefObjectId(journalEntry, this.selectedRefObjectId);
    }
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  handleSelectRefObject(refObject): void {
    const { id } = refObject;
    if (this.selectedRefObjectId !== id) {
      this.selectedRefObjectId = id;
      this.getCostCenters(id);
      this.loadJournalEntries(id);
    }
    this.isRefObjectTypePerson = refObject?.nodeType === NodeTypeIds.RefPerson;
    this.selectedRefObjectType = refObject.nodeType;
    this.changeRef.detectChanges();
  }

  getCostCenters(refObjectId: number): void {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
    this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId(refObjectId));
    this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId(refObjectId));
  }

  handleDeleteJournalEntry(entryId: number): void {
    this.confirmDialogService
      .afterConfirm('views.dialogues.deleteJournalEntry', () =>
        this.journalEntryService.deleteJournalEntries([entryId], true),
      )
      .pipe(untilDestroyed(this))
      .subscribe((isDeleted) => {
        if (isDeleted) {
          this.checkDeletedJournalEntry(entryId);
        }
      });
  }

  handleEditJournalEntry(journalEntry: JournalEntry): void {
    this.selectedJournalEntry = journalEntry;
    this.scrollIntoForm();
  }

  onResetForm(): void {
    this.selectedJournalEntry = null;
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  checkDeletedJournalEntry(journalEntry): void {
    if (this.selectedJournalEntry && this.selectedJournalEntry.id === journalEntry) {
      this.selectedJournalEntry = null;
    }
  }

  scrollIntoForm(): void {
    const headEl = this.el.nativeElement.querySelector('.column-head');
    headEl.scrollIntoView({ behavior: 'smooth' });
  }

  // eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
  onFilter(filterValue): void {
    const { statusId } = this.filterValues;
    this.filterValues = { ...filterValue, statusId };
    console.warn(filterValue);
    this.loadJournalEntries(this.selectedRefObjectId);
  }

  onChangeStatus(statusId: string): void {
    this.filterValues = { ...this.filterValues, statusId };
    this.loadJournalEntries(this.selectedRefObjectId);
  }

  onChangeDateType(dateType: DateTypes): void {
    this.dateType = dateType;
  }

  onPaginate({ page, size }): void {
    this.page = page;
    this.size = size;
    this.loadJournalEntries(this.selectedRefObjectId);
  }

  loadJournalEntries(refObjectId: number, page = this.page, size = this.size) {
    console.warn(this.utilsService.dateYearMonthLeadingZero(this.filterValues[FilterNames.fromDate]));
    this.journalEntryFacadeService.loadJournalEntriesPaginated({
      refObjectId,
      page: page || 0,
      size: size || 20,
      statuses: this.filterValues[FilterNames.statusId] ? [this.filterValues[FilterNames.statusId]] : null,
      dateType: this.dateType,
      fromDate: this.utilsService.dateYearMonthLeadingZero(this.filterValues[FilterNames.fromDate]),
      toDate: this.utilsService.dateYearMonthLeadingZero(this.filterValues[FilterNames.toDate]),
    });
  }
}

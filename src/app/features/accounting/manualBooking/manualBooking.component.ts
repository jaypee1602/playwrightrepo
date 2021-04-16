import { takeWhile } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { Component, ElementRef, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  JournalEntry,
  Account,
  CostCenter,
  DateTypes,
  JournalEntryStatus,
  NodeTypeIds,
} from '@app/core/models';
import { ManualBookingFormComponent } from '@app/components/forms/manual-booking-form/manual-booking-form.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { AccountService, NotificationService, JournalEntryService } from '@app/core/services';
import {
  EntityActions,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
} from '@app/core/entities';
import { DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE } from '@angular/material/core';
import { MomentDateAdapter } from '@angular/material-moment-adapter';
import { DATE_FORMATS_NO_DAYS, FilterNames } from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-manual-booking',
  templateUrl: './manualBooking.component.html',
  styleUrls: ['./manualBooking.component.scss'],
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

  accounts: Account[] = [];

  taxAccounts: Account[] = [];

  journalEntries$: Observable<JournalEntry[]>;

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  selectedJournalEntry: JournalEntry;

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

  dateType = DateTypes.serviceDateEnd;

  @ViewChild(ManualBookingFormComponent)
  private manualBookingForm: ManualBookingFormComponent;

  constructor(
    private store: Store<State>,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
    public accountService: AccountService,
    private journalEntryService: JournalEntryService,
    private el: ElementRef,
  ) {
    this.accountService.getTaxAccounts().then((taxAccounts) => {
      this.taxAccounts = [...taxAccounts];
    });

    journalEntryService.isLoadingJournalEntries$.pipe(untilDestroyed(this)).subscribe((isLoading) => {
      this.isLoading = isLoading;
    });
  }

  upsertJournalEntry(journalEntry: JournalEntry) {
    if (journalEntry?.id) {
      this.journalEntryService.updateJournalEntries([journalEntry]);
    } else {
      this.journalEntryService.createJournalEntryByRefObjectId(journalEntry, this.selectedRefObjectId);
    }
  }

  handleSelectRefObject(refObject) {
    const { id } = refObject;
    if (this.selectedRefObjectId !== id) {
      this.selectedRefObjectId = id;
      this.getCostCenters(id);
      this.getBookingAccounts(this.selectedRefObjectId);
      this.journalEntryService.loadJournalEntriesByRefObjectId(id);
      this.journalEntries$ = this.journalEntryService.journalEntries$;
    }
    this.isRefObjectTypePerson = refObject && refObject.nodeType === NodeTypeIds.RefPerson;
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
    this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId, refObjectId);
    this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId, refObjectId);
  }

  getBookingAccounts(id) {
    this.accountService
      .getBookingAccounts(id)
      .pipe(
        takeWhile(() => id === this.selectedRefObjectId),
        untilDestroyed(this),
      )
      .subscribe((accounts) => {
        this.accounts = [...accounts];
      });
  }

  handleDeleteJournalEntry(entryId) {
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

  handleEditJournalEntry(journalEntry) {
    this.selectedJournalEntry = journalEntry;
    this.scrollIntoForm();
  }

  onResetForm() {
    this.selectedJournalEntry = null;
  }

  checkDeletedJournalEntry(journalEntry) {
    if (this.selectedJournalEntry && this.selectedJournalEntry.id === journalEntry) {
      this.selectedJournalEntry = null;
    }
  }

  scrollIntoForm() {
    const headEl = this.el.nativeElement.querySelector('.column-head');
    headEl.scrollIntoView({ behavior: 'smooth' });
  }

  onFilter(filterValue) {
    const { statusId } = this.filterValues;
    this.filterValues = { ...filterValue, statusId };
  }

  onChangeStatus(statusId) {
    this.filterValues = { ...this.filterValues, statusId };
  }

  onChangeDateType(dateType) {
    this.dateType = dateType;
  }
}

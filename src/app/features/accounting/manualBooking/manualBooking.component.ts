import {Observable, Subscription} from 'rxjs';
import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {JournalEntry, Account, CostCenter, DateTypes, JournalEntryStatus} from '@app/core/models';
import * as actions from '../accounting.actions';
import {getIsLoading, getJournalEntries} from '../accounting.selectors';
import {ManualBookingFormComponent} from '@app/components/forms/manual-booking-form/manual-booking-form.component';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import {NotificationService} from '@app/core/services';
import {
  EntityActions,
  getBookingAccounts,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getRefObjectsAccountsLoading,
  getTaxAccounts
} from '@app/core/entities';
import {DateAdapter, MAT_DATE_FORMATS, MAT_DATE_LOCALE} from '@angular/material';
import {MomentDateAdapter} from '@angular/material-moment-adapter';
import {DATE_FORMATS_NO_DAYS, FilterNames} from '@app/constants';

@Component({
  selector: 'do-manual-booking',
  templateUrl: './manualBooking.component.html',
  styleUrls: ['./manualBooking.component.scss'],
  providers: [
    {provide: DateAdapter, useClass: MomentDateAdapter, deps: [MAT_DATE_LOCALE]},
    {provide: MAT_DATE_FORMATS, useValue: DATE_FORMATS_NO_DAYS},
  ]
})
export class ManualBookingComponent implements OnInit, OnDestroy {
  private subscription: Subscription = new Subscription();

  selectedRefObjectId: number;
  isLoading = false;
  errorMessage: string;
  isLoadingAccounts = false;

  accounts: Account[] = [];
  taxAccounts: Account[] = [];
  journalEntries$: Observable<JournalEntry[]>;

  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;
  selectedJournalEntry: JournalEntry;

  filterValues = {
    [FilterNames.statusId]: '',
    [FilterNames.fromDate]: null,
    [FilterNames.toDate]: null
  };

  journalEntryStatuses = [
    {name: JournalEntryStatus.CREATED},
    {name: JournalEntryStatus.REVIEWED},
    {name: JournalEntryStatus.EXPORTED}
  ];

  dateType = DateTypes.serviceDateEnd;

  @ViewChild(ManualBookingFormComponent, {static: false})
  private manualBookingForm: ManualBookingFormComponent;

  constructor(
    private store: Store<State>,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
    private el: ElementRef
  ) {
    const accountsLoadingSubscription = store.select(getRefObjectsAccountsLoading)
      .subscribe(isLoading => {
        if (!isLoading && !!this.selectedRefObjectId) {
          this.getBookingAccounts(this.selectedRefObjectId);
        }
        this.isLoadingAccounts = isLoading;
      });
    store.select(getIsLoading).subscribe(isLoading => this.isLoading = isLoading);
    this.subscription.add(accountsLoadingSubscription);
  }

  ngOnInit() { }

  upsertJournalEntry(journalEntry: JournalEntry) {
    if (journalEntry && journalEntry.id) {
      this.store.dispatch(actions.updateManualBooking({ journalEntry, refObjectId: this.selectedRefObjectId }));
    } else {
      this.store.dispatch(actions.addManualBooking({ entry: journalEntry, refObjectId: this.selectedRefObjectId }));
    }
  }

  handleSelectRefObject(id) {
    if (this.selectedRefObjectId !== id) {
      this.selectedRefObjectId = id;
      this.getCostCenters(id);
      this.getBookingAccounts(this.selectedRefObjectId);
      this.store.dispatch(actions.getJournalEntriesByRefObject({ refObjectId: id }));
      this.journalEntries$ = this.store.select(getJournalEntries);
    }
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));
    this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId, refObjectId);
    this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId, refObjectId);
  }

  getBookingAccounts(id) {
    const accountsSubscription = this.store.select(getBookingAccounts, {id})
      .subscribe(accounts => this.accounts = [...accounts]);
    const taxAccountsSubscription = this.store.select(getTaxAccounts, {id})
      .subscribe(taxAccounts => this.taxAccounts = [...taxAccounts]);
    this.subscription.add(accountsSubscription).add(taxAccountsSubscription);
  }

  handleDeleteJournalEntry(entryId) {
    this.confirmDialogService.afterConfirm('Wollen Sie die Buchung wirklich löschen?', () =>
      new Promise((resolve) => this.store.dispatch(actions.deleteJournalEntry({entryId, resolve})))
        .then(success => {
            if (success) {
              this.checkDeletedJournalEntry(entryId);
              this.notificationService.open('Journal entry successfully removed');
            } else {
              this.notificationService.open('Journal entry remove failed', 'Fail', 'snackbar-fail');
            }
          }
        )
    ).subscribe(() => null);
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
    const {statusId} = this.filterValues;
    this.filterValues = {...filterValue, statusId};
  }

  onChangeStatus(statusId) {
    this.filterValues = {...this.filterValues, statusId};
  }

  onChangeDateType(dateType) {
    this.dateType = dateType;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}

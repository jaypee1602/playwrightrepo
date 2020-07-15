import {Observable, Subscription} from 'rxjs';
import {Component, ElementRef, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {JournalEntry, Account, CostCenter} from '@app/core/models';
import * as actions from './manualBooking.actions';
import { getIsLoading, getJournalEntries } from './manualBooking.selectors';
import { ManualBookingFormComponent } from '@app/components/forms/manual-booking-form/manual-booking-form.component';
import { ConfirmDialogService, NotificationService } from '@app/core/services';
import {
  EntityActions,
  getBookingAccounts,
  getCostCenters1byRefObjectId,
  getCostCenters2byRefObjectId,
  getRefObjectsAccountsLoading, getTaxAccounts
} from '@app/core/entities';

@Component({
  selector: 'do-manual-booking',
  templateUrl: './manualBooking.component.html',
  styleUrls: ['./manualBooking.component.scss']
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

  @ViewChild(ManualBookingFormComponent, { static: false })
  private manualBookingForm: ManualBookingFormComponent;

  constructor(
    private store: Store<State>,
    private notificationService: NotificationService,
    private confirmDialogService: ConfirmDialogService,
    private el: ElementRef
  ) {
    const accountsLoadingSubscription = this.store.select(getRefObjectsAccountsLoading)
      .subscribe(isLoading => {
        if (!isLoading && !!this.selectedRefObjectId) {
          this.subscribeToBookingAccounts(this.selectedRefObjectId);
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
      this.subscribeToBookingAccounts(this.selectedRefObjectId);
      this.store.dispatch(actions.getJournalEntriesByRefObject({ refObjectId: id }));
      this.journalEntries$ = this.store.select(getJournalEntries);
    }
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({refObjectId}));
    this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId, refObjectId);
    this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId, refObjectId);
  }

  subscribeToBookingAccounts(id) {
    const accountsSubscription = this.store.select(getBookingAccounts, {id})
      .subscribe(accounts => this.accounts = [...accounts]);
    const taxAccountsSubscription = this.store.select(getTaxAccounts, {id})
      .subscribe(taxAccounts => this.taxAccounts = [...taxAccounts]);
    this.subscription.add(accountsSubscription).add(taxAccountsSubscription);
  }

  handleDeleteJournalEntry(entryId) {
    this.confirmDialogService.afterConfirm('Wollen Sie die Buchung wirklich löschen?', () =>
      new Promise((resolve) => this.store.dispatch(actions.deleteJournalEntryById({entryId, resolve})))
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

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}

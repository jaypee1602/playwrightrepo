import {Observable, Subscription} from 'rxjs';
import {Component, OnDestroy, OnInit, ViewChild} from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {JournalEntry, Account, CostCenter} from '@app/core/models';
import * as actions from './manualBooking.actions';
import {
  getIsCreating,
  getIsLoading,
  getErrorMessage,
  getJournalEntries,
} from './manualBooking.selectors';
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
  isCreating = false;
  isLoading = false;
  errorMessage: string;
  isLoadingAccounts = false;

  accounts: Account[] = [];
  taxAccounts: Account[] = [];
  journalEntries$: Observable<JournalEntry[]>;

  costCenters1$: Observable<CostCenter[]>;
  costCenters2$: Observable<CostCenter[]>;

  private isCreating$: Observable<boolean>;
  private isLoading$: Observable<boolean>;
  private errorMessage$: Observable<string>;

  @ViewChild(ManualBookingFormComponent, { static: false })
  private manualBookingForm: ManualBookingFormComponent;

  constructor(
    private readonly store: Store<State>,
    private readonly notificationService: NotificationService,
    private readonly confirmDialogService: ConfirmDialogService,
  ) {
    this.errorMessage$ = store.select(getErrorMessage);
    this.isCreating$ = store.select(getIsCreating);
    this.isLoading$ = store.select(getIsLoading);
    const accountsLoadingSubscription = this.store.select(getRefObjectsAccountsLoading)
      .subscribe(isLoading => {
        if (!isLoading && !!this.selectedRefObjectId) {
          this.subscribeToBookingAccounts(this.selectedRefObjectId);
        }
        this.isLoadingAccounts = isLoading;
      });

    this.errorMessage$.subscribe(errorMessage => this.errorMessage = errorMessage);
    this.isCreating$.subscribe(isCreating => {
      if (this.isCreating && !isCreating) {
        this.afterIsCreatingReset();
      }
      this.isCreating = isCreating;
    });
    this.isLoading$.subscribe(isLoading => this.isLoading = isLoading);

    this.subscription.add(accountsLoadingSubscription);
  }

  ngOnInit() { }

  handleAddJournalEntry(entry: JournalEntry) {
    this.store.dispatch(actions.addManualBooking({ entry, refObjectId: this.selectedRefObjectId }));
  }

  afterIsCreatingReset = () => {
    if (this.errorMessage) {
      this.notificationService.open(this.errorMessage, 'Fail', 'snackbar-fail');
    } else {
      this.manualBookingForm.resetForm();
      this.notificationService.open('Manual booking was created successfully');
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
      new Promise((resolve) => this.store.dispatch(actions.deleteJournalEntryById({ entryId, resolve })))
        .then(success => {
            if (success) {
              this.notificationService.open('Journal entry deleted successfully');
            } else {
              this.notificationService.open('Journal entry remove failed', 'Fail', 'snackbar-fail');
            }
          }
        )
    ).subscribe(() => null);
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }
}

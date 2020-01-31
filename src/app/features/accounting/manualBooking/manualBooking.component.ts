import { Observable } from 'rxjs';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { JournalEntry, Account } from '@app/core/models';
import * as actions from './manualBooking.actions';
import {
  getIsCreating,
  getIsLoading,
  getErrorMessage,
  getJournalEntries,
  getBookingAccounts,
} from './manualBooking.selectors';
import { ManualBookingFormComponent } from '@app/components/forms/manual-booking-form/manual-booking-form.component';
import { ConfirmDialogService, NotificationService } from '@app/core/services';

@Component({
  selector: 'do-manual-booking',
  templateUrl: './manualBooking.component.html',
  styleUrls: ['./manualBooking.component.scss']
})
export class ManualBookingComponent implements OnInit {

  selectedRefObjectId: number;
  bookingFormResetNeeded = false;
  isCreating = false;
  isLoading = false;
  accountsIsLoading = false;
  errorMessage: string;

  isLoadingAccounts$: Observable<boolean>;
  accounts$: Observable<Account[]>;
  journalEntries$: Observable<JournalEntry[]>;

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
    // this.isLoadingAccounts$ = this.store.select(getRefObjectsAccountsLoading);
    this.journalEntries$ = store.select(getJournalEntries);
    this.isLoadingAccounts$ = Observable.create([false]);

    this.errorMessage$.subscribe(errorMessage => this.errorMessage = errorMessage);
    this.isCreating$.subscribe(isCreating => {
      if (this.isCreating && !isCreating) {
        this.afterIsCreatingReset();
      }
      this.isCreating = isCreating;
    });
    this.isLoading$.subscribe(isLoading => this.isLoading = isLoading);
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
      this.store.dispatch(actions.getJournalEntriesByRefObject({ refObjectId: id }));
      this.accounts$ = this.store.select(getBookingAccounts, {id});
    }
  }

  handleJournalEntrieDelete(entryId) {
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
}

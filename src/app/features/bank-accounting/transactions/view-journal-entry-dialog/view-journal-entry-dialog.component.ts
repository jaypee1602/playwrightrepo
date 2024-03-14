import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { JournalEntry, Transaction, TransactionAssign, State } from '@app/shared/models';
import { EntityActions } from '@app/store/entities';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { getIsLoadingAssignedJournalEntry, getJournalEntryById } from '@app/store/entities/journalEntries';

@Component({
  selector: 'do-view-journal-entry-dialog',
  templateUrl: './view-journal-entry-dialog.component.html',
})
export class ViewJournalEntryDialogComponent {
  isLoadingJournalEntry$: Observable<boolean>;

  journalEntry$: Observable<JournalEntry>;

  constructor(
    @Inject(MAT_DIALOG_DATA) public transaction: Transaction,
    private store: Store<State>,
  ) {
    this.isLoadingJournalEntry$ = store.select(getIsLoadingAssignedJournalEntry);
    if (transaction?.transactionAssign) {
      this.getJournalEntry(transaction.transactionAssign);
    }
  }

  getJournalEntry(transactionAssign: TransactionAssign): void {
    if (transactionAssign) {
      const journalEntryId = transactionAssign.journalEntry?.id;
      this.store.dispatch(EntityActions.JournalEntriesActions.GetJournalEntryById({ id: journalEntryId }));
      this.journalEntry$ = this.store.select(getJournalEntryById(journalEntryId));
    }
  }
}

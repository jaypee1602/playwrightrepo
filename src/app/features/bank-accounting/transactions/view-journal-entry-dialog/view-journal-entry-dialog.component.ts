import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { JournalEntry, Transaction } from '@app/core/models';
import { EntityActions, getIsLoadingAssignedJournalEntry, getJournalEntryById } from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';

@Component({
  selector: 'do-view-journal-entry-dialog',
  templateUrl: './view-journal-entry-dialog.component.html',
})
export class ViewJournalEntryDialogComponent {
  isLoadingJournalEntry$: Observable<boolean>;

  journalEntry$: Observable<JournalEntry>;

  constructor(@Inject(MAT_DIALOG_DATA) public transaction: Transaction, private store: Store<State>) {
    this.isLoadingJournalEntry$ = store.select(getIsLoadingAssignedJournalEntry);
    this.getJournalEntry(transaction);
  }

  getJournalEntry(transaction: Transaction): void {
    if (transaction && transaction.transactionAssign) {
      const { journalEntryId } = transaction.transactionAssign;
      this.store.dispatch(EntityActions.JournalEntriesActions.GetJournalEntryById({ id: journalEntryId }));
      this.journalEntry$ = this.store.select(getJournalEntryById, journalEntryId);
    }
  }
}

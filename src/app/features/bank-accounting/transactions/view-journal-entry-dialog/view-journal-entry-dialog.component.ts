import { Component, Inject } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MAT_DIALOG_DATA } from '@angular/material/dialog';
import { JournalEntry, TransactionAssign } from '@app/core/models';
import {
  EntityActions,
  getIsLoadingAssignedJournalEntry,
  getJournalEntryById,
  getTransactionAssignsAll,
} from '@app/core/entities';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-view-journal-entry-dialog',
  templateUrl: './view-journal-entry-dialog.component.html',
})
export class ViewJournalEntryDialogComponent {
  isLoadingJournalEntry$: Observable<boolean>;

  journalEntry$: Observable<JournalEntry>;

  constructor(@Inject(MAT_DIALOG_DATA) public transactionId: number, private store: Store<State>) {
    this.isLoadingJournalEntry$ = store.select(getIsLoadingAssignedJournalEntry);
    store
      .select(getTransactionAssignsAll)
      .pipe(untilDestroyed(this))
      .subscribe((transactionAssigns) => {
        this.getJournalEntry(transactionAssigns);
      });
  }

  getJournalEntry(transactionAssigns: TransactionAssign[]): void {
    const transactionAssign = transactionAssigns.find((item) => item.transactionId === this.transactionId);
    const { journalEntryId } = transactionAssign;
    this.store.dispatch(EntityActions.JournalEntriesActions.GetJournalEntryById({ id: journalEntryId }));
    this.journalEntry$ = this.store.select(getJournalEntryById, journalEntryId);
  }
}

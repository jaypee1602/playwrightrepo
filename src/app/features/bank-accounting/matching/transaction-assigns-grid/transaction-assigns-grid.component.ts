import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { JournalEntry, Transaction, TransactionAssign } from '@app/core/models';
import { animate, state, style, transition, trigger } from '@angular/animations';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import {
  getAssignedTransaction,
  getIsLoadingAssignedTransaction,
} from '@app/features/bank-accounting/bank-accounting.selectors';
import { EntityActions, getIsLoadingAssignedJournalEntry, getJournalEntryById } from '@app/core/entities';
import * as actions from '../../bank-accounting.actions';

@Component({
  selector: 'do-transaction-assigns-grid',
  templateUrl: './transaction-assigns-grid.component.html',
  styleUrls: ['./transaction-assigns-grid.component.scss'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({ height: '0px', minHeight: '0' })),
      state('expanded', style({ height: '*' })),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class TransactionAssignsGridComponent {
  dataSource: MatTableDataSource<TransactionAssign>;

  displayedColumns = ['date', 'journalEntryId', 'transactionId', 'expandColumn', 'deleteColumn'];

  expandedElement: TransactionAssign | null;

  journalEntry$: Observable<JournalEntry>;

  transaction$: Observable<Transaction>;

  isLoadingTransaction$: Observable<boolean>;

  isLoadingJournalEntry$: Observable<boolean>;

  constructor(private store: Store<State>) {
    this.isLoadingJournalEntry$ = store.select(getIsLoadingAssignedJournalEntry);
    this.isLoadingTransaction$ = store.select(getIsLoadingAssignedTransaction);
    this.transaction$ = store.select(getAssignedTransaction);
  }

  @Input() refObjectId: number;

  @Input() set transactionAssigns(transactionAssigns: TransactionAssign[]) {
    if (transactionAssigns) {
      this.initTable(transactionAssigns);
    }
  }

  @Output() deleteTransactionAssign = new EventEmitter<TransactionAssign>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(transactionAssigns: TransactionAssign[]): void {
    this.dataSource = new MatTableDataSource<TransactionAssign>(transactionAssigns);
    this.dataSource.sort = this.sort;
  }

  openDetails(transactionAssign: TransactionAssign): void {
    if (this.expandedElement === transactionAssign) {
      this.expandedElement = null;
    } else {
      this.expandedElement = transactionAssign;
      this.getData(transactionAssign);
    }
  }

  getData(transactionAssign: TransactionAssign): void {
    const { journalEntryId, transactionId } = transactionAssign;
    this.store.dispatch(EntityActions.JournalEntriesActions.GetJournalEntryById({ id: journalEntryId }));
    this.store.dispatch(actions.getAssignedTransaction({ id: transactionId }));
    this.journalEntry$ = this.store.select(getJournalEntryById, journalEntryId);
  }
}

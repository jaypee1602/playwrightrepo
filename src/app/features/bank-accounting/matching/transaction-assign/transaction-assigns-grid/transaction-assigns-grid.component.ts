import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { JournalEntry, PaymentAccountType, Transaction, TransactionAssign } from '@app/core/models';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { Observable } from 'rxjs';
import { getIsLoadingAssignedJournalEntry } from '@app/core/entities';
import { getAssignedTransaction, getIsLoadingAssignedTransaction } from '../../../bank-accounting.selectors';

@Component({
  selector: 'do-transaction-assigns-grid',
  templateUrl: './transaction-assigns-grid.component.html',
  styleUrls: ['./transaction-assigns-grid.component.scss'],
})
export class TransactionAssignsGridComponent {
  dataSource: MatTableDataSource<TransactionAssign>;

  displayedColumns = [
    'partner',
    'purpose',
    'created',
    'bankAccount',
    'bookingAccount',
    'tax',
    'vat',
    'betrag',
    'deleteColumn',
  ];

  expandedElement: TransactionAssign | null;

  journalEntry$: Observable<JournalEntry>;

  transaction$: Observable<Transaction>;

  isLoadingTransaction$: Observable<boolean>;

  isLoadingJournalEntry$: Observable<boolean>;

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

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
}

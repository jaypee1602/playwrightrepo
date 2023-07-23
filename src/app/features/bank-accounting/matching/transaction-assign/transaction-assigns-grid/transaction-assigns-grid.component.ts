import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import {
  JournalEntry,
  JournalEntryStatus,
  PaymentAccountType,
  Transaction,
  TransactionAssign,
} from '@app/shared/models';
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

  journalEntryStatus: typeof JournalEntryStatus;

  displayedColumns = [
    'transaction.partner',
    'transaction.purpose',
    'created',
    'transaction.bankAccount',
    'journalEntry.bookingAccount',
    'journalEntry.tax',
    'journalEntry.vat',
    'transaction.amount',
    'deleteColumn',
  ];

  expandedElement: TransactionAssign | null;

  journalEntry$: Observable<JournalEntry>;

  transaction$: Observable<Transaction>;

  isLoadingTransaction$: Observable<boolean>;

  isLoadingJournalEntry$: Observable<boolean>;

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

  constructor(private store: Store<State>) {
    this.journalEntryStatus = JournalEntryStatus;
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
    this.dataSource.sortingDataAccessor = (item, property) => {
      switch (property) {
        case this.displayedColumns[0]:
          return item.transaction.counterpart.name;
        case this.displayedColumns[1]:
          return item.transaction.purpose;
        case this.displayedColumns[3]:
          return item.transaction.accountId;
        case this.displayedColumns[4]:
          return item.journalEntry.debitPositions[0]?.bookingAccountId;
        case this.displayedColumns[5]:
          return item.journalEntry.taxType;
        case this.displayedColumns[6]:
          return item.journalEntry.vatType;
        case this.displayedColumns[7]:
          return item.transaction.amount;
        default:
          return item[property];
      }
    };
    this.dataSource.sort = this.sort;
  }

  public isExported(status: string) {
    return this.journalEntryStatus.EXPORTED === status;
  }
}

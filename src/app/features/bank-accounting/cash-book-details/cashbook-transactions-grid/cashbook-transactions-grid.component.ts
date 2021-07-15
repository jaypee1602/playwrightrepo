import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { CashBookTransaction, Transaction } from '@app/core/models';

@Component({
  selector: 'do-cashbook-transactions-grid',
  templateUrl: './cashbook-transactions-grid.component.html',
  styleUrls: ['./cashbook-transactions-grid.component.scss'],
})
export class CashbookTransactionsGridComponent {
  dataSource: MatTableDataSource<CashBookTransaction>;

  displayedColumns = ['amount', 'valueDate', 'bookingText'];

  _isCanceling = false;

  @Input() currency: string;

  @Input() set transactions(transactions) {
    if (transactions) {
      this.initTable(transactions);
    }
  }

  @Input() set isCanceling(isCanceling: boolean) {
    if (isCanceling) {
      this._isCanceling = true;
      this.displayedColumns = ['amount', 'valueDate', 'bookingText', 'cancelColumn'];
    }
  }

  @Output() cancelTransaction = new EventEmitter<Transaction>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data) {
    this.dataSource = new MatTableDataSource<CashBookTransaction>(data);
    this.dataSource.sort = this.sort;
  }

  onCancelTransaction(transaction) {
    this.cancelTransaction.emit(transaction);
  }
}

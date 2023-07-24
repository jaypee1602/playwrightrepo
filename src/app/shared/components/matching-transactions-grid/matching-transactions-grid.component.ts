import { Component, Input, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { PaymentAccountType, Transaction } from '@app/shared/models';

@Component({
  selector: 'do-matching-transactions-grid',
  templateUrl: './matching-transactions-grid.component.html',
  styleUrls: ['./matching-transactions-grid.component.scss'],
})
export class MatchingTransactionsGridComponent {
  dataSource: MatTableDataSource<Transaction>;

  displayedColumns = ['name', 'purpose', 'bankAccountName', 'valueDate', 'amount'];

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

  @Input() set transactions(transactions: Transaction[]) {
    if (transactions) {
      this.initTable(transactions);
    }
  }

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(transactions: Transaction[]): void {
    this.dataSource = new MatTableDataSource<Transaction>(transactions);
    this.dataSource.sort = this.sort;
  }
}

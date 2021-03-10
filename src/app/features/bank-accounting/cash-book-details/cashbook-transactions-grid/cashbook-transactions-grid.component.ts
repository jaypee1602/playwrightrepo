import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort} from '@angular/material/sort';
import {MatTableDataSource} from '@angular/material/table';

@Component({
  selector: 'do-cashbook-transactions-grid',
  templateUrl: './cashbook-transactions-grid.component.html',
  styleUrls: ['./cashbook-transactions-grid.component.scss']
})
export class CashbookTransactionsGridComponent implements OnInit {


  dataSource: any;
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

  @Output() onCancelTransaction = new EventEmitter<any>();
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.sort = this.sort;
  }

  cancelTransaction(transaction) {
    this.onCancelTransaction.emit(transaction);
  }
}

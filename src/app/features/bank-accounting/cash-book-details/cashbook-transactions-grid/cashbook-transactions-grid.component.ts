import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {CashBook} from '@app/core/models';
import {UtilsService} from '@app/core/services';

@Component({
  selector: 'do-cashbook-transactions-grid',
  templateUrl: './cashbook-transactions-grid.component.html',
  styleUrls: ['./cashbook-transactions-grid.component.scss']
})
export class CashbookTransactionsGridComponent implements OnInit {


  dataSource: any;
  displayedColumns: string[];

  @Input() set transactions(transactions) {
    if (transactions) {
      this.displayedColumns = ['amount', 'valueDate', 'bookingText', 'cancelColumn'];
      this.initTable(transactions);
    }
  }

  @Input() cashBooks: CashBook[];

  @Output() onCancelTransaction = new EventEmitter<any>();

  constructor(
    private utilsService: UtilsService
  ) {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (cashBooks, filter) => {
      return cashBooks.refObjectId && cashBooks.refObjectId === filter.refObjectId;
    };
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }

  cancelTransaction(transaction) {
    this.onCancelTransaction.emit(transaction);
  }
}

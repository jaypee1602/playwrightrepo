import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {UtilsService} from '@app/core/services';

@Component({
  selector: 'do-cashbook-transactions-grid',
  templateUrl: './cashbook-transactions-grid.component.html',
  styleUrls: ['./cashbook-transactions-grid.component.scss']
})
export class CashbookTransactionsGridComponent implements OnInit {


  dataSource: any;
  displayedColumns = ['amount', 'valueDate', 'bookingText'];
  _isCanceling = false;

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

  constructor(
    private utilsService: UtilsService
  ) {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }

  cancelTransaction(transaction) {
    this.onCancelTransaction.emit(transaction);
  }
}

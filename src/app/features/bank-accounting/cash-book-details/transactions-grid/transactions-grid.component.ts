import {Component, Input, OnInit} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
import {CashBook} from '@app/core/models';
import {UtilsService} from '@app/core/services';

@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss']
})
export class TransactionsGridComponent implements OnInit {


  dataSource: any;
  displayedColumns: string[];

  @Input() set transactions(transactions) {
    if (transactions) {
      this.displayedColumns = ['amount', 'valueDate', 'bookingText'];
      this.initTable(transactions);
    }
  }

  @Input() cashBooks: CashBook[];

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
}

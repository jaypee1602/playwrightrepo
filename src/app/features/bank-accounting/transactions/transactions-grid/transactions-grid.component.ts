import {Component, Input, OnInit} from '@angular/core';
import {MatTableDataSource} from '@angular/material';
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
      this.displayedColumns = ['name', 'amount', 'purpose', 'bookingDate'];
      this.initTable(transactions);
    }
  }

  @Input() set filter(filterValue) {
    if (filterValue) {
      console.log('this.dataSource', this.dataSource);
      this.dataSource.filter = filterValue;
    } else {
      this.dataSource.filter = '';
    }
  }

  constructor(private utilsService: UtilsService) {
  }

  ngOnInit() {
  }

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.filterPredicate = (transaction, filter: string) => transaction.paymentId.toString().indexOf(filter) !== -1;
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }

}

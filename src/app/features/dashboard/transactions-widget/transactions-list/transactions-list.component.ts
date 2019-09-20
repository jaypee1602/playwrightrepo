import {Component, Input, OnInit} from '@angular/core';
import {SelectionModel} from '@angular/cdk/collections';
import {UtilsService} from '@app/core/services';
import {MatTableDataSource} from '@angular/material';

@Component({
  selector: 'do-transactions-list',
  templateUrl: './transactions-list.component.html',
  styleUrls: ['./transactions-list.component.css']
})
export class TransactionsListComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['bookingDate', 'purpose', 'amount'];

  @Input() set transactions(transactions) {
    if (transactions) {
      this.initTable(transactions);
    }
  }

  @Input() set filter(filterValue) {
    if (filterValue) {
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
    this.dataSource.filterPredicate = (transaction, filter) => transaction.paymentId === filter;
  }

  stringToDateFormatter(dateString: string): string {
    return this.utilsService.stringToDateFormatter(dateString);
  }

}

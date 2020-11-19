import {Component, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {Payment} from '@app/core/models';
import {Subscription} from 'rxjs';

@Component({
  selector: 'do-bank-account-payments-grid',
  templateUrl: './bank-account-payments-grid.component.html',
  styleUrls: ['./bank-account-payments-grid.component.scss']
})
export class BankAccountPaymentsGridComponent implements OnInit, OnDestroy {

  dataSource: any;
  displayedColumns = ['type', 'id', 'submitted', 'amount', 'requestDate', 'executionDate', 'updated', 'refObjectId', 'status'];

  private subscription: Subscription = new Subscription();

  @Input() set payments(payments: Payment[]) {
    this.initTable(payments);
  }

  @Input() set filter(filterValue) {
    if (filterValue && (filterValue.paymentId || filterValue.refObjectId)) {
      this.dataSource.filter = filterValue;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor(
  ) {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (payment, filter) => {
      return payment.finApiBankAccount.id && payment.finApiBankAccount.id === filter.paymentId ||
        payment.finApiBankAccount.refObjectId && payment.finApiBankAccount.refObjectId === filter.refObjectId;
    };
    this.dataSource.sort = this.sort;
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}

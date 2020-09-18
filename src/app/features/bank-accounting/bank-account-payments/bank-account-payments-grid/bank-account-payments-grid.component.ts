import {Component, Input, OnDestroy, OnInit, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {Payment, RefObject} from '@app/core/models';
import {UtilsService} from '@app/core/services';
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

  @Input() refObjects: RefObject[];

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
    private utilsService: UtilsService,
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

  stringToDateFormatter(date: string): string {
    return this.utilsService.stringToDateFormatter(date);
  }

  getRefObjectName(id) {
    return this.utilsService.getRefObjectName(id, this.refObjects);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }

}

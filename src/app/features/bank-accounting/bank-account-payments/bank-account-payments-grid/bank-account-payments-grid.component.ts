import { Component, Input, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Payment } from '@app/core/models';

interface FilterValues {
  paymentId?: number;
  refObjectId?: number;
}

@Component({
  selector: 'do-bank-account-payments-grid',
  templateUrl: './bank-account-payments-grid.component.html',
  styleUrls: ['./bank-account-payments-grid.component.scss'],
})
export class BankAccountPaymentsGridComponent {
  dataSource;

  displayedColumns = [
    'type',
    'id',
    'submitted',
    'amount',
    'requestDate',
    'executionDate',
    'updated',
    'refObjectId',
    'status',
  ];

  @Input() set payments(payments: Payment[]) {
    this.initTable(payments);
  }

  @Input() set filter(filterValue: FilterValues) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter =
      filterValue && (filterValue.paymentId || filterValue.refObjectId) ? filterValue : '';
  }

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data: Payment[]): void {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.filterPredicate = (payment, filter) =>
      (payment.finApiBankAccount.id && payment.finApiBankAccount.id === filter.paymentId) ||
      (payment.finApiBankAccount.refObjectId && payment.finApiBankAccount.refObjectId === filter.refObjectId);
    this.dataSource.sort = this.sort;
  }
}

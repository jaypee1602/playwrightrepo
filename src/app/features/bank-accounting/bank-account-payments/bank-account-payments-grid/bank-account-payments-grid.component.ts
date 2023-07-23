import { Component, Input, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Payment } from '@app/shared/models';

interface FilterValues {
  paymentIds?: number[] | null;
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
    this.dataSource.filter = filterValue && filterValue.paymentIds ? filterValue : '';
  }

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data: Payment[]): void {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.filterPredicate = (payment, filter) =>
      filter.paymentIds.includes(payment.finApiBankAccountId);
    this.dataSource.sort = this.sort;
  }
}

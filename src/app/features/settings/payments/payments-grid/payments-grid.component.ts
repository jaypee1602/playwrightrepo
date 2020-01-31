import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';

@Component({
  selector: 'do-payment-grid',
  templateUrl: './payments-grid.component.html',
  styleUrls: ['./payments-grid.component.scss']
})
export class PaymentsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns: string[];
  selectedRowIndex = -1;

  @Input() set payments(payments) {
    if (payments) {
      this.displayedColumns = ['name', 'type', 'accountType', 'accountNumber', 'subNumber', 'overdraft', 'overdraftLimit', 'balance'];
      this.initTable(payments);
    }
  }

  @Input() set filter(filterValue) {
    if (filterValue) {
      this.dataSource.filter = filterValue;
    } else {
      if (this.dataSource) {
        this.dataSource.filter = '';
      }
    }
  }

  @Output() onSelectPaymentForEdit = new EventEmitter<any>();
  @Output() onDeletePayment = new EventEmitter<any>();

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (payments, filter) => {
      return payments.refObjectId && payments.refObjectId === filter.refObjectId;
    };
    this.dataSource.sort = this.sort;
  }

  onSelectPayment(payment) {
    this.onSelectPaymentForEdit.emit(payment);
    this.selectedRowIndex = payment.id;
  }

  deletePayment(payment) {
    this.onDeletePayment.emit(payment.id);
  }

}

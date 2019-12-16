import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {MatTableDataSource} from '@angular/material';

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

  @Output() onSelectPaymentForEdit = new EventEmitter<any>();
  @Output() onDeletePayment = new EventEmitter<any>();

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
  }

  onSelectPayment(payment) {
    this.onSelectPaymentForEdit.emit(payment);
    this.selectedRowIndex = payment.id;
  }

  deletePayment(payment) {
    this.onDeletePayment.emit(payment.id);
  }

}

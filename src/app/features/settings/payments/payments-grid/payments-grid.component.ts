import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {SelectionModel} from '@angular/cdk/collections';
import {Subject} from 'rxjs';

@Component({
  selector: 'do-payment-grid',
  templateUrl: './payments-grid.component.html',
  styleUrls: ['./payments-grid.component.scss']
})
export class PaymentsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['name', 'type', 'accountNumber', 'subNumber', 'overdraft', 'overdraftLimit', 'balance'];
  selectedRowIndex = -1;
  selection = new SelectionModel<any>(false, []);
  _isSelection = false;

  @Input() set payments(payments) {
    if (payments) {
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

  @Input() set clearSelection(clearSelection: Subject<any>) {
    if (clearSelection) {
      clearSelection.subscribe(() => this.selection.clear());
    }
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns.unshift('select');
    }
  }

  @Output() onSelectPaymentForEdit = new EventEmitter<any>();
  @Output() onSelectPayment = new EventEmitter();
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

  toggle(row) {
    this.selection.toggle(row);
    this.onSelectPayment.emit(this.selection.selected);
  }

  onSelect(payment) {
    this.onSelectPaymentForEdit.emit(payment);
    this.selectedRowIndex = payment.id;
  }

  deletePayment(payment) {
    this.onDeletePayment.emit(payment.id);
  }

}

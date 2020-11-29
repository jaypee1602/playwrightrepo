import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatSort, MatTableDataSource} from '@angular/material';
import {SelectionModel} from '@angular/cdk/collections';
import {Subject} from 'rxjs';
import {FilterNames, FilterSelectNames} from '@app/constants';

@Component({
  selector: 'do-payment-grid',
  templateUrl: './payments-grid.component.html',
  styleUrls: ['./payments-grid.component.scss']
})
export class PaymentsGridComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['name', 'refObjectId', 'accountNumber', 'subNumber', 'overdraft', 'overdraftLimit', 'balance'];
  selectedRowIndex = -1;
  selection = new SelectionModel<any>(false, []);
  _isSelection = false;
  _isType = false;

  filterSelectNames = FilterSelectNames;
  filterNames = FilterNames;
  openChanges: Subject<any> = new Subject();
  filterValues = {
    [FilterNames.refObjectId]: [],
  };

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

  @Input() set isType(isType: boolean) {
    if (isType) {
      this._isType = true;
      this.displayedColumns = ['name', 'refObjectId', 'type', 'accountNumber', 'subNumber', 'overdraft', 'overdraftLimit', 'balance'];
    }
  }

  @Output() onSelectPayment = new EventEmitter();

  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (payments, filter) => {
      return (!!filter.refObjectId && (!filter.refObjectId.length || filter.refObjectId.includes(payments.refObjectId)))
    };
    this.dataSource.sort = this.sort;
  }

  handleFilter(filterValue, filterName) {
    this.filterValues[filterName] = filterValue.map(item => item.id);
    this.dataSource.filter = this.filterValues;
    if (filterValue && !filterValue.length) {
      const isLength = Object.values(this.filterValues).some(item => item && !!item.length);
      if (!isLength) {
        this.dataSource.filter = '';
      }
    }
  }

  openSelect(name) {
    this.openChanges.next(name);
  }

  toggle(row) {
    this.selection.toggle(row);
    this.onSelectPayment.emit(this.selection.selected);
  }

  onSelect(payment) {
    this.selectedRowIndex = payment.id;
  }

}

import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Paging, Transaction } from '@app/core/models';
import { Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

declare interface TransactionAugmented extends Transaction {
  refObjectId$: number;
}

@UntilDestroy()
@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss'],
})
export class TransactionsGridComponent {
  dataSource: any;

  displayedColumns = ['name', 'purpose', 'bankAccountName', 'valueDate', 'amount', 'assign'];

  selection = new SelectionModel<any>(true, []);

  _isSelection = false;

  pageEvent: PageEvent;

  length: number;

  pageSize: number;

  pageIndex: number;

  pageSizeOptions: number[] = [5, 10, 20, 50, 100];

  _refIdFromInfoUnits: number;

  selectedRefObjectId: number;

  assignList = [
    {
      name: 'Geldtransfer',
      id: 1,
    },
    {
      name: 'Kreditzahlung',
      id: 2,
    },
    {
      name: 'Bankgebühren',
      id: 3,
    },
    {
      name: 'Privat',
      id: 4,
    },
    {
      name: 'Eigenbeleg buchen',
      id: 5,
    },
  ];

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  @Input() set transactions(transactions) {
    this.initTable(transactions || []);
  }

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(paging.totalElements, paging.currentPageNumber, paging.pageSize);
    }
  }

  @Input() set refIdFromInfoUnits(refIdFromInfoUnits: number) {
    this._refIdFromInfoUnits = refIdFromInfoUnits;
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns.unshift('select');
    }
  }

  @Input() set clearSelection(clearSelection: Subject<any>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => this.selection.clear());
    }
  }

  @Output() paginate = new EventEmitter<any>();

  @Output() selectTransactions = new EventEmitter<any>();

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.sortingDataAccessor = (item, property) => {
      if (property === 'name') {
        return item.counterpart.name;
      }
      return item[property];
    };
    this.dataSource.sort = this.sort;
    this.emitTransactions();
  }

  setPagination(length, pageIndex, pageSize) {
    this.length = length;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }

  onPaginationChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.paginate.emit({
      page: this.pageIndex,
      size: this.pageSize,
    });
    return event;
  }

  toggle(transaction: TransactionAugmented) {
    if (!this.selection.hasValue() && !this._refIdFromInfoUnits) {
      this.selectedRefObjectId = transaction.refObjectId$;
    }
    if (!this.checkTransaction(transaction)) {
      this.selection.toggle(transaction);
      this.emitTransactions();
    }
    if (!this.selection.selected.length) {
      this.selectedRefObjectId = null;
    }
  }

  checkTransaction(transaction: TransactionAugmented) {
    if (!this._isSelection) {
      return null;
    }
    if (this.selection.hasValue()) {
      return this.selectedRefObjectId ? transaction.refObjectId$ !== this.selectedRefObjectId : false;
    }
    if (this._refIdFromInfoUnits && !this.selection.hasValue()) {
      return transaction.refObjectId$ !== this._refIdFromInfoUnits;
    }
    return false;
  }

  emitTransactions() {
    const selectedTransactions = this.selection.selected;
    this.selectTransactions.emit(selectedTransactions);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    if (!this.dataSource) {
      return false;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }
}

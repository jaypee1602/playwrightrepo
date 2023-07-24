import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { CashBook } from '@app/shared/models';
import { FilterCashBook } from '../cash-books.component';

@Component({
  selector: 'do-cash-books-grid',
  templateUrl: './cash-books-grid.component.html',
  styleUrls: ['./cash-books-grid.component.scss'],
})
export class CashBooksGridComponent {
  dataSource;

  displayedColumns: string[];

  selectedRowIndex = -1;

  @Input() set cashBooks(cashBooks: CashBook[]) {
    if (cashBooks) {
      this.displayedColumns = ['name', 'currency', 'balance', 'refObjectId', 'editColumn'];
      this.initTable(cashBooks);
    }
  }

  @Input() set filter(filterValue: FilterCashBook) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter =
      filterValue && (filterValue.search || filterValue.refObjectId) ? filterValue : '';
  }

  @Output() selectCashBookForEdit = new EventEmitter<CashBook>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data: CashBook[]): void {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.filterPredicate = (cashBooks, filter) =>
      (!filter.refObjectId || cashBooks.refObjectId === filter.refObjectId) &&
      (!filter.search || cashBooks.name?.toLowerCase().indexOf(filter.search?.trim().toLowerCase()) > -1);
    this.dataSource.sort = this.sort;
  }

  onSelectCashBook(cashBook: CashBook): void {
    this.selectCashBookForEdit.emit(cashBook);
    this.selectedRowIndex = cashBook.id;
  }
}

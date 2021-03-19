import {
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'do-cash-books-grid',
  templateUrl: './cash-books-grid.component.html',
  styleUrls: ['./cash-books-grid.component.scss'],
})
export class CashBooksGridComponent {
  dataSource: any;

  displayedColumns: string[];

  selectedRowIndex = -1;

  @Input() set cashBooks(cashBooks) {
    if (cashBooks) {
      this.displayedColumns = [
        'name',
        'currency',
        'balance',
        'refObjectId',
        'editColumn',
      ];
      this.initTable(cashBooks);
    }
  }

  @Input() set filter(filterValue) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter =
      filterValue && (filterValue.search || filterValue.refObjectId)
        ? filterValue
        : '';
  }

  @Output() onSelectCashBookForEdit = new EventEmitter<any>();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(data) {
    this.dataSource = new MatTableDataSource<any>(data);
    this.dataSource.filterPredicate = (cashBooks, filter) =>
      (!filter.refObjectId || cashBooks.refObjectId === filter.refObjectId) &&
      (!filter.search || cashBooks.name.indexOf(filter.search) > -1);
    this.dataSource.sort = this.sort;
  }

  onSelectCashBook(cashBook) {
    this.onSelectCashBookForEdit.emit(cashBook);
    this.selectedRowIndex = cashBook.id;
  }
}

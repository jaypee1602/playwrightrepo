import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { Paging, Transaction } from '@app/core/models';

@Component({
  selector: 'do-transactions-list',
  templateUrl: './transactions-list.component.html',
})
export class TransactionsListComponent {
  dataSource: MatTableDataSource<Transaction>;

  displayedColumns = ['name', 'purpose', 'amount', 'refObject'];

  pageEvent: PageEvent;

  length: number;

  pageSize: number;

  pageIndex: number;

  pageSizeOptions: number[] = [5, 10, 20];

  @Input() set transactions(transactions) {
    if (transactions) {
      this.initTable(transactions);
    }
  }

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(paging.totalElements, paging.currentPageNumber, paging.pageSize);
    }
  }

  @Output() paginate = new EventEmitter<{ page: number; size: number }>();

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<Transaction>(transactions);
    this.dataSource.sort = this.sort;
  }

  setPagination(length, pageIndex, pageSize) {
    this.length = length;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }

  onPaginationChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.paginate.emit({ page: this.pageIndex, size: this.pageSize });
    return event;
  }
}

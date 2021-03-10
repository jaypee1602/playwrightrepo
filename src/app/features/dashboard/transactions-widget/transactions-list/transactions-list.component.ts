import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {MatPaginator, PageEvent} from '@angular/material/paginator';
import {MatSort} from '@angular/material/sort';
import {MatTableDataSource} from '@angular/material/table';
import {Paging} from '@app/core/models';

@Component({
  selector: 'do-transactions-list',
  templateUrl: './transactions-list.component.html'
})
export class TransactionsListComponent implements OnInit {

  dataSource: any;
  displayedColumns = ['name', 'purpose', 'amount'];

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
      this.setPagination(1800, paging.currentPageNumber, paging.pageSize);
    }
  }

  @Output() onPaginate = new EventEmitter<any>();

  @ViewChild(MatPaginator, {static: true}) paginator: MatPaginator;
  @ViewChild(MatSort, {static: true}) sort: MatSort;

  constructor() {
  }

  ngOnInit() {
  }

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
  }

  setPagination(length, startIndex, pageSize) {
    this.length = length;
    this.pageIndex = startIndex;
    this.pageSize = pageSize;
  }

  onPaginationChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.onPaginate.emit({page: this.pageIndex, size: this.pageSize});
    return event;
  }

}

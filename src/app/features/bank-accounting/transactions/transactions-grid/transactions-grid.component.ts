import {
  AfterViewInit,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewChild,
} from '@angular/core';
import { MatPaginator, PageEvent } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Paging } from '@app/core/models';
import { UtilsService } from '@app/core/services';
import { Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss'],
})
export class TransactionsGridComponent implements AfterViewInit {
  dataSource: any;

  displayedColumns = [
    'name',
    'purpose',
    'bankAccountName',
    'valueDate',
    'amount',
    'assign',
  ];

  selection = new SelectionModel<any>(true, []);

  _isSelection = false;

  pageEvent: PageEvent;

  pageSize: number;

  pageIndex: number;

  pageSizeOptions: number[] = [5, 10, 20, 50, 100];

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
    if (transactions && transactions.length) {
      this.initTable(transactions);
    }
  }

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(paging.currentPageNumber, paging.pageSize);
    }
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns.unshift('select');
    }
  }

  @Input() set clearSelection(clearSelection: Subject<any>) {
    if (clearSelection) {
      clearSelection
        .pipe(untilDestroyed(this))
        .subscribe(() => this.selection.clear());
    }
  }

  @Output() onPaginate = new EventEmitter<any>();

  @Output() onSelectTransactions = new EventEmitter<any>();

  constructor(private utilsService: UtilsService) {}

  ngAfterViewInit() {
    if (this.dataSource) {
      this.dataSource.paginator = this.paginator;
    }
  }

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.sortingDataAccessor = (item, property) => {
      if (property === 'name') {
        return item.counterpart.name;
      }
      return item[property];
    };
    this.dataSource.sort = this.sort;
  }

  setPagination(startIndex, pageSize) {
    this.pageIndex = startIndex;
    this.pageSize = pageSize;
  }

  onPaginationChange(event) {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.onPaginate.emit({
      page: this.pageIndex,
      size: this.pageSize,
    });
    return event;
  }

  toggle(row) {
    this.selection.toggle(row);
    this.emitTransactions();
  }

  emitTransactions() {
    const transactionsSelected = this.selection.selected;
    const transactionsFiltered = this.dataSource.filteredData;
    const transactionIds = this.utilsService
      .filterArrayByArray(transactionsSelected, transactionsFiltered)
      .map((item) => item.id);
    this.onSelectTransactions.emit(transactionIds);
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

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    if (!this.dataSource) {
      return;
    }
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.dataSource.data.forEach((row) => this.selection.select(row));
    }
    this.emitTransactions();
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${
      row.position + 1
    }`;
  }
}

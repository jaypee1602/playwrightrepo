import {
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
import { Paging, PaymentAccount } from '@app/core/models';
import { UtilsService } from '@app/core/services';
import { Subject } from 'rxjs';

@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss'],
})
export class TransactionsGridComponent {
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

  _isDeletable = false;

  pageEvent: PageEvent;

  length: number;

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

  @Input() paymentAccounts: PaymentAccount[];

  @Input() set paging(paging: Paging) {
    if (paging) {
      this.setPagination(1800, paging.currentPageNumber, paging.pageSize);
    }
  }

  @Input() set filter(filterValue) {
    if (!this.dataSource) {
      return;
    }
    this.dataSource.filter =
      filterValue && (filterValue.paymentId || filterValue.refObjectId)
        ? filterValue
        : '';
    this.emitTransactions();
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns.unshift('select');
    }
  }

  @Input() set isDeletable(isDeletable: boolean) {
    if (isDeletable) {
      this._isDeletable = true;
      this.displayedColumns.push('deleteColumn');
    }
  }

  @Input() set clearSelection(clearSelection: Subject<any>) {
    if (clearSelection) {
      clearSelection.subscribe(() => this.selection.clear());
    }
  }

  @Output() onPaginate = new EventEmitter<any>();

  @Output() onSelectTransactions = new EventEmitter<any>();

  constructor(private utilsService: UtilsService) {}

  initTable(transactions) {
    this.dataSource = new MatTableDataSource<any>(transactions);
    this.dataSource.filterPredicate = (transaction, filter) =>
      transaction.accountId === filter.paymentId ||
      this.getAssignedRefObjectId(transaction.accountId) === filter.refObjectId;
    this.dataSource.paginator = this.paginator;
    this.dataSource.sortingDataAccessor = (item, property) => {
      if (property === 'name') {
        return item.counterpart.name;
      }
      return item[property];
    };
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

  getAssignedRefObjectId(accountId) {
    const account = this.paymentAccounts.find((item) => item.id === accountId);
    return account ? account.refObjectId : null;
  }

  deleteTransaction(transaction) {}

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

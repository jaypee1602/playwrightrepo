import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Paging, PaymentAccountType, TransactionAugmented, TransactionStatus } from '@app/core/models';
import { Subject } from 'rxjs';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss'],
})
export class TransactionsGridComponent {
  dataSource: MatTableDataSource<TransactionAugmented>;

  displayedColumns = ['name', 'purpose', 'bankAccountName', 'valueDate', 'amount', 'assignColumn'];

  selection = new SelectionModel<TransactionAugmented>(true, []);

  _isSelection = false;

  _isViewMode = false;

  pageEvent: { pageIndex: number; pageSize: number };

  length: number;

  pageSize: number;

  pageIndex: number;

  pageSizeOptions: number[] = [5, 10, 20, 50, 100];

  _refIdFromInfoUnits: number;

  selectedRefObjectId: number;

  transactionStatus = TransactionStatus;

  bankAccoutType = PaymentAccountType.BANK_ACCOUNT;

  @ViewChild(MatPaginator, { static: true }) paginator: MatPaginator;

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  @Input() set transactions(transactions: TransactionAugmented[]) {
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

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => {
        this._refIdFromInfoUnits = null;
        this.selectedRefObjectId = null;
        this.selection.clear();
      });
    }
  }

  @Input() set isViewMode(isViewMode: boolean) {
    this.setAdditionalTableColumns(isViewMode);
  }

  @Output() paginate = new EventEmitter<{ page: number; size: number }>();

  @Output() selectTransactions = new EventEmitter<TransactionAugmented[]>();

  @Output() assign = new EventEmitter<TransactionAugmented>();

  @Output() viewMatching = new EventEmitter<TransactionAugmented>();

  @Output() viewJournalEntry = new EventEmitter<TransactionAugmented>();

  initTable(transactions: TransactionAugmented[]): void {
    this.dataSource = new MatTableDataSource<TransactionAugmented>(transactions);
    this.dataSource.sortingDataAccessor = (item, property) => {
      if (property === 'name') {
        return item.counterpart.name;
      }
      return item[property];
    };
    this.dataSource.sort = this.sort;
    this.emitTransactions();
  }

  setPagination(length: number, pageIndex: number, pageSize: number): void {
    this.length = length;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }

  onPaginationChange(event: { pageIndex: number; pageSize: number }): {
    pageIndex: number;
    pageSize: number;
  } {
    this.pageIndex = event.pageIndex;
    this.pageSize = event.pageSize;
    this.paginate.emit({
      page: this.pageIndex,
      size: this.pageSize,
    });
    return event;
  }

  toggle(transaction: TransactionAugmented): void {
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

  checkTransaction(transaction: TransactionAugmented): boolean {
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

  emitTransactions(): void {
    const selectedTransactions = this.selection.selected;
    this.selectTransactions.emit(selectedTransactions);
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected(): boolean {
    if (!this.dataSource) {
      return false;
    }
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row?: TransactionAugmented): string {
    if (!row) {
      return `${this.isAllSelected() ? 'select' : 'deselect'} all`;
    }
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${row.position + 1}`;
  }

  private setAdditionalTableColumns(isViewMode: boolean): void {
    if (isViewMode) {
      this._isViewMode = true;
      this.displayedColumns = [...this.displayedColumns, 'viewMatchingColumn', 'viewJournalEntryColumn'];
    } else {
      this.displayedColumns = [...this.displayedColumns, 'bankAccountColumn'];
    }
  }
}

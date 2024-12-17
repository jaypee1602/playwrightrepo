import { SelectionModel } from '@angular/cdk/collections';
import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, SortDirection } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { ActivatedRoute } from '@angular/router';
import { Paging, PaymentAccountType, TransactionAugmented, TransactionStatus } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subject, merge } from 'rxjs';
import { startWith, tap } from 'rxjs/operators';

@UntilDestroy()
@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss'],
})
export class TransactionsGridComponent implements AfterViewInit, OnInit {
  dataSource: MatTableDataSource<TransactionAugmented>;

  displayedColumns = [
    'counterpart.name',
    'purpose',
    'valueDate',
    'account.name',
    'amount',
    'refObject',
    'assignColumn',
  ];

  selection = new SelectionModel<TransactionAugmented>(true, []);

  _isSelection = false;

  _isViewMode = false;

  pageEvent: { pageIndex: number; pageSize: number };

  length: number;

  pageSize = 20;

  pageIndex: number;

  pageSizeOptions: number[] = [5, 10, 20, 50, 100];

  _refIdFromInfoUnits: number;

  selectedRefObjectId: number;

  transactionStatus = TransactionStatus;

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

  selectedTransactions: TransactionAugmented[] = [];

  public initialSortProperty: string = null;

  public initialSortDirection: SortDirection = 'desc';

  public initialPageIndex: number;

  public initialPageSize: number;

  @ViewChild(MatPaginator) paginator: MatPaginator;

  @ViewChild(MatSort) sort: MatSort;

  @Input() hideRefObj = false;

  @Input() set transactions(transactions: TransactionAugmented[]) {
    this.initTable(transactions || []);
    this.reSelectTable(transactions);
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

  @Output() paginate = new EventEmitter<{
    page: number;
    size: number;
    sortProperty: string;
    sortDirection: string;
  }>();

  @Output() selectTransactions = new EventEmitter<TransactionAugmented[]>();

  @Output() assign = new EventEmitter<TransactionAugmented>();

  @Output() viewMatching = new EventEmitter<TransactionAugmented>();

  @Output() viewJournalEntry = new EventEmitter<TransactionAugmented>();

  constructor(private route: ActivatedRoute) {
    this.setSortProperties();
    this.setPageIndexProperty();
  }

  ngOnInit() {
    if (this.hideRefObj) {
      this.displayedColumns.splice(6, 1);
    }
  }

  ngAfterViewInit() {
    merge(this.sort.sortChange, this.paginator.page)
      .pipe(
        untilDestroyed(this),
        startWith({}),
        tap(() => {
          this.paginate.emit({
            page: this.paginator.pageIndex,
            size: this.paginator.pageSize,
            sortProperty: this.sort.active,
            sortDirection: this.sort.direction,
          });
        }),
      )
      .subscribe();
  }

  private setSortProperties(): void {
    this.initialSortProperty = this.route.snapshot.queryParams.sort
      ? this.route.snapshot.queryParams.sort.split(',')[0]
      : 'valueDate';
    this.initialSortDirection = this.route.snapshot.queryParams.sort
      ? this.route.snapshot.queryParams.sort.split(',')[1]
      : 'desc';
  }

  private setPageIndexProperty() {
    this.initialPageSize = this.route.snapshot.queryParams.size || 20;
    this.initialPageIndex = this.route.snapshot.queryParams.page || 0;
  }

  initTable(transactions: TransactionAugmented[]): void {
    this.dataSource = new MatTableDataSource<TransactionAugmented>(transactions);
    this.emitTransactions();
  }

  setPagination(length: number, pageIndex: number, pageSize: number): void {
    this.length = length;
    this.pageIndex = pageIndex;
    this.pageSize = pageSize;
  }

  toggle(transaction: TransactionAugmented): void {
    if (!this.disableCheckbox(transaction)) {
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
    }
  }

  public reSelectTable(transactions: TransactionAugmented[]) {
    const itemsToAdd = transactions.filter((item) => {
      const foundItem = this.selection.selected.find((selectedItem) => selectedItem.id === item.id);
      if (foundItem) {
        this.selection.deselect(foundItem);
        return item;
      }
      return false;
    });
    this.selection.select(...itemsToAdd);
  }

  public disableCheckbox(row) {
    if (this.selection.selected.length > 0) {
      return this.selection.selected[0].amount < 0 ? row.amount > 0 : row.amount < 0;
    }
    return false;
  }
}

import { SelectionModel } from '@angular/cdk/collections';
import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort, Sort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { PaymentAccountType } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Subject } from 'rxjs';
import {
  BankTransaction,
  BankTransactionEdge,
  BankTransactionStatus,
  PageChangeEmit,
  PageInfo,
  TransactionQueryParams,
} from '@app/shared/grapql/graphql-types';

@UntilDestroy()
@Component({
  selector: 'do-transactions-grid',
  templateUrl: './transactions-grid.component.html',
  styleUrls: ['./transactions-grid.component.scss'],
})
export class TransactionsGridComponent implements OnInit {
  dataSource: MatTableDataSource<BankTransactionEdge>;

  displayedColumns = [
    'counterpart.name',
    'purpose',
    'VALUE_DATE',
    'account.name',
    'AMOUNT',
    'refObject',
    'assignColumn',
  ];

  selection = new SelectionModel<BankTransactionEdge>(true, []);

  _isSelection = false;

  _isViewMode = false;

  _refIdFromInfoUnits: number;

  selectedRefObjectId: number;

  bankTransactionStatus = BankTransactionStatus;

  bankAccountType = PaymentAccountType.BANK_ACCOUNT;

  selectedTransactions: BankTransaction[] = [];

  @ViewChild(MatPaginator) paginator: MatPaginator;

  @ViewChild(MatSort) sort: MatSort;

  @Input() hideRefObj = false;

  @Input() pageInfo: PageInfo;

  @Input() isLoading: boolean;

  @Input() queryParams: TransactionQueryParams;

  @Input() set transactions(transactions: BankTransactionEdge[]) {
    this.initTable(transactions || []);
    this.reSelectTable(transactions);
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

  @Output() pageChange = new EventEmitter<PageChangeEmit>();

  @Output() sortChange = new EventEmitter<Sort>();

  @Output() filterChange = new EventEmitter<Sort>();

  @Output() selectTransactions = new EventEmitter<BankTransaction[]>();

  @Output() assign = new EventEmitter<BankTransaction>();

  @Output() viewMatching = new EventEmitter<BankTransaction>();

  @Output() viewJournalEntry = new EventEmitter<BankTransaction>();

  @Output() filterEvent = new EventEmitter<TransactionQueryParams>();

  isOpen: boolean;

  ngOnInit() {
    if (this.hideRefObj) {
      this.displayedColumns.splice(6, 1);
    }
  }

  initTable(transactions: BankTransactionEdge[]): void {
    this.dataSource = new MatTableDataSource<BankTransactionEdge>(transactions);
    this.emitTransactions();
  }

  toggle(transaction: BankTransactionEdge): void {
    if (!this.disableCheckbox(transaction)) {
      if (!this.selection.hasValue() && !this._refIdFromInfoUnits) {
        this.selectedRefObjectId = transaction.node.refObjectId$;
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

  checkTransaction(transaction: BankTransactionEdge): boolean {
    if (!this._isSelection) {
      return null;
    }
    if (this.selection.hasValue()) {
      return this.selectedRefObjectId ? transaction.node.refObjectId$ !== this.selectedRefObjectId : false;
    }
    if (this._refIdFromInfoUnits && !this.selection.hasValue()) {
      return transaction.node.refObjectId$ !== this._refIdFromInfoUnits;
    }
    return false;
  }

  emitTransactions(): void {
    const selectedTransactions = this.selection.selected;
    this.selectTransactions.emit(selectedTransactions.map((item) => item.node));
  }

  /** The label for the checkbox on the passed row */
  checkboxLabel(row: BankTransactionEdge, index: number): string {
    return `${this.selection.isSelected(row) ? 'deselect' : 'select'} row ${index + 1}`;
  }

  private setAdditionalTableColumns(isViewMode: boolean): void {
    if (isViewMode) {
      this._isViewMode = true;
      this.displayedColumns = [...this.displayedColumns, 'viewMatchingColumn', 'viewJournalEntryColumn'];
    }
  }

  public reSelectTable(transactions: BankTransactionEdge[]) {
    const itemsToAdd = transactions?.filter((item) => {
      const foundItem = this.selection?.selected?.find(
        (selectedItem) => selectedItem.node.id === item.node.id,
      );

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
      return Number(this.selection.selected[0].node.amount) < 0
        ? Number(row.node.amount) > 0
        : Number(row.node.amount) < 0;
    }
    return false;
  }
}

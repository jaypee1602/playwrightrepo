import { Component, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Subject } from 'rxjs';
import { FilterNames, FilterSelectNames } from '@app/shared/constants';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { BankAccount } from '@app/shared/models';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-payments-grid',
  templateUrl: './payments-grid.component.html',
  styleUrls: ['./payments-grid.component.scss'],
})
export class PaymentsGridComponent implements OnInit {
  dataSource;

  tableForm: FormGroup;

  displayedColumns = [
    'aliasName',
    'accountNumber',
    'subNumber',
    'overdraft',
    'customOverdraftLimit',
    'balance',
    'refObjectId',
  ];

  selection = new SelectionModel<BankAccount>(false, []);

  _isSelection = false;

  _isEditable = false;

  filterSelectNames = FilterSelectNames;

  filterNames = FilterNames;

  openChanges: Subject<string> = new Subject();

  filterValues = {
    [FilterNames.refObjectId]: [],
  };

  @Input() set payments(payments: BankAccount[]) {
    if (payments && payments.length) {
      const newPayments = payments.map((a) => ({ ...a }));
      this.initTable(newPayments);
    }
  }

  @Input() set filter(filter: { value: [{ id: number }]; name: string }) {
    if (filter) {
      this.handleFilter(filter.value, filter.name);
    } else if (this.dataSource) {
      this.dataSource.filter = '';
    }
  }

  @Input() set clearSelection(clearSelection: Subject<void>) {
    if (clearSelection) {
      clearSelection.pipe(untilDestroyed(this)).subscribe(() => this.selection.clear());
    }
  }

  @Input() set isSelection(isSelection: boolean) {
    if (isSelection) {
      this._isSelection = true;
      this.displayedColumns.unshift('select');
    }
  }

  @Input() set isType(isType: boolean) {
    if (isType) {
      this.displayedColumns.splice(2, 0, 'type');
    }
  }

  @Input() set isEditable(isEditable: boolean) {
    if (isEditable) {
      this._isEditable = true;
      this.displayedColumns.unshift('name');
      this.displayedColumns.splice(this.displayedColumns.indexOf('aliasName'), 1);
      this.displayedColumns.push('editAliasName');
    }
  }

  @Input() noTableFilter: boolean;

  @Output() selectPayment = new EventEmitter();

  @Output() paymentChange = new EventEmitter();

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  constructor(private fb: FormBuilder) {
    this.tableForm = this.fb.group({
      payments: this.fb.array([]),
    });
  }

  ngOnInit(): void {
    this.tableForm.valueChanges.pipe(untilDestroyed(this)).subscribe((values) => {
      this.paymentChange.emit(values.payments);
    });
  }

  initTable(data: BankAccount[]): void {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.filterPredicate = (payments, filter) =>
      !!filter.refObjectId &&
      (!filter.refObjectId.length || filter.refObjectId.includes(payments.refObjectId));
    this.dataSource.sort = this.sort;
    this.dataSource.filter = this.filterValues;
    this.setPaymentsToForm(data);
  }

  /**
   * Gets payments as form array
   */
  get paymentsFormArray(): FormArray {
    return this.tableForm.get('payments') as FormArray;
  }

  /**
   * Sets payment accounts to the form
   * @param payments - list of payment accounts
   * @private
   */
  private setPaymentsToForm(payments: BankAccount[]) {
    payments.forEach((bankAccount) => {
      this.paymentsFormArray.push(this.setAccountsFormArray(bankAccount));
    });
  }

  /**
   * Sets payment account to the form array
   * @param account - payment account
   * @private
   */
  private setAccountsFormArray(account: BankAccount) {
    return this.fb.group({
      aliasName: [account.aliasName],
      refObjectId: [account.refObjectId],
      customOverdraftLimit: [account.customOverdraftLimit],
      id: [account.id],
    });
  }

  handleFilter(filterValue: [{ id: number }], filterName: string): void {
    this.filterValues[filterName] = filterValue.map((item) => item.id);
    this.dataSource.filter = this.filterValues;
    if (filterValue && !filterValue.length) {
      const isLength = Object.values(this.filterValues).some((item) => item && !!item.length);
      if (!isLength) {
        this.dataSource.filter = '';
      }
    }
  }

  openSelect(name: FilterSelectNames): void {
    this.openChanges.next(name);
  }

  toggle(row: BankAccount): void {
    this.selection.toggle(row);
    this.selectPayment.emit(this.selection.selected);
  }
}

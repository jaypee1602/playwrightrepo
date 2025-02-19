import { Component, input, Input, OnChanges, ViewChild } from '@angular/core';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { SelectionModel } from '@angular/cdk/collections';
import { Observable, Subject } from 'rxjs';
import { FilterNames, FilterSelectNames } from '@app/shared/constants';
import { FormArray, FormBuilder, FormGroup } from '@angular/forms';
import { BankAccount, NodeTypeIds, RefObject, State } from '@app/shared/models';
import { UntilDestroy } from '@ngneat/until-destroy';
import { getIsLoadingRefreshAllConnections } from '@app/store/banks';
import { Store } from '@ngrx/store';
import { BankFacadeService } from '@app/shared/services/facade';
import { BankAccountsType, BankConnectionType } from '@app/shared/grapql/graphql-types';

@UntilDestroy()
@Component({
  selector: 'do-payments-grid',
  templateUrl: './payments-grid.component.html',
  styleUrls: ['./payments-grid.component.scss'],
})
export class PaymentsGridComponent implements OnChanges {
  dataSource;

  tableForm: FormGroup;

  displayedColumns = [
    'name',
    'accountNumber',
    'type',
    'updatedAt',
    'balance',
    'refObjectId',
    'editAliasName',
  ];

  selection = new SelectionModel<BankAccount>(false, []);

  _isSelection = false;

  _isEditable = false;

  isUnitChanged: boolean;

  filterSelectNames = FilterSelectNames;

  filterNames = FilterNames;

  openChanges: Subject<string> = new Subject();

  filterValues = {
    [FilterNames.refObjectId]: [],
  };

  @Input() noTableFilter: boolean;

  @Input() isUserAdmin$: Observable<boolean>;

  @ViewChild(MatSort, { static: true }) sort: MatSort;

  public isRefreshAllConnectionsLoading$ = this.store.select(getIsLoadingRefreshAllConnections);

  selectedBankId = input<number>();

  selectedBankConnection = input<BankConnectionType>();

  bankConnections = input<BankConnectionType[]>([]);

  refObjects = input<RefObject[]>([]);

  constructor(
    private fb: FormBuilder,
    private store: Store<State>,
    private bankFacadeService: BankFacadeService,
  ) {
    this.initForm();
  }

  ngOnChanges(): void {
    this.initTable(this.formatedData());
  }

  resetForm(): void {
    this.isUnitChanged = false;
    this.initForm();
    this.setPaymentsToForm(this.formatedData());
  }

  initForm() {
    this.tableForm = this.fb.group({
      payments: this.fb.array([]),
    });
  }

  /**
   * set Bank object for each bankAccount
   */
  formatedData() {
    return this.bankConnections()
      .filter((bankConnection) => +bankConnection.id === this.selectedBankId())
      .flatMap((bankConnection) => bankConnection.bankAccounts)
      .map((bankAccount) => {
        const account = {
          ...bankAccount,
          bank: this.bankConnections().find((bankConnection) => +bankConnection.id === this.selectedBankId())
            .bank,
        };
        return account;
      });
  }

  initTable(data: BankAccountsType[]): void {
    this.dataSource = new MatTableDataSource(data);
    this.dataSource.filterPredicate = (payments, filter) => {
      return (
        !!filter.refObjectId && (!filter.refObjectId.length || filter.refObjectId.includes(+payments.unitId))
      );
    };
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
  private setPaymentsToForm(payments: BankAccountsType[]) {
    this.paymentsFormArray.clear();
    this.paymentsFormArray.reset();
    payments.forEach((bankAccount) => {
      this.paymentsFormArray.push(this.setAccountsFormArray(bankAccount));
    });
  }

  /**
   * Sets payment account to the form array
   * @param account - payment account
   * @private
   */
  private setAccountsFormArray(account: BankAccountsType) {
    return this.fb.group({
      aliasName: [account.aliasName],
      refObjectId: [+account.unitId ? Number(account.unitId) : null],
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
  }

  public refreshBankConnection(): void {
    this.bankFacadeService.refreshBankConnection(this.selectedBankId());
  }

  getRefObjectName(unitId: string) {
    const refObject = this.refObjects().find((ref) => ref.id === Number(unitId));
    if (refObject.nodeType === NodeTypeIds.RefPerson) {
      return `${refObject.firstName} ${refObject.lastName}`;
    }
    return refObject?.name;
  }
}

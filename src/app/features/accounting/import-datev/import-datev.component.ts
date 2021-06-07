import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { EntityActions, getCostCentersByRefObjectId } from '@app/core/entities';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { BehaviorSubject } from 'rxjs';
import { AccountService } from '@app/core/services';
import { takeWhile } from 'rxjs/operators';
import {
  Account,
  AccountMappings,
  CostCenter,
  CostCenterMappings,
  ImportData,
  ImportMapping,
} from '@app/core/models';
import isEqual from 'lodash/isEqual';
import { CostCenterDialogComponent } from './cost-center-dialog/cost-center-dialog.component';
import { MappingNameDialogComponent } from './mapping-name-dialog/mapping-name-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-import-datev',
  templateUrl: './import-datev.component.html',
  styleUrls: ['./import-datev.component.scss'],
})
export class ImportDatevComponent implements OnInit {
  selectedRefObjectId: number;

  selectedMapping: ImportMapping;

  files: File[];

  accountsDisplayedColumns: string[] = [
    'externalAccountNumber',
    'externalAccountDescription',
    'bookingAccountId',
    'internalAccountDescription',
  ];

  costCentersDisplayedColumns: string[] = [
    'externalCostCenterName',
    'externalCostCenterDescription',
    'costCenterId',
  ];

  costCenters: CostCenter[];

  accountsDataSource: any;

  costCentersDataSource: any;

  tablesForm: FormGroup;

  accounts: Account[];

  allAccounts: Account[];

  importData: ImportData;

  initFormWithMapping$ = new BehaviorSubject<any>({});

  constructor(
    private dialog: MatDialog,
    private store: Store<State>,
    private fb: FormBuilder,
    private accountService: AccountService,
  ) {
    this.tablesForm = this.fb.group({
      accounts: this.fb.array([]),
      costCenters: this.fb.array([]),
    });
  }

  ngOnInit() {
    this.process(); // remove this later
    this.tablesForm.valueChanges.subscribe((values) => {
      console.log('valueChanges', values);
    });
  }

  get accountsFormArray() {
    return this.tablesForm.get('accounts') as FormArray;
  }

  get costCentersFormArray() {
    return this.tablesForm.get('costCenters') as FormArray;
  }

  process() {
    this.importData = {
      s3FileId: 1,
      externalAccountNumbers: [1, 220, 3, 6413, 500],
      externalCostCenterNames: [
        'Cost Center 1',
        'Cost Center 2',
        'Cost Center 3',
        'Cost Center 4',
        'Cost Center 5',
      ],
    };
    this.setImportedAccountsAndCosts(this.importData);
    if (this.selectedMapping) {
      this.setMapping(this.selectedMapping);
    }
  }

  setMapping(mapping: ImportMapping) {
    const { accountMappings = [], costCenterMappings = [] } = mapping;

    this.accountsDataSource.data.forEach(({ externalAccountNumber }, i) => {
      const account = accountMappings.find((item) => item.externalAccountNumber === externalAccountNumber);
      if (account) {
        const { bookingAccountId, externalAccountDescription } = account;
        this.accountsFormArray.at(i).patchValue({ bookingAccountId, externalAccountDescription });
      }
    });

    this.costCentersDataSource.data.forEach(({ externalCostCenterName }, i) => {
      const costCenter = costCenterMappings.find(
        (item) => item.externalCostCenterName === externalCostCenterName,
      );
      if (costCenter) {
        const { costCenterId, externalCostCenterDescription } = costCenter;
        this.costCentersFormArray.at(i).patchValue({ costCenterId, externalCostCenterDescription });
      }
    });
    this.initFormWithMapping$.next(this.tablesForm.getRawValue());
  }

  setImportedAccountsAndCosts(importData: ImportData) {
    const { externalAccountNumbers = [], externalCostCenterNames = [] } = importData;
    const accountsMapping: Partial<AccountMappings>[] = this.mapAccountNumbers(externalAccountNumbers);
    const costCentersMapping: Partial<CostCenterMappings>[] = this.mapCostCenters(externalCostCenterNames);

    this.accountsDataSource = new MatTableDataSource(accountsMapping);
    this.costCentersDataSource = new MatTableDataSource(costCentersMapping);

    accountsMapping.forEach((accountMapping) => {
      this.accountsFormArray.push(this.setAccountsFormArray(accountMapping));
    });
    costCentersMapping.forEach((costCenterMapping) => {
      this.costCentersFormArray.push(this.setCostCentersFormArray(costCenterMapping));
    });
  }

  mapAccountNumbers(externalAccountNumbers: number[]) {
    return externalAccountNumbers.map((accountNumber: number) => ({
      externalAccountNumber: accountNumber,
      externalAccountDescription: null,
      bookingAccountId: null,
    }));
  }

  mapCostCenters(externalCostCenterNames: string[]) {
    return externalCostCenterNames.map((costCenterName: string) => ({
      externalCostCenterName: costCenterName,
      externalCostCenterDescription: null,
      costCenterId: null,
    }));
  }

  private setAccountsFormArray(account: Partial<AccountMappings>) {
    return this.fb.group({
      externalAccountNumber: [account.externalAccountNumber],
      externalAccountDescription: [account.externalAccountDescription],
      bookingAccountId: [account.bookingAccountId, Validators.required],
    });
  }

  private setCostCentersFormArray(costCenter: Partial<CostCenterMappings>) {
    return this.fb.group({
      externalCostCenterName: [costCenter.externalCostCenterName],
      externalCostCenterDescription: [costCenter.externalCostCenterDescription],
      costCenterId: [costCenter.costCenterId, Validators.required],
    });
  }

  onSelectRefObject(refObjectId: number) {
    this.selectedRefObjectId = refObjectId;
    this.accountService
      .getBookingAccounts(refObjectId)
      .pipe(
        takeWhile(() => refObjectId === this.selectedRefObjectId),
        untilDestroyed(this),
      )
      .subscribe(async (accounts) => {
        this.accounts = [...accounts];
        const taxAccounts = await this.accountService.getTaxAccounts();
        this.allAccounts = [...this.accounts, ...taxAccounts];
      });

    this.getCostCenters(this.selectedRefObjectId);
  }

  onSelectMapping(mapping: ImportMapping) {
    this.tablesForm.reset();
    this.selectedMapping = mapping;
    if (this.selectedMapping) {
      this.setMapping(this.selectedMapping);
    }
  }

  onChangeFiles(files: File[]) {
    this.files = files;
  }

  create() {
    const isFormsEqual = isEqual(this.initFormWithMapping$.getValue(), this.tablesForm.getRawValue());
    if (isFormsEqual) {
      // here we need to create an import container with id of the existing selectedMapping
    } else {
      this.showMappingNameDialogAndSave();
    }
  }

  showMappingNameDialogAndSave() {
    const dialogRef = this.dialog.open(MappingNameDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.addMappingName.pipe(untilDestroyed(this)).subscribe((name: string) => {
      // here we need to create mapping and then with new created mapping id create an import container
    });
  }

  createCostCenter() {
    const dialogRef = this.dialog.open(CostCenterDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.selectedRefObjectId,
    });

    dialogRef.componentInstance.createCostCenter
      .pipe(untilDestroyed(this))
      .subscribe((costCenter: CostCenter) => {
        const refObjectId = this.selectedRefObjectId;
        this.store.dispatch(EntityActions.CostCentersActions.UpsertCostCenter({ refObjectId, costCenter }));
      });
  }

  autoPopulate() {
    this.accountsDataSource.data.forEach(({ externalAccountNumber }, i) => {
      const bookingAccountId = this.accountsFormArray.at(i).get('bookingAccountId').value;
      if (!bookingAccountId) {
        const id = this.allAccounts.find((account) => account.accountNumber === externalAccountNumber)?.id;
        if (id) {
          this.accountsFormArray.at(i).get('bookingAccountId').patchValue(id);
        }
      }
    });
  }

  getCostCenters(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
    this.store
      .select(getCostCentersByRefObjectId, refObjectId)
      .pipe(untilDestroyed(this))
      .subscribe((costCenters) => {
        this.costCenters = [...costCenters];
      });
  }

  onSelectCostCenter(costCenter) {}
}

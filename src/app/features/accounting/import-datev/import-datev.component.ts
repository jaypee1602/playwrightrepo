import { Component } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDialog } from '@angular/material/dialog';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import {
  EntityActions,
  getCostCentersByRefObjectId,
  getImportData,
  getImportDataIsLoading,
  getImportMappingsByRefObjectId,
  getImportContainersByRefObjectId,
  getImportMappingsIsLoading,
  getImportContainersIsLoading,
} from '@app/core/entities';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { Observable } from 'rxjs';
import { AccountService } from '@app/core/services';
import { distinctUntilChanged, takeWhile } from 'rxjs/operators';
import {
  Account,
  AccountMappings,
  CostCenter,
  CostCenterMappings,
  ImportContainer,
  ImportData,
  ImportMapping,
} from '@app/core/models';
import isEqual from 'lodash/isEqual';
import { ConfirmDialogService } from '@app/shared/services/confirm-dialog/confirm-dialog.service';
import { CostCenterDialogComponent } from './cost-center-dialog/cost-center-dialog.component';
import { MappingNameDialogComponent } from './mapping-name-dialog/mapping-name-dialog.component';

@UntilDestroy()
@Component({
  selector: 'do-import-datev',
  templateUrl: './import-datev.component.html',
  styleUrls: ['./import-datev.component.scss'],
})
export class ImportDatevComponent {
  selectedRefObjectId: number;

  selectedMapping: ImportMapping;

  files: File[];

  costCenters$: Observable<CostCenter[]>;

  importMappings$: Observable<ImportMapping[]>;

  importContainers$: Observable<ImportContainer[]>;

  importDataIsLoading$: Observable<boolean>;

  importMappingsIsLoading$: Observable<boolean>;

  importContainersIsLoading$: Observable<boolean>;

  tablesForm: FormGroup;

  accountsDataSource: MatTableDataSource<Partial<AccountMappings>>;

  costCentersDataSource: MatTableDataSource<Partial<CostCenterMappings>>;

  allAccounts: Account[];

  importData: ImportData;

  initFormWithMapping$ = {};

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

  constructor(
    private dialog: MatDialog,
    private store: Store<State>,
    private fb: FormBuilder,
    private accountService: AccountService,
    public confirmDialogService: ConfirmDialogService,
  ) {
    this.tablesForm = this.fb.group({
      accounts: this.fb.array([]),
      costCenters: this.fb.array([]),
    });
    this.importDataIsLoading$ = this.store.select(getImportDataIsLoading);
    this.importMappingsIsLoading$ = this.store.select(getImportMappingsIsLoading);
    this.importContainersIsLoading$ = this.store.select(getImportContainersIsLoading);
  }

  get accountsFormArray() {
    return this.tablesForm.get('accounts') as FormArray;
  }

  get costCentersFormArray() {
    return this.tablesForm.get('costCenters') as FormArray;
  }

  process() {
    this.store.dispatch(EntityActions.ImportContainersActions.ImportDataLoad({ file: this.files[0] }));
    this.store.select(getImportData).subscribe((importData) => {
      this.importData = { ...importData };
      this.setImportedAccountsAndCosts(this.importData);
      if (this.selectedMapping) {
        this.setMapping(this.selectedMapping);
      }
    });
  }

  private setImportedAccountsAndCosts(importData: ImportData) {
    const { externalAccountNumbers = [], externalCostCenters = [] } = importData;
    const accountsMapping: Partial<AccountMappings>[] = this.mapAccountNumbers(externalAccountNumbers);
    const costCentersMapping: Partial<CostCenterMappings>[] = this.mapCostCenters(externalCostCenters);

    this.accountsDataSource = new MatTableDataSource(accountsMapping);
    this.costCentersDataSource = new MatTableDataSource(costCentersMapping);

    accountsMapping.forEach((accountMapping) => {
      this.accountsFormArray.push(this.setAccountsFormArray(accountMapping));
    });
    costCentersMapping.forEach((costCenterMapping) => {
      this.costCentersFormArray.push(this.setCostCentersFormArray(costCenterMapping));
    });
  }

  private setMapping(mapping: ImportMapping) {
    const { accountMappings = [], costCenterMappings = [] } = mapping;
    this.setAccountsMapping(accountMappings);
    this.setCostCentersMapping(costCenterMappings);
    this.initFormWithMapping$ = this.tablesForm.getRawValue();
  }

  private setAccountsMapping(accountMappings: AccountMappings[]) {
    this.accountsDataSource.data.forEach(({ externalAccountNumber }, i) => {
      const account = accountMappings.find((item) => item.externalAccountNumber === externalAccountNumber);
      if (account) {
        const { bookingAccountId, externalAccountDescription } = account;
        this.accountsFormArray.at(i).patchValue({
          externalAccountNumber,
          bookingAccountId,
          externalAccountDescription: externalAccountDescription || '',
        });
      }
    });
  }

  private setCostCentersMapping(costCenterMappings: CostCenterMappings[]) {
    this.costCentersDataSource.data.forEach(({ externalCostCenterName }, i) => {
      const costCenter = costCenterMappings.find(
        (item) => item.externalCostCenterName === externalCostCenterName,
      );
      if (costCenter) {
        const { costCenterId, externalCostCenterDescription } = costCenter;
        this.costCentersFormArray.at(i).patchValue({
          externalCostCenterName,
          costCenterId,
          externalCostCenterDescription: externalCostCenterDescription || '',
        });
      }
    });
  }

  mapAccountNumbers(externalAccountNumbers: number[]) {
    return externalAccountNumbers.map((accountNumber: number) => ({
      externalAccountNumber: accountNumber,
      externalAccountDescription: '',
      bookingAccountId: null,
    }));
  }

  mapCostCenters(externalCostCenters: string[]) {
    return externalCostCenters.map((costCenterName: string) => ({
      externalCostCenterName: costCenterName,
      externalCostCenterDescription: '',
      costCenterId: null,
    }));
  }

  private setAccountsFormArray(account: Partial<AccountMappings>) {
    return this.fb.group({
      externalAccountNumber: [account.externalAccountNumber],
      externalAccountDescription: [account.externalAccountDescription || ''],
      bookingAccountId: [account.bookingAccountId, Validators.required],
    });
  }

  private setCostCentersFormArray(costCenter: Partial<CostCenterMappings>) {
    return this.fb.group({
      externalCostCenterName: [costCenter.externalCostCenterName],
      externalCostCenterDescription: [costCenter.externalCostCenterDescription || ''],
      costCenterId: [costCenter.costCenterId, Validators.required],
    });
  }

  onSelectRefObject(refObjectId: number) {
    this.selectedRefObjectId = refObjectId;
    this.tablesForm.reset();
    this.getAllBookingAccounts(this.selectedRefObjectId);
    this.getImportMappingsByRefObjectId(this.selectedRefObjectId);
    this.getImportContainersByRefObjectId(this.selectedRefObjectId);
    this.getCostCentersByRefObjectId(this.selectedRefObjectId);
  }

  private getAllBookingAccounts(refObjectId: number) {
    this.accountService
      .getBookingAccounts(refObjectId)
      .pipe(
        takeWhile(() => refObjectId === this.selectedRefObjectId),
        untilDestroyed(this),
        distinctUntilChanged((a, b) => isEqual(a, b)),
      )
      .subscribe(async (accounts) => {
        const taxAccounts = await this.accountService.getTaxAccounts();
        this.allAccounts = [...accounts, ...taxAccounts];
      });
  }

  private getCostCentersByRefObjectId(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
    this.costCenters$ = this.store.select(getCostCentersByRefObjectId, refObjectId);
  }

  private getImportMappingsByRefObjectId(refObjectId) {
    this.store.dispatch(EntityActions.ImportMappingsActions.ImportMappingsLoad({ refObjectId }));
    this.importMappings$ = this.store.select(getImportMappingsByRefObjectId, refObjectId);
  }

  private getImportContainersByRefObjectId(refObjectId) {
    this.store.dispatch(EntityActions.ImportContainersActions.ImportContainersLoad({ refObjectId }));
    this.importContainers$ = this.store.select(getImportContainersByRefObjectId, refObjectId);
  }

  onSelectMapping(mapping: ImportMapping) {
    this.tablesForm.reset();
    this.selectedMapping = mapping;
    if (this.selectedMapping && this.importData) {
      this.setMapping(this.selectedMapping);
    }
  }

  onChangeFiles(files: File[]) {
    this.files = files;
  }

  create() {
    const isFormsEqual = isEqual(this.initFormWithMapping$, this.tablesForm.getRawValue());
    if (isFormsEqual) {
      this.store.dispatch(
        EntityActions.ImportContainersActions.CreateImportContainer({
          refObjectId: this.selectedRefObjectId,
          importMappingId: this.selectedMapping.id,
          s3FileId: this.importData.s3FileId,
        }),
      );
    } else {
      this.showMappingNameDialogAndSave();
    }
  }

  private showMappingNameDialogAndSave() {
    const dialogRef = this.dialog.open(MappingNameDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
    });

    dialogRef.componentInstance.addMappingName.pipe(untilDestroyed(this)).subscribe((name: string) => {
      // create mapping and then with new created mapping id create an import container
      const refObjectId = this.selectedRefObjectId;
      const { s3FileId } = this.importData;
      const importMapping = {
        refObjectId,
        name,
        accountMappings: this.accountsFormArray.value,
        costCenterMappings: this.costCentersFormArray.value,
      };
      this.store.dispatch(
        EntityActions.ImportMappingsActions.CreateImportMappingAndContainer({
          refObjectId,
          importMapping,
          s3FileId,
        }),
      );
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

  onDeleteMapping(id: number) {
    this.confirmDialogService
      .open('views.dialogues.deleteImportMapping')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.ImportMappingsActions.DeleteImportMapping({
              id,
              refObjectId: this.selectedRefObjectId,
            }),
          );
        }
      });
  }

  onDeleteContainer(id: number) {
    this.confirmDialogService
      .open('views.dialogues.deleteImportContainer')
      .pipe(untilDestroyed(this))
      .subscribe((result) => {
        if (result) {
          this.store.dispatch(
            EntityActions.ImportContainersActions.DeleteImportContainer({
              id,
              refObjectId: this.selectedRefObjectId,
            }),
          );
        }
      });
  }
}

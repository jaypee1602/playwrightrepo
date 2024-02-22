import { Component } from '@angular/core';
import { FormArray, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import {
  Account,
  AccountMapping,
  CostCenter,
  CostCenterMapping,
  ImportContainer,
  ImportData,
  ImportMapping,
  State,
} from '@app/shared/models';
import { GeneralApiService } from '@app/shared/services/api';
import { AccountService, ConfirmDialogService, UtilsService } from '@app/shared/services/local';
import { EntityActions } from '@app/store/entities';
import { getCostCenters1byRefObjectId, getCostCenters2byRefObjectId } from '@app/store/entities/costCenters';
import {
  getImportContainerIsCreating,
  getImportContainersByRefObjectId,
  getImportContainersIsLoading,
  getImportData,
  getImportDataIsLoading,
} from '@app/store/entities/importContainers';
import {
  getImportMappingsByRefObjectId,
  getImportMappingsIsLoading,
} from '@app/store/entities/importMappings';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Store } from '@ngrx/store';
import isEqual from 'lodash/isEqual';
import { Observable } from 'rxjs';
import { distinctUntilChanged, first, takeWhile } from 'rxjs/operators';
import { CostCenterDialogComponent } from './cost-center-dialog/cost-center-dialog.component';
import { FileImportDialogComponent } from './file-import-dialog/file-import-dialog.component';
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

  costCenters1$: Observable<CostCenter[]>;

  costCenters2$: Observable<CostCenter[]>;

  importMappings$: Observable<ImportMapping[]>;

  importContainers$: Observable<ImportContainer[]>;

  importDataIsLoading$: Observable<boolean>;

  importMappingsIsLoading$: Observable<boolean>;

  importContainersIsLoading$: Observable<boolean>;

  importDataIsCreating$: Observable<boolean>;

  tablesForm: FormGroup;

  accountsDataSource: MatTableDataSource<Partial<AccountMapping>>;

  costCenters1DataSource: MatTableDataSource<Partial<CostCenterMapping>>;

  costCenters2DataSource: MatTableDataSource<Partial<CostCenterMapping>>;

  allAccounts: Account[];

  importData: ImportData;

  initFormWithMapping$ = {};

  accountsDisplayedColumns: string[] = [
    'externalAccountNumber',
    'externalAccountDescription',
    'bookingAccountId',
    'internalAccountDescription',
  ];

  costCenters1DisplayedColumns: string[] = [
    'externalCostCenterName',
    'externalCostCenterDescription',
    'costCenterId',
  ];

  costCenters2DisplayedColumns: string[] = [
    'externalCostCenterName',
    'externalCostCenterDescription',
    'costCenterId',
  ];

  private fileImportDialogComponentRef: MatDialogRef<FileImportDialogComponent>;

  private serviceDates: { serviceDateStart: string; serviceDateEnd: string };

  private containerName: string;

  constructor(
    private dialog: MatDialog,
    private store: Store<State>,
    private fb: FormBuilder,
    private apiService: GeneralApiService,
    private accountService: AccountService,
    public confirmDialogService: ConfirmDialogService,
    private utilsService: UtilsService,
  ) {
    this.tablesForm = this.getBlankTableForms();
    this.importDataIsLoading$ = this.store.select(getImportDataIsLoading);
    this.importMappingsIsLoading$ = this.store.select(getImportMappingsIsLoading);
    this.importContainersIsLoading$ = this.store.select(getImportContainersIsLoading);
    this.importDataIsCreating$ = this.store.select(getImportContainerIsCreating);

    this.watchImportData();
  }

  get accountsFormArray(): FormArray {
    return this.tablesForm.get('accounts') as FormArray;
  }

  get costCenters1FormArray(): FormArray {
    return this.tablesForm.get('costCenters1') as FormArray;
  }

  get costCenters2FormArray(): FormArray {
    return this.tablesForm.get('costCenters2') as FormArray;
  }

  getBlankTableForms(): FormGroup {
    return this.fb.group({
      accounts: this.fb.array([]),
      costCenters1: this.fb.array([]),
      costCenters2: this.fb.array([]),
    });
  }

  private setImportedAccountsAndCosts(importData: ImportData) {
    this.tablesForm = this.getBlankTableForms();

    const { externalAccountNumbers = [], externalCostCenters1 = [], externalCostCenters2 = [] } = importData;
    const accountsMapping: Partial<AccountMapping>[] = this.mapAccountNumbers(externalAccountNumbers);
    const costCenters1Mapping: Partial<CostCenterMapping>[] = this.mapCostCenters(externalCostCenters1);
    const costCenters2Mapping: Partial<CostCenterMapping>[] = this.mapCostCenters(externalCostCenters2);

    this.accountsDataSource = new MatTableDataSource(accountsMapping);
    this.costCenters1DataSource = new MatTableDataSource(costCenters1Mapping);
    this.costCenters2DataSource = new MatTableDataSource(costCenters2Mapping);

    accountsMapping.forEach((accountMapping) => {
      this.accountsFormArray.push(this.setAccountsFormArray(accountMapping));
    });
    costCenters1Mapping.forEach((costCenterMapping) => {
      this.costCenters1FormArray.push(this.setCostCentersFormArray(costCenterMapping, true));
    });
    costCenters2Mapping.forEach((costCenterMapping) => {
      this.costCenters2FormArray.push(this.setCostCentersFormArray(costCenterMapping, false));
    });
  }

  private setMapping(mapping: ImportMapping) {
    const { accountMappings = [], costCenterMappings = [] } = mapping;
    this.setAccountsMapping(accountMappings);
    this.setCostCentersMapping(this.costCenters1DataSource, this.costCenters1FormArray, costCenterMappings);
    this.setCostCentersMapping(this.costCenters2DataSource, this.costCenters2FormArray, costCenterMappings);
    this.initFormWithMapping$ = this.tablesForm.getRawValue();
  }

  private setAccountsMapping(accountMappings: AccountMapping[]) {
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

  private setCostCentersMapping(
    costCentersDataSource,
    costCentersFormArray,
    costCenterMappings: CostCenterMapping[],
  ) {
    costCentersDataSource.data.forEach(({ externalCostCenterName }, i) => {
      const costCenterMapping = costCenterMappings.find(
        (item) => item.externalCostCenterName === externalCostCenterName,
      );
      if (costCenterMapping) {
        const { costCenterId, externalCostCenterDescription } = costCenterMapping;
        costCentersFormArray.at(i).patchValue({
          externalCostCenterName,
          costCenterId,
          externalCostCenterDescription: externalCostCenterDescription || '',
        });
      }
    });
  }

  mapAccountNumbers(externalAccountNumbers: number[]): Partial<AccountMapping[]> {
    return externalAccountNumbers.map((accountNumber: number) => ({
      externalAccountNumber: accountNumber,
      externalAccountDescription: '',
      bookingAccountId: null,
    }));
  }

  mapCostCenters(externalCostCenters: string[]): Partial<CostCenterMapping[]> {
    return externalCostCenters.map((costCenterName: string) => ({
      externalCostCenterName: costCenterName,
      externalCostCenterDescription: '',
      costCenterId: null,
      isCostCenter1: null,
    }));
  }

  private setAccountsFormArray(accountMapping: Partial<AccountMapping>) {
    return this.fb.group({
      externalAccountNumber: [accountMapping.externalAccountNumber],
      externalAccountDescription: [accountMapping.externalAccountDescription || ''],
      bookingAccountId: [accountMapping.bookingAccountId, Validators.required],
    });
  }

  private setCostCentersFormArray(costCenterMapping: Partial<CostCenterMapping>, isCostCenter1: boolean) {
    return this.fb.group({
      externalCostCenterName: [costCenterMapping.externalCostCenterName],
      externalCostCenterDescription: [costCenterMapping.externalCostCenterDescription || ''],
      costCenterId: [costCenterMapping.costCenterId, Validators.required],
      isCostCenter1,
    });
  }

  onSelectRefObject(refObjectId: number): void {
    this.selectedRefObjectId = refObjectId;
    this.selectedMapping = null;
    this.resetFields();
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
      .subscribe((accounts) => {
        this.accountService.getTaxAccounts().then((taxAccounts) => {
          this.allAccounts = [...accounts, ...taxAccounts];
        });
      });
  }

  private getCostCentersByRefObjectId(refObjectId) {
    this.store.dispatch(EntityActions.CostCentersActions.CostCentersLoad({ refObjectId }));
    this.costCenters1$ = this.store.select(getCostCenters1byRefObjectId(refObjectId));
    this.costCenters2$ = this.store.select(getCostCenters2byRefObjectId(refObjectId));
  }

  private getImportMappingsByRefObjectId(refObjectId) {
    this.store.dispatch(EntityActions.ImportMappingsActions.ImportMappingsLoad({ refObjectId }));
    this.importMappings$ = this.store.select(getImportMappingsByRefObjectId(refObjectId));
  }

  private getImportContainersByRefObjectId(refObjectId) {
    this.store.dispatch(EntityActions.ImportContainersActions.ImportContainersLoad({ refObjectId }));
    this.importContainers$ = this.store.select(getImportContainersByRefObjectId(refObjectId));
  }

  onSelectMapping(mapping: ImportMapping): void {
    this.resetFields();
    this.selectedMapping = mapping;
    if (this.selectedMapping && this.importData) {
      this.setMapping(this.selectedMapping);
    }
  }

  onChangeFiles(files: File[]): void {
    this.files = files;
  }

  resetFields(): void {
    this.accountsFormArray.controls.forEach((group) => group.get('bookingAccountId').reset());
    this.costCenters1FormArray.controls.forEach((group) => group.get('costCenterId').reset());
    this.costCenters2FormArray.controls.forEach((group) => group.get('costCenterId').reset());
  }

  create(): void {
    const isFormsEqual = isEqual(this.initFormWithMapping$, this.tablesForm.getRawValue());
    if (isFormsEqual) {
      this.store.dispatch(
        EntityActions.ImportContainersActions.CreateImportContainer({
          refObjectId: this.selectedRefObjectId,
          importMappingId: this.selectedMapping.id,
          s3FileId: this.importData.s3FileId,
          name: this.containerName,
          ...this.serviceDates,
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
        costCenterMappings: [...this.costCenters1FormArray.value, ...this.costCenters2FormArray.value],
      };
      this.store.dispatch(
        EntityActions.ImportMappingsActions.CreateImportMappingAndContainer({
          refObjectId,
          importMapping,
          s3FileId,
          name: this.containerName,
          ...this.serviceDates,
        }),
      );
    });
  }

  private setServiceDates(): void {
    this.fileImportDialogComponentRef.componentInstance.mapperInfo
      .pipe(untilDestroyed(this))
      .subscribe((mapperInfo: { serviceDateStart: string; serviceDateEnd: string; name: string }) => {
        this.serviceDates = {
          serviceDateStart: this.utilsService.ensureDateIsInString(mapperInfo.serviceDateStart),
          serviceDateEnd: this.utilsService.ensureDateIsInString(mapperInfo.serviceDateEnd),
        };
        this.containerName = mapperInfo.name;
      });
  }

  public openFileImportDialog(): void {
    this.fileImportDialogComponentRef = this.dialog.open(FileImportDialogComponent, {
      width: '580px',
      data: {
        refObjectId: this.selectedRefObjectId,
      },
    });
    this.setServiceDates();
  }

  public closeFileImportDialog(): void {
    this.fileImportDialogComponentRef?.close();
  }

  private watchImportData(): void {
    this.store
      .select(getImportData)
      .pipe(untilDestroyed(this))
      .subscribe((importData) => {
        if (importData) {
          this.closeFileImportDialog();
          this.importData = { ...importData };
          this.setImportedAccountsAndCosts(this.importData);
          if (this.selectedMapping) {
            this.setMapping(this.selectedMapping);
          }
        }
      });
  }

  createCostCenter(): void {
    const dialogRef = this.dialog.open(CostCenterDialogComponent, {
      width: '450px',
      panelClass: 'dialog-centered',
      data: this.selectedRefObjectId,
    });

    this.apiService.closeCostCenterPopUp.pipe(first()).subscribe(() => {
      dialogRef.close();
    });

    dialogRef.componentInstance.createCostCenter
      .pipe(untilDestroyed(this))
      .subscribe((costCenter: CostCenter) => {
        const refObjectId = this.selectedRefObjectId;
        this.store.dispatch(EntityActions.CostCentersActions.UpsertCostCenter({ refObjectId, costCenter }));
      });
  }

  autoPopulate(): void {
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

  onDeleteMapping(id: number): void {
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

  onDownloadContainer(id: number): void {
    this.store.dispatch(
      EntityActions.ImportContainersActions.GetImportContainerCsv({
        refObjectId: this.selectedRefObjectId,
        id,
      }),
    );
  }

  onDeleteContainer(id: number): void {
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

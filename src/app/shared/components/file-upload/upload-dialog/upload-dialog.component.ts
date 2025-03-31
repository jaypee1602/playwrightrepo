import { ChangeDetectorRef, Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import {
  BankAccount,
  CashBook,
  Category,
  FinancialAsset,
  RefObject,
  UploadFileData,
  BankAccountType,
  Categories,
} from '@app/shared/models';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { UploadService } from '@app/shared/services/local/upload.service';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { Observable } from 'rxjs';
import { UploadZoneComponent } from '../upload-zone/upload-zone.component';

@UntilDestroy()
@Component({
  selector: 'do-upload-dialog',
  templateUrl: './upload-dialog.component.html',
  styleUrls: ['./upload-dialog.component.scss'],
})
export class UploadDialogComponent implements OnInit {
  @ViewChild(UploadZoneComponent, { static: true }) public uploadZoneComponent: UploadZoneComponent;

  public paid = false;

  public files: File[];

  public filesState = [];

  public selectedCategory: Category;

  public selectedFinancialAsset: FinancialAsset;

  public selectedSubCategoryName: string;

  public uploadStates: Observable<UploadFileData>[];

  public compressImages = (images: File[]) => this.uploadService.compressImages(images);

  public uploadZone = (files: File[]) => this.uploadZoneComponent.onSelectFiles(files);

  public financialAssets$: Observable<FinancialAsset[]>;

  public uploadForm: FormGroup;

  public speedFlowLoader: boolean;

  get selectedRefObjectId() {
    return this.uploadForm.get('refObjectId').value;
  }

  public bankAccountType = BankAccountType;

  constructor(
    private uploadService: UploadService,
    private financialAssetsApiService: FinancialAssetsApiService,
    public dialogRef: MatDialogRef<UploadDialogComponent>,
    private formBuilder: FormBuilder,
    private cdr: ChangeDetectorRef,
  ) {
    this.uploadForm = this.formBuilder.group({
      paymentAccount: null,
      refObjectId: null,
    });
  }

  public ngOnInit(): void {
    this.closeDialogListener();
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.uploadForm?.get('paymentAccount').reset();

    if (!refObject) {
      this.clearFinancialAsset();
    } else {
      this.financialAssets$ = this.financialAssetsApiService.fetchFinancialAssets(this.selectedRefObjectId);
    }
    this.cdr.detectChanges();
  }

  public onSelectPaymentAccount(account: BankAccount | CashBook): void {
    if (account?.refObjectId) {
      this.uploadForm.get('refObjectId').setValue(account.refObjectId);
      this.cdr.detectChanges();
    }
  }

  public onSelectCategory(category: Category): void {
    this.selectedCategory = category;
  }

  public onSelectSubCategory(subCategory: string): void {
    this.selectedSubCategoryName = subCategory;
  }

  public onSelectFiles(files: File[]): void {
    this.filesState = [];
    this.files = files;
  }

  public changePaid(paid: boolean): void {
    this.paid = paid;
    if (!paid) {
      this.uploadForm.get('paymentAccount').reset();
    }
  }

  public uploadFiles(speedFlow = false): void {
    this.speedFlowLoader = speedFlow;
    this.filesState = this.uploadService.uploadFiles({
      files: this.files,
      infoUnitCreateDTO: {
        category: this.selectedCategory?.name,
        financialAssetId: this.selectedFinancialAsset?.id,
        subCategory: this.selectedSubCategoryName,
        refObjectId: this.selectedRefObjectId,
        paid: this.paid,
        paymentAccountId: this.uploadForm.get('paymentAccount').value?.id,
        paymentAccountType: this.uploadForm.get('paymentAccount').value?.accountType,
      },
      skipRedirect: false,
      speedFlow,
    });
  }

  private closeDialogListener(): void {
    this.uploadService.closeUpload.pipe(untilDestroyed(this)).subscribe(() => {
      this.dialogRef.close();
    });
  }

  private clearFinancialAsset(): void {
    this.financialAssets$ = null;
  }

  onSelectFinancialAsset(financialAsset: FinancialAsset) {
    this.selectedFinancialAsset = financialAsset;
  }

  isIncomingOrOutgoing() {
    return (
      this.selectedCategory?.name === Categories.INCOMING_INVOICE ||
      this.selectedCategory?.name === Categories.OUTGOING_INVOICE
    );
  }
}

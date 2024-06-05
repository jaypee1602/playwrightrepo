import { Component, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { BankAccountType, Category, FinancialAsset, RefObject, UploadFileData } from '@app/shared/models';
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

  public selectedRefObject: RefObject;

  public selectedSubCategoryName: string;

  public uploadStates: Observable<UploadFileData>[];

  public compressImages = (images: File[]) => this.uploadService.compressImages(images);

  public uploadZone = (files: File[]) => this.uploadZoneComponent.onSelectFiles(files);

  public financialAssets$: Observable<FinancialAsset[]>;

  public paymentAccountForm: FormGroup;

  public bankAccountType = BankAccountType;

  constructor(
    private uploadService: UploadService,
    private financialAssetsApiService: FinancialAssetsApiService,
    public dialogRef: MatDialogRef<UploadDialogComponent>,
    private formBuilder: FormBuilder,
  ) {
    this.paymentAccountForm = this.formBuilder.group({
      paymentAccount: null,
    });
  }

  public ngOnInit(): void {
    this.closeDialogListener();
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    this.paymentAccountForm.reset();

    if (!refObject) {
      this.clearFinancialAsset();
    } else {
      this.financialAssets$ = this.financialAssetsApiService.fetchFinancialAssets(this.selectedRefObject.id);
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
  }

  public uploadFiles(): void {
    this.filesState = this.uploadService.uploadFiles({
      files: this.files,
      infoUnitCreateDTO: {
        category: this.selectedCategory?.name,
        financialAssetId: this.selectedFinancialAsset?.id,
        subCategory: this.selectedSubCategoryName,
        refObjectId: this.selectedRefObject?.id,
        paid: this.paid,
        paymentAccountId: this.paymentAccountForm.get('paymentAccount').value?.id,
        paymentAccountType: this.paymentAccountForm.get('paymentAccount').value?.accountType,
      },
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
}

import { Component, OnInit, ViewChild } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDialogRef } from '@angular/material/dialog';
import {
  Category,
  PaymentAccountType,
  RefObject,
  CashBook,
  BankAccount,
  UploadFileData,
} from '@app/shared/models';
import { UploadService } from '@app/shared/services/local/upload.service';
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

  public paymentAccountId: number;

  public selectedCategory: Category;

  public selectedRefObject: RefObject;

  public selectedSubCategoryName: string;

  public paymentAccountType: PaymentAccountType;

  public uploadStates: Observable<UploadFileData>[];

  public compressImages = (images: File[]) => this.uploadService.compressImages(images);

  public uploadZone = (files: File[]) => this.uploadZoneComponent.onSelectFiles(files);

  constructor(private uploadService: UploadService, public dialogRef: MatDialogRef<UploadDialogComponent>) {}

  public ngOnInit(): void {
    this.closeDialogListener();
  }

  public onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    if (!refObject) {
      this.clearPaymentIds();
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

  public onSelectPaymentAccount(account: CashBook | BankAccount): void {
    this.checkAccount(account);
  }

  public checkAccount(account: CashBook | BankAccount): void {
    if (account) {
      this.paymentAccountId = account.id;
      this.paymentAccountType = account.accountType;
    } else {
      this.clearPaymentIds();
    }
  }

  public uploadFiles(): void {
    this.filesState = this.uploadService.uploadFiles({
      files: this.files,
      infoUnitCreateDTO: {
        category: this.selectedCategory && this.selectedCategory.name,
        subCategory: this.selectedSubCategoryName,
        refObjectId: this.selectedRefObject && this.selectedRefObject.id,
        paid: this.paid,
        paymentAccountId: this.paymentAccountId,
        paymentAccountType: this.paymentAccountType,
      },
    });
  }

  private closeDialogListener(): void {
    this.uploadService.closeUpload.pipe(untilDestroyed(this)).subscribe(() => {
      this.dialogRef.close();
    });
  }

  private clearPaymentIds(): void {
    this.paymentAccountId = null;
    this.paymentAccountType = null;
  }
}

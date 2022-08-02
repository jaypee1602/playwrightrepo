import { Component, OnInit } from '@angular/core';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';
import { MatDialogRef } from '@angular/material/dialog';
import {
  Category,
  PaymentAccountType,
  RefObject,
  CashBook,
  BankAccount,
  UploadFileData,
} from '@app/core/models';
import { UploadService } from '@app/core/services/upload.service';
import { Observable } from 'rxjs';

@UntilDestroy()
@Component({
  selector: 'do-upload-dialog',
  templateUrl: './upload-dialog.component.html',
  styleUrls: ['./upload-dialog.component.scss'],
})
export class UploadDialogComponent implements OnInit {
  selectedCategory: Category;

  selectedSubCategoryName: string;

  selectedRefObject: RefObject;

  files: File[];

  filesState = [];

  uploadStates: Observable<UploadFileData>[];

  paid = false;

  paymentAccountId: number;

  paymentAccountType: PaymentAccountType;

  compressImages = (images: File[]) => this.uploadService.compressImages(images);

  constructor(private uploadService: UploadService, public dialogRef: MatDialogRef<UploadDialogComponent>) {}

  ngOnInit() {
    this.listeners();
  }

  listeners() {
    this.uploadService.closeUpload.pipe(untilDestroyed(this)).subscribe(() => {
      this.dialogRef.close();
    });
  }

  onSelectRefObject(refObject: RefObject): void {
    this.selectedRefObject = refObject;
    if (!refObject) {
      this.clearPaymentIds();
    }
  }

  onSelectCategory(category: Category): void {
    this.selectedCategory = category;
  }

  onSelectSubCategory(subCategory: string): void {
    this.selectedSubCategoryName = subCategory;
  }

  onSelectFiles(files: File[]): void {
    this.filesState = [];
    this.files = files;
  }

  changePaid(paid: boolean): void {
    this.paid = paid;
  }

  onSelectPaymentAccount(account: CashBook | BankAccount): void {
    this.checkAccount(account);
  }

  checkAccount(account: CashBook | BankAccount): void {
    if (account) {
      this.paymentAccountId = account.id;
      this.paymentAccountType = account.accountType;
    } else {
      this.clearPaymentIds();
    }
  }

  clearPaymentIds(): void {
    this.paymentAccountId = null;
    this.paymentAccountType = null;
  }

  uploadFiles(): void {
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
}

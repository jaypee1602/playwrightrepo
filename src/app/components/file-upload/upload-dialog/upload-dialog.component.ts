import { Component, EventEmitter, Output } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import {
  Category,
  AfterUploadData,
  PaymentAccountType,
  RefObject,
  CashBook,
  BankAccount,
} from '@app/core/models';
import { ApiService } from '@app/core/services';

@Component({
  selector: 'do-upload-dialog',
  templateUrl: './upload-dialog.component.html',
  styleUrls: ['./upload-dialog.component.scss'],
})
export class UploadDialogComponent {
  selectedCategory: Category;

  selectedSubCategoryName: string;

  selectedRefObject: RefObject;

  files: File[];

  isLoading = false;

  errorMessage: string;

  paid = false;

  paymentAccountId: number;

  paymentAccountType: PaymentAccountType;

  @Output() afterUpload = new EventEmitter<AfterUploadData>();

  constructor(private apiService: ApiService, public dialogRef: MatDialogRef<UploadDialogComponent>) {}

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
    this.errorMessage = '';
    this.isLoading = true;
    const upload$ = this.apiService.uploadFiles({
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

    upload$.subscribe(
      () => {
        this.files = null;
        this.afterUpload.emit({ success: true });
        this.isLoading = false;
      },
      (error) => {
        this.errorMessage = error.message;
        this.afterUpload.emit({ success: false, error });
        this.isLoading = false;
      },
    );
  }
}

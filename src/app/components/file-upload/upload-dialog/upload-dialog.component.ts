import { Component, EventEmitter, Output } from '@angular/core';
import { Category, FileData, AfterUploadData, PaymentAccountType, RefObject } from '@app/core/models';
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

  constructor(private apiService: ApiService) {}

  onSelectRefObject(refObject) {
    this.selectedRefObject = refObject;
    if (!refObject) {
      this.clearPaymentIds();
    }
  }

  onSelectCategory(category) {
    this.selectedCategory = category;
  }

  onSelectSubCategory(subCategory) {
    this.selectedSubCategoryName = subCategory;
  }

  onSelectFiles(files) {
    this.files = files;
  }

  changePaid(paid) {
    this.paid = paid;
  }

  onSelectPaymentAccount(account) {
    this.checkAccount(account);
  }

  checkAccount(account) {
    if (account) {
      this.paymentAccountId = account.id;
      this.paymentAccountType = account.accountType;
    } else {
      this.clearPaymentIds();
    }
  }

  clearPaymentIds() {
    this.paymentAccountId = null;
    this.paymentAccountType = null;
  }

  uploadFiles() {
    this.errorMessage = '';
    this.isLoading = true;
    const upload$ = this.apiService.uploadFiles({
      category: this.selectedCategory && this.selectedCategory.name,
      subCategory: this.selectedSubCategoryName,
      refObjectId: this.selectedRefObject && this.selectedRefObject.id,
      files: this.files,
    });

    upload$.subscribe(
      (result) => {
        const infoUnitIds = result.map((item: { file: FileData }) => item.file.informationUnitId);
        const updateData = {
          paid: this.paid,
          paymentAccountId: this.paymentAccountId,
          paymentAccountType: this.paymentAccountType,
          infoUnitIds,
        };
        this.files = null;
        this.afterUpload.emit({ success: true, updateData });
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

import {Component, ElementRef, EventEmitter, OnInit, Output, ViewChild} from '@angular/core';
import {Category, RefObject} from '@app/core/models';
import {ApiService} from '@app/core/services';

@Component({
  selector: 'do-upload-dialog',
  templateUrl: './upload-dialog.component.html',
  styleUrls: ['./upload-dialog.component.scss']
})
export class UploadDialogComponent implements OnInit {

  selectedCategory: Category;
  selectedSubCategory: Category;
  selectedRefObject: RefObject;
  files: File[];
  isLoading = false;
  errorMessage: string;
  paid = false;
  bankAccountId: number;
  cashBookId: number;

  @Output() afterUpload = new EventEmitter<any>();
  @ViewChild('fileInput', {static: false}) fileInputRef: ElementRef;

  constructor(private apiService: ApiService) {
  }

  ngOnInit() {
  }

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
    this.selectedSubCategory = subCategory;
  }

  onSelectFiles(files) {
    if (files && files.length > 0) {
      this.files = files;
    }
  }

  changePaid(paid) {
    this.paid = paid;
  }

  onSelectPaymentAccount(account) {
    this.checkAccount(account);
  }

  checkAccount(account) {
    if (account) {
      // TODO: change checking for 'accountNumber' when we would have 'paymentType' from API
      if (account.accountNumber) {
        this.bankAccountId = account.id;
        this.cashBookId = null;
      } else {
        this.cashBookId = account.id;
        this.bankAccountId = null;
      }
    } else {
      this.clearPaymentIds();
    }
  }

  clearPaymentIds() {
    this.bankAccountId = null;
    this.cashBookId = null;
  }

  uploadFiles() {
    this.errorMessage = '';
    this.isLoading = true;
    const upload$ = this.apiService.uploadFiles({
      category: this.selectedCategory && this.selectedCategory.name,
      subCategory: this.selectedSubCategory,
      refObjectId: this.selectedRefObject && this.selectedRefObject.id,
      files: this.files
    });

    upload$.subscribe(
      result => {
        const infoUnitIds = result.map((item: any) => item.file.informationUnitId);
        const updateData = {paid: this.paid, bankAccountId: this.bankAccountId, cashBookId: this.cashBookId, infoUnitIds};
        this.files = null;
        this.fileInputRef.nativeElement.value = '';
        this.afterUpload.emit({success: true, updateData});
        this.isLoading = false;
      },
      error => {
        this.errorMessage = error.message;
        this.afterUpload.emit({success: false, error});
        this.isLoading = false;
      },
    );
  }
}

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
  prePaid = false;
  paymentAccountId: number;

  @Output() afterUpload = new EventEmitter<any>();
  @ViewChild('fileInput', {static: false}) fileInputRef: ElementRef;

  constructor(private apiService: ApiService) {
  }

  ngOnInit() {
  }

  onSelectRefObject(refObject) {
    this.selectedRefObject = refObject;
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

  changePrePaid(prePaid) {
    this.prePaid = prePaid;
  }

  onSelectPaymentAccount(account) {
    if (account) {
      this.paymentAccountId = account.id;
    }
  }

  uploadFiles() {
    this.errorMessage = '';
    this.isLoading = true;
    const upload$ = this.apiService.uploadFiles({
      category: this.selectedCategory && this.selectedCategory.id,
      subCategory: this.selectedSubCategory,
      refObjectId: this.selectedRefObject && this.selectedRefObject.id,
      files: this.files
    });

    upload$.subscribe(
      result => {
        const infoUnitIds = result.map((item: any) => item.file.informationUnitId);
        const updateData = {prePaid: this.prePaid, paymentAccountId: this.paymentAccountId, infoUnitIds};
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

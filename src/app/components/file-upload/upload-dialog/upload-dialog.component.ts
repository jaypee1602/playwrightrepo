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

  onSelectFiles(event) {
    this.files = event.target.files;
  }

  uploadFiles() {
    this.errorMessage = '';
    this.isLoading = true;
    // TODO: how to pass catId and subCatId?
    const upload$ = this.apiService.uploadFiles({
      categoryId: this.selectedCategory && this.selectedCategory.id,
      subCategoryId: this.selectedSubCategory && this.selectedSubCategory.id,
      refObjectId: this.selectedRefObject && this.selectedRefObject.id,
      files: this.files
    });

    upload$.subscribe(
      () => {
        this.files = null;
        this.fileInputRef.nativeElement.value = '';
        this.afterUpload.emit({success: true});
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

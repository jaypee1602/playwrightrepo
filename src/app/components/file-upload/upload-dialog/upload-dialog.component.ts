import {Component, EventEmitter, Inject, OnInit, Output} from '@angular/core';
import {MAT_DIALOG_DATA} from '@angular/material';
import {Category} from '@app/core/models';

@Component({
  selector: 'do-upload-dialog',
  templateUrl: './upload-dialog.component.html',
  styleUrls: ['./upload-dialog.component.scss']
})
export class UploadDialogComponent implements OnInit {

  selectedCategory: Category;
  selectedSubCategory: Category;
  selectedRefObjectId: number;
  file: File;

  @Output() submitUpload = new EventEmitter<any>();

  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {
  }

  ngOnInit() {
  }

  onSelectRefObject(refObjectId) {
    this.selectedRefObjectId = refObjectId;
  }

  onSelectCategory(category) {
    this.selectedCategory = category;
  }

  onSelectSubCategory(subCategory) {
    this.selectedSubCategory = subCategory;
  }

  onSelectFiles(event) {
    this.file = event.target.files;
  }

  submitUploadedFiles() {
    // TODO: how to pass catId and subCatId?
    this.submitUpload.emit({
      categoryId: this.selectedCategory && this.selectedCategory.id,
      refObjectId: this.selectedRefObjectId,
      file: this.file
    });
  }
}

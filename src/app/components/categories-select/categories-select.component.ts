import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Category} from '@app/core/models';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-categories-select',
  templateUrl: './categories-select.component.html',
  styleUrls: ['./categories-select.component.scss']
})
export class CategoriesSelectComponent implements OnInit {

  subCategories = [];
  _categoryId: string;
  _subCategoryId: string;
  _formGroup: FormGroup;

  @Input() categories: Category[];

  @Input() set categoryId(categoryId: string) {
    this._categoryId = categoryId;
    if (categoryId) {
      const selectedCategory = this.getSelectedCategory(categoryId);
      this.getSubCategories(selectedCategory);
    } else {
      this.setSubCategoryState('disable');
    }
  }

  @Input() set subCategoryId(subCategoryId: string) {
    this._subCategoryId = subCategoryId;
  }

  @Input() horizontalFields: boolean;

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
  }

  @Output()
  onSelectCategory = new EventEmitter<Category>();
  @Output()
  onSelectSubCategory = new EventEmitter<Category>();

  constructor() {
  }

  ngOnInit() {
  }

  onSelectCat(categoryId) {
    const selectedCategory = this.getSelectedCategory(categoryId);
    this.getSubCategories(selectedCategory);
    this.onSelectCategory.emit(selectedCategory);
  }

  onSelectSubCat(subCategory) {
    this.onSelectSubCategory.emit(subCategory);
  }

  getSelectedCategory(categoryId) {
    return this.categories.find(category => category.id === categoryId);
  }

  getSubCategories(selectedCategory) {
    if (selectedCategory && selectedCategory.children.length) {
      this.subCategories = selectedCategory.children;
      this.setSubCategoryState('enable');
    } else {
      this.subCategories = [];
      this.setSubCategoryState('disable');
      this.onSelectSubCat(null);
    }
  }

  setSubCategoryState(state) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup.controls.subCategory[state](), 10);
  }
}

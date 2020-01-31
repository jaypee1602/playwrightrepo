import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {Category, FilterSelectNames} from '@app/core/models';
import {FormGroup} from '@angular/forms';
import {Subject} from 'rxjs';
import {FloatLabelType} from '@angular/material';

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
  filterSelectNames = FilterSelectNames;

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

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
  }

  @Input() set openChanges(openChanges: Subject<any>) {
    if (openChanges) {
      openChanges.subscribe(name => {
        if (name === this.filterSelectNames.category) {
          this.select.open();
        }
      });
    }
  }

  @Input() horizontalFields: boolean;
  @Input() onlyCategory: boolean;
  @Input() floatLabel: FloatLabelType;
  @Input() multiple: boolean;
  @Input() title: string;

  @Output() onSelectCategory = new EventEmitter<Category | Category[]>();
  @Output() onSelectSubCategory = new EventEmitter<Category>();

  @ViewChild('categorySelect', {static: false}) select;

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
    if (this.multiple) {
      return this.categories.filter(item => {
        return categoryId.indexOf(item.id) !== -1;
      });
    } else {
      return this.categories.find(category => category.id === categoryId);
    }
  }

  getSubCategories(selectedCategory) {
    if (selectedCategory && selectedCategory.children && selectedCategory.children.length) {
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

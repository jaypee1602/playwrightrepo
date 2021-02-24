import {Component, EventEmitter, Input, OnInit, Output, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Subject} from 'rxjs';
import {FloatLabelType} from '@angular/material';
import {Category} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-categories-select',
  templateUrl: './categories-select.component.html'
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
      openChanges
        .pipe(untilDestroyed(this))
        .subscribe(name => {
          if (name === this.filterSelectNames.category) {
            this.select.open();
          }
        });
    }
  }

  @Input() isHorizontalFields: boolean;
  @Input() onlyCategory: boolean;
  @Input() floatLabel: FloatLabelType;
  @Input() isEmptyValue: boolean;
  @Input() multiple: boolean;
  @Input() title: string;

  @Output() onSelectCategory = new EventEmitter<Category | Category[]>();
  @Output() onSelectSubCategory = new EventEmitter<Category>();

  @ViewChild('categorySelect', {static: false}) select;

  constructor() {
  }

  ngOnInit() {
  }

  onSelectCat(category) {
    const selectedCategory = this.getSelectedCategory(category);
    this.getSubCategories(selectedCategory);
    this.onSelectCategory.emit(selectedCategory);
  }

  onSelectSubCat(subCategory) {
    this.onSelectSubCategory.emit(subCategory);
  }

  getSelectedCategory(categoryName) {
    if (this.multiple) {
      return this.categories.filter(item => {
        return categoryName.indexOf(item.name) !== -1;
      });
    } else {
      return this.categories.find(category => category.name === categoryName);
    }
  }

  getSubCategories(selectedCategory) {
    if (selectedCategory && selectedCategory.subCategories && selectedCategory.subCategories.length) {
      this.subCategories = selectedCategory.subCategories;
      this.setSubCategoryState('enable');
    } else {
      this.subCategories = [];
      this.setSubCategoryState('disable');
      if (this._formGroup) {
        this.onSelectSubCat(null);
        this._formGroup.controls.subCategory.patchValue(null);
      }
    }
  }

  setSubCategoryState(state) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup.controls.subCategory[state](), 10);
  }

}

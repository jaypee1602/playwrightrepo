import { Component, EventEmitter, Input, Output, ViewChild } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Subject } from 'rxjs';
import { FloatLabelType } from '@angular/material/form-field';
import { Category } from '@app/shared/models';
import { FilterSelectNames } from '@app/shared/constants';
import { UntilDestroy, untilDestroyed } from '@ngneat/until-destroy';

@UntilDestroy()
@Component({
  selector: 'do-categories-select',
  templateUrl: './categories-select.component.html',
})
export class CategoriesSelectComponent {
  subCategories = [];

  _categoryId: string;

  _subCategoryId: string;

  _formGroup: FormGroup;

  filterSelectNames = FilterSelectNames;

  @Input() categories: Category[];

  @Input() selectedCategoryIds: string[];

  @Input() filter: boolean;

  @Input() set categoryId(categoryId: string) {
    this._categoryId = categoryId;
    if (categoryId) {
      const selectedCategory = this.getSelectedCategory(categoryId) as Category;
      this.getSubCategories(selectedCategory);
    } else {
      // this.setSubCategoryState('disable');
    }
  }

  @Input() set subCategoryId(subCategoryId: string) {
    this._subCategoryId = subCategoryId;
  }

  @Input() set formGroup(formGroup: FormGroup) {
    this._formGroup = formGroup;
  }

  @Input() set openChanges(openChanges: Subject<string>) {
    if (openChanges) {
      openChanges.pipe(untilDestroyed(this)).subscribe((name) => {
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

  @Output() selectCategory = new EventEmitter<Category | Category[]>();

  @Output() selectSubCategory = new EventEmitter<string>();

  @ViewChild('categorySelect') select;

  onSelectCat(categories: string | string[]): void {
    const selectedCategories = this.getSelectedCategory(categories);
    if (!this.multiple) {
      const category = selectedCategories as Category;
      this.getSubCategories(category);
    }
    this.selectCategory.emit(selectedCategories);
  }

  onSelectSubCat(subCategory: string): void {
    this.selectSubCategory.emit(subCategory);
  }

  getSelectedCategory(categoryNames: string | string[]): Category | Category[] {
    if (this.multiple) {
      return this.categories.filter((item) => categoryNames.indexOf(item.name) !== -1);
    }
    return this.categories.find((category) => category.name === categoryNames);
  }

  getSubCategories(selectedCategory: Category): void {
    if (selectedCategory && selectedCategory.subCategories && selectedCategory.subCategories.length) {
      this.subCategories = selectedCategory.subCategories;
      // this.setSubCategoryState('enable');
    } else {
      this.subCategories = [];
      // this.setSubCategoryState('disable');
      if (this._formGroup) {
        this.onSelectSubCat(null);
        this._formGroup.controls.subCategory.patchValue(null);
      }
    }
  }

  setSubCategoryState(state: 'enable' | 'disable'): void {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup.controls.subCategory[state](), 10);
  }
}

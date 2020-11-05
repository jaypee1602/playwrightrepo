import {Component, EventEmitter, Input, OnDestroy, OnInit, Output, ViewChild} from '@angular/core';
import {FormGroup} from '@angular/forms';
import {Subject, Subscription} from 'rxjs';
import {FloatLabelType} from '@angular/material';
import {Category} from '@app/core/models';
import {FilterSelectNames} from '@app/constants';

@Component({
  selector: 'do-categories-select',
  templateUrl: './categories-select.component.html'
})
export class CategoriesSelectComponent implements OnInit, OnDestroy {

  subCategories = [];
  _categoryId: string;
  _subCategoryId: string;
  _formGroup: FormGroup;
  filterSelectNames = FilterSelectNames;

  private subscription: Subscription = new Subscription();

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
      const nameSubscription = openChanges.subscribe(name => {
        if (name === this.filterSelectNames.category) {
          this.select.open();
        }
      });
      this.subscription.add(nameSubscription);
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
      this.onSelectSubCat(null);
    }
  }

  setSubCategoryState(state) {
    // setTimeout is used, because the validation of reactive forms occurs synchronously
    setTimeout(() => this._formGroup.controls.subCategory[state](), 10);
  }

  ngOnDestroy() {
    this.subscription.unsubscribe();
  }
}

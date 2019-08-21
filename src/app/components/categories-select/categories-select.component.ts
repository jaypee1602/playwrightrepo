import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Category} from '@app/core/models';
import {FormGroup} from '@angular/forms';

@Component({
  selector: 'do-categories-select',
  templateUrl: './categories-select.component.html',
  styleUrls: ['./categories-select.component.scss']
})
export class CategoriesSelectComponent implements OnInit {

  subCategories = null;
  _categoryId: string;

  @Input() categories: Category[];

  @Input() set categoryId(categoryId: string) {
    this._categoryId = categoryId;
    if (categoryId) {
      const selectedCategory = this.getSelectedCategory(categoryId);
      this.getSubCategories(selectedCategory);
    }
  }

  @Input() subCategoryId: string;
  @Input() horizontalFields: boolean;
  @Input() formGroup: FormGroup;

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
    this.subCategories = selectedCategory.children.length && selectedCategory.children;
  }
}

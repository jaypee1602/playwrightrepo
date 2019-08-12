import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Category} from '@app/core/models';

@Component({
  selector: 'do-categories-select',
  templateUrl: './categories-select.component.html',
  styleUrls: ['./categories-select.component.scss']
})
export class CategoriesSelectComponent implements OnInit {

  selectedCategory: Category;
  subCategories = null;

  @Input() categories: Category[];
  @Input() categoryId: string;
  @Input() subCategoryId: string;
  @Input() horizontalFields: boolean;

  @Output()
  onSelectCategory = new EventEmitter<Category>();
  @Output()
  onSelectSubCategory = new EventEmitter<Category>();

  constructor() {
  }

  ngOnInit() {
  }

  onSelectCat(category) {
    this.selectedCategory = category.source.value;
    this.subCategories = this.selectedCategory.children.length && this.selectedCategory.children;
    this.onSelectCategory.emit(this.selectedCategory);
  }

  onSelectSubCat(subCategory) {
    this.onSelectSubCategory.emit(subCategory.source.value);
  }
}

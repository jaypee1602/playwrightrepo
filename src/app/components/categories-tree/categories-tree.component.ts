import { NestedTreeControl } from '@angular/cdk/tree';
import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { MatTreeNestedDataSource } from '@angular/material/tree';

import { Category } from '@app/core/models';



@Component({
  selector: 'do-categories-tree',
  templateUrl: './categories-tree.component.html',
  styleUrls: ['./categories-tree.component.scss']
})
export class CategoriesTreeComponent implements OnInit {
  treeControl = new NestedTreeControl<Category>(node => node.children);
  dataSource = new MatTreeNestedDataSource<Category>();

  @Input() selectedId: string;
  @Input() set categories(categories: Category[]) {
    this.dataSource.data = categories;
  }

  @Output() selectedCategory = new EventEmitter<Category>();

  hasChild = (_: number, node: Category) => !!node.children && node.children.length > 0;

  selectCategory(category) {
    this.selectedId = category;
    this.selectedCategory.emit(category);
  }

  ngOnInit() {
  }
}

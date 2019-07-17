import { Component, EventEmitter, OnInit, Output, Input } from '@angular/core';
import { Store } from '@ngrx/store';
import { Category } from '@app/core/models';
import { getCategiesAll } from '@app/core/entities';
import { CategoriesState } from '@app/core/entities/categories';
import { Observable } from 'rxjs';


@Component({
  selector: 'do-categories-tree-container',
  templateUrl: './categories-tree.container.html'
})
export class CategoriesTreeContainer implements OnInit {
  categories$: Observable<Category[]>;

  @Input() selectedId: string;

  @Output()
  selectedCategory = new EventEmitter<Category>();

  constructor(private store: Store<CategoriesState>) {
    this.categories$ = this.store.select(getCategiesAll);
  }

  ngOnInit() {
  }
}

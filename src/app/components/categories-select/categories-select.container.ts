import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {State} from '@app/core/store';
import {getCategiesAll} from '@app/core/entities';
import {Category} from '@app/core/models';

@Component({
  selector: 'do-categories-select-container',
  templateUrl: './categories-select.container.html',
})
export class CategoriesSelectContainer implements OnInit {

  @Input() categoryId: string;
  @Input() subCategoryId: string;
  @Input() horizontalFields: boolean;

  @Output() onSelectCategory = new EventEmitter<Category>();
  @Output() onSelectSubCategory = new EventEmitter<Category>();

  categories$: Observable<Category[]>;

  constructor(private store: Store<State>) {
    this.categories$ = store.select(getCategiesAll);
  }

  ngOnInit() {
  }

}

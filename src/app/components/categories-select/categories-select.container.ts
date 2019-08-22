import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {Observable} from 'rxjs';
import {State} from '@app/core/store';
import {getCategiesAll} from '@app/core/entities';
import {Category} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';

@Component({
  selector: 'do-categories-select-container',
  templateUrl: './categories-select.container.html',
})
export class CategoriesSelectContainer implements OnInit {

  _formGroup: FormGroup;

  @Input() categoryId: string;
  @Input() subCategoryId: string;
  @Input() horizontalFields: boolean;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Output() onSelectCategory = new EventEmitter<Category>();
  @Output() onSelectSubCategory = new EventEmitter<Category>();

  categories$: Observable<Category[]>;

  constructor(
    private store: Store<State>,
    private fb: FormBuilder
  ) {
    this.categories$ = store.select(getCategiesAll);
    this._formGroup = this.fb.group({
      category: [''],
      subCategory: ['']
    });
  }

  ngOnInit() {
  }

}

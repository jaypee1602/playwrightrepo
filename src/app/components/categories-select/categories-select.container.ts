import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {Store} from '@ngrx/store';
import {Observable, Subject} from 'rxjs';
import {State} from '@app/core/store';
import {getCategoriesAll} from '@app/core/entities';
import {Category} from '@app/core/models';
import {FormBuilder, FormGroup} from '@angular/forms';
import {FloatLabelType} from '@angular/material/form-field';

@Component({
  selector: 'do-categories-select-container',
  templateUrl: './categories-select.container.html',
})
export class CategoriesSelectContainer implements OnInit {

  _formGroup: FormGroup;

  @Input() categoryId: string;
  @Input() subCategoryId: string;
  @Input() isHorizontalFields: boolean;
  @Input() onlyCategory: boolean;
  @Input() floatLabel: FloatLabelType;
  @Input() isEmptyValue: boolean;
  @Input() title: string;
  @Input() multiple: boolean;
  @Input() openChanges: Subject<any>;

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
    this.categories$ = store.select(getCategoriesAll);
    this._formGroup = this.fb.group({
      category: [''],
      subCategory: ['']
    });
  }

  ngOnInit() {
  }

}

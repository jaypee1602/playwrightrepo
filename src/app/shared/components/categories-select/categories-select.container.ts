import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable, Subject } from 'rxjs';
import { State, Category } from '@app/shared/models';
import { getCategoriesAll } from '@app/store/entities/categories';
import { FormBuilder, FormGroup } from '@angular/forms';
import { FloatLabelType } from '@angular/material/form-field';

@Component({
  selector: 'do-categories-select-container',
  templateUrl: './categories-select.container.html',
})
export class CategoriesSelectContainerComponent {
  _formGroup: FormGroup;

  @Input() filter = false;

  @Input() selectedCategoryIds: string[];

  @Input() categoryId: string;

  @Input() subCategoryId: string;

  @Input() isHorizontalFields: boolean;

  @Input() workflow: boolean;

  @Input() onlyCategory: boolean;

  @Input() floatLabel: FloatLabelType;

  @Input() isEmptyValue: boolean;

  @Input() title: string;

  @Input() multiple: boolean;

  @Input() openChanges: Subject<string>;

  @Input() set formGroup(formGroup: FormGroup) {
    if (formGroup) {
      this._formGroup = formGroup;
    }
  }

  @Output() selectCategory = new EventEmitter<Category>();

  @Output() selectSubCategory = new EventEmitter<Category>();

  categories$: Observable<Category[]>;

  constructor(
    private store: Store<State>,
    private fb: FormBuilder,
  ) {
    this.categories$ = store.select(getCategoriesAll);
    this._formGroup = this.fb.group({
      category: [''],
      subCategory: [''],
    });
  }
}

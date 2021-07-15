import { createAction, props } from '@ngrx/store';
import { Category } from '@app/core/models';
import { HttpErrorResponse } from '@angular/common/http';

export const CategoriesLoad = createAction('[Categories API] Load Categories');

export const CategoriesLoadSuccess = createAction(
  '[Categories API] Load Categories Success',
  props<{ categories: Category[] }>(),
);

export const CategoriesLoadFail = createAction(
  '[Categories API] Load Categories Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CategoriesActions = {
  CategoriesLoad,
  CategoriesLoadSuccess,
  CategoriesLoadFail,
};

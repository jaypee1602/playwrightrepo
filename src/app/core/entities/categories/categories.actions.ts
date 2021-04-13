import { createAction, props } from '@ngrx/store';
import { Category } from '@app/core/models';

export const CategoriesLoad = createAction('[Categories API] Load Categories');

export const CategoriesLoadSuccess = createAction(
  '[Categories API] Load Categories Success',
  props<{ categories: Category[] }>(),
);

export const CategoriesLoadFail = createAction(
  '[Categories API] Load Categories Fail',
  props<{ error: any }>(),
);

export const CategoriesActions = {
  CategoriesLoad,
  CategoriesLoadSuccess,
  CategoriesLoadFail,
};

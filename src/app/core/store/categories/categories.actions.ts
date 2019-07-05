import { createAction, props } from '@ngrx/store';
import { Category } from '../../models/category.model';

export const loadCategories = createAction(
  '[Categories API] Load Categories'
);

export const loadCategoriesSuccess = createAction(
  '[Categories API] Loaded Categories Successfully',
  props<{ categories: Category[] }>()
);

export const loadCategoriesFailure = createAction(
  '[Categories API] Loaded Categories Failed',
  props<{ error: any }>()
);


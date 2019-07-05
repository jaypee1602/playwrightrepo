import { createFeatureSelector, createSelector } from '@ngrx/store';
import { CategoriesState } from './categories.reducer';

export const selectCategoriesState = createFeatureSelector<CategoriesState>(
  'categories'
);

export const selectCategories = createSelector(
  selectCategoriesState,
  categoriesState => categoriesState.categories
);

export const selectCategoriesLoaded = createSelector(
  selectCategories,
  categories => categories !== null
);

import { Action, createReducer, on } from '@ngrx/store';
import { Category } from '../../models/category.model';
import * as CategoriesActions from './categories.actions';

export interface CategoriesState {
  categories: Category[] | null;
  isLoading: boolean;
}

export const initialState: CategoriesState = {
  categories: null,
  isLoading: false
};

const categoriesReducer = createReducer(
  initialState,
  on(CategoriesActions.loadCategoriesSuccess, (state, { categories } ) => ({ ...state, isLoading: false, categories })),
);

export function reducer(state: CategoriesState | undefined, action: Action) {
  return categoriesReducer(state, action);
}

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { Category } from '@app/shared/models';
import { CategoriesActions } from './categories.actions';

export type CategoriesState = EntityState<Category>;

function selectCategoryName(category: Category) {
  return category.name;
}

export const adapter: EntityAdapter<Category> = createEntityAdapter<Category>({
  selectId: selectCategoryName,
});

export const initialState: CategoriesState = adapter.getInitialState();

const reducer = createReducer(
  initialState,
  on(CategoriesActions.CategoriesLoadSuccess, (state, { categories }) =>
    adapter.upsertMany(categories, state),
  ),
);

export function CategoriesReducer(state: CategoriesState, action: Action): CategoriesState {
  return reducer(state, action);
}

export const CategoriesSelectors = adapter.getSelectors();

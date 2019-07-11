import { Action, createReducer, on } from '@ngrx/store';
import { Category } from '@app/core/models';
import { CategoriesActions } from './categories.actions';

export interface CategoriesState {
  entities: { [key: string]: Category };
  ids: string[]
}

export const initialState: CategoriesState = {
  entities: {},
  ids: []
};

const reducer = createReducer(
  initialState,
  on(CategoriesActions.CategoriesLoadSuccess, (state, { categories } ) => (
    {
      ...state,
      ids: categories.map(item => item.id),
      entities: arrToMap(categories)
    }
  )),
);

export function CategoriesReducer(state: CategoriesState, action: Action) {
  return reducer(state, action);
}

//[WIP] use ngrx/entity
function arrToMap(arr){
  return arr.reduce((acc, i) => {
    acc[i.id] = i;
    return acc;
  }, {});
}


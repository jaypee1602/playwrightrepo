import { Action, createReducer, on } from '@ngrx/store';
import { Partner } from '@app/core/models';
import { PartnersActions } from './partners.actions';

export interface PartnersState {
  entities: { [key: string]: Partner };
  ids: string[];
}

export const initialState: PartnersState = {
  entities: {},
  ids: []
};

const reducer = createReducer(
  initialState,
  on(PartnersActions.PartnersLoadSuccess, (state, { partners } ) => (
    {
      ...state,
      ids: partners.map(item => item.id),
      entities: arrToMap(partners)
    }
  )),
);

export function PartnersReducer(state: PartnersState, action: Action) {
  return reducer(state, action);
}

// [WIP] use ngrx/entity
function arrToMap(arr){
  return arr.reduce((acc, i) => {
    acc[i.id] = i;
    return acc;
  }, {});
}


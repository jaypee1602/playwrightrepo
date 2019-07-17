import { Action, createReducer, on } from '@ngrx/store';
import { RefObject } from '@app/core/models/refObject.model';
import { RefObjActions } from './refObjects.actions';

export interface RefObjectsState {
  entities: { [key: string]: RefObject };
  ids: string[]
}

export const initialState: RefObjectsState = {
  entities: {},
  ids: []
};

const reducer = createReducer(
  initialState,
  on(RefObjActions.RefObjLoadSuccess, (state, { refObject } ) => (
    {
      ...state,
      entities: arrToMap([refObject]),
      ids: [refObject.id.toString()]
    }
    )),
);

export function RefObjectsReducer(state: RefObjectsState, action: Action) {
  return reducer(state, action);
}

//[WIP] use ngrx/entity
function arrToMap(arr){
  return arr.reduce((acc, i) => {
    acc[i.id] = i;
    return acc;
  }, {});
}

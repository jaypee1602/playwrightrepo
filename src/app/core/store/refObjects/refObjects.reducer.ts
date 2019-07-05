import { Action, createReducer, on } from '@ngrx/store';
import { RefObject } from '../../models/refObject.model';
import * as RefObjectsActions from './refObjects.actions';


export interface RefObjectsState {
  refObject: RefObject | null;
  isLoading: boolean;
}

export const initialState: RefObjectsState = {
  refObject: null,
  isLoading: false
};

const refObjectsReducer = createReducer(
  initialState,
  on(RefObjectsActions.loadRefObjects, state => ({ ...state, isLoading: true })),
  on(RefObjectsActions.loadRefObjectsSuccess, (state, { refObject } ) => ({ ...state, isLoading: false, refObject })),
);

export function reducer(state: RefObjectsState | undefined, action: Action) {
  return refObjectsReducer(state, action);
}

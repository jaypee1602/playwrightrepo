import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { RefObject } from '@app/core/models/refObject.model';
import { RefObjActions } from './refObjects.actions';

export interface RefObjectsState extends EntityState<RefObject>{};
export const adapter: EntityAdapter<RefObject>  = createEntityAdapter<RefObject>();
export const initialState: RefObjectsState = adapter.getInitialState();

const reducer = createReducer(
  initialState,
  on(RefObjActions.RefObjLoadSuccess, (state, { refObject } ) =>
    adapter.upsertOne(refObject, state)
  ),
);

export function RefObjectsReducer(state: RefObjectsState, action: Action) {
  return reducer(state, action);
}

export const RefObjectsSelectors = adapter.getSelectors();

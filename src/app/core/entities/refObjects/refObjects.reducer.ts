import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {RefObject} from '@app/core/models';
import {RefObjActions} from './refObjects.actions';

export interface RefObjectsState extends EntityState<RefObject> {
  rootId: number;
  isLoading: boolean;
}
export const adapter: EntityAdapter<RefObject> = createEntityAdapter<RefObject>();
export const initialState: RefObjectsState = adapter.getInitialState({
  rootId: null,
  isLoading: false
});

const reducer = createReducer(
  initialState,
  on(RefObjActions.RefObjLoad, (state) => ({...state, isLoading: true})),
  on(RefObjActions.RefObjLoadSuccess, (state, {refObjects}) =>
    adapter.upsertMany(refObjects, {...state, isLoading: false})
  ),
  on(RefObjActions.CreateRefObject, RefObjActions.UpdateRefObject, RefObjActions.DeleteRefObject, state => ({...state, isLoading: true})),
  on(RefObjActions.CreateRefObjectSuccess, (state, {refObject}) =>
    adapter.addOne(refObject, {...state, isLoading: false})
  ),
  on(RefObjActions.UpdateRefObjectSuccess, (state, {refObject}) =>
    adapter.upsertOne(refObject, {...state, isLoading: false})
  ),
  on(RefObjActions.DeleteRefObjectSuccess, (state, {id}) =>
    adapter.removeOne(id, {...state, isLoading: false})
  ),
);

export function RefObjectsReducer(state: RefObjectsState, action: Action) {
  return reducer(state, action);
}

export const RefObjectsSelectors = adapter.getSelectors();

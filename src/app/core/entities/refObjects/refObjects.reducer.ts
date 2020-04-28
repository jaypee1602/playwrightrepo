import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter, Dictionary} from '@ngrx/entity';
import {RefObject} from '@app/core/models';
import {RefObjActions} from './refObjects.actions';

export interface RefObjectsState extends EntityState<RefObject> {
  rootId: number;
  isLoading: boolean;
  bookingAccountsLoading: boolean;
  entities: Dictionary<RefObject>;
}
export const adapter: EntityAdapter<RefObject> = createEntityAdapter<RefObject>();
export const initialState: RefObjectsState = adapter.getInitialState({
  rootId: null,
  isLoading: false,
  bookingAccountsLoading: false,
  entities: {}
});

const reducer = createReducer(
  initialState,
  on(RefObjActions.RefObjLoad, state => ({...state, isLoading: true})),
  on(RefObjActions.RefObjLoadSuccess, (state, {refObjects}) =>
    adapter.upsertMany(refObjects, {...state, isLoading: false})
  ),
  on(RefObjActions.CreateRefObject, RefObjActions.UpdateRefObject, RefObjActions.DeleteRefObject, state => ({...state, isLoading: true})),
  on(RefObjActions.CreateRefObjectFail, RefObjActions.UpdateRefObjectFail, RefObjActions.DeleteRefObjectFail, state => ({
    ...state,
    isLoading: false
  })),
  on(RefObjActions.CreateRefObjectSuccess, (state, {refObject}) =>
    adapter.addOne(refObject, {...state, isLoading: false})
  ),
  on(RefObjActions.UpdateRefObjectSuccess, (state, {refObject}) =>
    adapter.upsertOne(refObject, {...state, isLoading: false})
  ),
  on(RefObjActions.DeleteRefObjectSuccess, (state, {id}) =>
    adapter.removeOne(id, {...state, isLoading: false})
  ),
  on(RefObjActions.loadBookingAccounts, state => ({...state, bookingAccountsLoading: true})),
  on(RefObjActions.RefObjLoadAfterBatchSaving, state => ({...state, isLoading: true})),
  on(RefObjActions.loadBookingAccountsSuccess, (state, { refObjectId, accounts }) => {
    const entities = state.entities;
    if (entities[refObjectId]) {
      entities[refObjectId].bookingAccounts = accounts;
    }
    if (
      Object.entries(entities)
      .every(entrie => entrie[1].hasOwnProperty('bookingAccounts'))
    ) {
      return {
        ...state,
        entities,
        bookingAccountsLoading: false,
      };
    } else {
      return {
        ...state,
        entities
      };
    }
  }),
);

export function RefObjectsReducer(state: RefObjectsState, action: Action) {
  return reducer(state, action);
}

export const RefObjectsSelectors = adapter.getSelectors();

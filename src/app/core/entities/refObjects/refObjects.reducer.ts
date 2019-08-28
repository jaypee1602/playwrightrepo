import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {RefObject} from '@app/core/models/refObject.model';
import {RefObjActions} from './refObjects.actions';

export interface RefObjectsState extends EntityState<RefObject> {
  rootId: number;
};
export const adapter: EntityAdapter<RefObject> = createEntityAdapter<RefObject>();
export const initialState: RefObjectsState = adapter.getInitialState({
  rootId: null
});

const reducer = createReducer(
  initialState,
  // on(RefObjActions.RefObjLoad, (state, {refRootId}) => ({...state, rootId: refRootId})),
  // on(RefObjActions.RefObjLoadSuccess, (state, {refObject}) => {
  //   const refObjects = [];
  //   flat(refObject, refObjects);
  //   console.log(refObjects);
  //   return adapter.upsertMany(refObjects, state);
  // })
  on(RefObjActions.RefObjLoad, (state) => ({...state, isLoading: true})),
  on(RefObjActions.RefObjLoadSuccess, (state, {refObjects}) =>
    adapter.upsertMany(refObjects, {...state, isLoading: false})
  ),
  on(RefObjActions.CreateRefObjectSuccess, (state, {refObject}) =>
    adapter.upsertOne(refObject, {...state})
  ),
  on(RefObjActions.UpdateRefObjectSuccess, (state, {refObject}) =>
    adapter.upsertOne(refObject, {...state})
  ),
  on(RefObjActions.DeleteRefObjectSuccess, (state, {id}) =>
    adapter.removeOne(id, state)
  ),
);

// function flat(refObj, arr) {
//   // Mock API;
//   refObj.id = refObj.id || Math.random() * 1000 >>> 0;
//   arr.push({
//       ...refObj,
//       children: refObj.children.map(child => flat(child, arr))
//     }
//   );
//   return refObj.id;
// }

export function RefObjectsReducer(state: RefObjectsState, action: Action) {
  return reducer(state, action);
}

export const RefObjectsSelectors = adapter.getSelectors();

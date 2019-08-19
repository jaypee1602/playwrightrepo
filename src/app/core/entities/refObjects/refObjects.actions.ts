import {createAction, props} from '@ngrx/store';
import {RefObject} from '@app/core/models';

export const RefObjLoad = createAction(
  '[RefObjects API] Load RefObjects',
  props<{ refRootId: number }>()
);

export const RefObjLoadSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  props<{ refObject: RefObject }>()
);

export const RefObjLoadFail = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: any }>()
);

export const RefObjectsUpdate = createAction(
  '[RefObjects API] Update RefObjects tree',
  props<{ refObject: RefObject }>()
);

export const RefObjActions = {
  RefObjLoad, RefObjLoadSuccess, RefObjLoadFail, RefObjectsUpdate
};

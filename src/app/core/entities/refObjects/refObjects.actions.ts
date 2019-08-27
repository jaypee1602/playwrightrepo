import {createAction, props} from '@ngrx/store';
import {RefObject} from '@app/core/models';

export const RefObjLoad = createAction(
  '[RefObjects API] Load RefObjects',
  props<{ refRootId: number }>()
);

export const RefObjLoadSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  // props<{ refObject: RefObject }>()
  props<{ refObjects: RefObject[] }>()
);

export const RefObjLoadFail = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: any }>()
);

export const RefObjectsUpdate = createAction(
  '[RefObjects API] Update RefObjects tree',
  props<{ refObject: RefObject }>()
);

export const CreateRefObj = createAction(
  '[RefObjects API] Create RefObject',
  props<{ refObject: RefObject }>()
);

export const CreateRefObjSuccess = createAction(
  '[RefObjects API] Created RefObject Successfully',
  props<{ refObject: RefObject }>()
);

export const CreateRefObjFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: any }>()
);

export const RefObjActions = {
  RefObjLoad, RefObjLoadSuccess, RefObjLoadFail, RefObjectsUpdate,
  CreateRefObj, CreateRefObjSuccess, CreateRefObjFail
};

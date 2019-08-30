import {createAction, props} from '@ngrx/store';
import {RefObject} from '@app/core/models';

export const RefObjLoad = createAction(
  '[RefObjects API] Load RefObjects',
  props<{ refRootId: number }>()
);

export const RefObjLoadSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  // props<{ refObject: RefObject }>()
  props<{ refObjects: any[] }>()
);

export const RefObjLoadFail = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: any }>()
);

export const RefObjectsUpdate = createAction(
  '[RefObjects API] Update RefObjects tree',
  props<{ refObject: any }>()
);

export const CreateRefObject = createAction(
  '[RefObjects API] Create RefObject',
  props<{ refObject: any }>()
);

export const CreateRefObjectSuccess = createAction(
  '[RefObjects API] Created RefObject Successfully',
  props<{ refObject: any }>()
);

export const CreateRefObjectFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: any }>()
);

export const UpdateRefObject = createAction(
  '[RefObjects API] Update RefObject',
  props<{ refObject: any }>()
);

export const UpdateRefObjectSuccess = createAction(
  '[RefObjects API] Updated RefObject Successfully',
  props<{ refObject: any }>()
);

export const UpdateRefObjectFail = createAction(
  '[RefObjects API] Created RefObject Failed',
  props<{ error: any }>()
);

export const DeleteRefObject = createAction(
  '[RefObjects API] Delete RefObject',
  props<{ id: number }>()
);

export const DeleteRefObjectSuccess = createAction(
  '[RefObjects API] Deleted RefObject Successfully',
  props<{ id: number, successMessage: string }>()
);

export const DeleteRefObjectFail = createAction(
  '[RefObjects API] Deleted RefObject Failed',
  props<{ error: any }>()
);

export const RefObjActions = {
  RefObjLoad, RefObjLoadSuccess, RefObjLoadFail, RefObjectsUpdate,
  CreateRefObject, CreateRefObjectSuccess, CreateRefObjectFail,
  UpdateRefObject, UpdateRefObjectSuccess, UpdateRefObjectFail,
  DeleteRefObject, DeleteRefObjectSuccess, DeleteRefObjectFail
};

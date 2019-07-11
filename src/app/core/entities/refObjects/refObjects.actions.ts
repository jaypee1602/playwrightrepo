import { createAction, props } from '@ngrx/store';
import { RefObject } from '@app/core/models';

export const RefObjLoad = createAction(
  '[RefObjects API] Load RefObjects',
  props<{ refRootId: string | number }>()
);

export const RefObjLoadSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  props<{ refObject: RefObject }>()
);

export const RefObjLoadFail = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: any }>()
);

export const RefObjActions = {
  RefObjLoad, RefObjLoadSuccess, RefObjLoadFail
}

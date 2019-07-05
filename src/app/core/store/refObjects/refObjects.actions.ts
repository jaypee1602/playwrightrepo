import { createAction, props } from '@ngrx/store';
import { RefObject } from '../../models/refObject.model';

export const loadRefObjects = createAction(
  '[RefObjects API] Load RefObjects',
  props<{ refRootId: string | number }>()
);

export const loadRefObjectsSuccess = createAction(
  '[RefObjects API] Loaded RefObjects Successfully',
  props<{ refObject: RefObject }>()
);

export const loadRefObjectsFailure = createAction(
  '[RefObjects API] Loaded RefObjects Failed',
  props<{ error: any }>()
);



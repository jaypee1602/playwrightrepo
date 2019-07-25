import {createAction, props} from '@ngrx/store';
import {InformationUnit} from '@app/core/models';

export const loadInformationUnits = createAction(
  '[UnifiedProcessView] fetch Info units '
);

export const loadInformationUnitsSuccess = createAction(
  '[UnifiedProcessView] fetch Info units success ',
  props<{ infoUnitsIds: number[] }>()
);

export const selectInformationUnit = createAction(
  '[UnifiedProcessView] select infoUnit ',
  props<{ id: number }>()
);

export const selectNextInformationUnit = createAction(
  '[UnifiedProcessView] select next infoUnit ',
  props<{ order: -1 | 1 }>()
);

export const deleteInformationUnit = createAction(
  '[UnifiedProcessView] delete infoUnit ',
  props<{ infoUnit: InformationUnit}>()
);

export const deleteInformationUnitSuccess = createAction(
  '[UnifiedProcessView] delete infoUnit success',
  props<{ id: number }>()
);

export const uploadFile = createAction(
  '[UnifiedProcessView] uploadFile',
  props<{ uploadData: any }>()
);

export const uploadFileSuccess = createAction(
  '[UnifiedProcessView] uploadFile success',
  props<{ successMessage: string }>()
);

export const uploadFileFail = createAction(
  '[UnifiedProcessView] uploadFiles fail',
  props<{ error: any }>()
);

export const forwardInfoUnit = createAction(
  '[UnifiedProcessView] forward infoUnit',
  props<{ infoUnit: InformationUnit}>()
);

export const saveInfoUnit = createAction(
  '[UnifiedProcessView] save infoUnit',
  props<{ infoUnit: InformationUnit}>()
);

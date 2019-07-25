import {createAction, props} from '@ngrx/store';
import {InformationUnit} from '@app/core/models';

export const InfoUnitsLoad = createAction(
  '[InformationUnits API] Load',
  props<{ min: number, max: number }>()
);

export const InfoUnitsLoadSuccess = createAction(
  '[InformationUnits API] Loaded Successfully',
  props<{ infoUnits: InformationUnit[] }>()
);

export const InfoUnitsLoadFail = createAction(
  '[InformationUnits API] Loaded Failed',
  props<{ error: any }>()
);

export const InfoUnitDelete = createAction(
  '[InformationUnits API] Delete',
  props<{ id: number }>()
);

export const InfoUnitsDeleteSuccess = createAction(
  '[InformationUnits API] Deleted Successfully',
  props<{ id: number, successMessage: string }>()
);

export const InfoUnitsDeleteFail = createAction(
  '[InformationUnits API] Deleted Failed',
  props<{ error: any }>()
);

export const InfoUnitUpdate = createAction(
  '[InformationUnits API] Update',
  props<{ infoUnit: Partial<InformationUnit> }>()
);

export const InfoUnitsUpdateSuccess = createAction(
  '[InformationUnits API] Update Successfully',
  props<{ infoUnit: InformationUnit, successMessage: string }>()
);

export const InfoUnitsUpdateFail = createAction(
  '[InformationUnits API] Update Failed',
  props<{ error: any }>()
);


export const InfoUnitsActions = {
  InfoUnitsLoad, InfoUnitsLoadSuccess, InfoUnitsLoadFail,
  InfoUnitDelete, InfoUnitsDeleteSuccess, InfoUnitsDeleteFail,
  InfoUnitUpdate, InfoUnitsUpdateSuccess, InfoUnitsUpdateFail
};

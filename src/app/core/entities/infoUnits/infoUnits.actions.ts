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
  '[InformationUnits Entity] Delete',
  props<{ id: number }>()
);

export const InfoUnitUpdate = createAction(
  '[InformationUnits Entity] Update',
  props<{ infoUnit: InformationUnit }>()
);


export const InfoUnitsActions = {
  InfoUnitsLoad, InfoUnitsLoadSuccess, InfoUnitsLoadFail,
  InfoUnitDelete,
  InfoUnitUpdate,
};

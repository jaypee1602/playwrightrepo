import {createAction, props} from '@ngrx/store';
import {InformationUnit} from '../../models';


export const loadInfoUnits = createAction(
  '[InformationUnits API] Load InfoUnits'
);

export const loadInfoUnitsSuccess = createAction(
  '[InformationUnits API] Load InfoUnits Success',
  props<{ infoUnits: InformationUnit[] }>()
);

export const loadInfoUnitsFail = createAction(
  '[InformationUnits API] Load InfoUnits Fail',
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

export const InfoUnitStatusBumped = createAction(
  '[InformationUnits Entity] Status Bumped',
  props<{ infoUnit: InformationUnit }>()
);


export const InfoUnitsActions = {
  loadInfoUnits,
  loadInfoUnitsSuccess,
  loadInfoUnitsFail,
  InfoUnitDelete,
  InfoUnitUpdate,
  InfoUnitStatusBumped,
};

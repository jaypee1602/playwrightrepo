import {createAction, props} from '@ngrx/store';
import {InformationUnit} from '../../models';

export const InfoUnitsLoad = createAction(
  '[InformationUnits API] Loaded Successfully',
  props<{ infoUnits: InformationUnit[] }>()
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
  InfoUnitsLoad,
  InfoUnitDelete,
  InfoUnitUpdate,
  InfoUnitStatusBumped,
};

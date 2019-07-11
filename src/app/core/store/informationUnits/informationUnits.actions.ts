import { createAction, props } from '@ngrx/store';
import { InformationUnit } from '../../models/informationUnit.model';

export const loadInformationUnits = createAction(
  '[InformationUnits API] Load ',
  props<{ min: number, max: number }>()
);

export const loadInformationUnitsSuccess = createAction(
  '[InformationUnits API] Loaded Successfully',
  props<{ informationUnits: InformationUnit[] }>()
);

export const loadInformationUnitsFailure = createAction(
  '[InformationUnits API] Loaded Failed',
  props<{ error: any }>()
);

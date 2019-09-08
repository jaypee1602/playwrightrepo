import {createAction, props} from '@ngrx/store';

export const loadInformationUnits = createAction(
  '[Matching] fetch Info units'
);

export const loadInformationUnitsSuccess = createAction(
  '[Matching] fetch Info units success',
  props<{ infoUnitsIds: number[] }>()
);

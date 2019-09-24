import {createAction, props} from '@ngrx/store';

export const loadInformationUnits = createAction(
  '[Matching] fetch Info units'
);

export const loadInformationUnitsSuccess = createAction(
  '[Matching] fetch Info units success',
  props<{ infoUnitsIds: number[] }>()
);

export const createMatching = createAction(
  '[Matching API] create matching',
  props<{ informationUnitIds: number[], transactionIds: number[] }>()
);

export const createMatchingSuccess = createAction(
  '[Matching API] create matching successfully'
);

export const createMatchingFail = createAction(
  '[Matching API] create matching failed',
  props<{ error: any }>()
);

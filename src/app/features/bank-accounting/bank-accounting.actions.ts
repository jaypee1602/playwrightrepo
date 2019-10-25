import {createAction, props} from '@ngrx/store';
import {InformationUnit} from '@app/core/models';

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

export const loadInformationUnit = createAction(
  '[InformationUnits API] fetch Info unit',
  props<{ id: number }>()
);

export const loadInformationUnitSuccess = createAction(
  '[InformationUnits API] fetch Info unit success',
  props<{ infoUnitForPay: InformationUnit }>()
);

export const loadInformationUnitFail = createAction(
  '[InformationUnits API] fetch Info unit fail',
  props<{ error: any }>()
);

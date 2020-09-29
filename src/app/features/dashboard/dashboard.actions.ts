import {createAction, props} from '@ngrx/store';
import {InformationUnit} from '@app/core/models';

export const loadInformationUnits = createAction(
  '[InformationUnits API] Fetch Info Units'
);

export const loadInformationUnitsSuccess = createAction(
  '[InformationUnits API] Fetch Info Units Success',
  props<{ infoUnits: InformationUnit[] }>()
);

export const loadInformationUnitsFail = createAction(
  '[InformationUnits API] Fetch Info Units Fail',
  props<{ error: any }>()
);

export const BatchTotalAmountAccounts = createAction(
  '[RefObjects API] Load Total Amount Accounts',
  props<{ refObjectIds: number[] }>()
);

export const BatchTotalAmountAccountsSuccess = createAction(
  '[RefObjects API] Load Total Amount Accounts Success',
  props<{ totalAmountAccounts: any }>()
);

export const BatchTotalAmountAccountsFail = createAction(
  '[RefObjects API] Load Total Amount Accounts Fail',
  props<{ error: any }>()
);

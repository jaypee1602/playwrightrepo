import {createAction, props} from '@ngrx/store';
import {Partner} from '@app/core/models';

export const CreditorsLoad = createAction(
  '[Creditors API] Load Creditors'
);

export const CreditorsLoadSuccess = createAction(
  '[Creditors API] Loaded Creditors Successfully',
  props<{ partners: Partner[] }>()
);

export const CreditorsLoadFail = createAction(
  '[Creditors API] Loaded Creditors Failed',
  props<{ error: any }>()
);

export const UpsertCreditor = createAction(
  '[Creditors API] Create/Update Creditor',
  props<{ partner: Partner }>()
);

export const UpsertCreditorSuccess = createAction(
  '[Creditors API] Create/Update Creditor Successfully',
  props<{ partner: Partner }>()
);

export const UpsertCreditorFail = createAction(
  '[Creditors API] Create/Update Creditor Failed',
  props<{ error: any }>()
);

export const DeleteCreditor = createAction(
  '[Creditors API] Delete',
  props<{ id: number }>()
);

export const DeleteCreditorSuccess = createAction(
  '[Creditors API] Deleted Successfully',
  props<{ id: number, successMessage: string }>()
);

export const DeleteCreditorFail = createAction(
  '[Creditors API] Deleted Failed',
  props<{ error: any }>()
);

export const CreditorsActions = {
  CreditorsLoad, CreditorsLoadSuccess, CreditorsLoadFail,
  UpsertCreditor, UpsertCreditorSuccess, UpsertCreditorFail,
  DeleteCreditor, DeleteCreditorSuccess, DeleteCreditorFail,
};

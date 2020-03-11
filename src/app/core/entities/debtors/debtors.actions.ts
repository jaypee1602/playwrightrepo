import {createAction, props} from '@ngrx/store';
import {Partner} from '@app/core/models';

export const DebtorsLoad = createAction(
  '[Debtors API] Load Debtors'
);

export const DebtorsLoadSuccess = createAction(
  '[Debtors API] Loaded Debtors Successfully',
  props<{ partners: Partner[] }>()
);

export const DebtorsLoadFail = createAction(
  '[Debtors API] Loaded Debtors Failed',
  props<{ error: any }>()
);

export const UpsertDebtor = createAction(
  '[Debtors API] Create/Update Debtor',
  props<{ partner: Partner }>()
);

export const UpsertDebtorSuccess = createAction(
  '[Debtors API] Create/Update Debtor Successfully',
  props<{ partner: Partner }>()
);

export const UpsertDebtorFail = createAction(
  '[Debtors API] Create/Update Debtor Failed',
  props<{ error: any }>()
);

export const DeleteDebtor = createAction(
  '[Debtors API] Delete',
  props<{ id: number }>()
);

export const DeleteDebtorSuccess = createAction(
  '[Debtors API] Deleted Successfully',
  props<{ id: number, successMessage: string }>()
);

export const DeleteDebtorFail = createAction(
  '[Debtors API] Deleted Failed',
  props<{ error: any }>()
);

export const DebtorsActions = {
  DebtorsLoad, DebtorsLoadSuccess, DebtorsLoadFail,
  UpsertDebtor, UpsertDebtorSuccess, UpsertDebtorFail,
  DeleteDebtor, DeleteDebtorSuccess, DeleteDebtorFail,
};

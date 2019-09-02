import {createAction, props} from '@ngrx/store';

export const PaymentsLoad = createAction(
  '[Payments API] Load Payments'
);

export const PaymentsLoadSuccess = createAction(
  '[Payments API] Loaded Payments Successfully',
  props<{ payments: any[] }>()
);

export const PaymentsLoadFail = createAction(
  '[Payments API] Loaded Payments Failed',
  props<{ error: any }>()
);

export const UpsertPayment = createAction(
  '[Payments API] Create/Update Payment',
  props<{ payment: any }>()
);

export const UpsertPaymentSuccess = createAction(
  '[Payments API] Create/Update Payment Successfully',
  props<{ payment: any }>()
);

export const UpsertPaymentFail = createAction(
  '[Payments API] Create/Update Payment Failed',
  props<{ error: any }>()
);

export const DeletePayment = createAction(
  '[Payments API] Delete',
  props<{ id: number }>()
);

export const DeletePaymentSuccess = createAction(
  '[Payments API] Deleted Successfully',
  props<{ id: number, successMessage: string }>()
);

export const DeletePaymentFail = createAction(
  '[Payments API] Deleted Failed',
  props<{ error: any }>()
);

export const PaymentsActions = {
  PaymentsLoad, PaymentsLoadSuccess, PaymentsLoadFail,
  UpsertPayment, UpsertPaymentSuccess, UpsertPaymentFail,
  DeletePayment, DeletePaymentSuccess, DeletePaymentFail
};

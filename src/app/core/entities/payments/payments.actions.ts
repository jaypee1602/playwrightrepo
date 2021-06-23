import { createAction, props } from '@ngrx/store';
import { PaymentAccount } from '@app/core/models';

export const PaymentsLoad = createAction('[Payments API] Load Payments');

export const PaymentsLoadSuccess = createAction(
  '[Payments API] Loaded Payments Successfully',
  props<{ payments: any[] }>(),
);

export const PaymentsLoadFail = createAction(
  '[Payments API] Loaded Payments Failed',
  props<{ error: any }>(),
);

export const UpdatePayment = createAction(
  '[Payments API] Update Payment',
  props<{ id: number; aliasName: string; refObjectId: number }>(),
);

export const UpdatePaymentSuccess = createAction(
  '[Payments API] Update Payment Successfully',
  props<{ payment: any }>(),
);

export const UpdatePaymentFail = createAction(
  '[Payments API] Update Payment Failed',
  props<{ error: any }>(),
);

export const BatchPaymentsUpdate = createAction(
  '[Payments API] Batch Payment Accounts Update',
  props<{ payments: Partial<PaymentAccount>[] }>(),
);

export const BatchPaymentsUpdateSuccess = createAction(
  '[Payments API] Batch Payment Accounts Update Success',
  props<{ payments: PaymentAccount[] }>(),
);

export const BatchPaymentsUpdateFail = createAction(
  '[Payments API] Batch Payment Accounts Update Fail',
  props<{ error: any }>(),
);

export const PaymentsActions = {
  PaymentsLoad,
  PaymentsLoadSuccess,
  PaymentsLoadFail,
  UpdatePayment,
  UpdatePaymentSuccess,
  UpdatePaymentFail,
  BatchPaymentsUpdate,
  BatchPaymentsUpdateSuccess,
  BatchPaymentsUpdateFail,
};

import { createAction, props } from '@ngrx/store';
import { BankAccount } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const PaymentsLoad = createAction('[Payments API] Load Payments');

export const PaymentsLoadSuccess = createAction(
  '[Payments API] Loaded Payments Successfully',
  props<{ payments: BankAccount[] }>(),
);

export const PaymentsLoadFail = createAction(
  '[Payments API] Loaded Payments Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const UpdatePayment = createAction(
  '[Payments API] Update Payment',
  props<{ id: number; aliasName: string; refObjectId: number; customOverdraftLimit: number }>(),
);

export const UpdatePaymentSuccess = createAction(
  '[Payments API] Update Payment Successfully',
  props<{ payment: BankAccount }>(),
);

export const UpdatePaymentFail = createAction(
  '[Payments API] Update Payment Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const BatchPaymentsUpdate = createAction(
  '[Payments API] Batch Payment Accounts Update',
  props<{ payments: Partial<BankAccount>[] }>(),
);

export const BatchPaymentsUpdateSuccess = createAction(
  '[Payments API] Batch Payment Accounts Update Success',
  props<{ payments: BankAccount[] }>(),
);

export const BatchPaymentsUpdateFail = createAction(
  '[Payments API] Batch Payment Accounts Update Fail',
  props<{ error: HttpErrorResponse }>(),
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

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

export const PaymentsActions = {
  PaymentsLoad, PaymentsLoadSuccess, PaymentsLoadFail
};

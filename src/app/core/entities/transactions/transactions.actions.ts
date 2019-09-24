import {createAction, props} from '@ngrx/store';

export const TransactionsLoad = createAction(
  '[Transactions API] Load Transactions',
  props<{ paymentId: number }>()
);

export const TransactionsLoadSuccess = createAction(
  '[Transactions API] Loaded Transactions Successfully',
  props<{ payments: any[] }>()
);

export const TransactionsLoadFail = createAction(
  '[Transactions API] Loaded Transactions Failed',
  props<{ error: any }>()
);


export const TransactionsActions = {
  TransactionsLoad, TransactionsLoadSuccess, TransactionsLoadFail
};

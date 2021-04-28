import { createAction, props } from '@ngrx/store';
import { Paging } from '@app/core/models';

export const TransactionsLoad = createAction(
  '[Transactions API] Load Transactions',
  props<{ bankAccountIds: number[] | string[]; page: number; size: number }>(),
);

export const TransactionsLoadSuccess = createAction(
  '[Transactions API] Loaded Transactions Successfully',
  props<{ transactions: any[]; paging: Paging }>(),
);

export const TransactionsLoadFail = createAction(
  '[Transactions API] Loaded Transactions Failed',
  props<{ error: any }>(),
);

export const TransactionsActions = {
  TransactionsLoad,
  TransactionsLoadSuccess,
  TransactionsLoadFail,
};

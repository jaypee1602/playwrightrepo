import { createAction, props } from '@ngrx/store';
import { Paging, Transaction } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const TransactionsLoad = createAction(
  '[Transactions API] Load Transactions',
  props<{
    bankAccountIds: number | number[];
    page?: number;
    size?: number;
    sortProperty?: string;
    sortDirection?: string;
    status?: number;
    fromDate?: string;
  }>(),
);

export const TransactionsLoadByRefObjectBankAccountIds = createAction(
  '[Transactions API] Load Transactions By RefObject Bank AccountIds',
  props<{
    bankAccountIds?: number | number[];
    page?: number;
    size?: number;
    sortProperty?: string;
    sortDirection?: string;
    status?: number;
    fromDate?: string;
  }>(),
);

export const TransactionsLoadSuccess = createAction(
  '[Transactions API] Loaded Transactions Successfully',
  props<{ transactions: Transaction[]; paging?: Paging }>(),
);

export const TransactionsLoadFail = createAction(
  '[Transactions API] Loaded Transactions Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const ClearTransactionsState = createAction('[Transactions API] Clear Transaction State');

export const TransactionsActions = {
  TransactionsLoad,
  TransactionsLoadFail,
  ClearTransactionsState,
  TransactionsLoadSuccess,
  TransactionsLoadByRefObjectBankAccountIds,
};

import { createAction, props } from '@ngrx/store';
import { CashBookTransaction, CreatePaymentData, Payment } from '@app/core/models';
import { HttpErrorResponse } from '@angular/common/http';

export const createMatching = createAction(
  '[Matching API] create matching',
  props<{ informationUnitIds: number[]; transactionIds: number[]; differenceAction?: string }>(),
);

export const createMatchingSuccess = createAction('[Matching API] created matching successfully');

export const createMatchingFail = createAction(
  '[Matching API] create matching failed',
  props<{ error: HttpErrorResponse }>(),
);

export const createTransaction = createAction(
  '[CashBook API] create CashBook Transaction',
  props<{ cashBookTransaction: Partial<CashBookTransaction>; cashBookId: number }>(),
);

export const createTransactionSuccess = createAction(
  '[CashBook API] create CashBook Transaction success',
  props<{ cashBookTransaction: CashBookTransaction }>(),
);

export const createTransactionFail = createAction(
  '[CashBook API] create CashBook Transaction fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadCashBookTransactions = createAction(
  '[CashBook API] fetch CashBook Transaction',
  props<{ cashBookId: number }>(),
);

export const loadCashBookTransactionsSuccess = createAction(
  '[CashBook API] fetch CashBook Transaction success',
  props<{ cashBookTransactions: CashBookTransaction[] }>(),
);

export const loadCashBookTransactionsFail = createAction(
  '[CashBook API] fetch CashBook Transaction fail',
  props<{ error: HttpErrorResponse }>(),
);

export const createPayment = createAction(
  '[Payments API] Create Payment',
  props<{ finApiBankAccountId: number; payments: CreatePaymentData[] }>(),
);

export const createPaymentSuccess = createAction('[Payments API] Create Payment Succss');

export const createPaymentFail = createAction(
  '[Payments API] Create Payment Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const getPayments = createAction('[Payments API] Get Payments');

export const getPaymentsSuccess = createAction(
  '[Payments API] Get Payments Success',
  props<{ payments: Payment[] }>(),
);

export const getPaymentsFail = createAction(
  '[Payments API] Get Payments Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadBankData = createAction(
  '[Pay InfoUnit page / Banks API] Load Bank Data',
  props<{ id: number | string }>(),
);

export const loadBankDataSuccess = createAction('[Pay InfoUnit page / Banks API] Load Bank Data Success');

export const loadBankDataFail = createAction(
  '[Pay InfoUnit page / Banks API] Load Bank Data Fail',
  props<{ error: HttpErrorResponse }>(),
);

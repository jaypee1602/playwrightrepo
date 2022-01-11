import { createAction, props } from '@ngrx/store';
import {
  CashBookTransaction,
  Payment,
  Transaction,
  PaymentInstance,
  PaymentPositions,
} from '@app/core/models';
import { HttpErrorResponse } from '@angular/common/http';

export const createTransaction = createAction(
  '[CashBook API] Create CashBook Transaction',
  props<{ cashBookTransaction: Partial<CashBookTransaction>; cashBookId: number }>(),
);

export const createTransactionSuccess = createAction(
  '[CashBook API] Create CashBook Transaction Success',
  props<{ cashBookTransaction: CashBookTransaction }>(),
);

export const createTransactionFail = createAction(
  '[CashBook API] Create CashBook Transaction Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadCashBookTransactions = createAction(
  '[CashBook API] Load CashBook Transactions',
  props<{ cashBookId: number }>(),
);

export const loadCashBookTransactionsSuccess = createAction(
  '[CashBook API] Load CashBook Transactions Success',
  props<{ cashBookTransactions: CashBookTransaction[] }>(),
);

export const loadCashBookTransactionsFail = createAction(
  '[CashBook API] Load CashBook Transactions Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const createPayment = createAction(
  '[Payments API] Create Payment',
  props<{ finApiBankAccountId: number; positions: PaymentPositions[] }>(),
);

export const createPaymentSuccess = createAction('[Payments API] Create Payment Success');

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

export const loadAssignedTransaction = createAction(
  '[Transaction Assigns API] Get JournalEntry By Id',
  props<{ id: number }>(),
);

export const loadAssignedTransactionSuccess = createAction(
  '[Transaction Assigns API] Get JournalEntry By Id Success',
  props<{ assignedTransaction: Transaction }>(),
);

export const loadAssignedTransactionFail = createAction(
  '[Transaction Assigns API] Get JournalEntry By Id Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadPaymentInstances = createAction(
  '[InformationUnits API] Load Payment Instances',
  props<{ refObjectId: number }>(),
);

export const loadPaymentInstancesSuccess = createAction(
  '[InformationUnits API] Load Payment Instances Success',
  props<{ paymentInstances: PaymentInstance[] }>(),
);

export const loadPaymentInstancesFail = createAction(
  '[InformationUnits API] Load Payment Instances Fail',
  props<{ error: HttpErrorResponse }>(),
);

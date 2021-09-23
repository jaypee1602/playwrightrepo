import { createAction, props } from '@ngrx/store';
import { CashBookTransaction, CreatePaymentData, JournalEntry, Payment, Transaction } from '@app/core/models';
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
  props<{ finApiBankAccountId: number; payments: CreatePaymentData[] }>(),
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

export const loadMatchingTransactions = createAction(
  '[CashBook API] Load Matching Transaction',
  props<{ transactionIds: number[] }>(),
);

export const loadMatchingTransactionsSuccess = createAction(
  '[Matching API] Load Matching Transaction Success',
  props<{ transactions: Transaction[] }>(),
);

export const loadMatchingTransactionsFail = createAction(
  '[Matching API] Load Matching Transaction Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const getAssignedTransaction = createAction(
  '[Transaction Assigns API] Get JournalEntry By Id',
  props<{ id: number }>(),
);

export const getAssignedTransactionSuccess = createAction(
  '[Transaction Assigns API] Get JournalEntry By Id Success',
  props<{ assignedTransaction: Transaction }>(),
);

export const getAssignedTransactionFail = createAction(
  '[Transaction Assigns API] Get JournalEntry By Id Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const getAssignedJournalEntry = createAction(
  '[Journal Entries API] Get Assigned Journal Entry',
  props<{ id: number }>(),
);

export const getAssignedJournalEntrySuccess = createAction(
  '[Journal Entries API] Get Assigned Journal Entry Success',
  props<{ assignedJournalEntry: JournalEntry }>(),
);

export const getAssignedJournalEntryFail = createAction(
  '[Journal Entries API] Get Assigned Journal Entry Fail',
  props<{ error: HttpErrorResponse }>(),
);

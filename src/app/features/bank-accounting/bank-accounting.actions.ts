import {createAction, props} from '@ngrx/store';
import {CashBookTransaction} from '@app/core/models';

export const loadInformationUnits = createAction(
  '[InformationUnits API] Fetch Information Units'
);

export const loadInformationUnitsSuccess = createAction(
  '[InformationUnits API] Fetch Information Units Success'
);

export const loadInformationUnitsFail = createAction(
  '[InformationUnits API] Fetch Info Units Fail',
  props<{ error: any }>()
);

export const createMatching = createAction(
  '[Matching API] create matching',
  props<{ informationUnitIds: number[], transactionIds: number[] }>()
);

export const createMatchingSuccess = createAction(
  '[Matching API] created matching successfully'
);

export const createMatchingFail = createAction(
  '[Matching API] create matching failed',
  props<{ error: any }>()
);

export const createTransaction = createAction(
  '[CashBook API] create CashBook Transaction',
  props<{ cashBookTransaction: any, cashBookId: number }>()
);

export const createTransactionSuccess = createAction(
  '[CashBook API] create CashBook Transaction success',
  props<{ cashBookTransactions: CashBookTransaction[] }>()
);

export const createTransactionFail = createAction(
  '[CashBook API] create CashBook Transaction fail',
  props<{ error: any }>()
);

export const loadCashBookTransactions = createAction(
  '[CashBook API] fetch CashBook Transaction',
  props<{ cashBookId: number }>()
);

export const loadCashBookTransactionsSuccess = createAction(
  '[CashBook API] fetch CashBook Transaction success',
  props<{ cashBookTransactions: CashBookTransaction[] }>()
);

export const loadCashBookTransactionsFail = createAction(
  '[CashBook API] fetch CashBook Transaction fail',
  props<{ error: any }>()
);

export const createPayment = createAction(
  '[Payments API] Create Payment',
  props<{ finApiBankAccountId: number, payments: any[] }>()
);

export const createPaymentFail = createAction(
  '[Payments API] Create Payment Fail',
  props<{ error: any }>()
);

export const getPayments = createAction(
  '[Payments API] Get Payments',
);

export const getPaymentsSuccess = createAction(
  '[Payments API] Get Payments Success',
  props<{ payments: any[] }>()
);

export const getPaymentsFail = createAction(
  '[Payments API] Get Payments Fail',
  props<{ error: any }>()
);

export const loadBankData = createAction(
  '[Pay InfoUnit page / Banks API] Load Bank Data',
  props<{ id: number }>()
);

export const loadBankDataSuccess = createAction(
  '[Pay InfoUnit page / Banks API] Load Bank Data Success'
);

export const loadBankDataFail = createAction(
  '[Pay InfoUnit page / Banks API] Load Bank Data Fail',
  props<{ error: any }>()
);

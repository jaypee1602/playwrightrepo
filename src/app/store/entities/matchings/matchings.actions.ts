import { createAction, props } from '@ngrx/store';
import { Matching, Transaction } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';
import { MatchingDifferenceAction } from '@app/shared/constants';

export const CreateMatching = createAction(
  '[Matching API] Create Matching',
  props<{
    paymentInstanceIds: number[];
    transactionIds: number[];
    refObjectId: number;
    bankAccountIds: number | number[];
    differenceAction?: MatchingDifferenceAction;
  }>(),
);

export const CreateMatchingSuccess = createAction(
  '[Matching API] Create Matching Success',
  props<{ matching: Matching; refObjectId?: number; bankAccountIds?: number | number[] }>(),
);

export const CreateMatchingFail = createAction(
  '[Matching API] Create Matching Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const UpdateMatching = createAction(
  '[Matching API] Update Matching',
  props<{
    matchingId: number;
    paymentInstanceIds: number[];
    transactionIds: number[];
    bankAccountIds: number | number[];
    differenceAction?: MatchingDifferenceAction;
  }>(),
);

export const LoadMatchings = createAction('[Matching API] Load Matchings');

export const LoadMatchingsSuccess = createAction(
  '[Matching API] Load Matchings Success',
  props<{ matchings: Matching[] }>(),
);

export const LoadMatchingsFail = createAction(
  '[Matching API] Load Matchings Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteMatching = createAction(
  '[Matching API] Delete Matching',
  props<{ id: number; refObjectId: number }>(),
);

export const DeleteMatchingSuccess = createAction(
  '[Matching API] Delete Matching Success',
  props<{ id: number; refObjectId: number }>(),
);

export const DeleteMatchingFail = createAction(
  '[Matching API] Delete Matching Fail',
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

export const ClearMatchingsState = createAction('[Matching API] Clear Matching State');

export const MatchingsActions = {
  LoadMatchings,
  LoadMatchingsSuccess,
  LoadMatchingsFail,
  CreateMatching,
  UpdateMatching,
  CreateMatchingSuccess,
  CreateMatchingFail,
  DeleteMatching,
  DeleteMatchingSuccess,
  DeleteMatchingFail,
  loadMatchingTransactions,
  loadMatchingTransactionsSuccess,
  loadMatchingTransactionsFail,
  ClearMatchingsState,
};

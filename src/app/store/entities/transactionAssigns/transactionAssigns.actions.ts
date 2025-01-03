import { createAction, props } from '@ngrx/store';
import { TransactionAssign, TransactionAssignCreate, TransactionStatus } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const LoadTransactionAssigns = createAction('[Transaction Assigns API] Load Transaction Assigns');

export const LoadTransactionAssignsSuccess = createAction(
  '[Transaction Assigns API] Load Transactions Assigns Success',
  props<{ transactionAssigns: TransactionAssign[] }>(),
);

export const LoadTransactionAssignsFail = createAction(
  '[Transaction Assigns API] Load Transactions Assigns Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateTransactionAssign = createAction(
  '[Transaction Assigns API] Create Transaction Assign',
  props<{ createTransactionAssign: TransactionAssignCreate; transactionStatus?: TransactionStatus }>(),
);

export const CreateTransactionAssignSuccess = createAction(
  '[Transaction Assigns API] Create Transaction Assign Success',
  props<{ transactionAssign: TransactionAssign; transactionStatus?: TransactionStatus }>(),
);

export const CreateTransactionAssignFail = createAction(
  '[CashBook API] Create Transaction Assign Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteTransactionAssign = createAction(
  '[Transaction Assigns API] Delete Transaction Assign',
  props<{ id: number }>(),
);

export const DeleteTransactionAssignSuccess = createAction(
  '[Transaction Assigns API] Delete Transaction Assign Success',
  props<{ id: number }>(),
);

export const DeleteTransactionAssignFail = createAction(
  '[Transaction Assigns API] Delete Transaction Assign Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const TransactionAssignsActions = {
  LoadTransactionAssigns,
  LoadTransactionAssignsSuccess,
  LoadTransactionAssignsFail,
  CreateTransactionAssign,
  CreateTransactionAssignSuccess,
  CreateTransactionAssignFail,
  DeleteTransactionAssign,
  DeleteTransactionAssignSuccess,
  DeleteTransactionAssignFail,
};

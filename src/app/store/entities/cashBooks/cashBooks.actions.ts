import { createAction, props } from '@ngrx/store';
import { CashBook } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const CashBooksLoad = createAction('[CashBooks API] Load CashBooks');

export const CashBooksLoadSuccess = createAction(
  '[CashBooks API] Loaded CashBooks Successfully',
  props<{ cashBooks: CashBook[] }>(),
);

export const CashBooksLoadFail = createAction(
  '[CashBooks API] Loaded CashBooks Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const UpsertCashBook = createAction(
  '[CashBooks API] Create/Upsert CashBook',
  props<{ cashBook: CashBook }>(),
);

export const UpsertCashBookSuccess = createAction(
  '[CashBooks API] Create/Upsert CashBook Successfully',
  props<{ cashBook: CashBook }>(),
);

export const UpsertCashBookFail = createAction(
  '[CashBooks API] Create/Upsert CashBook Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const CashBooksActions = {
  CashBooksLoad,
  CashBooksLoadSuccess,
  CashBooksLoadFail,
  UpsertCashBook,
  UpsertCashBookSuccess,
  UpsertCashBookFail,
};

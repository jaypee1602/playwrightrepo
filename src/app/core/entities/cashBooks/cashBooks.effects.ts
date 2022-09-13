import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { RefObjActions } from '@app/core/entities/refObjects';
import { CashBookApiService } from '@app/core/services/api/cash-book.api.service';
import { CashBooksActions } from './cashBooks.actions';

@Injectable()
export class CashBooksEffects {
  loadCashBooks$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CashBooksActions.CashBooksLoad),
      switchMap(() => this.cashBookApiService.getCashBooks()),
      map((cashBooks) => CashBooksActions.CashBooksLoadSuccess({ cashBooks })),
      catchError((error) => of(CashBooksActions.CashBooksLoadFail({ error }))),
    ),
  );

  upsertCashBook$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CashBooksActions.UpsertCashBook),
      switchMap(({ cashBook }) =>
        this.cashBookApiService.upsertCashBook(cashBook).pipe(
          map((newCashBook) => CashBooksActions.UpsertCashBookSuccess({ cashBook: newCashBook })),
          catchError((error) => of(CashBooksActions.UpsertCashBookFail({ error }))),
        ),
      ),
    ),
  );

  loadAccountsAfterAction$ = createEffect(() =>
    this.actions$.pipe(
      ofType(CashBooksActions.UpsertCashBookSuccess),
      map(({ cashBook }) =>
        RefObjActions.loadBookingAccounts({
          refObjectId: cashBook.refObjectId,
        }),
      ),
    ),
  );

  constructor(private actions$: Actions, private cashBookApiService: CashBookApiService) {}
}

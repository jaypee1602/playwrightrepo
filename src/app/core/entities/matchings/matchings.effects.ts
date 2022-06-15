import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import { Matching } from '@app/core/models';
import * as actions from './matchings.actions';

@Injectable()
export class MatchingsEffects {
  loadMatchings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadMatchings),
      switchMap(() =>
        this.apiService.getMatching().pipe(
          map((matchings: Matching[]) => actions.LoadMatchingsSuccess({ matchings })),
          catchError((error) => of(actions.LoadMatchingsFail({ error }))),
        ),
      ),
    ),
  );

  createMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateMatching),
      mergeMap(({ paymentInstanceIds, transactionIds, differenceAction, refObjectId }) =>
        this.apiService.createMatching({ paymentInstanceIds, transactionIds, differenceAction }).pipe(
          map((matching) => actions.CreateMatchingSuccess({ matching, refObjectId })),
          catchError((error) => of(actions.CreateMatchingFail({ error }))),
        ),
      ),
    ),
  );

  // updateMatching$ = createEffect(() =>
  //   this.actions$.pipe(
  //     ofType(actions.UpdateMatching),
  //     switchMap(({ matchingId, informationUnitIds, transactionIds, differenceAction }) =>
  //       this.apiService
  //         .updateMatching(matchingId, { informationUnitIds, transactionIds, differenceAction })
  //         .pipe(
  //           map((matching) => actions.CreateMatchingSuccess({ matching })),
  //           catchError((error) => of(actions.CreateMatchingFail({ error }))),
  //         ),
  //     ),
  //   ),
  // );

  deleteMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.DeleteMatching),
      mergeMap(({ id, refObjectId }) =>
        this.apiService.deleteMatching(id).pipe(
          map(() => actions.DeleteMatchingSuccess({ id, refObjectId })),
          catchError((error) => of(actions.DeleteMatchingFail({ error }))),
        ),
      ),
    ),
  );

  loadMatchingTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadMatchingTransactions),
      switchMap(({ transactionIds }) =>
        this.apiService.getBatchTransactions(transactionIds).pipe(
          map((transactions) => actions.loadMatchingTransactionsSuccess({ transactions })),
          catchError((error) => of(actions.loadMatchingTransactionsFail({ error }))),
        ),
      ),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}

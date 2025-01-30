import { Injectable } from '@angular/core';
import { Matching } from '@app/shared/models';
import { BankAccountsApiService, MatchingApiService } from '@app/shared/services/api';
import { PaymentInstanceGraphqlService } from '@app/shared/services/graphql/payment-instance.graphql.service';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { TransactionGraphqlService } from '@app/shared/services/graphql/transaction.graphql.service';
import * as actions from './matchings.actions';

@Injectable()
export class MatchingsEffects {
  constructor(
    private actions$: Actions,
    private bankAccountsApiService: BankAccountsApiService,
    private matchingApiService: MatchingApiService,
    private paymentInstanceGraphqlService: PaymentInstanceGraphqlService,
    private transactionGraphqlService: TransactionGraphqlService,
  ) {}

  public loadMatchings$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.LoadMatchings),
      switchMap(() =>
        this.matchingApiService.getMatching().pipe(
          map((matchings: Matching[]) => actions.LoadMatchingsSuccess({ matchings })),
          catchError((error) => of(actions.LoadMatchingsFail({ error }))),
        ),
      ),
    ),
  );

  public createMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CreateMatching),
      mergeMap(({ paymentInstanceIds, transactionIds, differenceAction, refObjectId, bankAccountIds }) =>
        this.matchingApiService.createMatching({ paymentInstanceIds, transactionIds, differenceAction }).pipe(
          map((matching) => {
            this.paymentInstanceGraphqlService.refetchPaymentInstancesForNotMatched();
            this.transactionGraphqlService.resetTransactionTable();
            return actions.CreateMatchingSuccess({ matching, refObjectId, bankAccountIds });
          }),
          catchError((error) => of(actions.CreateMatchingFail({ error }))),
        ),
      ),
    ),
  );

  public updateMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.UpdateMatching),
      switchMap(({ matchingId, paymentInstanceIds, transactionIds, differenceAction, bankAccountIds }) =>
        this.matchingApiService
          .updateMatching(matchingId, { paymentInstanceIds, transactionIds, differenceAction })
          .pipe(
            map((matching) => {
              this.paymentInstanceGraphqlService.refetchPaymentInstancesForNotMatched();
              this.transactionGraphqlService.resetTransactionTable();
              return actions.CreateMatchingSuccess({ matching, bankAccountIds });
            }),
            catchError((error) => of(actions.CreateMatchingFail({ error }))),
          ),
      ),
    ),
  );

  public deleteMatching$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.DeleteMatching),
      mergeMap(({ id, refObjectId }) =>
        this.matchingApiService.deleteMatching(id).pipe(
          map(() => actions.DeleteMatchingSuccess({ id, refObjectId })),
          catchError((error) => of(actions.DeleteMatchingFail({ error }))),
        ),
      ),
    ),
  );

  public loadMatchingTransactions$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.loadMatchingTransactions),
      switchMap(({ transactionIds }) =>
        this.bankAccountsApiService.getBatchTransactions(transactionIds).pipe(
          map((transactions) => actions.loadMatchingTransactionsSuccess({ transactions })),
          catchError((error) => of(actions.loadMatchingTransactionsFail({ error }))),
        ),
      ),
    ),
  );
}

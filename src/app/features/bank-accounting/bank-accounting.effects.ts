import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {switchMap, concatMap, map, catchError} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as actions from './bank-accounting.actions';
import {of} from 'rxjs';

const min = 0;
const max = 600;

@Injectable()
export class BankAccountingEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    concatMap(infoUnits => [
      // TODO: remove map when matching API will work correct
      EntityActions.InfoUnitsActions.InfoUnitsLoad({infoUnits: infoUnits.map((item, i, arr) => {
          arr[0].txInfoUnitMatchings = [{
            transactionIds: [1319, 1321]
          }];
          return item;
        })
      }),
      actions.loadInformationUnitsSuccess({infoUnitsIds: infoUnits.map(item => item.id)})
    ])
  ));

  createMatching$ = createEffect(() => this.actions$.pipe(
    ofType(actions.createMatching),
    switchMap(({informationUnitIds, transactionIds}) => this.apiService.createMatching({informationUnitIds, transactionIds})),
    map(() => actions.createMatchingSuccess()),
    catchError(error => of(actions.createMatchingFail({error})))
  ));

  createTransaction$ = createEffect(() => this.actions$.pipe(
    ofType(actions.createTransaction),
    switchMap(({cashBookTransaction, cashBookId}) => this.apiService.createCashBookTransaction(cashBookTransaction, cashBookId)),
    map(cashBookTransactions => actions.createTransactionSuccess({cashBookTransactions})),
    catchError(error => of(actions.createTransactionFail({error})))
  ));

  loadCashBookTransactions$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadCashBookTransactions),
    switchMap(({cashBookId}) => this.apiService.getCashBookTransactions(cashBookId)),
    map(cashBookTransactions => actions.loadCashBookTransactionsSuccess({cashBookTransactions})),
    catchError(error => of(actions.loadCashBookTransactionsFail({error})))
  ));

  createPayment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.createPayment),
    switchMap(({finApiBankAccountId, payments}) => this.apiService.createPayment(finApiBankAccountId, payments).pipe(
      map(payment => actions.createPaymentSuccess({payment})),
      catchError(error => of(actions.createPaymentFail({error})))
    ))
  ));


  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, flatMap, map, mergeMap, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services/api.service';
import {CreditorsActions} from './creditors.actions';

@Injectable()
export class CreditorsEffects {

  loadCreditors$ = createEffect(() => this.actions$.pipe(
    ofType(CreditorsActions.CreditorsLoad),
    mergeMap(() => this.apiService.getCreditors()),
    map(partners => CreditorsActions.CreditorsLoadSuccess({partners})),
    catchError(error => of(CreditorsActions.CreditorsLoadFail({error})))
  ));

  upsertCreditor$ = createEffect(() => this.actions$.pipe(
    ofType(CreditorsActions.UpsertCreditor),
    switchMap(({partner}) => this.apiService.upsertCreditor(partner).pipe(
      map(creditor => CreditorsActions.UpsertCreditorSuccess({partner: creditor})),
      catchError(error => of(CreditorsActions.UpsertCreditorFail({error})))
    ))
  ));

  deleteCreditor$ = createEffect(() => this.actions$.pipe(
    ofType(CreditorsActions.DeleteCreditor),
    flatMap(({id}) => this.apiService.deleteCreditor(id).pipe(
      map(() => CreditorsActions.DeleteCreditorSuccess({id, successMessage: 'Creditor removed successfully'})),
      catchError(error => of(CreditorsActions.DeleteCreditorFail({error})))
    ))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, flatMap, map, mergeMap, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services/api.service';
import {DebtorsActions} from './debtors.actions';

@Injectable()
export class DebtorsEffects {

  loadDebtors$ = createEffect(() => this.actions$.pipe(
    ofType(DebtorsActions.DebtorsLoad),
    mergeMap(() => this.apiService.getDebtors()),
    map(partners => DebtorsActions.DebtorsLoadSuccess({partners})),
    catchError(error => of(DebtorsActions.DebtorsLoadFail({error})))
  ));

  upsertDebtor$ = createEffect(() => this.actions$.pipe(
    ofType(DebtorsActions.UpsertDebtor),
    switchMap(({partner}) => this.apiService.upsertDebtor(partner).pipe(
      map(debtor => DebtorsActions.UpsertDebtorSuccess({partner: debtor})),
      catchError(error => of(DebtorsActions.UpsertDebtorFail({error})))
    )),
  ));

  deleteDebtor$ = createEffect(() => this.actions$.pipe(
    ofType(DebtorsActions.DeleteDebtor),
    flatMap(({id}) => this.apiService.deleteDebtor(id).pipe(
      map(() => DebtorsActions.DeleteDebtorSuccess({id, successMessage: 'Debtor removed successfully'})),
      catchError(error => of(DebtorsActions.DeleteDebtorFail({error})))
    ))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

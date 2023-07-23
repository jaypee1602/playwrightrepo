import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { switchMap, map, catchError } from 'rxjs/operators';
import { RefObjectsApiService } from '@app/shared/services/api';
import { of } from 'rxjs';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as actions from './dashboard.actions';

@Injectable()
export class DashboardEffects {
  getBatchTotalAmountAccounts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.BatchTotalAmountAccounts),
      switchMap(({ refObjectIds, startDate, endDate, provideMonthAmounts }) =>
        this.refObjectsApiService
          .getBatchTotalAmountAccounts(refObjectIds, startDate, endDate, provideMonthAmounts)
          .pipe(
            map((totalAmountAccounts) => actions.BatchTotalAmountAccountsSuccess({ totalAmountAccounts })),
            catchError((error) => of(actions.BatchTotalAmountAccountsFail({ error }))),
          ),
      ),
    ),
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private refObjectsApiService: RefObjectsApiService,
  ) {}
}

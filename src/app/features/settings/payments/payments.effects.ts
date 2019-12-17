import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import {map, switchMap, catchError, takeUntil} from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import * as actions from './payments.actions';

@Injectable()
export class PaymentsEffects {
  getDataOnRefObjectSelect$ = createEffect(() => this.actions$.pipe(
    ofType(actions.searchBanks),
    switchMap((payload) =>
      this.apiService.searchBanks(payload.searchText).pipe(
        map((data) => actions.searchBanksSuccess({ banks: data })),
        catchError((error) => of(actions.searchBanksError({ error: error && error.error ? error.error.message : error }))),
        takeUntil(
          this.actions$.pipe(
            ofType(actions.clearSearch)
          )
        )
      )
    )
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) { }
}

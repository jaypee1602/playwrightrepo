import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import * as actions from './manualBooking.actions';


@Injectable()
export class ManualBookingEffects {
  addManualBooking$ = createEffect(() => this.actions$.pipe(
    ofType(actions.addManualBooking),
    switchMap((payload) => {
      return this.apiService.createJournalEntryByRefObjectId(payload.refObjectId, payload.entry).pipe(
        map(() => actions.addManualBookingSuccess()),
        catchError((error) => of(actions.addManualBookingError({ error: error && error.error ? error.error.message : error })))
      );
    })
  ));

  getDataOnRefObjectSelect$ = createEffect(() => this.actions$.pipe(
    ofType(actions.getAccountsByRefObject),
    switchMap((payload) => {
      return this.apiService.getAccountsByRefObjectId(payload.refObjectId).pipe(
        map((data) => actions.getAccountsByRefObjectSuccess(data)),
        catchError((error) => of(actions.getAccountsByRefObjectError({ error: error && error.error ? error.error.message : error })))
      );
    })
  ));

  getJournalEntriesOnRefObjectSelect$ = createEffect(() => this.actions$.pipe(
    ofType(actions.getAccountsByRefObject),
    switchMap((payload) => {
      return this.apiService.getJournalEntriesByRefObjectId(payload.refObjectId).pipe(
        map((data) => actions.getJournalEntriesByRefObjectSuccess(data)),
        catchError((error) => of(actions.getJournalEntriesByRefObjectError({ error: error && error.error ? error.error.message : error })))
      );
    })
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }
}

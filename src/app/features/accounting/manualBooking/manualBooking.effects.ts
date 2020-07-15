import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError, tap } from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import * as actions from './manualBooking.actions';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@Injectable()
export class ManualBookingEffects {
  addManualBooking$ = createEffect(() => this.actions$.pipe(
    ofType(actions.addManualBooking),
    switchMap(payload => {
      return this.apiService.createJournalEntryByRefObjectId(payload.refObjectId, payload.entry).pipe(
        map(() => actions.addManualBookingSuccess({successMessage: 'Manual booking was successfully created'})),
        tap(() => this.store.dispatch(actions.getJournalEntriesByRefObject(payload))),
        catchError(error => of(actions.addManualBookingError({ error: error && error.error ? error.error.message : error })))
      );
    })
  ));

  updateManualBooking$ = createEffect(() => this.actions$.pipe(
    ofType(actions.updateManualBooking),
    switchMap(payload => {
      return this.apiService.updateJournalEntry(payload.journalEntry).pipe(
        map(journalEntry => actions.updateManualBookingSuccess({journalEntry, successMessage: 'Manual booking was successfully updated'})),
        tap(() => this.store.dispatch(actions.getJournalEntriesByRefObject(payload))),
        catchError(error => of(actions.updateManualBookingError({ error: error && error.error ? error.error.message : error })))
      );
    })
  ));

  getJournalEntriesOnRefObjectSelect$ = createEffect(() => this.actions$.pipe(
    ofType(actions.getJournalEntriesByRefObject),
    switchMap(payload => {
      return this.apiService.getJournalEntriesByRefObjectId(payload.refObjectId).pipe(
        map(data => actions.getJournalEntriesByRefObjectSuccess(data)),
        catchError(error => of(actions.getJournalEntriesByRefObjectError({ error: error && error.error ? error.error.message : error })))
      );
    })
  ));

  deleteJournalEntryById$ = createEffect(() => this.actions$.pipe(
    ofType(actions.deleteJournalEntryById),
    switchMap(payload => {
      return this.apiService.deleteJournalEntry(payload.entryId).pipe(
        map(() => {
          payload.resolve(true);
          return actions.deleteJournalEntryByIdSuccess({ entryId: payload.entryId });
        }),
        catchError(error => {
          payload.resolve(false);
          return of(actions.deleteJournalEntryByIdError({ error: error && error.error ? error.error.message : error }));
        })
      );
    })
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
  ) {
  }
}

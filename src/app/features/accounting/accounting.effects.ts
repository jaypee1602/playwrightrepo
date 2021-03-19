import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError, tap } from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import * as actions from './accounting.actions';

@Injectable()
export class AccountingEffects {
  addManualBooking$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.addManualBooking),
      switchMap((payload) =>
        this.apiService
          .createJournalEntryByRefObjectId(payload.refObjectId, payload.entry)
          .pipe(
            map(() =>
              actions.addManualBookingSuccess({
                successMessage: 'Manual booking was successfully created',
              }),
            ),
            tap(() =>
              this.store.dispatch(
                actions.getJournalEntriesByRefObject(payload),
              ),
            ),
            catchError((error) =>
              of(
                actions.addManualBookingError({
                  error: error && error.error ? error.error.message : error,
                }),
              ),
            ),
          ),
      ),
    ),
  );

  updateManualBooking$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.updateManualBooking),
      switchMap((payload) =>
        this.apiService.updateJournalEntry(payload.journalEntry).pipe(
          map((journalEntry) =>
            actions.updateManualBookingSuccess({
              journalEntry,
              successMessage: 'Manual booking was successfully updated',
            }),
          ),
          tap(() =>
            this.store.dispatch(actions.getJournalEntriesByRefObject(payload)),
          ),
          catchError((error) =>
            of(
              actions.updateManualBookingError({
                error: error && error.error ? error.error.message : error,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  getJournalEntriesOnRefObjectSelect$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getJournalEntriesByRefObject),
      switchMap((payload) =>
        this.apiService
          .getJournalEntriesByRefObjectId(payload.refObjectId)
          .pipe(
            map((data) => actions.getJournalEntriesByRefObjectSuccess(data)),
            catchError((error) =>
              of(
                actions.getJournalEntriesByRefObjectError({
                  error: error && error.error ? error.error.message : error,
                }),
              ),
            ),
          ),
      ),
    ),
  );

  deleteJournalEntryById$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.deleteJournalEntry),
      switchMap((payload) =>
        this.apiService.deleteJournalEntry(payload.entryId).pipe(
          map(() => {
            payload.resolve(true);
            return actions.deleteJournalEntrySuccess({
              entryId: payload.entryId,
            });
          }),
          catchError((error) => {
            payload.resolve(false);
            return of(
              actions.deleteJournalEntryError({
                error: error && error.error ? error.error.message : error,
              }),
            );
          }),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
  ) {}
}

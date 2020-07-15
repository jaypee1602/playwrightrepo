import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, map, mergeMap, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services/api.service';
import {JournalEntriesActions} from './journalEntries.actions';

@Injectable()
export class JournalEntriesEffects {

  loadJournalEntries$ = createEffect(() => this.actions$.pipe(
    ofType(JournalEntriesActions.JournalEntriesLoad),
    mergeMap(() => this.apiService.getAllJournalEntries().pipe(
      map(journalEntries => JournalEntriesActions.JournalEntriesLoadSuccess({journalEntries})),
      catchError(error => of(JournalEntriesActions.JournalEntriesLoadFail({error})))
    ))
  ));

  updateJournalEntry$ = createEffect(() => this.actions$.pipe(
    ofType(JournalEntriesActions.UpdateJournalEntry),
    switchMap(({journalEntry}) => this.apiService.updateJournalEntry(journalEntry).pipe(
      map(updatedJournalEntry => JournalEntriesActions.UpdateJournalEntrySuccess({journalEntry: updatedJournalEntry})),
      catchError(error => of(JournalEntriesActions.UpdateJournalEntryFail({error})))
    ))
  ));

  updateJournalEntries$ = createEffect(() => this.actions$.pipe(
    ofType(JournalEntriesActions.UpdateJournalEntries),
    switchMap(({journalEntries}) => this.apiService.updateJournalEntries(journalEntries).pipe(
      map(updatedJournalEntries => JournalEntriesActions.UpdateJournalEntriesSuccess({journalEntries: updatedJournalEntries})),
      catchError(error => of(JournalEntriesActions.UpdateJournalEntriesFail({error})))
    ))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

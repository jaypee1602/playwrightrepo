import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';
import { switchMap, map, catchError } from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiService } from '@app/core/services';
import * as actions from './documents.actions';

@Injectable()
export class DocumentsEffects {
  loadJournalEntries$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.getJournalEntriesByInfoUnitId),
      switchMap(({ infoUnitId }) =>
        this.apiService.getAllJournalEntriesByInfoUnitId(infoUnitId).pipe(
          map((journalEntries) =>
            actions.getJournalEntriesByInfoUnitIdSuccess({ journalEntries }),
          ),
          catchError((error) =>
            of(actions.getJournalEntriesByInfoUnitIdFail({ error })),
          ),
        ),
      ),
    ),
  );

  constructor(
    private store: Store<State>,
    private actions$: Actions,
    private apiService: ApiService,
  ) {}
}

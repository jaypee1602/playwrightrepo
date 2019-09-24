import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {switchMap, concatMap, take, map, catchError} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as actions from './matching.actions';
import {of} from 'rxjs';

const min = 0;
const max = 600;

@Injectable()
export class MatchingEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    take(1),
    concatMap(infoUnits => [
      EntityActions.InfoUnitsActions.InfoUnitsLoad({infoUnits}),
      actions.loadInformationUnitsSuccess({infoUnitsIds: infoUnits.map(item => item.id)})
    ])
  ));

  createMatching = createEffect(() => this.actions$.pipe(
    ofType(actions.createMatching),
    switchMap(({informationUnitIds, transactionIds}) => this.apiService.createMatching({informationUnitIds, transactionIds})),
    map(journalEntries => actions.createMatchingSuccess()),
    catchError(error => of(actions.createMatchingFail({error})))
  ));


  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

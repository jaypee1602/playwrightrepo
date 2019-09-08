import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {switchMap, concatMap, take} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as actions from './matching.actions';

const min = 0;
const max = 600;

@Injectable()
export class MatchingEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    take(1),
    concatMap(infoUnits => [
      EntityActions.InfoUnitsActions.InfoUnitsLoadSuccess({infoUnits}),
      actions.loadInformationUnitsSuccess({infoUnitsIds: infoUnits.map(item => item.id)})
    ])
  ));


  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

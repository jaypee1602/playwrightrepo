import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {switchMap, concatMap, map, catchError} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as actions from './task-manager.actions';
import {of} from 'rxjs';

const min = 0;
const max = 600;

@Injectable()
export class TaskManagerEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    switchMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    concatMap(infoUnits => [
      EntityActions.InfoUnitsActions.InfoUnitsLoad({infoUnits}),
      actions.loadInformationUnitsSuccess({infoUnits})
    ])
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

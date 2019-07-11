import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '../../services';
import * as actions from './unifiedProcessView.actions';
import { catchError, exhaustMap, map, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as InformationUnitsActions from '@app/core/store/informationUnits/informationUnits.actions';

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    map(payload => {
      return InformationUnitsActions.loadInformationUnits(payload);
    })
  ));

  loadInformationUnitsSuceess$ = createEffect(() => this.actions$.pipe(
    ofType(InformationUnitsActions.loadInformationUnitsSuccess),
    map(({ informationUnits }) => informationUnits.map(item => item.id) ),
    map( ids => actions.loadInformationUnitsSuccess({ ids }) )
  ));

  constructor(
    private actions$: Actions,
  ) {}

}

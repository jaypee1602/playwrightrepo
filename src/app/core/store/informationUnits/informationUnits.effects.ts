import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '../../services';
import * as InformationUnitsActions from './informationUnits.actions';
import { catchError, exhaustMap, map, tap } from 'rxjs/operators';
import { of } from 'rxjs';



@Injectable()
export class InformationUnitsEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(InformationUnitsActions.loadInformationUnits),
    exhaustMap(({ min, max }) => this.apiService.getInformationUnitsForStatusRange(min, max)),
    map(informationUnits => InformationUnitsActions.loadInformationUnitsSuccess( { informationUnits })),
    catchError(error => of(InformationUnitsActions.loadInformationUnitsFailure({ error })))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

}

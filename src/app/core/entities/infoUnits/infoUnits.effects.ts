import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, exhaustMap, map } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';

import { ApiService } from '@app/core/services';
import { InfoUnitsActions } from './infoUnits.actions';



@Injectable()
export class InfoUnitsEffects {

  // loadInformationUnits$ = createEffect(() => this.actions$.pipe(
  //   ofType(InfoUnitsActions.InfoUnitsLoad),
  //   exhaustMap(({ min, max }) => this.apiService.getInformationUnitsForStatusRange(min, max)),
  //   map(infoUnits => InfoUnitsActions.InfoUnitsLoadSuccess( { infoUnits })),
  //   catchError(error => of(InfoUnitsActions.InfoUnitsLoadFail({ error })))
  // ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

}

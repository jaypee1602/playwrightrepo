import {Store} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, map, flatMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {ApiService} from '@app/core/services';
import {State} from '@app/core/store';
import {InfoUnitsActions} from './infoUnits.actions';

@Injectable()
export class InfoUnitsEffects {

  deleteInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(InfoUnitsActions.InfoUnitDelete),
    map( action => action.id),
    flatMap((id) => this.apiService.deleteInfoUnit(id).pipe(
        map(() => InfoUnitsActions.InfoUnitsDeleteSuccess({id, successMessage: 'InfoUnit deleted successfully'})),
        catchError((error) => of(InfoUnitsActions.InfoUnitsDeleteFail({error: error.message})))
    ))
  ));

  updateInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(InfoUnitsActions.InfoUnitUpdate),
    map( action => action.infoUnit),
    flatMap((infoUnitPartial) => this.apiService.updateInfoUnit(infoUnitPartial).pipe(
      map(infoUnit => InfoUnitsActions.InfoUnitsUpdateSuccess({ infoUnit, successMessage: 'InfoUnit updated successfully' })),
      catchError((error) => of(InfoUnitsActions.InfoUnitsUpdateFail({error: error.message})))
    ))
  ));

  constructor(
    private actions$: Actions,
    private store: Store<State>,
    private apiService: ApiService
  ) {
  }

}

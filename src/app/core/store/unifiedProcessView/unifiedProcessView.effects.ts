import { Store } from '@ngrx/store';
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as actions from './unifiedProcessView.actions';
import { catchError, exhaustMap, map, tap, withLatestFrom, switchMap} from 'rxjs/operators';
import { of } from 'rxjs';
import { ApiService } from '@app/core/services';
import { EntityActions } from '@app/core/entities';
import { getSelectedInformationUnitId, getInformationUnitsIds } from './unifiedProcessView.selectors';

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    exhaustMap(({ min, max }) => this.apiService.getInformationUnitsForStatusRange(min, max)),
    tap(infoUnits => this.store.dispatch(EntityActions.InfoUnitsActions.InfoUnitsLoadSuccess({ infoUnits }))),
    map((informationUnits) => informationUnits.map(item => item.id.toString()) ),
    map(infoUnitsIds => actions.loadInformationUnitsSuccess( { infoUnitsIds }))
  ));

  selectNextInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.selectNextInformationUnit),
    map( ({ order }) => order ),
    withLatestFrom(
      this.store.select(getSelectedInformationUnitId),
      this.store.select(getInformationUnitsIds)
    ),
    switchMap(( [order, selectedInfoUnitId, allInfoUnitsIds] ) => {
      //[WIP] fix this
      const currIndex = allInfoUnitsIds.findIndex(id => id === selectedInfoUnitId);
      const arrLength = allInfoUnitsIds.length;
      const nextIndex = (currIndex + order + arrLength) % arrLength;
      const nextId = allInfoUnitsIds[nextIndex];
      return nextId
    }),
    map( id => actions.selectInformationUnit({ id }) )
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<any>
  ) {}

}

import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, exhaustMap, map} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';

import {ApiService} from '@app/core/services';
import {RefObjActions} from './refObjects.actions';

@Injectable()
export class RefObjEffects {

  loadRefObjects$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.RefObjLoad),
    exhaustMap(({refRootId}) => this.apiService.getRefObject(refRootId)),
    map(refObject => RefObjActions.RefObjLoadSuccess({refObject})),
    catchError(error => of(RefObjActions.RefObjLoadFail({error})))
  ));

  updateRefObjects$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.RefObjectsUpdate),
    map(({ refObject }) => RefObjActions.RefObjLoadSuccess({ refObject }))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {
  }

}

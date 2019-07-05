import { Injectable } from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import * as RefObjectsActions from './refObjects.actions';
import {catchError, exhaustMap, map} from 'rxjs/operators';
import {of} from 'rxjs';
import {ApiService} from '../../services';


@Injectable()
export class RefObjectsEffects {

  loadRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjectsActions.loadRefObjects),
    exhaustMap(({ refRootId }) => this.apiService.getRefObject(refRootId)),
    map(refObject => RefObjectsActions.loadRefObjectsSuccess( { refObject })),
    catchError(error => of(RefObjectsActions.loadRefObjectsFailure({ error })))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

}

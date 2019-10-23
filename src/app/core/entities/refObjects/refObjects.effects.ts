import {Injectable} from '@angular/core';
import {of} from 'rxjs';
import {catchError, concatMap, map, switchMap} from 'rxjs/operators';
import {Actions, createEffect, ofType} from '@ngrx/effects';

import {ApiService} from '@app/core/services/api.service';
import {RefObjActions} from './refObjects.actions';
import {ConfirmDialogService} from '@app/core/services/confirm-dialog.service';

@Injectable()
export class RefObjEffects {

  loadRefObjects$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.RefObjLoad),
    concatMap(() => this.apiService.getAllRefObjects()),
    map(refObjects => RefObjActions.RefObjLoadSuccess({refObjects})),
    catchError(error => of(RefObjActions.RefObjLoadFail({error})))
  ));

  createRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.CreateRefObject),
    switchMap(({refObject}) => this.apiService.createRefObject(refObject)),
    map(refObject => RefObjActions.CreateRefObjectSuccess({refObject})),
    catchError(error => of(RefObjActions.CreateRefObjectFail({error})))
  ));

  deleteRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.DeleteRefObject),
    map(({id}) => id),
    switchMap(id => this.confirmDialogService
      .afterConfirm('Wollen Sie das Bezugsobjekte wirklich löschen?', () => this.apiService.deleteRefObject(id)).pipe(
        map(() => RefObjActions.DeleteRefObjectSuccess({id, successMessage: 'Reference Object removed successfully'})),
        catchError(data => of(RefObjActions.DeleteRefObjectFail({error: data.error})))
      )
    ),
  ));

  updateRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.UpdateRefObject),
    switchMap(({refObject}) => this.apiService.updateRefObject(refObject)),
    map(refObject => RefObjActions.UpdateRefObjectSuccess({refObject})),
    catchError(error => of(RefObjActions.UpdateRefObjectFail({error})))
  ));

  loadRefObjectAfterAction$ = createEffect(() => this.actions$.pipe(
    ofType(RefObjActions.CreateRefObjectSuccess, RefObjActions.DeleteRefObjectSuccess, RefObjActions.UpdateRefObjectSuccess),
    switchMap(() => this.apiService.getAllRefObjects()),
    map(refObjects => RefObjActions.RefObjLoadSuccess({refObjects})),
    catchError(error => of(RefObjActions.RefObjLoadFail({error}))))
  );


  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private confirmDialogService: ConfirmDialogService
  ) {
  }

}

import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType, ROOT_EFFECTS_INIT } from '@ngrx/effects';
import * as WorkspaceActions from '../workspace/workspace.actions';
import * as RefObjectsActions from '../refObjects/refObjects.actions';
import * as CategoriesActions from '../categories/categories.actions';
import * as AuthActions from '../auth/auth.actions';
import { ApiService, StoreService } from '../../services';
import { map, filter } from 'rxjs/operators';


@Injectable()
export class AppEffects {
  init$ = createEffect(() => this.actions$.pipe(
    ofType(ROOT_EFFECTS_INIT),
    map( () => this.storeService.retrieve() ),
    filter( token => !!token ),
    map( token => AuthActions.authSuccess({ token }) )
  ));

  appLoadWorkspace$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.authSuccess),
    map(() => WorkspaceActions.loadWorkspace()),
  ));

  appLoadRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(WorkspaceActions.loadWorkspaceSuccess),
    map( ({ workspace }) => workspace.refRootId),
    map(refRootId => RefObjectsActions.loadRefObjects({ refRootId })),
  ));

  appLoadCategories$ = createEffect(() => this.actions$.pipe(
    ofType(AuthActions.authSuccess),
    map(() => CategoriesActions.loadCategories()),
  ));

  constructor(
    private actions$: Actions,
    private storeService: StoreService
  ) {}

}

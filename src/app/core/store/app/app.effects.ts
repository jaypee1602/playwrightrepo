import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as WorkspaceActions from '../workspace/workspace.actions';
import * as RefObjectsActions from '../refObjects/refObjects.actions';
import * as CategoriesActions from '../categories/categories.actions';
import * as AuthAction from '../auth/auth.actions';
import { map } from 'rxjs/operators';


@Injectable()
export class AppEffects {

  appLoadWorkspace$ = createEffect(() => this.actions$.pipe(
    ofType(AuthAction.authSuccess),
    map(() => WorkspaceActions.loadWorkspace()),
  ));

  appLoadRefObject$ = createEffect(() => this.actions$.pipe(
    ofType(WorkspaceActions.loadWorkspaceSuccess),
    map( ({ workspace }) => workspace.refRootId),
    map(refRootId => RefObjectsActions.loadRefObjects({ refRootId })),
  ));

  appLoadCategories$ = createEffect(() => this.actions$.pipe(
    ofType(AuthAction.authSuccess),
    map(() => CategoriesActions.loadCategories()),
  ));

  // appReady = createEffect(() => this.actions$.pipe(
  //   ofType(WorkspaceActions.loadWorkspaceSuccess),
  //
  // )

  constructor(private actions$: Actions) {}

}

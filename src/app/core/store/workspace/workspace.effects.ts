import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import * as WorkspaceActions from './workspace.actions';
import { map, catchError, exhaustMap } from 'rxjs/operators';
import { ApiService } from '../../services';
import { of } from 'rxjs';


@Injectable()
export class WorkspaceEffects {

  loadWorkspace$ = createEffect(() => this.actions$.pipe(
    ofType(WorkspaceActions.loadWorkspace),
    exhaustMap(() => this.apiService.getWorkspace()),
    map(workspace => WorkspaceActions.loadWorkspaceSuccess( { workspace })),
    catchError(error => of(WorkspaceActions.loadWorkspaceFailure({ error })))
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService
  ) {}

}

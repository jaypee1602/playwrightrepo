import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, catchError, exhaustMap } from 'rxjs/operators';
import { of } from 'rxjs';
import * as WorkspaceActions from './workspace.actions';
import { ApiService } from '../../services';

@Injectable()
export class WorkspaceEffects {
  loadWorkspace$ = createEffect(() =>
    this.actions$.pipe(
      ofType(WorkspaceActions.loadWorkspace),
      exhaustMap(() => this.apiService.getWorkspace()),
      map((workspace) => WorkspaceActions.loadWorkspaceSuccess({ workspace })),
      catchError((error) => of(WorkspaceActions.loadWorkspaceFail({ error }))),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}

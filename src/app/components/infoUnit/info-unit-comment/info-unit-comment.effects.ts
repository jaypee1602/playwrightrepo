import { errorMessage } from './../../../core/store/auth/auth.selectors';
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError, tap } from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import * as actions from './info-unit-comment.actions';
import { Store } from '@ngrx/store';
import { State } from '@app/core/store';

@Injectable()
export class InfoUnitCommentsEffects {
  addInfounitComment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentAdd),
    switchMap((payload) => {
      return this.apiService.commentInfoUnit(payload.infoUnitId, payload.commentText).pipe(
        map((data) => actions.infoUnitCommentAddSuccess({ comment: data })),
        catchError((error) => of(actions.infoUnitCommentAddError({ errorMessage: error && error.error ? error.error.message : error })))
      );
    })
  ));

  getInfounitComments$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentsLoad),
    switchMap((payload) => {
      return this.apiService.getInfoUnitComments(payload.infoUnitId).pipe(
        map((data) => actions.infoUnitCommentsLoadSuccess({ comments: data })),
        catchError((error) => of(actions.infoUnitCommentsLoadError({ errorMessage: error && error.error ? error.error.message : error })))
      );
    })
  ));

  deleteInfounitComment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentDelete),
    switchMap((payload) => {
      return this.apiService.deleteInfoUnitComment(payload.infoUnitId, payload.commentId).pipe(
        map(() => {
          return actions.infoUnitCommentDeleteSuccess({ commentId: payload.commentId });
        }),
        catchError((error) => {
          return of(actions.infoUnitCommentDeleteError({ errorMessage: error && error.error ? error.error.message : error }));
        })
      );
    })
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
  ) {
  }
}

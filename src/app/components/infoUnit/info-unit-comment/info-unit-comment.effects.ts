import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { of } from 'rxjs';
import { map, switchMap, catchError } from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import * as actions from './info-unit-comment.actions';

@Injectable()
export class InfoUnitCommentsEffects {

  getInfoUnitComments$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentsLoad),
    switchMap(payload => {
      return this.apiService.getInfoUnitComments(payload.infoUnitId).pipe(
        map(comments => actions.infoUnitCommentsLoadSuccess({ comments })),
        catchError(error => of(actions.infoUnitCommentsLoadError({ errorMessage: error && error.error ? error.error.message : error })))
      );
    })
  ));

  addInfoUnitComment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentAdd),
    switchMap(payload => {
      return this.apiService.commentInfoUnit(payload.infoUnitId, payload.commentText).pipe(
        map(comment => actions.infoUnitCommentAddSuccess({ comment })),
        catchError(error => of(actions.infoUnitCommentAddError({ errorMessage: error && error.error ? error.error.message : error })))
      );
    })
  ));

  deleteInfoUnitComment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentDelete),
    switchMap(payload => {
      return this.apiService.deleteInfoUnitComment(payload.infoUnitId, payload.commentId).pipe(
        map(() => actions.infoUnitCommentDeleteSuccess({ commentId: payload.commentId })),
        catchError(error => {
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

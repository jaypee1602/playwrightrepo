import {Store} from '@ngrx/store';
import {Injectable} from '@angular/core';
import {Actions, createEffect, ofType} from '@ngrx/effects';
import {map, withLatestFrom, switchMap, concatMap, catchError, flatMap, takeUntil} from 'rxjs/operators';
import {ApiService} from '@app/core/services';
import {EntityActions} from '@app/core/entities';
import * as FileUploadActions from '@app/core/store/file-upload/file-upload.actions';
import * as actions from './unifiedProcessView.actions';
import {getSelectedInformationUnitId, getInformationUnitsIds} from './unifiedProcessView.selectors';
import {State} from '@app/core/store';
import {of} from 'rxjs';

const min = 0;
const max = 600;

@Injectable()
export class UnifiedProcessViewEffects {

  loadInformationUnits$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadInformationUnits),
    flatMap(() => this.apiService.getInformationUnitsForStatusRange(min, max)),
    concatMap(infoUnits => [
      EntityActions.InfoUnitsActions.InfoUnitsLoad({infoUnits}),
      actions.loadInformationUnitsSuccess({infoUnitsIds: infoUnits && infoUnits.map(item => item.id)})
    ])
  ));

  selectNextInfoUnit$ = createEffect(() => this.actions$.pipe(
    ofType(actions.selectNextInformationUnit),
    map(({order}) => order),
    withLatestFrom(
      this.store.select(getSelectedInformationUnitId),
      this.store.select(getInformationUnitsIds)
    ),
    map(([order, selectedInfoUnitId, allInfoUnitsIds]) => {

      const currIndex = allInfoUnitsIds.findIndex(id => id === selectedInfoUnitId);
      const arrLength = allInfoUnitsIds.length;
      const nextIndex = (currIndex + order + arrLength) % arrLength;
      const nextId = allInfoUnitsIds[nextIndex];
      return nextId;
    }),
    map(id => actions.selectInformationUnit({id}))
  ));

  deleteInformationUnitSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitDelete), // TODO check if selected infoUnit is deleted
    map(() => actions.selectNextInformationUnit({order: 1}))
  ));

  deleteInformationUnitSuccess2$ = createEffect(() => this.actions$.pipe(
    ofType(EntityActions.InfoUnitsActions.InfoUnitDelete),
    map(({id}) => actions.deleteInformationUnitSuccess({id}))
  ));

  uploadFileSuccess$ = createEffect(() => this.actions$.pipe(
    ofType(FileUploadActions.uploadFilesSuccess),
    map(() => actions.loadInformationUnits())
  ));

  loadJournalEntries$ = createEffect(() => this.actions$.pipe(
    ofType(actions.loadJournalEntries),
    switchMap(({infoUnitId}) => this.apiService.getAllJournalEntriesByInfoUnitId(infoUnitId).pipe(
      map(journalEntries => actions.loadJournalEntriesSuccess({journalEntries})),
      catchError(error => of(actions.loadJournalEntriesFail({error}))),
      takeUntil(
        this.actions$.pipe(
          ofType(actions.clearJournalEntries)
        )
      )
    ))
  ));

  deleteJournalEntry$ = createEffect(() => this.actions$.pipe(
    ofType(actions.deleteJournalEntry),
    map(({infoUnitId}) => actions.loadJournalEntries({infoUnitId}))
  ));

  getInfoUnitComments$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentsLoad),
    switchMap(payload => {
      return this.apiService.getInfoUnitComments(payload.infoUnitId).pipe(
        map(comments => actions.infoUnitCommentsLoadSuccess({ comments })),
        catchError(error =>
          of(actions.infoUnitCommentsLoadError({ commentsErrorMessage: error && error.error ? error.error.message : error })))
      );
    })
  ));

  addInfoUnitComment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentAdd),
    switchMap(payload => {
      return this.apiService.commentInfoUnit(payload.infoUnitId, payload.commentText).pipe(
        map(comment => actions.infoUnitCommentAddSuccess({ comment })),
        catchError(error =>
          of(actions.infoUnitCommentAddError({ commentsErrorMessage: error && error.error ? error.error.message : error })))
      );
    })
  ));

  deleteInfoUnitComment$ = createEffect(() => this.actions$.pipe(
    ofType(actions.infoUnitCommentDelete),
    switchMap(payload => {
      return this.apiService.deleteInfoUnitComment(payload.infoUnitId, payload.commentId).pipe(
        map(() => actions.infoUnitCommentDeleteSuccess({ commentId: payload.commentId })),
        catchError(error => {
          return of(actions.infoUnitCommentDeleteError({ commentsErrorMessage: error && error.error ? error.error.message : error }));
        })
      );
    })
  ));

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>
  ) {
  }

}

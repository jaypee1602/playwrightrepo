import { Router, ActivatedRoute } from '@angular/router';
import { Store } from '@ngrx/store';
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, withLatestFrom, switchMap, catchError, tap } from 'rxjs/operators';
import { ApiService } from '@app/core/services';
import { EntityActions, getInfoUnitsByStatusRange } from '@app/core/entities';
import { State } from '@app/core/store';
import { of } from 'rxjs';
import { InfoUnitStatus } from '../../core/models/informationUnit.model';
import * as actions from './unifiedProcessView.actions';
import { getSelectedInformationUnitId } from './unifiedProcessView.selectors';

@Injectable()
export class UnifiedProcessViewEffects {
  selectNextInfoUnit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.selectNextInformationUnit),
      map(({ order }) => order),
      withLatestFrom(
        this.store.select(getSelectedInformationUnitId),
        // making sure that we only navigating between the infoUnit's that visible at UPV
        this.store.select(getInfoUnitsByStatusRange, {
          min: InfoUnitStatus.UPLOADED,
          max: InfoUnitStatus.SERVICE_VALIDATED,
        }),
      ),
      // leaving only infoUnits ids
      map(([order, selectedInfoUnitId, infoUnits]) => [
        order,
        selectedInfoUnitId,
        infoUnits.map((iu) => iu.id),
      ]),
      map(([order, selectedInfoUnitId, allInfoUnitsIds]) => {
        const currIndex = allInfoUnitsIds.findIndex((id) => id === selectedInfoUnitId);
        const arrLength = allInfoUnitsIds.length;
        const nextIndex = (currIndex + order + arrLength) % arrLength;
        return +allInfoUnitsIds[nextIndex];
      }),
      map((id) => actions.selectInformationUnit({ id })),
    ),
  );

  deleteInformationUnitSuccess$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EntityActions.InfoUnitsActions.InfoUnitDelete), // TODO check if selected infoUnit is deleted
      map(() => actions.selectNextInformationUnit({ order: 1 })),
    ),
  );

  handleInfoUnitSelection$ = createEffect(
    () =>
      this.actions$.pipe(
        ofType(actions.selectInformationUnit),
        tap(({ id }) => {
          this.router.navigate([], {
            relativeTo: this.route,
            queryParams: { infoUnitId: id },
            queryParamsHandling: 'merge',
          });
        }),
      ),
    { dispatch: false },
  );

  getInfoUnitComments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.infoUnitCommentsLoad),
      switchMap((payload) =>
        this.apiService.getInfoUnitComments(payload.infoUnitId).pipe(
          map((comments) => actions.infoUnitCommentsLoadSuccess({ comments })),
          catchError((error) =>
            of(
              actions.infoUnitCommentsLoadError({
                commentsErrorMessage: error && error.error ? error.error.message : error,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  addInfoUnitComment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.infoUnitCommentAdd),
      switchMap((payload) =>
        this.apiService.commentInfoUnit(payload.infoUnitId, payload.commentText).pipe(
          map((comment) => actions.infoUnitCommentAddSuccess({ comment })),
          catchError((error) =>
            of(
              actions.infoUnitCommentAddError({
                commentsErrorMessage: error && error.error ? error.error.message : error,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  deleteInfoUnitComment$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.infoUnitCommentDelete),
      switchMap((payload) =>
        this.apiService.deleteInfoUnitComment(payload.infoUnitId, payload.commentId).pipe(
          map(() =>
            actions.infoUnitCommentDeleteSuccess({
              commentId: payload.commentId,
            }),
          ),
          catchError((error) =>
            of(
              actions.infoUnitCommentDeleteError({
                commentsErrorMessage: error && error.error ? error.error.message : error,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: ApiService,
    private store: Store<State>,
    private router: Router,
    private route: ActivatedRoute,
  ) {}
}

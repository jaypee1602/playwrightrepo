import { Store } from '@ngrx/store';
import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { map, withLatestFrom, switchMap, catchError } from 'rxjs/operators';
import { InformationUnitsApiService } from '@app/core/services';
import { State } from '@app/core/store';
import { of } from 'rxjs';
import { InfoUnitStatusString } from '@app/core/models';
import { InfoUnitFacadeService } from '@app/shared/services/info-unit/info-unit-facade.service';
import * as actions from './unifiedProcessView.actions';

@Injectable()
export class UnifiedProcessViewEffects {
  selectNextInfoUnit$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.selectNextInformationUnit),
      map(({ order }) => order),
      withLatestFrom(
        this.infoUnitFacadeService.getSelectedInformationUnitId(),
        // making sure that we only navigating between the infoUnit's that visible at UPV
        this.infoUnitFacadeService.getInfoUnitsByStatusRange(
          InfoUnitStatusString.UPLOADED,
          InfoUnitStatusString.SERVICE_VALIDATED,
        ),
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

  getInfoUnitComments$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.infoUnitCommentsLoad),
      switchMap((payload) =>
        this.informationUnitsApiService.getInfoUnitComments(payload.infoUnitId).pipe(
          map((comments) => actions.infoUnitCommentsLoadSuccess({ comments })),
          catchError((error) =>
            of(
              actions.infoUnitCommentsLoadError({
                errorMessage: error && error.error ? error.error.message : error,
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
        this.informationUnitsApiService.commentInfoUnit(payload.infoUnitId, payload.commentText).pipe(
          map((comment) => actions.infoUnitCommentAddSuccess({ comment })),
          catchError((error) =>
            of(
              actions.infoUnitCommentAddError({
                errorMessage: error && error.error ? error.error.message : error,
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
        this.informationUnitsApiService.deleteInfoUnitComment(payload.infoUnitId, payload.commentId).pipe(
          map(() =>
            actions.infoUnitCommentDeleteSuccess({
              commentId: payload.commentId,
            }),
          ),
          catchError((error) =>
            of(
              actions.infoUnitCommentDeleteError({
                errorMessage: error && error.error ? error.error.message : error,
              }),
            ),
          ),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private informationUnitsApiService: InformationUnitsApiService,
    private store: Store<State>,
    private infoUnitFacadeService: InfoUnitFacadeService,
  ) {}
}

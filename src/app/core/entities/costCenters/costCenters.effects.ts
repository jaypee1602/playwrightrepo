import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { ApiService } from '@app/core/services/api.service';
import * as actions from './costCenters.actions';

@Injectable()
export class CostCentersEffects {
  loadCostCentersByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CostCentersLoad),
      switchMap(({ refObjectId }) =>
        this.apiService.getAllCostCenters(refObjectId).pipe(
          map((costCentersData) => actions.CostCentersLoadSuccess({ refObjectId, costCentersData })),
          catchError((error) => of(actions.CostCentersLoadFail({ error }))),
        ),
      ),
    ),
  );

  upsertCostCenter$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.UpsertCostCenter),
      switchMap(({ refObjectId, costCenter }) =>
        this.apiService.upsertCostCenter(refObjectId, costCenter).pipe(
          map((data) => {
            this.apiService.closeCostCenterPopUp.next(true);
            return actions.UpsertCostCenterSuccess({
              costCenter: data,
              successMessage: 'Cost center added successfully',
            });
          }),
          catchError((error) => of(actions.UpsertCostCenterFail({ error }))),
        ),
      ),
    ),
  );

  deleteCostCenter$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.DeleteCostCenter),
      mergeMap(({ refObjectId, costCenterId }) =>
        this.apiService.deleteCostCenter(refObjectId, costCenterId).pipe(
          map(() =>
            actions.DeleteCostCenterSuccess({
              costCenterId,
              successMessage: 'Cost center removed successfully',
            }),
          ),
          catchError((error) => of(actions.DeleteCostCenterFail({ error }))),
        ),
      ),
    ),
  );

  constructor(private actions$: Actions, private apiService: ApiService) {}
}

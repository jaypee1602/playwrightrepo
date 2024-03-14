import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { catchError, map, mergeMap, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { RefObjectsApiService, GeneralApiService } from '@app/shared/services/api';
import * as actions from './costCenters.actions';

@Injectable()
export class CostCentersEffects {
  loadCostCentersByRefObjectId$ = createEffect(() =>
    this.actions$.pipe(
      ofType(actions.CostCentersLoad),
      switchMap(({ refObjectId, showFinancialAssetsCostCenters }) =>
        this.refObjectsApiService.getAllCostCenters(refObjectId, showFinancialAssetsCostCenters).pipe(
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
        this.refObjectsApiService.upsertCostCenter(refObjectId, costCenter).pipe(
          map((data) => {
            this.apiService.closeCostCenterPopUp.next(true);
            return actions.UpsertCostCenterSuccess({
              costCenter: data,
              successMessage: this.translate.instant('notifications.addCCsuccess'),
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
        this.refObjectsApiService.deleteCostCenter(refObjectId, costCenterId).pipe(
          map(() =>
            actions.DeleteCostCenterSuccess({
              costCenterId,
              successMessage: this.translate.instant('notifications.removeCCsuccess'),
            }),
          ),
          catchError((error) => of(actions.DeleteCostCenterFail({ error }))),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private apiService: GeneralApiService,
    private refObjectsApiService: RefObjectsApiService,
    private translate: TranslateService,
  ) {}
}

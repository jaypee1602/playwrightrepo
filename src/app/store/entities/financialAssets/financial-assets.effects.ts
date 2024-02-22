import { Injectable } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsActions } from './financial-assets.actions';

@Injectable()
export class FinancialAssetsEffects {
  fetchFinancialAssets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.FetchFinancialAssets),
      switchMap(({ refObjectId, archived }) =>
        this.financialAssetsApiService.fetchFinancialAssets(refObjectId, archived).pipe(
          map((response: FinancialAsset[]) =>
            FinancialAssetsActions.FetchFinancialAssetsSuccess({ financialAssets: response }),
          ),
          catchError((error) => of(FinancialAssetsActions.FetchFinancialAssetsFail({ error }))),
        ),
      ),
    ),
  );

  fetchBatchFinancialAssets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.FetchBatchFinancialAssets),
      switchMap(({ batchIds }) =>
        this.financialAssetsApiService.fetchBatchFinancialAssets(batchIds).pipe(
          map((response: FinancialAsset[]) =>
            FinancialAssetsActions.FetchBatchFinancialAssetsSuccess({ financialAssets: response }),
          ),
          catchError((error) => of(FinancialAssetsActions.FetchBatchFinancialAssetsFail({ error }))),
        ),
      ),
    ),
  );

  createFinancialAsset$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.CreateFinancialAsset),
      switchMap(({ financialAsset, refObjectId }) =>
        this.financialAssetsApiService.createFinancialAsset(financialAsset, refObjectId).pipe(
          map((response: FinancialAsset) =>
            FinancialAssetsActions.CreateFinancialAssetSuccess({
              financialAsset: response,
              successMessage: this.translate.instant('views.notifications.financialAssets.created'),
            }),
          ),
          catchError((error) => of(FinancialAssetsActions.CreateFinancialAssetFail({ error }))),
        ),
      ),
    ),
  );

  deleteFinancialAssetImage$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.DeleteFinancialAssetImage),
      switchMap(({ financialAssetId }) =>
        this.financialAssetsApiService.deleteFinancialAssetImage(financialAssetId).pipe(
          map((response: FinancialAsset) =>
            FinancialAssetsActions.DeleteFinancialAssetImageSuccess({
              financialAsset: response,
              successMessage: this.translate.instant('views.notifications.financialAssets.deleted'),
            }),
          ),
          catchError((error) => of(FinancialAssetsActions.DeleteFinancialAssetImageFail({ error }))),
        ),
      ),
    ),
  );

  updateFinancialAsset$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.UpdateFinancialAsset),
      switchMap(({ financialAsset, refObjectId, financialAssetId }) =>
        this.financialAssetsApiService
          .updateFinancialAsset(financialAsset, refObjectId, financialAssetId)
          .pipe(
            map((response: FinancialAsset) => {
              return FinancialAssetsActions.UpdateFinancialAssetSuccess({
                financialAsset: response,
                successMessage: this.translate.instant('views.notifications.financialAssets.updated'),
              });
            }),
            catchError((error) => {
              return of(FinancialAssetsActions.UpdateFinancialAssetFail({ error }));
            }),
          ),
      ),
    ),
  );

  archiveFinancialAsset$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.ArchiveFinancialAsset),
      switchMap(({ financialAssetId }) =>
        this.financialAssetsApiService.archiveFinancialAsset(financialAssetId).pipe(
          map((response: FinancialAsset) => {
            return FinancialAssetsActions.ArchiveFinancialAssetSuccess({
              financialAsset: response,
              successMessage: this.translate.instant('views.notifications.financialAssets.archived'),
            });
          }),
          catchError((error) => {
            return of(FinancialAssetsActions.ArchiveFinancialAssetFail({ error }));
          }),
        ),
      ),
    ),
  );

  constructor(
    private actions$: Actions,
    private financialAssetsApiService: FinancialAssetsApiService,
    private translate: TranslateService,
  ) {}
}

import { Injectable } from '@angular/core';
import { of } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { FinancialAssetsApiService } from '@app/shared/services/api';
import { FinancialAsset } from '@app/shared/models';
import { FinancialAssetsActions } from './financial-assets.actions';

@Injectable()
export class FinancialAssetsEffects {
  loadFinancialAssets$ = createEffect(() =>
    this.actions$.pipe(
      ofType(FinancialAssetsActions.FinancialAssetsLoad),
      switchMap(({ refObjectId }) =>
        this.financialAssetsApiService.getFinancialAssetsByRefObject(refObjectId),
      ),
      map((financialAssets: FinancialAsset[]) => {
        return FinancialAssetsActions.FinancialAssetsLoadSuccess({
          financialAssets,
        });
      }),
      catchError((error) => of(FinancialAssetsActions.FinancialAssetsLoadFail({ error }))),
    ),
  );

  constructor(private actions$: Actions, private financialAssetsApiService: FinancialAssetsApiService) {}
}

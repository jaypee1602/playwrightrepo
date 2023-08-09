import { createAction, props } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { FinancialAsset } from '@app/shared/models';

export const FinancialAssetsLoad = createAction(
  '[Financial API] Load Financial Assets',
  props<{ refObjectId: number }>(),
);

export const FinancialAssetsLoadSuccess = createAction(
  '[Financial API] Load Financial Assets Success',
  props<{ financialAssets: FinancialAsset[] }>(),
);

export const FinancialAssetsLoadFail = createAction(
  '[Financial API] Financial Assets Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const FinancialAssetsActions = {
  FinancialAssetsLoad,
  FinancialAssetsLoadSuccess,
  FinancialAssetsLoadFail,
};

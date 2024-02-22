import { createAction, props } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { FinancialAsset, FinancialAssetsBatchIds } from '@app/shared/models';

export const FetchFinancialAssets = createAction(
  '[FinancialAssets API] Fetch Financial Assets',
  props<{ refObjectId?: number; archived: boolean; useLoading: boolean }>(),
);

export const FetchFinancialAssetsSuccess = createAction(
  '[FinancialAssets API] Fetch Financial Assets Success',
  props<{ financialAssets: FinancialAsset[] }>(),
);

export const FetchFinancialAssetsFail = createAction(
  '[FinancialAssets API] Fetch Financial Assets Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const FetchBatchFinancialAssets = createAction(
  '[FinancialAssets API] Fetch Batch Financial Assets',
  props<{ batchIds: FinancialAssetsBatchIds[] }>(),
);

export const FetchBatchFinancialAssetsSuccess = createAction(
  '[FinancialAssets API] Fetch Batch Financial Assets Success',
  props<{ financialAssets: FinancialAsset[] }>(),
);

export const FetchBatchFinancialAssetsFail = createAction(
  '[FinancialAssets API] Fetch Batch Financial Assets Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const CreateFinancialAsset = createAction(
  '[FinancialAssets API] Create Financial Asset',
  props<{ financialAsset: FinancialAsset; refObjectId: number }>(),
);

export const DeleteFinancialAssetImage = createAction(
  '[FinancialAssets API] Delete Financial Asset Image',
  props<{ financialAssetId: number }>(),
);

export const DeleteFinancialAssetImageSuccess = createAction(
  '[FinancialAssets API] Delete Financial Asset Image Success',
  props<{ financialAsset: FinancialAsset; successMessage: string }>(),
);

export const DeleteFinancialAssetImageFail = createAction(
  '[FinancialAssets API] Delete Financial Asset Image Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const CreateFinancialAssetSuccess = createAction(
  '[FinancialAssets API] Create Financial Asset Success',
  props<{ financialAsset: FinancialAsset; successMessage: string }>(),
);

export const CreateFinancialAssetFail = createAction(
  '[FinancialAssets API] Create Financial Asset Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const UpdateFinancialAsset = createAction(
  '[FinancialAssets API] Update Financial Asset',
  props<{ financialAsset: FinancialAsset; refObjectId: number; financialAssetId: number }>(),
);

export const UpdateFinancialAssetSuccess = createAction(
  '[FinancialAssets API] Update Financial Asset Success',
  props<{ financialAsset: FinancialAsset; successMessage: string }>(),
);

export const UpdateFinancialAssetFail = createAction(
  '[FinancialAssets API] Update Financial Asset Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const ArchiveFinancialAsset = createAction(
  '[FinancialAssets API] Archive Financial Asset',
  props<{ financialAssetId: number }>(),
);

export const ArchiveFinancialAssetSuccess = createAction(
  '[FinancialAssets API] Archive Financial Asset Success',
  props<{ financialAsset: FinancialAsset; successMessage: string }>(),
);

export const ArchiveFinancialAssetFail = createAction(
  '[FinancialAssets API] Archive Financial Asset Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const FinancialAssetsActions = {
  DeleteFinancialAssetImage,
  DeleteFinancialAssetImageSuccess,
  DeleteFinancialAssetImageFail,
  FetchFinancialAssets,
  FetchFinancialAssetsSuccess,
  FetchFinancialAssetsFail,
  FetchBatchFinancialAssets,
  FetchBatchFinancialAssetsSuccess,
  FetchBatchFinancialAssetsFail,
  CreateFinancialAsset,
  CreateFinancialAssetSuccess,
  CreateFinancialAssetFail,
  UpdateFinancialAsset,
  UpdateFinancialAssetSuccess,
  UpdateFinancialAssetFail,
  ArchiveFinancialAsset,
  ArchiveFinancialAssetSuccess,
  ArchiveFinancialAssetFail,
};

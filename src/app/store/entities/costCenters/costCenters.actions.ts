import { createAction, props } from '@ngrx/store';
import { CostCenter, CostCentersData } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const CostCentersLoad = createAction(
  '[CostCenters API] Load Cost Centers',
  props<{ refObjectId: number; isLoading?: boolean; showFinancialAssetsCostCenters?: boolean }>(),
);

export const CostCentersLoadSuccess = createAction(
  '[CostCenters API] Load Cost Centers success',
  props<{ refObjectId: number; costCentersData: CostCentersData }>(),
);

export const CostCentersLoadFail = createAction(
  '[CostCenters API] Load Cost Centers Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const UpsertCostCenter = createAction(
  '[CostCenters API] Create/Upsert Cost Center',
  props<{ refObjectId: number; costCenter: CostCenter }>(),
);

export const UpsertCostCenterSuccess = createAction(
  '[CostCenters API] Create/Upsert Cost Center Success',
  props<{ costCenter: CostCenter; successMessage: string }>(),
);

export const UpsertCostCenterFail = createAction(
  '[CostCenters API] Create/Upsert Cost Center Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteCostCenter = createAction(
  '[CostCenters API] Delete Cost Center',
  props<{ refObjectId: number; costCenterId: number }>(),
);

export const DeleteCostCenterSuccess = createAction(
  '[CostCenters API] Delete Cost Center Success',
  props<{ costCenterId: number; successMessage: string }>(),
);

export const DeleteCostCenterFail = createAction(
  '[CostCenters API] Delete Cost Center Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CostCentersActions = {
  CostCentersLoad,
  CostCentersLoadSuccess,
  CostCentersLoadFail,
  UpsertCostCenter,
  UpsertCostCenterSuccess,
  UpsertCostCenterFail,
  DeleteCostCenter,
  DeleteCostCenterSuccess,
  DeleteCostCenterFail,
};

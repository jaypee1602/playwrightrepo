import { createAction, props } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { InformationUnit, InformationUnitsResponse } from '@app/shared/models';

export const InfoUnitsClearState = createAction('[InformationUnits API] Clear InfoUnits State');

export const loadInfoUnits = createAction(
  '[InformationUnits API] Load InfoUnits',
  props<{
    min?: string;
    max?: string;
    page?: string;
    size?: string;
    sort?: string;
    statusId?: string;
    category?: string;
    refObjectId?: string;
    userId?: string;
    partnerId?: string;
  }>(),
);

export const loadInfoUnitsLatestPage = createAction(
  '[InformationUnits API] Load InfoUnits Latest Page',
  props<{
    min?: string;
    max?: string;
    infoUnitId?: string;
  }>(),
);

export const loadInfoUnitsSuccess = createAction(
  '[InformationUnits API] Load InfoUnits Success',
  props<{ infoUnits: InformationUnitsResponse }>(),
);

export const loadInfoUnitsFail = createAction(
  '[InformationUnits API] Load InfoUnits Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const InfoUnitDelete = createAction('[InformationUnits Entity] Delete', props<{ id: number }>());

export const InfoUnitUnSelect = createAction('[InformationUnits Entity] unselect');

export const InfoUnitUpdate = createAction('[InformationUnits API] Update InfoUnit');

export const InfoUnitUpdateSuccess = createAction(
  '[InformationUnits API] Update InfoUnit Success',
  props<{ infoUnit: InformationUnit; successMessage?: string }>(),
);

export const InfoUnitUpdateFail = createAction(
  '[InformationUnits API] Update InfoUnit Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const InfoUnitStatusBumped = createAction(
  '[InformationUnits Entity] Status Bumped',
  props<{ infoUnit: InformationUnit }>(),
);

export const loadInfoUnitById = createAction(
  '[InformationUnits API] Load InfoUnit',
  props<{ infoUnitId: number }>(),
);

export const loadInfoUnitByIdSuccess = createAction(
  '[InformationUnits API] Load InfoUnit Success',
  props<{ infoUnit }>(),
);

export const loadInfoUnitByIdFail = createAction(
  '[InformationUnits API] Load InfoUnit Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const loadSelectedInfoUnit = createAction(
  '[InformationUnits API] Load selected InfoUnit',
  props<{ infoUnitId: number }>(),
);

export const loadSelectedInfoUnitSuccess = createAction(
  '[InformationUnits API] Load selected InfoUnit Success',
  props<{ infoUnit }>(),
);

export const loadSelectedInfoUnitFail = createAction(
  '[InformationUnits API] Load selected InfoUnit Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const InfoUnitsActions = {
  loadInfoUnitsLatestPage,
  loadInfoUnits,
  loadInfoUnitsSuccess,
  loadInfoUnitsFail,
  InfoUnitDelete,
  InfoUnitUnSelect,
  InfoUnitUpdate,
  InfoUnitUpdateSuccess,
  InfoUnitUpdateFail,
  InfoUnitStatusBumped,
  loadInfoUnitById,
  loadInfoUnitByIdSuccess,
  loadInfoUnitByIdFail,
  loadSelectedInfoUnit,
  loadSelectedInfoUnitSuccess,
  loadSelectedInfoUnitFail,
  InfoUnitsClearState,
};

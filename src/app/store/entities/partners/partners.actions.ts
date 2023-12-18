import { createAction, props } from '@ngrx/store';
import { Partner } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const PartnersLoad = createAction('[Partners API] Load Partners');

export const PartnersLoadSuccess = createAction(
  '[Partners API] Loaded Partners Successfully',
  props<{ partners: Partner[] }>(),
);

export const PartnersLoadFail = createAction(
  '[Partners API] Loaded Partners Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const UpsertPartner = createAction(
  '[Partners API] Create/Update Partner',
  props<{ partner: Partial<Partner> }>(),
);

export const UpsertPartnerSuccess = createAction(
  '[Partners API] Create/Update Partner Successfully',
  props<{ partner: Partner; successMessage?: string }>(),
);

export const UpsertPartnerFail = createAction(
  '[Partners API] Create/Update Partner Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const DeletePartner = createAction('[Partners API] Delete', props<{ id: number }>());

export const DeletePartnerSuccess = createAction(
  '[Partners API] Deleted Successfully',
  props<{ id: number; successMessage: string }>(),
);

export const DeletePartnerFail = createAction(
  '[Partners API] Deleted Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const PartnersActions = {
  PartnersLoad,
  PartnersLoadSuccess,
  PartnersLoadFail,
  UpsertPartner,
  UpsertPartnerSuccess,
  UpsertPartnerFail,
  DeletePartner,
  DeletePartnerSuccess,
  DeletePartnerFail,
};

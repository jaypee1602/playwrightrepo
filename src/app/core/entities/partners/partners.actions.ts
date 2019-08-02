import {createAction, props} from '@ngrx/store';
import {Partner} from '@app/core/models';

export const PartnersLoad = createAction(
  '[Partners API] Load Partners'
);

export const PartnersLoadSuccess = createAction(
  '[Partners API] Loaded Partners Successfully',
  props<{ partners: Partner[] }>()
);

export const PartnersLoadFail = createAction(
  '[Partners API] Loaded Partners Failed',
  props<{ error: any }>()
);

export const UpsertPartner = createAction(
  '[Partners API] Create/Update Partner',
  props<{ partner: Partner }>()
);

export const UpsertPartnerSuccess = createAction(
  '[Partners API] Create/Update Partner Successfully',
  props<{ partner: Partner }>()
);

export const UpsertPartnerFail = createAction(
  '[Partners API] Create/Update Partner Failed',
  props<{ error: any }>()
);

export const PartnersActions = {
  PartnersLoad, PartnersLoadSuccess, PartnersLoadFail,
  UpsertPartner, UpsertPartnerSuccess, UpsertPartnerFail
};

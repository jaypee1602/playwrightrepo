import { createAction, props } from '@ngrx/store';
import { Partner } from '@app/core/models';

export const PartnersLoad = createAction(
  '[Partners API] Load '
);

export const PartnersLoadSuccess = createAction(
  '[Partners API] Loaded Successfully',
  props<{ partners: Partner[] }>()
);

export const PartnersLoadFail = createAction(
  '[Partners API] Loaded Failed',
  props<{ error: any }>()
);

export const PartnersActions = {
  PartnersLoad, PartnersLoadSuccess, PartnersLoadFail
};

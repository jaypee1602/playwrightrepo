import { HttpErrorResponse } from '@angular/common/http';
import { createAction, props } from '@ngrx/store';

export const ActionItemsTriggerBankLogin = createAction(
  '[ActionItems API] Trigger Bank Login',
  props<{ actionItemId: number }>(),
);

export const ActionItemsTriggerBankLoginSuccess = createAction(
  '[ActionItems API] Trigger Bank Login Success',
  props<{ data: any }>(), // I don't know yet
);

export const ActionItemsTriggerBankLoginFail = createAction(
  '[ActionItems API] Trigger Bank Login Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const ActionItemsLoad = createAction('[ActionItems API] Action Items Load');

export const ActionItemsLoadSuccess = createAction(
  '[ActionItems API] Action Items Load Success',
  props<{ actionItems: any }>(), // I don't know yet
);

export const ActionItemsLoadFail = createAction(
  '[ActionItems API] Action Items Load Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const ActionItemsActions = {
  ActionItemsTriggerBankLogin,
  ActionItemsTriggerBankLoginSuccess,
  ActionItemsTriggerBankLoginFail,
  ActionItemsLoad,
  ActionItemsLoadSuccess,
  ActionItemsLoadFail,
};

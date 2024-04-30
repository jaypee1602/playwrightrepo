import { createAction, props } from '@ngrx/store';
import { User, UserRights, UserSettings } from '@app/shared/models';
import { HttpErrorResponse } from '@angular/common/http';

export const MyUserLoad = createAction('[My User API] Load My User');

export const MyUserLoadSuccess = createAction('[My User API] Load My User Success', props<{ user: User }>());

export const MyUserLoadFail = createAction(
  '[My User API] Load My User Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const MyUserRightsLoad = createAction('[My User API] Load My User Rights', props<{ user: User }>());

export const MyUserRightsLoadSuccess = createAction(
  '[My User API] Load My User Rights Success',
  props<{ userRights: UserRights }>(),
);

export const MyUserRightsLoadFail = createAction(
  '[My User API] Load My User Rights Fail',
  props<{ error?: HttpErrorResponse }>(),
);

export const MyUserSettingsLoad = createAction('[Widgets API] Load My User Settings');

export const MyUserSettingsLoadSuccess = createAction(
  '[Widgets API] Load My User Settings Success',
  props<{ userSettings: UserSettings }>(),
);

export const MyUserSettingsLoadFail = createAction(
  '[Widgets API] Load My User Settings Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const MyUserSettingsUpdate = createAction(
  '[Widgets API] Update User Settings',
  props<{ userSettings: UserSettings }>(),
);

export const MyUserSettingsUpdateSuccess = createAction(
  '[Widgets API] Update User Settings Success',
  props<{ userSettings: UserSettings }>(),
);

export const MyUserSettingsUpdateFail = createAction(
  '[Widgets API] Update User Settings Fail',
  props<{ error: HttpErrorResponse }>(),
);

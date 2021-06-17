import { createAction, props } from '@ngrx/store';
import { User, UserRights, UserSettings } from '@app/core/models';

export const MyUserLoad = createAction('[My User API] Load My User');

export const MyUserLoadSuccess = createAction('[My User API] Load My User Success', props<{ user: User }>());

export const MyUserLoadFail = createAction('[My User API] Load My User Fail', props<{ error: any }>());

export const MyUserRightsLoad = createAction('[Users API] Load My User Rights', props<{ user: User }>());

export const MyUserRightsLoadSuccess = createAction(
  '[Users API] Load My User Rights Success',
  props<{ userRights: UserRights }>(),
);

export const MyUserRightsLoadFail = createAction(
  '[Users API] Load My User Rights Fail',
  props<{ error: any }>(),
);

export const MyUserSettingsLoad = createAction('[Users API] Load My User Settings');

export const MyUserSettingsLoadSuccess = createAction(
  '[Users API] Load My User Settings Success',
  props<{ userSettings: UserSettings }>(),
);

export const MyUserSettingsLoadFail = createAction(
  '[Users API] Load My User Settings Fail',
  props<{ error: any }>(),
);

export const MyUserSettingsUpdate = createAction(
  '[Users API] Update User Settings',
  props<{ userSettings: UserSettings }>(),
);

export const MyUserSettingsUpdateSuccess = createAction(
  '[Users API] Update User Settings Success',
  props<{ userSettings: UserSettings }>(),
);

export const MyUserSettingsUpdateFail = createAction(
  '[Users API] Update User Settings Fail',
  props<{ error: any }>(),
);

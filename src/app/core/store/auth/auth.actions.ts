import {createAction, props} from '@ngrx/store';

export const loginStart = createAction(
  '[Login Page] Login Start',
  props<{ username: string; password: string }>()
);

export const loginSuccess = createAction(
  '[Login Page] Login Success',
  props<{ token: string, userUuid: string, workspaceUuid: string }>()
);

export const loginFailure = createAction(
  '[Login Page] Login Failure',
  props<{ error: string }>()
);

export const authSuccess = createAction(
  '[Auth] Authorized User',
  props<{ token: string }>()
);

export const loginRedirect = createAction(
  '[Auth] Url Before Login',
  props<{ redirectUrl: string }>()
);

export const logout = createAction(
  '[Auth] Logout'
);




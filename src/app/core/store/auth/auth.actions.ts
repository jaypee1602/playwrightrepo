import {createAction, props} from '@ngrx/store';

export const authSuccess = createAction(
  '[Auth] Authorized User',
  props<{ token: string }>()
);

export const logout = createAction(
  '[Auth] Logout'
);




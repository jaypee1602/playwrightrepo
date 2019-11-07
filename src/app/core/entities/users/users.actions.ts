import {createAction, props} from '@ngrx/store';
import {User} from '@app/core/models';

export const UsersLoad = createAction(
  '[Users API] Load '
);

export const UsersLoadSuccess = createAction(
  '[Users API] Loaded Successfully',
  props<{ users: User[] }>()
);

export const UsersLoadFail = createAction(
  '[Users API] Loaded Failed',
  props<{ error: any }>()
);

export const MyUserLoad = createAction(
  '[My User API] Load '
);

export const MyUserLoadSuccess = createAction(
  '[My User API] Loaded Successfully',
  props<{ user: User }>()
);

export const MyUserLoadFail = createAction(
  '[My User API] Loaded Failed',
  props<{ error: any }>()
);

export const UsersActions = {
  UsersLoad,
  UsersLoadSuccess,
  UsersLoadFail,
  MyUserLoad,
  MyUserLoadSuccess,
  MyUserLoadFail
};

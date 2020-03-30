import {createAction, props} from '@ngrx/store';
import {User, UserRights} from '@app/core/models';

export const MyUserLoad = createAction(
  '[My User API] Load My User'
);

export const MyUserLoadSuccess = createAction(
  '[My User API] Loaded My User Successfully',
  props<{ user: User }>()
);

export const MyUserLoadFail = createAction(
  '[My User API] Loaded My User Failed',
  props<{ error: any }>()
);

export const UserRightsLoad = createAction(
  '[Users API] Load User Rights',
  props<{ user: User }>()
);

export const UserRightsLoadSuccess = createAction(
  '[Users API] Load User Rights Success',
  props<{ userRights: UserRights }>()
);

export const UserRightsLoadFail = createAction(
  '[Users API] Load User Rights Fail',
  props<{ error: any }>()
);





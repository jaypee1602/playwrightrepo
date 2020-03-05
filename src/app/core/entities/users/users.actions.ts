import {createAction, props} from '@ngrx/store';
import {User} from '@app/core/models';
import {UserRights} from '@app/core/models/userRights.model';

export const UsersLoad = createAction(
  '[Users API] Load Users'
);

export const UsersLoadSuccess = createAction(
  '[Users API] Load Users Success',
  props<{ users: User[] }>()
);

export const UsersLoadFail = createAction(
  '[Users API] Load Users Fail',
  props<{ error: any }>()
);

export const BatchUsersRightsLoad = createAction(
  '[Users API] Load Users Rights',
  props<{ users: User[] }>()
);

export const BatchUsersRightsLoadSuccess = createAction(
  '[Users API] Load Users Rights Success',
  props<{ rightsForUsers: UserRights[] }>()
);

export const BatchUsersRightsUpdate = createAction(
  '[Users API] Update Users Rights',
  props<{ rightsForUsers: UserRights[] }>()
);

export const BatchUsersRightsUpdateSuccess = createAction(
  '[Users API] Update Users Rights Success',
  props<{ rightsForUsers: UserRights[] }>()
);

export const BatchUsersRightsUpdateFail = createAction(
  '[Users API] Update Users Rights Fail',
  props<{ error: any }>()
);

export const BatchUsersRightsLoadFail = createAction(
  '[Users API] Load Users Rights Fail',
  props<{ error: any }>()
);

export const UpsertUser = createAction(
  '[Users API] Create/Update User',
  props<{ user: User }>()
);

export const UpsertUserSuccess = createAction(
  '[Users API] Create/Update User Successfully',
  props<{ user: User }>()
);

export const UpsertUserFail = createAction(
  '[Users API] Create/Update User Failed',
  props<{ error: any }>()
);

export const DeleteUser = createAction(
  '[Users API] Delete',
  props<{ id: number }>()
);

export const DeleteUserSuccess = createAction(
  '[Users API] Deleted Successfully',
  props<{ id: number, successMessage: string }>()
);

export const DeleteUserFail = createAction(
  '[Users API] Deleted Failed',
  props<{ error: any }>()
);

export const MyUserLoad = createAction(
  '[My User API] Load'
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
  BatchUsersRightsLoad,
  BatchUsersRightsLoadSuccess,
  BatchUsersRightsLoadFail,
  BatchUsersRightsUpdate,
  BatchUsersRightsUpdateSuccess,
  BatchUsersRightsUpdateFail,
  UpsertUser,
  UpsertUserSuccess,
  UpsertUserFail,
  DeleteUser,
  DeleteUserSuccess,
  DeleteUserFail,
  MyUserLoad,
  MyUserLoadSuccess,
  MyUserLoadFail
};

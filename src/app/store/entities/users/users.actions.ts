import { HttpErrorResponse } from '@angular/common/http';
import { User, UserRights } from '@app/shared/models';
import { createAction, props } from '@ngrx/store';

export const UsersLoad = createAction('[Users API] Load Users');

export const UsersLoadSuccess = createAction('[Users API] Load Users Success', props<{ users: User[] }>());

export const UsersLoadFail = createAction(
  '[Users API] Load Users Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const FetchUsersRightsWithIds = createAction(
  '[Users API] Load Users Rights With Ids',
  props<{ usersIds: number[] }>(),
);

export const FetchUsersRightsWithIdsSuccess = createAction(
  '[Users API] Load Users Rights With Ids Success',
  props<{ rightsForUsers: UserRights[] }>(),
);

export const FetchUsersRightsWithIdsFail = createAction(
  '[Users API] Load Users Rights With Ids Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const BatchUsersRightsLoad = createAction('[Users API] Load Users Rights');

export const BatchUsersRightsLoadSuccess = createAction(
  '[Users API] Load Users Rights Success',
  props<{ rightsForUsers: UserRights[] }>(),
);

export const BatchUsersRightsUpdate = createAction(
  '[Users API] Update Users Rights',
  props<{ rightsForUsers: UserRights[] }>(),
);

export const BatchUsersRightsUpdateSuccess = createAction(
  '[Users API] Update Users Rights Success',
  props<{ rightsForUsers: UserRights[] }>(),
);

export const BatchUsersRightsUpdateFail = createAction(
  '[Users API] Update Users Rights Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const BatchUsersRightsLoadFail = createAction(
  '[Users API] Load Users Rights Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const UpsertUser = createAction('[Users API] Create/Update User', props<{ user: Partial<User> }>());

export const UpsertUserSuccess = createAction(
  '[Users API] Create/Update User Successfully',
  props<{ user: User }>(),
);

export const UpsertUserFail = createAction(
  '[Users API] Create/Update User Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const UpsertBatchUser = createAction(
  '[Users API] Create Batch of Users',
  props<{ users: Partial<User>[] }>(),
);

export const UpsertBatchUserSuccess = createAction(
  '[Users API] Create/Update Batch of User Successfully',
  props<{ users: User[] }>(),
);

export const DeleteUser = createAction('[Users API] Delete', props<{ id: number }>());

export const DeleteUserSuccess = createAction(
  '[Users API] Deleted Successfully',
  props<{ id: number; successMessage: string }>(),
);

export const UpdateUserRights = createAction(
  '[Users API] Update User Rights',
  props<{ userRights: UserRights }>(),
);

export const UpdateUserRightsSuccess = createAction(
  '[Users API] Update User Rights Success',
  props<{ rightsForUser: UserRights; userId: number }>(),
);

export const UpdateUserRightsFail = createAction(
  '[Users API] Update User Rights Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const CreateUserWithRightsCloning = createAction(
  '[Users API] Create User With Rights Cloning',
  props<{ user: Partial<User>; cloneRightsFromUserId: number }>(),
);

export const CreateUserWithRightsCloningSuccess = createAction(
  '[Users API] Create User With Rights Cloning Success',
  props<{ user: User }>(),
);

export const CreateUserWithRightsCloningFail = createAction(
  '[Users API] Create User With Rights Cloning Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const DeleteUserFail = createAction(
  '[Users API] Deleted Failed',
  props<{ error: HttpErrorResponse }>(),
);

export const FetchSingleUserRights = createAction(
  '[Users API] Fetch Single User Rights',
  props<{ userId: number }>(),
);

export const FetchSingleUserRightsSuccess = createAction(
  '[Users API] Fetch Single User Rights Success',
  props<{ userRights: UserRights }>(),
);

export const FetchSingleUserRightsFail = createAction(
  '[Users API] Fetch Single User Rights Fail',
  props<{ error: HttpErrorResponse }>(),
);

export const UsersActions = {
  UsersLoad,
  UsersLoadSuccess,
  UsersLoadFail,
  FetchUsersRightsWithIds,
  FetchUsersRightsWithIdsSuccess,
  FetchUsersRightsWithIdsFail,
  BatchUsersRightsLoad,
  BatchUsersRightsLoadSuccess,
  BatchUsersRightsLoadFail,
  BatchUsersRightsUpdate,
  BatchUsersRightsUpdateSuccess,
  BatchUsersRightsUpdateFail,
  UpsertUser,
  UpsertUserSuccess,
  UpsertUserFail,
  UpsertBatchUser,
  UpsertBatchUserSuccess,
  UpdateUserRights,
  UpdateUserRightsSuccess,
  UpdateUserRightsFail,
  DeleteUser,
  DeleteUserSuccess,
  DeleteUserFail,
  CreateUserWithRightsCloning,
  CreateUserWithRightsCloningSuccess,
  CreateUserWithRightsCloningFail,
  FetchSingleUserRights,
  FetchSingleUserRightsSuccess,
  FetchSingleUserRightsFail,
};

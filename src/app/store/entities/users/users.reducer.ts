import { User, UserRights } from '@app/shared/models';
import { EntityAdapter, EntityState, createEntityAdapter } from '@ngrx/entity';
import { Action, createReducer, on } from '@ngrx/store';
import { UsersActions } from './users.actions';

export interface UsersState extends EntityState<User> {
  usersRights: UserRights[];
  isLoading: boolean;
  isRightsLoading: boolean;
  isUserUpdateLoading: boolean;
  selectUserRightsUpdatedSuccessfully?: boolean;
}
export const adapter: EntityAdapter<User> = createEntityAdapter<User>();
export const initialState: UsersState = adapter.getInitialState({
  usersRights: [],
  isLoading: false,
  isRightsLoading: false,
  isUserUpdateLoading: false,
  selectUserRightsUpdatedSuccessfully: false,
});

const reducer = createReducer(
  initialState,
  on(UsersActions.UsersLoad, (state) => ({ ...state, isLoading: true })),
  on(UsersActions.UsersLoadSuccess, (state, { users }) =>
    adapter.upsertMany(users, { ...state, isLoading: false }),
  ),
  on(UsersActions.FetchSingleUserRights, (state) => ({
    ...state,
    isRightsLoading: true,
  })),
  on(UsersActions.FetchSingleUserRightsSuccess, (state, { userRights }) => {
    const userIndex = state.usersRights?.findIndex((user) => user.userId === userRights.userId);
    const updatedRights =
      userIndex === -1
        ? [...state.usersRights, userRights]
        : state.usersRights.map((user) => (user.userId === userRights.userId ? userRights : user));
    return {
      ...state,
      usersRights: updatedRights,
      isRightsLoading: false,
    };
  }),
  on(UsersActions.FetchSingleUserRightsFail, (state) => ({
    ...state,
    isRightsLoading: false,
  })),
  on(UsersActions.BatchUsersRightsLoad, (state) => ({
    ...state,
    isRightsLoading: true,
  })),
  on(
    UsersActions.BatchUsersRightsLoadSuccess,
    UsersActions.BatchUsersRightsUpdateSuccess,
    (state, { rightsForUsers }) => {
      const existingRights = JSON.parse(JSON.stringify(state.usersRights));
      rightsForUsers.forEach((secondItem) => {
        const existingIndex = existingRights.findIndex((firstItem) => firstItem.userId === secondItem.userId);

        if (existingIndex !== -1) {
          existingRights[existingIndex] = secondItem;
        } else {
          existingRights.push(secondItem);
        }
      });
      return {
        ...state,
        usersRights: existingRights,
        isRightsLoading: false,
      };
    },
  ),
  on(UsersActions.FetchUsersRightsWithIds, (state) => ({
    ...state,
    isRightsLoading: true,
  })),

  on(UsersActions.FetchUsersRightsWithIdsSuccess, (state, { rightsForUsers }) => {
    const existingRights = JSON.parse(JSON.stringify(state.usersRights));
    rightsForUsers.forEach((secondItem) => {
      const existingIndex = existingRights.findIndex((firstItem) => firstItem.userId === secondItem.userId);

      if (existingIndex !== -1) {
        existingRights[existingIndex] = secondItem;
      } else {
        existingRights.push(secondItem);
      }
    });
    return {
      ...state,
      usersRights: existingRights,
      isRightsLoading: false,
    };
  }),

  on(UsersActions.FetchUsersRightsWithIdsFail, (state) => ({
    ...state,
    isRightsLoading: false,
  })),

  on(UsersActions.BatchUsersRightsLoadFail, (state) => ({
    ...state,
    isRightsLoading: false,
  })),

  on(UsersActions.BatchUsersRightsUpdate, (state) => ({
    ...state,
    isRightsLoading: true,
  })),
  on(UsersActions.BatchUsersRightsUpdateFail, (state) => ({
    ...state,
    isRightsLoading: false,
  })),

  on(UsersActions.UsersLoadFail, (state) => ({ ...state, isLoading: false })),

  on(UsersActions.CreateUserWithRightsCloning, UsersActions.UpsertUser, (state) => ({
    ...state,
    isUserUpdateLoading: true,
  })),
  on(UsersActions.UpsertUserSuccess, UsersActions.CreateUserWithRightsCloningSuccess, (state, { user }) =>
    adapter.upsertOne(user, { ...state, isUserUpdateLoading: false }),
  ),
  on(UsersActions.CreateUserWithRightsCloningFail, UsersActions.UpsertUserFail, (state) => ({
    ...state,
    isUserUpdateLoading: false,
  })),
  on(UsersActions.UpsertBatchUserSuccess, (state, { users }) => adapter.upsertMany(users, { ...state })),
  on(UsersActions.DeleteUserSuccess, (state, { id }) => adapter.removeOne(id, { ...state })),
  on(UsersActions.UpdateUserRights, (state) => ({
    ...state,
    selectUserRightsUpdatedSuccessfully: false,
  })),
  on(UsersActions.UpdateUserRightsSuccess, (state, { rightsForUser }) => ({
    ...state,
    usersRights: state.usersRights.map((item) =>
      item.userId === rightsForUser.userId ? rightsForUser : item,
    ),
    selectUserRightsUpdatedSuccessfully: true,
  })),
  on(UsersActions.UpdateUserRightsFail, (state) => ({
    ...state,
    selectUserRightsUpdatedSuccessfully: false,
  })),
);

export function UsersReducer(state: UsersState, action: Action): UsersState {
  return reducer(state, action);
}

export const UsersSelectors = adapter.getSelectors();

import { Action, createReducer, on } from '@ngrx/store';
import { EntityState, createEntityAdapter, EntityAdapter } from '@ngrx/entity';
import { User, UserRights } from '@app/core/models';
import { UsersActions } from './users.actions';

export interface UsersState extends EntityState<User> {
  usersRights: UserRights[];
  isLoading: boolean;
  isRightsLoading: boolean;
}
export const adapter: EntityAdapter<User> = createEntityAdapter<User>();
export const initialState: UsersState = adapter.getInitialState({
  usersRights: [],
  isLoading: false,
  isRightsLoading: false,
});

const reducer = createReducer(
  initialState,
  on(UsersActions.UsersLoad, (state) => ({ ...state, isLoading: true })),
  on(UsersActions.UsersLoadSuccess, (state, { users }) =>
    adapter.upsertMany(users, { ...state, isLoading: false }),
  ),

  on(UsersActions.BatchUsersRightsLoad, (state) => ({
    ...state,
    isRightsLoading: true,
  })),
  on(UsersActions.BatchUsersRightsLoadSuccess, (state, { rightsForUsers }) => ({
    ...state,
    usersRights: rightsForUsers,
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
  on(UsersActions.BatchUsersRightsUpdateSuccess, (state, { rightsForUsers }) => ({
    ...state,
    usersRights: rightsForUsers,
    isRightsLoading: false,
  })),
  on(UsersActions.BatchUsersRightsUpdateFail, (state) => ({
    ...state,
    isRightsLoading: false,
  })),

  on(UsersActions.UsersLoadFail, (state) => ({ ...state, isLoading: false })),
  on(UsersActions.UpsertUserSuccess, UsersActions.CreateUserWithRightsCloningSuccess, (state, { user }) =>
    adapter.upsertOne(user, { ...state }),
  ),

  on(UsersActions.DeleteUserSuccess, (state, { id }) => adapter.removeOne(id, state)),

  on(UsersActions.UpdateUserRightsSuccess, (state, { rightsForUser }) => ({
    ...state,
    usersRights: state.usersRights.map((item) =>
      item.userId === rightsForUser.userId ? rightsForUser : item,
    ),
  })),
);

export function UsersReducer(state: UsersState, action: Action) {
  return reducer(state, action);
}

export const UsersSelectors = adapter.getSelectors();

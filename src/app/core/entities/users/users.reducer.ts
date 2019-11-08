import {Action, createReducer, on} from '@ngrx/store';
import {EntityState, createEntityAdapter, EntityAdapter} from '@ngrx/entity';
import {User} from '@app/core/models';
import {UsersActions} from './users.actions';


export interface UsersState extends EntityState<User> {
  isLoading: boolean;
  myUserIsLoading: boolean;
  myUser: User;
}
export const adapter: EntityAdapter<User> = createEntityAdapter<User>();
export const initialState: UsersState = adapter.getInitialState({
  isLoading: false,
  myUserIsLoading: false,
  myUser: null,
});

const reducer = createReducer(
  initialState,
  on(UsersActions.UsersLoad, (state) => ({...state, isLoading: true})),
  on(UsersActions.UsersLoadSuccess, (state, {users}) =>
    adapter.upsertMany(users, {...state, isLoading: false})
  ),
  on(UsersActions.UsersLoadFail, (state) => ({...state, isLoading: false})),
  on(UsersActions.UpsertUserSuccess, (state, {user}) =>
    adapter.upsertOne(user, {...state})
  ),
  on(UsersActions.DeleteUserSuccess, (state, {id}) =>
    adapter.removeOne(id, state)
  ),
  on(UsersActions.MyUserLoad, (state) => ({...state, myUserIsLoading: true})),
  on(UsersActions.MyUserLoadSuccess, (state, {user}) =>
    ({...state, myUser: user, myUserIsLoading: true})
  ),
  on(UsersActions.MyUserLoadFail, (state) => ({...state, myUserIsLoading: false}))
);

export function UsersReducer(state: UsersState, action: Action) {
  return reducer(state, action);
}

export const UsersSelectors = adapter.getSelectors();

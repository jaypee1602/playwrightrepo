import { Action, createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';

export interface AuthState {
  isLoggedIn: boolean;
  token: string;
}

export const initialState: AuthState = {
  isLoggedIn: false,
  token: null,
};

const authReducer = createReducer(
  initialState,
  on(AuthActions.authSuccess, (state, { token }) => ({
    ...state,
    token,
    isLoggedIn: true,
  })),
  on(AuthActions.logout, () => initialState),
);

export function reducer(state: AuthState | undefined, action: Action): AuthState {
  return authReducer(state, action);
}

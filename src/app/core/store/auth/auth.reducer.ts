import { Action, createReducer, on } from '@ngrx/store';
import * as AuthActions from './auth.actions';


export interface AuthState {
  isLoggedIn: boolean;
  isLoading: boolean;
  errorMessage: string | null;
  token: string | null;
  redirectUrl: string | null;
}

export const initialState: AuthState = {
  isLoggedIn: false,
  isLoading: false,
  errorMessage: null,
  token: null,
  redirectUrl: null
};

const authReducer = createReducer(
  initialState,
  on(AuthActions.loginStart, state => ({ ...state, isLoading: true })),
  on(AuthActions.loginSuccess, (state) => ({ ...state, isLoggedIn: true, isLoading: false })),
  on(AuthActions.loginFailure, state => ({ ...state, isLoading: false, errorMessage: 'Incorrect email and/or password.' })),
  on(AuthActions.authSuccess, (state, { token }) => ({ ...state, token })),
  on(AuthActions.loginRedirect, (state, { redirectUrl }) => ({ ...state, redirectUrl })),
);

export function reducer(state: AuthState | undefined, action: Action) {
  return authReducer(state, action);
}

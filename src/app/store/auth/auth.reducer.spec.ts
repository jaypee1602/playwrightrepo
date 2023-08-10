import { Action } from '@ngrx/store';
import { reducer, initialState } from './auth.reducer';
import { authSuccess, logout } from './auth.actions';

describe('Auth Reducer', () => {
  const token =
    'token: "v2.local.vJIjS3V3Oto8Pq44Kr_vNUaTWt4muBnWP6dczR25ET2WgiSL0o0rS62Be9SAgjyEWdLv5YzcECcZlZpyQR-StOaG9N3kT8aS5uuX' +
    '-Oh5mNfvcAh9YxvCrvAOhvqK5Fura6pTezhIX_BiW2HyyIVJ7Gz2LcFaliW8PSnGk0FeH7NnvqI7hGjQY8KRxQEcLjIpGtlujhhDci1itA"';

  describe('unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as Action;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Auth] Authorized User', () => {
    it('should add token to state', () => {
      const action = authSuccess({ token });
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        token,
        isLoggedIn: true,
      });
    });
  });

  describe('[Auth] Logout', () => {
    it('should have only state', () => {
      const action = logout();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
      });
    });
  });
});

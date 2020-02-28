import {reducer, initialState} from './auth.reducer';
import {loginStart, loginSuccess, loginFailure, authSuccess, loginRedirect, logout} from './auth.actions';

describe('Auth Reducer', () => {

  const email = 'name@email.com';
  const password = 'password';
  const token = 'token: "v2.local.vJIjS3V3Oto8Pq44Kr_vNUaTWt4muBnWP6dczR25ET2WgiSL0o0rS62Be9SAgjyEWdLv5YzcECcZlZpyQR-StOaG9N3kT8aS5uuX' +
    '-Oh5mNfvcAh9YxvCrvAOhvqK5Fura6pTezhIX_BiW2HyyIVJ7Gz2LcFaliW8PSnGk0FeH7NnvqI7hGjQY8KRxQEcLjIpGtlujhhDci1itA"';
  const userUuid = 'f9df8366-492c-4d72-8cf6-6ec8c94f02d8';
  const workspaceUuid = '1aa3b33f-9c5b-4cf1-bd45-a6b13c64461e';
  const redirectUrl = '/upv';
  const error = new Error();

  describe('an unknown action', () => {
    it('should return the previous state', () => {
      const action = {} as any;

      const result = reducer(initialState, action);

      expect(result).toBe(initialState);
    });
  });

  describe('[Login Page] Login Start', () => {
    it('should toggle isLoading in state', () => {
      const action = loginStart({email, password});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        errorMessage: null,
        isLoading: true
      });
    });
  });

  describe('[Login Page] Login Success', () => {
    it('should toggle isLoading in state', () => {
      const action = loginSuccess({token, userUuid, workspaceUuid});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        isLoading: false
      });
    });
  });

  describe('[Login Page] Login Failure', () => {
    it('should toggle isLoggedIn, isLoading in state, clear token, add errorMessage', () => {
      const action = loginFailure({error: error.message});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        token: null,
        isLoggedIn: false,
        isLoading: false,
        errorMessage: 'Invalid username or password'
      });
    });
  });

  describe('[Auth] Authorized User', () => {
    it('should add token to state', () => {
      const action = authSuccess({token});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        token,
        isLoggedIn: true
      });
    });
  });

  describe('[Auth] Url Before Login', () => {
    it('should add redirectUrl to state', () => {
      const action = loginRedirect({redirectUrl});
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState,
        redirectUrl
      });
    });
  });

  describe('[Auth] Url Before Login', () => {
    it('should have only state', () => {
      const action = logout();
      const result = reducer(initialState, action);

      expect(result).toEqual({
        ...initialState
      });
    });
  });
});

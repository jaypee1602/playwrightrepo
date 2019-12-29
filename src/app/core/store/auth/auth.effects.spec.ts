import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable, of} from 'rxjs';
import {AuthEffects} from './auth.effects';
import {RouterTestingModule} from '@angular/router/testing';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import {MemoizedSelector, Store} from '@ngrx/store';
import {HttpClientModule} from '@angular/common/http';
import {Router} from '@angular/router';
import {ApiService, StoreService} from '@app/core/services';
import {loginStart, loginSuccess, loginFailure, authSuccess, loginRedirect, logout} from './auth.actions';
import {routesList} from '@app/constants';
import * as fromAuth from './auth.reducer';
import {selectRedirectUrl} from '@app/core/store/auth/auth.selectors';


describe('AuthEffects', () => {
  let apiService: ApiService;
  let storeService: StoreService;
  let routerService: any;
  let effects: AuthEffects;
  let store: MockStore<fromAuth.AuthState>;
  let redirectUrlStore: MemoizedSelector<fromAuth.AuthState, string>;
  let actions$: Observable<any>;

  const username = 'name';
  const password = 'password';
  const token = 'token: "v2.local.vJIjS3V3Oto8Pq44Kr_vNUaTWt4muBnWP6dczR25ET2WgiSL0o0rS62Be9SAgjyEWdLv5YzcECcZlZpyQR-StOaG9N3kT8aS5uuX' +
    '-Oh5mNfvcAh9YxvCrvAOhvqK5Fura6pTezhIX_BiW2HyyIVJ7Gz2LcFaliW8PSnGk0FeH7NnvqI7hGjQY8KRxQEcLjIpGtlujhhDci1itA"';
  const userUuid = 'f9df8366-492c-4d72-8cf6-6ec8c94f02d8';
  const workspaceUuid = '1aa3b33f-9c5b-4cf1-bd45-a6b13c64461e';
  const redirectUrl = '/upv';
  const error = 'Invalid username or password';

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AuthEffects,
        {
          provide: ApiService,
          useValue: {
            login: jest.fn()
          },
        },
        {
          provide: StoreService,
          useValue: {
            store: jest.fn(),
            remove: jest.fn()
          },
        },
        {
          provide: Router,
          useValue: { navigate: jest.fn() },
        },
        provideMockActions(() => actions$),
        provideMockStore()
      ],
      imports: [
        HttpClientModule,
        RouterTestingModule
      ]
    });

    apiService = TestBed.get(ApiService);
    storeService = TestBed.get(StoreService);
    routerService = TestBed.get(Router);
    store = TestBed.get(Store);
    effects = TestBed.get(AuthEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('login', () => {
    it('should return an loginSuccess action, with user information, on success', () => {
      const action = loginStart({ username, password });
      const outcome = loginSuccess({token, userUuid, workspaceUuid});

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: {token, userUuid, workspaceUuid} });
      const expected = cold('--b', { b: outcome });
      apiService.login = jest.fn(() => response);

      expect(effects.login$).toBeObservable(expected);
    });

    it('should throws error when token not received', () => {
      const action = loginStart({ username, password });
      const outcome = loginFailure({error: new Error('unexpected condition: token not received')});

      actions$ = hot('-a---', { a: action });
      const response = cold('-a|', { a: {token: null, userUuid, workspaceUuid} });
      const expected = cold('--b', { b: outcome });
      apiService.login = jest.fn(() => response);

      expect(effects.login$).toBeObservable(expected);
    });

    it('should return a new loginFailure action, with an error, on failure', () => {
      const action = loginStart({ username, password });
      const outcome = loginFailure({error: 'Invalid username or password'});

      actions$ = hot('-a---', { a: action });
      const response = cold('-#', {}, error);
      const expected = cold('--b', { b: outcome });
      apiService.login = jest.fn(() => response);

      expect(effects.login$).toBeObservable(expected);
    });
  });

  describe('loginSuccess', () => {
    it('should dispatch a loginSuccess action', (done: any) => {
      const action = loginSuccess({token, userUuid, workspaceUuid});
      const expectedAction = authSuccess({token});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});

      effects.loginSuccess$.subscribe(() => {
        expect(storeService.store).toHaveBeenCalled();
        expect(effects.loginSuccess$).toBeObservable(expected);
        done();
      });
    });
  });

  describe('loginRedirect', () => {
    it('should call navigate method', (done: any) => {
      const action = loginRedirect({redirectUrl});

      actions$ = of(action);

      effects.loginRedirect$.subscribe(() => {
        expect(routerService.navigate).toHaveBeenCalledWith([routesList.login]);
        done();
      });
    });
  });

  describe('clearStoreAndRedirect', () => {
    it('should call remove and navigate methods', (done: any) => {
      const action = loginFailure({error}) || logout();

      actions$ = of(action);

      effects.clearStoreAndRedirect$.subscribe(() => {
        expect(storeService.remove).toHaveBeenCalled();
        expect(routerService.navigate).toHaveBeenCalledWith([routesList.login]);
        done();
      });
    });
  });

  describe('redirectAfterLoginSuccess', () => {
    it('should call navigate method after success login', (done: any) => {
      const action = loginSuccess({token, userUuid, workspaceUuid});

      redirectUrlStore = store.overrideSelector(selectRedirectUrl, '/upv');

      actions$ = of(action);

      effects.redirectAfterLoginSuccess$.subscribe(() => {
        const nextUrl = !redirectUrl || redirectUrl === `/${routesList.login}` ? '' : redirectUrl;
        expect(routerService.navigate).toHaveBeenCalledWith([nextUrl]);
        done();
      });
    });
  });
});

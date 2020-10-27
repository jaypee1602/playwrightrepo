import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold} from 'jest-marbles';
import {Observable, of} from 'rxjs';
import {MatSnackBarModule} from '@angular/material';
import {AppEffects} from './app.effects';
import {NotificationService, StoreService} from '@app/core/services';
import {RefObjLoad} from '@app/core/entities/refObjects';
import {CategoriesLoad} from '@app/core/entities/categories';
import {authSuccess} from '@app/core/store/auth';
import {EntityActions} from '@app/core/entities/';
import {generateMockUser, User} from '@app/core/models';
import {MyUserLoad, MyUserLoadSuccess, UserRightsLoad} from '@app/core/store/user';
import {MockStore, provideMockStore} from '@ngrx/store/testing';
import {Store} from '@ngrx/store';
import {State} from '@app/core/store';
import {AuthService} from '@app/core/services/auth.service';

describe('AppEffects', () => {
  let notificationService: NotificationService;
  let actions$: Observable<any>;
  let effects: AppEffects;
  let store: MockStore<State>;

  const token = 'token: "v2.local.vJIjS3V3Oto8Pq44Kr_vNUaTWt4muBnWP6dczR25ET2WgiSL0o0rS62Be9SAgjyEWdLv5YzcECcZlZpyQR-StOaG9N3kT8aS5uuX' +
    '-Oh5mNfvcAh9YxvCrvAOhvqK5Fura6pTezhIX_BiW2HyyIVJ7Gz2LcFaliW8PSnGk0FeH7NnvqI7hGjQY8KRxQEcLjIpGtlujhhDci1itA"';
  const successMessage = 'message';
  const error = new Error();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        AppEffects,
        provideMockActions(() => actions$),
        provideMockStore(),
        {
          provide: StoreService,
          useValue: {
            retrieve: jest.fn()
          },
        },
        {
          provide: NotificationService,
          useValue: {
            open: jest.fn()
          },
        },
        {
          provide: AuthService,
          useValue: {
            decodedAccessToken: jest.fn()
          },
        },
      ],
      imports: [
        MatSnackBarModule
      ]
    });

    notificationService = TestBed.get(NotificationService);
    store = TestBed.get(Store);
    effects = TestBed.get(AppEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('appLoadAfterAuthSuccess', () => {
    it('should dispatch MyUserLoad and CategoriesLoad actions', (done: any) => {
      const action = authSuccess({token});
      const expectedAction1 = MyUserLoad();
      const expectedAction2 = CategoriesLoad();

      actions$ = of(action);

      const expected = cold('(ab|)', {a: expectedAction1, b: expectedAction2});

      effects.appLoadAfterAuthSuccess$.subscribe(() => {
        expect(effects.appLoadAfterAuthSuccess$).toBeObservable(expected);
        done();
      });
    });
  });

  describe('appLoadRefObject', () => {
    it('should dispatch RefObjLoad action', (done: any) => {
      const user: User = generateMockUser();

      const action = MyUserLoadSuccess({user});
      const expectedAction = RefObjLoad();

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});

      effects.appLoadRefObject$.subscribe(() => {
        expect(effects.appLoadRefObject$).toBeObservable(expected);
        done();
      });
    });
  });

  describe('appLoadUserRights', () => {
    it('should dispatch RefObjLoad action', (done: any) => {
      const user: User = generateMockUser();

      const action = MyUserLoadSuccess({user});
      const expectedAction = UserRightsLoad({user});

      actions$ = of(action);

      const expected = cold('(a|)', {a: expectedAction});

      effects.appLoadUserRights$.subscribe(() => {
        expect(effects.appLoadUserRights$).toBeObservable(expected);
        done();
      });
    });
  });

  describe('appSuccessNotifications', () => {
    it('should call notificationService open method with success message', (done: any) => {
      const action = EntityActions.UsersActions.DeleteUserSuccess({successMessage, id: 1});

      actions$ = of(action);

      effects.appSuccessNotifications$.subscribe(() => {
        expect(notificationService.open).toHaveBeenCalledWith(successMessage);
        done();
      });
    });
  });

  describe('appFailNotifications', () => {
    it('should call notificationService open method with error', (done: any) => {
      const action = EntityActions.UsersActions.DeleteUserFail({error});

      actions$ = of(action);

      effects.appFailNotifications$.subscribe(() => {
        expect(notificationService.open).toHaveBeenCalledWith(error, 'Fail', 'snackbar-fail');
        done();
      });
    });
  });
});

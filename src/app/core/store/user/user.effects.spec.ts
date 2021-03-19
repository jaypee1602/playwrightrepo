import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { ApiService } from '@app/core/services';
import {
  User,
  UserRights,
  generateMockUser,
  generateMockUserRights,
} from '@app/core/models';
import { UserEffects } from './user.effects';
import {
  MyUserLoad,
  MyUserLoadFail,
  MyUserLoadSuccess,
  UserRightsLoadFail,
  UserRightsLoad,
  UserRightsLoadSuccess,
} from './user.actions';

describe('UserEffects', () => {
  let apiService: ApiService;
  let effects: UserEffects;
  let actions$: Observable<any>;

  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UserEffects,
        {
          provide: ApiService,
          useValue: {
            getMyUser: jest.fn(),
            getUserRights: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.inject(ApiService);
    effects = TestBed.inject(UserEffects);
  });

  it('should be created', () => {
    expect(effects).toBeTruthy();
  });

  describe('loadMyUser', () => {
    it('should return an MyUserLoadSuccess action, with the user, on success', () => {
      const user: User = generateMockUser();
      const action = MyUserLoad();
      const outcome = MyUserLoadSuccess({ user });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: user });
      const expected = cold('--b', { b: outcome });
      apiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });

    it('should return an MyUserLoadFail action, with an error, on failure', () => {
      const action = MyUserLoad();
      const outcome = MyUserLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });
  });

  describe('getUserRights', () => {
    it('should return an UserRightsLoadSuccess action, with the user rights, on success', () => {
      const user: User = generateMockUser();
      const userRights: UserRights = generateMockUserRights();
      const action = UserRightsLoad({ user });
      const outcome = UserRightsLoadSuccess({ userRights });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: userRights });
      const expected = cold('--b', { b: outcome });
      apiService.getUserRights = jest.fn(() => response);

      expect(effects.getUserRights$).toBeObservable(expected);
    });

    it('should return an UserRightsLoadFail action, with an error, on failure', () => {
      const user: User = generateMockUser();
      const action = UserRightsLoad({ user });
      const outcome = UserRightsLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      apiService.getUserRights = jest.fn(() => response);

      expect(effects.getUserRights$).toBeObservable(expected);
    });
  });
});

import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable } from 'rxjs';
import { UsersApiService } from '@app/shared/services/api';
import { User, UserRights, generateMockUser, generateMockUserRights } from '@app/shared/models';
import { Action } from '@ngrx/store';
import { HttpErrorResponse } from '@angular/common/http';
import { MyUserEffects } from './my-user.effects';
import {
  MyUserLoad,
  MyUserLoadFail,
  MyUserLoadSuccess,
  MyUserRightsLoadFail,
  MyUserRightsLoad,
  MyUserRightsLoadSuccess,
} from './my-user.actions';

describe('MyUserEffects', () => {
  let usersApiService: UsersApiService;
  let effects: MyUserEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        MyUserEffects,
        {
          provide: UsersApiService,
          useValue: {
            getMyUser: jest.fn(),
            getUserRights: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    usersApiService = TestBed.inject(UsersApiService);
    effects = TestBed.inject(MyUserEffects);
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
      usersApiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });

    it('should return an MyUserLoadFail action, with an error, on failure', () => {
      const action = MyUserLoad();
      const outcome = MyUserLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      usersApiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });
  });

  describe('getUserRights', () => {
    it('should return an MyUserRightsLoadSuccess action, with the user rights, on success', () => {
      const user: User = generateMockUser();
      const userRights: UserRights = generateMockUserRights();
      const action = MyUserRightsLoad({ user });
      const outcome = MyUserRightsLoadSuccess({ userRights });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: userRights });
      const expected = cold('--b', { b: outcome });
      usersApiService.getUserRights = jest.fn(() => response);

      expect(effects.getUserRights$).toBeObservable(expected);
    });

    it('should return an MyUserRightsLoadFail action, with an error, on failure', () => {
      const user: User = generateMockUser();
      const action = MyUserRightsLoad({ user });
      const outcome = MyUserRightsLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      usersApiService.getUserRights = jest.fn(() => response);

      expect(effects.getUserRights$).toBeObservable(expected);
    });
  });
});

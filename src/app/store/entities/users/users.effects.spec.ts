import { TestBed } from '@angular/core/testing';
import { provideMockActions } from '@ngrx/effects/testing';
import { cold, hot } from 'jest-marbles';
import { Observable, of } from 'rxjs';
import { UsersEffects } from '@app/store/entities/users/users.effects';
import { UsersApiService } from '@app/shared/services/api';
import { User, generateMockUsers, generateMockUser } from '@app/shared/models';
import { Action, StoreModule } from '@ngrx/store';
import * as fromStore from '@app/store';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { TranslateLoader, TranslateModule } from '@ngx-translate/core';
import {
  UsersLoad,
  UsersLoadSuccess,
  UsersLoadFail,
  UpsertUser,
  UpsertUserSuccess,
  UpsertUserFail,
  DeleteUser,
  DeleteUserSuccess,
  DeleteUserFail,
} from './users.actions';

class FakeLoader implements TranslateLoader {
  getTranslation(lang: string): Observable<any> {
    return of({ KEY: 'Fake translation' });
  }
}

describe('UsersEffects', () => {
  let usersApiService: UsersApiService;
  let effects: UsersEffects;
  let actions$: Observable<Action>;

  const error = new HttpErrorResponse({ error: { message: 'some error' } });

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UsersEffects,
        {
          provide: UsersApiService,
          useValue: {
            getAllUsers: jest.fn(),
            upsertUser: jest.fn(),
            deleteUser: jest.fn(),
          },
        },
        provideMockActions(() => actions$),
      ],
      imports: [
        StoreModule.forRoot(fromStore.reducers, {
          metaReducers: fromStore.metaReducers,
        }),
        HttpClientTestingModule,
        TranslateModule.forRoot({
          loader: { provide: TranslateLoader, useClass: FakeLoader },
        }),
      ],
    });

    usersApiService = TestBed.inject(UsersApiService);
    effects = TestBed.inject(UsersEffects);
  });

  describe('loadUsers', () => {
    it('should return an UsersLoadSuccess action, with users, on success', () => {
      const users: User[] = generateMockUsers();
      const action = UsersLoad();
      const outcome = UsersLoadSuccess({ users });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: users });
      const expected = cold('--b', { b: outcome });
      usersApiService.getAllUsers = jest.fn(() => response);

      expect(effects.loadUsers$).toBeObservable(expected);
    });

    it('should return an UsersLoadFail action, with an error, on failure', () => {
      const action = UsersLoad();
      const outcome = UsersLoadFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', { b: outcome });
      usersApiService.getAllUsers = jest.fn(() => response);

      expect(effects.loadUsers$).toBeObservable(expected);
    });
  });

  describe('upsertUser', () => {
    it('should return an UpsertUserSuccess action, with the user, on success', () => {
      const user: User = generateMockUser();
      const action = UpsertUser({ user });
      const outcome = UpsertUserSuccess({ user });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: user });
      const expected = cold('--b', { b: outcome });
      usersApiService.upsertUser = jest.fn(() => response);

      expect(effects.upsertUser$).toBeObservable(expected);
    });

    it('should return an UsersLoadFail action, with an error, on failure', () => {
      const user: User = generateMockUser();
      const action = UpsertUser({ user });
      const outcome = UpsertUserFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      usersApiService.upsertUser = jest.fn(() => response);

      expect(effects.upsertUser$).toBeObservable(expected);
    });
  });

  describe('deleteUser', () => {
    it('should return an DeleteUserSuccess action, with the id and message, on success', () => {
      const id = 1;
      const action = DeleteUser({ id });
      const outcome = DeleteUserSuccess({
        id,
        successMessage: 'views.notifications.user.removed',
      });

      actions$ = hot('-a', { a: action });
      const response = cold('-a|', { a: true });
      const expected = cold('--b', { b: outcome });
      usersApiService.deleteUser = jest.fn(() => response);

      expect(effects.deleteUser$).toBeObservable(expected);
    });

    it('should return an DeleteUserFail action, with an error, on failure', () => {
      const id = 1;
      const action = DeleteUser({ id });
      const outcome = DeleteUserFail({ error });

      actions$ = hot('-a', { a: action });
      const response = cold('-#|', {}, error);
      const expected = cold('--b', { b: outcome });
      usersApiService.deleteUser = jest.fn(() => response);

      expect(effects.deleteUser$).toBeObservable(expected);
    });
  });
});

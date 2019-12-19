import {TestBed} from '@angular/core/testing';
import {provideMockActions} from '@ngrx/effects/testing';
import {cold, hot} from 'jest-marbles';
import {Observable} from 'rxjs';
import {UsersEffects} from '@app/core/entities/users/users.effects';
import {ApiService} from '@app/core/services';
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
  MyUserLoad,
  MyUserLoadSuccess,
  MyUserLoadFail
} from './users.actions';
import {User, generateMockUsers, generateMockUser} from '@app/core/models/user.model';


describe('UsersEffects', () => {
  let apiService: ApiService;
  let effects: UsersEffects;
  let actions$: Observable<any>;

  const error = new Error('some error') as any;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        UsersEffects,
        {
          provide: ApiService,
          useValue: {
            getAllUsers: jest.fn(),
            upsertUser: jest.fn(),
            deleteUser: jest.fn(),
            getMyUser: jest.fn()
          },
        },
        provideMockActions(() => actions$),
      ],
    });

    apiService = TestBed.get(ApiService);
    effects = TestBed.get(UsersEffects);
  });

  describe('loadUsers', () => {
    it('should return an UsersLoadSuccess action, with users, on success', () => {
      const users: User[] = generateMockUsers();
      const action = UsersLoad();
      const outcome = UsersLoadSuccess({users});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: users});
      const expected = cold('--b', {b: outcome});
      apiService.getAllUsers = jest.fn(() => response);

      expect(effects.loadUsers$).toBeObservable(expected);
    });

    it('should return an UsersLoadFail action, with an error, on failure', () => {
      const action = UsersLoad();
      const outcome = UsersLoadFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getAllUsers = jest.fn(() => response);

      expect(effects.loadUsers$).toBeObservable(expected);
    });
  });

  describe('upsertUser', () => {
    it('should return an UpsertUserSuccess action, with the user, on success', () => {
      const user: User = generateMockUser();
      const action = UpsertUser({user});
      const outcome = UpsertUserSuccess({user});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: user});
      const expected = cold('--b', {b: outcome});
      apiService.upsertUser = jest.fn(() => response);

      expect(effects.upsertUser$).toBeObservable(expected);
    });

    it('should return an UsersLoadFail action, with an error, on failure', () => {
      const user: User = generateMockUser();
      const action = UpsertUser({user});
      const outcome = UpsertUserFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.upsertUser = jest.fn(() => response);

      expect(effects.upsertUser$).toBeObservable(expected);
    });
  });

  describe('deleteUser', () => {
    it('should return an DeleteUserSuccess action, with the id and message, on success', () => {
      const id = 1;
      const action = DeleteUser({id});
      const outcome = DeleteUserSuccess({id, successMessage: 'User removed successfully'});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: true});
      const expected = cold('--b', {b: outcome});
      apiService.deleteUser = jest.fn(() => response);

      expect(effects.deleteUser$).toBeObservable(expected);
    });

    it('should return an DeleteUserFail action, with an error, on failure', () => {
      const id = 1;
      const action = DeleteUser({id});
      const outcome = DeleteUserFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--b', {b: outcome});
      apiService.deleteUser = jest.fn(() => response);

      expect(effects.deleteUser$).toBeObservable(expected);
    });
  });

  describe('loadMyUser', () => {
    it('should return an MyUserLoadSuccess action, with the user, on success', () => {
      const user: User = generateMockUser();
      const action = MyUserLoad();
      const outcome = MyUserLoadSuccess({user});

      actions$ = hot('-a', {a: action});
      const response = cold('-a|', {a: user});
      const expected = cold('--b', {b: outcome});
      apiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });

    it('should return an MyUserLoadFail action, with an error, on failure', () => {
      const action = MyUserLoad();
      const outcome = MyUserLoadFail({error});

      actions$ = hot('-a', {a: action});
      const response = cold('-#|', {}, error);
      const expected = cold('--(b|)', {b: outcome});
      apiService.getMyUser = jest.fn(() => response);

      expect(effects.loadMyUser$).toBeObservable(expected);
    });
  });
});
